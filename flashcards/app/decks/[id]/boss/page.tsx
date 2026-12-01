import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import { bossCards } from "@/lib/boss";
import { loadSettingsRow } from "@/lib/settings";
import type { DeckRow } from "@/lib/types";
import BossBattle from "./BossBattle";

export default function BossPage(props: PageProps<"/decks/[id]/boss">) {
  return (
    <main>
      <Suspense fallback={<p className="muted busy">The boss gets ready. Please wait.</p>}>
        <Boss params={props.params} />
      </Suspense>
    </main>
  );
}

async function Boss({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const [{ data: deck }, settings] = await Promise.all([
    supabase.from("decks").select("*").eq("id", id).maybeSingle<DeckRow>(),
    loadSettingsRow(supabase),
  ]);
  if (!deck) notFound();
  // Written answers need Jev or the user's AI to grade them.
  const quickOnly = !settings.keys.typesafe && !settings.keys[settings.card_provider];
  const [{ cards, answered }, { data: signed }] = await Promise.all([
    bossCards(supabase, id, quickOnly),
    supabase.storage.from("pdfs").createSignedUrl(deck.pdf_path, 3600),
  ]);

  return (
    <>
      <TopBar email={user.email} />
      <Link href="/" className="back">← Your decks</Link>
      <div className="stack" style={{ gap: 8 }}>
        <span className="tag">{deck.title}</span>
        <h1>Boss battle</h1>
      </div>
      {quickOnly && (
        <p className="note">
          You have no API key, so the boss uses only quick questions. <Link href="/settings">Add a key in Settings</Link> to
          fight with written answers too.
        </p>
      )}
      {cards.length ? (
        <BossBattle
          key={cards.map((c) => c.id).join()}
          deckId={deck.id}
          // The correct answers stay on the server.
          cards={cards.map(({ id, kind, question, options, topic, source_page }) => ({ id, kind, question, options, topic, source_page }))}
          answered={answered}
          source={signed?.signedUrl ? { url: signed.signedUrl, type: deck.source_type } : null}
        />
      ) : (
        <p className="panel">
          {quickOnly ? "This deck has no approved quick questions." : "This deck has no approved cards."} Approve some cards first.
        </p>
      )}
    </>
  );
}
