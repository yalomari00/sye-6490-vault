// Browser only: reads a chapter file that the learner chose.
import { countPages } from "./pdf";
import { MAX_TEXT_CHARS, normalizeText, splitParts } from "./parts";

export type SourceType = "pdf" | "text";
export const ACCEPT = ".pdf,.txt,.md,.markdown,.docx,application/pdf,text/plain,text/markdown,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
export const FORMAT_NAMES = "PDF, Word (DOCX), text (TXT) or Markdown (MD)";

export type ReadSource =
  | { type: "pdf"; file: File; pageCount: number }
  | { type: "text"; text: string; pageCount: number };

export function fileKind(file: File): "pdf" | "docx" | "txt" | null {
  const name = file.name.toLowerCase();
  if (file.type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  if (name.endsWith(".docx")) return "docx";
  if (name.endsWith(".txt") || name.endsWith(".md") || name.endsWith(".markdown") || file.type.startsWith("text/")) return "txt";
  return null;
}

export const titleFromName = (name: string) => name.replace(/\.(pdf|docx|txt|md|markdown)$/i, "");

export async function readSource(file: File): Promise<ReadSource> {
  const kind = fileKind(file);
  if (kind === "pdf") return { type: "pdf", file, pageCount: await countPages(file) };
  if (!kind) throw new Error(`Choose a ${FORMAT_NAMES} file.`);

  let text: string;
  if (kind === "docx") {
    const mammoth = await import("mammoth");
    try {
      text = (await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value;
    } catch {
      throw new Error("The app cannot read this Word file. Save it again as DOCX, or save it as PDF.");
    }
  } else {
    text = await file.text();
  }
  text = normalizeText(text);
  if (text.split(/\s+/).filter(Boolean).length < 50) {
    throw new Error("The file has almost no text. If it has only pictures of pages, save it as PDF.");
  }
  if (text.length > MAX_TEXT_CHARS) {
    throw new Error("The text is too long for one deck. Split it into chapters and make one deck for each chapter.");
  }
  return { type: "text", text, pageCount: splitParts(text).length };
}
