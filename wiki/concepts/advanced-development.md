---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch13]
aliases: [advanced development phase, risk reduction phase, B-spec, TEMP, prototyping, development model]
sources: [raw/docs/C13.pdf, raw/docs/C13-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 13 Advanced Development.pdf)"]
---
# Advanced development (Ch 13)

## In one sentence
The first engineering development phase, often called the **risk reduction phase**. It resolves most
uncertainties through analysis, prototyping and test. Its outputs are the **system design (B)
specification** and a **validated development model**.

## Details
- **Activities:**
  - Requirements analysis: relate the functional specifications to the needs. Flag requirements that
    are hard to meet and how they differ from the predecessor's.
  - Functional analysis and design: find the performance issues.
  - **Prototype development:** build and test the critical components.
  - **Test and evaluation:** validate that the critical components are mature.
- **Components that need further development** are those that:
  - Implement a **new function**.
  - Are a **new implementation** of an existing function.
  - Use a **new production method**.
  - **Extend** a proven component's function.
  - Involve complex functions, interfaces and interactions.
- **Conditions that create program risk:**
  - Unusually high performance requirements.
  - New materials and processes.
  - Extreme environments.
  - Complex component interfaces.
  - New software.
- **Why prototype:** to reduce risk, explore technology limits, or show the customer cost and maturity.
- **Validation testing:**
  - Needs a formal test plan, the **TEMP** (Test and Evaluation Master Plan).
  - Test equipment has to be built, tests run, and results analyzed, which leads to design fixes.
  - Test equipment and facilities are a **major investment**, so explore interface designs experimentally early.
- **Models and simulations** are essential for dynamic systems and software.
- **Development facilities** simulate environments and need permanent staff.
- **Risk assessment** (identify sources, likelihood and criticality) is the basic tool of this
  phase; see [[risk-management]].
- **Exercises 13.8.9–13.8.12:** an automated lawn-care system, analyzed with an
  **Accept / Transform / Consume / Produce** table for each medium (signals, data, materials, energy).

## Deeper notes (full text)
- **Purpose:** resolve most uncertainties so that full-scale engineering can start with confidence.
  Move from a functional design to a **physical configuration of proven components plus a design
  specification**. Remove all requirement ambiguities, and often cut back the more optimistic goals.
- **Not always a separate phase:**
  - If every subsystem derives from proven ones (most new car models), go straight to engineering
    design and develop the few critical items (airbags, hybrid power, autonomy) in parallel.
  - When technology is very new it can take years, may need new manufacturing processes, and is often **contracted separately**.
- **Outputs:** B-spec and a validated development model, plus an **updated WBS and SEMP** and an updated architecture.
- **Materialization:** **validate** the concept, its partitioning, and the allocation down to components and subcomponents. Define **how** components will be built.
- **Activities by step:**
  - Requirements analysis: trace the functional specs back to the operational and performance requirements, and identify the components that need development.
  - Functional analysis and design: check allocations against analogous elements, resolve performance issues by analysis and simulation, find unproven implementations, **design critical software**.
  - Prototype development: build critical components and fix test feedback.
  - Test and evaluation: test plans and criteria, special test equipment, tests, feedback of deficiencies or over-stringent requirements.
- **Agile here:** time-boxed **sprints** and daily or weekly **scrums**, which sharpen the focus on interfaces between components.
- **Requirements analysis (§13.2):**
  - **Be skeptical of specs from a short, underfunded, competitive concept definition.** Understand how they were derived rather than accepting them.
  - Revisit the life-cycle support scenario, RMA, environmental susceptibility, human-system interface and safety specs.
  - Recover unstated ones: affordability, growth, qualitative UI requirements.
  - Trace hard-to-meet specs back to the **mission**. Use contacts with **prospective users**, operational-analysis organizations, or a user on the team.
  - **Predecessor:** learn exactly how and why requirements changed. Its veterans' lessons learned are invaluable.
  - **Maturity test:** are there proven components with similar function and performance (within demonstrated bounds), and similar physical construction (materials, stresses, tolerances, safety, life)?
    - If both are yes, development may not be needed, **provided** the interactions with the environment are predictable from known relationships. Human-machine interfaces rarely are.
    - Mature components still need validation by analysis or test.
  - Plan component by component. Uncertainty usually sits in a few critical areas.
- **Risk reduction budget:**
  - Does each allocation match its potential gain, and is it enough to get the data?
  - If resources fall short, **swap the riskiest components for conservative choices rather than leave them unvalidated**.
- **Table 13.2.1, how to develop each kind of new component:**
  - **New function:** rapid prototype; validate functional performance.
  - **New implementation:** development model; validate the engineering design.
  - **New production method:** critical experiments; validate the production method.
  - **Extended function of a proven component:** functional simulation; validate functional performance.
- **Alternative-fuel car example:** limit the changes to the fuel system and its interfaces.
  - High-pressure gas or battery storage, anchored against rear impacts.
  - Crash safety must be found by **experiment**, comparing design variants.
  - Success also depends on refill-station infrastructure.
  - Test the interfacing engine and body with it, and check the other parts for overlooked interactions.
- **Functional analysis and design (§13.3), three kinds of component that need development:**
  1. **Extended performance.** Use the critical characteristics of the 23 functional elements (Table 13.3.1). For example:
     - Transmit signal: power and waveform. Receive signal: sensitivity and dynamic range. Process signal: capacity, accuracy, speed.
     - Control data: user adaptability. Display data: resolution.
     - Form material: capacity, accuracy, speed.
     - Generate thrust: power, efficiency, safety. Control motion: capacity, accuracy, response.
     - Map each element to its generic type and compare it with demonstrated components. If engineering relations can't bridge the gap, **reduce the requirement or develop**.
  2. **High complexity**, especially **interfaces**.
     - Internal complexity is found in design; interface complexity surfaces at integration, when it's costly. **Overly complicated interfaces signal bad partitioning.**
     - **Software that needs prototyping:** real-time (unpredictable, prioritized interrupts), distributed (you lose control of where data and processing live), and GUIs (incomplete, changing requirements; flexibility invites complexity). Use discipline, experiments, reviews, walk-throughs and integration tests.
  3. **Poorly understood environments:**
     - Closed-loop dynamics with coupling and flexure must be built and tested.
     - Radar clutter and anomalous propagation, and space, are hard to characterize.
     - **User interfaces** are physically simple but logically intricate, as in medical information systems with varied users.
     - **Airbags:** firing thresholds and inflation had to be found experimentally.
- **Finish the total functional design** in this phase:
  - Check **functional independence and minimal interface complexity**, so components can be built and assembled without fitting.
  - Plan test points for fault isolation, environmental provisions and growth.
  - Assume most software elements are **designed and implemented now**.
- **Simulation fits:** dynamics (6-DOF), human-machine interfaces (an early, evolving UI simulation with users), varied operational scenarios.
  - **Aircraft example:** turboprop vs jet chosen with a first-order 2-D flight model plus engine thrust curves, giving takeoff distance, climb and cruise. Then an engine test facility, then a prototype engine in a pod on a **"mother" aircraft**.
- **Prototyping (§13.4):** physical issues such as fatigue cracking resist analysis.
  - **The skeptic's three questions:** what could go wrong, how would it first show up, and how would we fix it?
  - Look across the whole life cycle: production, storage, use, maintenance, the "ilities", logistics.
  - **Four risky implementation categories:**
    1. **Unusually stringent performance:** unmanned air-traffic radars running for weeks; aircraft with 30–40-year lives; crewed spaceflight (safety and redundancy); car engines going 50,000–100,000 miles before maintenance.
    2. **New materials and processes:** titanium is hard to machine; sintered metals are weaker; some adhesives lose strength when hot. Automation adds precision but also shutdown risk. New processes are hard to estimate, so fund them adequately or have a fallback.
    3. **Extreme or ill-defined environments:** fragile CRTs, hot jet-engine turbines in cold air, rough military handling. **COTS in military systems** shifts more responsibility onto SE now that strict MIL-specs are relaxed.
    4. **Complex interfaces**, the most neglected part of design. They fall between specialists, so use **interface control groups, documentation and standards, and interface design reviews**.
  - The extent of development ranges from inspection and analysis (size and fit changes) to full build and test (new materials, tight tolerances).
  - **Consider RMA, safety and producibility now**; deferring them is a classic cause of overruns.
  - **Concurrent engineering:** bring specialty engineers (production, maintenance, logistics, safety) into IPTs. It isn't "concurrency", which means overlapping phases. SEs coordinate, interpret and mentor so specialists and designers understand each other.
  - Software also needs **CASE tools**, standards and maturity measures; the **SEI** (Carnegie Mellon) rates maturity.
  - **"Build a little, test a little"**: validate at low levels, where errors are cheap to fix.
  - **Rapid prototyping:** quality standards are suspended for speed, so the prototype is meant to be **thrown away**. The danger is pressure to put it into production ("the customer paid for it"), which leads to failed tests, slips and overruns.
  - **Examples:** close air support (Colombi and Cobb 2009), command-and-control with cognitive engineering in realistic high-tempo "fog of war" settings, bike-share hardware plus payment security (Purwanda 2017), ship navigation simulators with eye tracking (Costa 2018).
  - **Digital twins:** a virtual replica kept current with the real system's performance and health, for forecasting, optimizing and troubleshooting with less risk.
  - **Development facilities:** wind tunnels (often shared), test tracks with accelerated aging, RF ranges and **anechoic chambers** with a real seeker and simulated flight, shake, vacuum and thermal chambers. Development tests collect more data than engineering tests.
- **Development testing (§13.5):** of subsystems and components, by the developer. Not the same as **developmental testing** (the engineered system, by the developer) or **operational testing** (with the customer, realistic conditions).
  - **Steps:** test plan and procedures plus analysis plan, test equipment and facilities, conduct, analysis, design fixes.
  - **Design tests to find deficiencies, not to presume success.**
  - **Planning checklist:** objectives (including customer confidence, high-risk flaws, public demonstrations, interfaces), requirements and **KPPs** to test (not all can be), conditions and limits, design-issue history, interfaces, configurations, inputs and outputs, equipment, cost and manpower, schedule, detailed plans.
  - **Configuration:** full system in its environment is ideal but too costly. A bare component with simple simulations is the minimum. **In practice, a prototype subsystem plus simulation of the rest.**
  - **Analysis plan:** what data, how obtained, how processed. Specify the analysis software for dynamic data streams, and test points and auxiliary sensors. The SE defines the requirements; testers write the details.
  - Plan human-interaction evaluation with specialists, early, so there's time to build support equipment.
  - **MBSE in T&E:** links tests to requirements (Bjorkman 2013), HWIL verification (Grello 2011), automotive fault management (Aguilar 2012).
  - **TEMP:** a **test management plan** (what and when), not a procedure. It starts in concept definition. Contents: MOEs and suitability, critical technical parameters, integrated schedule, DT&E and OT&E approach, events and scenarios, resources (support, simulations, special equipment and facilities).
  - **Test environment:** can rival the system design effort (spacecraft vacuum, vibration, comms, clean rooms). Build a **predictive model** that turns test stimuli into expected outputs to compare against actual ones (Fig. 13.5.1).
    - Test support software: rapid prototyping, start early.
    - **Validate the test equipment itself.** This is usually underestimated.
  - **Unk-unks show up as test failures**, sometimes spectacular and public. That's when SEs are indispensable:
    - A component fault may be compensated by a change elsewhere.
    - The fault may be in the test setup.
    - The requirement may be unjustified.
    - Then persuade management and the customer.
  - Test all life-cycle conditions, and **don't schedule as if 100% of tests will succeed**.
  - **Analysis:** **check the test equipment and procedure first.** The team combines analysts (tools), test engineers (conditions and sensors) and SEs (interpretation). Trace deficiencies to requirements and consider relaxing them before redesigning. Act fast.
  - **User interfaces:** not objectively measurable apart from primitives like luminosity, and users vary.
    - **Don't use the design team as test subjects**; use operators of similar systems.
    - Rapid-prototype them, offer **alternatives to choose between** rather than one option to rate, and involve human factors experts (often psychologists).
    - Four parts are evaluated, including training and help, and the usefulness of the information content.
  - **Correcting deficiencies:** an expedited, prioritized effort under SE leadership.
- **Risk reduction (§13.6):**
  - Prototyping and development testing are the main tools, and only now is the architecture defined enough for them.
  - **PM options:** parallel developments, alternative integration strategies, incremental development.
  - **SE options:** more modeling and simulation, and **interface development and test before the components exist**.
  - **How much development?** Minimize **risk-cost = development cost + residual mitigation cost**. A critical immature component may go to a prototype; a mature one may need only analysis.
  - **The aim is to reduce risk to a manageable level for the next phase** (activity 13.6.1), not to eliminate it.

## How we use it
- in [[sye-6490]]: Chapter 13. It expands the advanced development row of [[system-life-cycle]].

## Related
- [[risk-management]] · [[engineering-design]] (next phase) · [[testing-and-unknowns]] · [[system-building-blocks]]
