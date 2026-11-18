---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch15]
aliases: [engineering design phase, PDR, CDR, RMA, MTBF, MTTR, availability, configuration management, baselines, CI]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 15 Engineering Design.pdf)"]
---
# Engineering design (Ch 15)

## In one sentence
Design every **component (configuration item, CI)** to its performance, cost and schedule
requirements, with consistent internal and external interfaces. This is where the system building blocks fully **materialize**.

## Details
- **Activities:**
  - Requirements analysis: identify all interfaces and interactions.
  - Functional analysis and design: aim for a modular configuration.
  - Component design: design and prototype every component.
  - Design validation: test and evaluate the components.
- **External interfaces**, especially **user interfaces** and environmental interactions, need particular attention now.
- **Functional design stresses three things:**
  - Modular configuration, with simplified interactions.
  - Software design, with a modular architecture.
  - User interfaces, for effective human interaction.
  - **Modular partitioning** groups tightly bound functions into loosely bound modules.
- **Two-step design** in major defense and space programs:
  - **Preliminary design**, ending in the **PDR** (preliminary design review): shows the designs meet
    requirements and can be built within cost and schedule. It covers major interfaces, risk areas,
    long-lead items and system-level trades.
  - **Detailed design**, ending in the **CDR** (critical design review): a complete description of
    every CI. Drawings and plans are checked for soundness.
  - **CAD** changed hardware design. Digital electronics are standardized and no longer need breadboarding.
- **Specialty engineering (the "ilities"):**
  - **Reliability** must be designed in at the component level; interfaces, environment and
    workmanship are the weak spots. Extreme reliability comes from **redundancy**. The usual measure is **MTBF** (mean time between failures).
  - **Maintainability** means fast fault detection, diagnosis and repair. Measured by **MTTR** (mean
    time to repair). **BITE** (built-in test equipment) finds and diagnoses faults.
  - **Availability** is the probability the system is ready when called on. It **rises with MTBF and falls with MTTR**.
  - **Producibility** improves with commercial components, digital circuitry and broad tolerances.
- **Testing:**
  - Plan tests **early**, because test equipment takes a long time to build, and budget for it.
  - **Development testing** starts building up failure statistics. Many failures come from the test
    equipment or procedures. Changes after the CDR fall under formal CM.
  - **Qualification testing** releases a component to integration, with a focus on its interfaces.
- **Configuration management (CM):**
  - The SE process that keeps the design continuous and intact.
  - The **CI** is the unit of formal control.
  - The baselines include the **product baseline** (product, process and material specifications).
    The book's full list, conventionally functional, allocated and product, was garbled in the extracted text.

## How we use it
- in [[sye-6490]]: Chapter 15. It expands the engineering design row of [[system-life-cycle]].

## Related
- [[advanced-development]] · [[system-integration]] (next) · [[software-systems-engineering]] (software CM) · [[interfaces-and-interactions]]
