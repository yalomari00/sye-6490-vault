import Anthropic, { toFile } from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";

export const MODEL = "claude-opus-5-5";

let client: Anthropic | null = null;
const claude = () => (client ??= new Anthropic());

export class ClaudeError extends Error {}

type Content = Anthropic.Beta.Messages.BetaContentBlockParam[];

export async function askJson<S extends z.ZodType>(opts: {
  system: string;
  content: Content;
  schema: S;
  effort: "low" | "medium" | "high";
  maxTokens?: number;
}): Promise<z.infer<S>> {
  const stream = claude().beta.messages.stream({
    model: MODEL,
    max_tokens: opts.maxTokens ?? 32000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: opts.system,
    messages: [{ role: "user", content: opts.content }],
    output_config: { effort: opts.effort, format: betaZodOutputFormat(opts.schema) },
  });
  const message = await stream.finalMessage();
  if (message.stop_reason === "refusal") throw new ClaudeError("Claude refused this request.");
  if (message.stop_reason === "max_tokens") throw new ClaudeError("The answer from Claude was too long. It is not complete.");
  if (message.parsed_output == null) throw new ClaudeError("The answer from Claude did not have the correct format.");
  return message.parsed_output as z.infer<S>;
}

// The file expires after an hour: it's only needed while the cards are being written.
export async function uploadPdf(bytes: ArrayBuffer, title: string): Promise<string> {
  const filename = `${title.replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "chapter"}.pdf`;
  const file = await claude().files.upload({
    file: await toFile(Buffer.from(bytes), filename, { type: "application/pdf" }),
    expires_in_seconds: 3600,
  });
  return file.id;
}

export function pdfBlock(fileId: string, title: string): Content[number] {
  return { type: "document", source: { type: "file", file_id: fileId }, title };
}
