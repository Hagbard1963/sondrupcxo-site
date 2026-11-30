"""Genererer testsider, assets/tests-data.js og apps-script/Code.gs fra tests_data.py.
Kør: python3 build/build.py  (fra repoets rod)"""
import json, os, pathlib, sys
here = pathlib.Path(__file__).resolve().parent
root = here.parent
sys.path.insert(0, str(here))
from tests_data import TESTS

data = json.dumps(TESTS, ensure_ascii=False, indent=1)
(root / 'assets').mkdir(exist_ok=True)
(root / 'assets/tests-data.js').write_text('/* Genereret fra build/tests_data.py – ret dér */\nwindow.SONDRUP_TESTS = ' + data + ';\n', encoding='utf8')

cfg = root / 'assets/config.js'
if not cfg.exists():
    cfg.write_text("/* Indsæt adressen på din Google Apps Script-webapp mellem anførselstegnene.\n   Tom adresse = anbefalingerne vises direkte på siden, og der indsamles ingen data. */\nwindow.SONDRUP_LEADS_URL = '';\n", encoding='utf8')

(root / 'apps-script').mkdir(exist_ok=True)
(root / 'apps-script/Code.gs').write_text((here / 'Code.template.gs').read_text(encoding='utf8').replace('__TESTS__', data), encoding='utf8')

PAGE = '''<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Gratis test | SondrupCxO</title>
<meta name="description" content="{intro}">
<link rel="canonical" href="https://sondrupcxo.dk/test-{id}.html">
<meta property="og:title" content="{title} | Gratis test | SondrupCxO">
<meta property="og:description" content="{intro}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SondrupCxO">
<meta property="og:url" content="https://sondrupcxo.dk/test-{id}.html">
<meta property="og:locale" content="da_DK">
<meta property="og:image" content="https://sondrupcxo.dk/assets/{ogimg}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
</head>
<body>

<header>
<div class="wrap bar">
<a class="logo" href="./">Sondrup<span>CxO</span><small class="tagline">Fra strategi til resultater</small></a>
<nav aria-label="Hovedmenu">
<a href="./#tests">Gratis tests</a>
<a href="./#kontakt">Kontakt</a>
</nav>
</div>
</header>

<main class="quiz" data-test="{id}" aria-live="polite">
<noscript><p>Testen kræver JavaScript. Skriv i stedet til <a href="mailto:per@sondrupcxo.dk">per@sondrupcxo.dk</a>.</p></noscript>
</main>

<footer>
<div class="wrap">
<span>SondrupCxO · CVR-nr. 43335231 · <a href="privatliv.html">Privatlivspolitik</a></span>
<span>© 2026 Per Sondrup</span>
</div>
</footer>

<script src="assets/config.js"></script>
<script src="assets/tests-data.js"></script>
<script src="assets/quiz.js"></script>
</body>
</html>
'''
for t in TESTS.values():
    (root / f"test-{t['id']}.html").write_text(PAGE.format(**t, ogimg='og-ai' if t['id'] == 'ai' else 'og-sov'), encoding='utf8')
print('ok:', ', '.join(f"test-{t['id']}.html" for t in TESTS.values()))
