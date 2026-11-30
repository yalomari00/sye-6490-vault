// Bundle the chapter notes the web study buddy sends to Claude.
// Usage (from the vault root):  node study/web/build-notes.mjs
// Reads study/chapters.json and wiki/concepts/*.md, writes study/web/notes.json.
// Run it again after editing wiki pages, then republish the page.
import { readFile, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
const WATERMARK = /khoury|2432933/i;

const { chapters } = JSON.parse(await readFile(join(ROOT, "study", "chapters.json"), "utf8"));
const pages = {};
for (const name of new Set(chapters.flatMap((c) => c.pages))) {
  let md = await readFile(join(ROOT, "wiki", "concepts", name + ".md"), "utf8");
  md = md.replace(/^---[\s\S]*?\n---\s*/, "");                    // frontmatter
  md = md.replace(/\n## (How we use it|Related)[\s\S]*?(?=\n## |$)/g, ""); // vault-only sections
  md = md.replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (_, a, __, b) => b || a); // wikilinks -> text
  if (WATERMARK.test(md)) throw new Error(`watermark text found in ${name}; fix the page first`);
  pages[name] = md.trim();
}
const out = { built: new Date().toISOString().slice(0, 10), chapters: chapters.map(({ n, title, pages }) => ({ n, title, pages })), pages };
await writeFile(join(HERE, "notes.json"), JSON.stringify(out), "utf8");
console.log(`notes.json: ${Object.keys(pages).length} pages, ${Math.round(JSON.stringify(out).length / 1024)} KB`);
