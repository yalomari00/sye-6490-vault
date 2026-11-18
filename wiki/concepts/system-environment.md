---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch2]
aliases: [system boundary, environment, operators external, threats]
sources: [raw/docs/C2.pdf, raw/docs/C2-ocr.md]
---
# System environment and boundaries

## In one sentence
The environment is **everything outside the system that interacts with it**. Those interactions are
the main substance of the requirements, so drawing the boundary correctly comes first.

## Details
- Boundaries are hard to draw, and many systems have failed on wrong assumptions about what is
  inside and what is outside.
- **Four criteria for whether an entity is part of the system:**
  1. **Developmental control:** does the developer control its requirements and funding?
  2. **Operational control:** once fielded, does the system's owner direct it?
  3. **Functional allocation:** may the SE allocate functions to it?
  4. **Unity of purpose:** is it dedicated to the system's success, and could it be removed only
     over someone's objection?
- **Operators are external** to the system. Developers rarely control operators enough to include
  them, so the focus goes on the **human-machine interface**. That is one of the most critical
  interfaces, and among the hardest to define and test.
- **Super-systems are environment, not system.** Roads, fuel stations, the power grid and a launch
  gantry fall here. The SE still negotiates the shared interfaces with them.
- **Types of interaction:**
  - **Primary** interactions are functional: inputs, outputs and controls.
  - **Secondary** interactions are non-functional: physical support, ambient temperature, and similar.
- **Environment categories:**
  - Inputs and outputs. For an airliner: passengers, luggage and fuel.
  - System operators.
  - Operational maintenance (a quasi-functional interface). It needs access for monitoring, testing
    and repair, planned early.
  - Threats, natural or man-made: salt-water corrosion, a thief at an ATM, static electricity,
    malware. A software upgrade is **not** a threat (activity 2.4.2).
  - Support systems: airports, air traffic control, the grid, fuel stations.
  - System housing: the installation site or platform.
  - Shipping and handling, which can be harsher than operation.
- **The airliner's environments (Fig. 2.4.3):** flight, landing, support, maintenance, and the
  people and payload interface.

## How we use it
- in [[sye-6490]]: Chapter 2, §2.4. Exercise 2.8.5 covers the airliner's environments.

## Related
- [[context-diagram]] · [[interfaces-and-interactions]] · [[system-of-systems]]
