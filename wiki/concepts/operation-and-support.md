---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch19]
aliases: [operations and support, installation and test, in-service support, upgrades, P3I, logistics]
sources: [raw/docs/C19.pdf, raw/docs/C19-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (chapter 19 operation and support.pdf)"]
---
# Operation and support (Ch 19)

## In one sentence
SE is still needed for the system's whole operating life: **installation and test, in-service
support, and major upgrades**. Logistics is a large share of life-cycle cost.

## Details
- **Installation and test:**
  - Hard, because installers have limited system knowledge, and SEs are often called in only after trouble starts.
  - Interface integration is complicated by many organizational units.
  - Systems that don't run continuously need periodic **operational readiness testing**.
  - **Non-disruptive installation** needs careful planning, using a hybrid simulation or a duplicate system running in parallel.
- **In-service support:**
  - System **software needs strict configuration control**, or its quality deteriorates.
  - **Built-in fault indicators** are valuable but give false alarms, so field engineers need to know the system well.
  - Fixes are hard: operators aren't specialists and troubleshooting tools are limited. The logistics
    support itself is a complex system.
- **Major upgrades (modernization):** **preplanned product improvement (P3I)** defines advanced
  features during development, so later upgrades disrupt operations as little as possible.
- **Operational knowledge for development** comes from watching operational and installation tests,
  and above all from operators and maintainers. This is why SEs should do field visits (see [[systems-engineer-career]]).

## Deeper notes (full text)
- **Phase I/O:** input is operational documentation and the delivered system; output is an
  **obsolete system plus a disposal plan**. Operation is never without incident: installation,
  periodic maintenance, glitches from operator error, stress or random failures, and major upgrades
  (big systems such as air traffic control are too costly to replace whole).
- **Operating history (Fig. 19.1.2):**
  - Installation and test: weeks or months, with heavy SE effort.
  - Regular planned maintenance: days of downtime.
  - Random breakdown spikes: quick fixes, but SE may be needed to find a minimal-downtime solution.
  - **A major upgrade can rival a new development** and run as a multiphase effort.
- **Installation effort depends on** how much integration happened at the factory (aircraft leave
  flight-ready) and on the number and complexity of site interfaces.
  - **Air terminal control:** several radars, a computer complex and a tower, linked to en-route and runway systems.
  - **Ship combat systems:** the first ship's systems pass integration at a land site; later production subsystems are integrated only at the shipyard, by ship-installation experts.
- **Internal interfaces:**
  - Plan installation with every organization and keep system integrity.
  - Multi-contractor subsystems (shipboard navigation and communications: low and high power, analog and digital, switching and routing, new plus off-the-shelf parts) **will** cause problems, and installation sites lack specialists and tools.
  - Agencies bring in **tiger teams**; the original developers, especially their SEs, are best.
  - **Integration sites:** where on-site integration is too hard, integrate and check out elsewhere, partly disassemble and ship. The same site can train operators, prove out fixes and support upgrades.
- **External interfaces:**
  - Prime power, and communications links that need compatible electronics **and message protocols** (usually in software).
  - Interfacing systems from developers outside anyone's control lead to coordination and **blame** problems.
  - Specify external interactions early. Documentation of interfacing systems is often thin or **out of date**.
  - Non-standard links (special connectors, protocols) are notorious for surprises. **The developer should take the initiative** to pin down the problem and propose a fix, or the new system gets blamed.
  - Operational testing covers only common scenarios, and users will run unforeseen configurations later.
- **Non-disruptive installation into SoS that run 24/7** (power grids, industrial wide-area networks, national communications, defense, air traffic control): test the new configuration with the existing systems, staff and policies, and **be able to revert**.
  1. **SoS simulation testbed:** hardware- and user-in-the-loop, validated against real operational data. Use it to find the impact and an installation strategy that keeps operations acceptable. Cheaper; fidelity is scoped to risk tolerance (a continental defense network needs very high tolerance, a business IT network less).
  2. **Scaled-down duplicate SoS:** install and test it disconnected, then install for real, often with the duplicate standing in at **low demand**. Costly, but it is the closest architectural copy and can **augment capacity at peak** (national communications networks do this).
  - Activity 19.2.1: installing first and testing during operations is **not** the right approach.
- **Facilities and people:**
  - Budgets assume success. Installers learn a system only after several units. Developer field test engineers are present, but **SEs are assigned only once trouble starts**, which is costly.
  - Give installation priority, with SE leadership and reviewed technical manuals.
  - **Training facilities:** flight simulators with sensory feedback, catering to new trainees, transitioning legacy aviators and refresher needs.
- **Infant mortality:** new and modified parts give an excessive early failure rate, especially at external interfaces and in operator controls.
  - A **user-led team supported by developer engineers** resolves problems fast. SE decides which fixes go into design and production, when, and what to do about units already shipped.
  - Lingering problems can stop production and installation.
- **In-service support (§19.3):**
  - **Operational readiness tests** for standby systems (an aircraft idle for weeks) exercise vital functions without fully stressing them, and build a life history of status data for troubleshooting.
    - They're often modified after installation; test point placement and data rate, accuracy and recording are SE decisions.
    - Also: operator debriefs and lessons learned, logistics and supply-chain data, and a formal **Post-Implementation Review (PIR)** in government acquisition.
  - **Software faults** persist past shakedown: abstraction, sparse documentation, many module interactions, obscure naming, changes made during fixes, especially embedded real-time code.
    - **Legacy languages (COBOL, FORTRAN, JOVIAL)** mixed with C++ and Java.
    - Patches ripple, and exhaustive testing is impossible. Easy changes made too fast leave documentation incomplete.
    - **The only cure:** strict CM, formal review and validation, and proving changes at a test facility before installing them.
  - **Installation checkout** is rushed. In vehicles, displays, navigation and communications fail most; their panels are distributed and interact, so brief users explicitly.
  - **Field support:** military engineering support units, often with civilian contractors.
    - **Check whether the fault indicator itself is wrong** (false alarm or wrong function) before fixing the system.
  - **Field fixes are hard:** users aren't specialists; checkout and calibration gear is gone; simulations aren't on site; the original people have moved on. So **collect data on site, analyze at the developer's site, and implement with a special team**. The developer's test site is ideal for this.
  - **Scheduled maintenance:** the best time for non-emergency field changes, with full checkout equipment, parts stock, automated inventory and trained staff (airline hangars).
    - Every change is under CM and documented, and needs updated hardware and software docs, repair manuals, spares lists and operating procedures. SE keeps the system view.
  - **Severe casualties** (fire, collision): before a long outage, assemble an SE team to weigh every alternative and plan recovery against operations, cost and schedule.
  - **Logistics is a complex system:** a chain of stations from factory to site moving spares, repair kits, documentation and expertise, plus manuals and training. It's a substantial share of total cost.
    - It's planned on **estimates** about undesigned components, replacement levels and hypothetical theaters, so review and revise it continually with SE input.
    - Spares come from production sources. **COTS parts go obsolete or are discontinued.**
    - Field changes must reach the inventory quickly, with records of every part's status. Timely parts can be crucial to survival in the military and to schedules for airlines.
    - Activity 19.3.1: the false statements were that logistics is designed after deployment, and that the inventory has no lead time.
- **Upgrades (§19.4):**
  - Technology advances unevenly. Semiconductors and electro-optics move fast; mechanical technology moves mostly in materials and CAD/CAM. A missile's guidance dates while its airframe and launcher stay good.
  - So **obsolescence is localized**, and upgrading a few subsystems restores effectiveness at a fraction of replacement cost. Aircraft get avionics upgrades several times. **Discontinued parts** force interface rework.
  - **An upgrade has its own mini life cycle:**
    - Needs analysis.
    - Concept exploration: compare partial upgrade, full replacement and other means.
    - Concept definition: limited to the parts being replaced, with **extra effort on compatibility** with the unchanged architecture.
    - Advanced development and design of the new components only.
    - **Integration is harder than for a new system:** fielded units have drifted apart through years of loosely controlled repairs and software patches, so each needs diagnostic testing and adaptation. Large land and ship systems are upgraded on site (cargo-ship navigation upgrades by field engineers plus shipyard technicians), so allow oversight, extra support and generous schedule time.
    - **T&E:** test just the new capabilities, or redo the full evaluation if central functions changed.
    - **O&S:** large logistics changes, plus training and documentation.
  - **Software upgrades** are more frequent, with no stand-down needed. Required steps:
    1. Check out at the developer's site.
    2. Enter into the CM database.
    3. Analyze how much **regression testing** is needed.
    4. Update the documentation.
    - **"In a complex system no changes are 'small.'"**
  - **Legacy software:** fewer people willing to support it, and no compilers for modern processors. Rewriting costs about as much as the original development; some programs have succeeded with **language translation**.
  - **P3I:**
    - Plan future upgrades during development, so the design accommodates them with minimal reconfiguration and disruption.
    - Airlines plan **stretched** versions with bigger engines and new controls, which can ease recertification. In the military, the mission justification already exists.
    - Usually contracted to the original developer, which retains system knowledge. Competition may pick a new team, which then needs intensive education.
    - Market-driven evolution: telecom generations (Fagbohun 2014) in architecture, speed, frequency bands, bandwidth, access technology and components, each needing the SE method.
- **Operational knowledge for development (§19.5):**
  - Harder to get than production knowledge. Operational sites are rarely open to developers except for support technicians, and environments are system-specific.
  - **Air traffic control display example:** know what data controllers need, its priority, traffic fluctuations and critical conditions, from watching operations and interviewing controllers and pilots.
  - Without this, SEs can't interpret incomplete requirements, and interface flaws surface in operation.
  - **"Operational environment"** covers physical conditions, every interface, readiness procedures, human-machine factors, maintenance and logistics. Indoor information systems differ from harsh military ones; know how environments are specified and measured.
  - **A-10 Thunderbolt II (AFIT case study):** a close air support "tank killer". Its retirement was halted by the end of the Cold War and by Desert Storm, where it performed well. The **Aircraft Structural Integrity Program (ASIP)** monitored **52 wing control points**, leading to wing redesigns that added thousands of service hours. In the Global War on Terror it gained **GPS and precision weapons**.
  - **Sources:** operational tests of similar systems, installation integration tests, readiness tests, maintenance.
    - Witness as many systems as possible, and ask operators **which parts cause the most problems and why**, especially about HMIs.
    - **Readiness checklists:** watch how operators react to fault indications, what remedies they use, their training and their documentation (airline pre-flight and maintenance checks).
    - **Operating modes:** for example air defense readiness levels ("threats possible", "threats likely", "full-scale hostilities"), maintenance, standby, degraded and power-failure backups. Watch what triggers each mode and how the system responds.
    - **Station user operators at the developer's facility** during SE, integration and test.
    - Interview **maintenance staff**, and visit maintenance facilities.

## How we use it
- in [[sye-6490]]: Chapter 19

## Related
- [[production-phase]] · [[system-life-cycle]] (operation and support) · [[system-environment]] (maintenance environment)
