---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch4]
aliases: [WBS, SEMP, SEP, CPM, IPT, project management]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (Chapter 4 Managing system development.pdf)"]
---
# Managing system development (Ch 4)

## In one sentence
SE and project planning and control both sit inside **project management**. SE owns technical
guidance; planning and control owns program, financial and contract guidance. Resource allocation
and task definition are shared. The SE's main management tools are the **WBS** and the **SEMP**.

## Details
- **Work breakdown structure (WBS):** a hierarchy that divides the total effort into smaller and
  smaller work elements. It is the basis for scheduling, costing, monitoring and cost control.
  Typical top-level elements:
  1. **System product:** develop, produce and integrate the system itself.
  2. **System support (integrated logistic support):** equipment, facilities, services.
  3. **System testing:** starts once component designs are validated.
  4. **Project management:** planning and control.
  5. **Systems engineering:** the SE staff's guiding work.
- **Critical path method (CPM):** builds a network of WBS activities and finds the longest path, which sets the schedule.
- **SEP vs SEMP:**
  - The **SEP** (Systems Engineering Plan) is typical in US government programs. It covers
    requirements, technical approach and metrics.
  - The **SEMP** (Systems Engineering Management Plan) plans how every SE task is carried out and
    defines everyone's roles. It is a **living document** that starts as an outline, and a control
    instrument for comparing planned tasks with completed ones.
  - **SEMP contents:**
    1. Development program planning and control: scheduling, readiness reviews, technical performance measurement.
    2. The SE process: analysis and trade-off strategy, T&E strategy.
    3. Engineering specialty integration: RMA (reliability, maintainability, availability), human factors, and others.
- **Organization:**
  - SE spans disciplines and organizations but adapts to the company's structure.
  - It communicates "what, when and why" to stakeholders and runs technical reviews.
  - Large programs have a system analysis staff and formal **system design teams** (integrated
    product teams). These include support, test and specialty (concurrent engineering) members, and
    sometimes users.
  - The SE keeps those teams focused on the success of the whole.

## How we use it
- in [[sye-6490]]: Chapter 4

## Related
- [[risk-management]] · [[what-is-systems-engineering]] (SE as part of PM) · [[system-life-cycle]]
