"use client";

import { useState, useSyncExternalStore } from "react";

const noSubscribe = () => () => {};
// The browser's time zone; null while the page renders on the server.
function useTimeZone(): string | null {
  return useSyncExternalStore(noSubscribe, () => Intl.DateTimeFormat().resolvedOptions().timeZone, () => null);
}
import type { Provider } from "@/lib/ai/types";
import type { CardDetail, StudyPrefs } from "@/lib/settings";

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

const DETAIL_CHOICES: { id: CardDetail; label: string; text: string }[] = [
  { id: "basic", label: "Basic", text: "Only the main ideas and the key terms. Short answers." },
  { id: "standard", label: "Standard", text: "The main ideas, with why, how and compare questions." },
  { id: "detailed", label: "Detailed", text: "The main ideas and the details: numbers, examples, lists and steps." },
];

function NumberField({ label, hint, value, min, max, onChange }: { label: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <label>
      {label}
      <input type="number" inputMode="numeric" min={min} max={max} step={1} value={Number.isNaN(value) ? "" : value} style={{ maxWidth: 140 }} onChange={(e) => onChange(e.target.valueAsNumber)} />
      <span className="muted small" style={{ fontWeight: 400 }}>{hint}</span>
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
  const { card_count, card_detail, new_per_day, reviews_per_day } = prefs;
  const prefsToSave = { card_count, card_detail, new_per_day, reviews_per_day, ...(timeZone ? { time_zone: timeZone } : {}) };
  const missingMain = !hints[provider];

  return (
    <div className="stack">
      <section className="panel stack">
        <h2>AI for cards and feedback</h2>
        <p className="muted small">This AI makes the cards from your PDF and writes the feedback on your answers.</p>
        <div className="stack" style={{ gap: 8 }}>
          {PROVIDER_CHOICES.map((p) => (
            <label key={p.id} className="row" style={{ fontWeight: 500, flexWrap: "nowrap" }}>
              <input
                type="radio"
                name="provider"
                style={{ width: "auto" }}
                checked={provider === p.id}
                onChange={() => setProvider(p.id)}
              />
              {p.label}
              {!hints[p.id] && <span className="muted small">(no key yet)</span>}
            </label>
          ))}
        </div>
        {missingMain && <p className="note">Add a key for this AI below. Without it, the app cannot make cards.</p>}
      </section>

      <section className="panel stack">
        <h2>Cards from a PDF</h2>
        <NumberField
          label="Number of cards"
          hint="The AI makes about this number of cards for each chapter: 5 to 40."
          value={prefs.card_count}
          min={5}
          max={40}
          onChange={(n) => setPref("card_count", n)}
        />
        <fieldset className="stack" style={{ border: 0, padding: 0, margin: 0, gap: 8 }}>
          <legend className="small" style={{ fontWeight: 600, marginBottom: 6 }}>Level of detail</legend>
          {DETAIL_CHOICES.map((d) => (
            <label key={d.id} className="row" style={{ fontWeight: 500, flexWrap: "nowrap", alignItems: "flex-start" }}>
              <input type="radio" name="detail" style={{ width: "auto", marginTop: 4 }} checked={prefs.card_detail === d.id} onChange={() => setPref("card_detail", d.id)} />
              <span>
                {d.label} <span className="muted small" style={{ fontWeight: 400 }}>— {d.text}</span>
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
          <div key={k.id} className="stack" style={{ gap: 6 }}>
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
            {results[k.id] && <p className={results[k.id]!.ok ? "note" : "error"}>{results[k.id]!.message}</p>}
          </div>
        ))}
      </section>

      {error && <p className="error">{error}</p>}
      <div className="row">
        <button className="btn primary" disabled={busy} onClick={() => save({ provider, set, prefs: prefsToSave })}>
          {busy ? "The app tests your keys. Please wait…" : "Save settings"}
        </button>
        {saved && !busy && <span className="muted small">The app saved your settings.</span>}
      </div>
    </div>
  );
}
