import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import { deckInsights } from "@/lib/topics";
import { loadSettingsRow } from "@/lib/settings";
import type { DeckRow } from "@/lib/types";
import TeachBack from "./TeachBack";

export default function TeachPage(props: PageProps<"/decks/[id]/teach">) {
  return (
    <main>
      <Suspense fallback={<p className="muted busy">The app gets your topics. Please wait.</p>}>
        <Teach params={props.params} searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}

async function Teach({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const [{ data: deck }, settings] = await Promise.all([
    supabase.from("decks").select("*").eq("id", id).maybeSingle<DeckRow>(),
    loadSettingsRow(supabase),
  ]);
  if (!deck) notFound();
  const { topics } = await deckInsights(supabase, id);
  const hasAi = Boolean(settings.keys[settings.card_provider]);
  const asked = typeof query.topic === "string" ? query.topic : null;

  return (
    <>
      <TopBar email={user.email} />
      <Link href="/" className="back">← Your decks</Link>
      <div className="stack" style={{ gap: 8 }}>
        <span className="tag">{deck.title}</span>
        <h1>Teach it back</h1>
        <p className="lede">
          The AI is a confused student. Explain a topic in your own words. At the end, the AI tells you what you explained
          well and what you missed.
        </p>
      </div>
      {!hasAi ? (
        <p className="error">
          Add an API key for your AI first. <Link href="/settings">Go to Settings</Link>.
        </p>
      ) : !topics.length ? (
        <p className="panel">This deck has no approved cards. Approve some cards first.</p>
      ) : (
        <TeachBack
          deckId={deck.id}
          topics={topics.map((t) => ({ topic: t.topic, weak: t.weak, rate: t.rate }))}
          initialTopic={asked && topics.some((t) => t.topic === asked) ? asked : null}
        />
      )}
    </>
  );
}
