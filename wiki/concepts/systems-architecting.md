---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch9]
aliases: [architecture, architecture frameworks, functional physical allocated architecture, DoDAF, TOGAF, UAF, architecture views]
sources: [raw/docs/C9.pdf, raw/docs/C9-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 9 Systems architecting.pdf)"]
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
  building an architecture (early ones were C4ISR and TOGAF; DoDAF, now UAF, is the worked example), so architectures are consistent across programs.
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

## Deeper notes (full text)
- **Origin:** **Eberhardt Rechtin** (USC) coined "systems architecting". The **essence of architecting
  is structuring**: bringing form to function, order out of chaos, and turning a client's
  half-formed ideas into a workable conceptual model, by balancing needs, fitting interfaces and
  compromising. It replaced the older term "preliminary design".
- **The architect's role:** heavily involved early, and ideally stays on the team to keep the
  corporate knowledge of the system's origins and to brief new members.
- **Glucose meter example (§9.2):**
  - **Functional architecture:** solution-agnostic **verbs** organized by mission phase and by
    responsible party (**swimlanes**), linked by **nouns**, the information exchanged. 12 functions,
    including invert voltage, apply negative voltage, accept glucose solution, generate electrical
    current, provide reference voltage, convert current to voltage, amplify signal, filter noise, read voltage.
  - **Physical architecture:** a block diagram of components, then subsystems, then the system,
    with physical interfaces (wiring, Ethernet, wireless). A class diagram plays this role for
    software. 8 components, including voltage inverter, test strip, op amp, low-pass filter, user interface.
  - **Allocated architecture:** maps functions to components, here with how often each executes (for example, 60 Hz).
    - One-to-one is ideal.
    - A multi-function component is a single point of failure.
    - Several components on one function means either cooperation (which may depend on timing and sequence) or redundancy (spares).
    - **No function may be left unallocated, and every component must have a function.** Otherwise rework the functional or physical architecture.
  - **Table 9.2.1 and Fig 9.2.3, the full allocation** (recovered 2026-11-19 from the Spring 2026 print; the table cuts off after P6, so P7–P8 come from the figure):

    | Component | Functions (rate) |
    |---|---|
    | P1 Voltage inverter | F1 Invert voltage (60 Hz) |
    | P2 Strip reference electrode | F2 Apply negative voltage (60 Hz) |
    | P3 Reference electrode | F6 Provide reference voltage (60 Hz) |
    | P4 Test strip | F3 Accept glucose solution (**1 second**), F4 Accept negative voltage (60 Hz), F5 Generate electrical current (60 Hz) |
    | P5 Transimpedance amplifier | F7 Convert current to voltage (60 Hz) |
    | P6 Operational amplifier | F8 Amplify signal (60 Hz) |
    | P7 Low-pass filter | F9 Filter noise |
    | P8 User interface | F10 Read voltage, F11 Consult look-up table, F12 Provide glucose reading |

    - Physical connections (Fig 9.2.2): P1–P2–P4–P5, P5–P3, P5–P6–P7–P8.
    - Function flow (Fig 9.2.3): F1 → F2 → F4 (with F3 → F4) → F5 → F7 → F6 and F8 → F9 → F10 → F11 → F12.
    - So P4 and P8 are the multi-function components here.
- **Frameworks (§9.3):**
  - Early ones: **C4ISR** (DoD) and **TOGAF** (The Open Group, commercial). Both now have enterprise editions.
  - Others: Zachman, MODAF, FEAF, NAF, TEAF, IAF, PERAF.
  - **DoDAF has 8 viewpoints in three bundles:**
    - Capability, then Operational, then Services, then Systems, in that order.
    - **All, Data and Information, Standards**, applied and refined throughout.
    - **Project**, for program-management structure.
  - DoDAF v2 defines **52 views**, and each view can be represented by several models. For
    example, the **Operational Activity Model** can be an FFBD or IDEF0. So a framework has three
    layers: **viewpoints, views and models**.
  - **"Fit for purpose"** (DoDAF 2.0.2): build only the views the program needs, and add more as you learn.
  - Frameworks started with structured-analysis models and now accept **OO** models too.
  - The **Unified Architecture Framework (UAF)** now supplants DoDAF and integrates better with SysML.
  - **Every architecture's common purpose is to communicate.**
- **Example products for each of the three views:**
  - **Operational:** operational graphics, scenarios and use cases, task flows, org charts, information flows.
  - **Logical:** FFBDs, context diagrams, **N2 diagrams**, IDEF0, data flow diagrams.
  - **Physical:** physical block diagrams, database topologies, **ICDs**, standards.
- **Architecting vs design:**
  - **Architecture** is used to discover and refine requirements, drive the system to its purpose,
    discriminate between options, and resolve make-or-buy decisions. It is **inductive**, about
    function and behavior, often unmeasurable, done with diagrams and **heuristics**.
  - **Design** is used to develop, build and integrate components and manage configuration changes.
    It is **deductive**, about form and physical decomposition, measurable, done with physics-based analysis.
  - The architect is active early, dormant during detailed design, fabrication and unit test, then
    returns at integration and system test to check the top-level architecture is followed.
  - **Systems architecting is a subset of SE.** In buildings the architect is on top; in systems the SE holds the leading technical position.
- **Development (§9.5):** stakeholders describe the environment, what the system faces, and the end
  state. The functional architecture covers the principal system plus **collaborating and adversary
  systems**. The physical architecture uncovers interoperability details such as data fields, formats
  and periodicity. Allocation is iterative and may force rework of requirements, functions or design.
- **Traceability (§9.6):**
  - Tools maintain it and run **change-impact analysis** automatically.
  - Stakeholders can see where their direction shows up in the architecture, which helps reconcile competing ones.
  - Allocation analysis flags single points of failure and **critical functions that need resilience**: redundancy, ready spares, extra logic.
- **Choosing a tool:**
  - First, the architect's own expertise with it.
  - Then whether the team shares it, which cuts terminology confusion.
  - Then stakeholder familiarity.
  - Useful features: exports, digital data exchange, interactive websites viewable without the tool.
- **Validating a to-be architecture:**
  - Choose open-minded stakeholders and representative users, because some users revert to current practice.
  - Use **exercises and limited utility experiments** in a future operational environment, with objectives, data and questions to judge utility.
  - For an **as-is** architecture, bringing different users together is instructive for everyone.

## How we use it
- in [[sye-6490]]: Chapter 9

## Related
- [[concept-definition]] · [[mbse]] · [[system-materialization]] (architecting as early visualization)
