import type { SupabaseClient } from "@supabase/supabase-js";
import { decryptSecret } from "./crypto";
import { aiClient, PROVIDERS, type AiClient, type Provider } from "./ai";
import { DEFAULT_MIX, type QuestionMix } from "./types";

export const KEY_NAMES = [...PROVIDERS, "typesafe"] as const;
export type KeyName = (typeof KEY_NAMES)[number];
export const KEY_LABEL: Record<KeyName, string> = {
  claude: "Claude (Anthropic)",
  openai: "ChatGPT (OpenAI)",
  gemini: "Gemini (Google)",
  typesafe: "Jev (TypeSafe)",
};

export type StoredKeys = Partial<Record<KeyName, { enc: string; hint: string }>>;

export const CARD_DETAILS = ["basic", "standard", "detailed"] as const;
export type CardDetail = (typeof CARD_DETAILS)[number];

export type StudyPrefs = {
  card_count: number;
  question_mix: QuestionMix;
  card_detail: CardDetail;
  new_per_day: number;
  reviews_per_day: number;
  time_zone: string;
};

export type SettingsRow = { card_provider: Provider; keys: StoredKeys } & StudyPrefs;

export const DEFAULT_SETTINGS: SettingsRow = {
  card_provider: "claude",
  keys: {},
  card_count: 20,
  question_mix: DEFAULT_MIX,
  card_detail: "standard",
  new_per_day: 20,
  reviews_per_day: 100,
  time_zone: "UTC",
};

export type UserSettings = {
  provider: Provider;
  keys: Partial<Record<KeyName, string>>;
  hints: Partial<Record<KeyName, string>>;
  prefs: StudyPrefs;
};

export async function loadSettingsRow(supabase: SupabaseClient): Promise<SettingsRow> {
  const { data } = await supabase
    .from("user_settings")
    .select("card_provider, keys, card_count, question_mix, card_detail, new_per_day, reviews_per_day, time_zone")
    .maybeSingle<SettingsRow>();
  return data ? { ...DEFAULT_SETTINGS, ...data } : DEFAULT_SETTINGS;
}

export function prefsOf(row: SettingsRow): StudyPrefs {
  const { card_count, card_detail, new_per_day, reviews_per_day, time_zone } = row;
  const question_mix = { ...DEFAULT_MIX, ...(row.question_mix ?? {}) };
  return { card_count, question_mix, card_detail, new_per_day, reviews_per_day, time_zone };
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
  return { provider: row.card_provider, keys, hints, prefs: prefsOf(row) };
}

// The user's own AI for cards and feedback, or null when they have not saved a key for it.
export function userAi(s: UserSettings): AiClient | null {
  const key = s.keys[s.provider];
  return key ? aiClient(s.provider, key) : null;
}
