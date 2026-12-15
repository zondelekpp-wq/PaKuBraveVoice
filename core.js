/* MaZuZoBraveVoice – czysta logika (bez DOM): ocena mowy w 8 językach,
   losowanie zwrotów, liczniki odwagi. Testowalna w Node. */
(function (root) {
  'use strict';

  var LOCALES = {
    en: 'en-GB', pl: 'pl-PL', de: 'de-DE', es: 'es-ES',
    fr: 'fr-FR', zh: 'zh-CN', uk: 'uk-UA', lv: 'lv-LV'
  };
  var LANGS = ['en', 'pl', 'de', 'es', 'fr', 'zh', 'uk', 'lv'];
  var HESITATION_MS = 3500;

  // Tylko angielski ma skróty, które rozpoznawanie mowy zapisuje różnie.
  var EN_CONTRACTIONS = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are',
    "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is',
    "what's": 'what is', "where's": 'where is', "there's": 'there is', "let's": 'let us',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "i'll": 'i will',
    "you'll": 'you will', "we'll": 'we will', "it'll": 'it will', "i'd": 'i would',
    "you'd": 'you would', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "can't": 'cannot', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not',
    "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "shouldn't": 'should not', "who's": 'who is', "how's": 'how is',
    'im': 'i am', 'dont': 'do not', 'didnt': 'did not', 'doesnt': 'does not',
    'gonna': 'going to', 'wanna': 'want to', 'ok': 'okay'
  };

  /** Sprowadza wypowiedź do porównywalnej postaci dla danego języka. */
  function normalize(text, lang) {
    var s = String(text || '').normalize('NFC').toLocaleLowerCase(LOCALES[lang] || 'en');
    s = s.replace(/[’‘`´ʼ]/g, "'");
    if (lang === 'zh') {
      // Chiński pisze się bez spacji – porównujemy ciągi znaków.
      return s.replace(/[^\p{L}\p{N}]/gu, '');
    }
    if (lang === 'fr') s = s.replace(/'/g, ' '); // l'addition -> l addition
    s = s.replace(/[^\p{L}\p{N}'\s]/gu, ' ');
    var words = s.split(/\s+/).map(function (w) { return w.replace(/^'+|'+$/g, ''); })
      .filter(Boolean);
    if (lang === 'en') {
      var out = [];
      words.forEach(function (w) { out.push.apply(out, (EN_CONTRACTIONS[w] || w).split(' ')); });
      words = out;
    }
    if (lang === 'en') return words.join(' ').replace(/\bcan not\b/g, 'cannot');
    return words.join(' ');
  }

  /** Bez znaków diakrytycznych – rozpoznawanie mowy czasem je gubi. */
  function fold(w) {
    return w.normalize('NFD').replace(/\p{M}/gu, '');
  }

  function lev(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  /** Słowo z gwiazdką ("kaw*") pasuje do każdej odmiany: kawa, kawę, kawy. */
  function wordMatch(expected, heard) {
    var e = fold(expected), h = fold(heard);
    if (e.slice(-1) === '*') {
      var stem = e.slice(0, -1);
      if (h.indexOf(stem) === 0) return true;
      return stem.length >= 5 && h.length >= stem.length && lev(stem, h.slice(0, stem.length)) <= 1;
    }
    if (e === h) return true;
    var L = e.length;
    if (L >= 8) return lev(e, h) <= 2;
    if (L >= 5) return lev(e, h) <= 1;
    return h === e + 's' || e === h + 's';
  }

  function altWords(alt, lang) {
    var parts = alt.trim().split(/\s+/), out = [];
    parts.forEach(function (p) {
      var star = p.slice(-1) === '*';
      var n = normalize(star ? p.slice(0, -1) : p, lang).split(' ').filter(Boolean);
      if (!n.length) return;
      if (star) n[n.length - 1] += '*';
      out.push.apply(out, n);
    });
    return out;
  }

  function containsSeq(heard, exp) {
    if (!exp.length || exp.length > heard.length) return false;
    for (var s = 0; s <= heard.length - exp.length; s++) {
      var ok = true;
      for (var k = 0; k < exp.length; k++) {
        if (!wordMatch(exp[k], heard[s + k])) { ok = false; break; }
      }
      if (ok) return true;
    }
    return false;
  }

  /** Ile słów kluczowych padło. Warianty po "|". */
  function matchKeywords(transcript, keywords, lang) {
    var matched = 0, missing = [];
    if (lang === 'zh') {
      var heardZh = normalize(transcript, 'zh');
      keywords.forEach(function (kw) {
        var alts = kw.split('|');
        var hit = alts.some(function (a) { var n = normalize(a, 'zh'); return n && heardZh.indexOf(n) >= 0; });
        if (hit) matched++; else missing.push(alts[0].replace('*', ''));
      });
      return { matched: matched, total: keywords.length, missing: missing };
    }
    var heard = normalize(transcript, lang).split(' ').filter(Boolean);
    keywords.forEach(function (kw) {
      var alts = kw.split('|');
      var hit = alts.some(function (a) { return containsSeq(heard, altWords(a, lang)); });
      if (hit) matched++; else missing.push(alts[0].replace('*', '').trim());
    });
    return { matched: matched, total: keywords.length, missing: missing };
  }

  function required(total, strictness) {
    if (!total) return 0;
    var r = strictness === 'strict' ? 1 : (strictness === 'normal' ? 0.75 : 0.5);
    return Math.max(1, Math.ceil(total * r));
  }

  /** 'clean' | 'hesitant' | 'fail'. candidates = warianty rozpoznania. */
  function judge(candidates, keywords, lang, reactionMs, strictness) {
    var list = Array.isArray(candidates) ? candidates : [candidates];
    var best = null;
    list.forEach(function (t) {
      if (!normalize(t, lang)) return;
      var m = matchKeywords(t, keywords, lang);
      if (!best || m.matched > best.matched) best = m;
    });
    if (!best) return { verdict: 'fail', match: null };
    if (best.matched < required(best.total, strictness)) return { verdict: 'fail', match: best };
    if (reactionMs != null && reactionMs > HESITATION_MS) return { verdict: 'hesitant', match: best };
    return { verdict: 'clean', match: best };
  }

  // ---------------- losowanie i postęp ----------------

  /** Waga: nowe i niedawno trudne częściej, stare porażki wygasają. */
  function weight(stat, now) {
    if (!stat || !stat.h || !stat.h.length) return 3;
    var struggle = 0, recent = stat.h.slice(-6).reverse();
    recent.forEach(function (v, i) {
      var w = Math.pow(0.75, i);
      struggle += v === 0 ? 2.5 * w : (v === 1 ? 1.2 * w : -0.6 * w);
    });
    var days = Math.min(21, Math.max(0, (now - (stat.ls || 0)) / 86400000));
    return Math.max(0.15, 1 + struggle + days * 0.25);
  }

  function pick(ids, stats, now, rnd, avoid, filter) {
    var c = ids.filter(function (id) { return (!filter || filter(id)) && avoid.indexOf(id) < 0; });
    if (!c.length) c = ids.filter(function (id) { return !filter || filter(id); });
    if (!c.length) c = ids.slice();
    var ws = c.map(function (id) { return weight(stats[id], now); });
    var total = ws.reduce(function (a, b) { return a + b; }, 0);
    var roll = rnd() * total;
    for (var i = 0; i < c.length; i++) { roll -= ws[i]; if (roll <= 0) return c[i]; }
    return c[c.length - 1];
  }

  function record(stat, verdict, now, reactionMs) {
    var s = stat ? { h: stat.h.slice(), ls: stat.ls, n: stat.n, br: stat.br } : { h: [], ls: now, n: 0 };
    s.h.push(verdict === 'clean' ? 2 : (verdict === 'hesitant' ? 1 : 0));
    while (s.h.length > 8) s.h.shift();
    s.ls = now; s.n = (s.n || 0) + 1;
    if (verdict !== 'fail' && reactionMs != null) s.br = s.br == null ? reactionMs : Math.min(s.br, reactionMs);
    return s;
  }

  function isStruggling(stat) {
    return !!(stat && stat.h && stat.h.slice(-3).indexOf(0) >= 0);
  }

  function dayKey(d) {
    var dt = d instanceof Date ? d : new Date(d);
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }

  function streak(days, today) {
    var d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!((days[dayKey(d)] || {}).s > 0)) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
    var n = 0;
    while ((days[dayKey(d)] || {}).s > 0) { n++; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1); }
    return n;
  }

  /** Średni czas reakcji tydzień po tygodniu (najstarszy pierwszy), do 6 tygodni. */
  function weeklyReaction(days, today) {
    var out = [];
    for (var w = 5; w >= 0; w--) {
      var sum = 0, cnt = 0;
      for (var d = 0; d < 7; d++) {
        var day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - w * 7 - d);
        var log = days[dayKey(day)];
        if (log && log.rc) { sum += log.rs; cnt += log.rc; }
      }
      out.push(cnt ? sum / cnt : null);
    }
    return out;
  }

  function improvement(days) {
    var keys = Object.keys(days).filter(function (k) { return days[k].rc > 0; }).sort();
    if (keys.length < 4) return null;
    var n = Math.min(7, Math.floor(keys.length / 2));
    function avg(ks) {
      var s = 0, c = 0;
      ks.forEach(function (k) { s += days[k].rs; c += days[k].rc; });
      return c ? s / c : 0;
    }
    var first = avg(keys.slice(0, n)), last = avg(keys.slice(-n));
    return first > 0 ? (first - last) / first * 100 : null;
  }

  var api = {
    LOCALES: LOCALES, LANGS: LANGS, HESITATION_MS: HESITATION_MS,
    normalize: normalize, fold: fold, lev: lev, wordMatch: wordMatch,
    matchKeywords: matchKeywords, required: required, judge: judge,
    weight: weight, pick: pick, record: record, isStruggling: isStruggling,
    dayKey: dayKey, streak: streak, weeklyReaction: weeklyReaction, improvement: improvement
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BVCore = api;
})(this);
