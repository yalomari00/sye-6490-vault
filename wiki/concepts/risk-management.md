---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch12]
aliases: [risk cube, risk likelihood, risk criticality, risk mitigation waterfall, risk management plan]
sources: [raw/docs/C12.pdf, raw/docs/C12-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 12 risk management.pdf)"]
---
# Risk management (Ch 12)

## In one sentence
Every new development carries uncertainty, so **risk reduction is continuous**. Risk must fall as
investment rises, and each risk is judged by **likelihood × criticality**.

## Details
- **Risk management plan:** the foundation of the effort.
- **Risk assessment** rates each risk on two factors:
  - **Likelihood:** the probability of failure.
  - **Criticality:** the impact or consequences, on both the system and the program.
  - A catastrophic impact is intolerable even at low likelihood. A high-likelihood approach is
    usually worth replacing even if its impact is modest.
- **Likelihood is rated qualitatively** (high, medium, low). Precise numbers aren't meaningful; the
  rating only sets relative priority.
  - **High:** new technology, complex components or interfaces, marginal analytical tools and data.
  - **Medium:** a moderate extension from past designs, complex but not highly complex components, analytical tools available.
  - **Low:** qualified components, medium complexity, mature technologies and tools.
- **Criticality** uses the same three levels, each defined by agreement (Table 12.2.2).
- **Risk cube:** a 3×3 or 5×5 grid of likelihood against criticality. Customer risk tolerance varies
  by domain, and research work is naturally riskier than building to well-defined specifications.
- **Risk mitigation waterfall** (Fig. 12.2.2): a chart of planned steps that drive a risk down over time.
- **Mitigations for a critical area:**
  - Management reviews.
  - Special engineering oversight.
  - Special analysis and tests.
  - Rapid prototyping.
  - Re-examining overly rigorous requirements.
  - Fallback developments.
- The SE defines the program of analysis, development and test to remove the weak spots. It uses
  the assessment to decide where to spend limited effort.
- The chapter also covers risk traceability and allocation, and risk analysis techniques (§12.3–12.4).

## Deeper notes (full text)
- **Questions at the outset:** are the operational requirements realistic, and will they stay
  valid? Will resources be there? Will the technology and the production automation perform? Will
  there be work stoppages? **Steer for minimum risk with maximum results.**
- **Every phase removes risk:**
  - Needs analysis cuts the risk of building the wrong system.
  - Concept exploration cuts the risk of unrealistic requirements.
  - Concept definition picks a concept neither too immature nor unaffordable.
- **Fig. 12.2.1: risk falls as effort rises.**
  1. Investment climbs steeply, so risk must drop to keep financial risk acceptable.
  2. The early phases give the biggest drops, so invest in them.
  3. **Concept exploration and advanced development reduce risk the most.**
  4. Residual risk must be very low by production.
- **DoD view (Risk Management Guide for DoD Acquisition, 2006):**
  - Major systems have their own risk organization, staff, database, reporting and independent review, through every phase.
  - The guide's steps are planning, assessment, prioritization, handling and monitoring. The book groups them into **assessment** (planning and prioritization) and **mitigation** (handling and monitoring).
  - The risk management plan is part of the SEMP.
- **Uses of risk assessment:**
  - Drop concepts that lean too heavily on immature technology.
  - In advanced development, find the weakest, most uncertain design features.
  - Decide **how to spread limited time and effort** across risks.
- **Likelihood:**
  - Judge maturity from how far the technology has come in a similar application: lab design, experimental prototype, or qualified production component. **High, medium and low is about as fine as is useful.**
  - Rank-order the risky parts and focus on the most immature and complex few. **Too many candidates means the whole approach is too ambitious.**
  - **Interfaces**, especially human-machine, always deserve early prototyping and testing.
  - **Software risk drivers:** real-time programs with many interrupts, concurrency, new or heavily changed operating systems, high logic content.
  - **High likelihood:** a big extension from past designs, several new components, complex components or interfaces, marginal tools and data.
- **Criticality (Table 12.2.2):**
  - **High:** major performance loss (50–90%) or a serious safety problem; cost or schedule up 30–70%, or production cutbacks.
  - **Medium:** significant loss (10–50%) or short outages; cost or schedule up 10–30%.
  - **Low:** minor loss (under 10%), brief delays, more maintenance; cost or schedule up under 10%, plus vigorous reviews.
  - Near-total mission failure isn't on the scale, because a design risk like that is simply unacceptable.
- **Don't multiply likelihood by criticality** into one number. It gives an **illusion of quantitative
  knowledge** and loses information. Keep the pair, such as "medium-low".
- **Why it's the SE's job:** it needs breadth beyond the specialists, and criticality is judged at the system and program level.
- **Mitigations, in order of increasing seriousness:**
  1. **Intensified technical and management reviews.** Make sure risk items are fully disclosed in design reviews.
  2. **Special oversight of designated components:** frequent reviews, senior designers and SEs, outside consultants, a tracked risk mitigation plan.
  3. **Special analysis and testing**, with added resources and schedule changes, and prototypes if analysis can't settle it.
  4. **Rapid prototyping** and test feedback.
  5. **Relieve excessive requirements.** Use this only in exceptional cases, but don't put it off after sinking resources into a hopeless effort. It's an SE call because it weighs performance, cost and schedule together.
  6. **Fallback parallel development.** Set fallbacks up in advanced development; they're more conservative and less capable. If design starts before the question is settled, expedite the decision.
  - These usually work best in combination. The PM oversees them; the SE plans and directs them.
- **Risk mitigation plan:**
  - Every significant risk has actions, either concurrent or triggered if the risk materializes.
  - **Mitigation must not cost more than the expected impact of the risk.**
  - For fallbacks, state the trigger conditions, or how far to carry the backup if it starts at once.
  - A risk plan worksheet is shown in Fig. 12.2.4.
- **Risk traceability (§12.3):**
  - **To requirements:** monitor risks so requirements can be reconsidered, under configuration control.
  - **To design:** plant, supply chain, quality, labor, subcontractors, manufacturing environment, integration, compatibility.
  - **To testing:** controllable risks (articles, equipment, data, people), uncontrollable ones (weather, interference, background traffic) and programmatic ones (range time, assets). Responses include delaying, modifying objectives or running partial tests.
  - **Allocation strategies:** concentrate risk in a small part that gets extra attention and redundancy, or spread it to stay under a set level. Depends on the program's risk tolerance.
- **Quantifying likelihood (§12.4):**
  - Component failure probability (Pfa) or time to failure.
  - **Interoperability across a chain of N interfaces: success = (1 − Pi)^N.**
  - Human misunderstanding of information, and the user's level of trust.
  - **Frequency in an event chain:** X₁/N.
  - **Availability:** with MTBF 600 h and MTTR 20 h, A = 600/620 = **0.967**, so failure likelihood is about **3.3%**.
  - **Time share:** the pharmacy step takes 30 of the chain's 100 minutes (check-in 10, screening 10, referral to provider 10, referral to treatment 20, X-ray 15, pharmacy 30, check-out 5), giving a **likelihood of 0.33 (as the text rounds it)**.
- **Quantifying impact with a dependency table (Tables 12.4.x):**
  - The process M1 depends on functions F1–F7, each with a % contribution summing to 100%. Each function depends on weighted components C1–C9: patient records computers, screening, provider, treatment, pharmacy, X-ray room, lighting, network, dedicated equipment.
  - Two of four records computers down (C1 at 50%) reduces service from 100% to **97.5%**. Plotted with a ~3% likelihood, that's **low** on the risk cube.
  - **Lighting (C7)** at 0% drops the process to **50%**. A portable-light mitigation restoring C7 to 25% brings it back to **62.5%**. This quantifies what a mitigation is worth.
  - Vet the weights with SMEs, and use use cases, activity diagrams or simulation.
  - **The full Table 12.4.1 weights** (recovered 2026-11-19 from the Spring 2026 print):

    | Function | Weight in M1 | Depends on |
    |---|---|---|
    | F1 Check-in patients | 10% | C1, C7, C8 |
    | F2 Screen patients | 10% | C2, C7 |
    | F3 Refer patient to provider | 20% | C3, C7 |
    | F4 Refer patient to treatment | 30% | C4, C7 |
    | F5 Perform X-ray scan | 10% | C6, C7, C9 |
    | F6 Collect supplies at pharmacy | 10% | C5, C7, C8 |
    | F7 Check-out patients | 10% | C1, C7, C8 |

    | Component | Weight within each function it supports | Supports |
    |---|---|---|
    | C1 Patient records computer | 25% | F1, F7 |
    | C2 Screening station | 50% | F2 |
    | C3 Provider station | 50% | F3 |
    | C4 Treatment station | 50% | F4 |
    | C5 Pharmacy | 25% | F6 |
    | C6 X-ray room | 25% | F5 |
    | C7 Lighting | 50% | F1–F7 |
    | C8 Network connection | 25% | F1, F6, F7 |
    | C9 Dedicated power supply | 25% | F5 |

  - **How the numbers roll up:** function status = Σ (component status × component weight); process status
    M1 = Σ (function status × function weight). The book's "node status" column is status × weight.
    - **C1 at 50%:** F1 and F7 drop to 87.5 (shown as 88), each contributing 8.8 instead of 10, so M1 = **97.5%** (Table 12.4.2).
    - **C7 at 0%:** every function drops to 50, so M1 = **50%** (Table 12.4.3). The book gives lighting a **20% failure probability**, from the designer's spec and MTBF.
    - **C7 at 25% (portable lights with their own generator):** every function is at 62.5, so M1 = **62.5%** (Table 12.4.4).
  - **Likelihood from availability:** MTBF 600 h, MTTR 20 h, so A = 600/620 = 0.967 and P(computer failure) = 1 − A = **0.033 (3.3%)**.

## How we use it
- in [[sye-6490]]: Chapter 12

## Related
- [[advanced-development]] (the risk reduction phase) · [[systems-engineering-method]] (risk abatement order) · [[concept-evaluation]] · [[testing-and-unknowns]]
