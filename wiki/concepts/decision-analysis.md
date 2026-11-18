---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch11]
aliases: [trade-off analysis, trade study, MAUT, AHP, QFD, cost-benefit, modeling and simulation, HWIL]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 11 Decision analysis and support.pdf)"]
---
# Decision analysis and support (Ch 11)

## In one sentence
Major SE decisions need **formal trade-off analysis**, backed by **models** (schematic,
mathematical, physical) and **simulations**. Trade studies **aid** decisions; they are not infallible formulas.

## Details
- **Models:**
  - **Schematic:** diagrams such as functional flow diagrams, and UML and SysML diagrams.
  - **Mathematical:** design aids, and "sanity checks" on complex analyses.
  - **Physical:** test models, mock-ups, prototypes.
- **Simulations** model dynamic behavior and are used in every phase. Managing them is an SE responsibility.
  - **Operational:** for example computer **war games**, where two teams test tactics and system variants.
  - **System effectiveness:** compare architectures during concept development. These are complex
    systems in their own right, so balance fidelity against cost and control their scope.
  - **Physical / physics-based:** for high-performance vehicles. They save a great deal of time and cost.
  - **Hardware-in-the-loop (HWIL):** real hardware coupled to computer-driven mechanisms in a simulated dynamic environment.
  - **Environmental:** stress the system with synthetic environments.
  - Plus computer-based engineering tools for circuits, structures and similar work.
- **Formal trade-off steps:**
  1. Define the objective.
  2. Identify qualified alternatives.
  3. Define the selection criteria as **MOEs**.
  4. Weight the criteria by importance.
  5. Define a value rating for each criterion.
  6. Score each alternative and combine the scores.
  7. Then revise: reject alternatives that fail an essential requirement, drop MOEs that don't
     discriminate, keep precision no finer than the least accurate input, and look at each candidate's total profile.
- **Cautions:**
  - Numbers exaggerate how accurate a result is.
  - **If the winner isn't decisively better, do more analysis.**
  - Further reading: Parnell (2016), *Trade-off Analytics*.
- **Four decision-support tools:**
  1. **MAUT** (multi-attribute utility theory): utility functions turn each criterion into a unitless value, which is summed per alternative.
  2. **AHP** (analytic hierarchy process): pairwise comparisons produce the weights and scores.
  3. **Cost-benefit analysis:** effectiveness per unit cost, usually with modeling and simulation.
  4. **QFD** (quality function deployment): the "House of Quality" matrix links customer needs, specifications, components and their importance.
- The chapter also gives a **decision framework** (Table 11.2.1) and a basic decision process (Fig. 11.2.1).

## How we use it
- in [[sye-6490]]: Chapter 11

## Related
- [[concept-evaluation]] · [[systems-engineering-method]] (physical definition and MOE) · [[mbse]] (automated trades) · [[test-and-evaluation]]
