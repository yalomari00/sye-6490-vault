import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import StudySession, { type StudyCard } from "./StudySession";
import { studyPlan } from "@/lib/queries";
import { loadSettingsRow } from "@/lib/settings";
import { startOfToday } from "@/lib/day";
import type { DeckRow } from "@/lib/types";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function StudyPage(props: PageProps<"/study/[deckId]">) {
  return (
    <main>
      <Suspense fallback={<p className="muted">The app gets your cards. Please wait.</p>}>
        <Study params={props.params} />
      </Suspense>
    </main>
  );
}

async function Study({ params }: { params: Promise<{ deckId: string }> }) {
  const { deckId } = await params;
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const [{ data: deck }, settings] = await Promise.all([
    supabase.from("decks").select("*").eq("id", deckId).maybeSingle<DeckRow>(),
    loadSettingsRow(supabase),
  ]);
  if (!deck) notFound();
  const [{ queue, summary }, { data: signed }] = await Promise.all([
    studyPlan(supabase, deckId, settings, startOfToday(settings.time_zone)),
    supabase.storage.from("pdfs").createSignedUrl(deck.pdf_path, 3600),
  ]);
  const cards = queue.map<StudyCard>(({ id, question, topic, source_page }) => ({ id, question, topic, source_page }));
  const reviewsToday = Math.min(summary.reviewsDue, summary.reviewsLeft);
  const newToday = Math.min(summary.newWaiting, summary.newLeft);
  const atLimit =
    (summary.reviewsDue > 0 && summary.reviewsLeft === 0) || (summary.newWaiting > 0 && summary.newLeft === 0);

  return (
    <>
      <TopBar email={user.email} />
      <Link href="/" className="back">← Your decks</Link>
      <div className="stack" style={{ gap: 8 }}>
        <span className="tag">Study</span>
        <h1>{deck.title}</h1>
      </div>
      <p className="muted small">
        Today: {plural(reviewsToday, "review")} and {plural(newToday, "new card")}. Your daily limits for each deck
        are {plural(settings.reviews_per_day, "review")} and {plural(settings.new_per_day, "new card")}.{" "}
        <Link href="/settings">Change the limits</Link>.
      </p>
      {cards.length ? (
        <StudySession cards={cards} pdfUrl={signed?.signedUrl ?? null} />
      ) : atLimit ? (
        <p className="panel">
          You reached your daily limit for this deck. Come back tomorrow. You can also{" "}
          <Link href="/settings">change the limits in Settings</Link>.
        </p>
      ) : (
        <p className="panel">
          No cards in this deck are due now. Come back later. You can also{" "}
          <Link href={`/decks/${deck.id}/cards`}>check and approve more cards</Link>.
        </p>
      )}
    </>
  );
}
