---
type: tool
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [tool, course]
aliases: [zyBooks]
---
# zyBooks

## What it is
The interactive online textbook platform for [[sye-6490]] (`learn.zybooks.com`). Each chapter has a
print view at `.../zybook/<course-id>/chapter/<n>/print`. The pages include "participation
activities", which are inline quiz questions.

## Setup on this machine
- Accessed in a browser, signed in with the user's school account.
- Secrets live in the browser's saved sign-in, nowhere in this vault.

## How we use it
- in [[sye-6490]]: the user prints each chapter to PDF and drops it into `raw/docs/` for ingest.
- OCR text sits beside each PDF as `raw/docs/C<n>-ocr.md`.

## Gotchas
- **"Microsoft Print to PDF" produces image-only PDFs.** Each page becomes thousands of tiny JPEG
  tiles with no text, so the files need OCR before an agent can read them. See [[print-to-pdf-image-only]].
- In the OCR text, the quiz answer selections in participation activities are sometimes visible
  (©) and sometimes garbled. Treat them as hints, not verified answers.
- **Text-layer prints carry a per-account watermark.** The Winter 2025 chapter PDFs in the zip have
  the account holder's name and zyBooks ID stamped diagonally on every page. `pdftotext` mixes the
  watermark letters into nearby lines, garbling words and headings such as "Summary". Strip the
  watermark lines before reading, find sections by the "N.x Problems" heading, and **never copy
  the watermark name into the vault**.
