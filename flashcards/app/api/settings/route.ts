import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { encryptSecret } from "@/lib/crypto";
import { checkAiKey, PROVIDERS } from "@/lib/ai";
import { checkJevKey } from "@/lib/jev";
import { aiErrorMessage, isBadKey } from "@/lib/errors";
import { CARD_DETAILS, KEY_NAMES, loadSettingsRow, prefsOf, type KeyName, type StoredKeys } from "@/lib/settings";
import { isTimeZone } from "@/lib/day";
import { KINDS, type CardKind } from "@/lib/types";

export const maxDuration = 60;

const Body = z.object({
  provider: z.enum(PROVIDERS).optional(),
  set: z.partialRecord(z.enum(KEY_NAMES), z.string().trim().min(10).max(500)).optional(),
  remove: z.array(z.enum(KEY_NAMES)).optional(),
  prefs: z
    .object({
      card_count: z.number().int().min(5).max(40),
      question_mix: z
        .object(Object.fromEntries(KINDS.map((k) => [k, z.number().int().min(0).max(100)])) as Record<CardKind, z.ZodNumber>)
        .refine((m) => Object.values(m).reduce((s, n) => s + n, 0) === 100, "The question types must add up to 100%."),
      card_detail: z.enum(CARD_DETAILS),
      new_per_day: z.number().int().min(0).max(500),
      reviews_per_day: z.number().int().min(0).max(2000),
      time_zone: z.string().max(64).refine(isTimeZone),
    })
    .partial()
    .optional(),
});

async function checkKey(name: KeyName, key: string) {
  if (name === "typesafe") return checkJevKey(key);
  return checkAiKey(name, key);
}

// Keys are tested before they are saved, then stored encrypted. They are never sent back to the browser.
export async function PUT(request: Request) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Some values are not in the allowed range. Cards: 5 to 40. Question types: 0 to 100 each, 100% in total. New cards: 0 to 500. Reviews: 0 to 2000. Keys: 10 to 500 characters." },
      { status: 400 },
    );
  }
  const { provider, set = {}, remove = [], prefs = {} } = parsed.data;

  const row = await loadSettingsRow(supabase);
  const keys: StoredKeys = { ...row.keys };
  const results: Partial<Record<KeyName, { ok: boolean; message: string }>> = {};

  for (const name of remove) {
    delete keys[name];
    results[name] = { ok: true, message: "The app removed the key." };
  }
  for (const [name, key] of Object.entries(set) as [KeyName, string][]) {
    try {
      await checkKey(name, key);
      keys[name] = { enc: encryptSecret(key, user.id), hint: key.slice(-4) };
      results[name] = { ok: true, message: "The key works. The app saved it." };
    } catch (e) {
      console.error(`key check failed for ${name}`, e);
      const message =
        isBadKey(e) || name === "typesafe"
          ? "This key does not work. The app did not save it. Check that you copied the full key."
          : `${aiErrorMessage(e, "The app could not test this key.")} The app did not save the key.`;
      results[name] = { ok: false, message };
    }
  }

  const { error } = await supabase.from("user_settings").upsert({
    user_id: user.id,
    card_provider: provider ?? row.card_provider,
    keys,
    ...prefsOf(row),
    ...prefs,
    updated_at: new Date().toISOString(),
  });
  if (error) return NextResponse.json({ error: "The app could not save your settings." }, { status: 500 });

  const hints = Object.fromEntries(Object.entries(keys).map(([k, v]) => [k, v!.hint]));
  return NextResponse.json({ provider: provider ?? row.card_provider, hints, results, prefs: { ...prefsOf(row), ...prefs } });
}
