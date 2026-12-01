import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import StudySession, { type StudyCard } from "./StudySession";
import { studyPlan } from "@/lib/queries";
import { deckInsights } from "@/lib/topics";
import { loadSettingsRow } from "@/lib/settings";
import { startOfToday } from "@/lib/day";
import { loadActiveSession, type SessionMode } from "@/lib/sessions";
import type { DeckRow } from "@/lib/types";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
// The correct answers stay on the server; the browser only gets what it needs to show the question.
const toStudyCard = ({ id, kind, question, options, topic, source_page }: StudyCard): StudyCard => ({ id, kind, question, options, topic, source_page });

export default function StudyPage(props: PageProps<"/study/[deckId]">) {
  return (
    <main>
      <Suspense fallback={<p className="muted busy">The app gets your cards. Please wait.</p>}>
        <Study params={props.params} searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}

async function Study({
  params,
  searchParams,
}: {
  params: Promise<{ deckId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ deckId }, query] = await Promise.all([params, searchParams]);
  const practice = query.practice === "weak";
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const [{ data: deck }, settings] = await Promise.all([
    supabase.from("decks").select("*").eq("id", deckId).maybeSingle<DeckRow>(),
    loadSettingsRow(supabase),
  ]);
  if (!deck) notFound();
  const { data: signed } = await supabase.storage.from("pdfs").createSignedUrl(deck.pdf_path, 3600);
  const source = signed?.signedUrl ? { url: signed.signedUrl, type: deck.source_type } : null;

  const header = (label: string) => (
    <>
      <TopBar email={user.email} />
      <Link href="/" className="back">← Your decks</Link>
      <div className="stack" style={{ gap: 8 }}>
        <span className="tag">{label}</span>
        <h1>{deck.title}</h1>
      </div>
    </>
  );

  const dayStart = startOfToday(settings.time_zone);
  const mode: SessionMode = practice ? "weak" : "due";
  const active = await loadActiveSession(supabase, deckId, mode, dayStart);
  const session = (cards: StudyCard[]) =>
    active ? (
      <StudySession
        key={active.session.id}
        sessionId={active.session.id}
        mode={mode}
        cards={active.cards.map(toStudyCard)}
        initialDone={active.session.done}
        initialDrafts={active.session.drafts}
        initialPosition={active.session.position}
        source={source}
        deckId={deck.id}
      />
    ) : (
      <StudySession key="new" sessionId={null} mode={mode} cards={cards} source={source} deckId={deck.id} />
    );
  const resumed = active && (
    <p className="note">
      You continue your session from earlier: {Object.keys(active.session.done).length} of {active.cards.length} cards are done.
    </p>
  );

  // Practice: only cards from weak topics, outside the daily limits. Answers still update each card's schedule.
  if (practice) {
    const cards = active ? [] : (await deckInsights(supabase, deckId)).practice.map(toStudyCard);
    return (
      <>
        {header("Practice: weak topics")}
        <p className="muted small">
          These cards come from your weak topics. The cards that you missed most come first.{" "}
          <Link href={`/decks/${deck.id}/topics`}>See your topics</Link>.
        </p>
        {resumed}
        {active || cards.length ? (
          session(cards)
        ) : (
          <p className="panel">You have no weak topics in this deck now. Good work.</p>
        )}
      </>
    );
  }

  const { queue, summary } = await studyPlan(supabase, deckId, settings, dayStart);
  const reviewsToday = Math.min(summary.reviewsDue, summary.reviewsLeft);
  const newToday = Math.min(summary.newWaiting, summary.newLeft);
  const atLimit =
    (summary.reviewsDue > 0 && summary.reviewsLeft === 0) || (summary.newWaiting > 0 && summary.newLeft === 0);

  return (
    <>
      {header("Study")}
      <p className="muted small">
        Today: {plural(reviewsToday, "review")} and {plural(newToday, "new card")}. Your daily limits for each deck
        are {plural(settings.reviews_per_day, "review")} and {plural(settings.new_per_day, "new card")}.{" "}
        <Link href="/settings">Change the limits</Link>.
      </p>
      {resumed}
      {active || queue.length ? (
        session(queue.map(toStudyCard))
      ) : atLimit ? (
        <p className="panel">
          You reached your daily limit for this deck. Come back tomorrow. You can also{" "}
          <Link href={`/decks/${deck.id}/topics`}>practice your weak topics</Link> or{" "}
          <Link href="/settings">change the limits</Link>.
        </p>
      ) : (
        <p className="panel">
          No cards in this deck are due now. Come back later. You can also{" "}
          <Link href={`/decks/${deck.id}/topics`}>practice your weak topics</Link>.
        </p>
      )}
    </>
  );
}
