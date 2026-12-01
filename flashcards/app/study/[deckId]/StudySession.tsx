"use client";

import { useState } from "react";
import Link from "next/link";
import PdfPage from "@/components/PdfPage";
import SpeakButton from "@/components/SpeakButton";
import { KIND_LABEL, type CardKind, type GradeName, type RubricPoint } from "@/lib/types";

export type StudyCard = { id: string; kind: CardKind; question: string; options: string[]; topic: string; source_page: number | null };

const GRADER_LABEL = { jev: "Jev", claude: "Claude", openai: "ChatGPT", gemini: "Gemini", auto: "Instant check" } as const;
const LETTERS = "ABCDEF";

type Result = {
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

const isRight = (g: GradeName) => g === "good" || g === "easy";
const isChoice = (k: CardKind) => k === "tf" || k === "mcq" || k === "multi";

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

async function postJson<T>(url: string, body: object): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "An error occurred. Try again.");
  return json as T;
}

// Shows "_____" in a fill-in-the-blank question as a visible gap.
function QuestionText({ card }: { card: StudyCard }) {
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

export default function StudySession({ cards, pdfUrl, deckId }: { cards: StudyCard[]; pdfUrl: string | null; deckId?: string }) {
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState("");
  const [chosen, setChosen] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [grades, setGrades] = useState<GradeName[]>([]);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [usedVoice, setUsedVoice] = useState(false);
  const [sureButWrong, setSureButWrong] = useState(0);

  const card = cards[i];

  if (!card) {
    const count = (g: GradeName) => grades.filter((x) => x === g).length;
    return (
      <section className="panel stack">
        <h2>The session is complete</h2>
        <p>
          You answered {grades.length} cards: {count("easy")} easy, {count("good")} good, {count("hard")} hard,{" "}
          {count("again")} again.
        </p>
        {sureButWrong > 0 && (
          <p className="note">
            You were sure but wrong {sureButWrong} {sureButWrong === 1 ? "time" : "times"}. Look at these topics again.
          </p>
        )}
        <p className="muted small">The app shows each card again when it is due. It shows the cards with the grade &quot;Again&quot; first.</p>
        <div className="actions">
          <Link className="btn primary" href="/">
            Go to your decks
          </Link>
          {deckId && (
            <Link className="btn" href={`/decks/${deckId}/topics`}>
              See your weak topics
            </Link>
          )}
        </div>
      </section>
    );
  }

  const choice = isChoice(card.kind);
  const hasAnswer = choice ? chosen.length > 0 : answer.trim().length > 0;
  const locked = busy || !!result;

  async function check() {
    if (!hasAnswer || !confidence || locked) return;
    setBusy(true);
    setError(null);
    try {
      const r = await postJson<Result>("/api/reviews", {
        cardId: card.id,
        ...(choice ? { chosen } : { answer }),
        confidence,
        mode: usedVoice ? "voice" : "typed",
      });
      setResult(r);
      setGrades((g) => [...g, r.grade]);
      if (confidence >= 3 && !isRight(r.grade)) setSureButWrong((n) => n + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An error occurred. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function next() {
    setI(i + 1);
    setAnswer("");
    setChosen([]);
    setResult(null);
    setError(null);
    setConfidence(null);
    setUsedVoice(false);
  }

  function pick(k: number) {
    if (locked) return;
    if (card.kind === "multi") setChosen((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k].sort((a, b) => a - b)));
    else setChosen([k]);
  }

  return (
    <div className="stack">
      <div className="progress">
        <div className="spread small muted">
          <span>
            Card {i + 1} of {cards.length} · {KIND_LABEL[card.kind]}
          </span>
          <span className="tag">{card.topic}</span>
        </div>
        <div className="bar">
          <i style={{ width: `${(100 * i) / cards.length}%` }} />
        </div>
      </div>

      <section className="panel stack">
        <QuestionText card={card} />
        <fieldset>
          <legend>How sure are you?</legend>
          <div className="segmented" role="group" aria-label="How sure are you?">
            {CONFIDENCE.map((c) => (
              <button
                key={c.value}
                type="button"
                className="seg"
                aria-pressed={confidence === c.value}
                disabled={locked}
                onClick={() => setConfidence(c.value)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>

        {choice ? (
          <fieldset>
            <legend>{card.kind === "multi" ? "Choose all the correct answers" : "Choose one answer"}</legend>
            <div className={`options ${card.kind === "tf" ? "tf" : ""}`} role={card.kind === "multi" ? "group" : "radiogroup"}>
              {card.options.map((o, k) => {
                const state = result?.correctOptions
                  ? result.correctOptions.includes(k)
                    ? "right"
                    : chosen.includes(k)
                      ? "wrong"
                      : ""
                  : "";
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
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") check();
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
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") check();
              }}
            />
          </label>
        )}

        {error && <p className="error">{error}</p>}
        {!result && (
          <div className="actions">
            {!choice && <SpeakButton value={answer} onChange={setAnswer} onUsed={() => setUsedVoice(true)} disabled={busy} />}
            <button className="btn primary" disabled={!hasAnswer || !confidence || busy} onClick={check}>
              {busy ? "The app checks your answer…" : "Check my answer"}
            </button>
            {!confidence && hasAnswer && <span className="hint">Choose how sure you are first.</span>}
            {card.kind === "open" && <span className="kbd-hint">Ctrl/⌘ + Enter</span>}
          </div>
        )}
      </section>

      {result && (
        <ResultPanel
          key={result.reviewId}
          result={result}
          card={card}
          typed={answer}
          confidence={confidence ?? 0}
          pdfUrl={pdfUrl}
          last={i === cards.length - 1}
          onNext={next}
          onAppealed={(g) => setGrades((gs) => [...gs.slice(0, -1), g])}
        />
      )}
    </div>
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

function ResultPanel({
  result,
  card,
  typed,
  confidence,
  pdfUrl,
  last,
  onNext,
  onAppealed,
}: {
  result: Result;
  card: StudyCard;
  typed: string;
  confidence: number;
  pdfUrl: string | null;
  last: boolean;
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
          {result.sourcePage && pdfUrl && (
            <div className="actions">
              <button className="btn" onClick={() => setShowPage(!showPage)}>
                {showPage ? "Hide" : "Show"} page {result.sourcePage} of the chapter
              </button>
            </div>
          )}
          {showPage && result.sourcePage && pdfUrl && <PdfPage url={pdfUrl} page={result.sourcePage} />}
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
          {last ? "Finish" : "Next card"}
        </button>
      </div>
    </section>
  );
}
