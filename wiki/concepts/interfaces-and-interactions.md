---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch2]
aliases: [interface management, connectors isolators converters, BIT]
sources: [raw/docs/C2.pdf, raw/docs/C2-ocr.md]
---
# Interfaces and interactions

## In one sentence
**Interfaces** are the boundaries between elements, and **interactions** are the functional effects
that flow across them. Managing them is a central SE theme, because **a large fraction of system
failures happen at interfaces**.

## Details
- **External interfaces** sit at the system boundary and need knowledge of both the system and its
  environment. **Internal interfaces** sit between components, across the responsibility lines
  between specialist engineers.
- **Interface management** has two parts:
  1. Identify and describe the interfaces during concept definition.
  2. Coordinate and control them through development, production and upgrades.
- Networked systems hide interfaces in embedded software and secondary interactions. Rogue software
  and unexpected failures add risk.
- **Functional interactions are carried by physical interfaces.** For example, the driver's hands
  turn the steering wheel to steer the car. In Fig. 2.5.1, a radio-controlled aircraft has 3 degrees
  of aileron per degree of stick.
- **Interface categories:** physical and functional (activity 1.2.2).
- **Maintenance interfaces:** test points and **built-in test (BIT)**, which the SE also defines.
- **Three types of interface element (Table 2.5.1):**

  | Type | Electrical (current) | Mechanical (force) | Hydraulic (fluid) | Human-machine (information) |
  |---|---|---|---|---|
  | Connector | cable, switch | joint, coupling | pipe, valve | display, control panel |
  | Isolator | RF shield, insulator | shock mount, bearing | seal | cover, window |
  | Converter | antenna, A/D converter | gear train | piston, reducing valve, pump | keyboard |

- Other interaction media exist too, such as **thermal** (activity 2.5.1).
- Making or breaking a connection is a design feature, often part of system control. Passive
  conductors such as cables, pipes and levers still need system-level attention.
- **Modularity:** group strongly interacting elements together and keep the interactions between
  groups simple. That makes the system easier to maintain and upgrade.
- [[mbse]] can generate and check interface specifications automatically.

## How we use it
- in [[sye-6490]]: Chapter 2, §2.5. Exercises 2.8.7 and 2.8.11 (the BIT indicators in your car).

## Related
- [[context-diagram]] · [[system-environment]] · [[systems-engineering-method]] (interface definition)
