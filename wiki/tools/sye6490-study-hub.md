---
type: tool
status: active
created: 2026-12-09
updated: 2026-12-09
tags: [tool, study, course, quiz]
aliases: [Study Hub, SYE 6490 Study Slides & Confidence Quiz Hub]
sources: ["sye6490_study_hub_backup_with_history_v5.zip"]
---
# SYE 6490 Study Hub (v5 backup)

## What it is
A single-file HTML study app for all 23 chapters of [[sye-6490]]: knowledge slides, a
confidence-weighted quiz per chapter, and a re-quiz queue for weak areas. Built by a group member
outside this vault (from a Google Drive folder "6490 ZY book chapters"); the backup was uploaded to the
repo root on 2026-12-09 by [[wwm89575-star]].

## Location
- `sye6490_study_hub_backup_with_history_v5.zip` at the repo root (5.1 MB, 65 files, dated 2026-11-29).
- Inside: `sye6490_study_hub_latest.html` (4.1 MB, the app), `sye6490_study_hub_spec.md`, `EDIT_HISTORY.md`,
  `dynamic_slides.json` (136 slides), `figs_tables.json`, `tables_meta.json`, `revisions/v2–v5` HTML,
  and `tables/` with 53 JPEG table snapshots (Ch 1–22).
- Open it by unzipping and opening `sye6490_study_hub_latest.html` in a browser. Data stays in the
  browser's `localStorage` (key `sye6490_study_hub_v1`), with JSON export/import.

## Features
- Chapter directory with status pills (Not Started / In Progress / Mastered) and scores.
- Knowledge slides: 4–9 per chapter (136 total), with section tags, book links, figure/table lists and table snapshots with zoom.
- Quiz: 5 multiple-choice questions per chapter (115 total), each with a section citation and explanation.
- **Confidence scale 1–5** before each answer. Confidence-weighted score: correct = 60% + (conf − 1) × 10%; wrong = 0% minus an overconfidence penalty of (conf − 1) × 5%; total clamped to 0–100%.
- **Calibration quadrants:** Mastered (right, conf ≥ 4), Fragile/Lucky (right, ≤ 3), Overconfident Trap (wrong, ≥ 4), Knowledge Gap (wrong, ≤ 3).
- **Lower Areas queue:** wrong or low-confidence (≤ 2) answers; a question leaves the queue when answered right with confidence ≥ 4.
- Saved Answers log and an in-app change log (v5).

## Version history (from `EDIT_HISTORY.md`)
v1 slides + quiz hub · v2 book links, figure/table directory, "major ideas" · v3 table snapshots + lightbox · v4 dynamic slide counts, wrong-questions breakdown · v5 in-app change history, Drive backup button.

## How we use it
- A third study tool next to [[study-buddy]] (gamified lessons, Claude-written) and [[ai-flashcards]] (AI-graded flashcards).
- Its confidence scoring and calibration quadrants are a ready design for the confidence rating in [[ai-flashcards]] (which already asks confidence before each answer but does not score calibration).

## Gotchas
- The zip is a backup, not a source tree: the spec says it was made from PDFs with `pdfplumber` and `pypdfium2`; those scripts are not included.
- `tables_meta.json` paths point at the builder's temporary folder (`user_uploaded_files/...`), not at `tables/` in the zip.
- The course ID in `EDIT_HISTORY.md` is `WAYNESYE6490RappWinter2025`.
