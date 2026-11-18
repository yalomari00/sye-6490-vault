---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch2]
aliases: [SoS, SoSE, enterprise systems engineering, family of systems, FoS]
sources: [raw/docs/C2.pdf, raw/docs/C2-ocr.md]
---
# System of systems, enterprise and family of systems

## In one sentence
Above a single system sits the **system of systems (SoS)**, where independent systems are integrated
for new capability. Above that is the **enterprise**, which adds people, processes and social systems.
A **family of systems (FoS)** is a grouping that adds no new capability.

## Details
- **SoS (DoD 2008):** independent, useful systems integrated into a larger system that delivers
  unique capabilities. Integration ranges from designed together from the start to loosely joined
  for one mission by agreement.
  - Example: an **electric grid**. The human body and a commuter plane are not SoS (activity 2.6.1).
  - **Seven characteristics:** operational independence, managerial independence, geographic
    distribution, emergent behavior, evolutionary development, self-organization, adaptation.
- **Enterprise:** people, processes, technology, systems and other resources across organizations
  and locations, working toward a common mission. Most mid-to-large organizations, agencies, cities
  and nations qualify.
  - What it integrates: strategy, business processes, services, governance, technical processes,
    people, **knowledge management**, IT, facilities, supplies, data. Knowledge management is in an
    enterprise but not in an SoS or a single system (activity 2.6.2).
  - **Enterprise systems engineering** builds the component systems of an enterprise. **Enterprise
    engineering** architects and runs the enterprise as a whole. The two work at different levels of abstraction.
  - It is more complex than SoSE because it integrates several SoS and social systems, which makes
    it unpredictable.
- **Pyramid (Fig. 2.6.1):** enterprise, then SoS, then system.
- **FoS:** members share a characteristic, such as a product line or a group of satellites or
  vehicles. They are independent, not interdependent, and lack SoS synergy.

## How we use it
- in [[sye-6490]]: Chapter 2, §2.6. A later chapter covers SoS in depth.

## Related
- [[system-hierarchy]] · [[system-environment]] · [[systems-engineering-perspectives]] (engineering systems)
