---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch3]
aliases: [SE life cycle, DoD 5000.2, ISO/IEC 15288, NSPE model, life cycle phases]
sources: [raw/docs/C3.pdf, raw/docs/C3-ocr.md]
---
# System life cycle

## In one sentence
The book's SE life cycle has **3 stages and 8 phases**: concept development, engineering
development and post-development. Each phase must prove itself before the next is committed,
because resource commitments grow and new technology carries risk.

## Details
- **A major development is:** complex, meets an important need, takes years, has many interrelated
  tasks, spans disciplines and organizations, and has a fixed schedule and budget. **New technology**
  is the factor that forces step-by-step development (activity 3.1.1).
- **Source models.** No single life-cycle model fits every case, so the book derives its own from three:
  - **DoD 5000.2:** five phases (material solution analysis, technology development, engineering and
    manufacturing development, production and deployment, operations and support).
    - Milestones A, B and C, plus the MDD, PDR, CDR and FRP decision points, give up to 7 review points.
    - Other terms: LRIP (low-rate initial production), IOT&E, IOC and FOC.
  - **ISO/IEC 15288:** six stages (concept, development, production, utilization, support,
    retirement) and 25 processes. The processes are a menu, deliberately not aligned to the stages.
  - **NSPE** (commercial, technology-driven): conceptual, technical feasibility, development,
    commercial validation and production preparation, full-scale production, product support.
- **The book's model:**

  | Stage | Phase | Key activities | Output |
  |---|---|---|---|
  | Concept development | Needs analysis | system studies, technology assessment, operational analysis | system capabilities and operational effectiveness (DoD: initial capability description) |
  | | Concept exploration | requirements analysis, concept synthesis, feasibility experiments | **system performance requirements** (first "official" set) and **candidate concepts**, more than one |
  | | Concept definition | analysis of alternatives, functional and physical architecture | **system functional specifications (A-Spec)** and the **selected concept or architecture** |
  | Engineering development | Advanced development | risk management, subsystem definition, component specs | **system design specifications (B-Spec)** and a **validated development model**; all risks must be manageable before moving on |
  | | Engineering design | component engineering and test, specialty engineering ("ilities") | **T&E plan** (refined) and an **engineered prototype** (virtual, physical or hybrid) |
  | | Integration and evaluation | system integration, system test, operational evaluation | **system production specifications** (production baseline) and the production system |
  | Post-development | Production | tooling, manufacturing; SEs find workarounds for disruptions | system delivered to users |
  | | Operation and support | logistics, training, in-service upgrades | upgrades, which for software can exceed the original development |

- **Key questions by phase:**
  - Needs analysis: is there a valid need and a practical approach?
  - Concept exploration: what performance is needed, and is there at least one affordable, feasible approach?
  - Concept definition: which concept best balances capability, life and cost?
- The **functional requirements and architecture** come out of concept definition (activity 3.2.3).
- The **prototype** comes out of engineering development, not concept development. The **system
  design** is not a concept-stage product (activities 3.2.1 and 3.2.2).
- **Combined phases elsewhere:** in commercial (NSPE) work, the first two phases are often one
  "feasibility study". In DoD work, the government does concept exploration and contractors do concept definition.
- Only a small fraction of the investment is spent before engineering development begins.
- **Integration and evaluation** is the first time the whole design can be validated as one unit.
  Its test facilities can be large projects in their own right.
- **Software-intensive systems** follow similar life cycles, with more iteration and prototyping.
- **Example:** the stages of a new commercial aircraft.

## How we use it
- in [[sye-6490]]: Chapter 3, §3.1–3.2. This is the book's organizing framework; later chapters follow these phases.

## Related
- [[system-materialization]] · [[systems-engineering-method]] · [[testing-and-unknowns]] · [[systems-engineering-perspectives]] (V and spiral models)
- Phase deep-dives: [[needs-analysis]] · [[system-requirements]] · [[concept-definition]] · [[concept-evaluation]] · [[advanced-development]] · [[engineering-design]] · [[system-integration]] · [[test-and-evaluation]] · [[production-phase]] · [[operation-and-support]]
