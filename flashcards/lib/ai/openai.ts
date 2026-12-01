import { strictJsonSchema, parseJson } from "./schema";
import { AiError, safeFilename, type AiClient } from "./types";

// Responses API: https://developers.openai.com/api/docs/guides/pdf-files and /guides/structured-outputs
const BASE = "https://api.openai.com/v1";
const MODEL = "gpt-6.2-astra";
const FAST_MODEL = "gpt-6.2-sol";

type ResponseBody = {
  status?: string;
  error?: { code?: string; message?: string } | null;
  incomplete_details?: { reason?: string } | null;
  output?: { type: string; content?: { type: string; text?: string; refusal?: string }[] }[];
};

async function call(apiKey: string, path: string, init: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${apiKey}`, ...(init.headers ?? {}) },
    signal: AbortSignal.timeout(280000),
  });
  if (!res.ok) throw new AiError("openai", "The ChatGPT API sent an error.", res.status, (await res.text()).slice(0, 500));
  return res.json();
}

export function openaiClient(apiKey: string): AiClient {
  return {
    provider: "openai",
    async uploadPdf(bytes, title) {
      const form = new FormData();
      form.append("purpose", "user_data");
      form.append("expires_after[anchor]", "created_at");
      form.append("expires_after[seconds]", "3600");
      form.append("file", new Blob([bytes], { type: "application/pdf" }), safeFilename(title));
      const file = (await call(apiKey, "/files", { method: "POST", body: form })) as { id: string };
      return { provider: "openai", id: file.id, title };
    },
    async askJson({ system, text, pdf, schema, effort, maxTokens }) {
      const body = {
        model: effort === "low" ? FAST_MODEL : MODEL,
        instructions: system,
        input: [
          {
            role: "user",
            content: [...(pdf ? [{ type: "input_file", file_id: pdf.id }] : []), { type: "input_text", text }],
          },
        ],
        text: { format: { type: "json_schema", name: "result", schema: strictJsonSchema(schema), strict: true } },
        max_output_tokens: maxTokens,
      };
      const r = (await call(apiKey, "/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })) as ResponseBody;
      if (r.error) throw new AiError("openai", "The ChatGPT API sent an error.", undefined, r.error.message);
      if (r.status === "incomplete") {
        throw new AiError("openai", r.incomplete_details?.reason === "max_output_tokens" ? "The answer from ChatGPT was too long. It is not complete." : "ChatGPT stopped before the answer was complete.");
      }
      let out = "";
      for (const item of r.output ?? []) {
        if (item.type !== "message") continue;
        for (const c of item.content ?? []) {
          if (c.type === "refusal") throw new AiError("openai", "ChatGPT refused this request.");
          if (c.type === "output_text") out += c.text ?? "";
        }
      }
      const parsed = parseJson(schema, out);
      if (parsed == null) throw new AiError("openai", "The answer from ChatGPT did not have the correct format.");
      return parsed;
    },
  };
}

export async function checkOpenaiKey(apiKey: string): Promise<void> {
  await call(apiKey, "/models", { method: "GET" });
}
