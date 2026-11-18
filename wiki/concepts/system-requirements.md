---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch6]
aliases: [concept exploration, performance requirements, MOE, MOP, requirements development]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 6 Developing the system requirements.pdf)"]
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

## How we use it
- in [[sye-6490]]: Chapter 6. It expands the concept exploration row of [[system-life-cycle]].

## Related
- [[needs-analysis]] · [[concept-definition]] · [[systems-engineering-method]] (requirements analysis) · [[decision-analysis]]
