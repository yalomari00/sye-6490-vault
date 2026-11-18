---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch13]
aliases: [advanced development phase, risk reduction phase, B-spec, TEMP, prototyping, development model]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 13 Advanced Development.pdf)"]
---
# Advanced development (Ch 13)

## In one sentence
The first engineering development phase, often called the **risk reduction phase**. It resolves most
uncertainties through analysis, prototyping and test. Its outputs are the **system design (B)
specification** and a **validated development model**.

## Details
- **Activities:**
  - Requirements analysis: relate the functional specifications to the needs. Flag requirements that
    are hard to meet and how they differ from the predecessor's.
  - Functional analysis and design: find the performance issues.
  - **Prototype development:** build and test the critical components.
  - **Test and evaluation:** validate that the critical components are mature.
- **Components that need further development** are those that:
  - Implement a **new function**.
  - Are a **new implementation** of an existing function.
  - Use a **new production method**.
  - **Extend** a proven component's function.
  - Involve complex functions, interfaces and interactions.
- **Conditions that create program risk:**
  - Unusually high performance requirements.
  - New materials and processes.
  - Extreme environments.
  - Complex component interfaces.
  - New software.
- **Why prototype:** to reduce risk, explore technology limits, or show the customer cost and maturity.
- **Validation testing:**
  - Needs a formal test plan, the **TEMP** (Test and Evaluation Master Plan).
  - Test equipment has to be built, tests run, and results analyzed, which leads to design fixes.
  - Test equipment and facilities are a **major investment**, so explore interface designs experimentally early.
- **Models and simulations** are essential for dynamic systems and software.
- **Development facilities** simulate environments and need permanent staff.
- **Risk assessment** (identify sources, likelihood and criticality) is the basic tool of this
  phase; see [[risk-management]].
- **Exercises 13.8.9–13.8.12:** an automated lawn-care system, analyzed with an
  **Accept / Transform / Consume / Produce** table for each medium (signals, data, materials, energy).

## How we use it
- in [[sye-6490]]: Chapter 13. It expands the advanced development row of [[system-life-cycle]].

## Related
- [[risk-management]] · [[engineering-design]] (next phase) · [[testing-and-unknowns]] · [[system-building-blocks]]
