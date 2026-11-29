SondrupCxO - hjemmeside (layout B: lys og redaktionel)

Ren statisk HTML/CSS uden afhængigheder af GitHub, så siden kan flyttes
til ethvert webhotel (fx Simply.com) ved blot at kopiere filerne.

Filer:
  index.html        Dansk forside
  en/index.html     Engelsk version
  style.css         Farver og layout (fælles)
  favicon.svg       Ikon i browserfanen
  per-sondrup.jpg   Portræt
  privatliv.html    Privatlivspolitik (dansk) – en/privacy.html er den engelske
  fonts/            Skrifttyper (Inter og Manrope) hostet lokalt af hensyn til GDPR

Udestående:
  (Kontakt sker via mail til per@sondrupcxo.dk – ingen kalenderbooking)
  - PARKERET: rapportmails til eksterne modtagere når ikke frem – slå DKIM/SPF til (Google Admin + DanDomain)
  - DNS hos DanDomain og CNAME-fil, når siden skal på sondrupcxo.dk
  - Engelske versioner af testene

Tests: ret spørgsmål og tekster i build/tests_data.py og kør python3 build/build.py.
Det opdaterer både testsiderne og apps-script/Code.gs (som skal kopieres til Google igen).
