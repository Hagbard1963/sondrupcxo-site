/* SondrupCxO – motor til de gratis tests.
   Spørgsmål og tekster ligger i assets/tests-data.js (genereres fra build/tests_data.py).
   Adressen på Google Apps Script står i assets/config.js. */
(function () {
  'use strict';
  var root = document.querySelector('[data-test]');
  if (!root || !window.SONDRUP_TESTS) return;
  var T = window.SONDRUP_TESTS[root.getAttribute('data-test')];
  var URL = (window.SONDRUP_LEADS_URL || '').trim();
  // Kundelink: ?k=kundenavn mærker besvarelsen i regnearket. Mødeversion: ?m=1 viser hele rapporten uden mailformular og gemmer intet.
  var params = {};
  try { params = new URLSearchParams(window.location.search); } catch (e) { params = { get: function () { return null; } }; }
  var REF = String(params.get('k') || '').toLowerCase();
  if (!/^[a-z0-9-]{1,60}$/.test(REF)) REF = '';
  var MEET = params.get('m') === '1';
  var answers = [];
  var step = 0;
  var I18N = {
    da: { kicker: 'Gratis test', start: 'Start testen', note: 'Du ser dit resultat med det samme. Vil du have rapporten med anbefalinger, kan du få den på mail bagefter.',
      q: function (a, b) { return 'Spørgsmål ' + a + ' af ' + b; }, back: '← Forrige spørgsmål', result: 'Jeres resultat', byTheme: 'Resultat pr. tema', again: 'Tag testen igen',
      recs: 'Jeres tre vigtigste anbefalinger', help: 'Vil I have hjælp til de næste skridt? ', write: 'Skriv til mig', resultSubj: 'Resultat: ', slot: ', så finder vi 30 minutter til en gratis og uforpligtende snak.',
      formH: 'Få rapporten med jeres tre vigtigste anbefalinger på mail', name: 'Navn', email: 'E-mail', company: 'Virksomhed',
      consent: 'Jeg accepterer, at SondrupCxO gemmer mine oplysninger og svar og må kontakte mig om resultatet. Læs ', policy: 'privatlivspolitikken', policyUrl: 'privatliv.html',
      send: 'Send mig rapporten', errFields: 'Udfyld navn, en gyldig e-mail og virksomhed.', errConsent: 'Sæt flueben for at acceptere, at vi må gemme dine oplysninger.', sending: 'Sender …',
      thanks: 'Tak – rapporten er på vej', sent: function (e) { return 'Rapporten er sendt til ' + e + '. Kan du ikke se den inden for et par minutter, så tjek dit spamfilter.'; },
      err: 'Noget gik galt. Prøv igen, eller skriv direkte til per@sondrupcxo.dk.',
      meetKicker: 'Mødeversion', meetNote: 'Mødeversion: Resultatet vises på skærmen og kan udskrives. Intet gemmes eller sendes.',
      allRecs: 'Anbefalinger pr. tema', answersH: 'Jeres svar', print: 'Udskriv eller gem som PDF', brand: 'Test udviklet af SondrupCxO · sondrupcxo.dk' },
    en: { kicker: 'Free test', start: 'Start the test', note: 'You see your result straight away. If you want the report with recommendations, you can get it by email afterwards.',
      q: function (a, b) { return 'Question ' + a + ' of ' + b; }, back: '← Previous question', result: 'Your result', byTheme: 'Result by theme', again: 'Take the test again',
      recs: 'Your three most important recommendations', help: 'Would you like help with the next steps? ', write: 'Write to me', resultSubj: 'Result: ', slot: ', and we will find 30 minutes for a free, no-obligation conversation.',
      formH: 'Get the report with your three most important recommendations by email', name: 'Name', email: 'Email', company: 'Company',
      consent: 'I agree that SondrupCxO stores my details and answers and may contact me about the result. Read the ', policy: 'privacy policy', policyUrl: 'privacy.html',
      send: 'Send me the report', errFields: 'Please fill in your name, a valid email and your company.', errConsent: 'Please tick the box to accept that we may store your details.', sending: 'Sending …',
      thanks: 'Thank you – the report is on its way', sent: function (e) { return 'The report has been sent to ' + e + '. If you cannot see it within a few minutes, check your spam folder.'; },
      err: 'Something went wrong. Please try again, or write directly to per@sondrupcxo.dk.',
      meetKicker: 'Meeting version', meetNote: 'Meeting version: the result is shown on screen and can be printed. Nothing is stored or sent.',
      allRecs: 'Recommendations by theme', answersH: 'Your answers', print: 'Print or save as PDF', brand: 'Test developed by SondrupCxO · sondrupcxo.dk' }
  };
  var L = I18N[T.lang || 'da'];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function clear() { while (root.firstChild) root.removeChild(root.firstChild); window.scrollTo(0, root.offsetTop - 100); }

  function score() {
    var n = T.questions.length, total = 0, theme = T.themes.map(function () { return { sum: 0, max: 0 }; });
    T.questions.forEach(function (q, i) { total += answers[i]; theme[q[0]].sum += answers[i]; theme[q[0]].max += 3; });
    var pct = Math.round(total / (3 * n) * 100);
    var level = T.levels.filter(function (l) { return pct <= l[0]; })[0];
    var themes = theme.map(function (t, i) { return { name: T.themes[i].name, rec: T.themes[i].rec, pct: Math.round(t.sum / t.max * 100), i: i }; });
    var weakest = themes.slice().sort(function (a, b) { return a.pct - b.pct || a.i - b.i; }).slice(0, 3);
    return { pct: pct, level: level, themes: themes, weakest: weakest };
  }

  function intro() {
    clear();
    root.appendChild(el('p', 'kicker', MEET ? L.meetKicker : L.kicker));
    root.appendChild(el('h1', null, T.title));
    root.appendChild(el('p', 'lead', T.intro));
    var b = el('button', 'btn', L.start);
    b.type = 'button';
    b.onclick = function () { step = 0; answers = []; question(); };
    root.appendChild(b);
    root.appendChild(el('p', 'quiz-note', MEET ? L.meetNote : L.note));
  }

  function question() {
    clear();
    var q = T.questions[step], n = T.questions.length;
    var top = el('div', 'quiz-top');
    top.appendChild(el('span', null, L.q(step + 1, n)));
    top.appendChild(el('span', null, T.themes[q[0]].name));
    root.appendChild(top);
    var bar = el('div', 'quiz-bar'), fill = el('div');
    fill.style.width = Math.round(step / n * 100) + '%';
    bar.appendChild(fill); root.appendChild(bar);
    var h = el('h2', 'quiz-q', q[1]); h.tabIndex = -1; root.appendChild(h);
    var opts = el('div', 'quiz-opts');
    q[2].forEach(function (label, i) {
      var b = el('button', 'quiz-opt' + (answers[step] === i ? ' picked' : ''), label);
      b.type = 'button';
      b.onclick = function () {
        answers[step] = i;
        if (step < n - 1) { step++; question(); } else { result(); }
      };
      opts.appendChild(b);
    });
    root.appendChild(opts);
    if (step > 0) {
      var back = el('button', 'quiz-back', L.back);
      back.type = 'button';
      back.onclick = function () { step--; question(); };
      root.appendChild(back);
    }
    h.focus({ preventScroll: true });
  }

  function result() {
    clear();
    var r = score();
    root.appendChild(el('p', 'kicker', L.result));
    var head = el('div', 'quiz-score');
    var big = el('div', 'quiz-big');
    big.appendChild(el('b', null, String(r.pct)));
    big.appendChild(el('span', null, '/ 100 · ' + T.scoreLabel));
    head.appendChild(big);
    var lv = el('div', 'quiz-level');
    lv.appendChild(el('h1', null, r.level[1]));
    lv.appendChild(el('p', null, r.level[2]));
    head.appendChild(lv);
    root.appendChild(head);

    root.appendChild(el('h2', 'quiz-h2', L.byTheme));
    var bars = el('div', 'quiz-themes');
    r.themes.forEach(function (t) {
      var row = el('div', 'quiz-theme');
      var lab = el('div', 'quiz-theme-lab');
      lab.appendChild(el('span', null, t.name));
      lab.appendChild(el('b', null, t.pct + ' %'));
      row.appendChild(lab);
      var b = el('div', 'quiz-bar'), f = el('div');
      f.style.width = Math.max(t.pct, 2) + '%';
      b.appendChild(f); row.appendChild(b);
      bars.appendChild(row);
    });
    root.appendChild(bars);

    var box = el('div', 'quiz-mail');
    if (MEET) { meeting(box, r); } else if (URL) { mailForm(box, r); } else { recsInline(box, r); }
    root.appendChild(box);
    if (MEET) answersList();

    var acts = el('div', 'quiz-acts');
    if (MEET) {
      var pr = el('button', 'btn', L.print);
      pr.type = 'button';
      pr.onclick = function () { window.print(); };
      acts.appendChild(pr);
    }
    var again = el('button', 'quiz-back', L.again);
    again.type = 'button';
    again.onclick = intro;
    acts.appendChild(again);
    root.appendChild(acts);
    root.appendChild(el('p', 'quiz-brand', L.brand));
  }

  function recsList(r) {
    var ol = el('ol', 'quiz-recs');
    r.weakest.forEach(function (t) {
      var li = el('li');
      li.appendChild(el('strong', null, t.name + ': '));
      li.appendChild(document.createTextNode(t.rec));
      ol.appendChild(li);
    });
    return ol;
  }

  function recsInline(box, r) {
    box.appendChild(el('h2', null, L.recs));
    box.appendChild(recsList(r));
    var p = el('p', null, L.help);
    var a = el('a', null, L.write);
    a.href = 'mailto:per@sondrupcxo.dk?subject=' + encodeURIComponent(L.resultSubj + T.title + ' (' + r.pct + '/100)');
    p.appendChild(a);
    p.appendChild(document.createTextNode(L.slot));
    box.appendChild(p);
  }

  // Mødeversion: anbefalinger for alle temaer, svageste først
  function meeting(box, r) {
    box.appendChild(el('h2', null, L.allRecs));
    var ol = el('ol', 'quiz-recs');
    r.themes.slice().sort(function (a, b) { return a.pct - b.pct || a.i - b.i; }).forEach(function (t) {
      var li = el('li');
      li.appendChild(el('strong', null, t.name + ' (' + t.pct + ' %): '));
      li.appendChild(document.createTextNode(t.rec));
      ol.appendChild(li);
    });
    box.appendChild(ol);
  }

  function answersList() {
    root.appendChild(el('h2', 'quiz-h2', L.answersH));
    var ol = el('ol', 'quiz-answers');
    T.questions.forEach(function (q, i) {
      var li = el('li');
      li.appendChild(el('span', 'quiz-answers-q', q[1]));
      li.appendChild(el('span', 'quiz-answers-a', q[2][answers[i]] + ' (' + answers[i] + '/3)'));
      ol.appendChild(li);
    });
    root.appendChild(ol);
  }

  function mailForm(box, r) {
    box.appendChild(el('h2', null, L.formH));
    var f = el('form');
    f.noValidate = true;
    function field(name, label, type, auto) {
      var w = el('label', 'quiz-field');
      w.appendChild(el('span', null, label));
      var i = el('input'); i.name = name; i.type = type; i.required = true; i.autocomplete = auto; i.maxLength = 120;
      w.appendChild(i); f.appendChild(w); return i;
    }
    var name = field('name', L.name, 'text', 'name');
    var mail = field('email', L.email, 'email', 'email');
    var comp = field('company', L.company, 'text', 'organization');
    var hp = el('input'); hp.name = 'hp_field'; hp.tabIndex = -1; hp.autocomplete = 'new-password'; hp.className = 'hp'; hp.setAttribute('aria-hidden', 'true');
    f.appendChild(hp);
    var c = el('label', 'quiz-consent');
    var cb = el('input'); cb.type = 'checkbox'; cb.required = true;
    c.appendChild(cb);
    var ct = el('span', null, L.consent);
    var pl = el('a', null, L.policy); pl.href = L.policyUrl; pl.target = '_blank';
    ct.appendChild(pl); ct.appendChild(document.createTextNode('.'));
    c.appendChild(ct); f.appendChild(c);
    var msg = el('p', 'quiz-msg');
    var send = el('button', 'btn', L.send); send.type = 'submit';
    f.appendChild(send); f.appendChild(msg);
    f.onsubmit = function (e) {
      e.preventDefault();
      var em = mail.value.trim();
      if (!name.value.trim() || !comp.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.textContent = L.errFields; return; }
      if (!cb.checked) { msg.textContent = L.errConsent; return; }
      send.disabled = true; msg.textContent = L.sending;
      var body = JSON.stringify({ test: T.id, answers: answers, name: name.value.trim(), email: em, company: comp.value.trim(), consent: true, hp_field: hp.value, ref: REF });
      // no-cors: Google Apps Script sender ikke de CORS-headere, browseren kræver for at læse svaret.
      // Besvarelsen når frem, men svaret kan ikke læses – derfor regnes et gennemført kald som succes.
      fetch(URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
        .then(function () {
          while (box.firstChild) box.removeChild(box.firstChild);
          box.appendChild(el('h2', null, L.thanks));
          box.appendChild(el('p', null, L.sent(em)));
          box.appendChild(recsList(r));
        })
        .catch(function () {
          send.disabled = false;
          msg.textContent = L.err;
        });
    };
    box.appendChild(f);
  }

  intro();
})();
