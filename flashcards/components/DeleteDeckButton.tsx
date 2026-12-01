"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteDeckButton({ deckId, title }: { deckId: string; title: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    if (!confirm(`Delete the deck "${title}"? This deletes all its cards and your answers. You cannot undo this.`)) return;
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/decks/${deckId}`, { method: "DELETE" });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "The app could not delete the deck. Try again.");
      setBusy(false);
      return;
    }
    router.refresh();
  }

  return (
    <>
      <button className="btn ghost danger" onClick={remove} disabled={busy}>
        {busy ? "Please wait…" : "Delete deck"}
      </button>
      {error && <p className="error">{error}</p>}
    </>
  );
}
