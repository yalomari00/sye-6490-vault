---
type: log
---
# Agent Vault — Log

> Append-only timeline. Newest at the bottom. Never edit past entries.
> Format: `## [YYYY-MM-DD HH:MM] <op> | <project> | <title>` — see [[AGENTS]] §4.

## [2026-11-17 12:10] setup | agent-vault | Vault created
- agent: claude-code
- what: Created an empty vault with the same structure, rules, templates, hook script and Obsidian config as AgentVault. No pages yet.
- pages: [[user-profile]]

## [2026-11-17 18:00] ingest | sye-6490 | Ch 1 — What is systems engineering (C1.pdf)
- agent: claude-code
- what: OCR'd raw/docs/C1.pdf (35 pp, image-only zyBooks print) and extracted the SE definition, how SE differs from other disciplines and from PM, the landscape (risk, software, interfaces, agile, MBSE), the SE viewpoint, perspectives and process models, complex-system examples, the profession, career paths and the T model. Created the course project hub.
- pages: [[sye-6490]], [[what-is-systems-engineering]], [[systems-engineering-viewpoint]], [[systems-engineering-perspectives]], [[systems-engineer-career]], [[mbse]], [[user-profile]]

## [2026-11-17 18:01] ingest | sye-6490 | Ch 2 — Structure of complex systems (C2.pdf)
- agent: claude-code
- what: OCR'd raw/docs/C2.pdf (32 pp). Captured the 5-level hierarchy and SE/specialist domains, the 4 functional classes and 6 component categories, boundary criteria and environment types, context diagrams, interface element types, and SoS/enterprise/FoS. Added the MBSE notes on context diagrams and interfaces.
- pages: [[system-hierarchy]], [[system-building-blocks]], [[system-environment]], [[context-diagram]], [[interfaces-and-interactions]], [[system-of-systems]], [[mbse]], [[sye-6490]]

## [2026-11-17 18:02] ingest | sye-6490 | Ch 3 — System development process (C3.pdf)
- agent: claude-code
- what: OCR'd raw/docs/C3.pdf (41 pp). Captured the life-cycle models (DoD 5000.2, ISO/IEC 15288, NSPE), the book's 3-stage/8-phase model with phase outputs, materialization, predecessor systems, participants, living documents, the 4-step SE method with MOE/risk/test principles and the spiral model, and testing and unknowns.
- pages: [[system-life-cycle]], [[system-materialization]], [[systems-engineering-method]], [[testing-and-unknowns]], [[mbse]], [[sye-6490]]

## [2026-11-17 18:03] log | sye-6490 | Lesson: image-only PDFs from Microsoft Print to PDF
- agent: claude-code
- what: C1–C3 had no text layer, and pdftoppm and Python are missing. With the user's OK, installed pdfjs-dist, @napi-rs/canvas and tesseract.js in the session scratchpad (not the vault) and OCR'd all 108 pages. Recorded the check, the working pipeline, and the advice to use Chrome "Save as PDF" instead. The OCR text was not saved to raw/.
- pages: [[print-to-pdf-image-only]], [[zybooks]], [[user-profile]]

## [2026-11-17 18:15] ingest | sye-6490 | Saved OCR text for C1–C3
- agent: claude-code
- what: With the user's OK, added raw/docs/C1-ocr.md, C2-ocr.md and C3-ocr.md: the full OCR text of each PDF, with frontmatter citing the PDF and the OCR method. Added them to the chapter pages' sources and noted them on the hub, lesson and tool pages.
- pages: [[sye-6490]], [[print-to-pdf-image-only]], [[zybooks]]
