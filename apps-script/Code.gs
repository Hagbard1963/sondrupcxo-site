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
var SIGNATURE = '<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1B2333;margin-top:8px"><tr><td>' +
  '<b style="font-size:14px;color:#1F3864">Per Sondrup</b><br>' +
  'Rådgiver og bestyrelsesmedlem<br>' +
  '<b style="color:#1F3864">Sondrup<span style="color:#3A62AA">CxO</span></b> · Fra strategi til resultater<br>' +
  '<a href="tel:+4525146381" style="color:#1B2333;text-decoration:none">+45 2514 6381</a> · <a href="mailto:per@sondrupcxo.dk" style="color:#1B2333;text-decoration:none">per@sondrupcxo.dk</a> · <a href="https://sondrupcxo.dk" style="color:#3A62AA;text-decoration:none">sondrupcxo.dk</a><br>' +
  '<a href="https://www.linkedin.com/in/sondrup" style="color:#3A62AA;text-decoration:none"><img src="https://sondrupcxo.dk/assets/linkedin.png" width="16" height="16" alt="LinkedIn" style="vertical-align:-3px;border:0"></a>&nbsp;<a href="https://www.linkedin.com/in/sondrup" style="color:#3A62AA;text-decoration:none">linkedin.com/in/sondrup</a>' +
  '</td></tr></table>';

var TESTS = {
 "ai": {
  "id": "ai",
  "title": "Hvor AI-parat er jeres virksomhed?",
  "intro": "10 spørgsmål · under 3 minutter. Svar så ærligt som muligt – der er ingen rigtige eller forkerte svar.",
  "meta": "Gratis test: Hvor AI-parat er jeres virksomhed? Få jeres score og konkrete næste skridt for AI i en SMV – 10 spørgsmål, under 3 minutter.",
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
  "meta": "Gratis test: Hvor afhængige er I af udenlandske it-leverandører? Se jeres risikoprofil for digital suverænitet, og om I har en plan B. Under 3 minutter.",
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
 },
 "ai-en": {
  "id": "ai-en",
  "lang": "en",
  "slug": "test-ai",
  "og": "og-ai-en",
  "title": "How AI-ready is your company?",
  "intro": "10 questions · under 3 minutes. Answer as honestly as you can – there are no right or wrong answers.",
  "meta": "Free test: How AI-ready is your company? Get your score and concrete next steps for AI in an SME – 10 questions, under 3 minutes.",
  "scoreLabel": "AI readiness",
  "themes": [
   {
    "name": "Strategy and leadership",
    "rec": "Appoint an owner and choose three concrete use cases with targets for the next 90 days."
   },
   {
    "name": "Use today",
    "rec": "Start with time-consuming routine tasks such as quotes, minutes and emails, and measure the time saved."
   },
   {
    "name": "Data and systems",
    "rec": "Map where your most important data lives and which systems can be connected to AI tools."
   },
   {
    "name": "Skills and culture",
    "rec": "Run a hands-on workshop where employees solve their own tasks with AI."
   },
   {
    "name": "Governance and risk",
    "rec": "Write a short AI policy on confidential data, GDPR and approved tools, and make sure everyone knows it."
   }
  ],
  "questions": [
   [
    0,
    "Has management decided what AI should be used for in your business?",
    [
     "No, it has not been discussed",
     "We have talked about it, but nothing is decided",
     "We have identified some concrete use cases",
     "Yes, with goals, owners and budget"
    ]
   ],
   [
    0,
    "Who owns the AI effort in the company?",
    [
     "No one",
     "It is up to each employee",
     "An enthusiast drives it alongside their job",
     "A named manager is responsible"
    ]
   ],
   [
    1,
    "How much do employees use AI tools such as ChatGPT, Copilot or Claude in their work?",
    [
     "Not at all, or we don't know",
     "A few are trying it on their own",
     "Many use it regularly",
     "It is a fixed part of the work in several departments"
    ]
   ],
   [
    1,
    "Have you measured the gains from AI, such as time saved or better quality?",
    [
     "No",
     "We have a sense of it",
     "We have measured it for individual tasks",
     "Yes, and we use the numbers to prioritise"
    ]
   ],
   [
    2,
    "Where does your most important data live, such as customers, orders and finance?",
    [
     "Spread across spreadsheets, emails and people's heads",
     "In several systems that don't talk to each other",
     "Mainly in a few central systems",
     "In integrated systems where data is easy to extract"
    ]
   ],
   [
    2,
    "Can your systems be connected to AI tools, for example via integrations or APIs?",
    [
     "We don't know",
     "Hardly, they are old or closed",
     "Some of them",
     "Yes, and we have already tried it"
    ]
   ],
   [
    3,
    "Have employees been trained to use AI safely and effectively?",
    [
     "No",
     "Some have taught themselves",
     "We have held a course or workshop",
     "Yes, continuously and tailored to each role"
    ]
   ],
   [
    3,
    "How do employees feel about AI?",
    [
     "Sceptical or uneasy",
     "Wait-and-see",
     "Curious",
     "Enthusiastic and coming up with ideas themselves"
    ]
   ],
   [
    4,
    "Do you have an AI policy on what is and isn't allowed?",
    [
     "No",
     "Informal agreements",
     "A written policy, but not everyone knows it",
     "A written policy that everyone knows and follows"
    ]
   ],
   [
    4,
    "Are you on top of GDPR, confidential data and the EU AI Act when you use AI?",
    [
     "We have not considered it",
     "We are unsure what applies",
     "We have the basics in place",
     "Yes, assessed and documented"
    ]
   ]
  ],
  "levels": [
   [
    25,
    "Waiting",
    "You have not really started yet. That is normal, but your competitors are moving. The first step is to find two or three tasks where AI can save time straight away."
   ],
   [
    50,
    "Curious",
    "There is interest and scattered experiments, but no direction. The next step is to bring the effort together and give it an owner."
   ],
   [
    75,
    "Experimenting",
    "You use AI and see gains. Now it is about measuring the effect and scaling what works."
   ],
   [
    100,
    "Ready to scale",
    "You are well under way. The focus is to build AI into core processes while keeping risks and regulation under control."
   ]
  ]
 },
 "sovereignty-en": {
  "id": "sovereignty-en",
  "lang": "en",
  "slug": "test-sovereignty",
  "og": "og-sov-en",
  "title": "How dependent are you on foreign suppliers?",
  "intro": "8 questions · under 3 minutes. A digital sovereignty dependency check – see your risk profile and whether you have a plan B.",
  "meta": "Free test: How dependent is your company on foreign IT suppliers? See your digital sovereignty risk profile and whether you have a plan B.",
  "scoreLabel": "Resilience",
  "themes": [
   {
    "name": "Overview",
    "rec": "List your 10 most critical systems with supplier, country and who owns the relationship."
   },
   {
    "name": "Data and location",
    "rec": "Check where data lives in your most important systems, and make sure you have a backup you can access yourselves."
   },
   {
    "name": "Contracts and exit",
    "rec": "Review contracts for data export, price changes and termination before they are up for renewal."
   },
   {
    "name": "Contingency and alternatives",
    "rec": "Describe what you will do if your most important service disappears for a week, and find an alternative for the most critical ones."
   }
  ],
  "questions": [
   [
    0,
    "Do you have a list of your business-critical systems and their suppliers?",
    [
     "No",
     "We know the main ones off the top of our heads",
     "Yes, but it is not up to date",
     "Yes, and it is kept up to date"
    ]
   ],
   [
    0,
    "Do you know which country your key suppliers are based in and which laws they are subject to?",
    [
     "No",
     "For some of them",
     "For most of them",
     "Yes, for all critical suppliers"
    ]
   ],
   [
    1,
    "Do you know where your data is physically stored?",
    [
     "No",
     "We assume \"in the cloud\"",
     "We know for the most important systems",
     "Yes, and we have chosen EU hosting where it matters"
    ]
   ],
   [
    1,
    "Do you have a copy of your most important data outside the supplier's system?",
    [
     "No",
     "We think the supplier takes care of that",
     "Yes, for some systems",
     "Yes, ongoing backups that we can access ourselves"
    ]
   ],
   [
    2,
    "Can you get your data out in a usable format if you change supplier?",
    [
     "We don't know",
     "It is uncertain",
     "Yes, for most systems",
     "Yes, it is in the contracts"
    ]
   ],
   [
    2,
    "How easily can suppliers change prices and terms for you?",
    [
     "We have not looked at it",
     "They can change them at any time",
     "With notice under the contract",
     "We have locked terms and a right to terminate"
    ]
   ],
   [
    3,
    "What happens to operations if your most important cloud service is down for a week?",
    [
     "We come to a standstill",
     "Major problems, but we can cope",
     "We have an emergency procedure",
     "We have a tested plan and an alternative"
    ]
   ],
   [
    3,
    "Do you have an exit plan or known alternatives for your most critical suppliers?",
    [
     "No",
     "We have an idea of alternatives",
     "For some suppliers",
     "Yes, described and assessed"
    ]
   ]
  ],
  "levels": [
   [
    40,
    "High vulnerability",
    "You have limited overview of your dependencies. If a key supplier changes terms or shuts down, it could hit operations hard. Start by mapping your critical systems."
   ],
   [
    70,
    "Moderate",
    "You know your most important dependencies but lack a plan B. The next step is to secure data and exit options for the most critical systems."
   ],
   [
    100,
    "Resilient",
    "You have your dependencies under control and a contingency plan. Keep the overview up to date and test the plan regularly."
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
      var subj = T.lang === 'en' ? 'Your result: ' + r.level[1] + ' – and three concrete recommendations'
                                 : 'Jeres resultat: ' + r.level[1] + ' – og tre konkrete anbefalinger';
      GmailApp.sendEmail(email, subj,
        html.replace(/<li[^>]*>/g, '\n- ').replace(/<br>|<\/p>|<\/h\d>|<\/tr>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\n{3,}/g, '\n\n'),
        { htmlBody: html, name: OWNER_NAME + ', SondrupCxO' });
      GmailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'Nyt lead' + (T.lang === 'en' ? ' (EN)' : '') + ': ' + company + ' (' + T.scoreLabel + ' ' + r.pct + '/100)',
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
