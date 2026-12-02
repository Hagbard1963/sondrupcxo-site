SondrupCxO - hjemmeside (layout B: lys og redaktionel)

Ren statisk HTML/CSS uden afhængigheder af GitHub, så siden kan flyttes
til ethvert webhotel (fx Simply.com) ved blot at kopiere filerne.

Filer:
  index.html        Dansk forside
  en/index.html     Engelsk version
  style.css         Farver og layout (fælles)
  favicon.svg       Ikon i browserfanen
  per-sondrup.jpg   Portræt
  indsigter/       Artikler bygget videre fra LinkedIn-opslag. Ny artikel: kopiér en eksisterende
                    fil, ret teksten, tilføj et kort øverst i indsigter/index.html, opdater
                    "Seneste indsigt" på forsiden, sitemap.xml og llms.txt.
  privatliv.html    Privatlivspolitik (dansk) – en/privacy.html er den engelske
  fonts/            Skrifttyper (Inter og Manrope) hostet lokalt af hensyn til GDPR

Udestående:
  (Kontakt sker via mail til per@sondrupcxo.dk – ingen kalenderbooking)
  - LØST 30.11.2026: rapportmails sendes nu via GmailApp (MailApp blev afvist af Gmail); SPF, DKIM og DMARC er sat op
  - DNS hos DanDomain og CNAME-fil, når siden skal på sondrupcxo.dk
  - Engelske versioner af testene

Tests: ret spørgsmål og tekster i build/tests_data.py. Det kan gøres direkte på GitHub
(blyanten → Commit changes): GitHub kører så build/build.py automatisk (se fanen Actions),
og siden er opdateret efter et par minutter. Lokalt: kør python3 build/build.py.
  - build.py laver testsiderne (test-<id>.html), forsidens testsektion, den skjulte
    testside tests.html, assets/tests-data.js/.json og apps-script/Code.gs.
  - Forsiden: sæt "front" i SHOW (1, 2, 3 = rækkefølge, 0 = kun via link) og kør build.py.
  - Google-scriptet henter testene fra assets/tests-data.json, så det skal IKKE kopieres
    igen ved nye eller rettede tests – kun hvis selve scriptet ændres.
  - Kundelink: test-<id>.html?k=kundenavn mærker besvarelsen (kolonnen "Kundelink").
  - Mødeversion: test-<id>.html?m=1 viser hele rapporten og alle svar, kan udskrives
    og gemmer intet.
  - tests.html er ikke linket fra menuen og har noindex.
