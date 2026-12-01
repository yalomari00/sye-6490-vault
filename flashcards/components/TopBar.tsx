import Link from "next/link";

export default function TopBar({ email }: { email?: string | null }) {
  return (
    <header className="topbar">
      <Link href="/" className="brand" aria-label="AI Flashcards, your decks">
        <span className="brand-mark" aria-hidden="true">F</span>
        Flashcards
      </Link>
      <form action="/auth/signout" method="post" className="nav">
        {email && <span className="who">{email}</span>}
        <Link href="/settings" className="btn ghost small">
          Settings
        </Link>
        <button className="btn ghost small">Sign out</button>
      </form>
    </header>
  );
}
