"use client";

import { useRef, useState, useSyncExternalStore } from "react";

// The browser's Web Speech API (Chrome, Edge and Safari; not Firefox). Not in TypeScript's DOM types everywhere.
type Alternative = { transcript: string };
type ResultItem = { isFinal: boolean; 0: Alternative };
type RecognitionEvent = { results: ArrayLike<ResultItem> };
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start(): void;
  stop(): void;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | null {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const noSubscribe = () => () => {};
// False on the server and in browsers without speech input, so the button only renders where it works.
function useSpeechSupported() {
  return useSyncExternalStore(noSubscribe, () => recognitionCtor() !== null, () => false);
}

const MESSAGES: Record<string, string> = {
  "not-allowed": "The browser cannot use the microphone. Allow the microphone for this site, then try again.",
  "service-not-allowed": "The browser cannot use the microphone. Allow the microphone for this site, then try again.",
  "no-speech": "The app heard no speech. Try again.",
  "audio-capture": "The app cannot find a microphone.",
  network: "Speech input needs an internet connection. Try again.",
};

function MicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v4" />
    </svg>
  );
}

export default function SpeakButton({
  value,
  onChange,
  onUsed,
  disabled,
}: {
  value: string;
  onChange: (text: string) => void;
  onUsed: () => void;
  disabled?: boolean;
}) {
  const supported = useSpeechSupported();
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);

  if (!supported) return null;

  function start() {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    setError(null);
    const base = value.trim();
    const r = new Ctor();
    r.lang = navigator.language || "en-US";
    r.interimResults = true;
    r.continuous = true;
    r.onresult = (e) => {
      let spoken = "";
      for (let k = 0; k < e.results.length; k++) spoken += e.results[k][0].transcript;
      onChange([base, spoken.trim()].filter(Boolean).join(" "));
      onUsed();
    };
    r.onerror = (e) => setError(MESSAGES[e.error] ?? "Speech input stopped. Try again.");
    r.onend = () => setListening(false);
    rec.current = r;
    r.start();
    setListening(true);
  }

  function stop() {
    rec.current?.stop();
    setListening(false);
  }

  return (
    <>
      <button
        type="button"
        className={`btn ${listening ? "recording" : ""}`}
        disabled={disabled}
        aria-pressed={listening}
        onClick={listening ? stop : start}
      >
        <MicIcon />
        {listening ? "Stop" : "Speak"}
      </button>
      {listening && <span className="hint">Speak now. Then click Stop. You can change the text before you send it.</span>}
      {error && <p className="error" style={{ flexBasis: "100%" }}>{error}</p>}
    </>
  );
}
