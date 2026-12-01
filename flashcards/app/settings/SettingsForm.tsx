"use client";

import { useState } from "react";
import type { Provider } from "@/lib/ai/types";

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

export default function SettingsForm({
  initialProvider,
  initialHints,
}: {
  initialProvider: Provider;
  initialHints: Partial<Record<KeyName, string>>;
}) {
  const [provider, setProvider] = useState<Provider>(initialProvider);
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
        <button className="btn primary" disabled={busy} onClick={() => save({ provider, set })}>
          {busy ? "The app tests your keys. Please wait…" : "Save settings"}
        </button>
        {saved && !busy && <span className="muted small">The app saved your settings.</span>}
      </div>
    </div>
  );
}
