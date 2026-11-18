---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch9]
aliases: [architecture, architecture frameworks, functional physical allocated architecture, TOGAF, architecture views]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 9 Systems architecting.pdf)"]
---
# Systems architecting (Ch 9)

## In one sentence
The **architect** works between the stakeholders and the engineers. They turn the stakeholders'
vision into a form designers can build from, using **functional, physical and allocated architectures**
and a set of **views**.

## Details
- **Three architecture types:**
  - **Functional:** done first. It covers the functions or actions needed to complete the mission.
  - **Physical:** the actual components and subsystems, usually as a physical block diagram.
  - **Allocated:** functional merged with physical, an accounting that every function maps to a component.
- **Architecture framework:** standards that prescribe the approach, products and principles for
  building an architecture (the chapter names TOGAF among others), so architectures are consistent across programs.
  Every large development needs a minimum set of views. **Know the architecture's purpose.**
- **Three common views:**
  - **Operational:** the users' or operators' perspective.
  - **Logical:** the manager's or customer's perspective.
  - **Physical:** the designers' perspective.
- **Development flow:** learn the stakeholders' vision, then the functional (logical) architecture,
  then the physical, then **allocate** functions to components.
- **Traceability:**
  - Functional architecture links to requirements.
  - Physical architecture links to functions.
  - Non-functional requirements (safety, durability, resilience, maintainability, interoperability) link to physical parts.
- **Validation depends on purpose:**
  - A **"to-be"** architecture for a radically new concept is hard to validate, because it's hard to find the right stakeholders.
  - An **"as-is"** architecture documenting existing systems is easy to validate with current users.
- Maier and Rechtin (2009), *The Art of Systems Architecting*, is the key reference.

## How we use it
- in [[sye-6490]]: Chapter 9

## Related
- [[concept-definition]] · [[mbse]] · [[system-materialization]] (architecting as early visualization)
