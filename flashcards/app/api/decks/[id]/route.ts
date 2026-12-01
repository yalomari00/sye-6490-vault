import { NextResponse } from "next/server";
import { getUser } from "@/lib/supabase/server";

// Deleting the deck also deletes its cards, schedules, answers and appeals (ON DELETE CASCADE).
export async function DELETE(_request: Request, ctx: RouteContext<"/api/decks/[id]">) {
  const { id } = await ctx.params;
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const { data: deck } = await supabase.from("decks").select("pdf_path").eq("id", id).maybeSingle<{ pdf_path: string }>();
  if (!deck) return NextResponse.json({ error: "The app cannot find the deck." }, { status: 404 });

  const { error } = await supabase.from("decks").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "The app could not delete the deck." }, { status: 500 });

  const { error: fileError } = await supabase.storage.from("pdfs").remove([deck.pdf_path]);
  if (fileError) console.error("deck deleted, but its PDF stayed in storage", deck.pdf_path, fileError);

  return NextResponse.json({ deleted: id });
}
