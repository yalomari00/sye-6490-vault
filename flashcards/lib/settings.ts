import type { SupabaseClient } from "@supabase/supabase-js";
import { decryptSecret } from "./crypto";
import { aiClient, PROVIDERS, type AiClient, type Provider } from "./ai";

export const KEY_NAMES = [...PROVIDERS, "typesafe"] as const;
export type KeyName = (typeof KEY_NAMES)[number];
export const KEY_LABEL: Record<KeyName, string> = {
  claude: "Claude (Anthropic)",
  openai: "ChatGPT (OpenAI)",
  gemini: "Gemini (Google)",
  typesafe: "Jev (TypeSafe)",
};

export type StoredKeys = Partial<Record<KeyName, { enc: string; hint: string }>>;
export type SettingsRow = { card_provider: Provider; keys: StoredKeys };

export type UserSettings = {
  provider: Provider;
  keys: Partial<Record<KeyName, string>>;
  hints: Partial<Record<KeyName, string>>;
};

export async function loadSettingsRow(supabase: SupabaseClient): Promise<SettingsRow> {
  const { data } = await supabase.from("user_settings").select("card_provider, keys").maybeSingle<SettingsRow>();
  return data ?? { card_provider: "claude", keys: {} };
}

export async function loadSettings(supabase: SupabaseClient, userId: string): Promise<UserSettings> {
  const row = await loadSettingsRow(supabase);
  const keys: UserSettings["keys"] = {};
  const hints: UserSettings["hints"] = {};
  for (const name of KEY_NAMES) {
    const k = row.keys[name];
    if (!k) continue;
    hints[name] = k.hint;
    try {
      keys[name] = decryptSecret(k.enc, userId);
    } catch (e) {
      console.error(`stored ${name} key could not be decrypted`, e);
    }
  }
  return { provider: row.card_provider, keys, hints };
}

// The user's own AI for cards and feedback, or null when they have not saved a key for it.
export function userAi(s: UserSettings): AiClient | null {
  const key = s.keys[s.provider];
  return key ? aiClient(s.provider, key) : null;
}
