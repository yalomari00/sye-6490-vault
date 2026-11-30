// SYE 6490 study buddy: local server for the lesson player.
// Run from the vault root:  node study/server.mjs   (then open http://localhost:4690)
// No dependencies. Serves study/app/, lessons from study/lessons/, and saves quiz
// results to study/progress/progress.json so Claude can write review lessons from them.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname, normalize, sep } from "node:path";
import { STUDY_DIR, listLessons, loadLesson, loadProgress, recordAttempt, readJson, LEVEL_XP, XP } from "./lib.mjs";

const PORT = Number(process.env.PORT) || 4690;
const APP_DIR = join(STUDY_DIR, "app");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".json": "application/json; charset=utf-8" };

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(type.startsWith("application/json") ? JSON.stringify(body) : body);
}

async function readBody(req) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > 1e6) throw Object.assign(new Error("body too large"), { status: 413 }); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const path = decodeURIComponent(url.pathname);

    if (path === "/api/state" && req.method === "GET") {
      const [chapters, lessons, progress] = await Promise.all([readJson(join(STUDY_DIR, "chapters.json")), listLessons(), loadProgress()]);
      return send(res, 200, { chapters: chapters.chapters, lessons, progress, rules: { levelXp: LEVEL_XP, xp: XP } });
    }
    if (path.startsWith("/api/lessons/") && req.method === "GET") {
      const lesson = await loadLesson(path.slice("/api/lessons/".length));
      return lesson ? send(res, 200, lesson) : send(res, 404, { error: "lesson not found" });
    }
    if (path === "/api/attempts" && req.method === "POST") {
      return send(res, 200, await recordAttempt(await readBody(req)));
    }
    if (path.startsWith("/api/")) return send(res, 404, { error: "not found" });

    // static files from study/app
    const rel = path === "/" ? "index.html" : path.replace(/^\/+/, "");
    const file = normalize(join(APP_DIR, rel));
    if (!file.startsWith(APP_DIR + sep)) return send(res, 403, "forbidden", "text/plain");
    try {
      const data = await readFile(file);
      return send(res, 200, data, TYPES[extname(file)] || "application/octet-stream");
    } catch {
      return send(res, 404, "not found", "text/plain");
    }
  } catch (e) {
    console.error(e);
    return send(res, e.status || 500, { error: e.message || "server error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Study buddy running at http://localhost:${PORT}`);
});
