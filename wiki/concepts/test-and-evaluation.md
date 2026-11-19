---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch17]
aliases: [T&E, developmental testing, operational test and evaluation, OT&E, TEMP, VCRM, human factors testing]
sources: [raw/docs/C17.pdf, raw/docs/C17-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 17 Testing and evaulation.pdf)"]
---
# Test and evaluation of the total system (Ch 17)

## In one sentence
System T&E is in two parts. **Developmental testing** checks the design against its specifications.
**Operational test and evaluation (OT&E)** checks it meets the operational requirements and qualifies it for production.

## Details
- **Developmental testing:**
  - Plan test events carefully and combine related objectives.
  - Write detailed but flexible scenarios.
  - Build a **predictive system performance model**. This is a major SE task, and an EDM (engineering development model) is ideal for it.
  - **The team:**
    - Systems engineers define the test requirements and evaluation criteria.
    - Test engineers run the tests and the data analysis.
    - Design engineers build the test equipment and fix design discrepancies.
  - Allow for discrepancies in the schedule and respond with a remedial plan.
- **OT&E focus areas:**
  - New features meant to fix the predecessor's deficiencies.
  - Susceptibility to severe environments.
  - Interoperability with external equipment.
  - The user's control interfaces.
- **Effective operational evaluation needs:**
  - The customer's test personnel know the system.
  - Thorough preparation, including observing developmental tests.
  - Scenarios that use the facilities well.
  - Clear procedures and analysis plans.
  - Trained operators and analysts.
  - **Fully instrumented facilities that replicate the environment.**
  - Consumables, spares and manuals.
  - Safety provisions.
  - Technical support from the developers.
  - Timely, accurate reports.
- **Human factors testing:** displays, controls and wearables, assessed for **workload,
  understandability and error tolerance**. Configurations, workspace layout and multi-user operation can be compared.
- **Planning:**
  - Defense programs need a formal **TEMP**.
  - Review the requirements before writing test plans, because they change during development.
  - Expect intense management scrutiny, and schedule and funding changes from overruns.
  - **Test equipment must be more precise and reliable than the system tested**, and designed for multiple uses and fault diagnosis.
- **Traceability:** the **VCRM** (verification cross-reference matrix) maps each requirement to its
  verification method: **test, analysis, demonstration or inspection**.
- **SoS testing:** larger scale, many stakeholders, different objectives and management, and
  constituent systems evolving at different rates.
  - Ask who is in charge of the test.
  - Ask whether every system and stakeholder is represented.
  - Ask whether the right data is collected and shared with everyone.

## Deeper notes (full text)
- **TEMP timing:** required by the end of concept exploration and elaborated after that, but it usually stays vague until well into engineering design. Why:
  1. The test approach depends on how elements are physically built.
  2. Test planning gets too little early staffing and money.
  3. Simulating the operational environment is complicated and costly.
- **Roles (Venn, Fig. 17.1.2):**
  - **SE owns test requirements and evaluation criteria.**
  - SE and test engineering share test planning; SE and design engineering share test methods and data definition.
  - Test engineering runs tests and data analysis and supplies most of the technical effort.
  - Design engineering designs test equipment and fixes deficiencies.
  - **Management scrutiny is intense**, so the PM and SE leadership need top management's confidence and authority to act.
- **Materialization reverses direction:** it now builds up the whole system rather than down into components (Table 17.1.1).
  - Interfaces and interactions can only be fully validated once everything is assembled, so expect incompatibilities and resolve them first.
  - **Table 17.1.2 levels:**
    - Component test: verified components.
    - Subsystem and system integration in an integration facility: fully integrated subsystems, then system.
    - Developmental T&E in a simulated operational environment: compliance with all requirements.
    - Operational T&E in the real operational environment: demonstrated operational performance.
- **SE method mapping:** requirements analysis becomes **test planning**; functional definition becomes test equipment and facilities; physical definition becomes test facilities and events; design validation becomes system T&E.
- **Agile testing:**
  - **Wheway (2016):** Scrum with a 3-month delivery cycle and 2-week iterations lets cross-functional teams break products down finely.
  - **DoD (2008):** refining requirements during development beat implementing requirements fixed long before. The flow was story, requirements, test cases, refactor, demo.
  - **Wrubel (2014):** automate testing as much as possible; regression-test inside each sprint; continuous integration avoids surprises at milestones.
- **Generic test configuration (Fig. 17.1.3):**
  - **Input generator** (exact functional and physical replicas of inputs).
  - **Element model** (from a validated replica down to a lookup table) predicting the outputs.
  - **Output analyzer** (converts outputs to measurable quantities).
  - **Test manager** console for real-time supervision.
  - **Performance comparator**, real-time where practical.
  - Record everything for later diagnosis.
  - Test equipment is **as complex as the element**, needs higher precision, but works in a benign environment.
- **Trade-off:** sophistication of test tools against analysis effort.
- **Expect many deviations even with qualified components.** Document each one, find its source, resolve it.
  - **Most integration failures aren't component faults.** They come from test equipment and procedures, misread specs, over-tight tolerances, and people.
  - **Why test equipment fails:** it gets less design effort, needs higher precision, the component test setup differs from or is calibrated differently from the integration facility, and element models are imperfect.
  - **Interface specs read differently** by different designers. Review every interface spec before release, and use an **interface coordination team** spanning contractors.
  - **Tolerances:** for example bolt-hole positions, allowing for machine precision and bolt variation. Too tight means rejects; too loose means misfits.
  - **Personnel error:** training, unclear procedures, overly complex methods, fatigue, carelessness.
  - **Design faults:** the design is under CM by now, so explore every way to avoid or minimize change. Program management decides if cost or schedule is affected.
  - **If there's no quick fix, request a waiver** for initial production units, or a permanent waiver if the operational impact doesn't justify the change.
- **Developmental system testing (§17.2):** **verification** that the system meets its specs (performance, compatibility, RMA, safety), run by the developer, as a **rehearsal for operational evaluation**.
  - **Several entities to satisfy:** the customer or acquisition agency, regulators or certifiers (for airliners, the **FAA** and the **CAB**, per the text), and independent operational test agents (for example the Navy's **OPTEVFOR**).
  - **Precondition:** component and integration testing complete and documented. A "stand down" from poorly tested parts is costly. **Don't start without high confidence in the design, test equipment and plans.**
  - TEMP DT&E content: technical parameters to measure, test events and scenarios and design concept, models and simulations used.
  - **Configuration:**
    - Inputs and environment as real as possible, simulated otherwise. Special tests for effects that can't be reproduced, such as rain impact at supersonic speed.
    - Record all outputs, inputs and environment, and enough **internal test points** to trace deviations.
    - Mimic the operational-evaluation conditions.
    - **Overstress for graceful degradation**, and validate recovery procedures.
    - Involve customer and evaluator staff.
  - **Test events and scenarios:** combine related objectives, order tests to build on each other and minimize retest, and define go/no-go and interrupt criteria. SEs plan them, with test engineers.
  - **Performance model:** a full system model is impractical, so analyze at two levels: **end-to-end** against requirements, and subsystem or component level for critical behavior and fault isolation.
    - Choosing what to model is a risk-based SE call. Engineer the model with SE methods and keep its cost affordable.
  - **EDM** (engineering development model): a prototype close to final **form, fit and function**, used to test the whole system before production. Costly, so justify it.
  - **Conduct:**
    - Led by the test organization.
    - SEs approve the plans and **resolve discrepancies**.
    - Design engineers handle equipment and fixes.
    - Specialty engineers cover reliability, maintainability, safety and especially **HMI**.
    - Data analysts plan the data. The customer observes and trains.
    - **Safety:** dedicated safety engineers handle moving parts, pyrotechnics, high voltage, radiation and toxics, with briefings, training and equipment.
  - **Diagnosing discrepancies:** six possible causes:
    1. Test equipment.
    2. Test procedures.
    3. Test execution.
    4. Test analysis.
    5. The system.
    6. An over-stringent requirement.
    - Rule out 1–4 first, but pursue several in parallel, using internal test points. **Rehearse the procedures** beforehand.
  - **Dealing with system faults:** is it minor and quick, serious or not understood (delay), or agreeable to postpone?
    - Changes cascade through documents, procedures, ICDs and production. Consider **software fixes instead of hardware**. Mobilize a **"tiger team"**.
    - Decide whether passed tests must be repeated.
    - Last resort: **limited production** with a later **back-fit** to the compliant design.
- **Operational T&E (§17.3):** **validation** against operational requirements themselves, not their translation into specs. Run by the customer or an **independent test agent** on a preproduction prototype in a near-real environment, plus regulatory certification for public-use systems. A significant fault can suspend testing.
  - **Priorities:** new features, environmental susceptibility, interoperability (non-standard protocols and data links), and user interfaces (training needs, aids, display clarity, decision aids).
  - **Airliner example (Fig. 17.3.1):** test inputs match operational inputs except that most passengers and luggage are simulated. Outputs come from instruments plus special sensors. Adverse weather such as wind shear can't be reproduced, so **stress beyond normal limits** and use wind tunnels, hangars and simulations.
  - **TEMP OT&E content:** critical operational issues, critical technical parameters, scenarios and events, the environment and **how test limitations affect conclusions**, test articles and logistics, training.
  - **Scope:** realism against cost follows **diminishing returns** (Fig. 17.3.2). **"How much testing is enough" is an SE issue.**
  - **Order:** test the external links (communications, logistics) first, and recalibrate all equipment.
  - **Procedures:** user testers know the system less well, so document and review site prep, setup and step-by-step actions for every participant. Have an analysis plan for each event and an SE review of the whole set.
  - **Knowledge transfer** from developer to evaluator should start during developmental testing, led by the developer's SEs. It's usually underfunded, and some evaluators keep too much distance, so a senior PM or chief SE has to push it.
  - **Equipment:** limited subsystem data is needed, but the developer may make auxiliary measurements. Terrain for ground vehicles, auxiliary instrumentation for external communications.
  - **Developer staff** may only observe or support (troubleshooting, logistics, equipment), never influencing the conduct or interpretation.
  - **Brief participants** on objectives and responsibilities, because personnel and equipment errors are the commonest failure causes. Provide consumables, spares, transport, manuals and calibrated, staffed equipment.
  - **Ground truth:** instrument every external condition.
  - **Operators** (air traffic controllers, combat systems): results depend on training and interface design. Errors are hard to trace, from slow reactions, fatigue, awkward controls or confusing symbology.
  - **Safety:** missile ranges have a range safety officer who can send a **self-destruct** command.
  - **Disputes** (changed needs or doctrine, differences of opinion) are resolved by negotiated design changes through contract amendment, or temporary waivers for limited units.
  - **Reports:** quick-look reports right after significant events (to prevent misinterpretation), periodic status reports (monthly), interim reports, and a final evaluation report with suitability recommendations and fixes.
- **Human factors testing (§17.4):** **ergonomics** is the physical design; **human factors** applies human capabilities and limits for performance and safety (Silva-Martinez 2016).
  - **NASA:** human-system activities across mission phases, habitat layout, confined multi-user work. The **Bedford Workload Scale** measures spare mental capacity. Also operator interviews, **eye tracking** and **cognitive walk-throughs**, and fault trees for test scenarios.
  - **Human-error questions:** satisfaction, interrupted procedures, confusing steps, adequate information.
  - **Good HSI:** balanced workload, simple, **error-tolerant**, gives guidance and help, standardized and consistent displays. Used for Mercury, Gemini and Apollo displays and controls.
  - **Idaho National Laboratory** nuclear control rooms: 3-D models check readability and viewing angle, reach, touch zones and visual perception with mannequins from the **5th-percentile female to the 95th-percentile male**. Also consistent formats, color use, duplicated controls and indications, procedure consistency, seated workstations.
  - **Rail:** tasks change, disappear or emerge; check physical, visual and auditory interfaces, movement space, cold-weather clothing and PPE, lighting, emergency egress.
- **Test planning (§17.5):**
  - **TEMP format:** system introduction and MOEs, integrated test program summary, DT&E, OT&E, resource summary.
  - **T&E planning parallels system development (Table 17.5.1):** need becomes test requirements, concept becomes the test concept (how sophisticated), functional design becomes test event descriptions, detailed design becomes procedures and test tools.
  - Plan it before or alongside engineering design. **Test cost and duration are usually underestimated.**
  - **Re-review requirements** for changes in customer needs (software changes are deceptively costly), tempting technology insertions (risky if late), and program plans (funding instability).
  - **Special attention:** oversight (collect enough data to explain mishaps promptly), resources (overruns eat test budgets), facilities built alongside development and shared between DT and OT.
  - **Test equipment standards:** accuracy several times better than the tolerances, with calibration standards; reliability, with self-test monitors or periodic checks; flexibility to reuse component test gear without losing accuracy. **Define procedures before designing equipment.**
  - **Integration prep:** new-technology subsystems are often integrated by their developer (aircraft engines), while mature parts arrive as building blocks. Facilities need inputs, environment, power, sensors and recording, all **built and calibrated before integration**.
  - **Joint vs independent OT&E:** joint programs (developer early, customer later) share information. Formal independent ones still need communication channels.
  - **Wasson's common testing issues:** protect data quality; keep staff skills current; equipment mustn't bias the measurement; archive data; calibrate tools; **no "unplanned fixes" between tests**; configuration control of the test article; realistic time; singular, not compound, requirements; real environments are hard to replicate.
- **Traceability (§17.6):** tools link requirements, functions, components and tests, with automatic updates on change.
  - **VCRM** maps each requirement to **test, analysis, demonstration or inspection**, a first accounting of facilities, equipment and skills.
  - **Bring testers in during requirements development** to argue for testable, quantified requirements.
- **SoS testing (§17.7):** scale, stakeholders, objectives, management, funding and users differ, and constituent systems evolve **asynchronously**. Aims: reduce SoS risk, integrate across its evolution, gather data from many events for decisions (Dahmann 2012).
  - **Who's in charge?** Economic (who pays most), technical (biggest technical role) or organizational factors decide.
  - **Who owns the data?** Commingled data may not separate cleanly, and other systems' presence may affect a single system's results.
  - **Dahmann (2010), for acknowledged SoS:** competing stakeholder interests make validation criteria hard to set; no authority over all systems; asynchronous upgrades with unintended effects, needing configuration and interface management plus extra test points.
  - **Brooks and Sage (2005), four aspects:** early interface testing, prioritized testing of high-risk interfaces or key capabilities, **cross-program testing** of interface specs and interoperability, and independent V&V.

## How we use it
- in [[sye-6490]]: Chapter 17

## Related
- [[testing-and-unknowns]] (the Ch 3 overview) · [[system-integration]] · [[systems-engineering-method]] (test principles) · [[system-of-systems]]
