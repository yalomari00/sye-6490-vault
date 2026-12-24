"use client";

import { useState, useSyncExternalStore } from "react";

const noSubscribe = () => () => {};
// The browser's time zone; null while the page renders on the server.
function useTimeZone(): string | null {
  return useSyncExternalStore(noSubscribe, () => Intl.DateTimeFormat().resolvedOptions().timeZone, () => null);
}
import type { Provider } from "@/lib/ai/types";
import type { CardDetail, StudyPrefs } from "@/lib/settings";
import { KINDS, KIND_LABEL, type QuestionMix } from "@/lib/types";

type KeyName = Provider | "typesafe";

const PROVIDER_CHOICES: { id: Provider; label: string }[] = [
  { id: "claude", label: "Claude (Anthropic)" },
  { id: "openai", label: "ChatGPT (OpenAI)" },
  { id: "gemini", label: "Gemini (Google)" },
];

const KEYS: { id: KeyName; label: string; where: string; url: string }[] = [
  { id: "claude", label: "Claude (Anthropic) API key", where: "Anthropic Console → API keys", url: "https://console.anthropic.com/settings/keys" },
  { id: "openai", label: "ChatGPT (OpenAI) API key", where: "OpenAI Platform → API keys", url: "https://platform.openai.com/api-keys" },
  { id: "gemini", label: "Gemini (Google) API key", where: "Google AI Studio → Get API key", url: "https://aistudio.google.com/apikey" },
  { id: "typesafe", label: "Jev (TypeSafe) API key", where: "TypeSafe console → API keys", url: "https://docs.typesafe.ai/api" },
];

type Result = { ok: boolean; message: string };

const KIND_HINT = {
  open: "You write 1 to 4 sentences. Jev grades the answer. Without a Jev key, your AI grades it.",
  tf: "You choose True or False. Jev grades it. Without a Jev key, the app checks it at once.",
  mcq: "You choose 1 of 4 options. Jev grades it. Without a Jev key, the app checks it at once.",
  multi: "You choose all correct options. Jev grades it. Without a Jev key, the app checks it at once.",
  cloze: "You write 1 to 3 missing words. Jev grades it. Without a Jev key, the app checks it at once.",
} as const;

const MIX_PRESETS: { label: string; mix: QuestionMix }[] = [
  { label: "Mixed", mix: { open: 50, mcq: 25, tf: 15, multi: 10, cloze: 0 } },
  { label: "Mostly quick", mix: { open: 20, mcq: 35, tf: 20, multi: 10, cloze: 15 } },
  { label: "Only written", mix: { open: 100, mcq: 0, tf: 0, multi: 0, cloze: 0 } },
  { label: "Only quick", mix: { open: 0, mcq: 40, tf: 25, multi: 15, cloze: 20 } },
];

const DETAIL_CHOICES: { id: CardDetail; label: string; text: string }[] = [
  { id: "basic", label: "Basic", text: "Only the most important ideas. Short answers." },
  { id: "standard", label: "Standard", text: "The main ideas, with why, how and compare questions." },
  { id: "detailed", label: "Detailed", text: "The main ideas and also the conditions, exceptions, steps and trade-offs." },
];

function NumberField({ label, hint, value, min, max, onChange }: { label: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <label>
      {label}
      <input type="number" inputMode="numeric" min={min} max={max} step={1} value={Number.isNaN(value) ? "" : value} onChange={(e) => onChange(e.target.valueAsNumber)} />
      <span className="hint">{hint}</span>
    </label>
  );
}

export default function SettingsForm({
  initialProvider,
  initialHints,
  initialPrefs,
}: {
  initialProvider: Provider;
  initialHints: Partial<Record<KeyName, string>>;
  initialPrefs: StudyPrefs;
}) {
  const timeZone = useTimeZone();
  const [provider, setProvider] = useState<Provider>(initialProvider);
  const [prefs, setPrefs] = useState<StudyPrefs>(initialPrefs);
  const setPref = <K extends keyof StudyPrefs>(k: K, v: StudyPrefs[K]) => setPrefs((p) => ({ ...p, [k]: v }));
  const [hints, setHints] = useState(initialHints);
  const [drafts, setDrafts] = useState<Partial<Record<KeyName, string>>>({});
  const [results, setResults] = useState<Partial<Record<KeyName, Result>>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function save(body: object) {
    setBusy(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "The app could not save your settings.");
      setProvider(json.provider);
      setHints(json.hints);
      if (json.prefs) setPrefs(json.prefs);
      setResults(json.results ?? {});
      setDrafts((d) => {
        const next = { ...d };
        for (const [k, r] of Object.entries(json.results ?? {}) as [KeyName, Result][]) if (r.ok) delete next[k];
        return next;
      });
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The app could not save your settings.");
    } finally {
      setBusy(false);
    }
  }

  const set = Object.fromEntries(Object.entries(drafts).filter(([, v]) => v && v.trim()));
  const { card_count, question_mix, card_detail, new_per_day, reviews_per_day } = prefs;
  const mixTotal = KINDS.reduce((sum, k) => sum + (Number.isNaN(question_mix[k]) ? 0 : question_mix[k]), 0);
  const prefsToSave = { card_count, question_mix, card_detail, new_per_day, reviews_per_day, ...(timeZone ? { time_zone: timeZone } : {}) };
  const missingMain = !hints[provider];

  return (
    <div className="stack">
      <section className="panel stack">
        <h2>AI for cards and feedback</h2>
        <p className="muted small">This AI makes the cards from your PDF and writes the feedback on your answers.</p>
        <div className="stack" style={{ gap: 8 }}>
          {PROVIDER_CHOICES.map((p) => (
            <label key={p.id} className="choice">
              <input type="radio" name="provider" checked={provider === p.id} onChange={() => setProvider(p.id)} />
              <span>
                {p.label}
                <span className="sub">{hints[p.id] ? `Key saved (ends in ${hints[p.id]})` : "No key yet"}</span>
              </span>
            </label>
          ))}
        </div>
        {missingMain && <p className="note">Add a key for this AI below. Without it, the app cannot make cards.</p>}
      </section>

      <section className="panel stack">
        <h2>New cards</h2>
        <NumberField
          label="Maximum number of cards"
          hint="5 to 40 for each file. The AI makes fewer cards when the file has few different concepts."
          value={prefs.card_count}
          min={5}
          max={40}
          onChange={(n) => setPref("card_count", n)}
        />
        <fieldset>
          <legend>
            Question types <span className="hint">(percent of the cards; the total must be 100%)</span>
          </legend>
          <div className="row">
            {MIX_PRESETS.map((p) => (
              <button key={p.label} type="button" className="btn small" onClick={() => setPref("question_mix", p.mix)}>
                {p.label}
              </button>
            ))}
          </div>
          <div className="mix">
            {KINDS.map((k) => (
              <label key={k} className="mix-row">
                <span>
                  {KIND_LABEL[k]}
                  <span className="sub">{KIND_HINT[k]}</span>
                </span>
                <span className="pct">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={100}
                    step={5}
                    aria-label={`${KIND_LABEL[k]} percent`}
                    value={Number.isNaN(question_mix[k]) ? "" : question_mix[k]}
                    onChange={(e) => setPref("question_mix", { ...question_mix, [k]: e.target.valueAsNumber })}
                  />
                  %
                </span>
              </label>
            ))}
          </div>
          <p className={mixTotal === 100 ? "muted small" : "error"}>
            Total: {mixTotal}%{mixTotal === 100 ? "" : ". Change the numbers so that the total is 100%."}
          </p>
        </fieldset>
        <fieldset>
          <legend>Level of detail</legend>
          {DETAIL_CHOICES.map((d) => (
            <label key={d.id} className="choice">
              <input type="radio" name="detail" checked={prefs.card_detail === d.id} onChange={() => setPref("card_detail", d.id)} />
              <span>
                {d.label}
                <span className="sub">{d.text}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <p className="muted small">These settings apply to new decks. They do not change decks that you already have.</p>
      </section>

      <section className="panel stack">
        <h2>Daily study</h2>
        <NumberField
          label="New cards per day"
          hint="The highest number of cards that you see for the first time each day, for each deck: 0 to 500."
          value={prefs.new_per_day}
          min={0}
          max={500}
          onChange={(n) => setPref("new_per_day", n)}
        />
        <NumberField
          label="Reviews per day"
          hint="The highest number of cards that you see again each day, for each deck: 0 to 2000."
          value={prefs.reviews_per_day}
          min={0}
          max={2000}
          onChange={(n) => setPref("reviews_per_day", n)}
        />
        <p className="muted small">A new day starts at midnight in your time zone{timeZone ? ` (${timeZone})` : ""}.</p>
      </section>

      <section className="panel stack">
        <h2>Grading</h2>
        <p className="muted small">
          If you add a Jev key, Jev grades your answers. If you do not add a Jev key, the AI that you chose above grades
          your answers.
        </p>
      </section>

      <section className="panel stack">
        <h2>Your API keys</h2>
        {KEYS.map((k) => (
          <div key={k.id} className="stack" style={{ gap: 4 }}>
            <label>
              {k.label}
              <input
                type="password"
                autoComplete="off"
                spellCheck={false}
                placeholder={hints[k.id] ? `Saved. The key ends in ${hints[k.id]}. Paste a new key to replace it.` : "Paste your key here."}
                value={drafts[k.id] ?? ""}
                onChange={(e) => setDrafts({ ...drafts, [k.id]: e.target.value })}
              />
            </label>
            <div className="spread small">
              <span className="muted">
                Get a key: <a href={k.url} target="_blank" rel="noreferrer">{k.where}</a>
              </span>
              {hints[k.id] && (
                <button className="btn link danger" disabled={busy} onClick={() => save({ remove: [k.id] })}>
                  Remove this key
                </button>
              )}
            </div>
            {results[k.id] && <p className={results[k.id]!.ok ? "success" : "error"}>{results[k.id]!.message}</p>}
          </div>
        ))}
      </section>

      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button className="btn primary" disabled={busy || mixTotal !== 100} onClick={() => save({ provider, set, prefs: prefsToSave })}>
          {busy ? "The app tests your keys. Please wait…" : "Save settings"}
        </button>
        {saved && !busy && <span className="muted small">The app saved your settings.</span>}
      </div>
    </div>
  );
}
