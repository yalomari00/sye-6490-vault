// Validate study buddy lesson files.
// Usage (from the vault root):  node study/validate.mjs            -> every file in study/lessons
//                               node study/validate.mjs ch05-lesson-1
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { LESSONS_DIR, readJson, validateLesson } from "./lib.mjs";

const args = process.argv.slice(2);
const ids = args.length ? args.map((a) => a.replace(/^.*[\\/]/, "").replace(/\.json$/, "")) : (await readdir(LESSONS_DIR)).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));

let bad = 0;
for (const id of ids) {
  let errs;
  try { errs = validateLesson(await readJson(join(LESSONS_DIR, id + ".json")), id); }
  catch (e) { errs = [`cannot read: ${e.message}`]; }
  if (errs.length) { bad++; console.log(`FAIL ${id}`); for (const e of errs) console.log(`  - ${e}`); }
  else console.log(`ok   ${id}`);
}
if (!ids.length) console.log("no lesson files found");
process.exit(bad ? 1 : 0);
