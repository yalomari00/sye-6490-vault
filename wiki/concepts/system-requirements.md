---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch6]
aliases: [concept exploration, performance requirements, MOE, MOP, requirements development]
sources: [raw/docs/C6.pdf, raw/docs/C6-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 6 Developing the system requirements.pdf)"]
---
# Developing the system requirements: concept exploration (Ch 6)

## In one sentence
**Concept exploration** turns the operator's view into an engineering view. It produces **system
performance requirements**, a system architecture down to the subsystem level, and **alternative
system concepts**.

## Details
- **Activities:**
  - Operational requirements analysis: check completeness and consistency.
  - Implementation concepts exploration: physical definition, refining functional characteristics.
  - Performance requirements formulation: derive functions and parameters.
  - Performance requirements validation: confirm operational validity.
- **Where requirements come from:**
  - A **new** system for a future environment, from new technology or concepts.
  - **Improvement** of an existing system, from customer demand.
  - **Threat-driven** changes to counter new threats.
  - **Addition** of allied or complementary systems, which needs new interfaces.
- **Features and attributes:**
  - A **feature** is a set of requirements that satisfies an objective, at a higher level of abstraction.
  - **Attributes** describe a requirement's technical makeup: is it measurable, quantifiable, and under what conditions is it met?
- **Process:** **elicitation → analysis → validation → documentation.** Performance requirements
  need measurable thresholds, because they are the basis of the customer-developer contract.
- **Inputs:** users and operators through surveys and interviews, the customer (affordability
  thresholds), SMEs (performance as a function of technology, cost and manufacturability), past
  studies, and system effectiveness analysis.
- **Four requirement levels:**
  - Operational: what must happen in operations.
  - System: how the system performs in its environment.
  - Performance: required outcomes, in engineering terms.
  - Component: the technical detail.
- **Metrics:**
  - **MOE (measure of effectiveness):** how well the **whole system** achieves its objectives under specified conditions.
  - **MOP (measure of performance):** a quantitative measure of a **specific attribute or subsystem**, below the whole-system level.
- **Validation:** integrate the requirements derived from the alternative concepts, and run
  effectiveness analyses against the operational requirements. Requirements are **living documents**.
- **Traditional SE vs Agile:** the waterfall approach is methodical but slower. Agile develops
  requirements iteratively. [[mbse]] can connect requirements to system elements for traceability.

## Deeper notes (full text)
- **Explore several concepts, not one.** That keeps the performance requirements broad enough not
  to rule out good configurations by accident. Big capability leaps or poorly understood
  environments may need **years of applied R&D** in this phase, and sometimes show that operational objectives must be revised.
- **Who does it:**
  - In a **needs-driven** program, the customer or its SE agent, so the result is requirements suppliers can bid on.
  - In a **technology-driven** program, the developer, to make sure every alternative is considered before committing.
  - Supporting work (IRAD, environment characterization) runs before and after the formal phase.
- **Materialization:** subsystems are defined functionally and components are visualized.
- **The four requirement sources, in more detail:**
  1. **New system:** the developer has great freedom; sources are visionaries and leading researchers. Examples: space or deep-sea exploration, underground tube commuting.
  2. **Improvement:** from consumer demand and crowdsourcing, backed by a business case. Next-model consumer goods.
  3. **Threat-driven:** don't design against only the exact current threat. **Forecast the range of threats**, especially when acquisition is slower than the threat changes. Natural disasters count too.
  4. **Addition:** interoperating with allies or partners creates interface requirements, and new procedures or doctrine.
  - Find more sources by extending the **context diagram**: maintainers, logistics, policy makers, allies, program offices.
- **Features:** for example, a vehicle for travel soccer, made of requirements for six children, 10 balls, 20 jerseys, snacks and two coolers. Features organize requirements by user, expose **conflicting** requirements, and show **dependent** ones.
- **SMART:** simple, measurable, attainable, realistic, time-bound.
- **Good vs poor requirements (public transit example):**
  - Good: "transport up to 20 passengers within a 50-mile radius" (measurable). "Exchange health and status data with dispatch every 15 minutes" (quantified, without fixing the message format or communications means).
  - Poor: "operate in **all weather**" (unbounded). "**Diesel** powered" and "use **Volvo** engines" (they prescribe the design; requirements say **what**, not **how**).
  - **Human factors:** know the representative users, observe them with a prototype, and mind language differences.
- **Common defects in operational requirements:**
  - Lack of specificity: too broad, often to help "sell" the project. Fix by adding scenarios.
  - Dependence on one assumed point design. Restate them design-independently.
  - Missing constraints from production, transport, installation and maintenance. Fix with a life-cycle analysis and scenarios.
  - No **traceability** to needs.
  - Poor prioritization.
- **Essential vs desirable:** separate them, and attach cost and risk to each desirable one.
  Customer preferences often masquerade as hard requirements. **Prioritizing is a key SE function.**
- **MBSE** can enforce rules, such as every requirement traced to an authoritative source, or every
  functional requirement paired with a performance requirement. It stores requirements by connection to system elements, so they don't get misfiled.
- **Process (Fig. 6.4.1):**
  - **Elicitation:** the customer gives affordability and desirable performance levels, SMEs give performance as a function of technology, cost and manufacturability, plus past studies and effectiveness analysis.
  - **Synthesis:** remove inconsistencies and redundancy.
  - **The six interrogatives:** who, what, where, why, when, how. Operational requirements answer **why**; performance requirements answer **what** and how well.
  - **Tests for each requirement:** traceable, not redundant, consistent, unambiguous, technically feasible, affordable, verifiable. Any "no" means revise or drop.
  - **Tests for the set:** covers every need, feasible in cost, schedule and technology, verifiable as a whole. Iterate.
  - **Validation:** formal (an independent organization, against scenarios and use cases) or informal (review with customer and users).
  - **Documentation:** a requirements tool such as **DOORS**, because spreadsheets don't scale.
- **Incompatible requirements:** the separate auto rules on safety, fuel economy and emissions were
  collectively infeasible. Emission controls cut fuel economy, and the weight loss needed for
  economy undermined safety. A simple concept review was enough to show it.
- **Aircraft example:** a short-runway airline with rising cost per passenger-mile has three options:
  1. Stretch the body and add power.
  2. A new four-engine propeller aircraft.
  3. A jet that loses some airports but cuts operating cost.
  - It hires a consultant to write performance requirements broad enough (runway length, cruise speed, altitude) to leave both propeller and jet open to bidders.
- **Operational requirements:**
  - Stated as outcomes, never implementations, and measurable.
  - Say so explicitly if existing parts must be reused.
  - **State the rationale for every requirement.**
  - Availability date depends on finances, obsolescence and platform schedules.
  - The early concept often survives into later phases.
- **From operations to engineering:**
  - Express functions as **verb-object** pairs: "power vehicle", "house passengers", "transmit power to roadway", "control locomotion", "control direction".
  - The derivation is **inductive and non-deterministic**: many configurations satisfy the same need. A 600-mile range could come from engine efficiency, a bigger tank or a lighter body, so you rely on heuristics, trial and trade-offs.
  - Performance analysis of a given design runs the other way and is deductive.
- **Necessary and sufficient performance characteristics:** any feasible, affordable system that
  meets the operational requirements will have them, and any system that has them will meet the
  requirements. This guards against excluding unusual approaches, for example by carrying over
  predecessor features or preconceptions.
- **IPTs in requirements (DoD):** bring industry in early, mix disciplines, build consensus, and bring COTS and technology knowledge. They depend on the members' SE experience.
- **Component-level requirements** lead to **specifications** for manufacturers, including reliability allocation.
- **Requirements analysis in concept definition:**
  - Watch for requirements set too stringent because someone wrongly assumed they'd be easy.
  - The other categories that are often missing: **compatibility, RMA, environmental**.
  - Model the whole life: storage, transport, assembly, field deployment, operation, routine and emergency maintenance, modification, disposition.
  - Environmental specs are often **boilerplate**.
  - Unstated but critical: **affordability**, which is effectively a requirement in competitions; **useful life**, with upgradability and **P3I**; and measurable **user interfaces** ("user friendly" isn't measurable, and maintainers have different needs).
  - Site interfaces such as available power and input signals may have to be measured in person.
  - The **predecessor system** and its users are the richest source of requirements.
  - **Time of availability** matters, because the first product to market often takes the lion's share.
- **Customer access:**
  - It may be formally controlled in competitions. Use correspondence or bidders' conferences.
  - The **draft RFP** period is the best time to clarify, so start working months or years ahead.
  - Commercial programs rely on market surveys and watching users first-hand.
- **MOE and MOP in more detail:**
  - The **MOE is always above the MOP** in the hierarchy.
  - Each has three parts: **metric, units and conditions**. Example: maximum range, in nautical miles, at sea level on a standard day.
  - **MOE types:** measurement, likelihood (for example, the probability of reaching 20,000 ft) and binary (threshold met or not). A measured 1,675 nm against a 1,500 nm threshold gives a binary "yes".
  - Users of metrics: concept designers, requirements analysts in models, test engineers.
- **Validation:** **integrate** the characteristics of the alternative concepts, using the highest SE
  judgment and veterans of the predecessor program, who have an educated "gut feel". Then run a
  **more rigorous effectiveness analysis**, closed-loop, until the requirements:
  1. Say what and how well, but not how.
  2. Are verifiable in engineering terms.
  3. Fully reflect the operational requirements, including interfaces.
  - **Needs-driven:** the requirements become the core of the competitive solicitation, usually circulated in draft first.
  - **Technology-driven:** a funding-decision package with the alternatives, feasibility evidence, market studies and costs.
- **TSE vs Agile:** TSE is waterfall, strategic and thorough but slow. Agile is iterative, works on parts and perspectives with stakeholder feedback, and is more bottom-up.

## How we use it
- in [[sye-6490]]: Chapter 6. It expands the concept exploration row of [[system-life-cycle]].

## Related
- [[needs-analysis]] · [[concept-definition]] · [[systems-engineering-method]] (requirements analysis) · [[decision-analysis]]
