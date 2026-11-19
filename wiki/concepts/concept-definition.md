---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch7]
aliases: [concept definition, functional analysis, FBD, FFD, sequence diagram, traceability]
sources: [raw/docs/C7.pdf, raw/docs/C7-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 7 concept exploration part 1.pdf)"]
---
# Concept definition: functional analysis and allocation (Ch 7)

## In one sentence
**Concept definition** selects a preferred system configuration and defines its **functional
specifications**, along with the development schedule and cost. It closes the concept development
stage and baselines engineering development.

## Details
- **Activities:**
  - Performance requirements analysis: relate requirements to operational objectives.
  - Functional analysis and formulation: allocate functions to components, using [[system-building-blocks]].
  - Concept selection: trade-off analysis (see [[concept-evaluation]]).
  - Concept validation: confirm the chosen concept is valid and better than the alternatives.
- **Alternatives** are part art, part science: start from the predecessor system and add brainstorming and team innovation.
- **Functional analysis products:**
  - **FBD (functional block diagram):** the system functions and the external organizations that interact with them, connected internally and externally.
  - **FFD (functional flow diagram):** functions connected through **logic gates** (AND/OR) that show which inputs each needs.
  - **SD (sequence diagram):** organizations, users, systems and components, with their interactions in time order (single or multiple inputs and messages).
- **Traceability to requirements:** map functions to requirements and look for:
  - **Gaps:** a requirement with no function, or a function with no requirement. Pair it up or delete it.
  - **Over-allocation:** decompose the function or the requirement further.
- **Concept development space:** get the scope and level of detail right. Use several perspectives
  so the concept covers the representative functions, interacting organizations, systems and
  threats, and the operating environment.

## Deeper notes (full text)
- **Commitment:** concept definition is the first serious effort to characterize the system well
  enough to predict its **performance, development time and life-cycle cost quantitatively**. Effort
  rises sharply as designers and specialists join. Some sources call it the **system architecture phase**.
- **Inputs:** performance requirements, the technology base and candidate concepts, the contractual framework.
- **Outputs:** **system functional specifications**, a defined concept, and plans: **SEMP, WBS**, development and production cost estimates, test plans.
- **Government programs** must by law be competitive. The competition usually happens in this phase,
  as proposal preparation answering a formal solicitation. **Commercial programs** start the phase after a feasibility study.
- **Materialization focus: components.** These are the level at which performance, effort and cost
  can be estimated by analogy. Designers need to be consulted, because risk and cost can't be judged at the functional level alone.
- **The four steps here:**
  1. Performance requirements analysis: relate to objectives and add unstated constraints.
  2. Functional analysis and formulation: allocate subsystem functions to components and build the functional architecture products.
  3. **Concept selection**: synthesize alternatives, build the physical architecture products, and trade performance, risk, cost and schedule.
  4. **Concept validation**: analysis and simulation show the concept meets the requirements and **beats its competitors**.
- **Functional design with building blocks:**
  1. Identify the **media**. Here there are five: signals, data, materials, energy and **force**.
  2. Pick the functional elements.
  3. Relate each element's performance attributes (speed, accuracy, capacity) to the requirements.
  4. Configure the elements into subsystems, adding I/O elements for connectivity.
  5. Add every missing **external interaction**, such as controls and energy sources.
  - **Don't optimize yet.** Make subsystems as **self-sufficient** as possible, to ease development and future upgrades.
  - Carry comparable functional configurations forward.
- **Notations:**
  - **FFBD** (functional flow block diagram): function plus control flow, hierarchical.
  - **IDEF0:** a box per function. **Inputs enter from the left, outputs leave on the right, controls enter from the top, mechanisms enter from the bottom.**
  - **FBD:** boxes with labeled arrows and external entities, without IDEF0's strict rules.
  - **SysML** defines inputs and outputs rigorously with operations, signals and parameters, and checks interfaces automatically.
- **Coffee maker FBD (11 functions):** includes accept user command, receive coffee materials, heat
  water, mix water with grounds, filter out grinds, warm brewed coffee, provide status, distribute
  weight (force), facilitate removal of materials. The external entities are the user, power and the
  environment. There is **no maintenance function**, because the appliance is disposable. Classifying
  functions by medium is "not clean", since some functions convert one medium into another.
- **Hardware vs software allocation** is a component-level functional decision. It affects operator
  interfaces, test equipment and interactions, and should leave room for growth. Embedded systems give
  most critical control functions to software. Software-intensive systems lack common functional elements.
- **Simulation** is a form of experiment. It is dynamic, scenario-driven and good for "what if"
  questions. Scoring candidates on simulation results is **more persuasive than judgment alone**.
- **Preliminary functional specifications:** quantified provisionally, they check completeness and become the formal spec at the end of the phase.
- **Functional allocation (§7.3):**
  - Make the case by **analogy**: map each function to something demonstrated in practice. Wholly new technology needs modeling and experiment.
  - Visualize the non-operational phases too.
  - **Function-to-subsystem allocation matrix:**
    - A function with **no** subsystem is a capability gap.
    - A function with **one** subsystem is a possible single point of failure.
    - A function with **several** is either planned redundancy or unplanned overlap that can cause conflicts.
    - A subsystem with **no** function is a candidate for removal.
  - The predecessor's subsystem functions usually carry over.
  - **Medium questions:** sensing or communication means signal functions; control information means data; structures or machinery mean material; motion or power means energy.
  - **Function categories:** input, transformative, output. A medium-by-category grid helps, and listing inputs and outputs first reveals the transformations.
- **How to build an FBD:**
  - Start from the context diagram: what's in scope (heater, reservoir, grounds holder, carafe,
    power interface, display) and what's out (power source, users, grounds, water, environment, supporting table).
  - Elicit functions from several user perspectives. Name each as a verb plus object.
  - Build **internal-first** for a novel system, or **external-first** in a legacy environment.
  - **Check completeness by walking every use case or scenario** from a start function to an end function: water only, full brew, timer only.
- **FFD:** captures the logic. Serial links for sequences, and **AND/OR "summing gates"** for parallel or alternative paths.
- **Sequence diagram:** interactions in time order between functional or physical actors. It covers **one scenario**, unlike the FBD and FFD.
- **Function-to-requirement matrix (Table 7.5.1, an oncology clinic example):**
  - Count the pairings to spot **over-allocation**, and decompose those.
  - Find unallocated requirements (the system may not deliver them) and functions with no requirement (why do they exist?).
  - For a requirement met by several functions, ask what happens if one fails: total or partial failure?
  - Users verify functions and stakeholders validate requirements.
  - **Keep configuration control** between the separate requirements and functional teams. Traditional SE runs them in sequence; Agile runs them concurrently with version control.
- **Concept development space (§7.6):**
  - Use the context diagram to draw out completeness and creativity. Is the scope right, including future capabilities? Are the entities and interface directions right? Are regular, emergency and maintenance operations covered?
  - **Morphological box:** a grid of the combinations of component levels, each marked Yes, Sub (suboptimal), No or N/A. The coffee maker example uses heating coil, carafe, grounds holder and voltage, each small or large. It counters organizational bias.

## How we use it
- in [[sye-6490]]: Chapter 7 (the zip names it "concept exploration part 1"). It expands the concept definition row of [[system-life-cycle]].

## Related
- [[system-requirements]] · [[concept-evaluation]] · [[systems-architecting]] · [[systems-engineering-method]] (functional definition)
