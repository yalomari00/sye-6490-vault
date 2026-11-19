---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch18]
aliases: [production phase, concurrent engineering, transition to production, production system]
sources: [raw/docs/C18.pdf, raw/docs/C18-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (chapter 18 Production.pdf)"]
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

## Deeper notes (full text)
- **Place in the life cycle:** the first part of post-development.
  - **Inputs:** specifications and the production system design.
  - **Outputs:** operational documentation and the delivered system.
  - **Overlaps the phases on both sides:** long-lead materials, tooling and test equipment are ordered before integration ends, and the first units go into operation while production continues.
  - Production tests include the **embedded software**.
  - **Materialization isn't finished** until components made at dispersed sites are assembled and accepted centrally, which strains vendor coordination, interface control, integration testing and calibration standards.
- **Concurrent engineering by phase:**
  - **Needs analysis:** feasibility must include producibility and affordability.
    - *Nepal et al. (2011), bone screw case:* electropolishing and cleaning after machining caused backups. They were mostly cosmetic, so removing them saved a lot of waiting time.
  - **Concept exploration:** requirements must reflect the state and **trend** of manufacturing technology. For example, material choice depends on how hard it is to work.
  - **Concept definition:** the most critical SE contribution. Credible manufacturing and life-cycle cost estimates need a clear hardware and software concept. Weight the maturity of manufacturing methods heavily in risk; the SE translates between production experts and designers.
  - **Advanced development:** validate new processes and materials, chosen with full knowledge of risks, gains and how much experimenting is needed. Set processes, critical materials and tooling through trade studies, minding how manufacturing affects interface compatibility.
  - **Engineering design:** interface tolerances must match process capability and allocated cost. Build factory test equipment now. **Production prototypes** demonstrate the product as it will be made; how closely they mimic real tooling is an SE judgment.
    - **Subcontractor selection** must weigh manufacturing as well as engineering capability. SEs help judge sources, set acceptance requirements, lead interface definition and tolerances, and define test equipment and **calibration standards** for development and production acceptance.
    - They also contribute to and evaluate production cost estimates, with risk margins.
  - Prototype integration reveals interface incompatibilities, and the fixes plus "minor" production tweaks can create new ones. **SEs monitor initial production assembly and test**, and sometimes write the acceptance test procedures.
  - **Whyte (2018), infrastructure:** no physical proof of concept, so rely on MBSE virtual prototypes and a **DSM** to catch interdependencies across contractually defined subcontractor scopes.
- **Deployment planning:**
  - Transport, storage and installation stresses are often quantified late, so **plan deployment early**.
  - Put limits in the design requirements or the handling rules, use protective shipping containers, and analyze open issues.
  - The **predecessor system** is the best source of transit conditions.
- **Transition (§18.3):**
  - **Different management team**, tools and skills. The production contract may be competed, so few key people carry over. Production has a **separate contract and funding** with its own audit trail.
  - Focus on efficiency, economy and quality, with automation and **extremely tight configuration control**.
  - **Most participants are technicians.** Engineers handle process, tool and test equipment design, calibration, QC, supervision and troubleshooting, but an experienced SE team must guide the transition.
  - **Technology:** production problems often show up only in production prototypes. Faster, cheaper processors tempt late insertion, at the cost of repackaging, retesting and software changes.
    - *Nokia (Borhanuddin and Iqbal 2016):* from a 9.8 kg "portable" phone in the 1980s to 1990s handhelds that won developing markets with ergonomics. It failed to adapt to the iPhone and Android, lost share, and merged its phone business with Microsoft.
  - **Competition:** too little budget for production preparation, no reserves, too few prototype tests or tests after tooling decisions, schedules held firm for appearances, key engineers reassigned, facilities delayed.
  - **Responsibility moves to physically and managerially separate manufacturing.** SEs who know production are often the **only** effective bridge. Subcontracted components make tempo synchronization harder. **Successful prototypes don't guarantee successful production.**
  - **NSPE "commercial validation and production preparation" phase:**
    - Preproduction prototype; select manufacturing procedures and equipment.
    - Demonstrate the final design, installation and start-up, tools, vendors and field logistics.
    - A deployment and distribution plan, plus logistic support, configuration control and document control plans.
  - **Engineering change proposals (ECPs)** come from new technology (materials, COTS), cost pressure and vendors adapting to their tooling. SEs analyze each one, plan tests and recommend, under time pressure and inter-contractual politics.
  - **The transition is the most critical period for CM.** Documentation must not lag; SE is the keeper of design integrity.
    - CM intensifies during production. Each newly revealed incompatibility needs a decision, made by management with SE input: fix in parallel, or stop the line and where.
- **Production operations (§18.4):**
  - **Production plan:** responsibility and delivery schedule for each subassembly, factory test equipment, inspection of components and parts, production monitoring and control, packaging and shipping, schedule and cost reports, **production readiness reviews**.
    - Start it during engineering design; it's a living document. Record lessons learned. SEs contribute and learn from it.
  - **The production organization is itself a complex system (Fig. 18.4.1):** the prime contractor's engineering and production, suppliers of newly developed components under the prime's technical direction, and suppliers of standard components. The interfaces for performance, quality and schedule must be controlled.
    - A management team leads it; SEs contribute knowledge of requirements, architecture, risks and interfaces.
  - **Architecting the production system involves:**
    1. When to bring in new automation and materials.
    2. Fit with workforce organization and training (technology changes have sometimes **lowered** productivity).
    3. Communications between dispersed sites.
    4. **Coordinated factory and acceptance test equipment**, so component makers and the integrator apply identical criteria.
    5. Manufacturing information management, a large database system in its own right.
    6. Flexibility for rate changes (low-rate initial production, funding stretch-outs) and design changes.
    - *Ford GPDS* (Liker and Morgan 2011): the workforce organized into "work streams" of processes, people and technology enablers.
  - **Components:**
    - Most special tooling sits at the component makers. Automation cuts cost but brings development cost, training and start-up delays, so coordinate it.
    - **Production tolerances** shift with tooling and cost-cutting tweaks, so SE oversight protects interface fit.
    - Separation between a supplier's engineering and manufacturing causes tooling and test-equipment errors that may surface only at final test or assembly. Revalidate **common calibration standards** periodically.
    - **Commercial part and subcomponent standards** give economies and interchangeability.
    - *Boeing 787:* subcontractors built to **performance specs** and designed their own tooling and drawings (Kotha and Srikanth 2013).
  - **System acceptance test:** automated, end-to-end, **go/no-go**, unequivocal and quick enough not to add much cost. Choosing what to test needs SE judgment. The customer witnesses and signs off.
  - **Technology impact:** microelectronics, low-cost optics, piezoelectrics, MEMS, robotics. Machine changeover now takes minutes or hours instead of days or weeks. Computer-based CM across organizations eases remote interface management, but needs planning, staff and money.
- **Building a production knowledge base (§18.5):**
  - **Focus on:** components using advanced technology or new processes, risk areas affected by production, and contacts with in-house and contractor experts.
  - **By component type:**
    - **Electronics:** know what chips, boards, memories, microprocessors and gate arrays do and how they should **and should not** be used, and track the state of the art and Moore's-law rates.
    - **Electro-optical:** lasers, fiber optics, driven by commercial markets.
    - **Electromechanical:** learn case by case.
    - **Mechanical:** mostly mature, but composites, plastics, robotics and micro-devices are moving fast, with CAE and CAM.
    - **Thermomechanical:** energy and thermal, where **safety and control** dominate.
    - **Software and firmware:** know software quality and design limits, and how software differs from firmware.
  - **Production processes** aren't the SE's responsibility, but SEs must understand them for start-up problems.
  - **Factory floor:** tours plus questioning staff; best of all, a **short assignment in manufacturing**.
  - **Organization:** know how production management differs. Engineering-to-production communication is often formal and inadequate, which has caused critical delays and near-failures, so SEs should lead special bridging means.
  - **Standards:** the US government is shifting to industry standards and COTS. Process standards signal likely quality, and therefore how much oversight and testing is needed.

## How we use it
- in [[sye-6490]]: Chapter 18

## Related
- [[system-life-cycle]] (post-development) · [[engineering-design]] (producibility, CM) · [[operation-and-support]]
