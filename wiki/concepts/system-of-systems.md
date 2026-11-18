---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch2, ch20]
aliases: [SoS, SoSE, enterprise systems engineering, family of systems, FoS, directed acknowledged collaborative virtual SoS]
sources: [raw/docs/C2.pdf, raw/docs/C2-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 20 system of systems engineering.pdf)"]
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

## Ch 20 — System of systems engineering (SoSE)
- **SoSE** combines several systems to reach an objective no single system can.
- **How SoS differs from traditional SE (TSE):**

  | Aspect | Single system (TSE) | SoS |
  |---|---|---|
  | Scope | well defined | variable; constituents are added, modified, removed |
  | Requirements | formal, through the life-cycle process | less formal; each constituent manages its own |
  | Architecture | controlled by the developer | mostly the **interfaces** between systems |
  | Testing | one sponsor, dedicated ranges | unclear who is in charge, who owns the resources and the data |
  | Acquisition | an established process | often no formal program, except a directed SoS |

- **Four SoS types (Dahmann and Baldwin 2008):**
  - **Directed:** built and centrally managed for a purpose, with constituents subordinate to it. Example: a metro transportation system.
  - **Acknowledged:** shared objectives, a designated manager and dedicated resources, but constituents keep their own ownership and funding. Example: air traffic control.
  - **Collaborative:** constituents join voluntarily and there is no directing authority, only standards. Example: the electric grid.
  - **Virtual:** no central authority and no agreed purpose, held together by standard protocols, with large-scale emergent behavior. Example: the Internet (with the IETF publishing its standards).
- **Maier (1998), five attributes:** operational independence, managerial independence, geographic
  distribution, emergent behavior, evolutionary development.
  - The Ch 2 list adds self-organization and adaptation, for seven.
  - **Complex adaptive systems (CAS)** principles also apply: SoS behavior may be unpredictable until the SoS is operating.
- **SoSE challenges:** who is in charge, interfaces and upgrades, interoperability.
- **SoS testing:** see [[test-and-evaluation]].
- **Enterprise SE (Ch 21):** see [[enterprise-systems-engineering]].

## How we use it
- in [[sye-6490]]: Chapter 2, §2.6, and Chapter 20 in depth.

## Related
- [[system-hierarchy]] · [[system-environment]] · [[systems-engineering-perspectives]] (engineering systems)
