---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch18]
aliases: [production phase, concurrent engineering, transition to production, production system]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (chapter 18 Production.pdf)"]
---
# Production (Ch 18)

## In one sentence
Make **identical hardware and software components**, assemble them into systems that meet the
specifications, and deliver them. The hardest point is the **transition from development to
production**, where the SE guards the integrity of the design.

## Details
- **Essentials:** the product performs as required, is affordable, and works reliably and safely for as long as needed.
- **Concurrent engineering:** bring production considerations in during development. Production and
  specialty engineers sit on the design team, and the SE facilitates communication among them.
- **Requirements** must reflect the state and trend of manufacturing technology.
- **Production risk** depends on how mature the manufacturing methods are and weighs heavily in trade-offs.
- **Before production:**
  - Validate new processes and materials.
  - Make component interfaces compatible with manufacturing.
  - Have the factory test equipment ready, which is usually shown with **production prototypes**.
- **Interface incompatibilities** usually surface when prototype components are integrated, and fixing them can create new ones.
- **Production differs from development:** different tools, experience and skills, and a different team; few key people carry over.
  - Production risks often appear only when production prototypes are built and tested, and fixes are expensive.
- **What strains the transition:**
  - Too little funding for production preparation, and little or no reserve.
  - Too little testing of production prototypes.
  - Schedules held firm despite problems.
- At the transition, responsibility moves to **manufacturing specialists in separate facilities**.
  The SE bridges the two groups, a **system production plan** is required, and **CM documentation
  must not lag behind changes**.
- **Architecting the production system** is about as complex as developing the system itself:
  - Tooling and test equipment.
  - Coordination with component makers.
  - Tight CM.
  - An information system linked to engineering.
  - Flexibility for future changes.
- **Commercial standards** at the part and subcomponent level simplify production. **Computer-controlled
  manufacturing** improves speed, precision and versatility, and cuts reconfiguration time and cost.
- **Every SE needs a production knowledge base**, focused on new processes and production risk areas.

## How we use it
- in [[sye-6490]]: Chapter 18

## Related
- [[system-life-cycle]] (post-development) · [[engineering-design]] (producibility, CM) · [[operation-and-support]]
