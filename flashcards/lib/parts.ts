// Text chapters (TXT, MD, DOCX) have no pages. The app splits the text into numbered parts of about PART_WORDS words.
// A part works like a page: cards point to it (cards.source_page) and the study page shows it.
// The browser and the server must split the text in the same way, so both use this function.
export const PART_WORDS = 350;
// About 100,000 words. Longer text costs too much and can be too long for the AI.
export const MAX_TEXT_CHARS = 600_000;

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

// Cut a block that is too long: first at line breaks, then every PART_WORDS words.
function pieces(block: string): string[] {
  if (words(block) <= PART_WORDS) return [block];
  const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length > 1) return lines.flatMap(pieces);
  const w = block.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  for (let i = 0; i < w.length; i += PART_WORDS) out.push(w.slice(i, i + PART_WORDS).join(" "));
  return out;
}

export function normalizeText(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/ /g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function splitParts(text: string): string[] {
  const blocks = normalizeText(text)
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .flatMap(pieces);
  const parts: string[] = [];
  let current: string[] = [];
  let count = 0;
  for (const b of blocks) {
    const n = words(b);
    if (count > 0 && count + n > PART_WORDS) {
      parts.push(current.join("\n\n"));
      current = [];
      count = 0;
    }
    current.push(b);
    count += n;
  }
  if (current.length) parts.push(current.join("\n\n"));
  return parts;
}
