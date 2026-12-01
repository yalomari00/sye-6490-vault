import { strictJsonSchema, parseJson } from "./schema";
import { AiError, safeFilename, type AiClient } from "./types";

// Gemini API: https://aistudio.google.com/docs/files and /api-reference/generate-content
const BASE = "https://generativelanguage.googleapis.com";
const MODEL = "gemini-4-hydrogen";
const FAST_MODEL = "gemini-3.5-flash-lite";

type GeminiFile = { name: string; uri: string; state?: string };
type GenerateBody = {
  promptFeedback?: { blockReason?: string };
  candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[];
};

async function fail(res: Response): Promise<never> {
  throw new AiError("gemini", "The Gemini API sent an error.", res.status, (await res.text()).slice(0, 500));
}

async function getJson(apiKey: string, url: string, init: RequestInit = {}) {
  const res = await fetch(url, {
    ...init,
    headers: { "x-goog-api-key": apiKey, ...(init.headers ?? {}) },
    signal: AbortSignal.timeout(280000),
  });
  if (!res.ok) await fail(res);
  return res.json();
}

export function geminiClient(apiKey: string): AiClient {
  return {
    provider: "gemini",
    async uploadPdf(bytes, title) {
      const start = await fetch(`${BASE}/upload/v1beta/files`, {
        method: "POST",
        headers: {
          "x-goog-api-key": apiKey,
          "X-Goog-Upload-Protocol": "resumable",
          "X-Goog-Upload-Command": "start",
          "X-Goog-Upload-Header-Content-Length": String(bytes.byteLength),
          "X-Goog-Upload-Header-Content-Type": "application/pdf",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ file: { display_name: safeFilename(title) } }),
      });
      if (!start.ok) await fail(start);
      const uploadUrl = start.headers.get("x-goog-upload-url");
      if (!uploadUrl) throw new AiError("gemini", "The Gemini API did not give an upload address.");
      const done = await fetch(uploadUrl, {
        method: "POST",
        headers: { "X-Goog-Upload-Offset": "0", "X-Goog-Upload-Command": "upload, finalize" },
        body: bytes,
      });
      if (!done.ok) await fail(done);
      let file = ((await done.json()) as { file: GeminiFile }).file;
      // A new file is PROCESSING until Gemini can read it.
      for (let i = 0; file.state === "PROCESSING" && i < 60; i++) {
        await new Promise((r) => setTimeout(r, 2000));
        file = (await getJson(apiKey, `${BASE}/v1beta/${file.name}`)) as GeminiFile;
      }
      if (file.state && file.state !== "ACTIVE") throw new AiError("gemini", "Gemini could not read the PDF.");
      return { provider: "gemini", id: file.uri, title };
    },
    async askJson({ system, text, pdf, schema, effort, maxTokens }) {
      const model = effort === "low" ? FAST_MODEL : MODEL;
      const r = (await getJson(apiKey, `${BASE}/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [
            {
              role: "user",
              parts: [...(pdf ? [{ fileData: { mimeType: "application/pdf", fileUri: pdf.id } }] : []), { text }],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            responseJsonSchema: strictJsonSchema(schema),
            maxOutputTokens: maxTokens,
          },
        }),
      })) as GenerateBody;
      if (r.promptFeedback?.blockReason) throw new AiError("gemini", "Gemini refused this request.");
      const cand = r.candidates?.[0];
      if (cand?.finishReason === "MAX_TOKENS") throw new AiError("gemini", "The answer from Gemini was too long. It is not complete.");
      const out = (cand?.content?.parts ?? []).filter((p) => !p.thought).map((p) => p.text ?? "").join("");
      if (!out && cand?.finishReason && cand.finishReason !== "STOP") throw new AiError("gemini", "Gemini refused this request.");
      const parsed = parseJson(schema, out);
      if (parsed == null) throw new AiError("gemini", "The answer from Gemini did not have the correct format.");
      return parsed;
    },
  };
}

export async function checkGeminiKey(apiKey: string): Promise<void> {
  await getJson(apiKey, `${BASE}/v1beta/models?pageSize=1`);
}
