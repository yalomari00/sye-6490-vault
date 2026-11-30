// SYE 6490 Study Buddy — lesson player. Talks to study/server.mjs.
const $ = (s, r = document) => r.querySelector(s);
const view = $("#view");
let state = null; // { chapters, lessons, progress, rules }
let S = null;     // current play session

// ---------- helpers ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function inline(t) {
  return esc(t)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}
function md(src) {
  return String(src || "").trim().split(/\n\s*\n/).map((b) => {
    const lines = b.split("\n");
    if (lines.every((l) => /^\s*[-*] /.test(l))) return "<ul>" + lines.map((l) => `<li>${inline(l.replace(/^\s*[-*] /, ""))}</li>`).join("") + "</ul>";
    if (lines.every((l) => /^\s*\d+[.)] /.test(l))) return "<ol>" + lines.map((l) => `<li>${inline(l.replace(/^\s*\d+[.)] /, ""))}</li>`).join("") + "</ol>";
    return `<p>${lines.map(inline).join("<br>")}</p>`;
  }).join("");
}
function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
const perm = (n) => shuffle([...Array(n).keys()]);
const KEYS = "ABCDEF";
async function api(path, opts) {
  const r = await fetch(path, opts);
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(body.error || r.statusText);
  return body;
}
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove("show"), 2600);
}
const pad2 = (n) => String(n).padStart(2, "0");
const chapterOf = (n) => state.chapters.find((c) => c.n === n);
const medalLabel = { gold: "G", silver: "S", bronze: "B", none: "–" };
const medalName = { gold: "Gold", silver: "Silver", bronze: "Bronze", none: "No medal yet" };

// ---------- state ----------
async function loadState() {
  state = await api("/api/state");
  renderStats();
}
function renderStats() {
  const p = state.progress, L = state.rules.levelXp;
  const level = 1 + Math.floor(p.xp / L), within = p.xp % L;
  const medals = Object.values(p.chapters).reduce((m, c) => (m[c.medal] = (m[c.medal] || 0) + 1, m), {});
  $("#stats").innerHTML = `
    <span class="chip" title="${within}/${L} XP to level ${level + 1}">Level <b>${level}</b><span class="levelbar"><i style="width:${(100 * within) / L}%"></i></span></span>
    <span class="chip xp"><b>${p.xp}</b> XP</span>
    <span class="chip" title="Best: ${p.streak.best} days">Streak <b>${p.streak.current}</b> ${p.streak.current === 1 ? "day" : "days"}</span>
    <span class="chip" title="Chapter medals"><span class="medal gold" style="width:18px;height:18px;font-size:10px">G</span><b>${medals.gold || 0}</b>
      <span class="medal silver" style="width:18px;height:18px;font-size:10px">S</span><b>${medals.silver || 0}</b>
      <span class="medal bronze" style="width:18px;height:18px;font-size:10px">B</span><b>${medals.bronze || 0}</b></span>`;
}

// ---------- routing ----------
async function route() {
  S = null;
  const h = location.hash.replace(/^#\/?/, "");
  try {
    if (!state) await loadState();
    let m;
    if ((m = h.match(/^ch\/(\d+)$/))) return renderChapter(Number(m[1]));
    if ((m = h.match(/^play\/([a-z0-9-]+)(\?quiz)?$/))) return startPlay(m[1], Boolean(m[2]));
    return renderHome();
  } catch (e) {
    view.innerHTML = `<div class="panel"><h2>Something went wrong</h2><p class="muted">${esc(e.message)}</p><p>Is the server running? From the vault folder: <code class="cmd">node study/server.mjs</code></p></div>`;
  } finally { view.focus({ preventScroll: true }); window.scrollTo(0, 0); }
}
window.addEventListener("hashchange", route);

// ---------- home ----------
function renderHome() {
  const { chapters, lessons, progress } = state;
  const tiles = chapters.map((c) => {
    const ls = lessons.filter((l) => l.chapter === c.n);
    const pc = progress.chapters[String(c.n)];
    const medal = pc?.medal || "none";
    const foot = pc ? `Best ${pc.best}%` : ls.length ? "Not started" : "No lesson yet";
    return `<a class="tile ${ls.length ? "" : "locked"}" href="#/ch/${c.n}">
      <span class="num">Chapter ${c.n}</span><span class="name">${esc(c.title)}</span>
      <span class="medal ${medal}" title="${medalName[medal]}">${medalLabel[medal]}</span>
      <span class="foot"><span>${foot}</span><span>${ls.length ? `${ls.length} ${ls.length === 1 ? "lesson" : "lessons"}` : ""}</span></span></a>`;
  }).join("");
  const empty = lessons.length ? "" : `<div class="panel" style="margin-bottom:16px"><strong>No lessons yet.</strong>
    <p class="muted" style="margin:6px 0 0">In Claude Code, in the vault folder, run <code class="cmd">/study-buddy 1</code> to have Claude write the chapter 1 lesson and quiz.</p></div>`;
  view.innerHTML = `<h1>Your chapter map</h1>
    <p class="lede">Each chapter has a lesson of short levels, then a boss quiz. Score 60% for bronze, 80% for silver, 90% for gold. Miss something and Claude writes a review lesson aimed at it.</p>
    ${empty}<div class="grid">${tiles}</div>`;
}

// ---------- chapter ----------
function renderChapter(n) {
  const c = chapterOf(n);
  if (!c) return renderHome();
  const ls = state.lessons.filter((l) => l.chapter === n);
  const pc = state.progress.chapters[String(n)];
  const attempts = state.progress.attempts.filter((a) => a.chapter === n);
  const bestFor = (id) => Math.max(-1, ...attempts.filter((a) => a.lessonId === id).map((a) => a.pct));
  const rows = ls.map((l) => {
    const b = bestFor(l.id);
    const focus = l.kind === "review" && l.focus.length ? ` · focus: ${l.focus.length} ${l.focus.length === 1 ? "concept" : "concepts"}` : "";
    return `<div class="row"><div><span class="tag ${l.kind}">${l.kind}</span> <strong>${esc(l.title)}</strong>
      <div class="hint">${l.questions} questions · ${esc(l.created)}${focus}${b >= 0 ? ` · best ${b}%` : ""}</div></div>
      <div class="actions" style="margin:0"><a class="btn primary" href="#/play/${l.id}">${b >= 0 ? "Replay" : "Start"}</a>
      ${b >= 0 ? `<a class="btn" href="#/play/${l.id}?quiz">Quiz only</a>` : ""}</div></div>`;
  }).join("") || `<p class="muted" style="margin:0">No lesson for this chapter yet. In Claude Code, run <code class="cmd">/study-buddy ${n}</code>.</p>`;

  const concepts = pc ? Object.entries(pc.concepts).map(([id, k]) => ({ id, ...k, rate: Math.round((100 * k.correct) / k.seen) })).sort((a, b) => a.rate - b.rate) : [];
  const bars = concepts.map((k) => `<div class="bar ${k.rate < 70 || k.last === false ? "weak" : ""}"><span>${esc(k.label || k.id)}</span>
    <span class="track"><i style="width:${k.rate}%"></i></span><span>${k.correct}/${k.seen}</span></div>`).join("");
  const last = attempts[attempts.length - 1];
  const lastMissed = last ? last.answers.filter((a) => !a.correct).length : 0;
  let next = "";
  const ready = last && ls.find((l) => l.kind === "review" && l.basedOnAttempt === last.id);
  if (ready) next = `<p style="margin-top:0">Your review lesson on what you missed is ready: <strong>${esc(ready.title)}</strong></p>
    <div class="actions"><a class="btn primary" href="#/play/${ready.id}">Start review</a></div>`;
  else if (last && lastMissed) next = `<p>Your last quiz missed ${lastMissed} ${lastMissed === 1 ? "question" : "questions"}. Ask Claude for a review lesson aimed at them:</p>${copyCmd(`/study-buddy review ${n}`)}`;
  else if (last && pc.medal === "gold") next = `<p>Gold on this chapter. Pick another one from the map, or replay later to keep it fresh.</p>`;
  else if (last) next = `<p>Perfect last attempt. Replay the quiz for a better medal, or move on.</p>`;

  view.innerHTML = `<p><a href="#/">← Chapter map</a></p>
    <h1>Chapter ${n} · ${esc(c.title)}</h1>
    <p class="lede"><span class="medal ${pc?.medal || "none"}" style="vertical-align:middle">${medalLabel[pc?.medal || "none"]}</span>
      ${pc ? `${medalName[pc.medal]} · best ${pc.best}% · ${pc.attempts} ${pc.attempts === 1 ? "attempt" : "attempts"}` : "Not started"}</p>
    <div class="panel">${rows}</div>
    ${next ? `<h2>Next step</h2><div class="panel">${next}</div>` : ""}
    ${bars ? `<h2>Concept mastery</h2><div class="panel bars">${bars}</div>` : ""}`;
  wireCopy();
}
function copyCmd(cmd) {
  return `<div class="actions" style="margin-top:8px;align-items:center"><code class="cmd">${esc(cmd)}</code><button class="btn" data-copy="${esc(cmd)}">Copy</button></div>`;
}
function wireCopy() {
  view.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast("Copied. Paste it into Claude Code."); } catch { toast("Copy failed. Select the text instead."); }
  }));
}

// ---------- play ----------
async function startPlay(id, quizOnly) {
  const lesson = await api(`/api/lessons/${id}`);
  S = {
    lesson, phase: quizOnly ? "boss" : "lesson", li: 0, ci: 0, checksCorrect: 0, liveXp: 0,
    qi: 0, answers: [], combo: 0, bestCombo: 0, qPerms: lesson.quiz.questions.map((q) => perm(q.options.length)),
  };
  renderPlay();
}

function pathNodes() {
  const L = S.lesson.levels.length;
  const nodes = S.lesson.levels.map((_, i) => {
    const cls = S.phase === "lesson" ? (i < S.li ? "done" : i === S.li ? "now" : "") : "done";
    return `<span class="node ${cls}" title="${esc(S.lesson.levels[i].title)}">${i + 1}</span>`;
  });
  const bossCls = S.phase === "quiz" || S.phase === "boss" ? "now" : "";
  nodes.push(`<span class="node boss ${bossCls}" title="Boss quiz">Q</span>`);
  return `<div class="path" aria-label="Lesson progress: level ${Math.min(S.li + 1, L)} of ${L}">${nodes.join('<span class="link"></span>')}</div>`;
}

function header() {
  const l = S.lesson;
  return `<p><a href="#/ch/${l.chapter}">← Chapter ${l.chapter}</a></p>
    <div class="quizhead"><span><span class="tag ${l.kind}">${l.kind}</span> ${esc(l.title)}</span><span class="combo">${S.liveXp ? `+${S.liveXp} XP` : ""}</span></div>${pathNodes()}`;
}

function renderPlay() {
  if (S.phase === "lesson") return renderCard();
  if (S.phase === "levelDone") return renderLevelDone();
  if (S.phase === "boss") return renderBossIntro();
  if (S.phase === "quiz") return renderQuestion();
}

function next() {
  const lv = S.lesson.levels[S.li];
  if (S.ci < lv.cards.length - 1) { S.ci++; return renderPlay(); }
  S.phase = "levelDone"; renderPlay();
}

function renderCard() {
  const lv = S.lesson.levels[S.li], card = lv.cards[S.ci];
  const label = S.lesson.concepts[lv.concept] || lv.concept;
  view.innerHTML = `${header()}<section class="card">
    <div class="kicker">Level ${S.li + 1} · ${esc(label)} · ${S.ci + 1}/${lv.cards.length}</div>
    <h2>${esc(lv.title)}</h2><div id="body"></div>
    <div class="actions"><button class="btn primary" id="cont" ${card.type === "check" || card.type === "order" ? "hidden" : ""}>Continue</button></div></section>`;
  const body = $("#body"), cont = $("#cont");
  cont.addEventListener("click", next);

  if (card.type === "text") body.innerHTML = `<div class="md">${md(card.md)}</div>`;

  if (card.type === "terms") {
    body.innerHTML = `<p class="hint">Say each definition to yourself, then tap the card to check.</p><div class="terms">${card.items.map((t, i) =>
      `<button class="term" data-i="${i}" aria-expanded="false"><b>${esc(t.term)}</b><span class="def">Tap to reveal</span></button>`).join("")}</div>`;
    body.querySelectorAll(".term").forEach((b) => b.addEventListener("click", () => {
      const t = card.items[Number(b.dataset.i)], on = !b.classList.contains("flipped");
      b.classList.toggle("flipped", on); b.setAttribute("aria-expanded", String(on));
      b.querySelector(".def").innerHTML = on ? inline(t.def) : "Tap to reveal";
    }));
  }

  if (card.type === "check") {
    const order = perm(card.options.length);
    body.innerHTML = `<div class="md">${md(card.q)}</div><div class="opts">${order.map((oi, k) =>
      `<button class="opt" data-oi="${oi}" data-key="${k + 1}"><span class="key">${KEYS[k]}</span><span>${inline(card.options[oi])}</span></button>`).join("")}</div><div id="fb"></div>`;
    body.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
      const pick = Number(b.dataset.oi), ok = pick === card.answer;
      body.querySelectorAll(".opt").forEach((o) => { o.disabled = true; const oi = Number(o.dataset.oi); if (oi === card.answer) o.classList.add("right"); else if (oi === pick) o.classList.add("wrong"); });
      if (ok) { S.checksCorrect++; S.liveXp += state.rules.xp.check; }
      $("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><strong>${ok ? "Correct" : "Not quite"}${ok ? `<span class="pop">+${state.rules.xp.check} XP</span>` : ""}</strong>${md(card.explain)}</div>`;
      cont.hidden = false; cont.focus();
    }));
  }

  if (card.type === "order") {
    let pool = shuffle(card.items);
    if (pool.every((x, i) => x === card.items[i])) pool = pool.slice().reverse();
    const placed = [];
    const draw = (checked) => {
      body.innerHTML = `<div class="md">${md(card.prompt)}</div><p class="hint">Tap the items in the right order. Tap a placed item to take it back.</p>
        <div class="order-slots">${card.items.map((_, i) => {
          const v = placed[i]; const cls = v == null ? "" : checked ? (v === card.items[i] ? "filled right" : "filled wrong") : "filled";
          return `<div class="slot ${cls}" data-i="${i}" ${v != null && !checked ? 'role="button" tabindex="0"' : ""}>${v == null ? "" : inline(v)}</div>`;
        }).join("")}</div>
        <div class="pool">${pool.map((v, i) => `<button class="btn" data-p="${i}" ${checked ? "disabled" : ""}>${inline(v)}</button>`).join("")}</div>
        <div class="actions"><button class="btn" id="chk" ${placed.length === card.items.length && !checked ? "" : "disabled"} ${checked ? "hidden" : ""}>Check order</button></div><div id="fb"></div>`;
      if (checked) return;
      body.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { placed.push(pool.splice(Number(b.dataset.p), 1)[0]); draw(false); }));
      body.querySelectorAll(".slot.filled").forEach((s) => {
        const back = () => { const i = Number(s.dataset.i); pool.push(...placed.splice(i)); draw(false); };
        s.addEventListener("click", back); s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); back(); } });
      });
      $("#chk").addEventListener("click", () => {
        const ok = placed.every((v, i) => v === card.items[i]);
        if (ok) { S.checksCorrect++; S.liveXp += state.rules.xp.check; }
        draw(true);
        $("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><strong>${ok ? "Correct order" : "Not quite. The right order:"}${ok ? `<span class="pop">+${state.rules.xp.check} XP</span>` : ""}</strong>
          ${ok ? "" : `<ol>${card.items.map((v) => `<li>${inline(v)}</li>`).join("")}</ol>`}${md(card.explain)}</div>`;
        cont.hidden = false; cont.focus();
      });
    };
    draw(false);
  }
}

function renderLevelDone() {
  const last = S.li === S.lesson.levels.length - 1;
  view.innerHTML = `${header()}<section class="card panel hero">
    <div class="kicker">Level ${S.li + 1} complete</div>
    <div class="big">${S.li + 1}/${S.lesson.levels.length}</div>
    <p class="muted">${esc(S.lesson.levels[S.li].title)} · ${S.liveXp} XP from practice so far</p>
    <div class="actions" style="justify-content:center"><button class="btn primary" id="go">${last ? "On to the boss quiz" : "Next level"}</button></div></section>`;
  $("#go").addEventListener("click", () => {
    if (last) S.phase = "boss"; else { S.li++; S.ci = 0; S.phase = "lesson"; }
    renderPlay();
  });
  $("#go").focus();
}

function renderBossIntro() {
  const n = S.lesson.quiz.questions.length, x = state.rules.xp;
  view.innerHTML = `${header()}<section class="card panel hero">
    <div class="kicker">Boss quiz</div><h2>${n} questions</h2>
    <p class="muted">${x.correct} XP per correct answer. Three in a row starts a combo for bonus XP, and a perfect score adds ${x.perfect}.
    60% earns bronze, 80% silver, 90% gold. Your answers are saved so Claude can build a review on what you miss.</p>
    <div class="actions" style="justify-content:center"><button class="btn primary" id="go">Start quiz</button></div></section>`;
  $("#go").addEventListener("click", () => { S.phase = "quiz"; S.qi = 0; renderPlay(); });
  $("#go").focus();
}

function renderQuestion() {
  const qs = S.lesson.quiz.questions, q = qs[S.qi], order = S.qPerms[S.qi];
  const multi = q.type === "multi";
  view.innerHTML = `${header()}<section class="card">
    <div class="quizhead"><span>Question ${S.qi + 1} of ${qs.length} · ${esc(S.lesson.concepts[q.concept] || q.concept)}</span>
      <span class="combo">${S.combo >= 2 ? `Combo ×${S.combo}` : ""}</span></div>
    <div class="progress"><i style="width:${(100 * S.qi) / qs.length}%"></i></div>
    <h2>${inline(q.q)}</h2>${multi ? `<p class="hint">Select all that apply.</p>` : ""}
    <div class="opts">${order.map((oi, k) => `<button class="opt" data-oi="${oi}" data-key="${k + 1}" ${multi ? 'aria-pressed="false"' : ""}><span class="key">${KEYS[k]}</span><span>${inline(q.options[oi])}</span></button>`).join("")}</div>
    <div id="fb"></div>
    <div class="actions">${multi ? `<button class="btn primary" id="check" disabled>Check</button>` : ""}<button class="btn primary" id="nextq" hidden>${S.qi === qs.length - 1 ? "See results" : "Next question"}</button></div></section>`;

  const opts = [...view.querySelectorAll(".opt")];
  const finish = (chosen) => {
    const ok = chosen.length === q.answer.length && q.answer.every((a) => chosen.includes(a));
    opts.forEach((o) => { o.disabled = true; const oi = Number(o.dataset.oi); if (q.answer.includes(oi)) o.classList.add("right"); else if (chosen.includes(oi)) o.classList.add("wrong"); o.classList.remove("picked"); });
    S.answers.push({ qid: q.id, chosen });
    S.combo = ok ? S.combo + 1 : 0; S.bestCombo = Math.max(S.bestCombo, S.combo);
    const bonus = ok && S.combo >= 3 ? state.rules.xp.comboStep * (S.combo - 2) : 0;
    if (ok) S.liveXp += state.rules.xp.correct + bonus;
    $("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><strong>${ok ? "Correct" : "Not this time"}${ok ? `<span class="pop">+${state.rules.xp.correct + bonus} XP${bonus ? " combo" : ""}</span>` : ""}</strong>${md(q.explain)}</div>`;
    if ($("#check")) $("#check").hidden = true;
    const nb = $("#nextq"); nb.hidden = false; nb.focus();
  };
  if (multi) {
    const sel = new Set();
    opts.forEach((o) => o.addEventListener("click", () => {
      const oi = Number(o.dataset.oi); sel.has(oi) ? sel.delete(oi) : sel.add(oi);
      o.classList.toggle("picked", sel.has(oi)); o.setAttribute("aria-pressed", String(sel.has(oi)));
      $("#check").disabled = sel.size === 0;
    }));
    $("#check").addEventListener("click", () => finish([...sel]));
  } else {
    opts.forEach((o) => o.addEventListener("click", () => finish([Number(o.dataset.oi)])));
  }
  $("#nextq").addEventListener("click", () => {
    if (S.qi < qs.length - 1) { S.qi++; renderQuestion(); } else submit();
  });
}

async function submit() {
  view.innerHTML = `<p class="muted pad">Saving your results…</p>`;
  const l = S.lesson;
  let r;
  try {
    r = await api("/api/attempts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonId: l.id, answers: S.answers, lessonChecksCorrect: S.checksCorrect }) });
  } catch (e) {
    view.innerHTML = `<div class="panel"><h2>Couldn't save your results</h2><p class="muted">${esc(e.message)}</p><button class="btn primary" id="retry">Try again</button></div>`;
    $("#retry").addEventListener("click", submit); return;
  }
  await loadState();
  const a = r.attempt, stars = a.pct >= 90 ? 3 : a.pct >= 80 ? 2 : a.pct >= 60 ? 1 : 0;
  const qById = new Map(l.quiz.questions.map((q) => [q.id, q]));
  const missed = a.answers.filter((x) => !x.correct).map((x) => {
    const q = qById.get(x.qid);
    return `<div class="miss"><div class="q">${inline(q.q)}</div>
      <div class="a"><span class="muted">You chose:</span> ${x.chosen.length ? x.chosen.map((i) => inline(q.options[i])).join("; ") : "nothing"}</div>
      <div class="a"><span class="muted">Answer:</span> ${x.answer.map((i) => inline(q.options[i])).join("; ")}</div>
      <div class="a md">${md(q.explain)}</div></div>`;
  }).join("");
  const weak = r.weakConcepts.map((c) => `<span class="tag review">${esc(c.label)}</span>`).join(" ");
  const level = 1 + Math.floor(r.totalXp / state.rules.levelXp);
  view.innerHTML = `<p><a href="#/ch/${l.chapter}">← Chapter ${l.chapter}</a></p>
    <section class="panel hero">
      <div class="stars" aria-label="${stars} of 3 stars">${[0, 1, 2].map((i) => `<span class="${i < stars ? "on" : ""}">★</span>`).join("")}</div>
      <div class="big">${a.pct}%</div><p class="muted" style="margin:0">${a.score} of ${a.total} correct · ${esc(l.title)}</p>
      <div class="kpis">
        <div class="kpi"><b>+${a.xp}</b><span>XP earned</span></div>
        <div class="kpi"><b>${level}</b><span>Level (${r.totalXp} XP)</span></div>
        <div class="kpi"><b>${S.bestCombo}</b><span>Best combo</span></div>
        <div class="kpi"><b>${r.streak.current}</b><span>Day streak</span></div>
        <div class="kpi"><b><span class="medal ${r.chapter.medal}">${medalLabel[r.chapter.medal]}</span></b><span>${medalName[r.chapter.medal]} (best ${r.chapter.best}%)</span></div>
      </div>
    </section>
    ${missed ? `<h2>What you missed</h2><p class="muted">Weak spots: ${weak}</p><div class="missed">${missed}</div>
      <h2>Next step</h2><div class="panel"><p style="margin-top:0">Ask Claude for a review lesson that re-teaches these and quizzes you on them with new questions:</p>${copyCmd(`/study-buddy review ${l.chapter}`)}</div>`
      : `<h2>Flawless</h2><p class="muted">Every question right. Try another chapter from the map.</p>`}
    <div class="actions"><a class="btn primary" href="#/ch/${l.chapter}">Back to chapter</a><a class="btn" href="#/play/${l.id}?quiz">Retry quiz</a><a class="btn" href="#/">Chapter map</a></div>`;
  wireCopy();
  if (r.levelUp) toast(`Level up! You're level ${level}.`);
  else if (r.newMedal && r.newMedal !== "none") toast(`New medal: ${medalName[r.newMedal]}!`);
}

// keyboard: 1-6 picks an option, Enter continues
document.addEventListener("keydown", (e) => {
  if (!S || e.altKey || e.ctrlKey || e.metaKey) return;
  if (/^[1-6]$/.test(e.key)) { const b = view.querySelector(`.opt[data-key="${e.key}"]:not(:disabled)`); if (b) { b.click(); e.preventDefault(); } }
});

route();
