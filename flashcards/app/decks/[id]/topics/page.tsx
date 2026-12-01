import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import { deckInsights, WEAK_RATE } from "@/lib/topics";
import type { DeckRow } from "@/lib/types";

export default function TopicsPage(props: PageProps<"/decks/[id]/topics">) {
  return (
    <main>
      <Suspense fallback={<p className="muted busy">The app gets your results. Please wait.</p>}>
        <Topics params={props.params} />
      </Suspense>
    </main>
  );
}

const pct = (n: number) => `${Math.round(n * 100)}%`;

async function Topics({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const { data: deck } = await supabase.from("decks").select("*").eq("id", id).maybeSingle<DeckRow>();
  if (!deck) notFound();
  const insights = await deckInsights(supabase, id);
  const weak = insights.topics.filter((t) => t.weak);
  const answeredAny = insights.topics.some((t) => t.answered > 0);

  return (
    <>
      <TopBar email={user.email} />
      <Link href="/" className="back">← Your decks</Link>
      <div className="stack" style={{ gap: 8 }}>
        <span className="tag">{deck.title}</span>
        <h1>Weak topics</h1>
        <p className="lede">
          A topic is weak when less than {pct(WEAK_RATE)} of your answers got Good or Easy. Practice the weak topics first.
        </p>
      </div>

      {!answeredAny ? (
        <section className="panel empty">
          <h2>No results yet</h2>
          <p className="muted">Study some cards first. Then this page shows your strong and weak topics.</p>
          <div className="actions">
            <Link className="btn primary" href={`/study/${deck.id}`}>
              Study now
            </Link>
          </div>
        </section>
      ) : (
        <>
          <section className="panel stack">
            <h2>{weak.length ? `${weak.length} weak ${weak.length === 1 ? "topic" : "topics"}` : "No weak topics"}</h2>
            <p className="muted">
              {weak.length
                ? `Practice ${insights.practice.length} cards from these topics. The cards that you missed most come first.`
                : "All topics that you studied are at 70% or more. Good work."}
            </p>
            {weak.length > 0 && (
              <div className="actions">
                <Link className="btn primary" href={`/study/${deck.id}?practice=weak`}>
                  Practice weak topics
                </Link>
                <Link className="btn" href={`/decks/${deck.id}/teach?topic=${encodeURIComponent(weak[0].topic)}`}>
                  Teach a weak topic back
                </Link>
                <Link className="btn" href={`/decks/${deck.id}/boss`}>
                  Fight the boss
                </Link>
              </div>
            )}
          </section>

          <section className="panel stack">
            <h2>Topics</h2>
            <ul className="topics">
              {insights.topics.map((t) => (
                <li key={t.topic} className={t.weak ? "weak" : ""}>
                  <div className="spread">
                    <span className="topic-name">{t.topic}</span>
                    <span className="topic-rate">{t.rate === null ? "Not studied" : pct(t.rate)}</span>
                  </div>
                  <div className="bar">
                    <i style={{ width: t.rate === null ? 0 : pct(t.rate) }} />
                  </div>
                  <span className="hint">
                    {t.answered ? `${t.right} of ${t.answered} answers right` : `${t.cards} cards, no answers yet`}
                    {t.sureButWrong > 0 ? ` · sure but wrong ${t.sureButWrong}×` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {(insights.sure > 0 || insights.unsure > 0) && (
            <section className="panel stack">
              <h2>How sure were you?</h2>
              <div className="stats">
                <span className="stat">
                  <b>{insights.sure ? pct(1 - insights.sureButWrong / insights.sure) : "–"}</b> right when you were sure
                </span>
                <span className="stat">
                  <b>{insights.sureButWrong}</b> sure but wrong
                </span>
                <span className="stat">
                  <b>{insights.unsureButRight}</b> not sure but right
                </span>
              </div>
              <p className="muted small">
                When you are sure but wrong, you can think that you know a topic when you do not. Practice those topics
                first.
              </p>
            </section>
          )}
        </>
      )}
    </>
  );
}
