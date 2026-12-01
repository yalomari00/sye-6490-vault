import type { z } from "zod";

export const PROVIDERS = ["claude", "openai", "gemini"] as const;
export type Provider = (typeof PROVIDERS)[number];
export const PROVIDER_LABEL: Record<Provider, string> = { claude: "Claude", openai: "ChatGPT", gemini: "Gemini" };

export type PdfRef = { provider: Provider; id: string; title: string };

export type AskJson = <S extends z.ZodType>(opts: {
  system: string;
  text: string;
  pdf?: PdfRef;
  schema: S;
  effort: "low" | "medium" | "high";
  maxTokens: number;
}) => Promise<z.infer<S>>;

export interface AiClient {
  provider: Provider;
  uploadPdf(bytes: ArrayBuffer, title: string): Promise<PdfRef>;
  askJson: AskJson;
}

// A failure from the AI provider (bad key, quota, refusal, cut-off answer). `message` is safe to show.
export class AiError extends Error {
  constructor(
    public provider: Provider,
    message: string,
    public status?: number,
    public detail?: string,
  ) {
    super(message);
  }
}

export function safeFilename(title: string) {
  return `${title.replace(/[^A-Za-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "chapter"}.pdf`;
}
