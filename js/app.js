{
  const D = window.SE_DATA, P = window.SE_PROMPTS;
  const GEMINI = "https://gemini.google.com/app";
  const KEY = "speakeasy.v1";
  const DEFAULT_LEVEL = { en: "intermediate", hi: "beginner", ta: "beginner" };
  const HUES = ["", "hue-coral", "hue-teal", "hue-lilac", "hue-sky"];
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MIC = '<svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0h-2a5 5 0 0 1-10 0zM11 18h2v4h-2z"/></svg>';
  const MIC_S = MIC.replace(/44/g, "24");

  /* ---------- state ---------- */
  let S = { lang: "en", explain: "en", style: "convo", accent: "en-GB", slow: false, level: { ...DEFAULT_LEVEL }, seed: 0, sessions: [], notes: [], done: {}, guideSeen: 0 };
  try { const raw = localStorage.getItem(KEY); if (raw) S = { ...S, ...JSON.parse(raw) }; } catch (e) {}
  S.level = { ...DEFAULT_LEVEL, ...S.level };
  if (!S.seed) S.seed = Math.floor(Math.random() * 2 ** 31) + 1;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  save();

  /* ---------- dates (local) ---------- */
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

  /* ---------- decks ---------- */
  function decksFor(lang) {
    if (lang === "en") return D.en.map(c => ({ ...c, section: "daily" }));
    return D.beg.map(c => ({ ...c, section: "daily", grammar: c.grammar[lang], phrases: c.phrases[lang] }));
  }
  const officeDecks = () => D.office.map(d => ({ ...d, section: "office" }));
  const toolDecks = () => D.tools.map(d => ({ ...d, section: "tools" }));
  const patternDecks = () => [
    { id: "p-phrases", kind: "pattern", section: "patterns", title: "Useful phrases", sub: "Reusable sentence starters for every day", items: D.phrases, topics: D.phrases.map(i => i.p),
      tips: ["Learn the pattern, then swap the ending: 'Do you have a pen / time / change?'.", "Say all 4 examples aloud, then make 2 of your own.", "Use one new pattern in a real chat today.", "Practise the negative and the question form too."] },
    { id: "p-tenses", kind: "tense", section: "patterns", title: "Tense practice", sub: "All 12 tenses plus 'going to'", items: D.tenses, topics: D.tenses.map(i => i.p),
      tips: ["Look for the signal words: since and for need the perfect tenses.", "Past simple for a finished time (yesterday); present perfect for no time (ever, already).", "Say each example, then change it to a question and a negative.", "Describe your day 3 times: what you do, what you did, what you'll do."] }
  ];
  const soundItems = D.sounds.flatMap(g => g.sentences.map(t => ({ p: t, group: g.title, focus: g.focus, uk: g.uk, us: g.us, ex: [] })));
  const soundDeck = () => ({ id: "p-sound", kind: "sound", section: "patterns", title: "Pronunciation and accent", sub: "Listen in a UK or US voice, then shadow", items: soundItems, topics: soundItems.map(i => i.p),
    tips: ["Listen once, then read along with the voice (shadowing), then say it alone.", "Copy the music first: which words are loud, where the voice goes up or down.", "Use Slow for new sentences, then normal speed.", "Record yourself on your phone and compare with the voice once a week."] });
  function findDeck(id) { return [...decksFor(S.lang), ...officeDecks(), ...toolDecks(), ...patternDecks(), soundDeck()].find(d => d.id === id); }

  function cardsOf(deck) {
    return deck.topics.map((t, i) => ({
      id: `${deck.id}-${i}`, topic: t, deckId: deck.id, deckTitle: deck.title, grammar: deck.grammar,
      words: deck.words || (deck.phrases ? deck.phrases.map(p => p[1]) : []), kind: deck.kind || "convo",
      note: deck.section === "office" ? "Play the other person in this workplace situation (colleague, manager, client or interviewer) and keep it realistic." : "",
      ...(deck.items ? { sound: deck.items[i].focus ? deck.items[i] : null, ml: deck.items[i].ml, mnote: deck.items[i].note || "", examples: deck.items[i].ex, grammar: deck.items[i].form || deck.items[i].focus || "", use: deck.items[i].use, signal: deck.items[i].signal, english: true } : {})
    }));
  }

  /* Seeded shuffle: same order all cycle long, no repeats until every card is seen. */
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffled(list, seed) { const a = list.slice(), r = rng(seed); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function hashStr(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function orderFor(key, cards) {
    const n = cards.length, d = dayNum(), cycle = Math.floor(d / n);
    const order = shuffled(cards, S.seed ^ hashStr(key) ^ Math.imul(cycle + 1, 2654435761));
    return { order, today: d % n };
  }

  /* ---------- view state ---------- */
  let V = { key: "", list: [], idx: 0, today: 0, filter: "all" };

  function setupDeck(key, cards) {
    const { order, today } = orderFor(key, cards);
    V = { key, list: order, all: order, idx: today, today, filter: "all" };
  }
  function applyFilter(f) {
    V.filter = f;
    if (f === "all") { V.list = V.all; V.idx = V.today; }
    else { V.list = V.all.filter(c => c.deckId === f); V.idx = 0; }
  }
  const current = () => V.list[V.idx];

  /* ---------- rendering ---------- */
  const app = $("#app");

  function cardHTML(c, hue, isToday) {
    const done = S.done[c.id];
    return `<div class="stage">
      <button class="arrow" data-go="-1" aria-label="Previous topic">◀</button>
      <article class="fc ${hue}" id="fc" aria-live="polite">
        <div class="fc-top"><span class="fc-cat">${esc(c.deckTitle)}</span><span class="badge">${isToday ? "Today's topic" : "10 min"}</span></div>
        <h1 id="say-text">${c.sound ? words(c.topic) : esc(c.topic)}</h1>
        ${c.sound ? soundBlock(c) : ""}
        ${c.ml ? `<p class="ml">${esc(c.ml)}</p>` : ""}
        ${c.mnote ? `<p class="mnote">${esc(c.mnote)}</p>` : ""}
        ${c.sound ? "" : c.use ? `<p class="gram"><b>Form:</b> ${esc(c.grammar)}<br><b>Use:</b> ${esc(c.use)}<br><b>Signal words:</b> ${esc(c.signal)}</p>` : c.grammar ? `<p class="gram"><b>Focus:</b> ${esc(c.grammar)}</p>` : ""}
        ${c.examples && c.examples.length ? `<ul class="ex">${c.examples.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${done ? `<p class="done-tick">✓ Practised ${esc(done)}</p>` : ""}
        <a class="mic" id="mic" href="${GEMINI}" target="_blank" rel="noopener" aria-label="Copy prompt and open Gemini">${MIC}</a>
        <p class="mic-label">Tap to copy prompt and open Gemini</p>
      </article>
      <button class="arrow" data-go="1" aria-label="Next topic">▶</button>
    </div>
    <div class="ctrl">
      <button class="btn" data-go="-1" aria-label="Previous topic">◀</button>
      <button class="btn" id="shuffle">Shuffle</button>
      <button class="btn" data-go="1" aria-label="Next topic">▶</button>
    </div>
    <p class="count">${V.idx + 1} of ${V.list.length} · swipe or use ← → to pick another</p>`;
  }

  function tipsHTML(deck, open) {
    if (!deck) return "";
    const ph = deck.phrases ? `<h3>Key phrases</h3><table class="ph">${deck.phrases.map(p => `<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td><td>${esc(p[2])}</td></tr>`).join("")}</table>` : "";
    const w = !deck.phrases && deck.words ? `<h3>Useful words</h3><div class="words">${deck.words.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : "";
    return `<details class="panel tips" ${open ? "open" : ""}><summary>Tips and tricks: ${esc(deck.title)}</summary>
      ${deck.grammar ? `<h3>Grammar focus</h3><p style="margin:0">${esc(deck.grammar)}</p>` : ""}${ph}${w}
      <h3>Tricks</h3><ul>${deck.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></details>`;
  }

  function words(t) { let i = 0; return t.split(" ").map(w => { const s = `<span class="w" data-i="${i}">${esc(w)}</span>`; i += w.length + 1; return s; }).join(" "); }
  function playRow(text) {
    const tx = text ? ` data-text="${esc(text)}"` : "";
    return `<div class="play"><button class="pbtn${S.accent === "en-GB" ? " on" : ""}" data-say="en-GB"${tx}>▶ UK</button><button class="pbtn${S.accent === "en-US" ? " on" : ""}" data-say="en-US"${tx}>▶ US</button><button class="pbtn slow" data-slow aria-pressed="${S.slow}">${S.slow ? "Slow ✓" : "Slow"}</button></div>`;
  }
  function soundBlock(c) {
    return `<p class="gram"><b>${esc(c.sound.group)}:</b> ${esc(c.sound.focus)}</p>
      <p class="gram"><b>UK:</b> ${esc(c.sound.uk)}<br><b>US:</b> ${esc(c.sound.us)}</p>${playRow()}<p class="vinfo" id="vinfo">${esc(voiceLabel())}</p>`;
  }
  function tileHTML(d, i) {
    return `<a class="tile ${HUES[(i % 4) + 1]}" href="#deck-${d.id}">
      <h3>${esc(d.title)}</h3><p>${esc(d.sub || "")}</p><span class="n">${d.topics.length} topics</span>
      <span class="mini" data-tile-mic="${d.id}" role="button" aria-label="Start ${esc(d.title)} now">${MIC_S}</span></a>`;
  }

  function streak() {
    const days = new Set(S.sessions.map(s => s.day)); let n = 0; const d = new Date();
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
    while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function renderHome() {
    const decks = decksFor(S.lang);
    const cards = decks.flatMap(cardsOf);
    const key = `daily-${S.lang}`;
    if (V.key !== key) setupDeck(key, cards);
    const c = current();
    const deck = decks.find(d => d.id === c.deckId);
    const chips = `<div class="chips" role="group" aria-label="Filter by context"><button class="chip" data-f="all" aria-pressed="${V.filter === "all"}">All ${cards.length}</button>${decks.map(d => `<button class="chip" data-f="${d.id}" aria-pressed="${V.filter === d.id}">${esc(d.title)}</button>`).join("")}</div>`;
    app.innerHTML = chips + cardHTML(c, "", V.filter === "all" && V.idx === V.today) +
      `<section class="sec">${tipsHTML(deck, false)}</section>
      <section class="sec"><div class="sec-h"><h2>Office practice</h2><span>${S.lang === "en" ? "" : "Tip: switch to EN for full office English"}</span></div>
        <div class="grid">${officeDecks().map(tileHTML).join("")}</div></section>
      <section class="sec"><div class="sec-h"><h2>Fluency tools</h2></div>
        <div class="grid">${toolDecks().map((d, i) => tileHTML(d, i + 2)).join("")}
          <a class="tile hue-sky" href="#tips"><h3>Tips library</h3><p>Every grammar point and trick in one place</p><span class="n">${decks.length + 14} sets</span></a>
          <a class="tile hue-lilac" href="#notebook"><h3>My notebook</h3><p>Mistakes and phrases to remember</p><span class="n">${S.notes.length} notes</span></a>
        </div></section>
      <section class="sec"><div class="sec-h"><h2>Everyday English patterns</h2><span>with Malayalam meaning</span></div>
        <div class="grid">${patternDecks().map((d, i) => { const o = orderFor(`deck-${d.id}-${S.lang}`, cardsOf(d)), t = o.order[o.today]; return `<a class="tile ${i === 0 ? "hue-lilac" : "hue-sky"}" href="#deck-${d.id}"><h3>${esc(d.title)}</h3><p>${esc(d.sub)}</p><p class="today-p">Today: <b>${esc(t.topic)}</b></p><span class="n">${d.topics.length} ${d.kind === "tense" ? "tenses" : "patterns"}</span><span class="mini" data-tile-mic="${d.id}" role="button" aria-label="Practise ${esc(d.title)} now">${MIC_S}</span></a>`; }).join("")}</div></section>
      ${soundHome()}
      <section class="sec"><div class="sec-h"><h2>Your progress</h2></div>
        <div class="stats"><div class="stat"><b>${streak()}</b><span>day streak</span></div>
        <div class="stat"><b>${S.sessions.length}</b><span>sessions</span></div>
        <a class="stat" href="#notebook"><b>${S.notes.length}</b><span>notes</span></a></div></section>`;
    bindCard();
  }

  function soundHome() {
    const d = soundDeck(), o = orderFor(`deck-${d.id}-${S.lang}`, cardsOf(d)), t = o.order[o.today];
    return `<section class="sec"><div class="sec-h"><h2>Pronunciation and accent</h2><span>${S.accent === "en-GB" ? "UK" : "US"} English</span></div>
      <div class="tile hue-teal wide"><h3>Today's sentence</h3><p class="say-big">${esc(t.topic)}</p><p>${esc(t.sound.group)}: ${esc(t.sound.focus)}</p>${playRow(t.topic)}
      <a class="btn" href="#deck-p-sound" style="margin-top:10px;align-self:flex-start">All ${d.items.length} sentences →</a></div></section>`;
  }
  function renderDeck(id) {
    const deck = findDeck(id);
    if (!deck) { location.hash = ""; return; }
    const key = `deck-${id}-${S.lang}`;
    if (V.key !== key) setupDeck(key, cardsOf(deck));
    const hue = deck.id === "p-sound" ? "hue-teal" : deck.section === "patterns" ? (deck.id === "p-phrases" ? "hue-lilac" : "hue-sky") : HUES[((deck.section === "office" ? officeDecks().findIndex(d => d.id === id) : toolDecks().findIndex(d => d.id === id) + 2) % 4) + 1];
    const all = deck.items ? `<section class="sec"><div class="sec-h"><h2>All ${deck.items.length}</h2><span>tap one to practise</span></div><div class="panel list">${deck.items.map((it, i) => `<details><summary><span>${esc(it.p)}</span><button class="btn small" data-pick="${deck.id}-${i}">Practise</button></summary>${it.ml ? `<p class="ml">${esc(it.ml)}</p>` : ""}${it.focus ? `<p class="info" style="margin:0 0 6px">${esc(it.group)}: ${esc(it.focus)}</p>${playRow(it.p)}` : ""}${it.note ? `<p class="mnote">${esc(it.note)}</p>` : ""}${it.form ? `<p class="info" style="margin:0 0 4px">${esc(it.form)} · ${esc(it.use)}</p>` : ""}${it.ex.length ? `<ul class="ex">${it.ex.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</details>`).join("")}</div></section>` : "";
    app.innerHTML = `<a class="back" href="#">← All cards</a>` + cardHTML(current(), hue, V.idx === V.today) +
      `<section class="sec">${tipsHTML(deck, !deck.items)}</section>` + all;
    app.querySelectorAll("[data-pick]").forEach(b => b.onclick = e => { e.preventDefault(); V.idx = V.list.findIndex(c => c.id === b.dataset.pick); route(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    bindCard();
  }

  function renderTips() {
    const all = [...decksFor(S.lang), ...officeDecks(), ...toolDecks(), ...patternDecks(), soundDeck()];
    app.innerHTML = `<a class="back" href="#">← Back</a><h1 style="font-size:36px;margin:6px 0 14px">Tips library</h1>
      <div class="lib">${all.map(d => tipsHTML(d, false)).join('<div style="height:10px"></div>')}</div>`;
  }

  function renderNotebook() {
    const list = S.notes.slice().reverse();
    app.innerHTML = `<a class="back" href="#">← Back</a><h1 style="font-size:36px;margin:6px 0 14px">My notebook</h1>
      <div class="panel"><label for="nb-text">Add a mistake, phrase or rule</label>
      <textarea id="nb-text" rows="3" placeholder="Paste a line from Gemini's feedback, e.g. 'I am working here since 2020' → 'I have been working here since 2020'"></textarea>
      <button class="btn primary wide" id="nb-add">Save note</button></div>
      <div class="panel" style="margin-top:12px">${list.length ? list.map(n => `<div class="note-item"><div>${esc(n.text)}<small>${esc(n.day)} · ${esc(P.LANG[n.lang] || "")}${n.topic ? " · " + esc(n.topic) : ""}</small></div><button data-del="${esc(n.id)}" aria-label="Delete note">✕</button></div>`).join("") : '<p class="empty">No notes yet. After each session, save the one thing you want to remember.</p>'}</div>
      ${list.length ? '<div class="row" style="margin-top:12px"><button class="btn" id="nb-copy">Copy all notes</button></div>' : ""}`;
    $("#nb-add").onclick = () => { const t = $("#nb-text").value.trim(); if (!t) return; S.notes.push({ id: String(Date.now()), day: dayKey(), lang: S.lang, text: t }); save(); renderNotebook(); toast("Saved"); };
    app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { S.notes = S.notes.filter(n => n.id !== b.dataset.del); save(); renderNotebook(); });
    const cp = $("#nb-copy"); if (cp) cp.onclick = () => { copy(S.notes.map(n => `${n.day}: ${n.text}`).join("\n")); toast("Notes copied"); };
  }

  function renderSettings() {
    const lv = S.level[S.lang];
    app.innerHTML = `<a class="back" href="#">← Back</a><h1 style="font-size:36px;margin:6px 0 14px">Settings</h1>
      <div class="panel">
        <label for="st-lang">Language to practise</label>
        <select id="st-lang">${Object.entries(P.LANG).map(([k, v]) => `<option value="${k}" ${k === S.lang ? "selected" : ""}>${v}</option>`).join("")}</select>
        <label for="st-level">My level in ${esc(P.LANG[S.lang])}</label>
        <select id="st-level">${["beginner", "elementary", "intermediate", "advanced"].map(l => `<option value="${l}" ${l === lv ? "selected" : ""}>${l[0].toUpperCase() + l.slice(1)}</option>`).join("")}</select>
        <label for="st-explain">Explanations in</label>
        <select id="st-explain"><option value="en" ${S.explain === "en" ? "selected" : ""}>English</option><option value="ml" ${S.explain === "ml" ? "selected" : ""}>Malayalam (മലയാളം)</option></select>
        <p class="info">Beginner lessons explain grammar and words in this language. English practice stays in English.</p>
        <label for="st-accent">English accent</label>
        <select id="st-accent"><option value="en-GB" ${S.accent === "en-GB" ? "selected" : ""}>British (UK)</option><option value="en-US" ${S.accent === "en-US" ? "selected" : ""}>American (US)</option></select>
        <p class="info">Used for pronunciation practice and the read-aloud voice. ${esc(voiceLabel())}</p>
        <label for="st-style">Session style</label>
        <select id="st-style"><option value="convo" ${S.style !== "retell" ? "selected" : ""}>Conversation: 10-minute chat with light corrections</option><option value="retell" ${S.style === "retell" ? "selected" : ""}>3-round retell: tell it 3 times, faster each time, then fix 2–3 mistakes</option></select>
        <p class="info">The 3-round retell is what research shows cuts pauses fastest (fewer, shorter pauses after 3–4 sessions). It applies to topic cards and office cards; fluency tools and pattern drills keep their own format.</p>
      </div>
      <div class="panel" style="margin-top:12px"><h2 style="font-size:22px;margin-bottom:6px">How it works</h2>
        <ol class="steps">${steps().map(s => `<li>${s}</li>`).join("")}</ol>
        <p class="info">Gemini can't open with a prompt already typed in, so SpeakEasy copies it for you. Gemini Live (voice) is in the Gemini phone app; on a computer, use the mic in the Gemini chat box instead.</p>
        <p class="info">Install: on iPhone, open in Safari → Share → Add to Home Screen. On Android, Chrome menu → Add to Home screen.</p>
      </div>
      <div class="panel" style="margin-top:12px"><p class="info" style="margin-top:0">Your progress and notes are saved only on this device.</p>
        <button class="btn danger" id="st-reset">Reset progress and notes</button><p class="info" id="st-confirm" hidden>Tap again to confirm.</p></div>`;
    $("#st-lang").onchange = e => setLang(e.target.value, true);
    $("#st-level").onchange = e => { S.level[S.lang] = e.target.value; save(); toast("Level saved"); };
    $("#st-accent").onchange = e => { S.accent = e.target.value; save(); toast("Accent saved"); renderSettings(); };
    $("#st-style").onchange = e => { S.style = e.target.value; save(); toast("Session style saved"); };
    $("#st-explain").onchange = e => { S.explain = e.target.value; save(); toast("Saved"); };
    let armed = false;
    $("#st-reset").onclick = () => { if (!armed) { armed = true; $("#st-confirm").hidden = false; return; } S.sessions = []; S.notes = []; S.done = {}; save(); toast("Reset done"); renderSettings(); };
  }

  /* ---------- card interactions ---------- */
  function go(step) {
    const n = V.list.length; if (!n) return;
    const fc = $("#fc");
    V.idx = (V.idx + step + n) % n;
    if (fc && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fc.classList.add("swipe"); fc.style.transform = `translateX(${step * -40}px)`; fc.style.opacity = "0";
      setTimeout(route, 160);
    } else route();
  }

  function bindCard() {
    app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(+b.dataset.go));
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { applyFilter(b.dataset.f); route(); b && requestAnimationFrame(() => { const a = app.querySelector(`[data-f="${b.dataset.f}"]`); a && a.scrollIntoView({ inline: "center", block: "nearest" }); }); });
    const sh = $("#shuffle"); if (sh) sh.onclick = () => { const n = V.list.length; if (n > 1) go(1 + Math.floor(Math.random() * (n - 1))); };
    $("#mic").addEventListener("click", () => launch(current()));
    app.querySelectorAll("[data-tile-mic]").forEach(m => m.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      const deck = findDeck(m.dataset.tileMic), cs = cardsOf(deck), o = orderFor(`deck-${deck.id}-${S.lang}`, cs);
      const c = o.order[o.today]; launch(c); window.open(GEMINI, "_blank", "noopener");
    }));
    const fc = $("#fc"); let x0 = null, y0 = 0, dx = 0;
    fc.addEventListener("pointerdown", e => { if (e.target.closest(".mic")) return; x0 = e.clientX; y0 = e.clientY; dx = 0; });
    fc.addEventListener("pointermove", e => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > Math.abs(e.clientY - y0)) fc.style.transform = `translateX(${dx}px) rotate(${dx / 30}deg)`; });
    const end = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); else { fc.classList.add("swipe"); fc.style.transform = ""; } };
    fc.addEventListener("pointerup", end); fc.addEventListener("pointercancel", end); fc.addEventListener("pointerleave", end);
  }

  /* ---------- read-aloud voices (device text-to-speech) ---------- */
  let voices = [];
  const tts = window.speechSynthesis;
  function loadVoices() { try { voices = tts ? tts.getVoices() : []; } catch (e) { voices = []; } }
  loadVoices(); if (tts) tts.onvoiceschanged = () => { loadVoices(); const vi = $("#vinfo"); if (vi) vi.textContent = voiceLabel(); };
  function pickVoice(lang) {
    const l = lang.toLowerCase();
    const list = voices.filter(v => v.lang.replace("_", "-").toLowerCase() === l);
    const score = v => (/premium|enhanced|natural|neural/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (/daniel|kate|serena|arthur|stephanie|samantha|ava|allison|zoe|evan|nathan|libby|sonia|ryan|jenny|aria|guy/i.test(v.name) ? 1 : 0) - (/novelty|bad|bells|whisper|zarvox|trinoids|albert|jester|organ|cellos|bubbles|boing|superstar|wobble/i.test(v.name) ? 10 : 0);
    return list.sort((a, b) => score(b) - score(a))[0] || null;
  }
  function voiceLabel() {
    if (!tts) return "This browser can't read aloud.";
    const v = pickVoice(S.accent);
    return v ? `Voice: ${v.name} (${S.accent === "en-GB" ? "UK" : "US"}). This is your device's computer voice, not a human recording.` : `No ${S.accent === "en-GB" ? "UK" : "US"} voice found on this device yet.`;
  }
  function speak(text, lang, hl) {
    if (!tts) { toast("Read-aloud isn't available in this browser"); return; }
    tts.cancel();
    const u = new SpeechSynthesisUtterance(text), v = pickVoice(lang);
    if (v) u.voice = v; else toast(`No ${lang === "en-GB" ? "UK" : "US"} voice on this device; using the default`);
    u.lang = lang; u.rate = S.slow ? 0.7 : 0.95;
    const spans = hl ? [...hl.querySelectorAll(".w")] : [];
    const clear = () => spans.forEach(s => s.classList.remove("hl"));
    u.onboundary = e => { if (e.name && e.name !== "word") return; clear(); let cur = null; for (const s of spans) if (+s.dataset.i <= e.charIndex) cur = s; if (cur) cur.classList.add("hl"); };
    u.onend = clear; u.onerror = clear;
    tts.speak(u);
  }
  app.addEventListener("click", e => {
    const b = e.target.closest("[data-say]");
    if (b) { e.preventDefault(); const text = b.dataset.text || (current() && current().topic); speak(text, b.dataset.say, b.dataset.text ? null : $("#say-text")); return; }
    const sl = e.target.closest("[data-slow]");
    if (sl) { e.preventDefault(); S.slow = !S.slow; save(); app.querySelectorAll("[data-slow]").forEach(x => { x.setAttribute("aria-pressed", S.slow); x.textContent = S.slow ? "Slow ✓" : "Slow"; }); }
  });

  /* ---------- launch flow ---------- */
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isMobile = isIOS || /Android|Mobi/i.test(navigator.userAgent);
  function steps() {
    if (isMobile) return [
      "In Gemini, long-press the message box and tap <b>Paste</b>" + (isIOS ? " (tap <b>Allow Paste</b> if iPhone asks)" : "") + ", then Send.",
      (S.style === "retell" ? "3-round retell: say “next” after each round. " : "") + "When Gemini says “Ready”, tap the <b>Live</b> button (the sound-wave icon) in the same chat and start speaking.",
      "After about 10 minutes say “I'm done, feedback please”. End Live and type “Write my report” for the written notes.",
      "Come back here, save one thing to remember, and mark the session done."];
    return [
      "In Gemini, click the message box and press <b>Ctrl+V</b> (or <b>⌘V</b>), then Enter.",
      "Gemini Live isn't in the web app yet: use the <b>mic</b> in the chat box to speak, or continue on your phone.",
      "After about 10 minutes, say or type “I'm done, feedback please”.",
      "Come back here, save one thing to remember, and mark the session done."];
  }
  function copy(text) {
    let ok = false;
    try {
      const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length); ok = document.execCommand("copy"); ta.remove();
    } catch (e) {}
    try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(() => {}); ok = ok || !!navigator.clipboard; } catch (e) {}
    return ok;
  }
  let lastCard = null, lastPrompt = "";
  function launch(c) {
    lastCard = c;
    const lang = c.english ? "en" : S.lang;
    lastPrompt = P.build({ lang, level: S.level[lang], explain: S.explain, style: S.style, accent: S.accent }, c);
    const ok = copy(lastPrompt);
    $("#sheet-title").textContent = ok ? "Prompt copied ✓" : "Copy the prompt below";
    $("#sheet-steps").innerHTML = steps().map(s => `<li>${s}</li>`).join("");
    $("#sheet-prompt").textContent = lastPrompt;
    $(".prompt-view").open = !ok;
    $("#sheet-note").value = "";
    $("#sheet").hidden = false;
  }
  $("#sheet-copy").onclick = () => toast(copy(lastPrompt) ? "Copied again" : "Select the prompt text and copy it");
  $("#sheet-close").onclick = () => { $("#sheet").hidden = true; };
  $("#sheet").addEventListener("click", e => { if (e.target.id === "sheet") $("#sheet").hidden = true; });
  $("#sheet-done").onclick = () => {
    if (!lastCard) return;
    const day = dayKey();
    S.sessions.push({ day, lang: S.lang, id: lastCard.id, topic: lastCard.topic });
    S.done[lastCard.id] = day;
    const t = $("#sheet-note").value.trim();
    if (t) S.notes.push({ id: String(Date.now()), day, lang: S.lang, text: t, topic: lastCard.topic });
    save(); $("#sheet").hidden = true; toast(`Nice! ${streak()} day streak`); route();
  };

  let tt;
  function toast(m) { const el = $("#toast"); el.textContent = m; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2200); }

  /* ---------- language + routing ---------- */
  function setLang(l, stay) {
    S.lang = l; save(); V.key = "";
    document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    document.documentElement.lang = l;
    if (stay) renderSettings(); else route();
  }
  document.querySelectorAll(".langs button").forEach(b => b.onclick = () => setLang(b.dataset.lang));

  function route() {
    const h = location.hash.slice(1);
    if (h.startsWith("deck-")) renderDeck(h.slice(5));
    else if (h === "tips") renderTips();
    else if (h === "notebook") renderNotebook();
    else if (h === "settings") renderSettings();
    else renderHome();
  }
  let lastHash = location.hash;
  window.addEventListener("hashchange", () => { V.key = ""; route(); if (location.hash !== lastHash) window.scrollTo(0, 0); lastHash = location.hash; });
  document.addEventListener("keydown", e => {
    if (e.target.closest("input,textarea,select") || !$("#sheet").hidden) { if (e.key === "Escape") $("#sheet").hidden = true; return; }
    if (!$("#fc")) return;
    if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
  });
  setLang(S.lang);

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
  }
}
