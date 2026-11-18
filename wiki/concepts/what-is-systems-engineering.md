---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch1]
aliases: [systems engineering definition, SE]
sources: [raw/docs/C1.pdf, raw/docs/C1-ocr.md]
---
# What is systems engineering

## In one sentence
Systems engineering **guides the engineering and development of complex systems**: it picks the
path the other engineers will follow, out of many possible ones.

## Details
- **System:** a set of interrelated components working toward a common objective. The book
  narrows this to systems that are both **engineered** and **complex**. A washing machine is not
  complex enough, and living organisms and ecosystems are not engineered.
- **A system that needs systems engineering** has three attributes (§1.5):
  1. It is an engineered product that meets a specified need.
  2. It has diverse components with intricate relationships, so it is multidisciplinary.
  3. It uses advanced technology central to its main functions, so it carries development risk and cost.
- **How it differs from the traditional disciplines:**
  1. It focuses on the system as a whole, both from outside (environment, interfacing systems,
     users, logistics) and from inside.
  2. It leads the Concept Development stage and the functional design. Those decisions rest on
     qualitative judgment that balances incommensurate quantities, not only on calculation.
  3. It bridges the disciplines: components can't be designed independently and then bolted
     together, so the SE coordinates their interfaces.
- **Relation to project management:** systems engineering is the part of project management that
  guides the engineering effort. It sets the objectives, guides the work, evaluates the results and
  corrects course. Fiscal, contractual and customer management is outside it. The SE lead should
  hold formal **technical authority** in the project.
- **The landscape (§1.2):**
  - It arose from WWII-era complexity (radar, missiles, the atomic bomb), then grew with solid-state
    electronics, computers and software.
  - Future systems are expected to be more networked, autonomous, intelligent, adaptable and secure.
    INCOSE's SE Vision 2025 describes this.
  - **Risk:** new technology brings unknown properties, but avoiding it risks premature
    obsolescence. Picking which technology risks to take, and planning fallbacks, is core SE work.
  - **Software** carries a growing share of system functions, so more SE effort goes to software control.
  - **Interfaces:** integration happens at component boundaries (interfaces) and through functional
    relationships (interactions). **Functional allocation** is the subdivision of a system into
    modular building blocks.
  - **Agile systems engineering** means agility in the process: explore alternatives and delay
    commitment while information arrives. **Agile-systems engineering** means agility in the
    product: resilient, reconfigurable, scalable systems that can take changed requirements after fielding.
  - **[[mbse]]** is the model-based alternative to document-intensive SE (DISE).
- **Examples of complex engineered systems (Tables 1.5.1–1.5.2):**
  - Signal and data systems: weather satellite, terminal air traffic control, truck location, airline
    reservations, clinical information system.
  - Material and energy systems: passenger aircraft, harvester combine, oil refinery, auto assembly
    plant, electric power plant.
  - The automobile is the lower limit of a complex system. Its driver is a continuous feedback
    element in the control loop.
- **SE activities and products (Table 1.6.1)**, roughly in life-cycle order: context diagrams, problem
  definition, user needs, concept of operations (CONOPS), scenarios, use cases, requirements,
  technology readiness, candidate concepts, risk plan, functions, physical allocation, interfaces,
  traceability, trade studies, prototype test and evaluation, V&V, field support, upgrade, disposal.

## How we use it
- in [[sye-6490]]: the foundational definitions for Chapter 1

## Related
- [[systems-engineering-viewpoint]] · [[systems-engineering-perspectives]] · [[systems-engineer-career]] · [[system-building-blocks]]
