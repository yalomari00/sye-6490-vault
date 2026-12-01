"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import PdfPage from "@/components/PdfPage";
import SourcePart from "@/components/SourcePart";
import SpeakButton from "@/components/SpeakButton";
import type { Draft, SessionMode } from "@/lib/sessions";
import { KIND_LABEL, type CardKind, type GradeName, type RubricPoint } from "@/lib/types";

// The chapter file: a PDF, or the plain text of a TXT, MD or DOCX file (shown in numbered parts).
export type ChapterFile = { url: string; type: "pdf" | "text" };

export type StudyCard = { id: string; kind: CardKind; question: string; options: string[]; topic: string; source_page: number | null };

const GRADER_LABEL = { jev: "Jev", claude: "Claude", openai: "ChatGPT", gemini: "Gemini", auto: "Instant check" } as const;
const LETTERS = "ABCDEF";

export type Result = {
  reviewId: string;
  kind: CardKind;
  grade: GradeName;
  grader: keyof typeof GRADER_LABEL;
  confidence: number;
  feedback: string;
  met: RubricPoint[];
  missed: RubricPoint[];
  correct: boolean | null;
  partial: boolean;
  chosen: number[] | null;
  correctOptions: number[] | null;
  acceptedAnswers: string[] | null;
  modelAnswer: string;
  sourcePage: number | null;
  sourceQuote: string | null;
  nextDue: string;
};

type Appeal = {
  decision: "kept" | "changed";
  oldGrade: GradeName;
  newGrade: GradeName;
  explanation: string;
  met: RubricPoint[];
  missed: RubricPoint[];
  nextDue: string | null;
};

const LABEL: Record<GradeName, string> = { again: "Again", hard: "Hard", good: "Good", easy: "Easy" };

const CONFIDENCE = [
  { value: 1, label: "I do not know" },
  { value: 2, label: "Not sure" },
  { value: 3, label: "Sure" },
  { value: 4, label: "Very sure" },
] as const;

export const isRight = (g: GradeName) => g === "good" || g === "easy";
export const isChoice = (k: CardKind) => k === "tf" || k === "mcq" || k === "multi";

// Compares how sure the learner was with how the answer did.
function confidenceNote(confidence: number, grade: GradeName) {
  if (confidence >= 3 && !isRight(grade))
    return { kind: "error", text: "You were sure, but your answer was not fully correct. Read the explanation carefully. This card comes back soon." };
  if (confidence <= 2 && isRight(grade))
    return { kind: "success", text: "You were not sure, but your answer was good. You know more than you think." };
  return null;
}

function whenDue(iso: string) {
  const plural = (n: number, unit: string) => `in ${n} ${unit}${n === 1 ? "" : "s"}`;
  const mins = Math.max(1, Math.round((new Date(iso).getTime() - Date.now()) / 60000));
  if (mins < 60) return plural(mins, "minute");
  const hours = Math.round(mins / 60);
  if (hours < 36) return plural(hours, "hour");
  return plural(Math.round(hours / 24), "day");
}

export async function postJson<T>(url: string, body: object): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "An error occurred. Try again.");
  return json as T;
}

// Shows "_____" in a fill-in-the-blank question as a visible gap.
export function QuestionText({ card }: { card: StudyCard }) {
  if (card.kind !== "cloze") return <p className="question">{card.question}</p>;
  const parts = card.question.split("_____");
  return (
    <p className="question">
      {parts.map((p, k) => (
        <span key={k}>
          {p}
          {k < parts.length - 1 && <span className="blank" aria-label="blank" />}
        </span>
      ))}
    </p>
  );
}

type Answered = { result: Result; answer: string; chosen: number[]; confidence: number };

const SAVE_DELAY_MS = 800;
const SWIPE_PX = 60;

function isTypingTarget(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT" || el.tagName === "SELECT" || el.isContentEditable);
}

export default function StudySession({
  sessionId: initialSessionId,
  mode,
  cards,
  initialDone = {},
  initialDrafts = {},
  initialPosition = 0,
  source,
  deckId,
}: {
  sessionId: string | null;
  mode: SessionMode;
  cards: StudyCard[];
  initialDone?: Record<string, GradeName>;
  initialDrafts?: Record<string, Draft>;
  initialPosition?: number;
  source: ChapterFile | null;
  deckId: string;
}) {
  const firstOpen = () => {
    const p = Math.min(Math.max(0, initialPosition), cards.length - 1);
    if (!initialDone[cards[p]?.id]) return p;
    const k = cards.findIndex((c) => !initialDone[c.id]);
    return k < 0 ? 0 : k;
  };
  const [sessionId, setSessionId] = useState(initialSessionId);
  const [index, setIndex] = useState(firstOpen);
  const [dir, setDir] = useState<"next" | "prev" | null>(null);
  const [done, setDone] = useState<Record<string, GradeName>>(initialDone);
  const [drafts, setDrafts] = useState<Record<string, Draft>>(initialDrafts);
  const [answered, setAnswered] = useState<Record<string, Answered>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sureButWrong, setSureButWrong] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // A new session starts in the browser, so that only a real visit (not a prefetch) creates one.
  // The ref makes sure that it starts one time only, also when React runs effects two times in development.
  const starting = useRef(false);
  useEffect(() => {
    if (initialSessionId || !cards.length || starting.current) return;
    starting.current = true;
    postJson<{ id: string }>("/api/sessions", { deckId, mode, cardIds: cards.map((c) => c.id) })
      .then((s) => setSessionId(s.id))
      .catch((e) => console.error("could not start a study session", e));
  }, [initialSessionId, cards, deckId, mode]);

  // Save the current card and the unsent answers a moment after they change.
  useEffect(() => {
    if (!sessionId) return;
    const t = setTimeout(() => {
      fetch(`/api/sessions/${sessionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ position: index, drafts }),
        keepalive: true,
      }).catch(() => {});
    }, SAVE_DELAY_MS);
    return () => clearTimeout(t);
  }, [sessionId, index, drafts]);

  const total = cards.length;
  const doneCount = cards.filter((c) => done[c.id]).length;
  const allDone = doneCount === total;
  const card = cards[index];
  const draft = drafts[card?.id] ?? {};
  const setDraft = (patch: Draft) => setDrafts((d) => ({ ...d, [card.id]: { ...d[card.id], ...patch } }));

  const go = useCallback(
    (to: number, direction: "next" | "prev") => {
      setDir(direction);
      setError(null);
      setIndex(((to % total) + total) % total);
    },
    [total],
  );
  const next = useCallback(() => go(index + 1, "next"), [go, index]);
  const prev = useCallback(() => go(index - 1, "prev"), [go, index]);
  // After an answer: the next card that is still to do, after this one, around the circle.
  const nextOpen = () => {
    for (let k = 1; k <= total; k++) {
      const j = (index + k) % total;
      if (!done[cards[j].id]) return go(j, "next");
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target) || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  if (!total) return null;

  if (allDone && (showSummary || !answered[card.id])) {
    const count = (g: GradeName) => cards.filter((c) => done[c.id] === g).length;
    return (
      <section className="panel stack">
        <h2>The session is complete</h2>
        <p>
          You answered {total} cards: {count("easy")} easy, {count("good")} good, {count("hard")} hard, {count("again")} again.
        </p>
        {sureButWrong > 0 && (
          <p className="note">
            You were sure but wrong {sureButWrong} {sureButWrong === 1 ? "time" : "times"}. Look at these topics again.
          </p>
        )}
        <p className="muted small">The app shows each card again when it is due. Cards with the grade &quot;Again&quot; come back first.</p>
        <div className="actions">
          <Link className="btn primary" href="/">
            Go to your decks
          </Link>
          <Link className="btn" href={`/decks/${deckId}/topics`}>
            See your weak topics
          </Link>
        </div>
      </section>
    );
  }

  const choice = isChoice(card.kind);
  const here = answered[card.id];
  const answer = here?.answer ?? draft.answer ?? "";
  const chosen = here?.chosen ?? draft.chosen ?? [];
  const confidence = here?.confidence ?? draft.confidence ?? null;
  const hasAnswer = choice ? chosen.length > 0 : answer.trim().length > 0;
  const locked = busy || !!here || !!done[card.id];
  const openLeft = total - doneCount;

  async function check() {
    if (!hasAnswer || !confidence || locked) return;
    setBusy(true);
    setError(null);
    const id = card.id;
    try {
      const r = await postJson<Result>("/api/reviews", {
        cardId: id,
        ...(choice ? { chosen } : { answer }),
        confidence,
        mode: draft.voice ? "voice" : "typed",
        ...(sessionId ? { sessionId } : {}),
      });
      setAnswered((a) => ({ ...a, [id]: { result: r, answer, chosen, confidence } }));
      setDone((d) => ({ ...d, [id]: r.grade }));
      setDrafts((d) => {
        const rest = { ...d };
        delete rest[id];
        return rest;
      });
      if (confidence >= 3 && !isRight(r.grade)) setSureButWrong((n) => n + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An error occurred. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const onTouchStart = (e: React.TouchEvent) => {
    if (isTypingTarget(e.target)) return;
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || busy) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <div className="stack">
      <div className="progress">
        <div className="carousel-nav">
          <button type="button" className="btn small" onClick={prev} disabled={busy || total < 2} aria-label="Previous card">
            ‹ Previous
          </button>
          <span className="small muted carousel-count">
            Card {index + 1} of {total} · {doneCount} done
          </span>
          <button type="button" className="btn small" onClick={next} disabled={busy || total < 2} aria-label={done[card.id] ? "Next card" : "Do this card later"}>
            {done[card.id] ? "Next ›" : "Later ›"}
          </button>
        </div>
        <div className="dots" role="tablist" aria-label="Cards in this session">
          {cards.map((c, k) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={k === index}
              aria-label={`Card ${k + 1}${done[c.id] ? ", done" : drafts[c.id]?.answer || drafts[c.id]?.chosen?.length ? ", started" : ""}`}
              className={`dot ${done[c.id] ? "done" : drafts[c.id]?.answer || drafts[c.id]?.chosen?.length ? "started" : ""} ${k === index ? "current" : ""}`}
              onClick={() => k !== index && go(k, k > index ? "next" : "prev")}
              disabled={busy}
            />
          ))}
        </div>
        <p className="hint swipe-hint">Swipe left or right to move between cards. A card stays here until you answer it.</p>
      </div>

      <div key={card.id} className={`slide ${dir ?? ""}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <section className="panel stack">
          <div className="spread small muted">
            <span>{KIND_LABEL[card.kind]}</span>
            <span className="tag">{card.topic}</span>
          </div>
          <QuestionText card={card} />

          {done[card.id] && !here ? (
            <>
              <p className="success">
                You answered this card earlier in this session. Grade: <b>{LABEL[done[card.id]]}</b>.
              </p>
              <div className="actions">
                <button className="btn primary" onClick={nextOpen} disabled={allDone}>
                  {allDone ? "All cards are done" : `Go to the next open card (${openLeft} left)`}
                </button>
              </div>
            </>
          ) : (
            <>
              <AnswerInputs
                card={card}
                answer={answer}
                chosen={chosen}
                confidence={confidence}
                locked={locked}
                correctOptions={here?.result.correctOptions ?? null}
                onAnswer={(t) => setDraft({ answer: t })}
                onChosen={(c) => setDraft({ chosen: c })}
                onConfidence={(v) => setDraft({ confidence: v })}
                onSubmit={check}
              />

              {error && <p className="error">{error}</p>}
              {!here && (
                <div className="actions">
                  {!choice && (
                    <SpeakButton value={answer} onChange={(t) => setDraft({ answer: t })} onUsed={() => setDraft({ voice: true })} disabled={busy} />
                  )}
                  <button className="btn primary" disabled={!hasAnswer || !confidence || busy} onClick={check}>
                    {busy ? "The app checks your answer…" : "Check my answer"}
                  </button>
                  {!confidence && hasAnswer && <span className="hint">Choose how sure you are first.</span>}
                  {card.kind === "open" && <span className="kbd-hint">Ctrl/⌘ + Enter</span>}
                </div>
              )}
            </>
          )}
        </section>

        {here && (
          <ResultPanel
            key={here.result.reviewId}
            result={here.result}
            card={card}
            typed={here.answer}
            confidence={here.confidence}
            source={source}
            last={allDone}
            onNext={() => (allDone ? setShowSummary(true) : nextOpen())}
            onAppealed={(g) => setDone((d) => ({ ...d, [card.id]: g }))}
          />
        )}
      </div>
    </div>
  );
}

// The confidence picker and the answer inputs for one card. The study page and the boss battle use it.
export function AnswerInputs({
  card,
  answer,
  chosen,
  confidence,
  locked,
  correctOptions,
  onAnswer,
  onChosen,
  onConfidence,
  onSubmit,
}: {
  card: StudyCard;
  answer: string;
  chosen: number[];
  confidence: number | null;
  locked: boolean;
  correctOptions: number[] | null;
  onAnswer: (text: string) => void;
  onChosen: (chosen: number[]) => void;
  onConfidence: (value: number) => void;
  onSubmit: () => void;
}) {
  function pick(k: number) {
    if (locked) return;
    onChosen(card.kind === "multi" ? (chosen.includes(k) ? chosen.filter((x) => x !== k) : [...chosen, k].sort((a, b) => a - b)) : [k]);
  }
  return (
    <>
      <fieldset>
        <legend>How sure are you?</legend>
        <div className="segmented" role="group" aria-label="How sure are you?">
          {CONFIDENCE.map((c) => (
            <button key={c.value} type="button" className="seg" aria-pressed={confidence === c.value} disabled={locked} onClick={() => onConfidence(c.value)}>
              {c.label}
            </button>
          ))}
        </div>
      </fieldset>

      {isChoice(card.kind) ? (
        <fieldset>
          <legend>{card.kind === "multi" ? "Choose all the correct answers" : "Choose one answer"}</legend>
          <div className={`options ${card.kind === "tf" ? "tf" : ""}`} role={card.kind === "multi" ? "group" : "radiogroup"}>
            {card.options.map((o, k) => {
              const state = correctOptions ? (correctOptions.includes(k) ? "right" : chosen.includes(k) ? "wrong" : "") : "";
              return (
                <button
                  key={k}
                  type="button"
                  role={card.kind === "multi" ? "checkbox" : "radio"}
                  aria-checked={chosen.includes(k)}
                  className={`option ${state}`}
                  disabled={locked}
                  onClick={() => pick(k)}
                >
                  {card.kind !== "tf" && <span className="letter">{card.kind === "multi" ? (chosen.includes(k) ? "✓" : "") : LETTERS[k]}</span>}
                  <span>{o}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : card.kind === "cloze" ? (
        <label>
          The missing word or words
          <input
            value={answer}
            disabled={locked}
            autoComplete="off"
            autoCapitalize="off"
            placeholder="Write 1 to 3 words."
            onChange={(e) => onAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSubmit();
            }}
          />
        </label>
      ) : (
        <label>
          Your answer
          <textarea
            value={answer}
            disabled={locked}
            placeholder="Write your answer in 1 to 4 sentences. Use your own words."
            onChange={(e) => onAnswer(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") onSubmit();
            }}
          />
        </label>
      )}
    </>
  );
}

function Points({ met, missed }: { met: RubricPoint[]; missed: RubricPoint[] }) {
  return (
    <ul className="points small">
      {met.map((p) => (
        <li key={p.id} className="met">
          <span className="mark" aria-label="You said this">✓</span>
          {p.text}
        </li>
      ))}
      {missed.map((p) => (
        <li key={p.id} className="missed">
          <span className="mark" aria-label="You missed this">✗</span>
          {p.text}
        </li>
      ))}
    </ul>
  );
}

function verdict(result: Result) {
  if (result.correct === null) return null;
  if (result.correct) return { cls: "success", text: "Correct." };
  if (result.partial) return { cls: "note", text: "Partly correct. You chose only correct answers, but you missed some." };
  return { cls: "error", text: "Not correct." };
}

export function ResultPanel({
  result,
  card,
  typed,
  confidence,
  source,
  last,
  nextLabel,
  onNext,
  onAppealed,
}: {
  result: Result;
  card: StudyCard;
  typed: string;
  confidence: number;
  source: ChapterFile | null;
  last: boolean;
  nextLabel?: string;
  onNext: () => void;
  onAppealed: (g: GradeName) => void;
}) {
  const [showPage, setShowPage] = useState(false);
  const [appealOpen, setAppealOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [appeal, setAppeal] = useState<Appeal | null>(null);

  async function sendAppeal() {
    setBusy(true);
    setError(null);
    try {
      const a = await postJson<Appeal>(`/api/reviews/${result.reviewId}/appeal`, { reason });
      setAppeal(a);
      onAppealed(a.newGrade);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An error occurred. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const shown = appeal ?? result;
  const grade = appeal ? appeal.newGrade : result.grade;
  const nextDue = appeal?.nextDue ?? result.nextDue;
  const canAppeal = card.kind === "open" || (card.kind === "cloze" && !result.correct);
  const v = appeal ? null : verdict(result);
  const note = confidenceNote(confidence, grade);

  return (
    <section className="panel stack" aria-live="polite">
      <div className="stack" style={{ gap: 8 }}>
        <div className="spread">
          <span className={`grade ${grade}`}>{LABEL[grade]}</span>
          <span className="muted small">Next review {whenDue(nextDue)}</span>
        </div>
        <span className="muted small">
          Grade by {GRADER_LABEL[result.grader]}
          {result.grader !== "auto" && ` · confidence ${Math.round(result.confidence * 100)}%`}
        </span>
      </div>

      {v && <p className={v.cls}>{v.text}</p>}
      {note && <p className={note.kind}>{note.text}</p>}

      {card.kind === "cloze" && (
        <div className="stack" style={{ gap: 4 }}>
          <span className="small">
            <span className="muted">Your answer: </span>
            {typed}
          </span>
          <span className="small">
            <span className="muted">Correct answer: </span>
            <b>{result.acceptedAnswers?.[0]}</b>
            {(result.acceptedAnswers?.length ?? 0) > 1 && (
              <span className="muted"> (also correct: {result.acceptedAnswers!.slice(1).join(", ")})</span>
            )}
          </span>
        </div>
      )}
      {isChoice(card.kind) && result.correctOptions && (
        <p className="small">
          <span className="muted">Correct answer: </span>
          <b>{result.correctOptions.map((k) => card.options[k]).join("; ")}</b>
        </p>
      )}

      {result.feedback && <p>{result.feedback}</p>}
      {card.kind === "open" && <Points met={shown.met} missed={shown.missed} />}

      {card.kind === "open" && (
        <details>
          <summary>Model answer</summary>
          <p style={{ marginTop: 8, fontSize: 15 }}>{result.modelAnswer}</p>
        </details>
      )}

      {(result.sourceQuote || result.sourcePage) && (
        <div className="stack" style={{ gap: 8 }}>
          {result.sourceQuote && <p className="quote">“{result.sourceQuote}”</p>}
          {result.sourcePage && source && (
            <div className="actions">
              <button className="btn" onClick={() => setShowPage(!showPage)}>
                {showPage ? "Hide" : "Show"} {source.type === "pdf" ? "page" : "part"} {result.sourcePage} of the chapter
              </button>
            </div>
          )}
          {showPage &&
            result.sourcePage &&
            source &&
            (source.type === "pdf" ? (
              <PdfPage url={source.url} page={result.sourcePage} />
            ) : (
              <SourcePart url={source.url} part={result.sourcePage} />
            ))}
        </div>
      )}

      {appeal && (
        <div className={appeal.decision === "changed" ? "success" : "note"}>
          <p>
            <b>
              {appeal.decision === "changed"
                ? `The grader changed the grade from ${LABEL[appeal.oldGrade]} to ${LABEL[appeal.newGrade]}.`
                : `The grader kept the grade ${LABEL[appeal.newGrade]}.`}
            </b>{" "}
            {appeal.explanation}
          </p>
        </div>
      )}

      {canAppeal && !appeal && !appealOpen && (
        <div>
          <button className="btn link" onClick={() => setAppealOpen(true)}>
            {card.kind === "cloze" ? "My word means the same" : "I think this grade is wrong"}
          </button>
        </div>
      )}
      {canAppeal && !appeal && appealOpen && (
        <div className="stack">
          <label>
            {card.kind === "cloze" ? "Why does your word mean the same?" : "Why is the grade wrong?"}
            <textarea
              value={reason}
              placeholder={card.kind === "cloze" ? "Example: X is another name for Y in this chapter." : "Example: My answer says X. X is the same as point 2."}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          {error && <p className="error">{error}</p>}
          <div className="actions pair">
            <button className="btn" disabled={reason.trim().length < 5 || busy} onClick={sendAppeal}>
              {busy ? "The app checks your answer again…" : "Send appeal"}
            </button>
            <button className="btn link" disabled={busy} onClick={() => setAppealOpen(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="actions">
        <button className="btn primary" disabled={busy} onClick={onNext}>
          {nextLabel ?? (last ? "Finish" : "Next card")}
        </button>
      </div>
    </section>
  );
}
