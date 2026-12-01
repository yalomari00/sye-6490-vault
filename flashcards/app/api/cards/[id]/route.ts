import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { cardShapeErrors } from "@/lib/cards";
import type { CardRow } from "@/lib/types";

const Body = z
  .object({
    question: z.string().trim().min(1).max(1000),
    rubric: z
      .array(z.object({ text: z.string().trim().min(1), weight: z.number().int().min(1).max(3) }))
      .max(8),
    model_answer: z.string().trim().min(1).max(2000),
    options: z.array(z.string().trim().min(1).max(300)).max(6),
    correct: z.array(z.number().int().min(0).max(5)).max(6),
    accepted_answers: z.array(z.string().trim().min(1).max(100)).max(10),
    explanation: z.string().trim().max(1000),
    topic: z.string().trim().min(1).max(60),
    status: z.enum(["draft", "approved", "deleted"]),
  })
  .partial();

export async function PATCH(request: Request, ctx: RouteContext<"/api/cards/[id]">) {
  const { id } = await ctx.params;
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Some fields are empty or too long." }, { status: 400 });
  const { rubric, ...rest } = parsed.data;
  const update = rubric ? { ...rest, rubric: rubric.map((p, i) => ({ id: `p${i + 1}`, ...p })) } : rest;

  const { data: current } = await supabase.from("cards").select("*").eq("id", id).maybeSingle<CardRow>();
  if (!current) return NextResponse.json({ error: "The app cannot find the card." }, { status: 404 });

  // A changed card must still follow the rules of its format.
  const changesContent = Object.keys(update).some((k) => k !== "status");
  if (changesContent) {
    const merged = { ...current, ...update, explanation: update.explanation ?? current.explanation ?? "" };
    const errors = cardShapeErrors(merged);
    if (errors.length) return NextResponse.json({ error: `The card is not complete: ${errors.join("; ")}.` }, { status: 400 });
  }

  const { data, error } = await supabase.from("cards").update(update).eq("id", id).select().single();
  if (error || !data) return NextResponse.json({ error: "The app could not save the card." }, { status: 500 });
  return NextResponse.json({ card: data });
}
