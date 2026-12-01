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

PAIRS = {'ai': 'ai-en', 'suveraenitet': 'sovereignty-en'}
EN_OF = PAIRS; DA_OF = {v: k for k, v in PAIRS.items()}

def url(t):
    return f"https://sondrupcxo.dk/en/{t['slug']}.html" if t.get('lang') == 'en' else f"https://sondrupcxo.dk/test-{t['id']}.html"

def page(t):
    en = t.get('lang') == 'en'
    p = '../' if en else ''
    other = TESTS[DA_OF[t['id']]] if en else TESTS[EN_OF[t['id']]]
    da_t, en_t = (other, t) if en else (t, other)
    og = t.get('og') or ('og-ai' if t['id'] == 'ai' else 'og-sov')
    L = dict(lang='en' if en else 'da', locale='en_GB' if en else 'da_DK', free='Free test' if en else 'Gratis test',
             tagline='From strategy to results' if en else 'Fra strategi til resultater', menu='Main menu' if en else 'Hovedmenu',
             tests='Free tests' if en else 'Gratis tests', contact='Contact' if en else 'Kontakt', contactAnchor='contact' if en else 'kontakt',
             privacy='Privacy policy' if en else 'Privatlivspolitik', privacyUrl='privacy.html' if en else 'privatliv.html',
             cvr='CVR no.' if en else 'CVR-nr.', langLink=(f'<a class="lang" href="../test-{da_t["id"]}.html" hreflang="da" lang="da">DA</a>' if en else f'<a class="lang" href="en/{en_t["slug"]}.html" hreflang="en" lang="en">EN</a>'),
             noscript=('The test requires JavaScript. Instead, write to' if en else 'Testen kræver JavaScript. Skriv i stedet til'))
    return f"""<!doctype html>
<html lang="{L['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t['title']} | {L['free']} | SondrupCxO</title>
<meta name="description" content="{t.get('meta', t['intro'])}">
<link rel="canonical" href="{url(t)}">
<link rel="alternate" hreflang="da" href="{url(da_t)}">
<link rel="alternate" hreflang="en" href="{url(en_t)}">
<link rel="alternate" hreflang="x-default" href="{url(da_t)}">
<meta property="og:title" content="{t['title']} | {L['free']} | SondrupCxO">
<meta property="og:description" content="{t.get('meta', t['intro'])}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SondrupCxO">
<meta property="og:url" content="{url(t)}">
<meta property="og:locale" content="{L['locale']}">
<meta property="og:image" content="https://sondrupcxo.dk/assets/{og}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{p}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{p}style.css">
</head>
<body>

<header>
<div class="wrap bar">
<a class="logo" href="./">Sondrup<span>CxO</span><small class="tagline">{L['tagline']}</small></a>
<nav aria-label="{L['menu']}">
<a href="./#tests">{L['tests']}</a>
<a href="./#{L['contactAnchor']}">{L['contact']}</a>
{L['langLink']}
</nav>
</div>
</header>

<main class="quiz" data-test="{t['id']}" aria-live="polite">
<noscript><p>{L['noscript']} <a href="mailto:per@sondrupcxo.dk">per@sondrupcxo.dk</a>.</p></noscript>
</main>

<footer>
<div class="wrap">
<span>SondrupCxO · {L['cvr']} 43335231 · <a href="{L['privacyUrl']}">{L['privacy']}</a></span>
<span>© 2026 Per Sondrup</span>
</div>
</footer>

<script src="{p}assets/config.js"></script>
<script src="{p}assets/tests-data.js"></script>
<script src="{p}assets/quiz.js"></script>
</body>
</html>
"""

out = []
for t in TESTS.values():
    path = root / ('en/' + t['slug'] + '.html' if t.get('lang') == 'en' else f"test-{t['id']}.html")
    path.write_text(page(t), encoding='utf8'); out.append(str(path.relative_to(root)))
print('ok:', ', '.join(out))
