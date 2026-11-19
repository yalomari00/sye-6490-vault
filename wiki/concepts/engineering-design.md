---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch15]
aliases: [engineering design phase, PDR, CDR, RMA, MTBF, MTTR, availability, configuration management, baselines, CI]
sources: [raw/docs/C15.pdf, raw/docs/C15-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 15 Engineering Design.pdf)"]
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
  - The baselines are **functional, allocated and product** (details in the deeper notes below).

## Deeper notes (full text)
- **Scope:** design every component to fit into an operating whole that is reliable, maintainable,
  safe and producible within cost and schedule. This is where **detailed internal and external
  interfaces are set** and the design is first fully realized. Plan contingencies for unk-unks that
  escaped advanced development.
- **Inputs:** B-spec, validated development model, COTS parts, design tools, test facilities.
- **Outputs:** detailed T&E plans and **fully engineered, tested components**. The WBS, SEMP and TEMP are updated.
- **Integration and evaluation starts well before design ends**, for test planning and test equipment (Fig. 15.1.2).
- **Materialization verbs change** from "visualize, define, validate" to **"design, make, test"**.
  Components start at uneven maturity and must all be fully materialized by the end. **SE must lead
  aggressively on interface incompatibilities.**
- **Requirements analysis (§15.2):**
  - Re-check the design specs for changes over time.
  - Scrutinize the leftover risky items and proven components now pushed harder.
  - Do a full **system-level environmental interface** analysis.
  - Build **user-console prototypes early**; users don't know how they'll operate the system until they try it.
  - **Maintenance interfaces** (fault isolation, replacement, logistics) often get only cursory attention and later force redesign.
  - Review interface elements (seals, joints, shields, insulators, shock mounts) for every life stage.
- **Installation and assembly:**
  - Shipboard systems must pass through hatches and passageways; aircraft and freight elevators impose limits too.
  - Plan where to "cut" the system and how to reassemble it, **including wrench clearance**.
  - **Hyatt-style walkway collapse example:** a "trivial" on-site change made assembly easier but **doubled the load** on the support rods, and lives were lost. Designers should have attended to the difficult assembly in the first place.
- **This is the last chance to relax an overly stressful requirement.**
- **Functional design (§15.3):** set boundaries that **minimize interactions**, so each component can be:
  1. Specified, built and tested on its own.
  2. Assembled without adjustment.
  3. Replaced by an interchangeable unit.
  4. Upgraded internally without affecting others.
  - That's "modular" or "sectionalized" design. Functional interactions come before physical ones. Use standard building blocks where practical.
  - **1950s Navy surface-to-air missile:** factory-built components needed readjustment at assembly, and adjusting one upset others, so missiles failed acceptance tests. Production stopped until tolerances were widened, adjustments removed and components made more independent. A full modular reconfiguration came years later.
- **Reusing prototype software** is cheaper than rewriting, but only if:
  1. It was built to production standards (apart from formal reviews and documentation).
  2. Requirement changes are limited.
  3. It is functionally complete or compatible with related modules.
  - CASE tools help adapt it.
  - Structured design passes data through **calling parameters with minimal global data**. OO methods applied to hardware and mixed systems are called **OOSE**.
- **User interface elements:** displays, user reaction (interpretation and decision), user command,
  command actuator. This is truly multidisciplinary; human factors is itself fragmented into sensory
  and cognitive specialties, and quantitative data is sparse, so experiment. Keep system-wide functional design diagrams current.
- **Component design (§15.4):** the most intense engineering effort of the whole life cycle.
  - **Preliminary design**, often begun in architecting, ends with a customer **PDR**.
    - **Products:** design and interface specs (**B-specs**), trade studies, top-level software design, development, integration and verification test plans, specialty studies (RMA, producibility, logistics).
    - Adjust component boundaries so physical interfaces are simple too.
    - **PDR** covers major interfaces, risks, long-lead items, system trades, specs, test and logistics plans. For commercial programs, company management plays the customer, and it can last days with follow-ups.
    - **Hold an internal review first.** Completing preliminary design establishes the **allocated baseline**.
  - **Detailed design** ends with the **CDR**.
    - **Products:** complete end-item descriptions, configuration control plan, detailed test plans and procedures, QA plan, integrated logistics support plans. New components get prototyped.
    - **CDR** may be held separately for hardware and software CIs. It reviews drawings, schematics, DFDs and plans, and follows up PDR issues with breadboard or **brassboard** and prototype results.
    - SE resolves open issues fast. **Completing detailed design gives the product baseline.**
- **CAD/CAM:** a 3-D database is used for stresses, weights and fit, then drives computer-aided manufacturing.
  - Every copy is correct within machine tolerances, and parts made to a common interface spec mate exactly.
  - Microwave antennas no longer need months of cut-and-try. Jigs, fixtures and special gauges are largely gone.
- **Electronics:**
  - Digital, standard chips and boards, low voltage and heat, digital interfaces, computer-based test.
  - **Moore's law:** density and speed have doubled every ~18 months since the early 1980s, but a new big-chip line costs hundreds of millions. Small custom chips are affordable.
  - **High-power and high-voltage parts** (transmitters, power supplies) still need custom, careful design.
  - SEs must know what the tools can do and how fast they're improving, to judge component estimates and the system's likely life before obsolescence.
- **Large multi-party examples:**
  - **ISS:** 15 countries, uneven information and practices.
  - **F-35:** up to 600 suppliers in 30 countries.
  - **NextGen:** GPS and INS navigation, so aircraft fly direct routes without ground controller direction; many stakeholders.
  - **Ford Production System** (mid-2000s): from decentralized development to **common parts and vehicle architectures**, cross-team communication, customer value, digital tools capturing corporate knowledge.
- **Reliability:**
  - **R(t) = 1 − F(t)**. With the exponential distribution, R = e^(−t/MTBF).
  - **Series:** multiply. Three airport-screening sensors at 0.9 × 0.8 × 0.75 = **0.54**.
  - **Parallel:** 1 − product of failure probabilities. 0.9 and 0.8 sensors give 1 − 0.1 × 0.2 = **0.98**.
  - **10 components in series with a 1,000 h system MTBF need ~10,000 h each.**
  - **Allocate the reliability budget** across components (high-voltage parts need more of it) based on records. This is an SE task.
  - **Oversee:** external surfaces (corrosion, leaks, radiation), shock mounts, temperature and pressure control, contamination (clean rooms, sealing), high-voltage arcing, inspectable workmanship, large margins for hazards (rockets, pyrotechnics, chemicals, pressure vessels).
- **Software reliability:**
  - Software doesn't wear out, but fails through infinite loops, array overflows that overwrite instructions, and mishandled interrupts.
  - You can't inspect or test all faults out. Use experienced people plus discipline: structured design, a disciplined language with controlled data handling, commenting conventions, reviews and **walk-throughs**, **prototyping all critical interfaces**, formal CM, **independent V&V**, and **endurance testing** to flush out infant mortality.
- **Redundancy:** power grids reroute after lightning; landing gear can be cranked down manually; air traffic control has layered backups.
  - A **99% subsystem doubled gives 99.99%**.
  - **Automatic switch-over** (UPS, telephone rerouting) needs sensors and logic that can themselves fail, or **overreact** and cause catastrophic crashes (multistate blackouts). It demands exhaustive analysis, simulation and test, as crewed spaceflight showed.
  - **Reliability techniques:** modularity (fewer series elements), redundancy, **multiple functional paths ("channels")**, **derating** (run parts well below rating).
  - **Analysis methods:** FMECA, fault tree analysis, critical useful life, stress-strength, reliability growth.
- **Maintainability:**
  - Repair, and scheduled servicing that catches standby failures. Design for fast diagnosis and tie it to logistics.
  - **Software can't be fixed by swapping parts**: fix the code carefully, document it, and propagate the fix to all units.
  - **MTTR** = detect and diagnose + get parts + replace. "Time to restore" adds bringing the system back and confirming it.
  - **BITE** removes detection time (car warning lights; aircraft, power plant and ICU controls) and feeds automatic reconfiguration. But it adds complexity, cost and **false alarms**, so balance it; that's the SE's job.
  - **Design for maintainability:** modular architecture, accessible and safely replaceable units in the supply chain, a **hierarchy of test points** that quickly converges on the failed unit, plus documentation and training.
- **Availability:** **A ≈ 1 − MTTR/MTBF**. MTBF 1,500 h and MTTR 20 h give **0.987**. Maintainability matters as much as reliability.
- **Producibility** (hardware only; copying software costs nothing): COTS, tolerances well within normal machine precision, subassemblies designed for automatic manufacture and test, stampings and castings, easily formed materials, standardized subassemblies, **digital over analog**. Introduce it early, apply it here.
- **Residual risk:** special oversight, analysis, testing, rapid prototyping for UIs, a **backup design**, or relaxing marginal requirements.
- **Design validation (§15.5):**
  - **Plan component tests early:** test equipment takes as long as the components, costs a big share of the budget, and needs designers, testers and SEs across organizational lines.
  - Hold fabrication reviews with the shop before building.
  - Implementation is iterative even with CAD.
  - Early parts are made by hand, but **replicate unconventional production processes realistically**, and involve production staff before sign-off.
  - Electronics can skip breadboards and go straight to packaged versions.
  - **Development vs acceptance testing:** development testing quantifies and diagnoses discrepancies; acceptance testing just accepts or rejects.
  - Changes go through **engineering change notices**.
  - **Focus:** critical, highly stressed, new or beyond-precedent features, and environmental stress. **Accelerated endurance testing** for wearing parts.
  - **Start collecting failure statistics now**, with QA, especially for small production runs. Check test-point access and subcomponent replacement.
  - Development testing is run by the lead design engineer's team, with SE oversight of the setup. **Debug the new test setup before unit testing.**
  - **After the CDR, changes need a configuration control board and an engineering change request:** the deficiency, impact on performance, cost and schedule, alternative remedies including relaxing requirements, and the risks and costs of changing versus not changing.
  - **Qualification ("first-unit") testing** is like production acceptance: more quantitative on interface tolerances, often harsher than operation, run by the test organization.
  - Components come from different groups or contractors, so **all must test to the same standards used in integration**.
  - **Tolerances** balance ease of manufacture against fit and performance. The SE steps in when producibility or reliability is affected.
  - Shared CAD data and standard electronic parts ease interfacing.
  - **Test equipment is effectively a simulator**, as complex as the component, and needs precision **several times** better than the component tolerances. Coordinate engineering and production test equipment.
  - **Under-testing vs over-testing** is a system-level SE judgment.
- **Configuration management (§15.6):**
  - Begins in concept exploration and peaks in engineering design.
  - **CIs:** a subsystem early, a component later. Each is built by one organization. **HWCI** for hardware, **CSCI** for software.
  - **Baselines:**
    - **Functional:** system functional specifications from concept definition.
    - **Allocated:** validated allocation of functions to CIs, as development specs for each CI.
    - **Product:** detailed design specs: product, process and material specs plus drawings.
    - **Table 15.6.1** (recovered 2026-11-19 from the Spring 2026 print):

      | Baseline | Phase defined | Spec type | Characteristics | Element specified |
      |---|---|---|---|---|
      | Functional | Concept definition | A | Functional specifications | System |
      | Allocated | Engineering design | B | Development specifications | Configuration item |
      | Product | Engineering design | C, D, E | Product, process specifications | Configuration item |

    - The functional baseline is the **input to advanced development**. Both the allocated and product baselines specify CIs.
  - **Interface management:** **interface configuration working groups (ICWGs)** with technical knowledge and authority, and **formal sign-off on ICDs** that are specific enough for each developer to design and test independently.
  - **Change control:** flexibility early, to exploit new technology, but every change ripples. **The design is frozen after the CDR.**
    - Changes are classed by system or program impact: cost, schedule, interfaces, safety, performance, reliability.
    - A **change control board** of senior engineers, led by SE, reports at the top program level.
    - It isn't there to prevent change, only to keep changes orderly.

## How we use it
- in [[sye-6490]]: Chapter 15. It expands the engineering design row of [[system-life-cycle]].

## Related
- [[advanced-development]] · [[system-integration]] (next) · [[software-systems-engineering]] (software CM) · [[interfaces-and-interactions]]
