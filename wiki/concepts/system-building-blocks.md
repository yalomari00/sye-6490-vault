---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch2]
aliases: [functional elements, component types, signal data material energy]
sources: [raw/docs/C2.pdf, raw/docs/C2-ocr.md]
---
# System building blocks

## In one sentence
At the component level, a system can be described by **4 classes of functional elements** (23
elements) and **6 categories of physical components** (31 component types).

## Details
- **Three media systems operate on:** information, material and energy. Information is split into
  moving information (**signal**) and stored information (**data**), which gives four functional classes:
  1. **Signal:** sense and communicate. Elements: input signal (TV camera), transmit (FM transmitter),
     transduce (radar antenna), receive (radio receiver), process (image processor), output signal.
  2. **Data:** interpret, organize, manipulate. Elements: input data (keyboard), process (CPU),
     control data (OS), control processing (word processor), store (printer, as listed), output data, display.
  3. **Material:** structure and transform. Elements: support (airframe), store (shipping container),
     react (autoclave), form (milling machine), join (welding machine), control position (servo actuator).
  4. **Energy:** power and motion. Elements: generate thrust (turbojet), generate torque (piston
     engine), generate electricity (solar array), control temperature (refrigerator), control motion
     (auto transmission).
- **Selection criteria for each element:**
  - **Significance:** a distinct, significant function.
  - **Singularity:** mostly within one discipline.
  - **Commonality:** found in many system types.
- **Physical components (Table 2.3.2), by design discipline:**
  - **Electronic:** receiver, transmitter, data processor, signal processor, communications processor, special equipment.
  - **Electro-optical:** optical sensor, optical storage, display, high-energy optics, optical power generator.
  - **Electromechanical:** inertial instrument, electric generator, data storage, transducer, data I/O.
  - **Mechanical:** framework, container, material processing machine, material reactor, power transfer device.
  - **Thermomechanical:** rotary engine, jet engine, heating unit, cooling unit, special energy source.
  - **Software:** operating system, application, support software, firmware.
- When functions are implemented, the SE's concerns shift to reliability, form and fit, the
  environment, maintainability, producibility, testability, safety and cost. The product design must
  also keep the functional design intact.
- **Depth varies by domain:** an information-system SE focuses on software and users, while an
  aerospace SE needs a detailed grasp of hardware design.
- **Most common building blocks are found at the component level** (activity 2.3.2).
- **Uses of the model:**
  - Suggests what actions can achieve an operational outcome.
  - Groups functions into subsystems (functional partitioning).
  - Defines interfaces.
  - Helps visualize the physical architecture.
  - Suggests technology alternatives.
  - Gives software people a simple map of the hardware domain.

## How we use it
- in [[sye-6490]]: Chapter 2, §2.3. Exercises 2.8.4 and 2.8.6, and 3.7.8 (an appliance's functions by medium).

## Related
- [[system-hierarchy]] · [[systems-engineering-method]] (functional definition) · [[interfaces-and-interactions]]
