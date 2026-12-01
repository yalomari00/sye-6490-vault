import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import DeleteDeckButton from "@/components/DeleteDeckButton";
import { deckCounts } from "@/lib/queries";
import { loadSettingsRow } from "@/lib/settings";
import { startOfToday } from "@/lib/day";
import type { DeckRow } from "@/lib/types";

export default function HomePage() {
  return (
    <main>
      <Suspense fallback={<p className="muted busy">The app gets your decks. Please wait.</p>}>
        <Decks />
      </Suspense>
    </main>
  );
}

async function Decks() {
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const settings = await loadSettingsRow(supabase);
  const [{ data: decks }, counts] = await Promise.all([
    supabase.from("decks").select("*").order("created_at", { ascending: false }).returns<DeckRow[]>(),
    deckCounts(supabase, settings, startOfToday(settings.time_zone)),
  ]);
  const hasAiKey = Boolean(settings.keys[settings.card_provider]);

  return (
    <>
      <TopBar email={user.email} />
      <div className="stack" style={{ gap: 8 }}>
        <h1>Your decks</h1>
        <p className="lede">Upload a chapter. The AI makes the cards. Then study a little every day.</p>
      </div>
      {!hasAiKey && (
        <p className="note">
          Add your own API key before you start. <Link href="/settings">Go to Settings</Link>
        </p>
      )}
      <div className="actions">
        <Link href="/decks/new" className="btn primary">
          New deck from a file
        </Link>
      </div>
      {!decks?.length && (
        <section className="panel empty">
          <h2>No decks yet</h2>
          <p className="muted">Upload a chapter: PDF, DOCX, TXT or MD. The AI makes the cards for you.</p>
        </section>
      )}
      {decks?.map((deck) => {
        const c = counts.get(deck.id);
        const drafts = c?.drafts ?? 0;
        const approved = c?.approved ?? 0;
        const due = c?.today ?? 0;
        const limited = Boolean(c && c.today < c.reviewsDue + c.newWaiting);
        return (
          <section key={deck.id} className="panel deck">
            <div className="deck-head">
              <h2>{deck.title}</h2>
              <span className="tag">
                {deck.page_count} {deck.source_type === "text" ? (deck.page_count === 1 ? "part" : "parts") : deck.page_count === 1 ? "page" : "pages"}
              </span>
            </div>
            {deck.status === "generating" && <p className="note busy">The AI makes the cards now. Please wait.</p>}
            {deck.status === "failed" && <p className="error">The AI could not make the cards: {deck.error}</p>}
            {deck.status === "ready" && (
              <div className="stats">
                <span className="stat">
                  <b>{due}</b> to study today{limited ? " (limit)" : ""}
                </span>
                <span className="stat">
                  <b>{approved}</b> approved
                </span>
                {drafts > 0 && (
                  <span className="stat">
                    <b>{drafts}</b> to check
                  </span>
                )}
              </div>
            )}
            <div className="actions">
              {deck.status === "ready" && approved > 0 && (
                <Link href={`/study/${deck.id}`} className={`btn ${!drafts && due ? "primary" : ""}`}>
                  {due ? `Study ${due} cards` : "No cards to study now"}
                </Link>
              )}
              {deck.status === "ready" && (
                <Link href={`/decks/${deck.id}/cards`} className={`btn ${drafts ? "primary" : ""}`}>
                  {drafts ? `Check ${drafts} new cards` : "See cards"}
                </Link>
              )}
              {deck.status === "ready" && approved > 0 && (
                <Link href={`/decks/${deck.id}/topics`} className="btn">
                  Weak topics
                </Link>
              )}
            </div>
            {deck.status === "ready" && approved > 0 && (
              <div className="actions pair">
                <Link href={`/decks/${deck.id}/teach`} className="btn small">
                  Teach it back
                </Link>
                <Link href={`/decks/${deck.id}/boss`} className="btn small">
                  Boss battle
                </Link>
              </div>
            )}
            <div className="actions">
              <DeleteDeckButton deckId={deck.id} title={deck.title} />
            </div>
          </section>
        );
      })}
    </>
  );
}
