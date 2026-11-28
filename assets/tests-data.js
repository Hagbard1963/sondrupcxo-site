/* Genereret fra build/tests_data.py – ret dér */
window.SONDRUP_TESTS = {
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
