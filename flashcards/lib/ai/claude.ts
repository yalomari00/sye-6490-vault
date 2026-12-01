import Anthropic, { toFile } from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { AiError, safeFilename, type AiClient } from "./types";

const MODEL = "claude-opus-5-5";

function wrap(e: unknown): never {
  if (e instanceof AiError) throw e;
  if (e instanceof Anthropic.APIError) throw new AiError("claude", "The Claude API sent an error.", e.status, e.message);
  throw e;
}

export function claudeClient(apiKey: string): AiClient {
  const client = new Anthropic({ apiKey });
  return {
    provider: "claude",
    async uploadPdf(bytes, title) {
      try {
        // The file expires after an hour: it's only needed while the cards are being written.
        const file = await client.files.upload({
          file: await toFile(Buffer.from(bytes), safeFilename(title), { type: "application/pdf" }),
          expires_in_seconds: 3600,
        });
        return { provider: "claude", id: file.id, title };
      } catch (e) {
        wrap(e);
      }
    },
    async askJson({ system, text, pdf, schema, effort, maxTokens }) {
      try {
        const stream = client.beta.messages.stream({
          model: MODEL,
          max_tokens: maxTokens,
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system,
          messages: [
            {
              role: "user",
              content: [
                ...(pdf ? [{ type: "document" as const, source: { type: "file" as const, file_id: pdf.id }, title: pdf.title }] : []),
                { type: "text" as const, text },
              ],
            },
          ],
          output_config: { effort, format: betaZodOutputFormat(schema) },
        });
        const message = await stream.finalMessage();
        if (message.stop_reason === "refusal") throw new AiError("claude", "Claude refused this request.");
        if (message.stop_reason === "max_tokens") throw new AiError("claude", "The answer from Claude was too long. It is not complete.");
        if (message.parsed_output == null) throw new AiError("claude", "The answer from Claude did not have the correct format.");
        return message.parsed_output;
      } catch (e) {
        wrap(e);
      }
    },
  };
}

export async function checkClaudeKey(apiKey: string): Promise<void> {
  try {
    await new Anthropic({ apiKey, maxRetries: 0 }).models.list({ limit: 1 });
  } catch (e) {
    wrap(e);
  }
}
