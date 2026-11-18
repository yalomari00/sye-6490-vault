---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch3, testing]
aliases: [T&E, known unknowns, unknown unknowns, unk-unks]
sources: [raw/docs/C3.pdf, raw/docs/C3-ocr.md]
---
# Testing throughout development, and unknowns

## In one sentence
T&E is **part of design, not separate from it**. It is the feedback loop that turns unknowns into
knowns as early as possible, because late surprises cost many times more.

## Details
- **Known unknowns** are flagged at the start and resolved through critical experiments and
  simulations. **Unknown unknowns ("unk-unks")** surface later. Finding them takes an active search,
  experience and a **"What if…?"** attitude.
- **Unknowns are the main risks**, so risk assessment and resolving unknowns are the same task.
- **Tools for resolving unknowns:** analysis, simulation and test. These apply from the earliest
  concepts to the end of development; the substance changes but the objective stays the same.
  So "exploration" is the option that is NOT one of the tools (activity 3.5.1).
- **Test new approaches early, on cheap models.**
  - If the unknowns are functional, use a computational model or simulation.
  - If the unknowns are material, build an experimental model.
  - Choosing how realistic the model must be is often a system-level decision.
- **Three views of testing:**
  - Design engineer: "Did it pass?"
  - Test engineer: "Was it stressed enough?"
  - **Systems engineer: "Were all the deficiencies found, and why did it fail?"** (activity 3.5.2)
  - The SE needs data and analysis procedures planned in advance.
- **The SE should own the test plan**, with test engineering. To the SE, a test is an experiment.
- Testing peaks in the **integration and evaluation** phase (see [[system-life-cycle]]).

## How we use it
- in [[sye-6490]]: Chapter 3, §3.5. Exercise 3.7.4 asks about unproven space shuttle technology.

## Related
- [[systems-engineering-method]] (design validation) · [[system-life-cycle]] · [[test-and-evaluation]] (Ch 17, full system T&E) · [[risk-management]]
