"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { countPages } from "@/lib/pdf";
import TopBar from "@/components/TopBar";

const MAX_MB = 50;

export default function NewDeckPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [step, setStep] = useState<"idle" | "upload" | "write">("idle");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (step !== "write") return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [step]);

  function pick(f: File | null) {
    setError(null);
    if (f && f.type !== "application/pdf") return setError("Choose a PDF file.");
    if (f && f.size > MAX_MB * 1024 * 1024) return setError(`The file is larger than ${MAX_MB} MB.`);
    setFile(f);
    if (f && !title) setTitle(f.name.replace(/\.pdf$/i, ""));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setError(null);
    setStep("upload");
    try {
      const pageCount = await countPages(file);
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Sign in again. Then try again.");
      const pdfPath = `${user.id}/${crypto.randomUUID()}.pdf`;
      const { error: upError } = await supabase.storage
        .from("pdfs")
        .upload(pdfPath, file, { contentType: "application/pdf" });
      if (upError) throw new Error(`The app could not upload the PDF: ${upError.message}`);

      setSeconds(0);
      setStep("write");
      const res = await fetch("/api/decks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() || file.name, pdfPath, pageCount }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "The AI could not make the cards.");
      router.push(`/decks/${body.id}/cards`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred. Try again.");
      setStep("idle");
    }
  }

  const busy = step !== "idle";
  return (
    <main>
      <TopBar />
      <Link href="/" className="back">← Your decks</Link>
      <div className="stack" style={{ gap: 8 }}>
        <h1>New deck</h1>
        <p className="lede">Choose a chapter PDF. The AI reads it and makes the cards. You check them before you study.</p>
      </div>
      <form className="panel stack" onSubmit={submit}>
        <label>
          Chapter PDF (up to {MAX_MB} MB)
          <input type="file" accept="application/pdf" disabled={busy} onChange={(e) => pick(e.target.files?.[0] ?? null)} />
        </label>
        <label>
          Deck name
          <input value={title} maxLength={120} disabled={busy} onChange={(e) => setTitle(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        {step === "upload" && <p className="note busy">The app uploads the PDF. Please wait.</p>}
        {step === "write" && (
          <p className="note busy">
            The AI reads the chapter and writes the cards. This takes 1 to 4 minutes. Keep this page open. ({seconds} s)
          </p>
        )}
        <div className="actions">
          <button className="btn primary" disabled={!file || busy}>
            Make the cards
          </button>
        </div>
      </form>
    </main>
  );
}
