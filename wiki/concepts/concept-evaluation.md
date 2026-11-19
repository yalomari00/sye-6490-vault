---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch8]
aliases: [concept evaluation, concept selection, alternatives analysis, affordability]
sources: [raw/docs/C8.pdf, raw/docs/C8-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 8 concept exploration part 2.pdf)"]
---
# Evaluating and selecting the system concept (Ch 8)

## In one sentence
Analyze the **full alternative space** against performance, cost, schedule and risk, then present
decision makers with a few feasible concepts and a **documented, semiquantitative trade-off** justifying the pick.

## Details
- **Alternatives analysis:** consider every combination of designs that could carry out the
  functional architecture, then narrow it to a feasible set.
- **Operations research techniques:** **linear programming (LP)** maximizes or minimizes an
  objective function, and **decision analysis** visualizes the decision space.
- **Economics and affordability:** cost estimating and analysis, investment decision analysis and
  resource efficiency. The aim is to stay within the portfolio budget and quantify stakeholder expectations.
- **Concepts are evaluated on:**
  1. Operational performance and compatibility.
  2. Program cost and schedule.
  3. The risk of achieving each of those.
- **Program risk** combines the **likelihood** of failing to meet objectives and the **impact** on
  the program (see [[risk-management]]). Typical sources: unproven technology, difficult performance
  requirements, inadequate funding or staffing, an unduly short schedule.
- **Concept-selection trade-offs** should be **semiquantitative** (relative criterion weights) and **fully documented**.
- **Justifying the selected concept:**
  - Show the need is valid.
  - Give the reasons it beats the alternatives.
  - Describe the risks and how they'll be contained.
  - Show detailed plans (WBS, SEMP).
  - Show prior experience and successes.
  - Present life-cycle cost.
  - Cover other issues, such as environmental impact.
- **Agile** helps by presenting competing concepts in the same format, sharing views across teams, and evaluating leading candidates quantitatively.

## Deeper notes (full text)
- **Constraint space:** consider every combination of designs, then apply the constraints, starting with the most limiting.
  - **Performance:** interoperability, timing, formats, language.
  - **Cost:** budget caps, which may cut effectiveness.
  - **Schedule:** may force a choice that is suboptimal overall.
  - The **cost analyst** helps the SE understand the cost elements.
- **Spectrum of alternatives:**
  - **Predecessor modifications:** easier to assess, faster, cheaper, less risky, with limited growth.
  - **Innovative advanced technology** (for example, automation by microprocessor): riskier and costlier, with big gains and growth potential.
  - **Hybrids** in between.
- **Generating concepts:** brainstorming and its structured variants. **Avoid early "point designs".**
  It's fine to include concepts that miss some requirements, because a requirement may be arbitrary.
  Negotiate which requirements are truly needed.
- **Aircraft example:**
  - Propeller vs jet, each with many physical variants, plus automation, possible autonomy and new deicing safety rules.
  - The jet violates part of the short-route requirement but may be worth it.
  - Count the **whole life cycle**: jets need new training and logistics.
  - The airline must be a **"smart buyer"**, with knowledgeable staff and consultants.
- **A "preferred system"** may be named early when strong advanced development, often customer-sponsored, or a recent breakthrough justifies it. Subsystem work can then build on it, but it may still lose.
- **Technology base:** the sum of existing technology.
  - **Needs-driven R&D** studies the operational environment; **technology-driven R&D** quantifies the new technology.
  - Electronics, computing and communications have grown fastest.
  - Contractors fund it partly through **IRAD**.
- **Two analyses:**
  - **Performance analysis** derives each concept's parameters, keeping only those **relevant to effectiveness**. Drop features that exist only for test or calibration, or that were carried over from another application, such as a radar antenna's maximum elevation rate.
  - **Effectiveness analysis** checks against the operational requirements, using the same kind of model as before but in more detail.
  - **Don't forget constraints:** form and fit, weight and power, schedule (launch dates), mandated software tools, operating frequencies, training. Filter out conflicting concepts early.
- **Operations research (§8.3):**
  - **Optimization:** maximize or minimize an attribute, such as profit across a product mix.
  - **Linear programming (LP):** assumes linear relationships, as in the classic transportation problem. **Integer programming** handles whole units (vehicles, X-ray machines).
  - **Example (Fig. 8.3.1):** choose the minimum-cost set of 6 candidate systems covering 10 functions, with an optional cap on duplication. The answer is B, C, E and F. Useful for early "what if" work.
  - **Decision trees:** rectangles are decisions and circles are chance events. Solve right to left using **expected value**.
  - **Worked example:** E1 = 100(0.1) + 30(0.9) = 37 and E2 = 70(0.3) + 30(0.7) = 42. At B, choose B1 (42) over B2 (40). At A, choose A2 (42) over A1 (37).
  - The objective changes the answer: to **maximize the maximum value**, pick A1, the only path to 100.
  - Replace values with **utilities** to build in risk aversion.
  - Tools exist for multi-attribute decisions and **set-based design**. Reference: Parnell (2016).
- **Affordability (§8.4):**
  - **Life-cycle cost estimate (LCCE):** cradle to grave.
    - R&D: equipment, staff, facilities, test.
    - Production: materials, plant, labor and training, spares, P3I.
    - **Operations and support: usually the largest share.**
    - Disposal: demilitarization, detoxification, waste storage, environmental restoration.
  - **Cost-benefit analysis steps:** define the objective, understand the problem and its bounds, set assumptions and ground rules, identify at least the **as-is baseline and one to-be alternative**, then estimate costs and benefits.
    - **Monetary benefits:** cost savings, cost avoidance, improved productivity.
    - **Non-monetary benefits:** objectives, criteria and measures (the lawn-mower example). Evaluate them separately from cost.
  - Compare on a **cost vs performance scatterplot** with error bars and the baseline shown; the top-right quadrant wins. Run sensitivity analysis on cost criteria, then give a justified recommendation.
  - **Resource efficiency:** workflow and resource-use modeling. A cost context diagram helps (the healthcare cost example).
- **Decision points (§8.5):**
  - **Table 8.5.1:** each question maps to a decision. Does it meet requirements (accept or modify)? Users? Interoperability? Integration, testing, developmental and operational test? Safety? Funding? Schedule? Cost? Manufacturing?
  - **DoD milestones:** **MS A** invests in technology maturation and preliminary design. **MS B** invests in product development, integration and manufacturing. **MS C** produces production-representative units for operational test.
  - **NASA:** Key Decision Points (KDPs) gate each life-cycle phase.
  - **DHS:** Acquisition Decision Events (ADEs): justify the need, select alternatives, obtain, then produce, deploy and support.
  - **INCOSE stages:** exploratory, concept, development, production, utilization and support, retirement.
  - **Commercial gates:** market, customers, competitors, the economy, production cost.
- **Resources:** people, organizations, technology, security, budget, development, integration, test.
  - Bad early requirements disrupt later resource plans.
  - **Long-lead resources** such as materials and test ranges need early planning, with contingency plans to keep people busy during holds.
  - Risk-reduction events and prototypes inform the decisions.
- **Why concept selection matters most:** these decisions shape performance, cost and utility more
  than any later phase, and in competitions they decide the winner.
- **Allocating functions to components:**
  - Aim for one-to-one, but other factors push toward many-to-one or one-to-many.
  - **Each allocation, with its interfaces, is one alternative.**
  - Using the predecessor as baseline: start with minimum modification of the deficient parts, then progressively more. Technology-driven programs often add improvements sequentially.
  - When technology impact is major, include a radical departure, because the old framework can cap the benefit.
  - Truly new needs mean versions that differ in how much unproven technology they rely on.
- **Modeling alternatives:** at least an FFBD plus a pictorial or physical description of each.
  - Judge on performance and compatibility, cost, schedule and risk, **and on the balance between them**.
  - **Design margin** is how far a parameter can drift before the system misbehaves. Competitions squeeze margins, which raises risk and cost through tighter tolerances. **Make margin an explicit criterion.**
  - Requirements that stress the state of the art, or are merely desirable, are elastic.
  - Cost comes from the life-cycle cost model; weight near-term vs long-term costs by the acquisition strategy.
  - **Optimism bias:** competing contractors underestimate cost, schedule and risk, which tilts trades toward advanced concepts.
  - **Conditions that make failure likely:** unproven technology, a major performance increase, a major cost decrease at the same performance, a harsher environment, an unduly short schedule.
- **Running complex trades:**
  - **Staged selection:** do full evaluation only on likely winners.
  - **Keep each concept's full MOE profile visible** instead of collapsing it into one figure of merit, which hides real differences.
  - **Staged checklist:**
    1. Start with enough alternatives.
    2. Winnow out outliers, but keep unique technology opportunities.
    3. Choose the critical, most discriminating requirements, including growth and margins.
    4. Assess each concept's compliance, adjust concepts, and rebalance.
    5. Weight the criteria, including cost, risk and schedule.
    6. Rank by each criterion.
    7. Drop clear losers.
    8. For the top two or three, build a life-cycle model, WBS and risk abatement plan.
  - Check the final pick for major weaknesses and its **sensitivity to the weights**.
- **Concept validation (§8.7):**
  - Mostly **analysis and simulation**, because the design is still functional.
  - Effectiveness models from earlier phases are extended if available (when developer and customer are the same); otherwise building one is part of this phase. That's one reason competitors start preparing months or years early.
  - Specialist codes cover aerodynamics, antennas, hydrodynamics, heat transfer and similar.
  - **Critical experiments** test unproven features to their extremes, aiming to understand them, not just pass or fail.
  - **Causes of an unsatisfactory result:** a deficient system model, a deficient test model, or an over-stringent requirement. Show which change would fix it, and iterate.
  - If two concepts tie, evaluate both against the full requirements.
  - Requirements are flexible up to a point. Raise cost or risk drivers with the customer through program management.
- **TSE vs Agile:** TSE collects everything methodically, which works well if requirements are stable but wastes effort if new alternatives appear late. Agile repeats the analysis on smaller segments, lays concepts out in a uniform format and shares feedback across groups, which suits high change.

## How we use it
- in [[sye-6490]]: Chapter 8 ("concept exploration part 2")

## Related
- [[concept-definition]] · [[decision-analysis]] · [[risk-management]] · [[managing-system-development]]
