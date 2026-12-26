/* Kitkit: driving licence practice. One page, no login, no framework.
   Progress lives in this browser (localStorage). */
(() => {
'use strict';

const $ = s => document.querySelector(s);
const view = $('#view'), bar = $('#bar'), live = $('#live'), dialog = $('#dialog');
const asset = name => `${document.body.dataset.base}${name}?v=${document.body.dataset.v}`;
const EXAM = JSON.parse($('#exam').textContent);
const TOPICS = ['signs', 'rules', 'driving', 'behaviour', 'mechanics', 'fire'];

/* ---------- words ---------- */
const TEXT = {
  am: {
    title: 'ቅጥቅጥ (Kitkit) · የመንጃ ፈቃድ ፈተና ልምምድ', brand: 'ቅጥቅጥ', practice: 'ልምምድ', progress: 'ውጤቴ', theme: 'ብርሃን / ጨለማ', soundOn: 'ድምፅ አጥፋ', soundOff: 'ድምፅ አብራ', langName: 'Switch to English', langBtn: 'EN',
    h1: 'ለመንጃ ፈቃድ ፈተና ይዘጋጁ', lead: '{n} ጥያቄዎች በአማርኛ። መልስዎን ወዲያውኑ ይወቁ፣ ከስህተትዎ ይማሩ።',
    startExam: 'የሙከራ ፈተና ጀምር', quick: '10 ጥያቄ ተለማመድ',
    examNote: 'የሙከራ ፈተና፦ {q} ጥያቄ፣ {m} ደቂቃ፣ ለማለፍ {p}%። ይህ የልምምድ መመዘኛ ነው፤ ትክክለኛውን ከማሰልጠኛ ተቋምዎ ያረጋግጡ።',
    signQ: 'ይህ ምልክት ምን ማለት ነው?', nextSign: 'ሌላ ምልክት',
    topics: 'በርዕስ ይለማመዱ', count: 'የጥያቄ ብዛት', all: 'ሁሉም', known: '{a} ከ {b} በትክክል ተመልሷል',
    signs: 'የመንገድ ምልክቶች', rules: 'የትራፊክ ህግ', driving: 'ጥንቃቄ የተሞላ ማሽከርከር', behaviour: 'የአሽከርካሪ ባህሪ', mechanics: 'የተሽከርካሪ ክፍሎች', fire: 'የእሳት አደጋ',
    yours: 'ደግመው ይስሩ', mistakes: 'የተሳሳትኳቸው', mistakesD: 'በትክክል ሲመልሱ ከዚህ ይወጣሉ', saved: 'ያስቀመጥኳቸው', savedD: 'በኋላ ለማየት ያስቀመጧቸው ጥያቄዎች',
    resume: 'ያልጨረሱት አለ፦ {w}፣ {a} ከ {b} ተመልሷል', cont: 'ቀጥል', discard: 'ሰርዝ', left: 'የቀረው ጊዜ {t}',
    exam: 'የሙከራ ፈተና', mixed: 'ድብልቅ ልምምድ', of: '{a} ከ {b}',
    save: 'ጥያቄውን አስቀምጥ', unsave: 'ከተቀመጡት አስወግድ', flag: 'ለመከለስ ምልክት አድርግ', unflag: 'ምልክቱን አንሳ', prev: 'ተመለስ', next: 'ቀጣይ', finish: 'ጨርስ', map: 'ሁሉም ጥያቄዎች', quit: 'ውጣ',
    right: 'ትክክል!', wrong: 'ስህተት። ትክክለኛው መልስ {n} ነው።',
    keys: 'በቁልፍ ሰሌዳ፦ 1–4 መልስ፣ Enter ቀጣይ',
    submitT: 'ፈተናውን ያስረክቡ?', submitLeft: '{n} ጥያቄ አልተመለሰም። ያልተመለሰ ጥያቄ እንደ ስህተት ይቆጠራል።', submitAll: 'ሁሉንም ጥያቄዎች መልሰዋል።', submit: 'አስረክብ', back: 'ወደ ጥያቄዎች ተመለስ',
    leaveT: 'ከፈተናው ይውጡ?', leaveP: 'መልሶችዎ ተቀምጠዋል። ሰዓቱ ግን መቁጠሩን ይቀጥላል።', stay: 'ፈተናውን ቀጥል',
    discardT: 'ያልጨረሱትን ይሰርዙ?', discardP: 'አዲስ ሲጀምሩ ያልጨረሱት ይጠፋል።', keep: 'ተው',
    pass: 'አልፈዋል!', fail: 'ገና ይቀራል', done: 'ልምምዱ ተጠናቋል', passNote: 'ለማለፍ {p}% ያስፈልጋል።', took: 'የወሰደው ጊዜ {t}', timeUp: 'ሰዓቱ አልቋል።',
    again: 'እንደገና', redo: 'የተሳሳቱትን ድገም ({n})', home: 'ወደ መጀመሪያ',
    byTopic: 'በርዕስ', review: 'መልሶችን ይከልሱ', onlyWrong: 'የተሳሳቱ', yourA: 'የእርስዎ መልስ', rightA: 'ትክክለኛ መልስ', noA: 'አልተመለሰም', allRight: 'አንድም ስህተት የለም!',
    seen: 'የሰሯቸው ጥያቄዎች', acc: 'ትክክለኛ መልስ', exams: 'ያለፏቸው ፈተናዎች', history: 'ያለፉት ሙከራዎች', noHist: 'እስካሁን ምንም አልሰሩም። በ10 ጥያቄ ይጀምሩ።',
    reset: 'ውጤቴን በሙሉ አጥፋ', resetT: 'ውጤትዎ በሙሉ ይጥፋ?', resetP: 'ታሪክዎ፣ የተሳሳቷቸውና ያስቀመጧቸው ጥያቄዎች ይጠፋሉ። መመለስ አይቻልም።', del: 'አጥፋ',
    loading: 'ጥያቄዎቹ እየተጫኑ ነው…', loadErr: 'ጥያቄዎቹን መጫን አልተቻለም። ግንኙነትዎን አረጋግጠው እንደገና ይሞክሩ።', retry: 'እንደገና ሞክር', signAlt: 'የመንገድ ምልክት',
  },
  en: {
    title: 'Kitkit (ቅጥቅጥ) · Ethiopian driving licence practice', brand: 'Kitkit', practice: 'Practice', progress: 'Progress', theme: 'Light / dark', soundOn: 'Mute sounds', soundOff: 'Turn sounds on', langName: 'ወደ አማርኛ ቀይር', langBtn: 'አማ',
    h1: 'Get ready for your driving licence test', lead: '{n} questions in Amharic. See the answer straight away and learn from your mistakes.',
    startExam: 'Start a mock exam', quick: 'Practise 10 questions',
    examNote: 'Mock exam: {q} questions, {m} minutes, {p}% to pass. These are practice settings, so check the real ones with your driving school.',
    signQ: 'What does this sign mean?', nextSign: 'Another sign',
    topics: 'Practise by topic', count: 'Questions', all: 'All', known: '{a} of {b} answered right',
    signs: 'Road signs', rules: 'Traffic rules', driving: 'Safe driving', behaviour: 'Driver behaviour', mechanics: 'Vehicle parts', fire: 'Fire safety',
    yours: 'Go over again', mistakes: 'My mistakes', mistakesD: 'Answer one right and it leaves this list', saved: 'Saved', savedD: 'Questions you kept for later',
    resume: 'Unfinished: {w}, {a} of {b} answered', cont: 'Continue', discard: 'Discard', left: 'Time left {t}',
    exam: 'Mock exam', mixed: 'Mixed practice', of: '{a} of {b}',
    save: 'Save question', unsave: 'Remove from saved', flag: 'Flag for review', unflag: 'Remove flag', prev: 'Back', next: 'Next', finish: 'Finish', map: 'All questions', quit: 'Leave',
    right: 'Correct!', wrong: 'Not quite. The right answer is {n}.',
    keys: 'Keyboard: 1–4 to answer, Enter for next',
    submitT: 'Hand in your exam?', submitLeft: '{n} not answered. Blank questions count as wrong.', submitAll: 'You answered every question.', submit: 'Hand in', back: 'Back to questions',
    leaveT: 'Leave the exam?', leaveP: 'Your answers are saved. The clock keeps running.', stay: 'Stay',
    discardT: 'Discard your unfinished quiz?', discardP: 'Starting a new one removes it.', keep: 'Keep it',
    pass: 'You passed!', fail: 'Not there yet', done: 'Practice finished', passNote: 'You need {p}% to pass.', took: 'Time taken {t}', timeUp: 'Time ran out.',
    again: 'Go again', redo: 'Redo mistakes ({n})', home: 'Home',
    byTopic: 'By topic', review: 'Review answers', onlyWrong: 'Wrong', yourA: 'Your answer', rightA: 'Right answer', noA: 'Not answered', allRight: 'No mistakes at all!',
    seen: 'Questions tried', acc: 'Answered right', exams: 'Exams passed', history: 'Past attempts', noHist: 'Nothing here yet. Start with 10 questions.',
    reset: 'Erase all my progress', resetT: 'Erase all your progress?', resetP: 'Your history, mistakes and saved questions will be removed. This cannot be undone.', del: 'Erase',
    loading: 'Loading the questions…', loadErr: 'The questions could not be loaded. Check your connection and try again.', retry: 'Try again', signAlt: 'Road sign',
  },
};
const t = (k, v) => (TEXT[S.prefs.lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- saved state ---------- */
const KEY = 'fetena.v1';
const fresh = () => ({ prefs: { lang: 'am', sound: true, len: 20 }, stats: {}, saved: [], tries: [], session: null });
let S = fresh();
/* Saved data is checked piece by piece: whatever is damaged, or mentions a
   question that has since been removed, is dropped and the rest is kept. */
const KINDS = [...TOPICS, 'exam', 'mixed', 'mistakes', 'saved'];
const list = x => Array.isArray(x) ? x : [];
const goodRun = x => KINDS.includes(x?.kind) && Number.isFinite(x.at) && list(x.ids).length > 0 && list(x.ans).length === x.ids.length
  && x.ids.every((id, i) => BY.has(id) && (x.ans[i] === null || x.ans[i] in BY.get(id).o));
function load() {
  let old;
  try { old = JSON.parse(localStorage.getItem(KEY)); } catch { /* damaged or blocked storage */ }
  const s = fresh(), p = old?.prefs, run = old?.session;
  if (p?.lang === 'en') s.prefs.lang = 'en';
  if (p?.sound === false) s.prefs.sound = false;
  if ([10, 20, 0].includes(p?.len)) s.prefs.len = p.len;
  if (['light', 'dark'].includes(p?.theme)) s.prefs.theme = p.theme;
  for (const [id, x] of Object.entries(old?.stats ?? {})) {
    if (BY.has(+id) && x?.n > 0 && x.r >= 0 && x.r <= x.n) s.stats[id] = { n: +x.n, r: +x.r, ok: x.ok === true };
  }
  s.saved = [...new Set(list(old?.saved))].filter(id => BY.has(id));
  s.tries = list(old?.tries).filter(x => goodRun(x) && Number.isFinite(x.secs))
    .map(x => ({ ...x, right: score(x) })).slice(0, 30);
  if (goodRun(run) && run.i in run.ids && (run.kind === 'exam' ? Number.isFinite(run.ends) : !run.ends)) {
    s.session = { ...run, flags: list(run.flags) };
  }
  S = s;
}
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private mode */ } };

/* ---------- questions ---------- */
let BANK = [], BY = new Map();
const isRight = (id, a) => a === BY.get(id).a;
const score = r => r.ids.filter((id, i) => isRight(id, r.ans[i])).length;
const passed = r => score(r) * 100 / r.ids.length >= EXAM.passPercent;
const mistakes = () => BANK.filter(q => S.stats[q.id]?.ok === false);
const saved = () => S.saved.map(id => BY.get(id)).filter(Boolean);
const record = (id, ok) => {
  const s = S.stats[id] ??= { n: 0, r: 0, ok };
  s.n++; s.r += ok ? 1 : 0; s.ok = ok;
};
const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
/* Take n questions, never two wordings of the same one. */
const take = (list, n, used = new Set()) => {
  const out = [];
  for (const q of list) {
    if (out.length >= n) break;
    if (!used.has(q.g)) { used.add(q.g); out.push(q); }
  }
  return out;
};
/* Practice favours questions not seen yet, then ones last answered wrong. */
const practiceOrder = list => shuffle(list)
  .map(q => [q, Math.random() + (S.stats[q.id] ? (S.stats[q.id].ok ? 0 : .7) : 1)])
  .sort((a, b) => b[1] - a[1]).map(x => x[0]);
/* The exam mixes topics by their size, with at least 5 road signs. */
const examSet = () => {
  const used = new Set(), n = EXAM.questions;
  const signs = take(shuffle(BANK.filter(q => q.t === 'signs')), Math.min(5, n), used);
  return shuffle([...signs, ...take(shuffle(BANK), n - signs.length, used)]);
};

/* ---------- sound ---------- */
const clips = {};
const play = name => {
  if (!S.prefs.sound) return;
  const a = clips[name] ??= new Audio(asset(`audio/${name}.mp3`));
  a.currentTime = 0; a.volume = .5;
  a.play().catch(() => {});
};

/* ---------- drawings ---------- */
const svg = (d, box = 24) => `<svg viewBox="0 0 ${box} ${box}" aria-hidden="true">${d}</svg>`;
const I = {
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>'),
  moon: svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'),
  sound: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 8.5a5 5 0 0 1 0 7"/>'),
  mute: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>'),
  mark: svg('<path d="M6 3h12v18l-6-4.5L6 21z"/>'),
  flag: svg('<path d="M5 22V3h13l-3 4.5 3 4.5H5"/>'),
  grid: svg('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  prev: svg('<path d="M14 6l-6 6 6 6"/>'),
  yes: svg('<path d="M5 13l5 5L20 7"/>'),
  no: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
};
/* Topic icons use the shapes of real road signs. */
const tri = p => `<svg class="t" viewBox="0 0 52 52" aria-hidden="true"><path d="M26 5 49 45H3z" fill="#fff" stroke="#d8232a" stroke-width="5" stroke-linejoin="round"/>${p}</svg>`;
const disc = (fill, ring, p) => `<svg class="t" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22.5" fill="${fill}" stroke="${ring}" stroke-width="5"/>${p}</svg>`;
const ICON = {
  signs: `<svg class="t" viewBox="0 0 52 52" aria-hidden="true"><path d="M26 2 50 26 26 50 2 26z" fill="#10231b"/><path d="M26 5 47 26 26 47 5 26z" fill="#fff"/><path d="M26 13 39 26 26 39 13 26z" fill="#ffc21a"/></svg>`,
  rules: disc('#fff', '#d8232a', '<text x="26" y="34" text-anchor="middle" font-size="20" font-weight="800" fill="#10231b">50</text>'),
  driving: tri('<path d="M24 41c-6-6 8-9 2-16" fill="none" stroke="#10231b" stroke-width="4.5" stroke-linecap="round"/>'),
  behaviour: disc('#1668b0', '#1668b0', '<circle cx="26" cy="18" r="6" fill="#fff"/><path d="M14 39c0-15 24-15 24 0z" fill="#fff"/>'),
  mechanics: disc('#1668b0', '#1668b0', '<path d="M36 17a8 8 0 0 1-10.5 9.5L18 36a3 3 0 0 1-4-4l9-7.5A8 8 0 0 1 32 14l-4 4.5 3 3z" fill="#fff"/>'),
  fire: `<svg class="t" viewBox="0 0 52 52" aria-hidden="true"><rect x="3" y="3" width="46" height="46" rx="6" fill="#d8232a"/><path d="M27 10c2 8 11 11 11 20a12 12 0 0 1-24 0c0-5 3-8 5-11 1 3 2 4 4 5 2-4 1-9 4-14z" fill="#fff"/></svg>`,
};
const signal = on => `<div class="signal" data-on="${on}" aria-hidden="true"><span class="s"></span><span class="w"></span><span class="g"></span></div>`;
const signPic = (q, cls = '') => q.img ? `<div class="sign ${cls}"><img src="${asset(q.img)}" alt="${t('signAlt')}" width="300" height="300"></div>` : '';
const lane = f => `<div class="lane"><i style="transform:scaleX(${f})"></i></div>`;
const btn = (act, label, cls = '', x = '') => `<button class="btn ${cls}" data-act="${act}" ${x}>${label}</button>`;
const iconBtn = (act, icon, label, on) => `<button class="icon ${on ? 'on' : ''}" data-act="${act}" aria-label="${label}" title="${label}">${icon}</button>`;
/* Questions are always Amharic, so mark them for screen readers. */
const options = (q, chosen, reveal, just) => `<div class="opts" lang="am">${q.o.map((o, i) => {
  const c = reveal ? (i === q.a ? 'right' : i === chosen ? `wrong ${just ? 'now' : ''}` : '') : i === chosen ? 'sel' : '';
  const mark = reveal && i === q.a ? I.yes : reveal && i === chosen ? I.no : '<i></i>';
  return `<button class="opt ${c}" data-act="answer" data-i="${i}" ${reveal ? 'disabled' : `aria-pressed="${i === chosen}"`}><span class="n">${i + 1}</span><span>${esc(o)}</span>${mark}</button>`;
}).join('')}</div>`;
const clock = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
const titleOf = s => s.kind === 'exam' ? t('exam') : t(s.kind);

/* ---------- screens ---------- */
let route = 'home', teaser = null, teaserPick = null, shown = null, revAll = false, just = false;

function drawBar() {
  const tab = (r, k) => `<button class="tab" data-act="go" data-to="${r}" ${route === r ? 'aria-current="page"' : ''}>${t(k)}</button>`;
  const dark = document.documentElement.dataset.theme === 'dark';
  bar.innerHTML = `<button class="brand" data-act="go" data-to="home" aria-label="${t('brand')}">${['logo.svg', 'mark.svg'].map(f => `<img src="${asset(f)}" alt="" decoding="sync">`).join('')}</button>
    <nav>${tab('home', 'practice')}${tab('progress', 'progress')}</nav>
    <button class="icon" lang="${S.prefs.lang === 'am' ? 'en' : 'am'}" data-act="lang" aria-label="${t('langName')}" title="${t('langName')}">${t('langBtn')}</button>
    ${iconBtn('sound', S.prefs.sound ? I.sound : I.mute, t(S.prefs.sound ? 'soundOn' : 'soundOff'))}
    ${iconBtn('theme', dark ? I.sun : I.moon, t('theme'))}`;
}

function teaserHtml() {
  const q = teaser, answered = teaserPick !== null, ok = answered && teaserPick === q.a;
  return `<section class="board" id="teaser">${signPic(q, answered ? '' : 'pop')}<h2>${t('signQ')}</h2>
    ${options(q, teaserPick, answered, true)}
    <div class="foot"><span>${answered ? (ok ? t('right') : t('wrong', { n: q.a + 1 })) : ''}</span><button class="link" data-act="sign">${t('nextSign')}</button></div></section>`;
}
const newTeaser = () => {
  teaser = shuffle(BANK.filter(q => q.img && q !== teaser))[0]; teaserPick = null;
};

/* The unfinished quiz. An exam also shows its clock, which never stops. */
const resumeHtml = s => `<div class="resume"><span>${t('resume', { w: titleOf(s), a: s.ans.filter(a => a !== null).length, b: s.ids.length })}
      ${s.ends ? `<small>${t('left', { t: '<b class="num" data-left></b>' })}</small>` : ''}</span>
      <span class="row">${btn('discard', t('discard'), 'ghost')}${btn('resume', t('cont'))}</span></div>`;

function home() {
  if (!teaser) newTeaser();
  const s = S.session, m = mistakes().length, sv = saved().length;
  const pick = (act, k, d, n) => `<button class="pick" data-act="start" data-kind="${act}" ${n ? '' : 'disabled'}><span>${t(k)}<small>${t(d)}</small></span><span class="num">${n}</span></button>`;
  // Newcomers are led to a short practice; the exam leads once there is a past attempt.
  const newcomer = !S.tries.length;
  const quick = btn('start', t('quick'), newcomer ? 'main' : '', 'data-kind="mixed" data-n="10"');
  const exam = btn('start', t('startExam'), newcomer ? '' : 'main', 'data-kind="exam"');
  return `${s ? resumeHtml(s) : ''}
    <div class="hero"><div><h1 tabindex="-1">${t('h1')}</h1><p class="lead">${t('lead', { n: BANK.length })}</p>
      <div class="row">${newcomer ? quick + exam : exam + quick}</div>
      <p class="fine">${t('examNote', { q: EXAM.questions, m: EXAM.minutes, p: EXAM.passPercent })}</p></div>${teaserHtml()}</div>
    <section class="sec" style="margin-top:0"><header><h2>${t('topics')}</h2><div class="seg-l"><span>${t('count')}</span><div class="seg">${[10, 20, 0].map(n =>
      `<button data-act="len" data-n="${n}" aria-pressed="${S.prefs.len === n}">${n || t('all')}</button>`).join('')}</div></div></header>
    <div class="topics">${TOPICS.map(k => {
      const list = BANK.filter(q => q.t === k), ok = list.filter(q => S.stats[q.id]?.ok).length;
      return `<button class="topic" data-act="start" data-kind="${k}">${ICON[k]}<b>${t(k)}</b><small class="num">${t('known', { a: ok, b: list.length })}</small>${lane(ok / list.length)}</button>`;
    }).join('')}</div></section>
    <section class="sec"><header><h2>${t('yours')}</h2></header><div class="pair">${pick('mistakes', 'mistakes', 'mistakesD', m)}${pick('saved', 'saved', 'savedD', sv)}</div></section>`;
}

function quiz() {
  const s = S.session, n = s.ids.length, id = s.ids[s.i], q = BY.get(id), a = s.ans[s.i];
  const exam = s.kind === 'exam', reveal = !exam && a !== null, last = s.i === n - 1;
  const p = (exam ? s.ans.filter(x => x !== null).length : s.i + (reveal ? 1 : 0)) / n;
  const flagged = s.flags.includes(id), kept = S.saved.includes(id);
  return `<div class="quiz"><div class="qtop"><span class="count num">${t('of', { a: s.i + 1, b: n })}</span><span class="what">${titleOf(s)}</span>
      ${exam ? `<span class="timer num" id="timer" role="timer"></span>${iconBtn('flag', I.flag, t(flagged ? 'unflag' : 'flag'), flagged)}`
        : iconBtn('save', I.mark, t(kept ? 'unsave' : 'save'), kept)}
      ${iconBtn('go', I.close, t('quit'))}</div>
    <div class="road" style="--p:${p}"><i></i><div class="car"><img src="${asset('mark.svg')}" alt="" decoding="sync"></div></div>
    <div class="qgrid">${signal(reveal ? (a === q.a ? 'go' : 'stop') : 'wait')}
      <div class="q ${q.img ? 'pic' : ''}">${signPic(q)}<h1 tabindex="-1" lang="am">${esc(q.q)}</h1>${options(q, a, reveal, just)}</div></div>
    <div class="dock">${btn('prev', I.prev + t('prev'), '', s.i ? '' : 'disabled')}${exam ? btn('map', I.grid, '', `aria-label="${t('map')}" title="${t('map')}"`) : ''}
      <p class="${reveal ? `verdict ${a === q.a ? 'go' : 'stop'}` : 'keys'}">${reveal ? (a === q.a ? t('right') : t('wrong', { n: q.a + 1 })) : t('keys')}</p>
      ${last ? btn('finish', t('finish'), 'main', !exam && !reveal ? 'disabled' : '') : btn('next', t('next'), 'main', !exam && !reveal ? 'disabled' : '')}</div></div>`;
}

function result() {
  const r = shown, n = r.ids.length, exam = r.kind === 'exam';
  const right = score(r), pct = Math.round(right / n * 100);
  const pass = passed(r), wrong = r.ids.filter((id, i) => !isRight(id, r.ans[i]));
  const rows = TOPICS.map(k => [k, r.ids.map((id, i) => [id, i]).filter(([id]) => BY.get(id).t === k)]).filter(x => x[1].length);
  const items = r.ids.map((id, i) => {
    const q = BY.get(id), a = r.ans[i], ok = a === q.a;
    if (!revAll && ok) return '';
    const kept = S.saved.includes(id);
    return `<article><span class="no num">${i + 1}</span><div lang="am">${signPic(q)}<h3>${esc(q.q)}</h3>
      ${ok ? '' : `<p class="a stop">${I.no}<span><span class="sr" lang="${S.prefs.lang}">${t('yourA')}: </span>${a === null ? t('noA') : esc(q.o[a])}</span></p>`}
      <p class="a go">${I.yes}<span><span class="sr" lang="${S.prefs.lang}">${t('rightA')}: </span>${esc(q.o[q.a])}</span></p></div>
      <button class="icon ${kept ? 'on' : ''}" data-act="save" data-id="${id}" aria-label="${t(kept ? 'unsave' : 'save')}" title="${t(kept ? 'unsave' : 'save')}">${I.mark}</button></article>`;
  }).join('');
  return `<div class="res">${signal(exam ? (pass ? 'go' : 'stop') : 'all')}<div><div class="big num">${right}<small> / ${n}</small></div>
      <h1 tabindex="-1">${exam ? t(pass ? 'pass' : 'fail') : t('done')} <span class="num pct">${pct}%</span></h1>
      <p>${r.late ? t('timeUp') + ' ' : ''}${exam ? t('passNote', { p: EXAM.passPercent }) + ' ' : ''}${t('took', { t: clock(r.secs) })}</p>
      <div class="row">${r.kind === 'mistakes' || r.kind === 'saved' ? '' : btn('start', t('again'), 'main', `data-kind="${r.kind}" data-n="${n}"`)}${wrong.length ? btn('redo', t('redo', { n: wrong.length })) : ''}${btn('go', t('home'), '', 'data-to="home"')}</div></div></div>
    ${rows.length > 1 ? `<section class="sec"><header><h2>${t('byTopic')}</h2></header><div class="bars">${rows.map(([k, l]) => {
      const ok = l.filter(([id, i]) => isRight(id, r.ans[i])).length;
      return `<div><span>${t(k)}</span>${lane(ok / l.length)}<span class="num">${ok}/${l.length}</span></div>`;
    }).join('')}</div></section>` : ''}
    <section class="sec"><header><h2>${t('review')}</h2><div class="seg"><button data-act="rev" data-all="" aria-pressed="${!revAll}">${t('onlyWrong')} (${wrong.length})</button><button data-act="rev" data-all="1" aria-pressed="${revAll}">${t('all')} (${n})</button></div></header>
    <div class="rev">${items || `<p class="empty">${t('allRight')}</p>`}</div></section>`;
}

function progress() {
  const st = BANK.map(q => S.stats[q.id]).filter(Boolean);
  const n = st.reduce((s, x) => s + x.n, 0), r = st.reduce((s, x) => s + x.r, 0);
  const exams = S.tries.filter(x => x.kind === 'exam');
  const when = d => S.prefs.lang === 'am' ? new Date(d).toLocaleDateString('am-ET-u-ca-ethiopic', { day: 'numeric', month: 'long', year: 'numeric' })
    : new Date(d).toLocaleString('en', { dateStyle: 'medium', timeStyle: 'short' });
  return `${S.session?.ends ? resumeHtml(S.session) : ''}<h1 class="page" tabindex="-1">${t('progress')}</h1>
    <dl class="facts num"><div><dt>${t('seen')}</dt><dd>${st.length}<small> / ${BANK.length}</small></dd></div>
      <div><dt>${t('acc')}</dt><dd>${n ? Math.round(r / n * 100) + '%' : '–'}</dd></div>
      <div><dt>${t('exams')}</dt><dd>${exams.filter(passed).length}<small> / ${exams.length}</small></dd></div></dl>
    <section class="sec"><header><h2>${t('byTopic')}</h2></header><div class="bars">${TOPICS.map(k => {
      const l = BANK.filter(q => q.t === k), ok = l.filter(q => S.stats[q.id]?.ok).length;
      return `<div><span>${t(k)}</span>${lane(ok / l.length)}<span class="num">${ok}/${l.length}</span></div>`;
    }).join('')}</div></section>
    <section class="sec"><header><h2>${t('history')}</h2></header>${S.tries.length ? `<div class="hist">${S.tries.map((x, i) =>
      `<button data-act="open" data-i="${i}"><span class="dot ${x.kind === 'exam' ? (passed(x) ? 'go' : 'stop') : ''}"></span><span>${titleOf(x)}<small>${when(x.at)}</small></span><span class="num">${x.right}/${x.ids.length}</span></button>`).join('')}</div>`
      : `<div class="empty">${t('noHist')}<br>${btn('start', t('quick'), 'main', 'data-kind="mixed" data-n="10"')}</div>`}</section>
    ${st.length || S.saved.length || S.tries.length ? `<p class="sec"><button class="link" data-act="reset">${t('reset')}</button></p>` : ''}`;
}

const SCREENS = { home, quiz, result, progress };
function draw() {
  document.documentElement.lang = S.prefs.lang;
  document.title = t('title');
  drawBar();
  view.innerHTML = SCREENS[route]();
  tick();
}
/* Redraw with a soft cross-fade where the browser supports it. */
function show(to, { top = true, push = true } = {}) {
  if (to === 'quiz' && !S.session) to = 'home';
  if (to === 'result' && !shown) to = 'home';
  const moved = to !== route;
  route = to;
  if (moved && push) history.pushState({ to }, '', '#' + to);
  const run = () => {
    draw();
    if (top) { scrollTo(0, 0); view.querySelector('h1')?.focus({ preventScroll: true }); }
  };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(run).finished.catch(() => {});
  } else run();
}
addEventListener('popstate', () => { dialog.close(); show(SCREENS[location.hash.slice(1)] ? location.hash.slice(1) : 'home', { push: false }); });

/* ---------- a quiz from start to finish ---------- */
function begin(kind, list) {
  if (!list.length) return;
  const now = Date.now();
  S.session = { kind, ids: list.map(q => q.id), ans: list.map(() => null), flags: [], i: 0, at: now, ends: kind === 'exam' ? now + EXAM.minutes * 60000 : null };
  persist();
  just = false;
  list.forEach(q => { if (q.img) new Image().src = asset(q.img); });
  show('quiz');
}
/* Never replace an unfinished quiz without asking. */
const replacing = go => S.session ? ask(t('discardT'), t('discardP'), t('discard'), t('keep'), go) : go();
function start(kind, n) {
  replacing(() => {
    if (kind === 'exam') return begin(kind, examSet());
    const pool = kind === 'mixed' ? BANK : kind === 'mistakes' ? mistakes() : kind === 'saved' ? saved() : BANK.filter(q => q.t === kind);
    const max = n || S.prefs.len || Infinity;
    // Review lists keep every question, even two wordings of the same one.
    begin(kind, kind === 'mistakes' || kind === 'saved' ? shuffle(pool).slice(0, max) : take(practiceOrder(pool), max));
  });
}
function answer(i) {
  if (route === 'home') {
    if (teaserPick !== null) return;
    teaserPick = i;
    const ok = i === teaser.a;
    record(teaser.id, ok); persist();
    play(ok ? 'rightanswer' : 'wronganswer');
    live.textContent = ok ? t('right') : t('wrong', { n: teaser.a + 1 });
    $('#teaser').outerHTML = teaserHtml();
    $('#teaser .link').focus({ preventScroll: true });
    return;
  }
  const s = S.session, q = BY.get(s.ids[s.i]);
  if (i >= q.o.length) return;
  if (s.kind === 'exam') {
    s.ans[s.i] = s.ans[s.i] === i ? null : i;
    persist(); draw();
    view.querySelector(`.opt[data-i="${i}"]`).focus({ preventScroll: true });
    return;
  }
  if (s.ans[s.i] !== null) return;
  const ok = i === q.a;
  s.ans[s.i] = i; record(q.id, ok); persist();
  play(ok ? 'rightanswer' : 'wronganswer');
  just = true; draw(); just = false;
  live.textContent = ok ? t('right') : t('wrong', { n: q.a + 1 });
  view.querySelector('.dock .main').focus({ preventScroll: true });
  // On a small screen the right answer can be below the fold.
  view.querySelector('.opt.right').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function move(to) {
  const s = S.session;
  s.i = Math.max(0, Math.min(s.ids.length - 1, to));
  persist(); show('quiz');
}
function finish(late) {
  const s = S.session;
  if (!s) return;
  if (s.kind === 'exam') s.ids.forEach((id, i) => { if (s.ans[i] !== null) record(id, isRight(id, s.ans[i])); });
  const end = late ? s.ends : Date.now();
  shown = { kind: s.kind, ids: s.ids, ans: s.ans, at: end, late: !!late, secs: Math.round((end - s.at) / 1000), right: score(s) };
  S.tries = [shown, ...S.tries].slice(0, 30);
  S.session = null; revAll = false;
  persist();
  dialog.close();
  show('result');
}
function askFinish() {
  const left = S.session.ans.filter(a => a === null).length;
  if (S.session.kind !== 'exam') return finish();
  ask(t('submitT'), left ? t('submitLeft', { n: left }) : t('submitAll'), t('submit'), t('back'), () => finish());
}
function tick() {
  const s = S.session;
  if (!s?.ends) return;
  const left = Math.max(0, Math.ceil((s.ends - Date.now()) / 1000));
  if (!left) return finish(true);      // also fires when returning after the time ran out
  const el = $('#timer'), note = $('[data-left]');
  if (el) { el.textContent = clock(left); el.classList.toggle('low', left <= 300); }
  if (note) note.textContent = clock(left);
}

/* ---------- dialogs ---------- */
let onYes = null;
/* `stay` makes the safe answer the main button. */
function ask(title, text, yes, no, then, stay) {
  onYes = then;
  dialog.innerHTML = `<h2 id="dlg-title">${title}</h2><p>${text}</p><div class="row">${btn('close', no, stay ? 'main' : '')}${btn('yes', yes, stay ? '' : 'main')}</div>`;
  if (!dialog.open) dialog.showModal();
}
function openMap() {
  const s = S.session;
  dialog.innerHTML = `<h2 id="dlg-title">${t('map')}</h2><div class="map num">${s.ids.map((id, i) =>
    `<button data-act="jump" data-i="${i}" class="${s.ans[i] !== null ? 'done' : ''} ${i === s.i ? 'cur' : ''} ${s.flags.includes(id) ? 'flag' : ''}" ${i === s.i ? 'autofocus' : ''} aria-label="${i + 1}${s.ans[i] === null ? ', ' + t('noA') : ''}">${i + 1}</button>`).join('')}</div>
    <div class="row">${btn('close', t('back'))}${btn('finish', t('submit'), 'main')}</div>`;
  dialog.showModal();
}
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

/* ---------- input ---------- */
const toggle = (list, x) => { const i = list.indexOf(x); i < 0 ? list.unshift(x) : list.splice(i, 1); };
const ACTS = {
  go: d => {
    const leave = () => show(d.to || 'home');
    if (route === 'quiz' && S.session?.ends) ask(t('leaveT'), t('leaveP'), t('quit'), t('stay'), leave, true); else leave();
  },
  lang: () => { S.prefs.lang = S.prefs.lang === 'am' ? 'en' : 'am'; persist(); show(route, { top: false }); },
  sound: () => { S.prefs.sound = !S.prefs.sound; persist(); drawBar(); play('rightanswer'); },
  theme: () => {
    const v = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    S.prefs.theme = document.documentElement.dataset.theme = v; persist(); paintChrome(); drawBar();
  },
  len: d => { S.prefs.len = +d.n; persist(); draw(); },
  start: d => start(d.kind, +d.n),
  resume: () => show('quiz'),
  discard: () => ask(t('discardT'), '', t('discard'), t('keep'), () => { S.session = null; persist(); show(route); }),
  sign: () => { newTeaser(); $('#teaser').outerHTML = teaserHtml(); $('#teaser .opt').focus({ preventScroll: true }); },
  answer: d => answer(+d.i),
  prev: () => move(S.session.i - 1),
  next: () => move(S.session.i + 1),
  jump: d => { dialog.close(); move(+d.i); },
  map: openMap,
  finish: askFinish,
  flag: () => { toggle(S.session.flags, S.session.ids[S.session.i]); persist(); draw(); },
  save: d => { toggle(S.saved, d.id ? +d.id : S.session.ids[S.session.i]); persist(); draw(); },
  redo: () => { const r = shown; replacing(() => begin('mistakes', shuffle(r.ids.filter((id, i) => !isRight(id, r.ans[i])).map(id => BY.get(id))))); },
  rev: d => { revAll = !!d.all; draw(); },
  open: d => { shown = S.tries[+d.i]; revAll = false; show('result'); },
  reset: () => ask(t('resetT'), t('resetP'), t('del'), t('keep'), () => { S = { ...fresh(), prefs: S.prefs }; shown = null; persist(); show('progress'); }),
  close: () => dialog.close(),
  yes: () => { const f = onYes; dialog.close(); f(); },
  reload: () => location.reload(),
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled) return;
  const act = b.dataset.act, id = b.dataset.id;
  ACTS[act](b.dataset);
  // Redrawing replaces the button that was pressed: give focus back to it.
  if (['flag', 'save', 'rev', 'len', 'sound', 'theme'].includes(act)) {
    const same = [...document.querySelectorAll(`[data-act="${act}"]`)];
    (same.find(x => x.dataset.id === id && x.dataset.n === b.dataset.n && x.dataset.all === b.dataset.all) || same[0])?.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', e => {
  // Holding a key down must not race through the questions.
  if (e.repeat && e.key === 'Enter') return e.preventDefault();
  if (route !== 'quiz' || dialog.open || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-4]$/.test(e.key)) return answer(e.key - 1);
  const main = view.querySelector('.dock .main');
  if (e.key === 'ArrowLeft' && S.session.i) move(S.session.i - 1);
  else if (e.key === 'ArrowRight' && !main.disabled && main.dataset.act === 'next') main.click();
  else if (e.key === 'Enter' && !e.target.closest('button') && !main.disabled) { e.preventDefault(); main.click(); }
  // In an exam, Enter on the chosen answer moves on rather than undoing it.
  else if (e.key === 'Enter' && e.target.matches('.opt.sel')) { e.preventDefault(); main.click(); }
});
const paintChrome = () => { $('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); };

/* ---------- go ---------- */
async function boot() {
  load();                               // language, for the error message
  paintChrome();
  document.documentElement.lang = S.prefs.lang;
  $('#loading').textContent = t('loading');
  try {
    const res = await fetch(asset('bank.json'));
    if (!res.ok) throw new Error(res.status);
    BANK = await res.json();
  } catch {
    view.innerHTML = `<div class="empty" style="margin-top:24px">${t('loadErr')}<br>${btn('reload', t('retry'), 'main')}</div>`;
    return;
  }
  BY = new Map(BANK.map(q => [q.id, q]));
  load();                               // everything, now that it can be checked
  const want = location.hash.slice(1);
  route = want === 'progress' || (want === 'quiz' && S.session) ? want : 'home';
  history.replaceState({ to: route }, '', '#' + route);
  draw();
  setInterval(tick, 500);
  document.addEventListener('visibilitychange', tick);
  // Another tab changed the progress: take it over instead of overwriting it.
  addEventListener('storage', e => {
    if (e.key !== KEY && e.key !== null) return;
    load(); dialog.close();
    if (route === 'quiz' && !S.session) show('home'); else draw();
  });
  if ('offline' in document.body.dataset) navigator.serviceWorker?.register('sw.js').catch(() => {});
}
boot();
})();
