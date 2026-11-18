---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch12]
aliases: [risk cube, risk likelihood, risk criticality, risk mitigation waterfall, risk management plan]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 12 risk management.pdf)"]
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

## How we use it
- in [[sye-6490]]: Chapter 12

## Related
- [[advanced-development]] (the risk reduction phase) · [[systems-engineering-method]] (risk abatement order) · [[concept-evaluation]] · [[testing-and-unknowns]]
