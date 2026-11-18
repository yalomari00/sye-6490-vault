---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch2]
aliases: [system levels, subsystem component subcomponent part, knowledge domains]
sources: [raw/docs/C2.pdf, raw/docs/C2-ocr.md]
---
# Hierarchy of complex systems

## In one sentence
The book models every system as five levels: **system → subsystem → component → subcomponent →
part**. The SE's knowledge runs from the system down to components, the design specialist's from
parts up to components, and the two **overlap at the component level**.

## Details
- Every system is a subsystem of a higher-level system: a telephone substation sits inside the city
  network, which sits inside the national network. The higher levels are called **super-systems** or
  a **system of systems** (see [[system-of-systems]]).
- **What each level is:**
  - **System:** has the properties of an engineered system. It performs a significant useful service
    with only human operators and standard infrastructure (power grid, roads, fuel stations,
    communication lines). Examples: a passenger aircraft, or a PC with its peripherals.
  - **Subsystem:** a major portion that performs a closely related subset of functions. It usually
    spans several disciplines and can't do useful work without its companion subsystems.
  - **Component:** the middle level and the basic **building block** (see [[system-building-blocks]]).
    It often corresponds to a **configuration item (CI)** in government acquisition, and is mostly
    designed or acquired by specialists.
  - **Subcomponent:** performs an **elementary (single) function** and is made of several parts.
  - **Part:** performs no significant function on its own. Parts are mostly standard and bought commercially.
- **Table 2.2.1 examples:**
  - Communications: signal networks, then receivers, then amplifiers, then transformers.
  - Information: databases, then data displays, then CRTs, then LEDs.
  - Material processing: material preparation, then power transfer, then gear trains, then gears.
  - Aerospace: engines, then thrust generators, then rocket nozzles, then seals.
- **SE and specialist domains (Fig. 2.2.1):**
  - The SE goes deeper only when a subcomponent or part is critical, for example in turbines and compressors.
  - The specialist should push back to the SE when a component requirement imposes unusual demands.
- **How deep the SE's knowledge must go:** enough to recognize risks, identify interface requirements
  and do trade-off studies. Not enough to out-design specialists (activity 2.1.1).
- **Adaptive systems:** these change behavior in response to their environment. They are similar to
  agile systems but usually natural, human or social, and include AI and neural networks. Many
  interacting agents produce **emergent** outcomes that are hard to predict from individual interactions.

## How we use it
- in [[sye-6490]]: Chapter 2, §2.1–2.2. Exercises 2.8.1–2.8.3 ask for hierarchies of an air traffic control system, a PC, a car and a power plant.

## Related
- [[system-building-blocks]] · [[system-materialization]] · [[systems-engineering-viewpoint]]
