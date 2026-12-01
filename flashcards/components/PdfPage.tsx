"use client";

import { useEffect, useRef, useState } from "react";
import { loadPdfjs } from "@/lib/pdf";

type Doc = Awaited<ReturnType<Awaited<ReturnType<typeof loadPdfjs>>["getDocument"]>["promise"]>;
const docs = new Map<string, Promise<Doc>>();

export default function PdfPage({ url, page }: { url: string; page: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const lib = await loadPdfjs();
        if (!docs.has(url)) docs.set(url, lib.getDocument({ url }).promise);
        const doc = await docs.get(url)!;
        const p = await doc.getPage(Math.min(Math.max(1, page), doc.numPages));
        const el = canvas.current;
        if (cancelled || !el) return;
        const base = p.getViewport({ scale: 1 });
        const scale = ((el.parentElement?.clientWidth || 700) / base.width) * (window.devicePixelRatio || 1);
        const viewport = p.getViewport({ scale });
        el.width = viewport.width;
        el.height = viewport.height;
        await p.render({ canvas: el, viewport }).promise;
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [url, page]);

  if (error) return <p className="error">The app could not show page {page} of the PDF.</p>;
  return <canvas ref={canvas} className="pdf-page" aria-label={`Page ${page} of the chapter`} />;
}
