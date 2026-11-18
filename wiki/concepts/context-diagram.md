---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch2, tool]
aliases: [system context diagram, black box diagram]
sources: [raw/docs/C2.pdf, raw/docs/C2-ocr.md]
---
# Context diagram

## In one sentence
A **black-box diagram** with the system as one labeled shape in the middle, surrounded by the
**external entities**, with labeled arrows for what crosses each boundary. It is the book's first SE tool.

## Details
- **Three parts:**
  1. **External entities:** everything the system interacts with, as sources and destinations.
     This is the only required element of the three answer choices in activity 2.4.1.
  2. **Interactions:** arrows, each labeled with what passes. Prefer single-headed arrows. Use
     specific labels, and avoid vague words like "data" or "communications".
  3. **The system:** a single oval, circle or rectangle containing only its name.
- **Five categories of what crosses the boundary:** data, signals, materials, energy and **activities**.
- **Four entity types most systems have:** users, maintainer, energy source and environment. The
  environment acts as "other".
- **Automobile example (Fig. 2.4.2):**
  - Users give steering, braking, acceleration, many commands, and cargo. They get status,
    entertainment (an activity), conditioned air and cargo back.
  - The maintainer sends request signals and parts. It gets diagnostics data and worn-out parts.
  - The energy source supplies gasoline.
  - The environment supplies support, resistance and weather. It receives heat, siren noise, exhaust and light.
- **What to include:** only interactions that **matter to the design**. Group uncertain factors (for
  example, weather), and revise the diagram as development goes on.
- **In [[mbse]]:** context diagrams are modeled in SysML and kept traceable to use cases.

## How we use it
- in [[sye-6490]]: Chapter 2, §2.4. Exercises 2.8.8 (coffee maker), 2.8.9 (washing machine) and 2.8.10 (systems that need a maintainer).

## Related
- [[system-environment]] · [[interfaces-and-interactions]]
