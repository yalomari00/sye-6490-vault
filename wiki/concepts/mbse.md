---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, mbse, sysml, ch10]
aliases: [MBSE, model-based systems engineering, SysML, DISE]
sources: [raw/docs/C10.pdf, raw/docs/C10-ocr.md, raw/docs/C1.pdf, raw/docs/C1-ocr.md, raw/docs/C2.pdf, raw/docs/C2-ocr.md, raw/docs/C3.pdf, raw/docs/C3-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 10 Model Based Systems engineering (MBSE).pdf)"]
---
# Model-based systems engineering (MBSE)

## In one sentence
MBSE replaces **document-intensive SE (DISE)** with integrated, queryable system models built in
purpose-built languages and tools such as **SysML**. INCOSE treats it as the desired path forward.

## Details
- **Definition (Noguchi 2016):** pervasive use of integrated descriptive representations of the
  system to capture knowledge for all stakeholders. (Ch 1)
- **Benefits:**
  - Concepts, architectures, requirements and parametrics can be represented and queried instead
    of searched for across documents.
  - Analyses and simulations read from and write back to the model without "air gaps" or human
    translation. (Ch 1)
- **Context diagrams (Ch 2):** style guides can require every use-case-diagram entity to be a part
  property in the system context. That gives traceability, and automated validation rules handle
  the cross-checking "administrivia".
- **Interfaces (Ch 2):**
  - Models can prohibit illegal flows, detect inconsistencies and generate interface specifications.
  - They can check that subsystem A's outputs are subsystem B's inputs, which is easy once the
    model is structured correctly. Structuring it correctly is the hard part.
- **Trade studies (Ch 3):** MBSE supports automated trades because the model exchanges data
  directly with simulation and analysis tools.

## Ch 10 — MBSE in depth
- **Why MBSE:** growing complexity is moving SE from documents to models. Information lives in a
  **single authoritative data store**, so everyone sees one synchronized description instead of
  documents that drift out of alignment.
- **SysML** is the current language. It borrows heavily from **UML** and adds system-specific
  diagrams such as the **requirements diagram, block definition diagram and parametric diagram**.
- **Tools:**
  - Advantages: easy exchange of products, configuration control, design interoperability across the team.
  - Disadvantages: the cost and time to gain and keep tool proficiency, and getting stakeholders and partners to accept the approach.
- **MBSE across the life cycle:**
  - Early phases: capabilities, objectives, system context.
  - Architecture development: automated trade studies, requirements compliance, derived work products.
  - Testing: architectures, test procedures, test infrastructure.
  - Operations and maintenance: requirements, test results, interfaces, properties.
  - Retirement and disposal: components that need secure disposal, failure and warranty analysis.

## Deeper notes (full text, Ch 10)
- **MBSE doesn't replace sound SE principles.** It amplifies them through rigor, consistency and
  fidelity. The system architecture can be seen as a **descriptive model** of the system.
- **History:**
  - OMG's **model-driven architecture (MDA)**, after UML, separated the real system from its models.
    Models conform to a **metamodel**, which conforms to a **meta-metamodel**. Variants: model-driven development, design, engineering.
  - In **2001** INCOSE started a working group to adapt UML for SE. By **2006** INCOSE and OMG had adopted **SysML**.
- **Why MBSE:**
  - DISE makes readers integrate disconnected documents in their heads, in imprecise text.
  - MBSE structures the build-up of the requirements baseline and the functional and physical
    architectures as the **incremental refinement of an integrated set of models**, which become the
    main means of knowledge capture over the system's life.
- **DoD Digital Engineering Strategy (2018)**, aiming at the "speed of relevance" and possibly an MBSE-supported concept-to-PDR. Five goals:
  1. Formalize models for decisions.
  2. Provide an **enduring authoritative source of truth**.
  3. Incorporate technological innovation.
  4. Build supporting infrastructure.
  5. Transform the culture and workforce.
- **When to start:** the most value comes **from project inception**, when data is modeled as it's created and the team sees early value.
  - The lead SE defines where modeling fits in the plans, which builds ownership rather than imposition.
  - Late adoption has diminishing returns but still helps with **reverse-engineering or upgrading legacy systems**, much like converting drawings to CAD.
  - Links to **PLE, PLM and PDM** (product line engineering, product lifecycle management, product data management) carry as-conceived, designed, built, maintained and disposed information.
- **How it differs from DISE:**
  - The model grows from low-fidelity decision support to the **build-to baseline**. "Architecting defines what to design; design defines what to build."
  - Products are queryable, executable models, not static documents. Reviews interrogate the model or generated work products.
  - **Fewer text requirements:** start from a small set of needs, goals, MOEs and **KPPs** (key performance parameters), and defer detailed requirements until the model matures. That cuts wordsmithing and change-control overhead.
  - Automated comparison of value-based requirements with analysis results flags shortfalls.
  - **SysML models are graph databases:** machine-readable, checked against style guides, and customizable so illegal relationships are impossible. For example, a power-usage relation can only run from a power scenario to a part property.
- **Elegance:**
  - Represent each piece of information **once** and reference it everywhere.
  - **Madni (2012)** proposes 12 elegance metrics, including purposivity, parsimony, sustainability, bonding, efficiency, evolvability, affordability, usability, utility or impact, and predictability.
  - Design structure matrices support non-arbitrary partitioning of functions to components.
  - **Vinarcik (2018), the "elegance equation":** each modeling effort has efficiency, effectiveness
    and elegance factors between 0 and 1. Language, tool and method each contribute, but once the
    tool and language are fixed, **method is the only lever**. **If a system can be described fully
    with n elements, every extra element adds cost and no value.** So write careful methods and style guides.
- **Adoption:**
  - Expect **culture shock** for document- or diagram-minded people. Show outcomes: a generated table
    is filterable and sortable, and a matrix is compact. Big diagrams give an overview but are worse for error-free connection analysis.
  - **SMEs own the content; modelers own turning it into model form.** The modeler's key skill is **listening**.
  - **Show value early:** absorb a hazard-analysis database and trace functions to hazards to
    mitigations; add parametric reliability; auto-calculate cost and reserves instead of using error-prone spreadsheets.
  - MBSE may not suit every project yet. Weigh the project, the team culture and modeler availability.
  - Modelers must **think like SEs** and treat the model as an integrated construct, not a pile of diagrams. Learn from experts, and expect dedicated modelers on large models.
- **Languages:**
  - **SysML** (OMG with INCOSE) works at many abstraction levels, down to pinouts. It is
    customizable and widely supported (Dassault Systèmes, IBM, PTC, and others). Books: *SysML Distilled* (Delligatti 2013), *A Practical Guide to SysML* (Friedenthal, Moore, Steiner 2014).
  - **UAF** (Unified Architecture Framework) for higher-level architecture, because it's built on UML and SysML.
  - "Simpler" languages lack support. **Complex systems need a language of suitable complexity.** SysML 2.0 addresses the 1.x limitations.
- **Tools:**
  - Server-based configuration control and multi-user work, automatic change propagation, and model exchange and **aggregation across vendors**, which keeps interfaces consistent.
  - Validation rules and built-in checks (for example, incompatible ports) give quality "at nearly zero cost" and can remove some reviews. The model must be **trustworthy**.
  - They can **replace dedicated requirements tools**: element names embedded in requirement text update automatically.
  - **Costs:** infrastructure, personnel, licenses, ongoing proficiency, and resistance after earlier failed attempts. Partners and subcontractors need to come along.
  - **Trends:** federated tool ecosystems, cloud tools, a heavy client for modelers with web access for stakeholders, tutorials, user communities, academic licenses, export to tables, XML and REST APIs, **OSLC**, and atomic information exchange.
- **Across the life cycle, in detail:**
  - Concept: use cases and user stories, context, initial architecture and requirements. The INCOSE Model-Based Conceptual Design Working Group develops practices here.
  - Architecture: parametrics, then automated trades and compliance checking.
  - Partners get model sections, and a **master integration model** federates them, with access-rights, security and IP concerns.
  - Synchronization with PLM/PLE and with Jira. Standards such as **AUTOSAR** and **FMI** (co-simulation).
  - **Test architectures** modeled alongside the requirements: a clear "compliant" verdict for each requirement, impact analysis when a test fails, resource-aware test scheduling, and generated compliance matrices.
  - Operations: answer queries with **relevant atomic information**, so users don't need to know the model.
  - Disposal: query for hazardous materials and secure-disposal components, run life-long failure and warranty analysis, and archive the model.
- **SysML examples (§10.5):**
  - **Block definition diagram** of the Apollo spacecraft, with the same data shown as a relation map, a decomposition matrix, and an editable part-property table that cascades changes.
  - **Internal block diagram** of a satellite command and data-handling subsystem, with port types such as a "CAN Bus" defined once and reused.
  - **State machines** for the flight control subsystem and its redundant computers, with every transition's trigger, behavior and guard. Tabular form helps safety analysis of hazardous states.
  - **Parametric diagrams** with reusable constraint blocks, for example a vehicle driveline.

## How we use it
- in [[sye-6490]]: it comes up in chapters 1–3, and Chapter 10 covers it in depth

## Related
- [[context-diagram]] · [[interfaces-and-interactions]] · [[systems-engineering-method]]
