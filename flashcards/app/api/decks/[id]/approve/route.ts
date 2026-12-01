import { NextResponse } from "next/server";
import { getUser } from "@/lib/supabase/server";

export async function POST(_request: Request, ctx: RouteContext<"/api/decks/[id]/approve">) {
  const { id } = await ctx.params;
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const { data, error } = await supabase
    .from("cards")
    .update({ status: "approved" })
    .eq("deck_id", id)
    .eq("status", "draft")
    .select("id");
  if (error) return NextResponse.json({ error: "The app could not approve the cards." }, { status: 500 });
  return NextResponse.json({ approved: data.length });
}
