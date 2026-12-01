"use client";

import { useState } from "react";
import Link from "next/link";
import type { CardRow } from "@/lib/types";

type Draft = Pick<CardRow, "question" | "topic" | "model_answer"> & { rubric: { text: string; weight: number }[] };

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

export default function CardsEditor({ deckId, initialCards }: { deckId: string; initialCards: CardRow[] }) {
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
          onSaved={replace}
          onDeleted={() => setCards((cs) => cs.filter((c) => c.id !== card.id))}
        />
      ))}
    </>
  );
}

function CardItem({
  n,
  card,
  onSaved,
  onDeleted,
}: {
  n: number;
  card: CardRow;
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
    return (
      <section className="panel stack">
        <h3>Card {n}: change it</h3>
        <label>
          Question
          <textarea value={draft.question} onChange={(e) => setDraft({ ...draft, question: e.target.value })} />
        </label>
        <label>
          Topic
          <input value={draft.topic} maxLength={60} onChange={(e) => setDraft({ ...draft, topic: e.target.value })} />
        </label>
        <fieldset>
          <legend>
            Rubric: what a full answer must say <span className="hint">(3 = most important)</span>
          </legend>
          {draft.rubric.map((p, i) => (
            <div key={i} className="rubric-row">
              <textarea className="rubric-text" rows={2} aria-label={`Point ${i + 1}`} value={p.text} onChange={(e) => setPoint(i, { text: e.target.value })} />
              <select
                aria-label={`Weight of point ${i + 1}`}
                value={p.weight}
                onChange={(e) => setPoint(i, { weight: Number(e.target.value) })}
              >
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
        {error && <p className="error">{error}</p>}
        <div className="actions pair">
          <button
            className="btn primary"
            disabled={busy}
            onClick={() => run({ ...draft, rubric: draft.rubric.filter((p) => p.text.trim()), status: "approved" })}
          >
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
          <span className="tag">{card.topic}</span>
          {card.source_page && <span className="muted small">page {card.source_page}</span>}
        </span>
        <span className={card.status === "approved" ? "status-ok" : "muted small"}>
          {card.status === "approved" ? "✓ Approved" : "Not approved"}
        </span>
      </div>
      <p className="question" style={{ fontSize: 21 }}>
        <span className="muted">{n}.</span> {card.question}
      </p>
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
      {card.source_quote && <p className="quote">“{card.source_quote}”</p>}
      {error && <p className="error">{error}</p>}
      <div className="actions">
        {card.status === "draft" && (
          <button className="btn primary" disabled={busy} onClick={() => run({ status: "approved" })}>
            Approve
          </button>
        )}
        <button
          className="btn"
          disabled={busy}
          onClick={() =>
            setDraft({
              question: card.question,
              topic: card.topic,
              model_answer: card.model_answer,
              rubric: card.rubric.map(({ text, weight }) => ({ text, weight })),
            })
          }
        >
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
