"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SpeakButton from "@/components/SpeakButton";
import { MAX_TEACH_TURNS } from "@/lib/teach";
import { postJson } from "@/app/study/[deckId]/StudySession";

type Topic = { topic: string; weak: boolean; rate: number | null };
type Message = { role: "student" | "learner"; text: string };
type Report = { summary: string; explainedWell: string[]; missing: string[]; wrong: string[] };

export default function TeachBack({ deckId, topics, initialTopic }: { deckId: string; topics: Topic[]; initialTopic: string | null }) {
  const [topic, setTopic] = useState<string | null>(initialTopic);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const opened = useRef<string | null>(null);

  const turns = messages.filter((m) => m.role === "learner").length;
  const atLimit = turns >= MAX_TEACH_TURNS;

  async function send(history: Message[], finish = false) {
    if (!topic) return;
    setBusy(true);
    setError(null);
    try {
      if (finish) {
        const r = await postJson<{ report: Report }>("/api/teach", { deckId, topic, messages: history, finish: true });
        setReport(r.report);
      } else {
        const r = await postJson<{ reply: string }>("/api/teach", { deckId, topic, messages: history });
        setMessages([...history, { role: "student", text: r.reply }]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "The AI did not answer. Try again.");
    } finally {
      setBusy(false);
    }
  }

  // The student starts the chat when the learner picks a topic.
  useEffect(() => {
    if (!topic || opened.current === topic) return;
    opened.current = topic;
    void send([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, busy]);

  function submit() {
    const text = input.trim();
    if (!text || busy || atLimit) return;
    const history: Message[] = [...messages, { role: "learner", text }];
    setMessages(history);
    setInput("");
    void send(history);
  }

  function restart() {
    opened.current = null;
    setTopic(null);
    setMessages([]);
    setReport(null);
    setError(null);
    setInput("");
  }

  if (!topic) {
    return (
      <section className="panel stack">
        <h2>Choose a topic</h2>
        <p className="muted small">Weak topics come first. Teach a weak topic to find the gaps in what you know.</p>
        <div className="options">
          {topics.map((t) => (
            <button key={t.topic} type="button" className="option" onClick={() => setTopic(t.topic)}>
              <span>{t.topic}</span>
              {t.weak ? <span className="tag weak-tag">Weak</span> : t.rate !== null && <span className="hint">{Math.round(t.rate * 100)}%</span>}
            </button>
          ))}
        </div>
      </section>
    );
  }

  if (report) {
    return (
      <section className="panel stack">
        <span className="tag">{topic}</span>
        <h2>Your result</h2>
        <p>{report.summary}</p>
        <ReportList title="You explained these points well" items={report.explainedWell} kind="met" />
        <ReportList title="You did not explain these points" items={report.missing} kind="missed" />
        <ReportList title="These statements are not correct" items={report.wrong} kind="missed" />
        <div className="actions">
          <button className="btn primary" onClick={restart}>
            Teach another topic
          </button>
          <Link className="btn" href={`/decks/${deckId}/topics`}>
            See your weak topics
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="panel stack">
      <div className="spread">
        <span className="tag">{topic}</span>
        <span className="hint">
          {turns} of {MAX_TEACH_TURNS} messages
        </span>
      </div>
      <div className="chat" aria-live="polite">
        {messages.map((m, k) => (
          <p key={k} className={`bubble ${m.role}`}>
            <b>{m.role === "student" ? "Student" : "You"}</b>
            {m.text}
          </p>
        ))}
        {busy && <p className="bubble student busy">The student thinks…</p>}
        <div ref={end} />
      </div>
      {error && (
        <p className="error">
          {error}{" "}
          {!messages.length && (
            <button className="btn link" onClick={() => send([])}>
              Try again
            </button>
          )}
        </p>
      )}
      {!atLimit ? (
        <label>
          Your explanation
          <textarea
            value={input}
            disabled={busy}
            placeholder="Explain it in your own words, as to a classmate."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") submit();
            }}
          />
        </label>
      ) : (
        <p className="note">You sent the maximum number of messages. Get your feedback now.</p>
      )}
      <div className="actions">
        {!atLimit && <SpeakButton value={input} onChange={setInput} onUsed={() => {}} disabled={busy} />}
        {!atLimit && (
          <button className="btn primary" disabled={busy || !input.trim()} onClick={submit}>
            Send
          </button>
        )}
        <button className={`btn ${atLimit ? "primary" : ""}`} disabled={busy || turns === 0} onClick={() => send(messages, true)}>
          Finish and get feedback
        </button>
        <button className="btn link" disabled={busy} onClick={restart}>
          Change the topic
        </button>
      </div>
    </section>
  );
}

function ReportList({ title, items, kind }: { title: string; items: string[]; kind: "met" | "missed" }) {
  if (!items.length) return null;
  return (
    <div className="stack" style={{ gap: 8 }}>
      <h3>{title}</h3>
      <ul className="points">
        {items.map((t, k) => (
          <li key={k} className={kind}>
            <span className="mark" aria-hidden="true">{kind === "met" ? "✓" : "✗"}</span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
