---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch16]
aliases: [integration phase, top-down, bottom-up, big-bang integration, integration facilities]
sources: [raw/docs/C16.pdf, raw/docs/C16-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 16 System Intergration.pdf)"]
---
# System integration (Ch 16)

## In one sentence
Put the tested components together into subsystems, then into the total system, **step by step**.
This is the first time the whole design can be shown to work.

## Details
- **Outputs:** validated production designs and specifications, and qualification for production and operational use.
- **How:**
  - **Sequential aggregation and testing:** components into subsystems, subsystems into the system.
  - Design and build the **integration test equipment and facilities** needed to show end-to-end operation.
- **Three approaches**, each needing an architecture and an overall plan:
  - **Top-down:** start from the system concept and work down to subsystems and components.
  - **Bottom-up:** start with components and build up into subsystems and then the system.
  - **Big-bang:** everything is delivered and integrated at once. Best for small systems with simple interfaces.
- **Facilities** may be at the development site or elsewhere. Multi-company and multinational
  programs add cultural, organizational and language barriers to integration.
- The chapter also covers the integration hierarchy and integration planning (§16.2–16.4).

## Deeper notes (full text)
- **Why integration is its own phase:** different objectives, activities and participants from
  engineering design. Design is spread across many organizations; integration brings their work
  together, mainly SEs and design engineers organized around subsystems.
  - It's the **first time** engineered parts are linked into one functioning unit, so expect incompatibilities.
  - **They must be fixed in days, not weeks.** Crash efforts are led by SEs with the project manager.
  - It often starts with preparation still unfinished, and runs slower than planned.
- **The SE method here:** functional definition applies to the **integration facilities**; physical definition is the subsystem and system integration itself.
- **Agile integration:** **continuous integration** every sprint, daily for small projects or weekly for large ones. Plan staffing in the scrum, with near-term and far-term views.
- **Integration hierarchy (§16.2):**
  - Unforeseen interface issues always appear when elements are first brought together. The fixes ripple into test equipment and documentation.
  - **Integration is partitioning in reverse.** Components go into subsystems, then subsystems into the system.
  - **Add one or two elements at a time** and test before moving on. That keeps control and simplifies diagnosis.
  - The price is that the test equipment must **simulate the missing parts**, which pays off over large programs. In software, the program executive is connected to stub modules that are replaced one by one.
  - Choosing the **order of assembly and test intervals** is a job for a special task team of SEs and test specialists.
  - **Sequencing rule:** add each component only when its inputs come from external input generators or from components already assembled. **Start with components that have only external inputs:** support structures, signal and data input components (external control transducers), power supplies.
  - **Example (Fig. 16.2.1), components A, B, C:**
    - A takes an external input and feeds B and another subsystem. B takes A's output and feeds C. C takes an external input plus B's output.
    - The setup needs a compound input generator for the two external inputs, internal test outputs at A→B and B→C, and a compound element model giving predicted outputs.
    - **Order: A, then B (if faulty, check A's output first), then C.** No internal input generators are needed, and faults converge quickly.
    - Exceptions: **safety** steps, unavailable components (substitute or simulate), and critical elements tested early. All need SE judgment.
  - **Total system integration** follows the same principles at a larger scale. Faults there are harder to trace and costlier, so plan in more detail with SE diagnostic oversight.
    - The **system integration test facility** often grows during development as a risk-reduction **test bed**, partly from subsystem facilities.
    - It must extract data at internal subsystem boundaries, and be flexible for updates. Designing it is a major SE task.
  - **SoS integration:** interfaces still matter (units, timing, understanding) and more organizations are involved, which can bring fresh perspectives.
    - The difference is **black boxes**: you know the interfaces but not how each system interprets what it receives.
    - More coordination is needed, and individual system funding governs how responsive each one is.
- **Types of integration (§16.3):** chosen by the SE, PM and stakeholders based on objectives, schedule, budget and end state.
  - **Top-down:** gives stakeholders the big picture early and adds detail later. Needs **many stubs**, replaced as the real elements arrive. Test cases and exit criteria develop as you go; find skills and plan facilities as the lower levels come along.
  - **Bottom-up:** CIs become components, then subsystems, then the system. Methodical, with clear integration tests and exit criteria per build and rework until each level works. Full capability only at the end.
  - **Big-bang ("global"):** everything at once. Immediate feedback and little planning, but hard to locate faults. Only for small systems with simple interfaces.
  - **Ordering options:** by availability, incremental in a set order, or by **common attribute** (grouping the highest or lowest reliability, complexity or risk).
- **Planning (Sage and Rouse 2009):**
  - A technical integration plan: where, who, what, when.
  - QA resources, training, subcontractor dependencies, quality and interfaces.
  - Risk assessment during integration, **audit trails** to requirements and upcoming tests, and performance evaluation.
  - Also: facility location, transport between integration sites, skills, communications, and facility constraints such as **RF shielding** and power.
- **Correctness checklist:** right plan followed, enough time scheduled, all components and CIs accounted for, all interfaces identified and verified, tools and procedures ready, everything documented.
- **Facilities:**
  - A **lead systems integrator (LSI)** may decide. Large defense programs spread work across states, which forces regional integration clusters.
  - **Software:** at the prime or subcontractor sites. Common interfaces and units matter; the architecture type sets the integration load; architecture views help developers (Maurer 2013). Often developed alongside hardware.
  - **Hardware:** inspect and accept incoming items, and use common physical interfaces.
    - **Serial integration** catches errors step by step but is slower. **Parallel integration** is faster but needs more QA. Depends on space, schedule and transport.
    - **Design structure matrix (DSM, Browning 2001):** static (like an N2 diagram) or time-based. Groups connected components to find a more efficient assembly order, for example car assembly.
  - **Human factors:** defense, aerospace and automotive (autonomy, entertainment, ergonomics).
    - Subjects should know current operations and the new capabilities. A small group may not represent future operators, so widen the pool.
    - Multi-service and multi-platform operators interpret the same data differently. Check that every system received and **understood** the expected data.

## How we use it
- in [[sye-6490]]: Chapter 16

## Related
- [[engineering-design]] · [[test-and-evaluation]] · [[interfaces-and-interactions]] · [[system-life-cycle]] (integration and evaluation)
