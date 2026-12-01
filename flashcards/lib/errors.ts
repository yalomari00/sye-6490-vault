import { AiError } from "./ai";
import { GradingError } from "./grader";

// Gemini answers a bad key with 400 API_KEY_INVALID; the others use 401/403.
export function isBadKey(e: unknown): boolean {
  if (!(e instanceof AiError)) return false;
  return e.status === 401 || e.status === 403 || (e.status === 400 && /API_KEY_INVALID|API key not valid/i.test(e.detail ?? ""));
}

// A message that is safe to show the learner; provider details go to the server log only.
export function aiErrorMessage(e: unknown, fallback: string): string {
  if (e instanceof GradingError) return e.message;
  if (e instanceof AiError) {
    if (isBadKey(e)) return `${e.message} Your API key does not work. Check it in Settings.`;
    if (e.status === 429) return `${e.message} Your account is at its usage limit. Try again later.`;
    return e.status ? `${e.message} (${e.status}) Try again in one minute.` : e.message;
  }
  if (e instanceof Error && e.message.startsWith("The ")) return e.message;
  return fallback;
}
