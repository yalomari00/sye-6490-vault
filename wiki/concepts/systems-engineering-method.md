---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch3]
aliases: [SE method, SE process, requirements analysis, functional definition, physical definition, design validation, spiral model, MOE]
sources: [raw/docs/C3.pdf, raw/docs/C3-ocr.md]
---
# The systems engineering method

## In one sentence
The **scientific method applied to complex systems**. It has four steps, repeated in every phase at
successively lower levels: **requirements analysis → functional definition → physical definition →
design validation**, with feedback throughout.

## Details
- The book says "method" rather than "process" because it implies an orderly, logical procedure.
  "Process" is also used for the whole development effort, and "approach" connotes an attitude.
- **1. Requirements analysis (problem definition):**
  - Organize the inputs from the previous phase: the system model, requirements, and task statements.
  - Find the **"why"** behind each requirement.
  - Clarify what the system must do, how well, and under what constraints.
  - **Clarify, correct and quantify** (activity 3.4.2).
  - Talk to the users. Don't take stated requirements at face value.
- **2. Functional definition (functional analysis and allocation):**
  - Translate requirements (why) into functions (what).
  - **Allocate** requirements to functional building blocks (see [[system-building-blocks]]).
  - Define the functional interactions, so that strongly interacting elements can be grouped into a
    **modular** architecture.
  - The general activity of this step is to **develop functional specifications** (activity 3.4.3).
  - Functional design comes **before** physical design.
- **3. Physical definition (synthesis, physical analysis and allocation):**
  - Synthesize alternative implementations.
  - Select one by **trade-off** against predefined, prioritized **measures of effectiveness (MOE)**,
    balancing performance, risk, cost and schedule.
  - Elaborate the design.
  - Define the **physical interfaces that implement the functional interactions** (activity 3.4.4).
  - **Risk** is the probability that an approach fails on performance, reliability, cost or schedule.
    Ways to abate it, in order:
    1. Intensive component development.
    2. A proven but less capable backup.
    3. Change the approach to remove the risky component.
    4. Relax the specification.
  - **Good practice:** consider all viable alternatives, set criteria, prioritize and quantify them,
    then temper the result with judgment. Avoid fixing on one concept early.
- **4. Design validation (verification and evaluation):**
  - Model the **environment**: logical, mathematical, simulated or physical. That model's fidelity
    rises from functional models to labs, chambers and wind tunnels, then to the real operational
    environment.
  - Test or simulate the design against that environment model, and iterate.
  - **Environment modeling deserves the same priority as system design**; deep ocean and space are hard to simulate.
- **Test principles:**
  1. Stress critical characteristics beyond their specified limits.
  2. Instrument all key elements, with instruments more precise and reliable than the test article.
  3. Prepare a test plan and a test data analysis plan.
  4. Recognize and correct for test artificialities.
  5. Write a formal test report.
- **When a test shows a deviation, ask:**
  1. Is the test environment at fault?
  2. Is the design deficient, and can it be fixed locally?
  3. Is the requirement too stringent? If so, consider requesting a deviation.
- **Preparing for the next phase:** usually combined with validation. Document the decisions and
  set the next phase's goals and products, with project management and the design specialists.
- **Over the life cycle (Table 3.4.1):** the focus moves from the system level in needs analysis
  down to parts in engineering design. In concept development, validation is done by analysis and
  simulation. In engineering development, it is done by testing hardware and software.
- **Spiral model (Fig. 3.4.3):** the four steps form the sectors, and the phases spiral outward,
  emphasizing iteration and revisiting earlier work.
- **Matching activities to steps (activity 3.4.1):**
  - Trace requirements to needs: requirements analysis.
  - Allocate requirements to blocks: functional definition.
  - Select the implementation of each function: physical definition.
  - Model the system and environment to show requirements are met: design validation.

## How we use it
- in [[sye-6490]]: Chapter 3, §3.4. This is the core method the rest of the book applies phase by phase.

## Related
- [[system-life-cycle]] · [[testing-and-unknowns]] · [[interfaces-and-interactions]] · [[mbse]] · [[decision-analysis]] (trade-off steps) · [[risk-management]]
