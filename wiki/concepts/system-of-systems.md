---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch2, ch20]
aliases: [SoS, SoSE, enterprise systems engineering, family of systems, FoS, directed acknowledged collaborative virtual SoS]
sources: [raw/docs/C20.pdf, raw/docs/C20-ocr.md, raw/docs/C2.pdf, raw/docs/C2-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 20 system of systems engineering.pdf)"]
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

## Deeper notes (full text, Ch 20)
- **Why SoS:** the environment (threats, competitors, physics, policy, communities) changes faster
  than individual systems can, and building a new tailored system is prohibitively expensive. So
  **combine complementary capabilities** from existing systems. Their owners may not share your
  objectives and **must be persuaded** that collaborating serves them too.
  - **Defense example:** service- and domain-specific systems operating near each other can collaborate through a **common interface and procedures**, without building new systems.
- **TSE vs SoS, in more detail:**
  - **Scope:** a single system's scope is stable unless threats, users or missions change. An SoS's scope keeps changing as constituents join, change or leave; their individual life cycles shift SoS behavior; and maturing threats hit some constituents more than others.
  - **Requirements:** formal and stakeholder-derived for a single system, with agreed growth margins. For an SoS they're informal (except a directed SoS) and constituent priorities often win, giving a suboptimal SoS unless persuaded.
    - **SoS funding often covers only the interfaces**, treating constituents as black boxes.
    - **Fig. 20.2.1:** legacy systems bring their requirements; new systems add or duplicate capabilities, some inside and some outside the SoS scope.
    - SoS requirements relate more to **mission objectives** (activity 20.2.1).
  - **Architecture:** relies on interfaces and the hope that one system's outputs are usable inputs to another. Use common interfaces and standards, or fund constituents to adapt. Update it continually, and keep **backward compatibility**.
    - **Fig. 20.2.2:** legacy interfaces 1–2 and 1–3 exist; 2–3 must be built; a new system 4 needs new interfaces.
  - **Testing:** who's in charge, who owns the data, who pays, who sets priority against other test events?
    - Some SoS outgrow any single range (Earth as the testbed).
    - **Classified or proprietary data** can't be shared with collaborators or competitors.
    - Configuration control struggles as constituents mature.
  - **Acquisition:** a single program office controls resources. An SoS usually has no formal program (except directed). An acknowledged SoS has some oversight and **a few resources to encourage** complementary development.
- **Table 20.2.1:**
  - Fixed boundaries vs boundaries that change with mission and constituents.
  - A stable environment vs one in continual change.
  - A familiar user community vs varied users with conflicting views.
  - Stable requirements vs reliance on constituent requirements.
  - Decomposable functions vs functions allocated to constituents.
  - A clear management structure vs a **high potential for conflicting objectives**.
  - Known testing vs multiple ranges with conflicts over data, control and interpretation.
  - Formal acquisition vs informal acquisition.
- **SoS examples by domain (Table 20.3.1):**
  - Defense: Air Operations Center (mission planning), **Ballistic Missile Defense** (sensors, battle management, interceptors).
  - Science: **Global Earth Observation System of Systems**.
  - Healthcare: National Health Information Network; hospitals, emergency services, pharmacy and billing as end-to-end care.
  - Transportation: **NextGen**.
  - Finance: the global financial system.
  - Energy: sustainable residential energy (heating, CO2); petroleum production, logistics and distribution.
  - Space: **ISS**.
- **CAS view:** SoS behavior may be unpredictable from constituent analysis until it operates.
- **Challenges (§20.5):**
  - **External:** new threats, competitor strategy, changing user needs and sponsorship.
  - **Internal:** constituents leave or join; policies and interfaces change with individual strategies.
  - **Ring and Madni (2005):**
    - Growing scope and complexity, with uncertain behavior.
    - A larger **"response surface"** for errors and malicious attacks, through interdependencies.
    - Unfamiliar terms and cultures make warnings harder to spot.
    - **Unintended consequences** when one system changes, from ignorance, miscalculation or self-interest.
  - **Keating and Katina (2011):** SoSE isn't just extrapolated TSE.
    - Needs a holistic, multi-perspective view: human, social, policy, organizational, managerial.
    - More technical rigor, supplemented by philosophical, axiomatic and theoretical approaches.
    - A clearer definition of SoSE responsibilities and qualifications.
  - **Who's in charge?** Without a directed SoS there's no clear lead. Candidates: whoever performs most of a mission thread, whoever does the most critical activities or interfaces (subjective), or whoever pays most.
  - **Interfaces and upgrades:**
    - Individual upgrades don't necessarily improve the SoS. They strain SoS configuration control, and **non-backward-compatible upgrades can badly degrade the whole**.
    - **Share upgrade roadmaps often.**
  - **Interoperability:** technical data and format exchange comes first, but **procedural and interpretive differences** (for example between military services) can make technically correct exchanges meaningless. Communicate about terminology and expected performance.

## How we use it
- in [[sye-6490]]: Chapter 2, §2.6, and Chapter 20 in depth.

## Related
- [[system-hierarchy]] · [[system-environment]] · [[systems-engineering-perspectives]] (engineering systems)
