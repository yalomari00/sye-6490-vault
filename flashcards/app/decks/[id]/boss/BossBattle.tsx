"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BOSS_LIVES } from "@/lib/boss";
import {
  AnswerInputs,
  QuestionText,
  ResultPanel,
  isChoice,
  isRight,
  postJson,
  type ChapterFile,
  type Result,
  type StudyCard,
} from "@/app/study/[deckId]/StudySession";

type Phase = "intro" | "fight" | "won" | "lost";
type Outcome = "hit" | "miss" | "block";
type Best = { xp: number; medal: string | null };

const MEDALS = { 3: "Gold", 2: "Silver", 1: "Bronze" } as const;
const XP_HIT = 10;
const XP_COMBO = 5;
const XP_EASY = 5;
const XP_WIN = 25;

function loadBest(deckId: string): Best | null {
  try {
    const raw = localStorage.getItem(`boss-best-${deckId}`);
    return raw ? (JSON.parse(raw) as Best) : null;
  } catch {
    return null;
  }
}

const noSubscribe = () => () => {};
// The saved best score, read from this browser only. The server has none, so the first render shows nothing.
function useBest(deckId: string): Best | null {
  const raw = useSyncExternalStore(
    noSubscribe,
    () => {
      try {
        return localStorage.getItem(`boss-best-${deckId}`);
      } catch {
        return null;
      }
    },
    () => null,
  );
  try {
    return raw ? (JSON.parse(raw) as Best) : null;
  } catch {
    return null;
  }
}

function saveBest(deckId: string, best: Best) {
  try {
    localStorage.setItem(`boss-best-${deckId}`, JSON.stringify(best));
  } catch {
    // The best score is only a convenience. The game works without it.
  }
}

export default function BossBattle({
  deckId,
  cards,
  answered,
  source,
}: {
  deckId: string;
  cards: StudyCard[];
  answered: number;
  source: ChapterFile | null;
}) {
  const maxHp = cards.length;
  const [phase, setPhase] = useState<Phase>("intro");
  const [queue, setQueue] = useState<StudyCard[]>(cards);
  const [hp, setHp] = useState(maxHp);
  const [lives, setLives] = useState(BOSS_LIVES);
  const [xp, setXp] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [answer, setAnswer] = useState("");
  const [chosen, setChosen] = useState<number[]>([]);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const best = useBest(deckId);
  const [newBest, setNewBest] = useState(false);

  const card = queue[0];
  const choice = card ? isChoice(card.kind) : false;
  const hasAnswer = choice ? chosen.length > 0 : answer.trim().length > 0;

  function start() {
    setQueue(cards);
    setHp(maxHp);
    setLives(BOSS_LIVES);
    setXp(0);
    setCombo(0);
    setBestCombo(0);
    setResult(null);
    setOutcome(null);
    setError(null);
    setNewBest(false);
    clearInputs();
    setPhase("fight");
  }

  function clearInputs() {
    setAnswer("");
    setChosen([]);
    setConfidence(null);
  }

  async function attack() {
    if (!card || !hasAnswer || !confidence || busy || result) return;
    setBusy(true);
    setError(null);
    try {
      const r = await postJson<Result>("/api/reviews", {
        cardId: card.id,
        ...(choice ? { chosen } : { answer }),
        confidence,
        mode: "typed",
      });
      setResult(r);
      if (isRight(r.grade)) {
        const c = combo + 1;
        setOutcome("hit");
        setCombo(c);
        setBestCombo((b) => Math.max(b, c));
        setXp((x) => x + XP_HIT + XP_COMBO * (c - 1) + (r.grade === "easy" ? XP_EASY : 0));
        setHp((h) => h - 1);
      } else {
        // A partly right answer blocks the attack. A wrong answer costs a life. The card comes back later.
        setOutcome(r.grade === "again" ? "miss" : "block");
        setCombo(0);
        if (r.grade === "again") setLives((l) => l - 1);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "An error occurred. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function next() {
    if (hp === 0 || lives === 0) return finish(hp === 0);
    setQueue(([first, ...rest]) => (outcome === "hit" ? rest : [...rest, first]));
    setResult(null);
    setOutcome(null);
    clearInputs();
  }

  function finish(won: boolean) {
    const total = xp + (won ? XP_WIN * lives : 0);
    const medal = won ? MEDALS[lives as 1 | 2 | 3] : null;
    setXp(total);
    setPhase(won ? "won" : "lost");
    const old = loadBest(deckId);
    if (!old || total > old.xp) {
      saveBest(deckId, { xp: total, medal: medal ?? old?.medal ?? null });
      setNewBest(Boolean(old));
    }
  }

  if (phase === "intro") {
    return (
      <section className="panel stack boss-intro">
        <div className="boss-face" aria-hidden="true">👾</div>
        <h2>The boss has {maxHp} health</h2>
        <p>The boss uses your {maxHp} weakest cards in this deck.</p>
        <ul className="rules">
          <li>A correct answer hits the boss. The boss loses 1 health.</li>
          <li>A wrong answer costs 1 of your {BOSS_LIVES} lives. The card comes back later.</li>
          <li>A partly correct answer does no damage. You keep your lives. The card comes back later.</li>
          <li>Correct answers in a row make a combo. A combo gives more XP.</li>
        </ul>
        {answered < maxHp && (
          <p className="note">
            {answered
              ? `You answered only ${answered} ${answered === 1 ? "card" : "cards"} in this deck. The boss also uses cards that you did not answer yet.`
              : "You did not answer cards in this deck yet. The boss uses cards in the order of the deck."}
          </p>
        )}
        {best && (
          <p className="muted small">
            Your best: {best.xp} XP{best.medal ? `, ${best.medal} medal` : ""}.
          </p>
        )}
        <p className="muted small">Your answers count as reviews. They change when each card comes back.</p>
        <div className="actions">
          <button className="btn primary" onClick={start}>
            Start the battle
          </button>
        </div>
      </section>
    );
  }

  if (phase === "won" || phase === "lost") {
    const won = phase === "won";
    const medal = won ? MEDALS[lives as 1 | 2 | 3] : null;
    return (
      <section className="panel stack boss-intro">
        <div className={`boss-face ${won ? "defeated" : ""}`} aria-hidden="true">
          {won ? "🏆" : "👾"}
        </div>
        <h2>{won ? "You defeated the boss" : "The boss won this time"}</h2>
        {medal && <p className={`medal ${medal.toLowerCase()}`}>{medal} medal</p>}
        <div className="stats" style={{ justifyContent: "center" }}>
          <span className="stat">
            <b>{xp}</b> XP
          </span>
          <span className="stat">
            <b>{bestCombo}</b> best combo
          </span>
          <span className="stat">
            <b>{maxHp - hp}</b> of {maxHp} hits
          </span>
        </div>
        {newBest && <p className="success">This is your new best score.</p>}
        <p className="muted small">
          {won ? "Fight again for a better medal." : "Study the cards that you missed. Then fight again."}
        </p>
        <div className="actions">
          <button className="btn primary" onClick={start}>
            Fight again
          </button>
          <Link className="btn" href={`/decks/${deckId}/topics`}>
            See your weak topics
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="stack">
      <section className="panel boss-hud" aria-label="Battle status">
        <div className="spread">
          <span className={`boss-face small ${outcome === "hit" ? "hit" : ""}`} aria-hidden="true">
            👾
          </span>
          <div className="boss-hp">
            <div className="spread small">
              <b>Boss</b>
              <span>
                {hp} / {maxHp} health
              </span>
            </div>
            <div className="bar hp" role="progressbar" aria-valuemin={0} aria-valuemax={maxHp} aria-valuenow={hp} aria-label="Boss health">
              <i style={{ width: `${(hp / maxHp) * 100}%` }} />
            </div>
          </div>
        </div>
        <div className="spread small">
          <span className="hearts" aria-label={`${lives} of ${BOSS_LIVES} lives`}>
            {Array.from({ length: BOSS_LIVES }, (_, k) => (
              <span key={k} className={k < lives ? "" : "lost"}>
                ♥
              </span>
            ))}
          </span>
          <span>
            <b>{xp}</b> XP{combo > 1 ? ` · combo ×${combo}` : ""}
          </span>
        </div>
      </section>

      {outcome && (
        <p className={outcome === "hit" ? "success" : outcome === "miss" ? "error" : "note"} role="status">
          {outcome === "hit"
            ? hp === 0
              ? "Hit! The boss has no health. You win."
              : `Hit! The boss lost 1 health.${combo > 1 ? ` Combo ×${combo}.` : ""}`
            : outcome === "miss"
              ? lives === 0
                ? "Miss. You have no lives. The boss wins."
                : "Miss. You lost 1 life. This card comes back later."
              : "Blocked. Your answer is partly correct. This card comes back later."}
        </p>
      )}

      <section key={`${card.id}-${queue.length}-${hp}-${lives}`} className="panel stack">
        <div className="spread small muted">
          <span>{card.topic}</span>
        </div>
        <QuestionText card={card} />
        <AnswerInputs
          card={card}
          answer={answer}
          chosen={chosen}
          confidence={confidence}
          locked={busy || !!result}
          correctOptions={result?.correctOptions ?? null}
          onAnswer={setAnswer}
          onChosen={setChosen}
          onConfidence={setConfidence}
          onSubmit={attack}
        />
        {error && <p className="error">{error}</p>}
        {!result && (
          <div className="actions">
            <button className="btn primary" disabled={!hasAnswer || !confidence || busy} onClick={attack}>
              {busy ? "The app checks your answer…" : "Attack"}
            </button>
            {!confidence && hasAnswer && <span className="hint">Choose how sure you are first.</span>}
          </div>
        )}
      </section>

      {result && (
        <ResultPanel
          key={result.reviewId}
          result={result}
          card={card}
          typed={answer}
          confidence={confidence ?? 1}
          source={source}
          last={hp === 0 || lives === 0}
          nextLabel={hp === 0 || lives === 0 ? "See the result" : "Next attack"}
          onNext={next}
          onAppealed={() => {}}
        />
      )}
    </div>
  );
}
