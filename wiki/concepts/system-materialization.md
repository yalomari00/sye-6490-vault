---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch3]
aliases: [materialization, predecessor system, participants, living documents]
sources: [raw/docs/C3.pdf, raw/docs/C3-ocr.md]
---
# Evolutionary characteristics: predecessor, materialization, participants, specifications

## In one sentence
A system **materializes** step by step, from an abstract need to a full design (activity 3.3.1),
usually building on a **predecessor system**. Participants change from phase to phase, and SE plus
cumulative "living" documents provide the continuity.

## Details
- **Predecessor system.** Development almost never starts from a blank slate; first nuclear systems
  and first spacecraft are the exceptions. A predecessor helps in three ways:
  1. Its deficiencies drive the new requirements.
  2. Its concept and architecture are a starting point.
  3. Parts that still work can be reused, saving cost and risk.
  - So most developments are **hybrids** of new and proven elements. Deciding what to reuse,
    re-engineer or replace is an SE responsibility.
- **Materialization (Table 3.3.1).** Each phase defines the next lower level of the hierarchy:
  - System and subsystems in the concept phases, components in advanced development,
    subcomponents and parts in engineering design.
  - Each level goes through **visualize**, then **functional design** (what it must do), then
    **implementation** (how it will do it).
  - The physical form must be visualized early, because cost estimates for concept selection depend
    on it. Systems architecting provides that early visualization.
  - The "current system model" grows from a functional model, to an engineering model, to a
    production model. It always includes the external and internal interfaces.
- **Participants (Fig. 3.3.1, aerospace):**
  - Analysts and architects dominate the early phases.
  - The design team joins in advanced development, led by SE.
  - Specialty, test and production engineers join in engineering design.
  - Test engineering dominates integration and evaluation.
  - **Systems engineers are the continuity** throughout.
- **Requirements and specifications (Table 3.3.2).** These **accumulate rather than replace one
  another**, as living documents:
  - Capabilities and effectiveness.
  - Performance requirements.
  - Functional requirements.
  - Design specifications.
  - Design documents.
  - Test plans and evaluation reports.
  - Then production specs and manuals.
- **System models across the phases:** operational and mission simulations, then architecture
  diagrams, mock-ups, breadboards, CAD and engineered components, then test setups and facilities.
- Design specifications are **not** complete by the end of concept development (activity 3.3.2: "False").

## How we use it
- in [[sye-6490]]: Chapter 3, §3.3. Exercises 3.7.6 (predecessor systems) and 3.7.7.

## Related
- [[system-life-cycle]] · [[system-hierarchy]] · [[systems-engineering-method]]
