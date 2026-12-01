import { claudeClient, checkClaudeKey } from "./claude";
import { openaiClient, checkOpenaiKey } from "./openai";
import { geminiClient, checkGeminiKey } from "./gemini";
import type { AiClient, Provider } from "./types";

export * from "./types";

export function aiClient(provider: Provider, apiKey: string): AiClient {
  if (provider === "openai") return openaiClient(apiKey);
  if (provider === "gemini") return geminiClient(apiKey);
  return claudeClient(apiKey);
}

export function checkAiKey(provider: Provider, apiKey: string): Promise<void> {
  if (provider === "openai") return checkOpenaiKey(apiKey);
  if (provider === "gemini") return checkGeminiKey(apiKey);
  return checkClaudeKey(apiKey);
}
