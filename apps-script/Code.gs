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
 "bestyrelse": {
  "id": "bestyrelse",
  "title": "Er I klar til en bestyrelse eller et advisory board?",
  "intro": "10 spørgsmål · under 3 minutter. For ejerledere, der overvejer at styrke ledelsen udefra. Svar så ærligt som muligt – der er ingen rigtige eller forkerte svar.",
  "scoreLabel": "Bestyrelsesparathed",
  "themes": [
   {
    "name": "Ambition og ejerrolle",
    "rec": "Skriv ned, hvor virksomheden skal være om 3–5 år, og hvilke beslutninger kun du som ejer kan træffe. Det er grundlaget for at vælge mellem advisory board og bestyrelse."
   },
   {
    "name": "Sparring og beslutninger",
    "rec": "Find én erfaren ekstern sparringspartner, og hold fire faste møder det næste år. Det er den billigste måde at teste, om et board giver værdi."
   },
   {
    "name": "Økonomi og rapportering",
    "rec": "Indfør en månedlig rapport på én side med resultat, likviditet og 3–5 nøgletal mod budget. Uden den har et board intet at arbejde med."
   },
   {
    "name": "Strategi og risiko",
    "rec": "Saml strategien i en plan med mål, ansvarlige og datoer, og list de fem største risici. Det bliver den første dagsorden for et board."
   },
   {
    "name": "Åbenhed og tid",
    "rec": "Afsæt tid til at forberede møderne, og beslut, hvad du vil udfordres på. Et board virker kun, hvis ejeren vil lytte."
   }
  ],
  "questions": [
   [
    0,
    "Hvad er ambitionen for virksomheden de næste 3–5 år?",
    [
     "At fastholde det, vi har",
     "At vokse stille og roligt",
     "Markant vækst, fx nye markeder eller produkter",
     "Markant vækst, kapitalrejsning eller ejerskifte"
    ]
   ],
   [
    0,
    "Hvor meget hviler på dig som ejer og direktør?",
    [
     "Næsten alt går gennem mig",
     "Det meste – især salg og de store beslutninger",
     "En del er lagt ud til en ledergruppe",
     "Ledergruppen driver hverdagen, jeg fokuserer på retningen"
    ]
   ],
   [
    1,
    "Hvem sparrer du med om de store beslutninger?",
    [
     "Ingen – jeg tager dem selv",
     "Familie, venner eller revisor",
     "En fast sparringspartner eller et netværk",
     "Et advisory board eller en bestyrelse med eksterne medlemmer"
    ]
   ],
   [
    1,
    "Hvordan fungerer jeres bestyrelse i dag?",
    [
     "Vi har ingen",
     "Den er formel – ejer og familie",
     "Der er et eksternt medlem, men vi mødes sjældent",
     "Eksterne medlemmer, fast mødeplan og årshjul"
    ]
   ],
   [
    2,
    "Hvor ofte følger I op på økonomien?",
    [
     "Når årsregnskabet kommer",
     "Kvartalsvis via bogholderen",
     "Månedligt med resultat og likviditet",
     "Månedligt med budget, prognose og nøgletal"
    ]
   ],
   [
    2,
    "Har I et budget, som I styrer efter?",
    [
     "Nej",
     "Det ligger i hovedet",
     "Ja, men vi følger sjældent op",
     "Ja, og vi forklarer afvigelserne løbende"
    ]
   ],
   [
    3,
    "Har I en skriftlig strategi?",
    [
     "Nej",
     "Den ligger i hovedet på ejeren",
     "Ja, men den bliver ikke fulgt op",
     "Ja, med mål, handlingsplan og opfølgning"
    ]
   ],
   [
    3,
    "Kender I jeres største risici, fx nøglepersoner, store kunder eller teknologi?",
    [
     "Det har vi ikke kigget på",
     "Vi kender dem, men har ingen plan",
     "Vi har drøftet dem i ledelsen",
     "De er kortlagt og følges op"
    ]
   ],
   [
    4,
    "Hvordan har du det med at lade eksterne kigge dig i kortene?",
    [
     "Det har jeg svært ved",
     "Det afhænger af, hvem det er",
     "Fint, hvis det skaber værdi",
     "Jeg vil gerne udfordres"
    ]
   ],
   [
    4,
    "Hvor meget tid kan du afsætte til at forberede og deltage i møder?",
    [
     "Næsten ingen",
     "Et par timer i kvartalet",
     "En halv dag i kvartalet",
     "En dag i kvartalet eller mere"
    ]
   ]
  ],
  "levels": [
   [
    35,
    "Start med sparring",
    "Der er sandsynligvis brug for et blik udefra, men grundlaget for et board mangler. Begynd med fast sparring og en enkel månedsrapport – så er I klar om 6–12 måneder."
   ],
   [
    65,
    "Klar til et advisory board",
    "I har det vigtigste på plads. Et advisory board med 2–3 eksterne kan give sparring på strategi og vækst – uden juridisk ansvar og med lav risiko for jer."
   ],
   [
    100,
    "Klar til en professionel bestyrelse",
    "I har ambitionen, tallene og åbenheden. En bestyrelse med eksterne medlemmer kan styrke beslutningerne og gøre jer klar til kapital eller ejerskifte."
   ]
  ]
 },
 "gtm": {
  "id": "gtm",
  "title": "Go-to-market-tjek: Hvor skarpt er jeres salg?",
  "intro": "10 spørgsmål · under 3 minutter. Målgruppe, budskab, pris, pipeline og kanaler – se hvor salget kan blive skarpere.",
  "scoreLabel": "GTM-modenhed",
  "themes": [
   {
    "name": "Målgruppe og fokus",
    "rec": "Beskriv jeres ideelle kunde på én side – branche, størrelse, behov og hvem der køber – og vælg højst to segmenter at satse på det næste år."
   },
   {
    "name": "Budskab og værdi",
    "rec": "Formulér på tre linjer, hvorfor kunden skal vælge jer, set fra kundens gevinst. Spørg de næste fem vundne og tabte kunder, hvorfor."
   },
   {
    "name": "Pris",
    "rec": "Gennemgå jeres priser ud fra den værdi, kunden får, og lav en fast årlig prisregulering."
   },
   {
    "name": "Pipeline og prognose",
    "rec": "Brug ét CRM med faste salgsfaser, og hold et ugentligt pipelinemøde på 30 minutter."
   },
   {
    "name": "Kanaler og robusthed",
    "rec": "Gør salget mindre personafhængigt: Beskriv salgsprocessen, og byg mindst én kanal ud over ejerens netværk, fx partnere eller målrettet marketing."
   }
  ],
  "questions": [
   [
    0,
    "Hvor præcist kan I beskrive jeres ideelle kunde?",
    [
     "Vi sælger til alle, der vil købe",
     "Vi har en fornemmelse",
     "Vi har beskrevet branche og størrelse",
     "Vi har en klar profil og siger nej til dem, der ikke passer"
    ]
   ],
   [
    0,
    "Hvor mange markeder eller segmenter satser I aktivt på?",
    [
     "Mange – vi tager det, der kommer",
     "4–5 på én gang",
     "2–3 prioriterede",
     "1–2 med en klar plan for hvert"
    ]
   ],
   [
    1,
    "Kan jeres sælgere på 30 sekunder forklare, hvorfor kunden skal vælge jer?",
    [
     "Nej",
     "Hver sælger har sin egen version",
     "Ja, men det handler mest om produktet",
     "Ja, med fokus på kundens gevinst"
    ]
   ],
   [
    1,
    "Ved I, hvorfor I vinder og taber ordrer?",
    [
     "Nej",
     "Vi har en fornemmelse",
     "Vi spørger af og til",
     "Ja, vi følger systematisk op"
    ]
   ],
   [
    2,
    "Hvordan fastsætter I jeres priser?",
    [
     "Kostpris plus avance",
     "Vi følger konkurrenterne",
     "Vi tilpasser fra kunde til kunde",
     "Efter den værdi, kunden får"
    ]
   ],
   [
    2,
    "Hvornår har I sidst hævet priserne?",
    [
     "Kan ikke huske det",
     "For mere end to år siden",
     "Inden for de sidste to år",
     "Vi regulerer fast hvert år"
    ]
   ],
   [
    3,
    "Hvor har I overblik over salgsmulighederne?",
    [
     "I hovedet og i mailen",
     "I et regneark",
     "I et CRM, men det er ikke opdateret",
     "I et CRM, som bruges og følges op ugentligt"
    ]
   ],
   [
    3,
    "Hvor sikkert kan I forudsige salget de næste tre måneder?",
    [
     "Slet ikke",
     "Groft",
     "Ret præcist",
     "Præcist – og vi følger op på afvigelser"
    ]
   ],
   [
    4,
    "Hvor kommer nye kunder primært fra?",
    [
     "Tilfældige henvendelser",
     "Ejerens netværk",
     "En fast salgsindsats",
     "Flere kanaler – eget salg, partnere og marketing – som vi måler på"
    ]
   ],
   [
    4,
    "Hvor afhængigt er salget af én person?",
    [
     "Næsten fuldstændig",
     "Meget",
     "Noget",
     "Salget kører uden en bestemt person"
    ]
   ]
  ],
  "levels": [
   [
    30,
    "Tilfældigt salg",
    "Salget lever af henvendelser og ejerens netværk. Det kan holde en tid, men ikke skalere. Start med at vælge målgruppe og budskab."
   ],
   [
    55,
    "Ejerdrevet",
    "Der er gang i salget, men det hviler på få personer og mavefornemmelse. Næste skridt er fokus, en fælles salgsproces og et rigtigt pipelineoverblik."
   ],
   [
    80,
    "Struktureret",
    "I har styr på grundelementerne. Nu handler det om at skærpe pris og budskab og bygge flere kanaler, så væksten ikke afhænger af enkeltpersoner."
   ],
   [
    100,
    "Klar til at skalere",
    "Jeres go-to-market er skarpt. Fokus er nye markeder og partnere – og at holde disciplinen, når I vokser."
   ]
  ]
 },
 "strategi": {
  "id": "strategi",
  "title": "Fra strategi til resultater: Lever jeres strategi?",
  "intro": "10 spørgsmål · under 3 minutter. Retning, prioritering, ansvar og opfølgning – se om strategien driver hverdagen eller ligger i en skuffe.",
  "scoreLabel": "Eksekveringskraft",
  "themes": [
   {
    "name": "Retning",
    "rec": "Formulér på én side, hvor I skal hen om tre år, og hvorfor. Hele ledelsen skal kunne sige det med de samme ord."
   },
   {
    "name": "Prioritering",
    "rec": "Skær ned til 3–4 strategiske indsatser, og beslut aktivt, hvad I holder op med."
   },
   {
    "name": "Handlingsplan og ansvar",
    "rec": "Giv hver indsats en navngiven ansvarlig, en deadline og et budget i både kroner og timer."
   },
   {
    "name": "Opfølgning",
    "rec": "Hold et månedligt strategimøde med fast dagsorden og 3–5 nøgletal, der viser fremdriften."
   },
   {
    "name": "Forankring",
    "rec": "Fortæl medarbejderne, hvad strategien betyder for netop deres arbejde – og følg op på det."
   }
  ],
  "questions": [
   [
    0,
    "Kan ledelsen forklare, hvor virksomheden skal hen de næste tre år?",
    [
     "Nej",
     "Hver har sin egen version",
     "Ja, i store træk",
     "Ja, med samme mål og de samme ord"
    ]
   ],
   [
    0,
    "Hvornår har I sidst arbejdet med strategien?",
    [
     "Aldrig formelt",
     "For mere end tre år siden",
     "Inden for de sidste tre år",
     "Vi justerer den hvert år"
    ]
   ],
   [
    1,
    "Hvor mange strategiske indsatser kører I samtidig?",
    [
     "Det ved vi ikke",
     "Mange – alt er vigtigt",
     "5–7",
     "3–4 klart prioriterede"
    ]
   ],
   [
    1,
    "Har I besluttet, hvad I ikke vil gøre?",
    [
     "Nej",
     "Det sker af sig selv",
     "Delvist",
     "Ja, og vi siger nej til det"
    ]
   ],
   [
    2,
    "Har hver indsats en navngiven ansvarlig og en deadline?",
    [
     "Nej",
     "Nogle",
     "De fleste",
     "Alle"
    ]
   ],
   [
    2,
    "Er der afsat penge og tid til indsatserne?",
    [
     "Nej – det skal ske ved siden af",
     "Lidt",
     "Ja, i budgettet",
     "Ja, i både budget og kalender"
    ]
   ],
   [
    3,
    "Hvor ofte følger ledelsen op på strategien?",
    [
     "Aldrig",
     "En gang om året",
     "Hvert kvartal",
     "Hver måned med fast dagsorden"
    ]
   ],
   [
    3,
    "Måler I fremdriften med konkrete nøgletal?",
    [
     "Nej",
     "Kun økonomien",
     "Nogle indsatser har mål",
     "Ja, alle indsatser har mål, vi følger"
    ]
   ],
   [
    4,
    "Kender medarbejderne strategien?",
    [
     "Nej",
     "Lederne gør",
     "De fleste har hørt om den",
     "Ja, og de ved, hvad den betyder for deres arbejde"
    ]
   ],
   [
    4,
    "Hvad skete der med jeres sidste strategi?",
    [
     "Vi har ikke haft en",
     "Den endte i en skuffe",
     "Noget blev gennemført",
     "Den blev gennemført og fulgt op"
    ]
   ]
  ],
  "levels": [
   [
    35,
    "Uden fælles retning",
    "Virksomheden drives af dagligdagen. Det første skridt er at blive enige i ledelsen om, hvor I skal hen – og hvad I ikke skal."
   ],
   [
    65,
    "Plan uden motor",
    "Retningen er der, men den bliver ikke til handling. Det mangler typisk ejere, prioritering og en fast opfølgning."
   ],
   [
    100,
    "Strategi i drift",
    "Strategien styrer hverdagen. Hold disciplinen, og justér hvert år, så den følger markedet."
   ]
  ]
 },
 "kapital": {
  "id": "kapital",
  "title": "Er I klar til at rejse kapital?",
  "intro": "10 spørgsmål · under 3 minutter. For vækstvirksomheder, der overvejer investorer, fonde eller offentlige midler.",
  "scoreLabel": "Investorparathed",
  "themes": [
   {
    "name": "Forretning og marked",
    "rec": "Dokumentér, at kunderne vil betale, og lav en markedsberegning med kilder. Det er det første, en investor spørger om."
   },
   {
    "name": "Team og rådgivere",
    "rec": "Find de kompetencer, teamet mangler, og knyt 1–2 erfarne rådgivere til, som investorer har tillid til."
   },
   {
    "name": "Tal og plan",
    "rec": "Lav et budget for tre år med tydelige antagelser, og kobl kapitalbehovet til milepæle, der løfter værdien."
   },
   {
    "name": "Pitch og orden i selskabet",
    "rec": "Byg en pitch på 10 minutter, test den på venlige investorer, og få ejeraftale og rettigheder på plads før due diligence."
   },
   {
    "name": "Valg af kapital",
    "rec": "Afklar, om I skal bruge business angels, fonde, venturekapital eller offentlige midler – og hvor meget ejerskab I vil afgive."
   }
  ],
  "questions": [
   [
    0,
    "Hvor godt kan I dokumentere, at kunderne vil betale?",
    [
     "Det kan vi ikke endnu",
     "Pilotkunder eller tilkendegivelser",
     "Betalende kunder",
     "Betalende kunder og voksende omsætning"
    ]
   ],
   [
    0,
    "Kan I vise, hvor stort jeres marked er?",
    [
     "Det har vi ikke regnet på",
     "Vi har et gæt",
     "Ja, med en beregning og kilder",
     "Ja, og vi ved, hvordan vi vinder vores andel"
    ]
   ],
   [
    1,
    "Hvordan ser teamet ud?",
    [
     "Én stifter",
     "Stiftere med samme profil",
     "Et team, der dækker både produkt og salg",
     "Et komplet team med erfaring fra lignende vækst"
    ]
   ],
   [
    1,
    "Har I en bestyrelse eller rådgivere, som investorer tager seriøst?",
    [
     "Nej",
     "Familie og venner",
     "En eller to erfarne rådgivere",
     "Ja, med erfaring fra vækst og kapitalrejsning"
    ]
   ],
   [
    2,
    "Har I et budget og en prognose for de næste tre år?",
    [
     "Nej",
     "Et groft overslag",
     "Ja, med antagelser",
     "Ja, med scenarier og en klar plan for pengene"
    ]
   ],
   [
    2,
    "Ved I, hvor meget kapital I skal bruge, og hvad den skal gå til?",
    [
     "Nej",
     "Et beløb, men ikke fordelt",
     "Ja, fordelt på aktiviteter",
     "Ja, koblet til milepæle, der løfter værdien"
    ]
   ],
   [
    3,
    "Har I en pitch, der kan præsenteres på 10 minutter?",
    [
     "Nej",
     "Et udkast",
     "Ja, men den er ikke testet",
     "Ja, og den er testet over for investorer"
    ]
   ],
   [
    3,
    "Er selskabsforholdene på plads – ejerskab, aftaler og rettigheder?",
    [
     "Det ved vi ikke",
     "Der er løse ender",
     "Det meste er på plads",
     "Ja, med ejeraftale og styr på rettighederne"
    ]
   ],
   [
    4,
    "Ved I, hvilken type kapital der passer til jer?",
    [
     "Nej",
     "Vi tænker „en investor“, men ikke hvilken type",
     "Vi kender forskel på business angels, fonde, VC og offentlige midler",
     "Ja, og vi har en liste over relevante investorer"
    ]
   ],
   [
    4,
    "Har I en holdning til, hvor meget ejerskab og indflydelse I vil afgive?",
    [
     "Det har vi ikke tænkt over",
     "Helst ingen",
     "En minoritet, hvis prisen er rigtig",
     "Ja, til ejerandel, værdiansættelse og bestyrelsespladser"
    ]
   ]
  ],
  "levels": [
   [
    35,
    "For tidligt",
    "Det er for tidligt at gå til investorer – et nej nu kan lukke døre senere. Brug tiden på kunder, team og tal, og overvej softfunding eller offentlige midler som første skridt."
   ],
   [
    65,
    "Næsten klar",
    "Historien er der, men materialet og tallene skal skærpes. Med 2–3 måneders forberedelse kan I gå til de rigtige investorer med en stærk sag."
   ],
   [
    100,
    "Investorklar",
    "I har det, investorer kigger efter. Fokus er nu at vælge de rette investorer, styre processen og forhandle vilkår, der passer til jeres plan."
   ]
  ]
 },
 "it-valg": {
  "id": "it-valg",
  "title": "Er I klar til at vælge et nyt it-system?",
  "intro": "10 spørgsmål · under 3 minutter. Før I vælger ERP, CRM, kassesystem eller anden kritisk software – se hvor risikoen ligger.",
  "scoreLabel": "Parathed til leverandørvalg",
  "themes": [
   {
    "name": "Behov og mål",
    "rec": "Beskriv, hvad det nye system skal forbedre, med målbare mål, og inddrag de brugere, der skal leve med det."
   },
   {
    "name": "Krav og vurdering",
    "rec": "Lav en kravspecifikation med prioriterede krav, og sammenlign leverandørerne i en vægtet model med scenarier fra jeres egen hverdag."
   },
   {
    "name": "Marked og afhængighed",
    "rec": "Afdæk markedet bredt, og vurder hver leverandørs hjemland, dataplacering og mulighed for at komme ud igen."
   },
   {
    "name": "Økonomi og kontrakt",
    "rec": "Regn den samlede pris over fem år, og stil egne krav til SLA, dataudlevering, prisregulering og opsigelse."
   },
   {
    "name": "Implementering",
    "rec": "Udpeg en projektleder med tid og mandat, og planlæg datakonvertering, uddannelse og overgang, før kontrakten underskrives."
   }
  ],
  "questions": [
   [
    0,
    "Hvorfor skal I have et nyt system?",
    [
     "Det har vi ikke formuleret",
     "Det gamle er forældet",
     "Vi har konkrete problemer, vi vil løse",
     "Vi har målbare mål for, hvad systemet skal forbedre"
    ]
   ],
   [
    0,
    "Er brugerne inddraget i at beskrive behovet?",
    [
     "Nej",
     "Enkelte",
     "De vigtigste brugergrupper",
     "Ja, alle berørte afdelinger"
    ]
   ],
   [
    1,
    "Har I en kravspecifikation?",
    [
     "Nej",
     "En ønskeliste",
     "Ja, med krav",
     "Ja, med prioriterede og vægtede krav"
    ]
   ],
   [
    1,
    "Hvordan vil I sammenligne leverandørerne?",
    [
     "Det ved vi ikke",
     "Demo og mavefornemmelse",
     "Med en tjekliste",
     "Med en vægtet model og scenarier fra vores hverdag"
    ]
   ],
   [
    2,
    "Hvordan har I fundet leverandørerne?",
    [
     "Den, vi plejer at bruge",
     "Én, der har kontaktet os",
     "Vi har set på 2–3",
     "Vi har afdækket markedet bredt"
    ]
   ],
   [
    2,
    "Kender I leverandørernes hjemland, dataplacering og exitmuligheder?",
    [
     "Nej",
     "Delvist",
     "For de fleste",
     "Ja – det indgår i vurderingen"
    ]
   ],
   [
    3,
    "Kender I den samlede pris over fem år, inkl. licenser, tilpasning og drift?",
    [
     "Nej",
     "Kun licensprisen",
     "Et groft overslag",
     "Ja, beregnet for alle tilbud"
    ]
   ],
   [
    3,
    "Hvordan håndterer I kontrakten?",
    [
     "Vi skriver under på leverandørens",
     "Vi læser den selv",
     "En jurist eller rådgiver kigger på den",
     "Vi stiller egne krav til SLA, data og opsigelse"
    ]
   ],
   [
    4,
    "Er der en projektleder med tid til implementeringen?",
    [
     "Nej",
     "Det tager vi ved siden af",
     "Ja, men med begrænset tid",
     "Ja, med afsat tid og mandat"
    ]
   ],
   [
    4,
    "Har I en plan for data, uddannelse og overgang fra det gamle system?",
    [
     "Nej",
     "Det sørger leverandøren for",
     "Delvist",
     "Ja, med tidsplan og ansvarlige"
    ]
   ]
  ],
  "levels": [
   [
    35,
    "Høj risiko",
    "I er på vej mod et valg uden et klart grundlag. Det er her, de dyre fejlkøb sker. Stop op, og få behov og krav på plads først."
   ],
   [
    65,
    "På rette vej",
    "Det grundlæggende er der, men vurdering, kontrakt eller implementering har huller. Luk dem, før I skriver under."
   ],
   [
    100,
    "Klar til at vælge",
    "I har et solidt grundlag. Fokus er nu forhandlingen og en stram styring af implementeringen."
   ]
  ]
 },
 "ejerskifte": {
  "id": "ejerskifte",
  "title": "Hvor salgsklar er jeres virksomhed?",
  "intro": "10 spørgsmål · under 3 minutter. For ejere, der overvejer salg eller generationsskifte inden for 2–5 år. Testen er vejledende og ikke en værdiansættelse.",
  "scoreLabel": "Salgsparathed",
  "themes": [
   {
    "name": "Ejerafhængighed",
    "rec": "Lav en liste over de opgaver, beslutninger og kunder, der kun går gennem dig, og flyt de tre vigtigste over til andre i løbet af det næste år."
   },
   {
    "name": "Kunder og indtægter",
    "rec": "Arbejd på at sprede omsætningen, så ingen kunde vejer for tungt, og gør flere aftaler tilbagevendende, fx service og abonnementer."
   },
   {
    "name": "Økonomi og dokumentation",
    "rec": "Saml regnskaber, kontrakter og nøgletal ét sted, som om en køber spurgte i morgen. Ryd op i det, der er svært at forklare."
   },
   {
    "name": "Organisation og processer",
    "rec": "Beskriv de vigtigste arbejdsgange, og udpeg og udvikl den leder, der skal føre virksomheden videre."
   },
   {
    "name": "Ejerens plan",
    "rec": "Afklar tidshorisont, købertyper og hvad du selv vil bagefter – og få en ekstern vurdering, så forventningerne passer til markedet."
   }
  ],
  "questions": [
   [
    0,
    "Hvad sker der, hvis du som ejer er væk i tre måneder?",
    [
     "Virksomheden går i stå",
     "Det går, men store beslutninger og kunder venter",
     "Ledergruppen klarer det meste",
     "Det kører som normalt"
    ]
   ],
   [
    0,
    "Hvor mange af de vigtigste kunderelationer ejer du personligt?",
    [
     "Næsten alle",
     "De fleste",
     "Nogle få",
     "Ingen – de ligger hos medarbejderne"
    ]
   ],
   [
    1,
    "Hvor stor en del af omsætningen kommer fra de tre største kunder?",
    [
     "Over 50 %",
     "30–50 %",
     "15–30 %",
     "Under 15 %"
    ]
   ],
   [
    1,
    "Hvor stor en del af omsætningen er tilbagevendende, fx serviceaftaler, abonnementer eller faste kunder?",
    [
     "Næsten ingen",
     "Under en fjerdedel",
     "Omkring halvdelen",
     "Mere end halvdelen"
    ]
   ],
   [
    2,
    "Hvordan ser regnskaberne ud de sidste tre år?",
    [
     "Svingende og svære at forklare",
     "Svingende, men vi kan forklare det",
     "Stabile",
     "Stabil vækst og god indtjening"
    ]
   ],
   [
    2,
    "Kan I hurtigt fremlægge kontrakter, regnskaber og nøgletal, hvis en køber spørger?",
    [
     "Nej, det ligger spredt",
     "Det vil tage lang tid",
     "Det meste er samlet",
     "Ja, det ligger klar"
    ]
   ],
   [
    3,
    "Er de vigtigste arbejdsgange beskrevet?",
    [
     "Nej, de ligger i hovederne",
     "Nogle få",
     "De vigtigste",
     "Ja, og de bruges og opdateres"
    ]
   ],
   [
    3,
    "Er der en leder, der kan føre virksomheden videre efter dig?",
    [
     "Nej",
     "Måske på sigt",
     "Ja, men vedkommende er ikke klar endnu",
     "Ja, og vedkommende er klar"
    ]
   ],
   [
    4,
    "Har du gjort dig klart, hvordan og hvornår du vil overdrage?",
    [
     "Nej",
     "Jeg har tænkt på det",
     "Jeg har en idé om tidspunkt og køber",
     "Ja, med tidsplan, købertyper og prisforventning"
    ]
   ],
   [
    4,
    "Har du fået vurderet, hvad virksomheden er værd?",
    [
     "Nej",
     "Jeg har en fornemmelse",
     "Revisoren har givet et bud",
     "Ja, en ekstern vurdering inden for de sidste to år"
    ]
   ]
  ],
  "levels": [
   [
    35,
    "Langt fra salgsklar",
    "Virksomheden hviler i dag for meget på dig. Det trækker prisen ned og skræmmer købere. Det er godt nyt, at det kan ændres – men det tager typisk 2–3 år."
   ],
   [
    65,
    "På vej",
    "Fundamentet er der, men en køber vil finde svage punkter. Brug de næste 12–24 måneder på at gøre virksomheden mindre afhængig af dig og få papirerne i orden."
   ],
   [
    100,
    "Salgsklar",
    "Virksomheden kan klare en købers granskning. Næste skridt er at vælge købertype, proces og rådgivere – og at holde driften stærk, mens salget pågår."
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
};   // reserve, hvis hjemmesiden ikke kan nås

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
