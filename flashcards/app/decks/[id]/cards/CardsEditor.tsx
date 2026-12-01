"use client";

import { useState } from "react";
import Link from "next/link";
import { KIND_LABEL, type CardKind, type CardRow } from "@/lib/types";

type Draft = Pick<CardRow, "question" | "topic" | "model_answer" | "options" | "correct"> & {
  rubric: { text: string; weight: number }[];
  accepted: string;
  explanation: string;
};

async function patchCard(id: string, body: object): Promise<CardRow> {
  const res = await fetch(`/api/cards/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "The app could not save the card.");
  return json.card;
}

export default function CardsEditor({
  deckId,
  initialCards,
  unit = "page",
}: {
  deckId: string;
  initialCards: CardRow[];
  unit?: "page" | "part";
}) {
  const [cards, setCards] = useState(initialCards);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const drafts = cards.filter((c) => c.status === "draft").length;
  const approved = cards.filter((c) => c.status === "approved").length;

  const replace = (card: CardRow) => setCards((cs) => cs.map((c) => (c.id === card.id ? card : c)));

  async function approveAll() {
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/decks/${deckId}/approve`, { method: "POST" });
    setBusy(false);
    if (!res.ok) return setError("The app could not approve the cards. Try again.");
    setCards((cs) => cs.map((c) => (c.status === "draft" ? { ...c, status: "approved" } : c)));
  }

  return (
    <>
      <div className="panel stack">
        <div className="stats">
          <span className="stat">
            <b>{approved}</b> approved
          </span>
          <span className="stat">
            <b>{drafts}</b> to check
          </span>
        </div>
        <div className="actions pair">
          {drafts > 0 && (
            <button className="btn" onClick={approveAll} disabled={busy}>
              Approve all {drafts}
            </button>
          )}
          {approved > 0 && (
            <Link className="btn primary" href={`/study/${deckId}`}>
              Study now
            </Link>
          )}
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      {cards.map((card, i) => (
        <CardItem
          key={card.id}
          n={i + 1}
          card={card}
          unit={unit}
          onSaved={replace}
          onDeleted={() => setCards((cs) => cs.filter((c) => c.id !== card.id))}
        />
      ))}
    </>
  );
}

const LETTERS = "ABCDEF";

function draftOf(card: CardRow): Draft {
  return {
    question: card.question,
    topic: card.topic,
    model_answer: card.model_answer,
    rubric: card.rubric.map(({ text, weight }) => ({ text, weight })),
    options: [...card.options],
    correct: [...card.correct],
    accepted: card.accepted_answers.join(", "),
    explanation: card.explanation ?? "",
  };
}

// What to send for each format; the model answer of a quick format is its correct answer.
function payloadOf(kind: CardKind, d: Draft) {
  const base = { question: d.question, topic: d.topic, status: "approved" as const };
  if (kind === "open") return { ...base, model_answer: d.model_answer, rubric: d.rubric.filter((p) => p.text.trim()) };
  if (kind === "cloze") {
    const accepted_answers = d.accepted.split(",").map((a) => a.trim()).filter(Boolean);
    return { ...base, accepted_answers, model_answer: accepted_answers[0] ?? "", explanation: d.explanation };
  }
  const options = kind === "tf" ? ["True", "False"] : d.options.map((o) => o.trim());
  return { ...base, options, correct: d.correct, model_answer: d.correct.map((i) => options[i]).join("; "), explanation: d.explanation };
}

function CardItem({
  n,
  card,
  unit,
  onSaved,
  onDeleted,
}: {
  n: number;
  card: CardRow;
  unit: "page" | "part";
  onSaved: (c: CardRow) => void;
  onDeleted: () => void;
}) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(body: object, after?: (c: CardRow) => void) {
    setBusy(true);
    setError(null);
    try {
      const saved = await patchCard(card.id, body);
      (after ?? onSaved)(saved);
      setDraft(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The app could not save the card.");
    } finally {
      setBusy(false);
    }
  }

  if (draft) {
    const setPoint = (i: number, p: Partial<Draft["rubric"][number]>) =>
      setDraft({ ...draft, rubric: draft.rubric.map((r, j) => (j === i ? { ...r, ...p } : r)) });
    const setOption = (i: number, text: string) => setDraft({ ...draft, options: draft.options.map((o, j) => (j === i ? text : o)) });
    const toggleCorrect = (i: number) =>
      setDraft({
        ...draft,
        correct:
          card.kind === "multi"
            ? draft.correct.includes(i)
              ? draft.correct.filter((x) => x !== i)
              : [...draft.correct, i].sort((a, b) => a - b)
            : [i],
      });
    const removeOption = (i: number) =>
      setDraft({
        ...draft,
        options: draft.options.filter((_, j) => j !== i),
        correct: draft.correct.filter((x) => x !== i).map((x) => (x > i ? x - 1 : x)),
      });
    return (
      <section className="panel stack">
        <h3>
          Card {n}: change it <span className="tag">{KIND_LABEL[card.kind]}</span>
        </h3>
        <label>
          {card.kind === "tf" ? "Statement" : card.kind === "cloze" ? "Sentence" : "Question"}
          <textarea value={draft.question} onChange={(e) => setDraft({ ...draft, question: e.target.value })} />
          {card.kind === "cloze" && <span className="hint">Write _____ (5 underscores) where the missing word goes.</span>}
        </label>
        <label>
          Topic
          <input value={draft.topic} maxLength={60} onChange={(e) => setDraft({ ...draft, topic: e.target.value })} />
        </label>

        {card.kind === "open" && (
          <>
            <fieldset>
              <legend>
                Rubric: what a full answer must say <span className="hint">(3 = most important)</span>
              </legend>
              {draft.rubric.map((p, i) => (
                <div key={i} className="rubric-row">
                  <textarea className="rubric-text" rows={2} aria-label={`Point ${i + 1}`} value={p.text} onChange={(e) => setPoint(i, { text: e.target.value })} />
                  <select aria-label={`Weight of point ${i + 1}`} value={p.weight} onChange={(e) => setPoint(i, { weight: Number(e.target.value) })}>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                  </select>
                  <button
                    type="button"
                    className="btn ghost danger"
                    aria-label={`Remove point ${i + 1}`}
                    disabled={draft.rubric.length <= 1}
                    onClick={() => setDraft({ ...draft, rubric: draft.rubric.filter((_, j) => j !== i) })}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <div>
                <button
                  type="button"
                  className="btn"
                  disabled={draft.rubric.length >= 8}
                  onClick={() => setDraft({ ...draft, rubric: [...draft.rubric, { text: "", weight: 2 }] })}
                >
                  Add a point
                </button>
              </div>
            </fieldset>
            <label>
              Model answer
              <textarea value={draft.model_answer} onChange={(e) => setDraft({ ...draft, model_answer: e.target.value })} />
            </label>
          </>
        )}

        {card.kind === "tf" && (
          <fieldset>
            <legend>The statement is</legend>
            <div className="options tf">
              {["True", "False"].map((label, i) => (
                <button key={label} type="button" role="radio" aria-checked={draft.correct[0] === i} className="option" onClick={() => toggleCorrect(i)}>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {(card.kind === "mcq" || card.kind === "multi") && (
          <fieldset>
            <legend>
              Options <span className="hint">({card.kind === "mcq" ? "mark the 1 correct option" : "mark all correct options"})</span>
            </legend>
            {draft.options.map((o, i) => (
              <div key={i} className="option-row">
                <button
                  type="button"
                  role={card.kind === "mcq" ? "radio" : "checkbox"}
                  aria-checked={draft.correct.includes(i)}
                  aria-label={`Option ${LETTERS[i]} is correct`}
                  className="correct-toggle"
                  onClick={() => toggleCorrect(i)}
                >
                  {draft.correct.includes(i) ? "✓" : LETTERS[i]}
                </button>
                <input aria-label={`Option ${LETTERS[i]}`} value={o} onChange={(e) => setOption(i, e.target.value)} />
                {card.kind === "multi" && (
                  <button type="button" className="btn ghost danger" aria-label={`Remove option ${LETTERS[i]}`} disabled={draft.options.length <= 4} onClick={() => removeOption(i)}>
                    ✕
                  </button>
                )}
              </div>
            ))}
            {card.kind === "multi" && draft.options.length < 5 && (
              <div>
                <button type="button" className="btn" onClick={() => setDraft({ ...draft, options: [...draft.options, ""] })}>
                  Add an option
                </button>
              </div>
            )}
          </fieldset>
        )}

        {card.kind === "cloze" && (
          <label>
            Correct answers
            <input value={draft.accepted} onChange={(e) => setDraft({ ...draft, accepted: e.target.value })} />
            <span className="hint">Put a comma between answers, for example: CONOPS, concept of operations</span>
          </label>
        )}

        {card.kind !== "open" && (
          <label>
            Explanation
            <textarea value={draft.explanation} onChange={(e) => setDraft({ ...draft, explanation: e.target.value })} />
            <span className="hint">The learner sees this after the answer. Say why the correct answer is correct.</span>
          </label>
        )}

        {error && <p className="error">{error}</p>}
        <div className="actions pair">
          <button className="btn primary" disabled={busy} onClick={() => run(payloadOf(card.kind, draft))}>
            Save and approve
          </button>
          <button className="btn" disabled={busy} onClick={() => setDraft(null)}>
            Cancel
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="panel stack">
      <div className="spread">
        <span className="row">
          <span className="tag">{KIND_LABEL[card.kind]}</span>
          <span className="tag">{card.topic}</span>
          {card.source_page && <span className="muted small">
              {unit} {card.source_page}
            </span>}
        </span>
        <span className={card.status === "approved" ? "status-ok" : "muted small"}>
          {card.status === "approved" ? "✓ Approved" : "Not approved"}
        </span>
      </div>
      <p className="question" style={{ fontSize: 21 }}>
        <span className="muted">{n}.</span> {card.question}
      </p>

      {card.kind === "open" && (
        <>
          <div>
            <p className="small muted">A full answer says:</p>
            <ul className="rubric-list">
              {card.rubric.map((p) => (
                <li key={p.id}>
                  {p.text} <span className="muted">({p.weight})</span>
                </li>
              ))}
            </ul>
          </div>
          <p style={{ fontSize: 15 }}>
            <span className="muted">Model answer: </span>
            {card.model_answer}
          </p>
        </>
      )}

      {(card.kind === "tf" || card.kind === "mcq" || card.kind === "multi") && (
        <ul className="answer-list">
          {card.options.map((o, i) => (
            <li key={i} className={card.correct.includes(i) ? "is-correct" : ""}>
              <span className="mark">{card.correct.includes(i) ? "✓" : card.kind === "tf" ? "" : LETTERS[i]}</span>
              {o}
            </li>
          ))}
        </ul>
      )}

      {card.kind === "cloze" && (
        <p style={{ fontSize: 15 }}>
          <span className="muted">Correct answers: </span>
          {card.accepted_answers.join(", ")}
        </p>
      )}

      {card.kind !== "open" && card.explanation && (
        <p style={{ fontSize: 15 }}>
          <span className="muted">Explanation: </span>
          {card.explanation}
        </p>
      )}

      {card.source_quote && <p className="quote">“{card.source_quote}”</p>}
      {error && <p className="error">{error}</p>}
      <div className="actions">
        {card.status === "draft" && (
          <button className="btn primary" disabled={busy} onClick={() => run({ status: "approved" })}>
            Approve
          </button>
        )}
        <button className="btn" disabled={busy} onClick={() => setDraft(draftOf(card))}>
          Change
        </button>
        <button
          className="btn ghost danger"
          disabled={busy}
          onClick={() => {
            if (confirm("Delete this card?")) run({ status: "deleted" }, onDeleted);
          }}
        >
          Delete
        </button>
      </div>
    </section>
  );
}
