"use client";

import { useEffect, useState } from "react";
import { splitParts } from "@/lib/parts";

const cache = new Map<string, Promise<string[]>>();

// Shows one numbered part of a text chapter (TXT, MD or DOCX), like PdfPage shows one PDF page.
export default function SourcePart({ url, part }: { url: string; part: number }) {
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let live = true;
    let parts = cache.get(url);
    if (!parts) {
      parts = fetch(url)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.text();
        })
        .then(splitParts);
      cache.set(url, parts);
      parts.catch(() => cache.delete(url));
    }
    parts
      .then((p) => live && setText(p[part - 1] ?? ""))
      .catch(() => live && setError(true));
    return () => {
      live = false;
    };
  }, [url, part]);

  if (error) return <p className="error">The app could not open the text. Try again.</p>;
  if (text === null) return <p className="muted busy small">The app opens the text…</p>;
  return (
    <div className="source-part" aria-label={`Part ${part} of the chapter`}>
      {text.split(/\n\s*\n/).map((p, k) => (
        <p key={k}>{p}</p>
      ))}
    </div>
  );
}
