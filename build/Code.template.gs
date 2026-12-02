/**
 * SondrupCxO – leads fra de gratis tests på sondrupcxo.dk
 *
 * Gemmer hver besvarelse i fanen "Leads", sender rapporten automatisk til
 * den, der tog testen, og sender en kort besked til dig om det nye lead.
 *
 * Sikkerhed: scriptet regner selv scoren ud fra svarene og bruger kun sine
 * egne, faste tekster i mailen. Det kan derfor ikke misbruges til at sende
 * vilkårligt indhold. Der er desuden en spærre på gentagne mails til samme
 * adresse og et dagligt loft over antal mails.
 *
 * Testene hentes fra https://sondrupcxo.dk/assets/tests-data.json (gemmes i en time),
 * så nye eller rettede tests virker uden at scriptet skal kopieres igen.
 * Kopien i TESTS nedenfor bruges kun, hvis hjemmesiden ikke kan nås.
 *
 * GDPR: Leads slettes automatisk 12 måneder efter, at testen blev taget (jf.
 * privatlivspolitikken). Skriv noget i kolonnen "Behold (kunde)" ud for et lead, der er
 * blevet til et samarbejde, så bliver det ikke slettet. Rutinen kører hver nat og
 * sættes op af setup(). Linjer i fanen "Log" slettes efter samme regel.
 *
 * Genereret fra build/tests_data.py – ret spørgsmål og tekster dér.
 */

var OWNER_NAME = 'Per Sondrup';
var SHEET_ID = '1sRG9PHmUOc4SSWJ8i49u7PoYNG4lpMaCTPfY2GF__kU';   // regnearket "SondrupCxO - leads fra test"
var MAX_MAILS_PER_DAY = 100;
var RETENTION_MONTHS = 12;                          // jf. privatlivspolitikken
var SIGNATURE = '<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1B2333;margin-top:8px"><tr><td>' +
  '<b style="font-size:14px;color:#1F3864">Per Sondrup</b><br>' +
  'Rådgiver og bestyrelsesmedlem<br>' +
  '<b style="color:#1F3864">Sondrup<span style="color:#3A62AA">CxO</span></b> · Fra strategi til resultater<br>' +
  '<a href="tel:+4525146381" style="color:#1B2333;text-decoration:none">+45 2514 6381</a> · <a href="mailto:per@sondrupcxo.dk" style="color:#1B2333;text-decoration:none">per@sondrupcxo.dk</a> · <a href="https://sondrupcxo.dk" style="color:#3A62AA;text-decoration:none">sondrupcxo.dk</a><br>' +
  '<a href="https://www.linkedin.com/in/sondrup" style="color:#3A62AA;text-decoration:none"><img src="https://sondrupcxo.dk/assets/linkedin.png" width="16" height="16" alt="LinkedIn" style="vertical-align:-3px;border:0"></a>&nbsp;<a href="https://www.linkedin.com/in/sondrup" style="color:#3A62AA;text-decoration:none">linkedin.com/in/sondrup</a>' +
  '</td></tr></table>';

var TESTS_URL = 'https://sondrupcxo.dk/assets/tests-data.json';
var TESTS = __TESTS__;   // reserve, hvis hjemmesiden ikke kan nås

/** Testene fra hjemmesiden – gemt i en time. Falder tilbage til kopien ovenfor. */
function getTests() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('tests_json');
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  try {
    var res = UrlFetchApp.fetch(TESTS_URL, { muteHttpExceptions: true, followRedirects: true });
    if (res.getResponseCode() === 200) {
      var txt = res.getContentText('UTF-8');
      var data = JSON.parse(txt);
      if (txt.length < 95000) cache.put('tests_json', txt, 3600);
      return data;
    }
    note('Kunne ikke hente tests (HTTP ' + res.getResponseCode() + ') – bruger kopien i scriptet');
  } catch (err) {
    note('Kunne ikke hente tests: ' + err + ' – bruger kopien i scriptet');
  }
  return TESTS;
}

/** Kør denne én gang fra editoren (vælg "setup" i menuen og tryk Run). */
function setup() {
  sheet();
  var t = getTests();                              // beder om tilladelse til at hente testene fra hjemmesiden
  Logger.log('Tests fundet: ' + Object.keys(t).join(', '));
  var me = GmailApp.getAliases();                  // beder om tilladelse til at sende via Gmail
  var quota = MailApp.getRemainingDailyQuota();
  // Natlig sletning af gamle leads – oprettes kun én gang
  var has = ScriptApp.getProjectTriggers().some(function (tr) { return tr.getHandlerFunction() === 'deleteOldLeads'; });
  if (!has) ScriptApp.newTrigger('deleteOldLeads').timeBased().everyDays(1).atHour(3).inTimezone('Europe/Copenhagen').create();
  var n = deleteOldLeads();
  Logger.log('Klar. Leads gemmes i fanen "Leads". Mails tilbage i dag: ' + quota +
    '. Natlig GDPR-sletning er sat op' + (has ? ' (fandtes i forvejen)' : '') + '. Slettet nu: ' + n + ' gamle leads.');
}

/**
 * Sletter leads (og loglinjer), der er ældre end RETENTION_MONTHS måneder.
 * Leads med noget i kolonnen "Behold (kunde)" springes over.
 * Kører automatisk hver nat kl. 3 – kan også køres manuelt fra editoren.
 */
function deleteOldLeads() {
  var cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS);
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  var deleted = 0, logDeleted = 0;
  try {
    var sh = sheet();
    var rows = sh.getDataRange().getValues();
    for (var i = rows.length - 1; i >= 1; i--) {       // nedefra, så rækkenumrene ikke flytter sig
      var t = rows[i][0], keep = String(rows[i][11] || '').trim();
      if (t instanceof Date && t < cutoff && !keep) { sh.deleteRow(i + 1); deleted++; }
    }
    var log = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Log');
    if (log && log.getLastRow() > 0) {
      var lr = log.getDataRange().getValues();
      for (var j = lr.length - 1; j >= 0; j--) {
        if (lr[j][0] instanceof Date && lr[j][0] < cutoff) { log.deleteRow(j + 1); logDeleted++; }
      }
    }
  } finally { lock.releaseLock(); }
  if (deleted || logDeleted) note('GDPR-sletning: ' + deleted + ' leads og ' + logDeleted + ' loglinjer ældre end ' + RETENTION_MONTHS + ' måneder');
  return deleted;
}

function doPost(e) {
  try {
    if (!e || !e.postData) { note('Ingen data – doPost kaldes kun fra hjemmesiden, ikke med Run.'); return json({ ok: false, error: 'nodata' }); }
    var d = JSON.parse(e.postData.contents);
    if (d.hp_field) { note('Stoppet af spamfeltet'); return json({ ok: true }); }   // honeypot: bots udfylder feltet
    var T = getTests()[d.test];
    if (!T) { note('Ukendt test: ' + d.test); return json({ ok: false, error: 'test' }); }
    var answers = d.answers;
    if (!Array.isArray(answers) || answers.length !== T.questions.length) { note('Forkert antal svar: ' + JSON.stringify(answers)); return json({ ok: false, error: 'answers' }); }
    for (var i = 0; i < answers.length; i++) {
      if ([0, 1, 2, 3].indexOf(answers[i]) < 0) { note('Ugyldigt svar: ' + JSON.stringify(answers)); return json({ ok: false, error: 'answers' }); }
    }
    var ref = /^[a-z0-9-]{1,60}$/.test(String(d.ref || '')) ? String(d.ref) : '';   // kundelink ?k=…
    var name = clean(d.name), company = clean(d.company), email = String(d.email || '').trim().slice(0, 120);
    if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || d.consent !== true) { note('Felter afvist: navn=' + !!name + ' virksomhed=' + !!company + ' mail=' + email + ' samtykke=' + d.consent); return json({ ok: false, error: 'fields' }); }

    var r = score(T, answers);
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      sheet().appendRow([new Date(), T.title, name, email, company, r.pct, r.level[1],
        r.themes.map(function (t) { return t.name + ': ' + t.pct + '%'; }).join(' | '),
        answers.join(','), 'Ja', ref]);
    } finally { lock.releaseLock(); }

    if (mayMail(email)) {
      // GmailApp sender fra din egen Gmail-konto (SPF/DKIM/DMARC består); MailApp blev afvist af Gmail
      var html = report(T, r, name);
      var subj = T.lang === 'en' ? 'Your result: ' + r.level[1] + ' – and three concrete recommendations'
                                 : 'Jeres resultat: ' + r.level[1] + ' – og tre konkrete anbefalinger';
      GmailApp.sendEmail(email, subj,
        html.replace(/<li[^>]*>/g, '\n- ').replace(/<br>|<\/p>|<\/h\d>|<\/tr>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\n{3,}/g, '\n\n'),
        { htmlBody: html, name: OWNER_NAME + ', SondrupCxO' });
      GmailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'Nyt lead' + (T.lang === 'en' ? ' (EN)' : '') + ': ' + company + ' (' + T.scoreLabel + ' ' + r.pct + '/100)',
        name + ', ' + company + ' (' + email + ')\n' + (ref ? 'Kundelink: ' + ref + '\n' : '') + T.title + ': ' + r.pct + '/100 – ' + r.level[1] + '\n\n' +
          r.themes.map(function (t) { return t.name + ': ' + t.pct + ' %'; }).join('\n'));
    }
    note('OK – gemt: ' + company + ' · ' + T.title + ' · ' + r.pct + '/100');
    return json({ ok: true });
  } catch (err) {
    note('Fejl: ' + err + (err && err.stack ? ' | ' + err.stack : ''));
    return json({ ok: false, error: 'server' });
  }
}

function score(T, answers) {
  var total = 0, theme = T.themes.map(function () { return { sum: 0, max: 0 }; });
  T.questions.forEach(function (q, i) { total += answers[i]; theme[q[0]].sum += answers[i]; theme[q[0]].max += 3; });
  var pct = Math.round(total / (3 * T.questions.length) * 100);
  var level = T.levels.filter(function (l) { return pct <= l[0]; })[0];
  var themes = theme.map(function (t, i) { return { name: T.themes[i].name, rec: T.themes[i].rec, pct: Math.round(t.sum / t.max * 100), i: i }; });
  var weakest = themes.slice().sort(function (a, b) { return a.pct - b.pct || a.i - b.i; }).slice(0, 3);
  return { pct: pct, level: level, themes: themes, weakest: weakest };
}

function report(T, r, name) {
  var navy = '#1F3864', grey = '#4A5363', en = T.lang === 'en';
  var bars = r.themes.map(function (t) {
    return '<tr><td style="padding:6px 12px 6px 0;color:' + grey + ';font-size:14px">' + esc(t.name) + '</td>' +
      '<td style="width:220px;padding:6px 0"><div style="background:#E3E7EE;height:10px;border-radius:5px">' +
      '<div style="background:' + navy + ';height:10px;border-radius:5px;width:' + Math.max(t.pct, 2) + '%"></div></div></td>' +
      '<td style="padding:6px 0 6px 12px;font-size:14px;color:' + navy + '"><b>' + t.pct + ' %</b></td></tr>';
  }).join('');
  var recs = r.weakest.map(function (t) {
    return '<li style="margin-bottom:10px"><b>' + esc(t.name) + ':</b> ' + esc(t.rec) + '</li>';
  }).join('');
  return '<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;color:#1B2333;line-height:1.5">' +
    (en ? '<p>Hi ' + esc(name) + '</p>' +
      '<p>Thank you for taking the test <b>' + esc(T.title) + '</b>. You scored <b>' + r.pct + ' out of 100</b>, which puts you at the level <b>' + esc(r.level[1]) + '</b>.</p>'
    : '<p>Hej ' + esc(name) + '</p>' +
      '<p>Tak fordi I tog testen <b>' + esc(T.title) + '</b>. I scorede <b>' + r.pct + ' ud af 100</b> og er på niveauet <b>' + esc(r.level[1]) + '</b>.</p>') +
    '<p style="color:' + grey + '">' + esc(r.level[2]) + '</p>' +
    '<h3 style="color:' + navy + ';margin:24px 0 8px">' + (en ? 'Result by theme' : 'Resultat pr. tema') + '</h3><table style="border-collapse:collapse">' + bars + '</table>' +
    '<h3 style="color:' + navy + ';margin:24px 0 8px">' + (en ? 'Your three most important recommendations' : 'Jeres tre vigtigste anbefalinger') + '</h3><ol style="padding-left:20px">' + recs + '</ol>' +
    (en ? '<p>Would you like help with the next steps? Reply to this email, and we will find 30 minutes for a free, no-obligation conversation.</p><p>Kind regards</p>' + SIGNATURE + '</div>'
        : '<p>Vil I have hjælp til de næste skridt? Svar på denne mail, så finder vi 30 minutter til en gratis og uforpligtende snak.</p><p>Venlig hilsen</p>' + SIGNATURE + '</div>');
}

function mayMail(email) {
  var cache = CacheService.getScriptCache(), key = 'm_' + email.toLowerCase();
  if (cache.get(key)) return false;                                  // højst én rapport pr. adresse pr. 10 min.
  var props = PropertiesService.getScriptProperties();
  var today = Utilities.formatDate(new Date(), 'Europe/Copenhagen', 'yyyy-MM-dd');
  var count = props.getProperty('day') === today ? Number(props.getProperty('count') || 0) : 0;
  if (count >= MAX_MAILS_PER_DAY) return false;
  props.setProperties({ day: today, count: String(count + 1) });
  cache.put(key, '1', 600);
  return true;
}

function sheet() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sh = ss.getSheetByName('Leads');
  if (!sh) {
    sh = ss.insertSheet('Leads');
    sh.appendRow(['Tidspunkt', 'Test', 'Navn', 'E-mail', 'Virksomhed', 'Score', 'Niveau', 'Temaer', 'Svar', 'Samtykke', 'Kundelink', 'Behold (kunde)']);
    sh.setFrozenRows(1);
  } else if (!sh.getRange(1, 11).getValue() || !sh.getRange(1, 12).getValue()) {
    sh.getRange(1, 11, 1, 2).setValues([['Kundelink', 'Behold (kunde)']]);   // tilføjes til et eksisterende ark
  }
  return sh;
}

/** Skriver en linje i fanen "Log", så du kan se, hvad scriptet har gjort. */
function note(msg) {
  try {
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sh = ss.getSheetByName('Log') || ss.insertSheet('Log');
    sh.appendRow([new Date(), String(msg).slice(0, 2000)]);
  } catch (e) { console.warn(msg); }
}

function clean(s) { return String(s || '').replace(/[\r\n<>]/g, ' ').trim().slice(0, 120); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
