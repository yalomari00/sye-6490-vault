---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch14]
aliases: [software SE, software life cycle, OOAD, UML, CMMI, embedded vs software-intensive]
sources: [raw/docs/C14.pdf, raw/docs/C14-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 14 Software Systems Engineering.pdf)"]
---
# Software systems engineering (Ch 14)

## In one sentence
Software now carries most critical functions, and it differs from hardware in ways that make its
interfaces, testing and change control **harder**. SE has to adapt its life cycles, design methods and management to it.

## Details
- **Three kinds of software-dominated system:**
  - **Software-embedded:** mostly hardware, with software controlling it. Vehicles, spacecraft, robotics, military systems.
  - **Software-intensive:** computers and networks where software does almost everything. Finance, airline reservations, inventory.
  - **Data-intensive computing:** large computational centers. Weather prediction, nuclear effects, decryption.
- **How software differs from hardware:**
  - Its structural units vary almost without limit, and few components recur.
  - It is given the most critical functions.
  - Its interfaces are more numerous, deeper and less visible.
  - Its size and functionality have almost no inherent limit, and it is easy to change.
  - A small change can need extensive retesting.
  - It often fails abruptly, without warning.
- **Four basic software life-cycle models:**
  1. **Linear:** sequential steps, with feedback.
  2. **Incremental:** repeated cycles that add capability until the final increment.
  3. **Evolutionary:** early increments exist for experimentation and demonstration, and later ones learn from them.
  4. **Agile:** the steps combined iteratively.
- **Requirements:**
  - For **embedded** software, requirements are set at the system level and verified by the software developers.
  - For **intensive** software, they are set closely with users, verified by **rapid prototyping**, and shouldn't overstrain extensibility.
  - Steps: elicitation, analysis and negotiation, documentation, validation.
- **Design methods:**
  - **Structured analysis and design:** functional decomposition, with modules as the units, top-down.
  - **OOAD** (object-oriented analysis and design): classes and objects that encapsulate data and operations, developed iteratively.
  - Also robustness analysis, and hybrids of the two.
  - **UML** supports all of OO development with 13 diagram types and is the industry standard.
- **Coding:** source code goes through unit tests. Choose the language for the software type,
  compiler support, design method and available staff.
  - **Exploratory prototypes** are thrown away. **Evolutionary prototypes** are built on, so quality must be built in from the start.
- **Human-computer interfaces are critical** in software-intensive systems.
- **Integration and test:** many more test paths and interfaces than hardware, special diagnostic
  test points, end-to-end tests, and **alpha and beta** testing with customers.
- **Management:**
  - **Configuration management (CM) is critical**, because software is complex and changes often.
  - **CMMI** (Capability Maturity Model Integration) defines 6 capability levels and 5 maturity
    levels, with key process areas (KPAs), to assess an organization's SE and software capability.

## Deeper notes (full text)
- **Terms:** **Winston Royce**, father of the waterfall chart, coined "software systems engineering".
  The software community adopted "software engineering" instead, and the old term came back in the 2000s.
  - **Software engineering** develops and delivers software products.
  - **Software systems engineering** applies SE principles to software that implements a larger system's functions. This chapter excludes stand-alone commercial applications.
  - Ideas flowed both ways, for example object-oriented SE (OOSE).
- **Software has three parts:** instructions (code), data structures, documentation. **Abstraction is the most fundamental difference from hardware.**
- **Software as "just another design discipline"** (IEEE Vee, Fig. 14.3.1) creates independence and puts schedules out of balance. **Plan software strategy early, during system design and architecting.**
- **Computers are standardized**, so application-specific processing lives in software. That's why software dominates growing systems.
  - Layered software hierarchy with the user interface wrapped around it (Fig. 14.3.2).
  - Today it runs across **multi-tier networked architectures** (three-tier, thin client) on heterogeneous platforms.
  - SE must include software engineering as an **integral discipline**.
- **Types of software:** system (OS, network manager), embedded (GUI, navigation), application (business). Also engineering and scientific (simulation, CAD), product-line (office suites), web-based, and AI (robotics, expert systems, pattern recognition, games).
- **Software-dominated systems (Table 14.4.2):**
  - **Embedded:** automate subsystems for speed and accuracy. Algorithmic, with sensor inputs, **real-time** processing, outputs as actions. Air traffic control, weapons, navigation. Run continuously on micro or mini processors, built as components from flowed-down requirements.
  - **Intensive:** manipulate information for decisions. **Transactional**, objects, GUI and networking, intermittent. Banking, reservations, the web. Engineer them as software from the start, around databases.
  - **Data-intensive:** solve problems by computation, scheduled, on supercomputers. Weather, nuclear effects, M&S. Usually one-of-a-kind.
- **Hardware vs software (Table 14.4.3):**
  - Hardware is built from standard parts. Software has endless combinations and few reusable blocks; exceptions are library functions and **COTS GUI components**.
  - Software interfaces are less visible, deeper and more numerous, which makes modularity hard.
  - No inherent functional limit, so software gets the most critical, nonstandard operations.
  - No size limit, so enormous custom complexity.
  - Changes are **deceptively easy but risky**, and one change can require retesting the whole system.
  - Software is digital and discontinuous, so it **fails abruptly**, while hardware usually yields first.
  - Ignoring these differences has caused spectacular program failures.
- **Software process steps,** compared with the SE method: analysis, design (architectural and procedural, sometimes preliminary and detailed), coding and unit test (implementation), test (integration and system).
  - Embedded software has **no production step**, only its processors.
  - It is deceptively complex for its size, so it needs special risk-reduction measures.
- **Life-cycle models:**
  - **Waterfall** (sequential, with feedback). Table 14.5.1 maps it onto the SE phases:
    - Needs analysis and concept exploration: analysis.
    - Concept definition and advanced development: design (and prototype).
    - Engineering design: coding.
    - Integration and evaluation: integration and system test.
    - Production: nothing.
    - Rarely used pure today, but its principles persist.
  - **Incremental:** repeated passes with lighter analysis and design in later increments, released as **builds** that may retire older ones. **RAD** (rapid application development) has very short cycles and reuses components, suited to small business apps racing the market.
  - **Evolutionary:** prototypes refine requirements or reduce risk, built without formal quality. **Spiral**: start at the center and expand.
    - **Plan to dispose of the prototypes.** Customers often declare a prototype "good enough" and deploy it, then problems follow.
    - **Concurrent development model:** modules carry state tags (awaiting development, under development, under review, and so on) with formal transition criteria, and teams pull work push/pull style.
  - **Agile:** for **under 30–50 people**, fuzzy requirements and a **committed customer**, or the risk is high.
    - **Fowler's postulates:** requirements and priorities will change; design and construction should be integrated; analysis, design, build and test can't be predicted precisely.
    - **Variants:** ASD (speculate, collaborate, learn); **XP** (plan, design, code, test, with **user stories**); **Scrum** (~30-day cycles, strong teaming); feature-driven development (~2-week feature increments); the Crystal family.
    - Iterations are **built on, not thrown away**, so quality is required.
    - Activity 14.5.2: use agile when **design, implementation and test can't be planned precisely**, not to skip requirements or because of schedule pressure.
  - Specialized models such as component-based and aspect-oriented exist but aren't covered.
- **Upgrades:** often done by people other than the original developers, so SE must control requirements, interfaces, modularity and testing.
  - **Legacy languages:** billions of lines can't run on modern processors. Rewriting is prohibitively expensive and translation isn't common practice, so obsolete systems stay alive with shrinking pools of programmers.
- **Concept development (§14.6):**
  - Automating human or hardware work needs market analysis: penetration, psychology, trials, investment.
  - **In software almost anything seems feasible**, which invites complexity and over-ambitious requirements.
  - **Embedded:** requirements are allocated to **CSCIs** (computer software configuration items). They're often written by SEs who don't know software, such as a big dynamic range at high precision that strains computing speed. The software team must analyze them, and software engineers should take part in top-level requirements.
  - **Intensive:** software matters at the top level. Customers have unrealistic expectations and are poor sources, so requirements are fluid, which is why prototyping, RAD and evolutionary development are used.
  - **Hierarchy:** user needs, then features, then functional and performance requirements, then specifications.
  - **Process:**
    - Elicitation bridges the language barrier with interviews, surveys, observation, prototypes.
    - Analysis and negotiation check necessity, consistency, completeness, feasibility, then business-goal fit, ambiguity, testability, technology needs and design constraints.
    - Documentation.
    - **Validation looks at the whole set against needs** (activity 14.6.1) through prototypes, models, reviews, manuals, inspection and test-case development.
  - **Use cases:** stories of actors interacting with the system. They bridge the language gap; keep them to the ones that drive design.
  - List every **external interface** with its input and output handling requirements.
  - **Partition for modularity.** Software lacks discipline-based partitioning, so use subdisciplines or network structure.
    - COTS mostly for low-complexity information systems.
    - **Common objects** (Microsoft **DCOM**, OMG **CORBA**) are only a small fraction; most software is unique.
    - **Tight binding (cohesion) inside modules, loose coupling between them**, ideally with simple, one-directional data flows.
  - **Structured analysis** (top-down, procedures and functions):
    - FFBD (control flow and summing gates).
    - **DFD:** bubbles, labeled data flows, parallel-line data stores, external rectangles. Level 0 is a context diagram.
    - **ERD:** entities, relationships in diamonds; used for databases.
    - **STD:** states, events and transitions.
    - **Data dictionary**, and a function call tree.
  - **OOAD** (bottom-up): **classes** encapsulate data and methods, with **inheritance**; objects are instances. Classes group into packages or subsystems. Strong for transactional systems, weaker for algorithmic ones.
    - **Weakness:** it doesn't follow SE's hierarchical decomposition and tends toward a "flat" structure. Use cases help at the top.
    - **UML** is the only standardized, widely supported software modeling language, with tool databases checked for completeness and consistency, code generation to C++ or Java headers, and some reverse engineering.
  - **Robustness analysis (Jacobson):** boundary objects (to actors), entity objects (data and services), control objects (coordination), drawn per use case (library checkout example), then converted into class and sequence diagrams. A good introduction to OOAD for SEs.
  - **FCD:** a hybrid of top-down functional decomposition with objects added at each level, and UML classes after the first few levels. Proven on large systems.
- **Coding (§14.7):**
  - **Building blocks:** module or package, class (attributes and methods), function or procedure and library utilities, **control structures** (sequence, if-then-else, do-while or until loops, case), instructions, key words and names, plus data structures (records, arrays, linked lists).
  - **PDL** ("structured English") represents structured designs; UML tools turn OO designs into code skeletons.
  - **Language choice:** the application comes first, then staff skills. It affects maintainability, portability and readability.
    - Table 14.7.1: Ada 95 (military embedded, largely replaced by C++), C, C++, COBOL (legacy business), FORTRAN (computation), Java (platform-independent), Visual Basic (GUIs), assembly (hardware control and drivers).
    - **4GLs:** proprietary, database and SQL based, close to the domain language, interactive form building; fast but not portable.
    - Special-purpose: Smalltalk, LISP and Prolog (AI and expert systems), Perl, HTML, XML, PHP.
  - **Tools:** editors (enforce style), symbolic or numeric debuggers, compilers (find syntax errors; watch standards and portability), linkers and loaders (mixed-language builds).
  - **Prototyping is more common in software:** fuzzy requirements, unproven function, and no "bending metal".
    - **Exploratory prototypes** are conceptual, virtual and discarded. **Evolutionary prototypes** are programmed, operational, a foundation, and need a disciplined process.
    - **Test-environment realism** decides whether the prototype tells you anything.
  - **Product design:** there's no production or environmental packaging, but maintainability is critical and swap-out repair doesn't work. No "software production engineer" exists, so designers must build in usability and maintainability, and often fall short.
  - **User interfaces:**
    - **Menus:** easy to learn, but slow.
    - **Commands:** fast and flexible, but long training and error-prone.
    - **Object manipulation / GUI:** visual and intuitive; the danger is endless optimization.
    - **Touch:** simple, but easy to make errors.
    - Emerging: **voice** (fixed vocabularies), **visual interactive simulation** (VIS, from VIM), **VR**.
  - **Unit testing** is **white box**: deliberately exercise control structures, interfaces and timing. Test equipment is mostly software but still needs planning. Choosing test cases needs SE judgment. Document errors and decide which tests to repeat.
- **Integration and test (§14.8):**
  - **The most valuable test finds a new error**; passing may just mean that case happened to work.
  - **Verification** = built it right (to the spec). **Validation** = built the right thing (meets user needs).
  - **Why software testing is harder:** path explosion, invisible interfaces, abstract designs, frequent changes requiring retests, and catastrophic failures that block diagnosis.
  - **Integration:** top-down from the main control module, or bottom-up from atomic modules.
  - **Regression testing** re-runs selected tests after each addition. It's needed more often for software but can grow unmanageable, so choose carefully.
  - **System tests:** recovery, security, stress (abnormal inputs and rates), performance.
  - **Validation tests:** scenarios. When results deviate, check the **test equipment** first, then decide between a fix and a waiver.
  - **Black box** tests (input-output transfer function) complement white box and catch interface, function, initialization and performance errors.
  - **Alpha testing** is at the developer's site, often by customer staff. **Beta testing** is at the customer's site without the developer.
- **Management (§14.9):**
  - Tools: **CASE** (graphical design, standardization), requirements management tools, metrics tools, integrated suites.
  - **Strict software CM is the most critical activity** after engineering development starts, for six reasons: abstraction, deep interfaces, propagating changes, full retests, abrupt failures, deceptively easy changes.
  - **CMM, then CMMI** (SEI). It now covers development, services, and acquisition, and is a process improvement method for **organizations, not projects**.
    - **Capability levels:** 0 incomplete, 1 performed, 2 managed, 3 defined, 4 quantitatively managed, 5 optimizing.
    - **Maturity levels:** 1 initial (ad hoc), 2 managed, 3 defined (org-wide standard processes, tailored), 4 quantitatively managed, 5 optimizing (common causes of variation).
    - **DoD requires CMMI level 3** for major acquisitions. Getting there often takes over a year.
    - **KPAs:** level 2 requirements management and CM are SE; planning, tracking and subcontracts are PM. Level 3 product engineering, intergroup coordination and peer reviews concern SEs. Higher levels are about process improvement.
  - **Metrics:** project (requirements stability, planning, schedule), process, technical (convoluted, poorly modular, hard-to-test, under-commented code), operator satisfaction.
    - **Rules:** every metric's purpose is understood; metrics fit the project; results are used by the project; **never used to threaten or appraise individuals**; give new metrics a transition period.
  - **Trends:** process standards cut failure rates on large projects while agile suits small fuzzy ones; better IDEs; integrated CASE with traceability; component reuse (GUIs, transactional); **design patterns** (creational, structural, behavioral), not yet widely adopted; and above all, applying SE principles to software.
  - **NDIA (2006) top software issues:**
    - Requirements not consistently quantified.
    - SE decisions made without full software input.
    - Not enough software expertise.
    - Traditional verification too costly at scale.
    - Predictable, safe, secure execution in distributed environments at risk, with cyber concerns.
    - COTS/NDI (non-developmental items) life-cycle issues.
  - **Automotive trends:** connectivity (third-party parts, over-the-air updates), autonomy, electrification, mobility services (Burkacky 2018); more safety and infotainment software and a shift from OEMs to third-party suppliers (Staron 2017).
  - **Defense and space:** the KC-46A tanker uses waterfall plus iterative; SpaceX uses agile Scrum; Tomahawk upgrades use 2-week sprints.

## How we use it
- in [[sye-6490]]: Chapter 14

## Related
- [[system-life-cycle]] (software life cycles) · [[engineering-design]] (CM) · [[mbse]] (UML and SysML) · [[interfaces-and-interactions]]
