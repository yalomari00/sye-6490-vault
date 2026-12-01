import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";

const Body = z
  .object({
    question: z.string().trim().min(1),
    rubric: z
      .array(z.object({ text: z.string().trim().min(1), weight: z.number().int().min(1).max(3) }))
      .min(1)
      .max(8),
    model_answer: z.string().trim().min(1),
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

  const { data, error } = await supabase.from("cards").update(update).eq("id", id).select().single();
  if (error || !data) return NextResponse.json({ error: "The app could not save the card." }, { status: 500 });
  return NextResponse.json({ card: data });
}
