import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import CardsEditor from "./CardsEditor";
import type { CardRow, DeckRow } from "@/lib/types";

export default function CardsPage(props: PageProps<"/decks/[id]/cards">) {
  return (
    <main>
      <Suspense fallback={<p className="muted">Loading the cards…</p>}>
        <Cards params={props.params} />
      </Suspense>
    </main>
  );
}

async function Cards({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const [{ data: deck }, { data: cards }] = await Promise.all([
    supabase.from("decks").select("*").eq("id", id).maybeSingle<DeckRow>(),
    supabase.from("cards").select("*").eq("deck_id", id).neq("status", "deleted").order("position").returns<CardRow[]>(),
  ]);
  if (!deck) notFound();

  return (
    <>
      <TopBar email={user.email} />
      <p>
        <Link href="/">← Your decks</Link>
      </p>
      <h1>Check the cards: {deck.title}</h1>
      <p className="muted">
        Read each card. Approve it, change it, or delete it. Only approved cards come up when you study.
      </p>
      {deck.status === "failed" && <p className="error">Making the cards failed: {deck.error}</p>}
      {deck.status === "generating" && <p className="note busy">The AI is still making the cards. Reload in a minute.</p>}
      <CardsEditor deckId={deck.id} initialCards={cards ?? []} />
    </>
  );
}
