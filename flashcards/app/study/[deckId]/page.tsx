import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import StudySession, { type StudyCard } from "./StudySession";
import { dueCards } from "@/lib/queries";
import type { DeckRow } from "@/lib/types";

const SESSION_SIZE = 20;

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

  const { data: deck } = await supabase.from("decks").select("*").eq("id", deckId).maybeSingle<DeckRow>();
  if (!deck) notFound();
  const [rows, { data: signed }] = await Promise.all([
    dueCards(supabase, deckId, SESSION_SIZE),
    supabase.storage.from("pdfs").createSignedUrl(deck.pdf_path, 3600),
  ]);
  const due = rows.map<StudyCard>(({ id, question, topic, source_page }) => ({ id, question, topic, source_page }));

  return (
    <>
      <TopBar email={user.email} />
      <p>
        <Link href="/">← Your decks</Link>
      </p>
      <h1>Study: {deck.title}</h1>
      {due.length ? (
        <StudySession cards={due} pdfUrl={signed?.signedUrl ?? null} />
      ) : (
        <p className="panel">
          No cards in this deck are due now. Come back later. You can also{" "}
          <Link href={`/decks/${deck.id}/cards`}>check and approve more cards</Link>.
        </p>
      )}
    </>
  );
}
