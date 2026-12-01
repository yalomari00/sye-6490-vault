import { NextResponse, type NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { uploadPdf } from "@/lib/claude";
import { generateCards } from "@/lib/cards";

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

  const { data: deck, error } = await supabase
    .from("decks")
    .insert({ title, pdf_path: pdfPath, page_count: pageCount })
    .select("id")
    .single();
  if (error || !deck) return NextResponse.json({ error: "The app could not save the deck." }, { status: 500 });

  try {
    const { data: pdf, error: dlError } = await supabase.storage.from("pdfs").download(pdfPath);
    if (dlError || !pdf) throw new Error("The app could not read the PDF.");
    const fileId = await uploadPdf(await pdf.arrayBuffer(), title);
    const cards = await generateCards(fileId, title, pageCount);

    const { error: insError } = await supabase.from("cards").insert(
      cards.map((c, i) => ({ ...c, deck_id: deck.id, position: i })),
    );
    if (insError) throw new Error("The app could not save the cards.");
    await supabase.from("decks").update({ status: "ready" }).eq("id", deck.id);
    return NextResponse.json({ id: deck.id, cards: cards.length });
  } catch (e) {
    console.error("making cards failed", e);
    const message =
      e instanceof Anthropic.APIError
        ? `The Claude API sent an error (${e.status ?? "no status"}). Try again in one minute.`
        : e instanceof Error
          ? e.message
          : "An error occurred. The AI could not make the cards.";
    await supabase.from("decks").update({ status: "failed", error: message }).eq("id", deck.id);
    return NextResponse.json({ id: deck.id, error: message }, { status: 502 });
  }
}
