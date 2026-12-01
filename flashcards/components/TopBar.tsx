import Link from "next/link";

export default function TopBar({ email }: { email?: string | null }) {
  return (
    <header className="topbar">
      <Link href="/" className="btn link" style={{ paddingInline: 0, fontSize: 18 }}>
        AI Flashcards
      </Link>
      <form action="/auth/signout" method="post" className="row">
        {email && <span className="muted small">{email}</span>}
        <Link href="/settings" className="btn">
          Settings
        </Link>
        <button className="btn">Sign out</button>
      </form>
    </header>
  );
}
