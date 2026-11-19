---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch4]
aliases: [WBS, SEMP, SEP, CPM, IPT, project management]
sources: [raw/docs/C4.pdf, raw/docs/C4-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 4 Managing system development.pdf)"]
---
# Managing system development (Ch 4)

## In one sentence
SE and project planning and control both sit inside **project management**. SE owns technical
guidance; planning and control owns program, financial and contract guidance. Resource allocation
and task definition are shared. The SE's main management tools are the **WBS** and the **SEMP**.

## Details
- **Work breakdown structure (WBS):** a hierarchy that divides the total effort into smaller and
  smaller work elements. It is the basis for scheduling, costing, monitoring and cost control.
  Typical top-level elements:
  1. **System product:** develop, produce and integrate the system itself.
  2. **System support (integrated logistic support):** equipment, facilities, services.
  3. **System testing:** starts once component designs are validated.
  4. **Project management:** planning and control.
  5. **Systems engineering:** the SE staff's guiding work.
- **Critical path method (CPM):** builds a network of WBS activities and finds the longest path, which sets the schedule.
- **SEP vs SEMP:**
  - The **SEP** (Systems Engineering Plan) is typical in US government programs. It covers
    requirements, technical approach and metrics.
  - The **SEMP** (Systems Engineering Management Plan) plans how every SE task is carried out and
    defines everyone's roles. It is a **living document** that starts as an outline, and a control
    instrument for comparing planned tasks with completed ones.
  - **SEMP contents:**
    1. Development program planning and control: scheduling, readiness reviews, technical performance measurement.
    2. The SE process: analysis and trade-off strategy, T&E strategy.
    3. Engineering specialty integration: RMA (reliability, maintainability, availability), human factors, and others.
- **Organization:**
  - SE spans disciplines and organizations but adapts to the company's structure.
  - It communicates "what, when and why" to stakeholders and runs technical reviews.
  - Large programs have a system analysis staff and formal **system design teams** (integrated
    product teams). These include support, test and specialty (concurrent engineering) members, and
    sometimes users.
  - The SE keeps those teams focused on the success of the whole.

## Deeper notes (full text)
- **Three leadership roles:**
  - **Program manager (PM):** owns the whole initiative across several projects: strategy, budgets, reporting to the client and senior management, governance.
  - **Project manager:** runs one project day to day: planning, budgeting, staffing, milestones, settling conflicts. They are the bridge between the PM, upper management and the teams.
  - **Systems engineer:** keeps the whole-product view, develops and integrates the components, evaluates performance against the contract specifications, and ensures delivery.
- **The proposal stage already needs SE.** A customer issues an **RFP** (request for proposal), and
  the proposal team writes a **statement of work (SOW)**. The SE checks that the SOW:
  - Covers every product and service needed.
  - Rests on a credible **CONOPS**.
  - Uses legacy components that are actually available.
  - Considers **COTS** (commercial off-the-shelf) items.
  - Reflects the **technology readiness levels (TRLs)** of the key subsystems.
- **More on the WBS:**
  - It starts in concept definition, as a reference for trade studies, and is fleshed out later as the basis for life-cycle costing. It is often a contractual requirement.
  - It covers hardware, software, services and data, with **every significant piece of work given one place** in the tree.
  - The level-2 categories differ in content and scope but together cover all the work.
  - **System product:** level 3 is subsystems plus assembly and shared auxiliary equipment. Level 4 is components. Level 5 is **work packages**, named with action words such as design, purchase, integrate, test.
  - **System support:** supply support, test equipment, transport and handling, personnel and training, among its six level-3 headings.
  - **System testing:** integration testing, system testing, acceptance testing (factory and installation), and OT&E. These are summarized in the **TEMP**.
  - **SE tasks** listed in the SEMP: requirements analysis, trade-offs (analysis of alternatives), technical reviews, test requirements, design requirements, CM, and bringing specialty engineering in early (concurrent engineering).
- **Cost control:**
  - Lowest-level work packages correspond to cost items, and the target cost is spread down the tree.
  - Compare actual costs with estimates and focus on the packages that deviate.
  - Schedule slips raise cost.
  - **Earned value** tracks the value of work completed.
  - The PM runs an **affordability assessment** every year: acquisition, development, test, sustainment and management costs against the budget, inflation and risk.
  - **Life-cycle cost analysis** belongs early: the cheapest element now may not be cheapest over the system's life, once sustainment and replacement are counted.
  - Cost history down to the component level feeds future estimates. Estimate new items from comparable items at the lowest level where data exists.
  - The WBS depth can vary. A fixed-price subcontract can end at its subsystem. Control sits where specs, interfaces and work assignments exist.
- **CPM:** events are milestones and activities are tasks taken from the WBS. The longest path is the **critical path**; the difference for each other path is its **slack**. The SE uses it to see dependencies, prioritize technical work and communicate the program graphically.
- **SEP vs SEMP:**
  - **SEP:** written by the government (customer) and required for **Milestone Decision Authority (MDA)** approval at each milestone. It covers the technical approach, processes, resources, metrics, incentives, and the timing and success criteria of technical reviews. It is updated as risks and technologies change.
  - **SEMP:** written by the **senior SE of the prime contractor** for every new program, usually as part of concept definition. Its main purpose is that **every participant knows their responsibilities to everyone else**: the organizational equivalent of interface definition.
  - **How they differ:** government vs contractor perspective, problem space vs solution space, program requirements vs technical system requirements. A SEMP may not flow down to every subcontractor.
  - **Typical SEMP outline:** scope, documents, planning and control (responsibilities, WBS, milestones, schedules, readiness reviews, technical and schedule performance metrics, interface plans), the SE process (mission overview, trade studies, technical interface analysis, modeling and simulation, logistic support analysis, SE tools), and specialty integration (RMA, human factors, and others).
- **Organization:**
  - The **prime (system) contractor** leads a **contractor team** of subcontractors.
  - Most primes use a **matrix organization**: discipline groups supply staff to project teams, sometimes called **IPTs**. The variations are whether staff move to the project area, and who directs their work.
  - There is a single project SE focus, such as an "associate or deputy PM for SE" or "SE manager". The SE exercises authority by **setting requirements and specifications, assigning tasks, running evaluations (reviews, analysis, test) and controlling the configuration**.
- **Communication is the project SE's most important task.** The SE works alongside, not through, the lines of authority, so it takes real leadership.
  1. Everyone knows **what** (tasks, WBS), **when** (schedules, critical path) and **why** (requirements and specs). The "why" is essential.
  2. Participants understand how their parts interact, through personal communication, **interface working groups** and **interface control documents (ICDs)**. Record every agreement, however small.
  3. Subcontractors at remote sites are brought in through program management reviews and frequent technical coordination meetings. Formal contracts alone never suffice.
  4. The design leaders have regular, frequent contact with each other.
- **Systems analysis staff:**
  - Part of the SE organization, at least early on, and need not be colocated.
  - They model the operational and physical environment.
  - They supply the performance numbers in concept exploration, build the trade-study simulations in concept definition, and do component trades and test analysis later.
  - They need a system perspective, not only modeling skills.
- **System design team:** lead SE, lead subsystem engineers, senior SEs, specialty and concurrent
  engineers, test and support engineers, and a customer representative who advocates for the requirements.
  - It builds esprit de corps, broader understanding, ownership and faster response to problems.
  - **What matters most:** the leader's quality (if the project SE can't lead, the project engineer or a deputy SE should), representation of the key responsibilities, and participation of the key technical contributors.
  - A customer on the team can stifle open discussion, so frequent formal meetings with the customer may work better.

## How we use it
- in [[sye-6490]]: Chapter 4

## Related
- [[risk-management]] · [[what-is-systems-engineering]] (SE as part of PM) · [[system-life-cycle]]
