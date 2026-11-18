---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch17]
aliases: [T&E, developmental testing, operational test and evaluation, OT&E, TEMP, VCRM, human factors testing]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 17 Testing and evaulation.pdf)"]
---
# Test and evaluation of the total system (Ch 17)

## In one sentence
System T&E is in two parts. **Developmental testing** checks the design against its specifications.
**Operational test and evaluation (OT&E)** checks it meets the operational requirements and qualifies it for production.

## Details
- **Developmental testing:**
  - Plan test events carefully and combine related objectives.
  - Write detailed but flexible scenarios.
  - Build a **predictive system performance model**. This is a major SE task, and an EDM (engineering development model) is ideal for it.
  - **The team:**
    - Systems engineers define the test requirements and evaluation criteria.
    - Test engineers run the tests and the data analysis.
    - Design engineers build the test equipment and fix design discrepancies.
  - Allow for discrepancies in the schedule and respond with a remedial plan.
- **OT&E focus areas:**
  - New features meant to fix the predecessor's deficiencies.
  - Susceptibility to severe environments.
  - Interoperability with external equipment.
  - The user's control interfaces.
- **Effective operational evaluation needs:**
  - The customer's test personnel know the system.
  - Thorough preparation, including observing developmental tests.
  - Scenarios that use the facilities well.
  - Clear procedures and analysis plans.
  - Trained operators and analysts.
  - **Fully instrumented facilities that replicate the environment.**
  - Consumables, spares and manuals.
  - Safety provisions.
  - Technical support from the developers.
  - Timely, accurate reports.
- **Human factors testing:** displays, controls and wearables, assessed for **workload,
  understandability and error tolerance**. Configurations, workspace layout and multi-user operation can be compared.
- **Planning:**
  - Defense programs need a formal **TEMP**.
  - Review the requirements before writing test plans, because they change during development.
  - Expect intense management scrutiny, and schedule and funding changes from overruns.
  - **Test equipment must be more precise and reliable than the system tested**, and designed for multiple uses and fault diagnosis.
- **Traceability:** the **VCRM** (verification cross-reference matrix) maps each requirement to its
  verification method: **test, analysis, demonstration or inspection**.
- **SoS testing:** larger scale, many stakeholders, different objectives and management, and
  constituent systems evolving at different rates.
  - Ask who is in charge of the test.
  - Ask whether every system and stakeholder is represented.
  - Ask whether the right data is collected and shared with everyone.

## How we use it
- in [[sye-6490]]: Chapter 17

## Related
- [[testing-and-unknowns]] (the Ch 3 overview) · [[system-integration]] · [[systems-engineering-method]] (test principles) · [[system-of-systems]]
