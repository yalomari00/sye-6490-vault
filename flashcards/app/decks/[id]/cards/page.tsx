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
      <Suspense fallback={<p className="muted">The app gets the cards. Please wait.</p>}>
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
      <Link href="/" className="back">← Your decks</Link>
      <div className="stack" style={{ gap: 8 }}>
        <span className="tag">{deck.title}</span>
        <h1>Check the cards</h1>
        <p className="lede">Read each card. Then approve, change or delete it. You study only the approved cards.</p>
      </div>
      {deck.status === "failed" && <p className="error">The AI could not make the cards: {deck.error}</p>}
      {deck.status === "generating" && <p className="note busy">The AI makes the cards now. Reload this page in one minute.</p>}
      <CardsEditor deckId={deck.id} initialCards={cards ?? []} unit={deck.source_type === "text" ? "part" : "page"} />
    </>
  );
}
