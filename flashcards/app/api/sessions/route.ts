import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";

const Body = z.object({
  deckId: z.string().uuid(),
  mode: z.enum(["due", "weak"]),
  cardIds: z.array(z.string().uuid()).min(1).max(2500),
});

// Starts a study session with the cards that the study page chose. Older active sessions of the same deck and mode end.
export async function POST(request: Request) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "The session has no cards." }, { status: 400 });
  const { deckId, mode, cardIds } = parsed.data;

  // Keep only approved cards of this deck that belong to the user (row-level security limits the query).
  const { data: valid } = await supabase.from("cards").select("id").eq("deck_id", deckId).eq("status", "approved").in("id", cardIds);
  const allowed = new Set((valid ?? []).map((c) => c.id as string));
  const ids = cardIds.filter((id) => allowed.has(id));
  if (!ids.length) return NextResponse.json({ error: "The app cannot find these cards." }, { status: 404 });

  await supabase
    .from("study_sessions")
    .update({ status: "finished", updated_at: new Date().toISOString() })
    .eq("deck_id", deckId)
    .eq("mode", mode)
    .eq("status", "active");
  const { data: session, error } = await supabase
    .from("study_sessions")
    .insert({ deck_id: deckId, mode, card_ids: ids })
    .select("id")
    .single();
  if (error || !session) return NextResponse.json({ error: "The app could not start the session." }, { status: 500 });
  return NextResponse.json({ id: session.id });
}
