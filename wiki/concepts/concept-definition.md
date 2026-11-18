---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch7]
aliases: [concept definition, functional analysis, FBD, FFD, sequence diagram, traceability]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 7 concept exploration part 1.pdf)"]
---
# Concept definition: functional analysis and allocation (Ch 7)

## In one sentence
**Concept definition** selects a preferred system configuration and defines its **functional
specifications**, along with the development schedule and cost. It closes the concept development
stage and baselines engineering development.

## Details
- **Activities:**
  - Performance requirements analysis: relate requirements to operational objectives.
  - Functional analysis and formulation: allocate functions to components, using [[system-building-blocks]].
  - Concept selection: trade-off analysis (see [[concept-evaluation]]).
  - Concept validation: confirm the chosen concept is valid and better than the alternatives.
- **Alternatives** are part art, part science: start from the predecessor system and add brainstorming and team innovation.
- **Functional analysis products:**
  - **FBD (functional block diagram):** the system functions and the external organizations that interact with them, connected internally and externally.
  - **FFD (functional flow diagram):** functions connected through **logic gates** (AND/OR) that show which inputs each needs.
  - **SD (sequence diagram):** organizations, users, systems and components, with their interactions in time order (single or multiple inputs and messages).
- **Traceability to requirements:** map functions to requirements and look for:
  - **Gaps:** a requirement with no function, or a function with no requirement. Pair it up or delete it.
  - **Over-allocation:** decompose the function or the requirement further.
- **Concept development space:** get the scope and level of detail right. Use several perspectives
  so the concept covers the representative functions, interacting organizations, systems and
  threats, and the operating environment.

## How we use it
- in [[sye-6490]]: Chapter 7 (the zip names it "concept exploration part 1"). It expands the concept definition row of [[system-life-cycle]].

## Related
- [[system-requirements]] · [[concept-evaluation]] · [[systems-architecting]] · [[systems-engineering-method]] (functional definition)
