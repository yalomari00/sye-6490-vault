---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch5]
aliases: [originating a new system, needs analysis phase, CONOPS, objectives tree, feasibility]
sources: [raw/docs/C5.pdf, raw/docs/C5-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 5 Originating a new system.pdf)"]
---
# Needs analysis: originating a new system (Ch 5)

## In one sentence
The **needs analysis phase** (the first of the [[system-life-cycle]]) shows that there is a **valid
operational need** and a **feasible, affordable way to meet it**, before any major commitment.

## Details
- **Two ways a development starts:**
  - **Needs-driven:** typical of defense and government. It starts from a deficiency in current
    capability and needs a feasible, affordable technical approach.
  - **Technology-driven:** typical of commercial work. It starts from a technology opportunity to
    meet a need better and must show practicality and **marketability**.
- **Activities:**
  1. **Operations analysis:** understand the need, through studies and an **objectives tree** (a
     hierarchy of expectations and outcomes), **CONOPS**, scenarios and mission statements, with
     social and technology views.
  2. **Functional analysis:** derive the functions the operations require.
  3. **Feasibility definition:** visualize a feasible implementation and estimate its cost roughly.
  4. **Needs validation:** show cost-effectiveness through operational effectiveness analysis at
     several levels of the analysis pyramid.
- **Systems thinking (§5.2):** look at the whole operational and physical environment to find which
  other systems and organizations will influence the need.
- **Validating feasibility:**
  - **Indirect:** argue by analogy with demonstrated applications. The comparison must be
    **quantitative** and the analogy truly representative.
  - **Direct:** run **critical experiments** early to show the predicted performance can actually be achieved.
  - Effectiveness analysis alone can't prove physical feasibility, especially with unproven technology.
- **Key principle:** realistic requirements must be developed **at the same time as** a feasible
  concept. This contradicts the common notion that requirements should be set before any concept is considered.
- Resources are limited in this phase, so the quality of the work depends heavily on the experience
  of the SE staff: knowledge of operations, the predecessor system and the technology base.

## Deeper notes (full text)
- **Goal:** a persuasive, defensible case, a "vision of success" for decision makers. It shows at
  least one conceptual system that could meet the need, in enough detail to be credible as
  feasible and affordable at acceptable risk.
- **Where the phase sits:**
  - Development rarely has a sharp start; early work is informal and exploratory.
  - In **defense**, material solution analysis must happen before there is a budget line. Its
    need-determination task produces the **initial capability description (ICD)**, which ends at the first official milestone.
  - In **commercial** work, the phase is folded into concept development: market analysis,
    competitor products, and the deficiencies of the current product.
  - Needs can also be **community-driven** (a new freeway or transit line), driven by health (global health emergencies), or by policy (autonomous vehicles, smart grids).
- **Triggers:**
  - A new threat, or a conflict that exposes a deficiency.
  - A technology opportunity, or a deficiency found in operational testing.
  - In commercial markets, a sudden shift in demand or a radical new product.
  - **Example:** from the 1960s, regulations on fuel economy, safety and emissions made car designs obsolete almost overnight.
- **Competition for resources:** rival departments or approaches compete, for example surface vs air
  navy, or engine restrictions vs fuel chemistry for cleaner air. Sorting out these options is an SE responsibility.
- **Materialization at this phase:** the focus is the operational objectives, at most to the
  subsystem level, and only "visualized". Materialization is uneven in practice: subsystems carried
  over from a predecessor start far more advanced.
- **The SE method adapted (Fig. 5.1.2):**
  1. **Operations analysis:** projected needs, their value over the system's life, quantitative objectives and the CONOPS.
  2. **Functional analysis:** objectives become functions, allocated to subsystems.
  3. **Feasibility definition:** visualize the subsystems and trade the implementation until there is a feasible concept and cost.
  4. **Needs validation:** an effectiveness model with scenarios and economics shows cost-effectiveness and makes the investment case.
- **Four requirement types out of this phase:**
  - **Operational:** mission and purpose, the end state of the world after deployment. Also called capability requirements.
  - **Functional:** what the system does, action-oriented.
  - **Performance:** how well, usually quantitative thresholds.
  - **Physical:** characteristics and constraints such as volume, weight, power, materials and external interfaces. Often just called constraints.
  - The resulting document is the **ICD**: mostly operational, with only top-level functional, performance and physical requirements.
- **Users:**
  - Consult them on whether the needs are valid and how to prioritize them. Interviews allow follow-up questions; surveys reach more people.
  - Consult a wide range of users.
  - **Customer satisfaction feedback** shows unclear procedures, unexpected operating environments and human-factors issues.
- **MBSE** supports non-text requirements: constraints, MOEs, properties, and even rigorous state machines.
- **Systems thinking (§5.2):**
  - Habits of seeing parts through their relationships: the big picture, interconnections, multiple
    perspectives, creativity, and anticipating **emergent behavior** and feedback loops.
  - Take a temporal view, so early concepts may need to be broader than the initial needs.
  - **Kasser and Mackley (2008), nine perspectives:** operational, functional, big picture,
    structural, generic, continuum (failures of interdependent systems), temporal, quantitative, scientific.
  - **Tools:** systems dynamics, **causal loop diagrams**, agent-based modeling.
  - **Examples:** immunization trust in Kerala, India, where causal loops at second and third order
    surfaced religious leaders, media and side effects of a vaccine in a nearby state; and the questions for an automated automobile system.
- **Operations analysis (§5.3):**
  - Commercial market studies, and military systems analysis organizations using intelligence and operational tests.
  - First ask whether changing **doctrine, strategy or tactics** could meet the need with existing assets.
  - Look about **10 years ahead**. Needs analysis really continues throughout a system's life.
  - **Obsolescence is the most common driver of new systems.** Causes: the environment changes, maintenance gets too expensive, parts disappear, competitors are better, or technology moves on. Recognizing it late is painful.
  - Track R&D, including **IRAD** (independent research and development, allowable overhead in defense).
- **Objectives, not yet requirements:**
  - They describe the operational **end state** and what satisfies the need, and answer **"why"**. They often start with "provide".
  - **Objectives tree:** decompose until an objective is verifiable or would become a function, then stop. Usually 1–2 levels.
  - **Example, a "green" car:** the top objective "provide clean transportation" breaks into comfort, mileage, safety and cost. Only comfort needs decomposing: sound system, conversation-level noise, physical space.
  - **When to decompose further:** is the objective clear on its own, verifiable, better understood if decomposed, and does it imply requirements?
- **Operational concept vs CONOPS:**
  - An operational concept covers **many systems** and is scenario-independent.
  - A **CONOPS** covers one system in its environment, drawing on context diagrams, use cases and activity or sequence diagrams.
  - **CONOPS contents:** mission descriptions with success criteria, relationships with other systems, information sources and destinations, other constraints.
  - It **constrains the solution type** without prescribing an implementation. For example, it can rule anti-terror aircraft defense to counter-weapons rather than surveillance.
  - The customer prepares it, before concept definition, as a living document.
- **The conceptual design triumvirate:** requirements, **CONOPS (how and who)** and **operational context or scenarios (where and when)**.
- **Scenarios:**
  - Definition: a sequence of events involving the plans of the participants, set in the physical,
    social, economic, military and political environment, projected into the future.
  - **Elements:** mission objectives, friendly parties or architecture, threats or competition (including natural ones), environment (physical and business), and a general sequence of events.
  - They **must not script the system**; they are analysis tools.
  - **Hierarchy:** high-level scenarios early, lower-level ones later.
  - Append a representative set to the requirements document, and include transport, storage, installation and maintenance situations.
  - **Validated threats:** by the intelligence community for defense, or by SMEs for healthcare.
  - Consider **organizational culture** and sociological ambivalence (Watson 2017). Mission analysis covers sustainment and non-material fixes.
- **Feasibility definition (§5.4):**
  - Visualize the physical makeup, but **seek no optimum yet**.
  - Find similar functional units in existing systems by medium.
  - **Reuse candidates and simulations** from the current system answer "what if" questions and find the driving parameters.
  - **Infrastructure inertia** can block innovation: Wankel and Stirling engines lost to the established reciprocating-engine base.
  - For technology-driven work, use R&D data, limited prototyping and outside experts. Pair unproven technology with a **capable backup**.
  - Cost comes from cost models, maintenance records and inflation, with an allowance for development of new technology.
  - The concept description covers process, risks, strategy, design approach, evaluation, production and CONOPS.
- **Needs validation (§5.5):**
  - An **operational effectiveness model** plays scenarios, likely ones first then stressing ones,
    with variable performance parameters (for example, radar detection range or processing time).
    It also covers non-operating modes.
  - Its MOEs are tied to the objectives and prioritized.
  - It is valuable for the system's whole life, and is often derived from the predecessor's.
  - **Analysis pyramid (Fig. 5.5.1):** physics and phenomenology at the base, then engineering,
    then engagement, then mission, then campaign and strategy and policy at the apex. Needs analysis works near the top and moves down as the design firms up.
  - **Need legitimacy:** technology-driven automation, for example ticketing, needs technical, operational and market analysis. A preliminary validation can show that a need isn't worth pursuing yet.
  - The operational requirements must be **clear, complete, consistent and feasible**.

## How we use it
- in [[sye-6490]]: Chapter 5. It expands the needs analysis row of [[system-life-cycle]].

## Related
- [[system-requirements]] (next phase) · [[systems-engineering-perspectives]] (systems thinking) · [[system-materialization]] (predecessor system)
