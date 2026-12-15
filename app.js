/* MaZuZoBraveVoice – interfejs. Wymaga core.js, content.js, i18n.js. */
(function () {
  'use strict';

  var C = window.BVCore, K = window.BVContent, I = window.BVi18n;

  // ---------- adresy (do sprawdzenia przed publikacją) ----------
  var APP_URL = 'https://zondelekpp-wq.github.io/PaKuBraveVoice/';
  var ADDON_PKG = 'com.paku.bravevoice.alarm';
  var ADDON_URL = 'https://github.com/zondelekpp-wq/PaKuBraveVoice/releases/latest/download/PaKuBraveVoice-Alarm.apk';
  var COFFEE_URL = 'https://buymeacoffee.com/Hieronim';
  var GROUNDING_URL = 'https://zondelekpp-wq.github.io/PaKuGrounding/';
  var FAMILY = [
    { name: 'MaZuZoFamily', url: 'https://zondelekpp-wq.github.io/PaKuFamily/' },
    { name: 'MaZuZoReading', url: 'https://zondelekpp-wq.github.io/PaKu/' },
    { name: 'MaZuZoGrounding', url: GROUNDING_URL },
    { name: 'MaZuZoSteps', url: 'https://zondelekpp-wq.github.io/PaKuSteps/' },
    { name: 'MaZuZoBuddy', url: 'https://zondelekpp-wq.github.io/PaKuBuddy/' },
    { name: 'MaZuZoWord', url: 'https://zondelekpp-wq.github.io/PaKuWord/' }
  ];
  var PALETTES = {
    lavender: ['#5B3FC4', '#EAE3F8'], ocean: ['#1F5FA8', '#E1ECF8'], forest: ['#1F7A55', '#DDF3E8'],
    sunset: ['#B5640A', '#FFF1DE'], maple: ['#B3261E', '#FBE4E2']
  };

  // ---------- zapis stanu (tylko na urządzeniu) ----------
  var KEY = 'pakuBraveVoice.v1';
  var S = {
    ui: 'en', learn: 'en', strict: 'gentle', color: 'lavender', alarmN: 2, level: 'auto',
    alarm: { on: false, h: 7, m: 0, days: 31 },
    stats: {}, days: {}, recent: [], onboarded: false
  };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') Object.keys(saved).forEach(function (k) { S[k] = saved[k]; });
  } catch (e) { /* zepsuty zapis nie może zablokować aplikacji */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- pomocnicze ----------
  var app = document.getElementById('app');
  var sheetRoot = document.getElementById('sheet-root');
  var isAndroid = /Android/i.test(navigator.userAgent);
  var isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  function t(key, vars) {
    var pack = I.T[S.ui] || I.T.en;
    var s = key in pack ? pack[key] : I.T.en[key];
    if (typeof s === 'string' && vars) {
      Object.keys(vars).forEach(function (v) { s = s.split('{' + v + '}').join(vars[v]); });
    }
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function secs(ms) { return (ms / 1000).toFixed(1); }

  var ICONS = {
    grid: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
    ear: '<path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5s-1 3-3 4-4 0-4-2"/><path d="M9 9a3 3 0 0 1 6 0"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    alarm: '<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2"/><path d="M5 4 3 6"/><path d="M19 4l2 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    replay: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v1M14 20h1M18 18h3v3"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  // Teksty do odsłuchania (dla osób niewidomych i każdego, kto woli słuchać).
  var sayables = [];
  function sayBtn(text, lang, label) {
    sayables.push({ text: text, lang: lang || S.ui });
    return '<button class="mini" data-act="say" data-arg="' + (sayables.length - 1) + '" aria-label="' + esc(label || t('listen')) + '">' + icon('speaker') + '</button>';
  }

  function applyTheme() {
    var p = PALETTES[S.color] || PALETTES.lavender;
    document.documentElement.style.setProperty('--accent', p[0]);
    document.documentElement.style.setProperty('--accent-soft', p[1]);
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', p[0]);
    document.documentElement.lang = C.LOCALES[S.ui] || 'en';
  }

  // ---------- mowa: synteza ----------
  var voices = [];
  function loadVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; } }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

  function voiceFor(lang) {
    var loc = (C.LOCALES[lang] || lang).toLowerCase();
    var base = loc.split('-')[0];
    var exact = null, near = null;
    voices.forEach(function (v) {
      var vl = (v.lang || '').toLowerCase().replace('_', '-');
      if (vl === loc && !exact) exact = v;
      else if ((vl.split('-')[0] === base || (base === 'zh' && vl.indexOf('cmn') === 0)) && !near) near = v;
    });
    return exact || near;
  }

  /** Czyta tekst. Zwraca false, gdy w urządzeniu brak głosu dla języka. */
  function speak(text, lang) {
    return new Promise(function (resolve) {
      if (!window.speechSynthesis) return resolve(false);
      loadVoices();
      var v = voiceFor(lang);
      if (!v && voices.length) return resolve(false);
      try { speechSynthesis.cancel(); } catch (e) {}
      var u = new SpeechSynthesisUtterance(text);
      u.lang = C.LOCALES[lang] || lang;
      if (v) u.voice = v;
      u.rate = 0.9;
      var done = false;
      function end(ok) { if (!done) { done = true; resolve(ok); } }
      u.onend = function () { end(true); };
      u.onerror = function () { end(true); };
      setTimeout(function () { end(true); }, 1500 + text.length * 110);
      speechSynthesis.speak(u);
    });
  }
  function stopSpeaking() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }

  // ---------- mowa: rozpoznawanie ----------
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var srBroken = false;
  var activeRec = null;
  function canRecognize() { return !!SR && !srBroken; }

  function listenOnce(lang, onPartial) {
    return new Promise(function (resolve) {
      var rec;
      try { rec = new SR(); } catch (e) { srBroken = true; return resolve({ text: '', cands: [], reactionMs: null, error: 'unsupported' }); }
      activeRec = rec;
      rec.lang = C.LOCALES[lang];
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 3;
      var start = performance.now(), first = null, text = '', cands = [], err = null;
      rec.onresult = function (e) {
        var full = '', i;
        for (i = 0; i < e.results.length; i++) full += e.results[i][0].transcript;
        if (full.trim() && first === null) first = performance.now();
        text = full;
        onPartial(full);
        var last = e.results[e.results.length - 1];
        if (last.isFinal) {
          var prefix = '';
          for (i = 0; i < e.results.length - 1; i++) prefix += e.results[i][0].transcript;
          cands = [];
          for (var j = 0; j < last.length; j++) cands.push(prefix + last[j].transcript);
        }
      };
      rec.onerror = function (e) { err = e.error; };
      var guard = setTimeout(function () { try { rec.stop(); } catch (e) {} }, 12000);
      rec.onend = function () {
        clearTimeout(guard);
        activeRec = null;
        if (err === 'network' || err === 'service-not-allowed' || err === 'language-not-supported') srBroken = true;
        resolve({ text: text, cands: cands.length ? cands : [text], reactionMs: first === null ? null : Math.round(first - start), error: err });
      };
      try { rec.start(); } catch (e) { clearTimeout(guard); activeRec = null; resolve({ text: '', cands: [], reactionMs: null, error: 'start' }); }
    });
  }
  function abortListening() { if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; } }

  /** Gdy nie ma rozpoznawania mowy: sprawdzamy tylko, czy słychać głos. */
  var activeDetector = null;
  function detectVoice() {
    return new Promise(function (resolve) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return resolve({ heard: false, error: 'unsupported' });
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        var ctx = new Ctx(), src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser();
        an.fftSize = 1024; src.connect(an);
        var buf = new Float32Array(an.fftSize), start = performance.now(), last = start;
        var base = 0, baseN = 0, voiced = 0, first = null, quietSince = null, stopped = false;
        function stop(res) {
          if (stopped) return; stopped = true; activeDetector = null;
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          try { ctx.close(); } catch (e) {}
          resolve(res);
        }
        activeDetector = function () { stop({ heard: false, error: 'aborted' }); };
        (function loop() {
          if (stopped) return;
          an.getFloatTimeDomainData(buf);
          var sum = 0;
          for (var i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          var rms = Math.sqrt(sum / buf.length), now = performance.now(), dt = now - last;
          last = now;
          if (now - start < 300) { base += rms; baseN++; }
          else {
            var thr = Math.max(0.02, (base / Math.max(1, baseN)) * 3);
            if (rms > thr) { voiced += dt; quietSince = null; if (first === null) first = now; }
            else if (voiced > 0 && quietSince === null) quietSince = now;
            if (voiced >= 900 && quietSince && now - quietSince > 700) return stop({ heard: true, reactionMs: Math.round(first - start) });
            if (now - start > 11000) return stop({ heard: voiced >= 900, reactionMs: first === null ? null : Math.round(first - start) });
          }
          requestAnimationFrame(loop);
        })();
      }).catch(function () { resolve({ heard: false, error: 'not-allowed' }); });
    });
  }

  // ---------- postęp ----------
  function stats() { return S.stats[S.learn] || (S.stats[S.learn] = {}); }
  function today() { var k = C.dayKey(new Date()); return S.days[k] || (S.days[k] = { s: 0, p: 0, rs: 0, rc: 0 }); }
  function recordSpoken() { today().s++; save(); }
  function recordOutcome(id, verdict, reactionMs) {
    stats()[id] = C.record(stats()[id], verdict, Date.now(), reactionMs);
    if (verdict !== 'fail') {
      var d = today(); d.p++;
      if (reactionMs != null) { d.rs += reactionMs; d.rc++; }
    }
    save();
  }
  function totalPassed() { return Object.keys(S.days).reduce(function (a, k) { return a + (S.days[k].p || 0); }, 0); }
  /** Najwyższy dostępny poziom: stały albo „rośnie ze mną” (średnie po 10 zwrotach, trudne po 30). */
  function maxLevel() {
    if (S.level === '1' || S.level === '2' || S.level === '3') return Number(S.level);
    var p = totalPassed();
    return p < 10 ? 1 : (p < 30 ? 2 : 3);
  }
  function strugglingIds() { var st = stats(); return K.available(S.learn).filter(function (id) { return C.isStruggling(st[id]); }); }
  function totalSpoken() { return Object.keys(S.days).reduce(function (a, k) { return a + (S.days[k].s || 0); }, 0); }
  function recentAvgSec() {
    var keys = Object.keys(S.days).sort().slice(-7), s = 0, c = 0;
    keys.forEach(function (k) { s += S.days[k].rs || 0; c += S.days[k].rc || 0; });
    return c ? s / c / 1000 : null;
  }

  // ---------- intencje do dodatku z budzikiem (Android) ----------
  function intentUrl(path, params) {
    var q = Object.keys(params || {}).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    return 'intent://' + path + (q ? '?' + q : '') + '#Intent;scheme=pakubravevoice;package=' + ADDON_PKG +
      ';S.browser_fallback_url=' + encodeURIComponent(ADDON_URL) + ';end';
  }

  // Budzik zaliczony, ale jeszcze nie wyłączony – przycisk zostaje na ekranie głównym.
  function alarmPending(v) {
    try {
      if (v === undefined) return sessionStorage.getItem('pbv.alarmPending') === '1';
      if (v) sessionStorage.setItem('pbv.alarmPending', '1'); else sessionStorage.removeItem('pbv.alarmPending');
    } catch (e) {}
    return false;
  }

  // ---------- instalacja ----------
  var installEvent = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvent = e; if (view === 'home' || view === 'welcome') render(); });
  window.addEventListener('appinstalled', function () { installEvent = null; standalone = true; render(); });
  function installBanner() {
    if (standalone) return '';
    if (installEvent) return '<div class="banner"><p>' + esc(t('installText')) + '</p><button data-act="install">' + esc(t('install')) + '</button></div>';
    if (isIOS) return '<div class="banner"><p>' + esc(t('installText')) + ' ' + esc(t('iosInstall')) + '</p></div>';
    return '';
  }

  // ---------- widoki ----------
  var view = S.onboarded ? 'home' : 'welcome';
  var sess = null;

  function render() {
    sayables = [];
    applyTheme();
    var html = ({ welcome: vWelcome, home: vHome, challenge: vChallenge, done: vDone, settings: vSettings, about: vAbout })[view]();
    app.innerHTML = html;
  }

  function header(title, withBack) {
    return '<div class="top">' +
      (withBack ? '<button class="icon-btn" data-act="go" data-arg="home" aria-label="' + esc(t('back')) + '">' + icon('back') + '</button>'
        : '<button class="icon-btn" data-act="family" aria-label="' + esc(t('family')) + '">' + icon('grid') + '</button>') +
      '<div class="title">' + esc(title) + '</div>' +
      '<button class="icon-btn" data-act="readScreen" aria-label="' + esc(t('listen')) + '">' + icon('speaker') + '</button></div>';
  }

  function langChips(current, act) {
    return '<div class="chips">' + C.LANGS.map(function (l) {
      return '<button class="chip" data-act="' + act + '" data-arg="' + l + '" aria-pressed="' + (l === current) + '" title="' + esc(I.NAMES[l]) + '">' + l.toUpperCase() + '</button>';
    }).join('') + '</div>';
  }
  function mixLine() {
    var s = t('mixLine', { a: I.NAMES[S.ui], b: I.NAMES[S.learn] });
    return '<div class="soft">' + esc(s) + (S.ui === S.learn ? ' ' + esc(t('mixSame')) : '') + '</div>';
  }

  function vWelcome() {
    return '<div class="top"><div class="title">MaZuZoBraveVoice</div></div>' +
      installBanner() +
      '<div class="card"><h1 style="margin:0 0 6px;font-size:28px">' + esc(t('welcome')) + '</h1>' +
      '<p style="margin:0;line-height:1.5">' + esc(t('welcomeText')) + '</p></div>' +
      '<div class="card"><div class="label">' + esc(t('iSpeak')) + ' <span style="text-transform:none;font-weight:600">' + esc(t('iSpeakHint')) + '</span></div><div style="height:8px"></div>' + langChips(S.ui, 'setUi') +
      '<div style="height:14px"></div><div class="label">' + esc(t('learnToSpeak')) + '</div><div style="height:8px"></div>' + langChips(S.learn, 'setLearn') +
      '<div style="height:12px"></div>' + mixLine() + '</div>' +
      '<div class="spacer"></div><button class="btn primary" data-act="startApp">' + esc(t('start')) + '</button>';
  }

  function vHome() {
    var avg = recentAvgSec(), imp = C.improvement(S.days), n = strugglingIds().length;
    var reaction = avg == null ? t('reactionNone')
      : (imp != null && imp > 3 ? t('reactionBetter', { s: avg.toFixed(1), p: Math.round(imp) }) : t('reactionNow', { s: avg.toFixed(1) }));
    var a = S.alarm;
    var time = String(a.h).padStart(2, '0') + ':' + String(a.m).padStart(2, '0');
    return header('MaZuZoBraveVoice') + installBanner() +
      (isAndroid && alarmPending() ? '<a class="btn primary" href="' + esc(intentUrl('dismiss')) + '" data-act="dismissed">' + esc(t('turnOffAlarm')) + '</a>' : '') +
      '<div class="card"><div class="listen-row"><div class="label">' + esc(t('courage')) + '</div>' + sayBtn(t('courage') + '. ' + C.streak(S.days, new Date()) + ' ' + t('streak') + '. ' + reaction) + '</div>' +
      '<div class="stats"><div class="stat"><b>' + C.streak(S.days, new Date()) + '</b><span>' + esc(t('streak')) + '</span></div>' +
      '<div class="stat"><b>' + today().s + '</b><span>' + esc(t('today')) + '</span></div>' +
      '<div class="stat"><b>' + totalSpoken() + '</b><span>' + esc(t('total')) + '</span></div></div>' +
      '<div class="soft">' + esc(reaction) + '</div></div>' +
      '<div class="sub">' + esc(t('learning', { lang: I.NAMES[S.learn] })) + ' · ' + esc(t('levelBadge', { n: maxLevel() })) + '</div>' +
      '<button class="btn" data-act="practice">' + icon('mic').replace('<svg', '<svg width="22" height="22"') + esc(t('speakNow')) + '</button>' +
      '<button class="btn ghost" data-act="tricky"' + (n ? '' : ' disabled') + '>' + esc(n ? t('tricky', { n: n }) : t('trickyNone')) + '</button>' +
      '<button class="card alarm-tile" data-act="go" data-arg="settings">' +
      '<span class="mini" style="background:var(--warm-soft);color:var(--warm)">' + icon('alarm') + '</span>' +
      '<span style="flex:1"><span class="t" style="display:block">' + (a.on ? time : '--:--') + '</span><span style="font-size:13px;color:var(--muted)">' + esc(a.on ? t('alarmOn') : t('alarmOff')) + '</span></span></button>' +
      '<div class="spacer"></div>' +
      '<div class="link-row"><button data-act="go" data-arg="about">' + esc(t('why')) + '</button>' +
      '<button data-act="go" data-arg="settings">' + esc(t('settings')) + '</button>' +
      '<button data-act="share">' + esc(t('share')) + '</button>' +
      '<a href="' + COFFEE_URL + '" target="_blank" rel="noopener">' + esc(t('coffee')) + '</a></div>';
  }

  function currentPhrase() { return sess && sess.id ? K.PHRASES[S.learn][sess.id] : null; }

  function vChallenge() {
    var p = currentPhrase();
    var isAlarm = sess.mode === 'alarm';
    var title = isAlarm ? t('goodMorning') : t('phraseOf', { i: Math.min(sess.passed + 1, sess.required), n: sess.required });
    if (!p) return header(title, !isAlarm) + '<div class="spacer"></div><div class="orb">' + icon('mic') + '</div><div class="spacer"></div>';
    var respond = K.typeOf(sess.id) === 'respond';
    var sit = K.SITUATIONS[sess.id][S.ui];
    var html = header(title, !isAlarm) +
      '<div class="card situation"><span class="mini" style="background:none">' + icon('pin') + '</span><span style="flex:1">' + esc(sit) + '</span>' + sayBtn(sit) + '</div>' +
      '<div class="label accent-label">' + esc(respond ? t('answerYourWay') : t('listenRepeat')) + ' · ' + esc(t('levelBadge', { n: K.levelOf(sess.id) })) + '</div>';
    if (respond) {
      var words = p.t.split(/\s+/);
      var hint = sess.hint === 0 ? t('hintSoon') : (sess.hint === 1 ? t('hintStart', { w: words.slice(0, Math.min(2, words.length)).join(' ') }) : t('hintFull', { t: p.t }));
      if (S.learn === 'zh' && sess.hint === 1) hint = t('hintStart', { w: p.t.slice(0, 2) });
      html += '<div class="bubble" lang="' + C.LOCALES[S.learn] + '">“' + esc(p.p) + '”</div>' +
        '<div class="hint' + (sess.hint === 0 ? ' wait' : '') + '" lang="' + C.LOCALES[S.learn] + '">' + esc(hint) + '</div>' +
        '<div class="row"><button class="btn ghost small" data-act="hint">' + esc(t('giveHint')) + '</button>' +
        '<button class="btn ghost small" data-act="freeze">' + esc(t('freezing')) + '</button></div>';
    } else {
      html += '<div class="target" lang="' + C.LOCALES[S.learn] + '">' + esc(p.t) + '</div>' +
        '<div class="row"><button class="btn ghost small" data-act="replay">' + icon('replay').replace('<svg', '<svg width="18" height="18"') + esc(t('listenAgain')) + '</button>' +
        '<button class="btn ghost small" data-act="freeze">' + esc(t('freezing')) + '</button></div>';
    }
    if (sess.noVoice) html += '<div class="sub">' + esc(t('noVoice')) + '</div>';
    var orbClass = sess.phase === 'listening' ? ' listening' : (sess.phase === 'success' || sess.phase === 'manual' ? ' ok' : '');
    var orbIcon = sess.phase === 'success' || sess.phase === 'manual' ? 'check' : (sess.phase === 'playing' ? 'ear' : 'mic');
    var canTap = sess.phase === 'retry' || sess.phase === 'error' || sess.phase === 'idle';
    html += '<div class="spacer"></div>' +
      '<div class="transcript" id="live" lang="' + C.LOCALES[S.learn] + '">' + esc(sess.live || (sess.phase === 'listening' ? t('listening') : ' ')) + '</div>' +
      '<button class="orb' + orbClass + '" data-act="' + (canTap ? 'listen' : 'noop') + '" aria-label="' + esc(t('tapMic')) + '">' + icon(orbIcon) + '</button>' +
      '<div class="status' + (sess.phase === 'success' || sess.phase === 'manual' ? ' ok' : '') + '">' + esc(sess.msg) + '</div>';
    if (sess.missing && sess.missing.length && sess.phase === 'retry') {
      html += '<div class="sub" lang="' + C.LOCALES[S.learn] + '">' + esc(t('missing', { w: sess.missing.join(', ') })) + '</div>';
    }
    if (sess.phase === 'manual') {
      html += '<button class="btn primary" data-act="manualOk">' + esc(t('iSaidIt')) + '</button>';
    }
    if (sess.phase === 'retry' || sess.phase === 'error') {
      html += '<div class="row"><button class="btn primary small" data-act="listen">' + esc(t('tryAgain')) + '</button>' +
        (sess.attempts >= 2 ? '<button class="btn ghost small" data-act="skip">' + esc(t('otherPhrase')) + '</button>' : '') + '</div>';
    }
    if (isAlarm) html += '<button class="tiny" data-hold="emergency">' + esc(t('emergency')) + '</button>';
    return html;
  }

  function vDone() {
    var isAlarm = sess && sess.mode === 'alarm';
    var weeks = C.weeklyReaction(S.days, new Date());
    var max = Math.max.apply(null, weeks.map(function (w) { return w || 0; }).concat([1]));
    var bars = weeks.map(function (w) {
      return w == null ? '<div class="empty" style="height:6%"></div>' : '<div style="height:' + Math.max(6, Math.round(w / max * 100)) + '%"></div>';
    }).join('');
    var title = isAlarm ? t('doneAlarm') : t('doneTitle');
    if (isAlarm && isAndroid) alarmPending(true);
    var sub = t('doneSub', { p: sess ? sess.passed : 0, s: today().s });
    return '<div style="height:20px"></div><div class="orb ok">' + icon('check') + '</div>' +
      '<h1 style="text-align:center;margin:10px 0 0;font-size:28px">' + esc(title) + '</h1>' +
      '<div class="sub">' + esc(sub) + '</div>' +
      '<div class="card"><div class="listen-row"><div class="label">' + esc(t('fasterChart')) + '</div>' + sayBtn(title + '. ' + sub) + '</div>' +
      '<div class="bars">' + bars + '</div><div class="sub" style="text-align:left">' + esc(t('shorterBar')) + '</div>' +
      '<div style="height:10px"></div><div class="soft">' + C.streak(S.days, new Date()) + ' ' + esc(t('streak')) + '</div></div>' +
      '<div class="spacer"></div>' +
      (isAlarm && isAndroid ? '<a class="btn primary" href="' + esc(intentUrl('dismiss')) + '" data-act="dismissed">' + esc(t('turnOffAlarm')) + '</a>' : '') +
      '<button class="btn' + (isAlarm && isAndroid ? ' ghost' : '') + '" data-act="go" data-arg="home">' + esc(isAlarm ? t('lovelyDay') : t('back')) + '</button>' +
      '<button class="btn ghost small" data-act="share">' + icon('qr').replace('<svg', '<svg width="18" height="18"') + esc(t('shareTitle')) + '</button>';
  }

  function vSettings() {
    var a = S.alarm;
    var time = String(a.h).padStart(2, '0') + ':' + String(a.m).padStart(2, '0');
    var dayChips = t('days').map(function (d, i) {
      return '<button class="chip" data-act="day" data-arg="' + i + '" aria-pressed="' + (((a.days >> i) & 1) === 1) + '">' + esc(d) + '</button>';
    }).join('');
    var nChips = [1, 2, 3].map(function (n) { return '<button class="chip" data-act="alarmN" data-arg="' + n + '" aria-pressed="' + (S.alarmN === n) + '">' + n + '</button>'; }).join('');
    var strictChips = [['gentle', t('gentle')], ['normal', t('normal')], ['strict', t('ambitious')]].map(function (x) {
      return '<button class="chip" data-act="strict" data-arg="' + x[0] + '" aria-pressed="' + (S.strict === x[0]) + '">' + esc(x[1]) + '</button>';
    }).join('');
    var levelChips = [['auto', t('levelAuto')], ['1', t('levelEasy')], ['2', t('levelMedium')], ['3', t('levelAll')]].map(function (x) {
      return '<button class="chip" data-act="level" data-arg="' + x[0] + '" aria-pressed="' + (S.level === x[0]) + '">' + esc(x[1]) + '</button>';
    }).join('');
    var swatches = Object.keys(PALETTES).map(function (k) {
      return '<button class="swatch" style="background:' + PALETTES[k][0] + '" data-act="color" data-arg="' + k + '" aria-pressed="' + (S.color === k) + '" aria-label="' + k + '"></button>';
    }).join('');
    var alarmCard = isAndroid
      ? '<p style="margin:6px 0 12px;line-height:1.45;color:var(--muted)">' + esc(t('alarmAndroid')) + '</p>' +
        '<label class="label" for="alarm-time">' + esc(t('alarmTime')) + '</label><div style="height:6px"></div>' +
        '<input id="alarm-time" type="time" value="' + time + '" data-change="time">' +
        '<div style="height:12px"></div><div class="label">' + esc(t('alarmDays')) + '</div><div style="height:6px"></div><div class="chips">' + dayChips + '</div>' +
        '<div style="height:12px"></div><div class="label">' + esc(t('alarmPhrases')) + '</div><div style="height:6px"></div><div class="chips">' + nChips + '</div>' +
        '<div style="height:14px"></div><a class="btn primary small" data-act="sendAlarm" href="' + esc(intentUrl('set', { on: 1, h: a.h, m: a.m, d: a.days, n: S.alarmN })) + '">' + esc(t('sendToAlarm')) + '</a>' +
        '<div style="height:8px"></div><div class="row"><a class="btn ghost small" href="' + esc(intentUrl('set', { on: 0 })) + '" data-act="alarmOffSent">' + esc(t('alarmOffBtn')) + '</a>' +
        '<a class="btn ghost small" href="' + ADDON_URL + '">' + esc(t('getAddon')) + '</a></div>'
      : '<p style="margin:6px 0 0;line-height:1.45;color:var(--muted)">' + esc(t('alarmOther')) + '</p>';
    return header(t('settings'), true) +
      '<div class="card"><div class="label">' + esc(t('iSpeak')) + ' <span style="text-transform:none;font-weight:600">' + esc(t('iSpeakHint')) + '</span></div><div style="height:8px"></div>' + langChips(S.ui, 'setUi') +
      '<div style="height:14px"></div><div class="label">' + esc(t('learnToSpeak')) + '</div><div style="height:8px"></div>' + langChips(S.learn, 'setLearn') +
      '<div style="height:12px"></div>' + mixLine() + '</div>' +
      '<div class="card" id="alarm"><div class="listen-row"><div class="label">' + esc(t('alarmTitle')) + '</div>' + sayBtn(isAndroid ? t('alarmAndroid') : t('alarmOther')) + '</div>' + alarmCard + '</div>' +
      '<div class="card"><div class="listen-row"><div class="label">' + esc(t('levelTitle')) + '</div>' + sayBtn(t('levelTitle') + '. ' + t('levelAutoInfo')) + '</div><div style="height:8px"></div><div class="chips">' + levelChips + '</div>' +
      (S.level === 'auto' ? '<p style="margin:10px 0 0;line-height:1.45;color:var(--muted);font-size:14px">' + esc(t('levelAutoInfo')) + '</p>' : '') + '</div>' +
      '<div class="card"><div class="label">' + esc(t('strict')) + '</div><div style="height:8px"></div><div class="chips">' + strictChips + '</div>' +
      '<div style="height:14px"></div><div class="label">' + esc(t('colours')) + '</div><div style="height:8px"></div><div class="chips">' + swatches + '</div></div>' +
      '<div class="card"><div class="label">' + esc(t('micTest')) + '</div><div style="height:8px"></div>' +
      '<button class="btn ghost small" data-act="micTest">' + esc(t('test')) + ' – “' + esc(K.PHRASES[S.learn].c01.t) + '”</button>' +
      '<div id="mic-result" class="sub" style="margin-top:8px"></div></div>' +
      '<a class="btn ghost small" href="' + COFFEE_URL + '" target="_blank" rel="noopener">' + esc(t('coffee')) + '</a>';
  }

  function vAbout() {
    function section(title, text) {
      return '<div class="card prose"><div class="listen-row"><h3 style="margin:0">' + esc(title) + '</h3>' + sayBtn(title + '. ' + text) + '</div><p style="margin-top:8px">' + esc(text) + '</p></div>';
    }
    return header(t('why'), true) +
      section(t('why'), t('whyText')) + section(t('whoTitle'), t('whoText')) +
      section(t('privacyTitle'), t('privacyText')) + section(t('termsTitle'), t('termsText')) +
      '<a class="btn ghost small" href="' + COFFEE_URL + '" target="_blank" rel="noopener">' + esc(t('coffee')) + '</a>';
  }

  // ---------- arkusze ----------
  var breathTimer = null;
  function openSheet(html) {
    sheetRoot.innerHTML = '<div class="sheet-bg" data-act="closeSheet"><div class="sheet" data-act="noop" role="dialog" aria-modal="true">' + html + '</div></div>';
  }
  function closeSheet() { sheetRoot.innerHTML = ''; if (breathTimer) { clearInterval(breathTimer); breathTimer = null; } }

  function sheetFamily() {
    var F = window.PaKuFamily;
    function draw() {
      var list = F ? F.all().filter(function (a) { return a.id !== 'bravevoice'; }) : FAMILY.map(function (f) { return { name: f.name, url: f.url }; });
      openSheet('<h2>' + esc(F ? F.t('fam_title', S.ui) : t('family')) + '</h2>' +
        (F ? '<p style="margin:0;color:var(--muted);line-height:1.45;font-size:14px">' + esc(F.t('fam_d', S.ui)) + '</p>' : '') +
        list.map(function (a) {
          var url = F ? F.url(a) : a.url;
          var used = F && F.used(a.id) ? ' <span style="color:var(--ok);font-size:12px">· ' + esc(F.t('fam_used', S.ui)) + '</span>' : '';
          var desc = F ? '<span style="display:block;font-size:13px;font-weight:600;color:var(--muted);margin-top:2px">' + esc(F.desc(a, S.ui)) + '</span>' : '';
          return '<a class="btn ghost small" style="flex-direction:column;align-items:flex-start;text-align:left;padding:10px 14px;min-height:56px" href="' + esc(url) + '">' +
            '<span>' + esc(a.name) + used + '</span>' + desc + '</a>';
        }).join('') +
        (F ? '<a class="btn ghost small" href="' + esc(F.hub) + '">' + esc(F.t('fam_hub', S.ui)) + '</a>' : '') +
        '<a class="btn ghost small" href="' + COFFEE_URL + '" target="_blank" rel="noopener">' + esc(t('coffee')) + '</a>' +
        '<button class="btn small" data-act="closeSheet">' + esc(t('close')) + '</button>');
    }
    draw();
    if (F) F.detect().then(function () { if (sheetRoot.innerHTML) draw(); }).catch(function () {});
  }
  function sheetShare() {
    openSheet('<h2>' + esc(t('shareTitle')) + '</h2><img class="qr" src="qr.png" alt="QR: ' + APP_URL + '">' +
      '<div class="sub">' + esc(t('shareText')) + '</div><div class="sub" style="word-break:break-all">' + APP_URL + '</div>' +
      (navigator.share ? '<button class="btn primary small" data-act="nativeShare">' + esc(t('share')) + '</button>' : '') +
      '<button class="btn small" data-act="closeSheet">' + esc(t('close')) + '</button>');
  }
  function sheetFreeze() {
    stopSession('pause');
    openSheet('<h2>' + esc(t('freezeTitle')) + '</h2><p style="margin:0;line-height:1.45;color:var(--muted)">' + esc(t('freezeText')) + '</p>' +
      '<div class="breath" id="breath">' + esc(t('breatheIn')) + '</div>' +
      '<a class="btn primary small" href="' + GROUNDING_URL + '">' + esc(t('openGrounding')) + '</a>' +
      '<button class="btn ghost small" data-act="showExample">' + esc(t('showExample')) + '</button>' +
      '<button class="btn small" data-act="ready">' + esc(t('ready')) + '</button>');
    var inhale = true;
    breathTimer = setInterval(function () {
      inhale = !inhale;
      var b = document.getElementById('breath');
      if (b) b.textContent = inhale ? t('breatheIn') : t('breatheOut');
    }, 4000);
  }
  function sheetEmergency() {
    openSheet('<h2>' + esc(t('turnOffAlarm')) + '</h2><p style="margin:0;line-height:1.45">' + esc(t('emergencyConfirm')) + '</p>' +
      (isAndroid ? '<a class="btn primary small" href="' + esc(intentUrl('dismiss')) + '" data-act="dismissed">' + esc(t('turnOffAlarm')) + '</a>' : '') +
      '<button class="btn small" data-act="ready">' + esc(t('tryAgain')) + '</button>');
  }

  // ---------- sesja mówienia ----------
  var hintTimer = null;
  var token = 0;

  function stopSession(reason) {
    token++;
    clearInterval(hintTimer); hintTimer = null;
    abortListening();
    if (activeDetector) activeDetector();
    stopSpeaking();
    if (reason === 'pause' && sess) { sess.phase = 'idle'; sess.msg = t('tapMic'); render(); }
  }

  function startSession(mode, required) {
    stopSession();
    sess = { mode: mode, required: required || 5, passed: 0, seen: [], id: null, attempts: 0, hint: 0, phase: 'idle', live: '', msg: '', missing: [], noVoice: false };
    view = 'challenge';
    nextPhrase();
  }

  function nextPhrase() {
    var st = stats();
    var filter = null;
    var maxL = maxLevel();
    if (sess.mode === 'tricky') filter = function (id) { return C.isStruggling(st[id]); };
    else if (sess.mode === 'alarm' && sess.passed === 0) filter = function (id) { return K.typeOf(id) === 'shadow' && K.levelOf(id) === 1; };
    else filter = function (id) { return K.levelOf(id) <= maxL; };
    var id = C.pick(K.available(S.learn), st, Date.now(), Math.random, sess.seen.concat(S.recent.slice(0, 6)), filter);
    sess.seen.push(id);
    S.recent = [id].concat(S.recent.filter(function (x) { return x !== id; })).slice(0, 12);
    save();
    sess.id = id; sess.attempts = 0; sess.hint = 0; sess.missing = []; sess.live = '';
    playThenListen();
  }

  function playThenListen() {
    var my = ++token, p = currentPhrase();
    sess.phase = 'playing'; sess.msg = t('playing'); sess.live = '';
    render();
    var respond = K.typeOf(sess.id) === 'respond';
    speak(respond ? p.p : p.t, S.learn).then(function (ok) {
      if (my !== token) return;
      sess.noVoice = !ok;
      listenNow();
    });
  }

  function listenNow() {
    var my = ++token;
    var respond = K.typeOf(sess.id) === 'respond';
    sess.phase = 'listening'; sess.live = ''; sess.missing = [];
    sess.msg = respond ? t('yourTurnAnswer') : t('yourTurn');
    render();
    clearInterval(hintTimer);
    if (respond) {
      hintTimer = setInterval(function () {
        if (my !== token || sess.hint >= 2) { clearInterval(hintTimer); return; }
        sess.hint++;
        render();
      }, 5000);
    }
    if (canRecognize()) {
      listenOnce(S.learn, function (txt) {
        if (my !== token) return;
        sess.live = txt;
        var el = document.getElementById('live');
        if (el) el.textContent = txt;
      }).then(function (res) { if (my === token) evaluate(res); });
    } else {
      sess.msg = t('noSpeech'); render();
      detectVoice().then(function (res) {
        if (my !== token) return;
        clearInterval(hintTimer);
        if (res.error === 'not-allowed') { sess.phase = 'error'; sess.msg = t('micDenied'); render(); return; }
        if (res.heard) {
          sess.manualReaction = res.reactionMs;
          sess.phase = 'manual'; sess.msg = t('voiceHeard'); render();
        } else {
          sess.attempts++;
          sess.phase = 'retry'; sess.msg = t('heardNothing'); render();
        }
      });
    }
  }

  function evaluate(res) {
    clearInterval(hintTimer);
    if (res.error === 'not-allowed') { sess.phase = 'error'; sess.msg = t('micDenied'); render(); return; }
    if (srBroken && !res.text) { listenNow(); return; } // przełącz na detektor głosu
    sess.attempts++;
    if (!res.text || !res.text.trim()) { sess.phase = 'retry'; sess.msg = t('heardNothing'); render(); return; }
    recordSpoken();
    var p = currentPhrase();
    var j = C.judge(res.cands, p.k, S.learn, res.reactionMs, S.strict);
    if (j.verdict === 'fail') {
      sess.phase = 'retry'; sess.msg = rand(t('encourage'));
      sess.missing = j.match ? j.match.missing : [];
      render(); return;
    }
    pass(j.verdict, res.reactionMs);
  }

  function pass(verdict, reactionMs) {
    var outcome = (sess.attempts > 1 || sess.hint > 0) ? 'hesitant' : verdict;
    recordOutcome(sess.id, outcome, reactionMs);
    sess.passed++;
    sess.phase = 'success';
    sess.msg = rand(t('cheers')) + (reactionMs != null ? ' · ' + t('startedAfter', { s: secs(reactionMs) }) : '');
    render();
    var my = ++token;
    setTimeout(function () {
      if (my !== token) return;
      if (sess.passed >= sess.required) { view = 'done'; render(); }
      else nextPhrase();
    }, 1500);
  }

  // ---------- zdarzenia ----------
  var actions = {
    noop: function () {},
    go: function (arg) { stopSession(); view = arg; render(); window.scrollTo(0, 0); },
    startApp: function () { S.onboarded = true; save(); view = 'home'; render(); },
    setUi: function (l) { S.ui = l; save(); render(); },
    setLearn: function (l) { S.learn = l; save(); render(); },
    practice: function () { startSession('practice', 5); },
    tricky: function () { startSession('tricky', Math.min(5, strugglingIds().length || 5)); },
    listen: function () { listenNow(); },
    replay: function () { if (sess.phase !== 'playing') playThenListen(); },
    hint: function () { if (sess.hint < 2) { sess.hint++; render(); } },
    skip: function () { stopSession(); if (sess.attempts > 0) recordOutcome(sess.id, 'fail', null); nextPhrase(); },
    manualOk: function () {
      recordSpoken();
      sess.attempts++;
      var r = sess.manualReaction;
      pass(r != null && r > C.HESITATION_MS ? 'hesitant' : 'clean', r);
    },
    freeze: function () { sheetFreeze(); },
    showExample: function () { closeSheet(); sess.hint = 2; sess.phase = 'idle'; sess.msg = t('tapMic'); render(); },
    ready: function () { closeSheet(); listenNow(); },
    family: function () { sheetFamily(); },
    share: function () { sheetShare(); },
    nativeShare: function () { navigator.share({ title: 'MaZuZoBraveVoice', text: t('tagline'), url: APP_URL }).catch(function () {}); },
    closeSheet: function () { closeSheet(); },
    install: function () {
      if (!installEvent) return;
      installEvent.prompt();
      installEvent.userChoice.then(function () { installEvent = null; render(); });
    },
    strict: function (v) { S.strict = v; save(); render(); },
    level: function (v) { S.level = v; save(); render(); },
    color: function (v) { S.color = v; save(); render(); },
    day: function (i) { S.alarm.days ^= (1 << Number(i)); save(); render(); },
    alarmN: function (n) { S.alarmN = Number(n); save(); render(); },
    sendAlarm: function () { S.alarm.on = true; save(); setTimeout(render, 300); },
    alarmOffSent: function () { S.alarm.on = false; save(); setTimeout(render, 300); },
    dismissed: function () { alarmPending(false); setTimeout(function () { view = 'home'; render(); }, 600); },
    say: function (i) { var s = sayables[Number(i)]; if (s) speak(s.text, s.lang); },
    readScreen: function () {
      var txt = Array.prototype.map.call(app.querySelectorAll('.title,.label,.card p,.soft,.situation span,.status,.target,.bubble'), function (n) { return n.textContent; }).join('. ');
      speak(txt, S.ui);
    },
    micTest: function () {
      var out = document.getElementById('mic-result');
      if (!canRecognize()) {
        out.textContent = t('noSpeech');
        detectVoice().then(function (r) { out.textContent = r.heard ? t('voiceHeard') : t('heardNothing'); });
        return;
      }
      out.textContent = t('listening');
      listenOnce(S.learn, function (txt) { out.textContent = txt; }).then(function (r) {
        var ok = C.judge(r.cands, K.PHRASES[S.learn].c01.k, S.learn, null, 'gentle').verdict !== 'fail';
        out.textContent = r.error === 'not-allowed' ? t('micDenied') : (ok ? t('testOk', { t: r.text }) : t('testFail'));
      });
    }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (!actions[act]) return;
    if (el.tagName === 'BUTTON') e.preventDefault();
    actions[act](el.getAttribute('data-arg'));
  });

  document.addEventListener('change', function (e) {
    if (e.target.getAttribute('data-change') === 'time') {
      var parts = e.target.value.split(':');
      S.alarm.h = Number(parts[0]) || 0; S.alarm.m = Number(parts[1]) || 0;
      save(); render();
    }
  });

  // Przytrzymanie = awaryjne wyłączenie budzika (świadomie wymaga chwili).
  var holdTimer = null;
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest('[data-hold]');
    if (!el) return;
    holdTimer = setTimeout(function () { stopSession(); sheetEmergency(); }, 1200);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
    document.addEventListener(ev, function () { clearTimeout(holdTimer); });
  });

  // ---------- start ----------
  var params = new URLSearchParams(location.search);
  if (params.get('alarm') === '1') {
    S.onboarded = true; save();
    var n = Math.max(1, Math.min(5, Number(params.get('n')) || S.alarmN || 2));
    history.replaceState(null, '', location.pathname);
    startSession('alarm', n);
  } else {
    render();
  }

  // Gdy jest internet: dowiedz się o nowych członkach rodziny MaZuZo (nigdy nie jest potrzebne do działania).
  if (window.PaKuFamily) setTimeout(function () { window.PaKuFamily.refresh(); }, 3000);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
