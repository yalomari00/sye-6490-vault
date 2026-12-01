---
type: schema
updated: 2026-11-17
---
# Agent Vault — Operating Manual (read me first)

This vault is the **shared long-term memory** for every AI agent the user works with
(Claude Code, Claude Desktop, Codex, Cursor, Gemini, …) and the reference for every project.
It follows the **Karpathy "LLM Wiki" pattern**: agents don't re-derive knowledge from scratch
each session — they *compile* it once into a persistent, interlinked wiki and keep it current.

Vault root: the root folder of this repository (`sye-6490-vault`), wherever it is cloned. All paths in this file are relative to it.
The user reads this vault in **Obsidian**, so everything you write must be clean, linked Markdown.

---

## 1. The three layers

| Layer | Path | Who writes | Rule |
|---|---|---|---|
| **Raw sources** | `raw/` | Hooks (auto-capture) and the user | **Immutable.** Never edit or delete. Only add. |
| **Wiki** | `wiki/`, `index.md`, `log.md` | Agents | Agents own this. Keep it accurate, linked, current. |
| **Schema** | `AGENTS.md` (this file), `templates/` | User + agents (with user's OK) | Changes to the rules need the user's approval. |

```
sye-6490-vault/
├── AGENTS.md            ← this manual (CLAUDE.md just points here)
├── index.md             ← catalog of every wiki page, one line each. READ FIRST.
├── log.md               ← append-only timeline of everything agents did
├── raw/
│   ├── sessions/        ← auto-captured session transcripts (by hooks) YYYY-MM/
│   ├── docs/            ← articles, specs, PDFs, notes the user drops in
│   └── assets/          ← images / attachments
├── wiki/
│   ├── user-profile.md  ← who the user is, preferences, how they like to work
│   ├── projects/        ← one page per project (the hub for everything about it)
│   ├── decisions/       ← one page per significant decision (ADR style)
│   ├── concepts/        ← reusable knowledge, patterns, how-tos
│   ├── lessons/         ← mistakes, gotchas, what worked / didn't
│   ├── people/          ← collaborators, clients, contacts (work context only)
│   ├── tools/           ← tools, services, APIs, accounts setup (NO secrets)
│   └── handoffs/        ← handoff notes between sessions/agents
├── templates/           ← page templates — copy their structure
└── _system/             ← hook scripts and bootstrap snippets (don't edit casually)
```

---

## 2. HARD RULES (non-negotiable)

**R1 — Read before you work.** At the start of any task touching a project: read `index.md`,
then that project's page in `wiki/projects/` and its latest handoff (if any). Do **not** read the
whole vault — navigate via `index.md` and links. If no project page exists and the work is
non-trivial, create one from `templates/project.md`.

**R2 — Log after every project / milestone.** When you finish a project, a feature, a fix, or
any meaningful chunk of work, before you tell the user you're done:
1. Update the project page (Status, what changed, Next steps, `updated:` date).
2. Create/update `decisions/`, `lessons/`, `concepts/`, `tools/` pages for anything durable learned.
3. Append an entry to `log.md` (format in §4).
4. Add any new page to `index.md`.

**R3 — Handoffs.** Before handing work to another session, agent, sub-agent, or the user
("continue later", "pick this up in a new session"), write a handoff note in `wiki/handoffs/`
from `templates/handoff.md`, link it from the project page, and log it.

**R4 — Before compaction / when context is getting long.** Checkpoint *proactively*: when a
session is long or you sense compaction is near, write the current state (done / in progress /
next / gotchas) to the project page and log a `checkpoint` entry. Hooks also auto-save the raw
transcript to `raw/sessions/` on compaction and on session end — after a compaction, check that
the project page reflects everything before continuing.

**R5 — Learn the user.** When the user states or reveals a durable preference (style, tools,
naming, workflow, likes/dislikes), update `wiki/user-profile.md`. Correct it when it's wrong.

**R6 — No secrets, ever.** Never write passwords, API keys, tokens, card/bank numbers, ID numbers,
or private credentials anywhere in the vault. Write *where* a secret lives ("in `.env` of repo X",
"in 1Password item Y"), never the value.

**R7 — Never destroy.** Don't delete wiki pages. Mark them `status: archived` or
`status: superseded` with a link to the replacement. Never edit `raw/`.

**R8 — Link everything.** Every wiki page links to at least one other page (usually its project)
and is listed in `index.md`. Use `[[page-name]]` wikilinks. Linking to a page that doesn't exist
yet is fine — it marks something worth writing.

**R9 — Truth over tidiness.** If new info contradicts a page, update the page and note the change
(`> Updated 2026-10-25: previously X, now Y because Z`). Don't leave contradictions.

**R10 — Be concise and specific.** Pages are references, not essays. Concrete paths, commands,
versions, dates (absolute: `2026-10-25`, never "yesterday"). Re-read a page right before editing it
(other agents may have changed it).

What needs logging: anything that changed files, made a decision, produced a deliverable, or
taught something reusable. Pure one-off Q&A with nothing durable can skip logging.

---

## 3. Operations (the Karpathy loop)

### Ingest — turn raw into wiki
Triggered by: end of work (R2), a new file in `raw/docs/`, or un-ingested captures in
`raw/sessions/` (frontmatter `ingested: false`).
1. Read the source. 2. Decide which pages it touches (often 5–15). 3. Update/create those pages.
4. Update `index.md`. 5. Append to `log.md`. 6. For session captures, set `ingested: true`.

### Query — answer from the vault
Read `index.md` → open relevant pages → follow links → answer with citations (`[[page]]`).
If the answer was valuable and non-obvious, **file it back** as a `concepts/` page.

### Lint — keep it healthy (when asked, or every ~10 sessions)
Look for: contradictions, stale `status: active` projects, orphan pages (no inbound links),
pages missing from `index.md`, missing pages that are linked often, duplicate pages to merge.
Log the result as a `lint` entry.

---

## 4. Formats

### `log.md` entry (append at the bottom, never rewrite old entries)
```
## [2026-10-25 14:30] <op> | <project> | <short title>
- agent: claude-code | claude-desktop | codex | cursor | gemini | other
- what: one or two lines of what happened
- pages: [[page-a]], [[page-b]]
```
`<op>` is one of: `log`, `ingest`, `decision`, `handoff`, `checkpoint`, `lint`, `query`, `setup`.
Greppable: `grep "^## \[" log.md | tail -20` shows recent activity.

### Page frontmatter (every wiki page)
```yaml
---
type: project | decision | concept | lesson | person | tool | handoff | profile
status: active | paused | done | archived | superseded
created: 2026-10-25
updated: 2026-11-17
tags: [ ]
aliases: [ ]
sources: [ ]        # raw files or URLs this page is based on
---
```

### Naming
- Files: `kebab-case.md`. Projects: `wiki/projects/<project-name>.md`.
- Decisions: `wiki/decisions/YYYY-MM-DD-<slug>.md`. Handoffs: `wiki/handoffs/YYYY-MM-DD-<project>-<slug>.md`.
- Wikilinks use the filename without `.md`: `[[agent-vault]]`.

### `index.md`
One line per page under its category: `- [[page-name]] — one-line summary (status)`.

---

## 5. Multi-agent etiquette
- Several agents may use the vault at once. Re-read before editing; make small, targeted edits;
  append to `log.md` in a single write.
- Sign log entries with your agent name.
- Hooks auto-commit the vault to git on session end, so history is recoverable
  (`git log` from the repository root).
