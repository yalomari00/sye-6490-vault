---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, ch22]
aliases: [SSE, security engineering, cyber security, critical functions analysis]
sources: ["raw/docs/OneDrive_1_11-17-2026.zip (chapter 22 Systems Security Engineering.pdf)"]
---
# Systems security engineering (Ch 22)

## In one sentence
**Systems security engineering (SSE)** must be built into the SE process, not added afterward. It
takes a **holistic view** of the system to find what protection the mission needs against threats.

## Details
- **Seven questions** about the system concept, from a security context diagram (Fig. 22.2.1):
  1. **Critical functions:** if one were corrupted or degraded, could the mission still be completed?
  2. **Critical interfaces:** if one failed, what happens to this system and to the systems and organizations that depend on it?
  3. **Access:** is it open or controlled? Can it be bypassed? Can an authorized user in one area reach others? What do **unintentional** wrong commands do?
  4. **Physical protection** of control points, maintenance access and data stores.
  5. **Data state:** safeguards for data **at rest and in transit** (and in use).
  6. **Open-source exposure:** are critical operational details public?
  7. **Critical components:** do they have extra protection, **detection** of malicious activity, **response**, and **recovery** plans?
- **Critical functional analysis:** use functional decomposition, and run operations with
  **degraded functions** at different points in the functional flow, to find the functions whose loss hurts the whole system most.
- Security also covers **people**, such as someone discussing critical information, and **physical** security, not only cyber and data.
- **SSE across the life cycle:** concept, requirements, design and test, through **operations and
  maintenance**, and on to **disposal**.
- **Domains:** defense and security, transportation, agriculture, and any domain that relies on secure communication or interaction.
- **Validation:** coordinate security testing with non-security testing, and work with the whole SE team.

## How we use it
- in [[sye-6490]]: Chapter 22

## Related
- [[system-environment]] (threats) · [[interfaces-and-interactions]] · [[context-diagram]] · [[risk-management]]
