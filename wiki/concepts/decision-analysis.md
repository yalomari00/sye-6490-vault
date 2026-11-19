---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch11]
aliases: [trade-off analysis, trade study, MAUT, AHP, QFD, cost-benefit, modeling and simulation, HWIL]
sources: [raw/docs/C11.pdf, raw/docs/C11-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 11 Decision analysis and support.pdf)"]
---
# Decision analysis and support (Ch 11)

## In one sentence
Major SE decisions need **formal trade-off analysis**, backed by **models** (schematic,
mathematical, physical) and **simulations**. Trade studies **aid** decisions; they are not infallible formulas.

## Details
- **Models:**
  - **Schematic:** diagrams such as functional flow diagrams, and UML and SysML diagrams.
  - **Mathematical:** design aids, and "sanity checks" on complex analyses.
  - **Physical:** test models, mock-ups, prototypes.
- **Simulations** model dynamic behavior and are used in every phase. Managing them is an SE responsibility.
  - **Operational:** for example computer **war games**, where two teams test tactics and system variants.
  - **System effectiveness:** compare architectures during concept development. These are complex
    systems in their own right, so balance fidelity against cost and control their scope.
  - **Physical / physics-based:** for high-performance vehicles. They save a great deal of time and cost.
  - **Hardware-in-the-loop (HWIL):** real hardware coupled to computer-driven mechanisms in a simulated dynamic environment.
  - **Environmental:** stress the system with synthetic environments.
  - Plus computer-based engineering tools for circuits, structures and similar work.
- **Formal trade-off steps:**
  1. Define the objective.
  2. Identify qualified alternatives.
  3. Define the selection criteria as **MOEs**.
  4. Weight the criteria by importance.
  5. Define a value rating for each criterion.
  6. Score each alternative and combine the scores.
  7. Then revise: reject alternatives that fail an essential requirement, drop MOEs that don't
     discriminate, keep precision no finer than the least accurate input, and look at each candidate's total profile.
- **Cautions:**
  - Numbers exaggerate how accurate a result is.
  - **If the winner isn't decisively better, do more analysis.**
  - Further reading: Parnell (2016), *Trade-off Analytics*.
- **Four decision-support tools:**
  1. **MAUT** (multi-attribute utility theory): utility functions turn each criterion into a unitless value, which is summed per alternative.
  2. **AHP** (analytic hierarchy process): pairwise comparisons produce the weights and scores.
  3. **Cost-benefit analysis:** effectiveness per unit cost, usually with modeling and simulation.
  4. **QFD** (quality function deployment): the "House of Quality" matrix links customer needs, specifications, components and their importance.
- The chapter also gives a **decision framework** (Table 11.2.1) and a basic decision process (Fig. 11.2.1).

## Deeper notes (full text)
- **SE decisions are hard ones:** made under uncertainty, often with more information than can be
  integrated in time. The life-cycle phases and the SE method are themselves decision aids.
- **Decision process:** basic (Fig. 11.2.1) and detailed (Fig. 11.2.2), with four phases since the
  1970s: **preparation and research, model design and evaluation, choosing among alternatives, implementation**.
  Effort scales with the decision: years for big acquisitions, hours for components. Approval and consensus take time.
- **What to understand before deciding:**
  - **Goals of the stakeholders** at every level, and which take priority.
  - **Decision type:** binary yes/no, a choice of two (make or buy), or a choice among many. A wrong type leads to bad decisions.
  - **Who decides and approves:** an individual or a consensus.
  - **Scope:** enterprise vs component.
  - **Context:** technical, financial, personnel, process, programmatic, temporal, legacy.
  - **All stakeholders**, identified beforehand.
  - **Past decisions.**
  - **Timely supporting data.** Decisions are often delayed by demanding more accuracy than needed.
- **Decision framework (Table 11.2.1):**
  - **Types:** structured (routine, with precedent and standards), semi-structured (most SE decisions; guidance exists but no recipe), unstructured (new or first-time, such as new technology; can become semi-structured with experience). It's a continuum.
  - **Scopes of control:**
    - **Operational:** practitioners, using heuristics, procedures and algorithms.
    - **Managerial:** chief engineer, PM and SE, using policies, heuristics and logic. This is the main SE level.
    - **Strategic:** executive, using causality, investment and decisions under uncertainty.
  - **Supporting technology:** structured decisions need databases and information systems; semi-structured need **decision support systems (DSS)** that fuse and analyze data; unstructured need **expert or knowledge-based systems**.
- **Modeling the decision:** model the issue and predict each alternative's outcome.
  - Engineers want scope and fidelity, and resources limit both. **Striking that balance is the SE's job.**
  - A model can be a spreadsheet or a big simulation. **Choose by:** time available, resources, problem scope (influence, stakeholders, entities, politics), uncertainty (which may need probabilistic reasoning), and stakeholder values and **risk tolerance** (decide whether these go inside or outside the model).
  - Modeling is one of **four decision aids**, with simulation, analysis and experimentation.
- **Models (Blanchard and Fabrycky):** schematic, mathematical, physical, in order of increasing realism and decreasing abstraction.
  - **Schematic:** quick to draw and change but most abstract, so define any nonstandard terms. Even cartoons (the "ideal missile") count.
    - **House analogy:** the architect is the "home SE". Sketches and floor plans, then maybe a cardboard scale model for the customer, then scaled, dimensioned, symbol-based drawings for the trades.
  - **Mathematical:** widely understood and credible if the approximations are secondary. Random processes favor simulation.
    - **Approximate calculations** keep the dominant variables. If a sanity check disagrees, examine its assumptions before doubting the original.
    - The SE can rely on the designers' review, ask an independent expert, or do the calculation personally. In critical areas, the SE should know enough to judge independently.
    - Know the basics: Newton's laws, beam and cylinder strength, simple circuits, rules of thumb, and the Gaussian, Rayleigh (radar clutter), Poisson, exponential and binomial distributions.
    - Graphs and bar charts cover empirical relationships.
  - **Physical:** scale models (wind and water tunnels), full-scale mock-ups for human interfaces, development, engineering and production prototypes. Increasingly replaced by computer models with interference checking.
  - **Human factor models:** human systems integration (HSI) covers workload, decisions, training, staffing, safety, displays and controls, alerts, communications, procedures, biomechanics, documentation and environment. Also **task analysis** and functional allocation to people, systems and tools.
- **Simulation (§11.5):**
  - Used in every phase: exploring early, and later cheaper and faster than hardware tests, adding variety to field tests and generating synthetic test inputs.
  - Law (2014) classifies them as static or dynamic, deterministic or stochastic, discrete or continuous.
  - **Operational simulations** (dynamic, stochastic, discrete-event) serve concept work.
    - **Games:** a blue team runs the system, a red team the adversary, a white team referees.
    - **Benefits:** operational understanding, exploring improvements, better procedures, and clearer prioritized operational requirements.
    - Also used for commercial strategy and spotting breakthrough technologies, military war games (a day to several weeks), and geopolitical games across **DIME** (diplomatic, intelligence, military, economic).
  - **System effectiveness simulations** compare concepts. Their design is a prime SE task: both the system and the environment must be variable.
  - **Mission simulations:** air traffic control, space trajectories, traffic management (for example, freeway capacity and ITS).
  - **Physical simulations** (dynamic, deterministic, continuous) for engineering design.
    - High-speed aircraft: nonlinear aerodynamics, flexure, interference effects, **6-degree-of-freedom** models.
    - Cars: ABS, traction control, airbags.
    - Space: Apollo, the **Apollo 13 recovery**, ISS mission rehearsal.
    - Medical mannequins.
  - **HWIL:** for example, a missile homing facility with microwave absorbers, movable sources and a real seeker; car processors, batteries, loads and buses.
  - **Engineering simulation:** circuit simulators instead of breadboards, structural analysis.
  - **Environmental simulations:** shake tables and vibration, crash tests with instrumented dummies, wind tunnels near the speed of sound, water tunnels and tow tanks.
  - **Virtual reality:** walk-throughs of spaces (buildings, control centers, ships, factories), agriculture, civil, transportation, games, soldier situational awareness.
  - **Managing simulations:**
    - They can be a large share of development cost.
    - **Fidelity tends to be over-specified**, which stretches schedule and cost, so plan simulations as part of SE.
    - Keep them bounded with **iterative prototyping**: a core architecture plus separable mode modules.
    - **Verification** (matches its specification) and **validation** (matches reality for its intended use). Check against a predecessor system or an older version.
    - Document objectives, specs, architecture, CONOPS, user modes, a maintenance manual and a user guide.
    - **No simulation is absolutely validated.** The SE sets its range of valid use.
- **Trade-off basics:**
  - A "trade-off" is informal; a "trade study" or "trade-off analysis" is formal, for management.
  - Steps map onto the SE method: define the objective, generate alternatives, compare on MOEs, then **sensitivity analysis**.
  - **Formal trade studies are:** defined processes planned in advance, cover all key requirements (cost often separate), exhaustive, semiquantitative, and thoroughly documented with stated assumptions and rationale.
- **The formal steps:**
  1. **Objectives:** mandatory requirements, issues, context, links to other trades. System-level early, component-level later.
  2. **Alternatives:**
     - Include candidates that maximize one key characteristic, and ones suggested by interested parties.
     - **Keep mandatory requirements few and truly mandatory.**
     - There is never a single solution, and **the optimum is rarely worth finding** ("good enough").
     - Know the discriminators: cost, risk, reliability, safety, quality.
     - New options often appear late, combining the best of others.
     - Brainstorm, then cull by **rank ordering** while there are more than 3–5, and document why.
  3. **Criteria:** essential, quantifiable MOEs. Cost is usually key, or compared separately. Quantify R&M. Size, weight and power for big systems; ease of use and supportability for software.
     - Drop non-discriminating criteria and redundant, interdependent pairs.
     - **Typically 6–10 criteria.**
  4. **Weights:**
     - A simple 1–n scale suffers **central tendency** or everything-high bias.
     - A **fixed total** of weight points keeps the average constant, so raising one weight lowers another.
     - Or weights summing to **1.0**, which allows non-integer ratios. Don't show too many significant figures.
     - **AHP pairwise comparison:** 1 = equal, 3 = somewhat more important, 5 = much more important, with reciprocals (1/3, 1/5). A 7- or 9-point scale is possible. Document every comparison's rationale.
  5. **Value ratings**, needed because units differ and some criteria are subjective:
     - **Subjective scale:** 1 poor to 5 superior. Give 0 or a negative for a failure so the candidate is rejected.
     - **Step function** from measurements (for example, volume bands).
     - **Utility function** mapping each measurement to 0–1: linear, exponential, saturating or discrete. Built from SMEs and scenarios, or from simulation.
  6. **Combine:** the weighted sum. The winner must be **statistically** ahead.
     - Always show a **criteria profile chart**: an alternative can win on the sum (5 + 5 + 4 + 1) despite a fatal low score.
  7. **Analyze:**
     - Inspect each profile and cost.
     - The **product, geometric mean or sum of logs** penalizes low scores; a zero rejects the alternative.
     - **Sensitivity:** vary weights and scores by **20–30%**, or zero each criterion in turn.
     - Check for missing criteria: risk, growth, support availability, maturity of product and supplier, ease of use.
- **Reporting:** a presentation (mostly graphics, with clear rationale) and a written report (a
  historical record and later reference). Contents: issue and requirements, assumptions, mission
  context, critical requirements, alternatives, criteria rationale, scoring rationale, comparison,
  sensitivity results, conclusion and validity, recommendation, references.
- **Worked example: hospital patient processing station.**
  - **Alternatives:** A, single queue and single station. B, single queue and multiple stations. C, multiple queues and multiple stations.
  - **Criteria and AHP weights:** waiting time **0.46**, staff workload **0.28**, throughput **0.18**, footprint **0.07**.
  - **Raw data:** A is 30 min, 10 patients/h, 1 staff, 100 ft². B is 5 min, 30/h, 2 staff, 200 ft². C is 10 min, 50/h, 3 staff, 300 ft².
  - **Weighted utility totals: A 0.464, B 0.675, C 0.55, so B wins.**
  - **Sensitivity:** zeroing **waiting time** makes **A** win (0.372), because B's advantage came from its 5-minute wait at 46% weight. Zeroing any other criterion leaves B the winner.
- **Limits of numbers:**
  - Totals hide weaknesses, and ordinary sensitivity analysis may not settle ties.
  - Qualitative weights fed through algorithms create **false credibility and false precision**. Only existing products give truly quantitative inputs.
  - Assumptions are often left out.
  - **Fixes:** a written rationale for the weights, rounding to meaningful figures, a sanity check, and colleagues' collective judgment. Informal decisions deserve the same systematic reasoning.
- **Evaluation methods (§11.7).** Others exist too: LP, integer programming, design of experiments, influence diagrams, Bayesian networks.
  - **MAUT:** utility U(mᵢ) makes criteria unitless, usually 0–1, then combines them by weighted sum (first), weighted product or sum of logs (in sensitivity runs).
    - Steps: identify the stakeholders' criteria, weight them (with AHP), score with utility functions, sum in a spreadsheet, run sensitivity, **socialize the results**.
    - **Home-healthcare example:** goals are seamless care across providers, uniform regional availability, and knowing whom to call.
    - Alternatives: a central hospital, decentralized specialists, community services within a general hospital, a remote help line.
    - Criteria: proximity (30 miles or more scores 0), provider equivalence (linear), uniformity (linear), availability (below 60% is poor). A wins and stays the winner under zeroing.
  - **AoA / cost-benefit analysis (CBA):** often mandated in the US. Effectiveness, often multidimensional, against cost split into development, procurement and operations (plus disposal, for example for nuclear plants). Three forms:
    - **Equal cost, variable effectiveness:** a cost cap, often a KPP; rank by effectiveness. Example: a strike weapon.
    - **Variable cost, equal effectiveness:** an effectiveness floor; rank by cost. Example: a power plant of a given output.
    - **Variable both:** within limits or none. It can surface, say, 5% under the effectiveness threshold at 50% lower cost. Most systems fall here; use effectiveness per unit cost.
    - **Quadrant scatterplot** with average lines: low cost and high performance is best; high cost and low performance is worst; low and low suits tight budgets; high and high is the **"gold-plated"** option.
    - **Multidimensional CBA:** collapse with MAUT, or use profile vectors with constraints.
  - **QFD:**
    - Origins: Japan in the 1960s, **Yoji Akao** in 1972 (article) and 1978 (book), Ford in the 1980s, parts of the US government in the 1990s.
    - **House of Quality:** prioritized customer requirements against technical components, with relationship strengths (strong, medium, weak, negative), the "roof" showing component interactions, and a bottom row of importance and difficulty from matrix algebra.
    - Used to set design objectives, and to generate criteria and weights for trade studies.

## How we use it
- in [[sye-6490]]: Chapter 11

## Related
- [[concept-evaluation]] · [[systems-engineering-method]] (physical definition and MOE) · [[mbse]] (automated trades) · [[test-and-evaluation]]
