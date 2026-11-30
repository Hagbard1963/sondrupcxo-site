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
 * Genereret fra build/tests_data.py – ret spørgsmål og tekster dér.
 */

var OWNER_NAME = 'Per Sondrup';
var SHEET_ID = '1sRG9PHmUOc4SSWJ8i49u7PoYNG4lpMaCTPfY2GF__kU';   // regnearket "SondrupCxO - leads fra test"
var MAX_MAILS_PER_DAY = 100;

var TESTS = {
 "ai": {
  "id": "ai",
  "title": "Hvor AI-parat er jeres virksomhed?",
  "intro": "10 spørgsmål · under 3 minutter. Svar så ærligt som muligt – der er ingen rigtige eller forkerte svar.",
  "scoreLabel": "AI-parathed",
  "themes": [
   {
    "name": "Strategi og ledelse",
    "rec": "Udpeg en ansvarlig, og vælg tre konkrete anvendelser med mål for de næste 90 dage."
   },
   {
    "name": "Anvendelse i dag",
    "rec": "Start med tidskrævende rutineopgaver som tilbud, referater og mails, og mål den sparede tid."
   },
   {
    "name": "Data og systemer",
    "rec": "Kortlæg, hvor jeres vigtigste data ligger, og hvilke systemer der kan kobles til AI-værktøjer."
   },
   {
    "name": "Kompetencer og kultur",
    "rec": "Hold en praktisk workshop, hvor medarbejderne løser deres egne opgaver med AI."
   },
   {
    "name": "Governance og risiko",
    "rec": "Lav en kort AI-politik om fortrolige data, GDPR og godkendte værktøjer, og gør den kendt af alle."
   }
  ],
  "questions": [
   [
    0,
    "Har ledelsen besluttet, hvad AI skal bruges til i jeres forretning?",
    [
     "Nej, det er ikke drøftet",
     "Vi har talt om det, men intet besluttet",
     "Vi har udpeget nogle konkrete anvendelser",
     "Ja, med mål, ansvarlige og budget"
    ]
   ],
   [
    0,
    "Hvem ejer AI-indsatsen i virksomheden?",
    [
     "Ingen",
     "Det er op til den enkelte medarbejder",
     "En ildsjæl driver det ved siden af sit job",
     "En navngiven leder har ansvaret"
    ]
   ],
   [
    1,
    "Hvor meget bruger medarbejderne AI-værktøjer som ChatGPT, Copilot eller Claude i arbejdet?",
    [
     "Slet ikke, eller det ved vi ikke",
     "Nogle få prøver det af på egen hånd",
     "Mange bruger det jævnligt",
     "Det er en fast del af arbejdet i flere afdelinger"
    ]
   ],
   [
    1,
    "Har I målt gevinster af AI, fx sparet tid eller bedre kvalitet?",
    [
     "Nej",
     "Vi har en fornemmelse af det",
     "Vi har målt det i enkelte opgaver",
     "Ja, og vi bruger tallene til at prioritere"
    ]
   ],
   [
    2,
    "Hvor ligger jeres vigtigste data, fx kunder, ordrer og økonomi?",
    [
     "Spredt i regneark, mails og hoveder",
     "I flere systemer, der ikke taler sammen",
     "Primært i få centrale systemer",
     "I integrerede systemer, hvor data er nemme at trække ud"
    ]
   ],
   [
    2,
    "Kan jeres systemer kobles til AI-værktøjer, fx via integrationer eller API?",
    [
     "Det ved vi ikke",
     "Næppe, de er gamle eller lukkede",
     "Nogle af dem",
     "Ja, og vi har allerede prøvet det"
    ]
   ],
   [
    3,
    "Har medarbejderne fået træning i at bruge AI sikkert og effektivt?",
    [
     "Nej",
     "Nogle har lært sig det selv",
     "Vi har holdt et kursus eller en workshop",
     "Ja, løbende og tilpasset de enkelte roller"
    ]
   ],
   [
    3,
    "Hvordan ser medarbejderne på AI?",
    [
     "Skeptiske eller utrygge",
     "Afventende",
     "Nysgerrige",
     "Begejstrede og kommer selv med idéer"
    ]
   ],
   [
    4,
    "Har I en AI-politik for, hvad man må og ikke må?",
    [
     "Nej",
     "Uformelle aftaler",
     "En skriftlig politik, men den er ikke kendt af alle",
     "En skriftlig politik, som alle kender og følger"
    ]
   ],
   [
    4,
    "Har I styr på GDPR, fortrolige data og AI-forordningen, når I bruger AI?",
    [
     "Det har vi ikke forholdt os til",
     "Vi er usikre på, hvad der gælder",
     "Vi har styr på det grundlæggende",
     "Ja, vurderet og dokumenteret"
    ]
   ]
  ],
  "levels": [
   [
    25,
    "Afventende",
    "I er ikke for alvor gået i gang. Det er normalt, men konkurrenterne er på vej. Det første skridt er at finde to–tre opgaver, hvor AI kan spare tid med det samme."
   ],
   [
    50,
    "Nysgerrig",
    "Der er interesse og spredte forsøg, men ingen retning. Næste skridt er at samle indsatsen og give den en ejer."
   ],
   [
    75,
    "Eksperimenterende",
    "I bruger AI og ser gevinster. Nu handler det om at måle effekten og skalere det, der virker."
   ],
   [
    100,
    "Klar til at skalere",
    "I er godt med. Fokus er at integrere AI i kerneprocesserne og holde styr på risici og regler."
   ]
  ]
 },
 "suveraenitet": {
  "id": "suveraenitet",
  "title": "Hvor afhængige er I af udenlandske leverandører?",
  "intro": "8 spørgsmål · under 3 minutter. Et afhængighedstjek for digital suverænitet – se jeres risikoprofil, og om I har en plan B.",
  "scoreLabel": "Robusthed",
  "themes": [
   {
    "name": "Overblik",
    "rec": "Lav en liste over jeres 10 mest kritiske systemer med leverandør, land og hvem der ejer relationen."
   },
   {
    "name": "Data og placering",
    "rec": "Tjek, hvor data ligger i de vigtigste systemer, og sørg for en backup, I selv har adgang til."
   },
   {
    "name": "Kontrakter og exit",
    "rec": "Gennemgå kontrakterne for dataudlevering, prisregulering og opsigelse, før de skal fornyes."
   },
   {
    "name": "Beredskab og alternativer",
    "rec": "Beskriv, hvad I gør, hvis jeres vigtigste tjeneste forsvinder i en uge, og find et alternativ til de mest kritiske."
   }
  ],
  "questions": [
   [
    0,
    "Har I en liste over jeres forretningskritiske systemer og deres leverandører?",
    [
     "Nej",
     "Vi kender de vigtigste i hovedet",
     "Ja, men den er ikke opdateret",
     "Ja, og den opdateres løbende"
    ]
   ],
   [
    0,
    "Ved I, hvilket land jeres vigtigste leverandører hører hjemme i, og hvilken lovgivning de er underlagt?",
    [
     "Nej",
     "For nogle af dem",
     "For de fleste",
     "Ja, for alle kritiske leverandører"
    ]
   ],
   [
    1,
    "Ved I, hvor jeres data fysisk ligger?",
    [
     "Nej",
     "Vi gætter på \"i skyen\"",
     "Vi ved det for de vigtigste systemer",
     "Ja, og vi har valgt EU-placering, hvor det er vigtigt"
    ]
   ],
   [
    1,
    "Har I en kopi af jeres vigtigste data uden for leverandørens system?",
    [
     "Nej",
     "Det tror vi, leverandøren sørger for",
     "Ja, for nogle systemer",
     "Ja, løbende backup, som vi selv har adgang til"
    ]
   ],
   [
    2,
    "Kan I få jeres data udleveret i et brugbart format, hvis I skifter leverandør?",
    [
     "Det ved vi ikke",
     "Det er usikkert",
     "Ja, for de fleste systemer",
     "Ja, det står i kontrakterne"
    ]
   ],
   [
    2,
    "Hvor let kan leverandørerne ændre pris og vilkår for jer?",
    [
     "Det har vi ikke kigget på",
     "De kan ændre det når som helst",
     "Med varsel i kontrakten",
     "Vi har låste vilkår og opsigelsesret"
    ]
   ],
   [
    3,
    "Hvad sker der med driften, hvis jeres vigtigste cloudtjeneste er nede i en uge?",
    [
     "Vi står stille",
     "Store problemer, men vi kan klare os",
     "Vi har en nødprocedure",
     "Vi har en testet plan og alternativ"
    ]
   ],
   [
    3,
    "Har I en exitplan eller kendte alternativer til jeres mest kritiske leverandører?",
    [
     "Nej",
     "Vi har en idé om alternativer",
     "For nogle leverandører",
     "Ja, beskrevet og vurderet"
    ]
   ]
  ],
  "levels": [
   [
    40,
    "Høj sårbarhed",
    "I har begrænset overblik over jeres afhængigheder. Ændrer en vigtig leverandør vilkår eller lukker ned, kan det ramme driften hårdt. Start med at kortlægge de kritiske systemer."
   ],
   [
    70,
    "Moderat",
    "I kender jeres vigtigste afhængigheder, men mangler en plan B. Næste skridt er at sikre data og exitmuligheder for de mest kritiske systemer."
   ],
   [
    100,
    "Robust",
    "I har styr på afhængighederne og et beredskab. Hold overblikket opdateret, og test planen jævnligt."
   ]
  ]
 }
};

/** Kør denne én gang fra editoren (vælg "setup" i menuen og tryk Run). */
function setup() {
  sheet();
  var me = GmailApp.getAliases();                  // beder om tilladelse til at sende via Gmail
  var quota = MailApp.getRemainingDailyQuota();
  Logger.log('Klar. Leads gemmes i fanen "Leads". Mails tilbage i dag: ' + quota);
}

function doPost(e) {
  try {
    if (!e || !e.postData) { note('Ingen data – doPost kaldes kun fra hjemmesiden, ikke med Run.'); return json({ ok: false, error: 'nodata' }); }
    var d = JSON.parse(e.postData.contents);
    if (d.hp_field) { note('Stoppet af spamfeltet'); return json({ ok: true }); }   // honeypot: bots udfylder feltet
    var T = TESTS[d.test];
    if (!T) { note('Ukendt test: ' + d.test); return json({ ok: false, error: 'test' }); }
    var answers = d.answers;
    if (!Array.isArray(answers) || answers.length !== T.questions.length) { note('Forkert antal svar: ' + JSON.stringify(answers)); return json({ ok: false, error: 'answers' }); }
    for (var i = 0; i < answers.length; i++) {
      if ([0, 1, 2, 3].indexOf(answers[i]) < 0) { note('Ugyldigt svar: ' + JSON.stringify(answers)); return json({ ok: false, error: 'answers' }); }
    }
    var name = clean(d.name), company = clean(d.company), email = String(d.email || '').trim().slice(0, 120);
    if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || d.consent !== true) { note('Felter afvist: navn=' + !!name + ' virksomhed=' + !!company + ' mail=' + email + ' samtykke=' + d.consent); return json({ ok: false, error: 'fields' }); }

    var r = score(T, answers);
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      sheet().appendRow([new Date(), T.title, name, email, company, r.pct, r.level[1],
        r.themes.map(function (t) { return t.name + ': ' + t.pct + '%'; }).join(' | '),
        answers.join(','), 'Ja']);
    } finally { lock.releaseLock(); }

    if (mayMail(email)) {
      // GmailApp sender fra din egen Gmail-konto (SPF/DKIM/DMARC består); MailApp blev afvist af Gmail
      var html = report(T, r, name);
      GmailApp.sendEmail(email, 'Jeres resultat: ' + r.level[1] + ' – og tre konkrete anbefalinger',
        html.replace(/<li[^>]*>/g, '\n- ').replace(/<br>|<\/p>|<\/h\d>|<\/tr>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\n{3,}/g, '\n\n'),
        { htmlBody: html, name: OWNER_NAME + ', SondrupCxO' });
      GmailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'Nyt lead: ' + company + ' (' + T.scoreLabel + ' ' + r.pct + '/100)',
        name + ', ' + company + ' (' + email + ')\n' + T.title + ': ' + r.pct + '/100 – ' + r.level[1] + '\n\n' +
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
  var navy = '#1F3864', grey = '#4A5363';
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
    '<p>Hej ' + esc(name) + '</p>' +
    '<p>Tak fordi I tog testen <b>' + esc(T.title) + '</b>. I scorede <b>' + r.pct + ' ud af 100</b> og er på niveauet <b>' + esc(r.level[1]) + '</b>.</p>' +
    '<p style="color:' + grey + '">' + esc(r.level[2]) + '</p>' +
    '<h3 style="color:' + navy + ';margin:24px 0 8px">Resultat pr. tema</h3><table style="border-collapse:collapse">' + bars + '</table>' +
    '<h3 style="color:' + navy + ';margin:24px 0 8px">Jeres tre vigtigste anbefalinger</h3><ol style="padding-left:20px">' + recs + '</ol>' +
    '<p>Vil I have hjælp til de næste skridt? Svar på denne mail, så finder vi 30 minutter til en gratis og uforpligtende snak.</p>' +
    '<p>Venlig hilsen<br>' + OWNER_NAME + '<br>SondrupCxO · +45 2514 6381 · <a href="https://sondrupcxo.dk">sondrupcxo.dk</a></p></div>';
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
    sh.appendRow(['Tidspunkt', 'Test', 'Navn', 'E-mail', 'Virksomhed', 'Score', 'Niveau', 'Temaer', 'Svar', 'Samtykke']);
    sh.setFrozenRows(1);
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
