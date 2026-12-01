import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { generateCards } from "@/lib/cards";
import { loadSettings, userAi } from "@/lib/settings";
import { aiErrorMessage } from "@/lib/errors";
import { PROVIDER_LABEL } from "@/lib/ai";

export const maxDuration = 300;

const Body = z.object({
  title: z.string().trim().min(1).max(120),
  pdfPath: z.string().min(1),
  pageCount: z.number().int().min(1).max(600),
});

export async function POST(request: NextRequest) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Give a title, a PDF file and the page count." }, { status: 400 });
  const { title, pdfPath, pageCount } = parsed.data;
  if (!pdfPath.startsWith(`${user.id}/`)) return NextResponse.json({ error: "That file is not yours." }, { status: 403 });

  const settings = await loadSettings(supabase, user.id);
  const ai = userAi(settings);
  if (!ai) {
    await supabase.storage.from("pdfs").remove([pdfPath]);
    return NextResponse.json(
      { error: `Add your ${PROVIDER_LABEL[settings.provider]} API key in Settings. Then try again.` },
      { status: 400 },
    );
  }

  const { data: deck, error } = await supabase
    .from("decks")
    .insert({ title, pdf_path: pdfPath, page_count: pageCount })
    .select("id")
    .single();
  if (error || !deck) return NextResponse.json({ error: "The app could not save the deck." }, { status: 500 });

  try {
    const { data: pdf, error: dlError } = await supabase.storage.from("pdfs").download(pdfPath);
    if (dlError || !pdf) throw new Error("The app could not read the PDF.");
    const cards = await generateCards(ai, await pdf.arrayBuffer(), title, pageCount, {
      count: settings.prefs.card_count,
      detail: settings.prefs.card_detail,
      mix: settings.prefs.question_mix,
    });

    const { error: insError } = await supabase.from("cards").insert(
      cards.map((c, i) => ({ ...c, deck_id: deck.id, position: i })),
    );
    if (insError) throw new Error("The app could not save the cards.");
    await supabase.from("decks").update({ status: "ready" }).eq("id", deck.id);
    return NextResponse.json({ id: deck.id, cards: cards.length });
  } catch (e) {
    console.error("making cards failed", e);
    const message = aiErrorMessage(e, "An error occurred. The AI could not make the cards.");
    await supabase.from("decks").update({ status: "failed", error: message }).eq("id", deck.id);
    return NextResponse.json({ id: deck.id, error: message }, { status: 502 });
  }
}
