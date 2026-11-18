---
type: system
updated: 2026-11-17
---
# Agent bootstrap snippets

Paste the block below into any agent's global or user rules so it uses the vault.
- **Claude Code**: not set up yet: `C:\Users\yalom\.claude\CLAUDE.md` still points to the original AgentVault; paste the block there to switch
- **Codex CLI**: not set up yet: `C:\Users\yalom\.codex\AGENTS.md` still points to the original AgentVault; paste the block there to switch
- **Gemini CLI**: not set up yet: `C:\Users\yalom\.gemini\GEMINI.md` still points to the original AgentVault; paste the block there to switch
- **Cursor**: Settings → Rules → **User Rules** → paste the block
- **Claude Desktop / claude.ai**: Settings → Profile → **"What personal preferences should Claude consider"** → paste the block (Claude Desktop reads and writes files through the `agent-vault` connector)
- **Anything else** (Windsurf, Cline, Copilot…): its global rules / custom instructions

```text
SHARED MEMORY — Agent Vault
I keep one long-term memory for all my AI agents at C:/Users/yalom/Documents/AgentVault3 (an Obsidian vault in the Karpathy "LLM wiki" style). Its full rules are in AGENTS.md at the vault root. Read them before your first write.
HARD RULES:
1) Before non-trivial work, read index.md, then the relevant wiki/projects/<project>.md, its latest handoff, and wiki/user-profile.md. Don't read the whole vault.
2) After every project or milestone, before saying you're done: update the project page (status, next steps), add pages in wiki/decisions, wiki/lessons, or wiki/concepts for anything durable, append an entry to the bottom of log.md ("## [YYYY-MM-DD HH:MM] <op> | <project> | <title>" plus agent/what/pages lines), and update index.md.
3) Before handing work to another agent or session, write wiki/handoffs/YYYY-MM-DD-<project>-<slug>.md from templates/handoff.md.
4) In long conversations, checkpoint to the vault before context runs out.
5) Record my durable preferences in wiki/user-profile.md.
6) Never write secrets into the vault. Never edit raw/. Never delete pages (mark them archived).
If you can't access files, give me the exact Markdown to paste instead.
```
