#!/usr/bin/env node
// Agent Vault hook for Claude Code. One script, dispatched by event name:
//   precompact   -> capture transcript to raw/sessions
//   sessionstart -> after compact/resume, remind the agent to re-sync with the vault
//   stop         -> block once if lots of work happened without a vault write
//   sessionend   -> capture transcript, git-commit the vault
// It must never break a session: every failure is swallowed and logged to _system/state.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const STATE = path.join(VAULT, '_system', 'state');
const EDIT_TOOLS = new Set(['Edit', 'Write', 'MultiEdit', 'NotebookEdit']);
const STOP_THRESHOLD = 3;

const norm = (p) => String(p || '').replace(/\\/g, '/').toLowerCase();
const VAULT_N = norm(VAULT);
const inVault = (p) => norm(p).startsWith(VAULT_N);

function logError(err) {
  try {
    fs.mkdirSync(STATE, { recursive: true });
    fs.appendFileSync(path.join(STATE, 'hook-errors.log'), `[${new Date().toISOString()}] ${err?.stack || err}\n`);
  } catch {}
}

function readStdin() {
  try { return JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { return {}; }
}

function readTranscript(p) {
  if (!p || !fs.existsSync(p)) return [];
  return fs.readFileSync(p, 'utf8').split('\n').filter(Boolean).map((l) => {
    try { return JSON.parse(l); } catch { return null; }
  }).filter(Boolean);
}

const blocks = (e) => {
  const c = e?.message?.content;
  if (typeof c === 'string') return [{ type: 'text', text: c }];
  return Array.isArray(c) ? c : [];
};

const clean = (t) => String(t || '')
  .replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '')
  .replace(/<(local-command-stdout|command-message|command-args)>[\s\S]*?<\/\1>/g, '')
  .trim();

const pad = (n) => String(n).padStart(2, '0');
const localDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const localTime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

const clip = (t, n) => (t.length > n ? t.slice(0, n) + ' …[truncated]' : t);

function toolSummary(b) {
  const i = b.input || {};
  const target = i.file_path || i.path || i.url || i.pattern || i.command || i.description || '';
  return `→ **${b.name}** ${clip(String(target).replace(/\s+/g, ' '), 160)}`;
}

// ---------- capture ----------
function capture(input, trigger) {
  const entries = readTranscript(input.transcript_path).filter((e) => !e.isSidechain);
  const turns = [];
  let userPrompts = 0;
  for (const e of entries) {
    if (e.type !== 'user' && e.type !== 'assistant') continue;
    if (e.isCompactSummary) { turns.push('\n---\n*[context compacted here]*\n---\n'); continue; }
    if (e.isMeta) continue;
    const ts = e.timestamp ? localTime(new Date(e.timestamp)) : '';
    for (const b of blocks(e)) {
      if (b.type === 'text') {
        const t = clean(b.text);
        if (!t) continue;
        if (e.type === 'user') userPrompts++;
        turns.push(`### ${e.type === 'user' ? '🧑 User' : '🤖 Agent'} ${ts}\n${clip(t, e.type === 'user' ? 4000 : 2500)}\n`);
      } else if (b.type === 'tool_use') {
        turns.push(toolSummary(b));
      }
    }
  }
  if (userPrompts === 0) return null;

  const sid = String(input.session_id || 'unknown').slice(0, 8);
  const cwd = input.cwd || entries.find((e) => e.cwd)?.cwd || '';
  const project = path.basename(cwd || 'unknown').replace(/[^\w.-]+/g, '-').toLowerCase();
  const first = entries.find((e) => e.timestamp)?.timestamp || new Date().toISOString();
  const day = localDay(new Date(first));
  const dir = path.join(VAULT, 'raw', 'sessions', day.slice(0, 7));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${day}_${project}_${sid}.md`);
  const md = [
    '---',
    'type: raw-session',
    'ingested: false',
    `session_id: ${input.session_id || ''}`,
    `project_dir: "${norm(cwd)}"`,
    `started: ${first}`,
    `captured: ${new Date().toISOString()}`,
    `trigger: ${trigger}`,
    'agent: claude-code',
    '---',
    `# Session ${day} · ${project} · ${sid}`,
    '> Auto-captured by the vault hook. Raw source: do not edit. Ingest into the wiki per [[AGENTS]].',
    '',
    turns.join('\n'),
    '',
  ].join('\n');
  fs.writeFileSync(file, md, 'utf8');
  return file;
}

function gitCommit(msg) {
  try {
    if (!fs.existsSync(path.join(VAULT, '.git'))) return;
    execFileSync('git', ['-C', VAULT, 'add', '-A'], { stdio: 'ignore', timeout: 15000 });
    execFileSync('git', ['-C', VAULT, 'commit', '-q', '-m', msg], { stdio: 'ignore', timeout: 15000 });
  } catch {} // nothing to commit, or a lock held by a concurrent agent
}

// ---------- stop check ----------
function stopCheck(input) {
  if (input.stop_hook_active) return;
  const entries = readTranscript(input.transcript_path).filter((e) => !e.isSidechain);
  let outsideEdits = 0;
  for (const e of entries) {
    if (e.type !== 'assistant') continue;
    for (const b of blocks(e)) {
      if (b.type !== 'tool_use') continue;
      const i = b.input || {};
      const touchesVault =
        (EDIT_TOOLS.has(b.name) && inVault(i.file_path || i.notebook_path)) ||
        ((b.name === 'Bash' || b.name === 'PowerShell') && /agentvault/i.test(String(i.command || '')) && /log\.md|>>|Add-Content|Set-Content|Out-File|tee/i.test(String(i.command || '')));
      if (touchesVault) outsideEdits = 0;
      else if (EDIT_TOOLS.has(b.name)) outsideEdits++;
    }
  }
  if (outsideEdits < STOP_THRESHOLD) return;

  // Only nag once per batch of edits.
  fs.mkdirSync(STATE, { recursive: true });
  const marker = path.join(STATE, `stop-${String(input.session_id || 'x').slice(0, 36)}.txt`);
  const last = fs.existsSync(marker) ? Number(fs.readFileSync(marker, 'utf8')) : -1;
  if (outsideEdits <= last) return;
  fs.writeFileSync(marker, String(outsideEdits));

  process.stdout.write(JSON.stringify({
    decision: 'block',
    reason:
      `Agent Vault rule R2: you made ${outsideEdits} file edits since your last vault update. ` +
      `If this work is a finished milestone, or anything durable was decided or learned, update the project page in ` +
      `${VAULT}\\wiki\\projects\\, add a log.md entry, and update index.md before finishing ` +
      `(see ${VAULT}\\AGENTS.md). If the work is trivial or still mid-task with nothing durable yet, briefly say so and stop.`,
  }));
}

// ---------- main ----------
const event = (process.argv[2] || '').toLowerCase();
const input = readStdin();
try {
  if (event === 'precompact') {
    capture(input, `precompact-${input.trigger || ''}`);
  } else if (event === 'sessionend') {
    const f = capture(input, `sessionend-${input.reason || ''}`);
    gitCommit(`auto: session end ${String(input.session_id || '').slice(0, 8)} (${path.basename(input.cwd || '')})${f ? '' : ' [no capture]'}`);
    try { fs.rmSync(path.join(STATE, `stop-${String(input.session_id || 'x').slice(0, 36)}.txt`), { force: true }); } catch {}
  } else if (event === 'stop') {
    stopCheck(input);
  } else if (event === 'sessionstart') {
    if (input.source === 'compact') {
      process.stdout.write(
        `[Agent Vault] Context was just compacted. The full raw transcript was saved under ${VAULT}\\raw\\sessions\\. ` +
        `Before continuing, make sure the project page in ${VAULT}\\wiki\\projects\\ reflects the current state ` +
        `(done / in progress / next), and add a "checkpoint" entry to log.md if it doesn't (rule R4 in AGENTS.md).\n`);
    } else if (input.source === 'resume') {
      process.stdout.write(
        `[Agent Vault] Session resumed. Re-read ${VAULT}\\index.md and the relevant project page before continuing; other agents may have updated them.\n`);
    }
  }
} catch (err) {
  logError(err);
}
process.exit(0);
