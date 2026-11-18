---
type: concept
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [concept, systems-engineering, mbse, sysml, ch10]
aliases: [MBSE, model-based systems engineering, SysML, DISE]
sources: [raw/docs/C1.pdf, raw/docs/C1-ocr.md, raw/docs/C2.pdf, raw/docs/C2-ocr.md, raw/docs/C3.pdf, raw/docs/C3-ocr.md, "raw/docs/OneDrive_1_11-17-2026.zip (Chapter 10 Model Based Systems engineering (MBSE).pdf)"]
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

## How we use it
- in [[sye-6490]]: it comes up in chapters 1–3, and Chapter 10 covers it in depth

## Related
- [[context-diagram]] · [[interfaces-and-interactions]] · [[systems-engineering-method]]
