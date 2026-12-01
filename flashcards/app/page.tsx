import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import DeleteDeckButton from "@/components/DeleteDeckButton";
import { deckCounts } from "@/lib/queries";
import { loadSettingsRow } from "@/lib/settings";
import type { DeckRow } from "@/lib/types";

export default function HomePage() {
  return (
    <main>
      <Suspense fallback={<p className="muted">The app gets your decks. Please wait.</p>}>
        <Decks />
      </Suspense>
    </main>
  );
}

async function Decks() {
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const [{ data: decks }, counts, settings] = await Promise.all([
    supabase.from("decks").select("*").order("created_at", { ascending: false }).returns<DeckRow[]>(),
    deckCounts(supabase),
    loadSettingsRow(supabase),
  ]);
  const hasAiKey = Boolean(settings.keys[settings.card_provider]);

  return (
    <>
      <TopBar email={user.email} />
      {!hasAiKey && (
        <p className="note">
          Add your own API key before you start. Go to <Link href="/settings">Settings</Link>.
        </p>
      )}
      <div className="spread">
        <h1>Your decks</h1>
        <Link href="/decks/new" className="btn primary">
          New deck from a PDF
        </Link>
      </div>
      {!decks?.length && (
        <p className="panel muted">You have no decks. Upload a chapter PDF. The AI will make the cards.</p>
      )}
      {decks?.map((deck) => {
        const { drafts, approved, due } = counts.get(deck.id) ?? { drafts: 0, approved: 0, due: 0 };
        return (
          <section key={deck.id} className="panel stack">
            <div className="spread">
              <h2>{deck.title}</h2>
              <span className="muted small">{deck.page_count} pages</span>
            </div>
            {deck.status === "generating" && <p className="note busy">The AI makes the cards now. Please wait.</p>}
            {deck.status === "failed" && <p className="error">The AI could not make the cards: {deck.error}</p>}
            {deck.status === "ready" && (
              <p className="muted small">
                {approved} approved · {drafts} to check · {due} due now
              </p>
            )}
            <div className="row">
              {deck.status === "ready" && (
                <Link href={`/decks/${deck.id}/cards`} className={`btn ${drafts ? "primary" : ""}`}>
                  {drafts ? `Check ${drafts} new cards` : "See cards"}
                </Link>
              )}
              {deck.status === "ready" && approved > 0 && (
                <Link href={`/study/${deck.id}`} className={`btn ${!drafts && due ? "primary" : ""}`}>
                  {due ? `Study ${due} due cards` : "No cards are due"}
                </Link>
              )}
              <DeleteDeckButton deckId={deck.id} title={deck.title} />
            </div>
          </section>
        );
      })}
    </>
  );
}
