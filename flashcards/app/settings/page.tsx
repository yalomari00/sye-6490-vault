import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import TopBar from "@/components/TopBar";
import { loadSettingsRow, prefsOf } from "@/lib/settings";
import SettingsForm from "./SettingsForm";

export default function SettingsPage() {
  return (
    <main>
      <Suspense fallback={<p className="muted">The app gets your settings. Please wait.</p>}>
        <Settings />
      </Suspense>
    </main>
  );
}

async function Settings() {
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");
  const row = await loadSettingsRow(supabase);
  const hints = Object.fromEntries(Object.entries(row.keys).map(([k, v]) => [k, v!.hint]));

  return (
    <>
      <TopBar email={user.email} />
      <p>
        <Link href="/">← Your decks</Link>
      </p>
      <h1>Settings</h1>
      <p className="muted">
        The app uses only your own API keys. You pay your AI company for what you use. The app encrypts each key before
        it saves the key. After you save a key, nobody can see it again. The page shows only its last 4 characters.
      </p>
      <SettingsForm initialProvider={row.card_provider} initialHints={hints} initialPrefs={prefsOf(row)} />
    </>
  );
}
