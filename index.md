---
type: index
updated: 2026-12-09
---
# Agent Vault — Index

> Catalog of every wiki page. Agents: read this first, then open only what you need.
> Rules: [[AGENTS]] · Timeline: [[log]] · About the user: [[user-profile]]

## Projects
- [[sye-6490]] — Spring 2026 systems engineering course (zyBooks); hub for notes on all 23 chapters, with OCR text of the Spring 2026 prints C1–C23 (active)
- [[ai-flashcards]] — AI-graded flashcards with spaced repetition in `flashcards/` (Next.js + Supabase + Vercel); Phases 1–3 done, classmates' manual UI test next (active)
- [[agile-study]] — group SEP (2026-11-30) for AGILE-STUDY: Obsidian + Gemini + Python study loop with mastery gating; a different design from ai-flashcards (active)

## Decisions
- [[2026-11-30-flashcards-stack]] — flashcards: own website, Next.js + Supabase + Vercel, Claude cards, Jev grading (active)
- [[2026-12-01-per-user-api-keys]] — flashcards: each user adds their own Claude/ChatGPT/Gemini/Jev keys, stored encrypted; owner keys removed (active)

## Concepts
### Ch 1 — What is systems engineering
- [[what-is-systems-engineering]] — definition, how SE differs from other disciplines and from PM, the 3 attributes of a complex system, examples, SE products (active)
- [[systems-engineering-viewpoint]] — whole-system advocacy, "art of the good enough", honest broker, 1-D/2-D/3-D roles (active)
- [[systems-engineering-perspectives]] — systems thinking vs SE vs engineering systems, domains, V/spiral/waterfall/linear models (active)
- [[systems-engineer-career]] — profession, INCOSE, career paths, SE traits, the "T" model (active)
### Ch 2 — Structure of complex systems
- [[system-hierarchy]] — system/subsystem/component/subcomponent/part; SE and specialist domains overlap at components (active)
- [[system-building-blocks]] — 4 functional classes (signal, data, material, energy), 23 elements; 6 component categories, 31 types (active)
- [[system-environment]] — boundary criteria, operators are external, environment types, threats (active)
- [[context-diagram]] — black-box diagram: external entities, labeled interactions, 5 flow types; car example (active)
- [[interfaces-and-interactions]] — external/internal interfaces; connectors, isolators, converters; failures cluster at interfaces (active)
- [[system-of-systems]] — SoS definition and traits (ch 2), plus ch 20: TSE vs SoS, directed/acknowledged/collaborative/virtual, Maier's attributes; enterprise; FoS (active)
### Ch 3 — System development process
- [[system-life-cycle]] — DoD 5000.2, ISO/IEC 15288, NSPE; 3 stages and 8 phases with outputs (A-Spec, B-Spec) (active)
- [[system-materialization]] — predecessor systems, stepwise materialization, changing participants, cumulative living documents (active)
- [[systems-engineering-method]] — requirements analysis → functional definition → physical definition → design validation; MOE, risk, test principles, spiral (active)
- [[testing-and-unknowns]] — T&E as design feedback, known unknowns vs unk-unks, the SE's view of testing (active)
### Ch 4 — Management
- [[managing-system-development]] — SE inside PM; WBS top-level elements, CPM, SEP vs SEMP (contents), design teams and IPTs (active)
### Ch 5–8 — Concept development stage
- [[needs-analysis]] — needs-driven vs technology-driven; operations analysis, objectives tree, CONOPS; direct and indirect feasibility validation (active)
- [[system-requirements]] — concept exploration; requirement sources, elicitation→analysis→validation→documentation, 4 levels, MOE vs MOP, TSE vs Agile (active)
- [[concept-definition]] — functional analysis and allocation; FBD, FFD, sequence diagrams; traceability gaps and over-allocation (active)
- [[concept-evaluation]] — alternatives analysis, LP, affordability, program risk, semiquantitative documented trades, justifying the selection (active)
### Ch 9–12 — Methods and tools
- [[systems-architecting]] — functional/physical/allocated architectures; operational/logical/physical views; frameworks; to-be vs as-is (active)
- [[mbse]] — model-based vs document-intensive SE; SysML (from UML); tools; MBSE across the life cycle (active)
- [[decision-analysis]] — models and simulations (war games, HWIL), formal trade-off steps, MAUT, AHP, cost-benefit, QFD (active)
- [[risk-management]] — likelihood × criticality, high/medium/low, risk cube, mitigation waterfall, mitigation options (active)
### Ch 13–17 — Engineering development stage
- [[advanced-development]] — the risk reduction phase; B-spec and development model; what needs development; TEMP; prototypes (active)
- [[software-systems-engineering]] — embedded/intensive/data-intensive; how software differs; linear/incremental/evolutionary/agile; OOAD, UML; CMMI (active)
- [[engineering-design]] — PDR→CDR, modular partitioning, RMA (MTBF, MTTR, availability), BITE, qualification testing, CM and CIs (active)
- [[system-integration]] — sequential aggregation; top-down, bottom-up, big-bang; integration facilities (active)
- [[test-and-evaluation]] — developmental testing vs OT&E, test team roles, human factors, TEMP, VCRM (test/analysis/demo/inspection), SoS testing (active)
### Ch 18–19 — Post-development
- [[production-phase]] — concurrent engineering, transition to production, production system architecting, CM integrity (active)
- [[operation-and-support]] — installation and test, in-service support, software CM, P3I upgrades, operational feedback (active)
### Ch 21–23 — Beyond the single system
- [[enterprise-systems-engineering]] — ESE definition, 4 context questions, 5 processes, Nightingale's 7 principles, domains, challenges (active)
- [[systems-security-engineering]] — 7 security questions, critical functional analysis, SSE across the life cycle (active)
- [[future-of-systems-engineering]] — changes, disruptions, new domains, SE education (active)

## Lessons
- [[print-to-pdf-image-only]] — "Microsoft Print to PDF" output has no text; OCR with pdf.js + tesseract.js, strip the user watermark lines, recover tables from page PNGs (active)

## Tools
- [[study-buddy]] — gamified chapter lessons and quizzes with reviews on what you missed: claude.ai web page where Claude writes lessons on demand, plus the `/study-buddy` skill and local player (active)
- [[sye6490-study-hub]] — single-file HTML study app (v5 backup zip): 136 slides, 115 confidence-weighted quiz questions, weak-area re-quiz (active)
- [[zybooks]] — course textbook platform; print view; image-only vs watermarked text prints (active)

## People
- [[wwm89575-star]] — GitHub collaborator; uploaded the group SEP and study hub backup 2026-12-09 (active)

## Handoffs
- [[2026-11-19-sye-6490-vault-state-and-next-ingest]] — AgentVault3 state and the C4–C23 OCR ingest plan; ingest completed 2026-11-19 (done)
