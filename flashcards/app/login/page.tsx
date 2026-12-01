"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessage({ kind: "error", text: error.message });
        setBusy(false);
        return;
      }
      router.push("/");
      router.refresh();
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setBusy(false);
    if (error) return setMessage({ kind: "error", text: error.message });
    if (data.session) {
      router.push("/");
      router.refresh();
    } else {
      setMessage({ kind: "info", text: "We made your account. Open the link in the email from us. Then sign in." });
    }
  }

  return (
    <main className="narrow">
      <div className="stack" style={{ gap: 10 }}>
        <span className="brand">
          <span className="brand-mark" aria-hidden="true">F</span>
          Flashcards
        </span>
        <h1>Study smarter, one card a day.</h1>
        <p className="lede">Upload a chapter. The AI makes the cards and grades your answers.</p>
      </div>
      <form className="panel stack" onSubmit={submit}>
        <h2>{mode === "signin" ? "Sign in" : "Make an account"}</h2>
        <label>
          Email
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            minLength={8}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {message && <p className={message.kind === "error" ? "error" : "note"}>{message.text}</p>}
        <div className="actions">
          <button className="btn primary" disabled={busy}>
            {mode === "signin" ? "Sign in" : "Make account"}
          </button>
          <button
            type="button"
            className="btn link"
            onClick={() => {
              setMode(mode === "signin" ? "signup" : "signin");
              setMessage(null);
            }}
          >
            {mode === "signin" ? "I need an account" : "I already have an account"}
          </button>
        </div>
      </form>
    </main>
  );
}
