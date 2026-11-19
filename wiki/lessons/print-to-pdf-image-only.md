---
type: lesson
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [lesson, pdf, ocr, windows]
project: "[[sye-6490]]"
---
# "Microsoft Print to PDF" files have no text layer, so OCR them

## What happened
On 2026-11-17 the user dropped three zyBooks chapters into `raw/docs/`: 17–22 MB each, 108 pages
in total. `pdftotext` returned nothing. Each PDF had no fonts and about 2,100–2,700 tiny embedded
JPEG tiles (around 40×65 px) per file. The agent's Read tool couldn't render them because
`pdftoppm` isn't installed, and the in-app browser can't open `file://` PDFs.

## Root cause
Windows "Microsoft Print to PDF" rasterized the browser page into image tiles instead of keeping text.

## The rule going forward
**Do:**
- Before ingesting a PDF, check for text: `pdftotext file.pdf - | head`. Also check that `grep -ac '/Font'` is above 0.
- If there's no text, OCR it in the scratchpad, never in the vault. The setup that worked (Node 24, no Python on this PC):
  - `npm install pdfjs-dist@4.10.38 @napi-rs/canvas@0.1.65 tesseract.js@5.1.1`
  - Render each page at scale 2 with `pdfjs-dist/legacy/build/pdf.mjs` onto a `@napi-rs/canvas`.
  - Run `tesseract.js` (`eng`) on each PNG.
  - About 37k words of clean text came out of 108 pages in a few minutes.
  - Save the text next to the PDF as `raw/docs/<name>-ocr.md`, in a `text` code block under frontmatter that cites the PDF, so Obsidian can search it.
- The npm install needs the user's OK. Auto mode blocked it once until the user approved it.

**Better for the user:** in Chrome, use Print → **"Save as PDF"** rather than "Microsoft Print to
PDF". That keeps a text layer and skips OCR.

**Don't:** try to rebuild pages from the embedded JPEG tiles by hand. The tiles need
content-stream positioning, which amounts to writing a PDF renderer.

## Update 2026-11-19
- C4–C23 (577 pages) went through the same pipeline in four parallel lanes, in about an hour. The old scratchpad's `node_modules` was still there and was reused.
- **The user's own zyBooks watermark gets OCR'd.** It is faint, and its name and ID number leak into a few lines. Strip lines matching the name, or `zyBooks <date> <time> PST <id>`, before saving the text into the vault (rule R6, no ID numbers).
- `run.mjs` keeps the page PNGs, so reading a PNG with the Read tool is the reliable way to recover tables. OCR loses the column positions.

## Related
- [[zybooks]] · [[sye-6490]]
