---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch14]
aliases: [software SE, software life cycle, OOAD, UML, CMMI, embedded vs software-intensive]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 14 Software Systems Engineering.pdf)"]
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

## How we use it
- in [[sye-6490]]: Chapter 14

## Related
- [[system-life-cycle]] (software life cycles) · [[engineering-design]] (CM) · [[mbse]] (UML and SysML) · [[interfaces-and-interactions]]
