---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch21]
aliases: [ESE, enterprise SE, capabilities-based engineering analysis]
sources: [raw/docs/C21.pdf, raw/docs/C21-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 21 Enterprise systems engineering.pdf)"]
---
# Enterprise systems engineering (Ch 21)

## In one sentence
**Enterprise SE (ESE)** deals with the people, processes and technology that interact in their
environment to meet the enterprise's objectives. As the enterprise matures, its components are
added, modified or removed in response to outside influences.

## Details
- Ch 2's definition of an enterprise and its components is on [[system-of-systems]].
- **ESE processes:**
  - Capabilities-based engineering analysis.
  - Strategic technical planning.
  - Enterprise assessment and analysis.
- The deeper notes below cover the full chapter: definitions, all five processes, Nightingale's seven principles, domains and challenges.
- **Exercises 21.7.1–21.7.5:**
  - A homeland-security enterprise context diagram.
  - Objectives for a regional public transit enterprise.
  - Agricultural technology evaluation.
  - Integrating a US and a European manufacturing enterprise.
  - Choosing which legacy systems to keep or remove in an automotive enterprise.

## Deeper notes (full text)
- **Definition:** ESE combines **SE with strategic management**. It aligns system architectures with
  enterprise business rules and IT architecture, links outcome-based engineering decisions to
  strategic objectives, manages complexity, sets MOEs and assesses **ROI**.
  - It treats an enterprise, a body of cooperating people with a social or government purpose, holistically, with **people as agents of change** and continual design evolution.
  - Enterprises span beyond system boundaries and keep adapting to threats, technology and changing participants. They evolve by integrating or acquiring capabilities, sharing processes and information, and meeting user demand (Stevens 2006).
  - **TSE alone is inadequate** because it lacks the people, process and technology factors (DeRosa, Rebovich and Swarz 2006).
  - **Rouse (2005), three triggers to adjust:** loss of market share to competitors, failure to meet stated goals, and spotting an opportunity to improve position.
- **Definitions (§21.2):**
  - Enterprises are **complex adaptive systems** with emergent behavior; performance can't be predicted from individual parts (Swarz and DeRosa 2006). Decision milestones add or remove systems, people, processes and technology.
  - **Mega-systems (Stevens 2006):** large, cross-boundary systems whose "requirements" are **vision statements and broad architectures**, not fixed artifacts. Their performance comes from interactions that may not be known at the start, and they may cross program boundaries.
  - **Stakeholders (Nightingale 2009):** customers, suppliers, partners, employees, stockholders, community. Their varying pressures demand agility.
  - **TSE vs ESE (Table 21.2.1):** fixed boundaries vs continual addition and removal; stable vs changing environment; agreed requirements vs evolving visions; decomposable functions vs emergent capabilities; unified management vs a high potential for conflict.
  - **ESE context diagram (Fig. 21.2.1), four questions:**
    1. Which **stakeholders** are most critical, and what happens if one is degraded or removed?
    2. Which **interfaces** are most critical, and what's directly or indirectly affected if they change?
    3. What are the **threats**, do they hit one area or many, and does protecting one area just shift the vulnerability?
    4. What is the enterprise's **"currency"** (the inputs each part needs), is it compatible across parts, and how does behavior change with different inputs?
- **Five ESE processes (DeRosa, Rebovich and Swarz 2006):**
  1. **Technology development:** scan market and research trends for the best current and future capability mix.
  2. **Capabilities-based engineering analysis:** a holistic, enterprise-wide view of present vs desired capabilities: improve, remove or partner, captured in an **integrated, time-phased roadmap**. Sitton and Reich (2015) stress cross-enterprise operational processes, to surface requirement conflicts and compromises.
  3. **Enterprise architecture:** components, roles and relationships, across disciplines (uncertainty, social and cultural dynamics, investment), modified continually. Its constituents already exist and evolve **unsynchronized**, so the architecture is dynamic and can't be planned like a single system's (Sitton and Reich 2015).
  4. **Strategic technical planning:** baseline the current state, define the grand vision, and simplify the steps into a **shared image** stakeholders understand, believe and accept.
  5. **Enterprise assessment and analysis:** M&S and "what if" scenarios across a multidimensional tradespace. **Portfolio analysis** from business schools finds the best mix of platforms, facilities and policies, with resource-allocation principles (Martin 2010, 2011).
- **Nightingale's (2009) seven enterprise-thinking principles:**
  1. Adopt a **holistic** approach, covering life-cycle, leadership and enabling processes that can sub-optimize.
  2. Identify stakeholders and what they **value**.
  3. **Effectiveness before efficiency.**
  4. Map internal and external **interdependencies** (what you control vs what depends on others).
  5. Ensure **stability and flow** to set a baseline and measure improvement.
  6. **Leadership** drives behaviors and buy-in.
  7. **Organizational learning** at every level.
- **SE project leadership should align with enterprise goals:** use the net-centric infrastructure, develop employees, flag resource needs early, share knowledge, processes, software and capabilities across the enterprise, and foster high performance and stakeholder appreciation.
- **Domains (§21.4):** aerospace (cutting cost and cycle time across industry, government and regulators), healthcare (unit interdependencies behind **emergency department overcrowding**), automotive (cross-unit information shortens development), US government (a shared strategic vision prioritizing projects).
  - **Pennock and Rouse (2014), modeling exemplars:** **counterfeit parts** in defense (supply chain, supplier economics, assembly networks), **congestion pricing** (traffic networks, flows, driver decisions), **urban resilience** (energy, water and people flows, residents' perceptions).
  - Transplant lessons between domains carefully.
- **Challenges (§21.5):**
  - Some setbacks are outside the enterprise's control (threats, competition, user needs); others are within it, such as deficient or outdated elements dragging performance down.
  - **Rouse (2005) strategic challenges:** growth, value, focus, change, future, knowledge, time.
  - Elements may not be configured toward the objectives, and uncontrolled ones cause second-order effects.
  - Change at scale creates conflicts, resolved through communication and **boundary resolution**; accept some risk to seize opportunities.
  - Anticipating social or military needs creates opportunities.
  - It can take a **long-term** view with market forces doing part of the work. Multi-year trajectories need course corrections, especially as user demand shifts from the original design intent.
- **Exercises 21.7.1–21.7.5:** a homeland-security enterprise context diagram, transit enterprise objectives, agricultural technology evaluation, US–Europe manufacturing integration, choosing which automotive legacy systems to retire.

## How we use it
- in [[sye-6490]]: Chapter 21

## Related
- [[system-of-systems]] · [[context-diagram]] · [[systems-engineering-perspectives]] (engineering systems)
