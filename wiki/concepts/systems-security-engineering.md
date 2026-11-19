---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-19
tags: [concept, systems-engineering, ch22]
aliases: [SSE, security engineering, cyber security, critical functions analysis]
sources: [raw/docs/C22.pdf, raw/docs/C22-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (chapter 22 Systems Security Engineering.pdf)"]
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

## Deeper notes (full text)
- **Origins:** DoD, Homeland Security and law enforcement, all needing secure operations and sensitive data.
  - **MIL-HDBK-1785 definition:** an element of SE that applies scientific and engineering principles to **identify security vulnerabilities and minimize or contain the risks**, using mathematical, physical and related disciplines to specify, predict and evaluate vulnerability to threats.
  - Broader definitions add preventing misuse, and protecting data, processes, technology and IP.
- **The SSE engineer:**
  - Takes a holistic, multi-perspective view.
  - Produces early SE artifacts on the same schedule as the rest of the team.
  - Runs **security trade-offs** for leadership. Security can de-optimize efficiency and add access constraints, reduce design flexibility, and impose testing and operational constraints.
- **Motivation:**
  - Threats attack directly through the system and its interfaces, or indirectly by **contaminating the supply chain** during development, with dormant faults triggered at critical moments.
  - **DoD's three drivers:** reliance on commercial technology, supply-chain susceptibility, growing complexity and interconnection.
  - **Non-defense:** cars with **over 150 million lines of code** and links to maintenance and marketing; automated systems that talk to networks without humans; **voice and mind activation** as abuse targets; healthcare and finance data integrity and privacy.
  - Adversaries are highly competent and exploit small weaknesses, and complexity itself increases vulnerability. **Asymmetric threats** call for life-cycle defenses integrated into operational systems, with privacy and resilience.
- **Detail behind the seven questions:**
  - **Critical functional analysis:** functional decomposition, plus degraded-function runs at different phases of the functional flow, to find what to protect or harden.
  - **Critical interfaces:** sequence diagrams reveal critical junctures of external dependency. **SysML queries** (for example, every use of a signal, or every interface it travels over) are shown as tables or matrices. Consider alternate interfaces or sources based on criticality and trust. Know how the system and its operators react to correct vs incorrect data.
  - **Access:** the **insider threat**, not just outsiders. Examine every role (operators, maintainers, testers, management), apply **role-based access**, and watch for **lateral movement** from an authorized entry point. **Red teams** find hidden access.
  - **Physical security:** data centers, terminals, maintenance ports. Areas inside a security perimeter are often left unlocked on the assumption the outer barrier is enough. Work with the **physical security officer**, including at partner sites.
  - **Data:** **at rest** (databases, warehouses, archives, tapes, backups), **in transit** (network security, data protection, encryption), **in use** at endpoints (strong authentication, identity management, permissions). Plus training and continuous monitoring.
  - **Open-source exposure:** "need to know". Seemingly unrelated details, such as upcoming tests or growing dependence on another organization's services, give adversaries alternate paths. Red teams do **OSINT** on the web and forums.
  - **NIST Cybersecurity Framework (CSF), as the text gives it:** **identify** critical nodes, **protect** them, **detect** malicious activity, **defend** (repel), **recover** to acceptable operations.
- **SSE across the life cycle (Fig. 22.3.1):** requirements, security functions and design, architecture, integration, then security testing at installation and test.
  - **Requirements:** from normal operations, from "what could go wrong" (red teams, deliberate and accidental operator errors), from other systems that were attacked or failed, and from **threat evolution**.
  - **Design and integration:** appliances, applications, training and skills. Walk use cases to see how the security parts interact with software, hardware and users, and trade against other design decisions.
  - **Testing:** coordinate security and non-security tests to avoid duplication and maximize coverage. Use a realistic red team. Check that **users keep situational awareness** and understand system status while compromised. That's hard if status isn't visibly shown, and activity 22.3.x marks "testing designed to hide system status" as wrong.
  - **Supply chain in sustainment:** faulty spares and updates, dormant faults. Check during maintenance and upgrades.
  - **Operations and maintenance:** operational security for deployment plans and tactics; physical security of the system, facilities and people, including third-party and foreign support; review public releases.
  - **Disposal:** clear or destroy memory; protect components that reveal intelligence or trade secrets; secure documentation; **debrief personnel**.
- **Domains:**
  - **Defense:** protect formulas and unique capabilities, keep intruders out and insiders from leaking, mind partner nations.
  - **Transportation:** safe and efficient public transit despite operator or passenger attempts to make it fail, and compliance with social and technical rules.
  - **Agriculture:** operator and product safety, fertilizer and chemical contact with food, regulations.
  - **Critical infrastructure:** work with government, users and regulators.
- **Skills:** external connections (permissions, access control, allow and deny rulesets) and internal processes, so malicious logic isn't triggered.
  - Security checks can **slow time-sensitive processing**, so allocate them judiciously.
  - Verify that controls don't degrade operations.
  - Plan **patching** for systems that run continuously, with portfolio-wide regular updates.
- **SSE interfaces with the team (Table 22.1):**
  - **Lead SE:** gives technical development direction and constraints; gets status and the SSE design.
  - **Design engineer:** gives design constraints; gets the SSE design and specs.
  - **Test engineer:** gives test status; gets SSE test plans and results.
  - **Software engineer:** gives software interoperability; gets SSE software tests.
  - **Customer representative:** gives requirements feedback; gets elicitation of SSE requirements.

## How we use it
- in [[sye-6490]]: Chapter 22

## Related
- [[system-environment]] (threats) · [[interfaces-and-interactions]] · [[context-diagram]] · [[risk-management]]
