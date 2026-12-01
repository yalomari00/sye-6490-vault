import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";

const DraftSchema = z.object({
  answer: z.string().max(4000).optional(),
  chosen: z.array(z.number().int().min(0).max(9)).max(10).optional(),
  confidence: z.number().int().min(1).max(4).optional(),
  voice: z.boolean().optional(),
});

const Body = z.object({
  position: z.number().int().min(0).max(5000).optional(),
  drafts: z.record(z.string().uuid(), DraftSchema).optional(),
});

// Saves where the learner is and the answers they started but did not send.
export async function PATCH(request: Request, ctx: RouteContext<"/api/sessions/[id]">) {
  const { id } = await ctx.params;
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "The app could not save your place." }, { status: 400 });
  if (JSON.stringify(parsed.data.drafts ?? {}).length > 200_000) {
    return NextResponse.json({ error: "Your unsent answers are too long to save." }, { status: 400 });
  }

  const { error } = await supabase
    .from("study_sessions")
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "active");
  if (error) return NextResponse.json({ error: "The app could not save your place." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
