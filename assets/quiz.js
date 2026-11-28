/* SondrupCxO – motor til de gratis tests.
   Spørgsmål og tekster ligger i assets/tests-data.js (genereres fra build/tests_data.py).
   Adressen på Google Apps Script står i assets/config.js. */
(function () {
  'use strict';
  var root = document.querySelector('[data-test]');
  if (!root || !window.SONDRUP_TESTS) return;
  var T = window.SONDRUP_TESTS[root.getAttribute('data-test')];
  var URL = (window.SONDRUP_LEADS_URL || '').trim();
  var answers = [];
  var step = 0;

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
    root.appendChild(el('p', 'kicker', 'Gratis test'));
    root.appendChild(el('h1', null, T.title));
    root.appendChild(el('p', 'lead', T.intro));
    var b = el('button', 'btn', 'Start testen');
    b.type = 'button';
    b.onclick = function () { step = 0; answers = []; question(); };
    root.appendChild(b);
    root.appendChild(el('p', 'quiz-note', 'Du ser dit resultat med det samme. Vil du have rapporten med anbefalinger, kan du få den på mail bagefter.'));
  }

  function question() {
    clear();
    var q = T.questions[step], n = T.questions.length;
    var top = el('div', 'quiz-top');
    top.appendChild(el('span', null, 'Spørgsmål ' + (step + 1) + ' af ' + n));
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
      var back = el('button', 'quiz-back', '← Forrige spørgsmål');
      back.type = 'button';
      back.onclick = function () { step--; question(); };
      root.appendChild(back);
    }
    h.focus({ preventScroll: true });
  }

  function result() {
    clear();
    var r = score();
    root.appendChild(el('p', 'kicker', 'Jeres resultat'));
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

    root.appendChild(el('h2', 'quiz-h2', 'Resultat pr. tema'));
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
    if (URL) { mailForm(box, r); } else { recsInline(box, r); }
    root.appendChild(box);

    var again = el('button', 'quiz-back', 'Tag testen igen');
    again.type = 'button';
    again.onclick = intro;
    root.appendChild(again);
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
    box.appendChild(el('h2', null, 'Jeres tre vigtigste anbefalinger'));
    box.appendChild(recsList(r));
    var p = el('p', null, 'Vil I have hjælp til de næste skridt? ');
    var a = el('a', null, 'Skriv til mig');
    a.href = 'mailto:per@sondrupcxo.dk?subject=' + encodeURIComponent('Resultat: ' + T.title + ' (' + r.pct + '/100)');
    p.appendChild(a);
    p.appendChild(document.createTextNode(', så finder vi 30 minutter til en gratis og uforpligtende snak.'));
    box.appendChild(p);
  }

  function mailForm(box, r) {
    box.appendChild(el('h2', null, 'Få rapporten med jeres tre vigtigste anbefalinger på mail'));
    var f = el('form');
    f.noValidate = true;
    function field(name, label, type, auto) {
      var w = el('label', 'quiz-field');
      w.appendChild(el('span', null, label));
      var i = el('input'); i.name = name; i.type = type; i.required = true; i.autocomplete = auto; i.maxLength = 120;
      w.appendChild(i); f.appendChild(w); return i;
    }
    var name = field('name', 'Navn', 'text', 'name');
    var mail = field('email', 'E-mail', 'email', 'email');
    var comp = field('company', 'Virksomhed', 'text', 'organization');
    var hp = el('input'); hp.name = 'hp_field'; hp.tabIndex = -1; hp.autocomplete = 'new-password'; hp.className = 'hp'; hp.setAttribute('aria-hidden', 'true');
    f.appendChild(hp);
    var c = el('label', 'quiz-consent');
    var cb = el('input'); cb.type = 'checkbox'; cb.required = true;
    c.appendChild(cb);
    var ct = el('span', null, 'Jeg accepterer, at SondrupCxO gemmer mine oplysninger og svar og må kontakte mig om resultatet. Læs ');
    var pl = el('a', null, 'privatlivspolitikken'); pl.href = 'privatliv.html'; pl.target = '_blank';
    ct.appendChild(pl); ct.appendChild(document.createTextNode('.'));
    c.appendChild(ct); f.appendChild(c);
    var msg = el('p', 'quiz-msg');
    var send = el('button', 'btn', 'Send mig rapporten'); send.type = 'submit';
    f.appendChild(send); f.appendChild(msg);
    f.onsubmit = function (e) {
      e.preventDefault();
      var em = mail.value.trim();
      if (!name.value.trim() || !comp.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.textContent = 'Udfyld navn, en gyldig e-mail og virksomhed.'; return; }
      if (!cb.checked) { msg.textContent = 'Sæt flueben for at acceptere, at vi må gemme dine oplysninger.'; return; }
      send.disabled = true; msg.textContent = 'Sender …';
      var body = JSON.stringify({ test: T.id, answers: answers, name: name.value.trim(), email: em, company: comp.value.trim(), consent: true, hp_field: hp.value });
      // no-cors: Google Apps Script sender ikke de CORS-headere, browseren kræver for at læse svaret.
      // Besvarelsen når frem, men svaret kan ikke læses – derfor regnes et gennemført kald som succes.
      fetch(URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
        .then(function () {
          while (box.firstChild) box.removeChild(box.firstChild);
          box.appendChild(el('h2', null, 'Tak – rapporten er på vej'));
          box.appendChild(el('p', null, 'Rapporten er sendt til ' + em + '. Kan du ikke se den inden for et par minutter, så tjek dit spamfilter.'));
          box.appendChild(recsList(r));
        })
        .catch(function () {
          send.disabled = false;
          msg.textContent = 'Noget gik galt. Prøv igen, eller skriv direkte til per@sondrupcxo.dk.';
        });
    };
    box.appendChild(f);
  }

  intro();
})();
