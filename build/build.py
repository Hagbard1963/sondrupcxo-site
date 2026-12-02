"""Genererer testsider, assets/tests-data.js og apps-script/Code.gs fra tests_data.py.
Kør: python3 build/build.py  (fra repoets rod)"""
import json, os, pathlib, sys
here = pathlib.Path(__file__).resolve().parent
root = here.parent
sys.path.insert(0, str(here))
from tests_data import TESTS, SHOW

data = json.dumps(TESTS, ensure_ascii=False, indent=1)
(root / 'assets').mkdir(exist_ok=True)
# JSON-udgaven læses af Google Apps Script, så scriptet ikke skal kopieres igen ved nye tests
(root / 'assets/tests-data.json').write_text(json.dumps(TESTS, ensure_ascii=False), encoding='utf8')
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

def alt(da_t, en_t):
    if not en_t:
        return ''
    return (f'<link rel="alternate" hreflang="da" href="{url(da_t)}">\n<link rel="alternate" hreflang="en" href="{url(en_t)}">\n'
            f'<link rel="alternate" hreflang="x-default" href="{url(da_t)}">\n')

def page(t):
    en = t.get('lang') == 'en'
    p = '../' if en else ''
    other = TESTS[DA_OF[t['id']]] if en else (TESTS[EN_OF[t['id']]] if t['id'] in EN_OF else None)
    da_t, en_t = (other, t) if en else (t, other)
    og = t.get('og') or {'ai': 'og-ai', 'suveraenitet': 'og-sov'}.get(t['id'], 'og-da')
    L = dict(lang='en' if en else 'da', locale='en_GB' if en else 'da_DK', free='Free test' if en else 'Gratis test',
             tagline='From strategy to results' if en else 'Fra strategi til resultater', menu='Main menu' if en else 'Hovedmenu',
             tests='Free tests' if en else 'Gratis tests', contact='Contact' if en else 'Kontakt', contactAnchor='contact' if en else 'kontakt',
             privacy='Privacy policy' if en else 'Privatlivspolitik', privacyUrl='privacy.html' if en else 'privatliv.html',
             cvr='CVR no.' if en else 'CVR-nr.', langLink=(f'<a class="lang" href="../test-{da_t["id"]}.html" hreflang="da" lang="da">DA</a>' if en else (f'<a class="lang" href="en/{en_t["slug"]}.html" hreflang="en" lang="en">EN</a>' if en_t else '')),
             noscript=('The test requires JavaScript. Instead, write to' if en else 'Testen kræver JavaScript. Skriv i stedet til'))
    return f"""<!doctype html>
<html lang="{L['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t['title']} | {L['free']} | SondrupCxO</title>
<meta name="description" content="{t.get('meta', t['intro'])}">
<link rel="canonical" href="{url(t)}">
{alt(da_t, en_t)}<meta property="og:title" content="{t['title']} | {L['free']} | SondrupCxO">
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

# ---------- Forsidens testsektion (de tests, der har "front": True) ----------
import html, re
ORD = {1: 'Én gratis test', 2: 'To gratis tests', 3: 'Tre gratis tests', 4: 'Fire gratis tests', 5: 'Fem gratis tests'}
front = sorted([k for k, v in SHOW.items() if v['front']], key=lambda k: SHOW[k]['front'])

def meta_line(t):
    return f"{len(t['questions'])} spørgsmål · under 3 min."

def card(k):
    t, v = TESTS[k], SHOW[k]
    return (f'<div class="test">\n<div><span class="meta">{meta_line(t)}</span><h3>{html.escape(t["title"])}</h3>'
            f'<p>{html.escape(v["teaser"])}</p></div>\n<a class="btn" href="test-{k}.html">{v["cta"]}</a>\n</div>')

idx = root / 'index.html'
h = idx.read_text(encoding='utf8')
block = (f'<!-- TESTS:START – genereres af build/build.py ud fra SHOW i tests_data.py -->\n<div class="intro">\n'
         f'<h2>{ORD.get(len(front), str(len(front)) + " gratis tests")}. Tre minutter hver.</h2>\n'
         '<p>Se resultatet med det samme, og få rapporten med anbefalinger på mail.</p>\n</div>\n'
         + '\n'.join(card(k) for k in front) + '\n<!-- TESTS:END -->')
h2, n = re.subn(r'<!-- TESTS:START.*?<!-- TESTS:END -->', lambda m: block, h, flags=re.S)
assert n == 1, 'Markørerne TESTS:START/END mangler i index.html'
idx.write_text(h2, encoding='utf8')
print('forside:', ', '.join(front))

# ---------- Skjult testside: tests.html (noindex, ikke linket fra menuen) ----------
groups = []
for k, v in SHOW.items():
    if v['group'] not in groups:
        groups.append(v['group'])
rows = []
for g in groups:
    rows.append(f'<p class="hub-grp">{html.escape(g)}</p>')
    for k, v in SHOW.items():
        if v['group'] != g:
            continue
        t = TESTS[k]
        chip = '<span class="hub-chip on">På forsiden</span>' if v['front'] else '<span class="hub-chip">Kun via link</span>'
        rows.append(f'<div class="test" data-id="{k}">\n<div><span>{chip}<span class="meta">{meta_line(t)}</span></span>'
                    f'<h3>{html.escape(t["title"])}</h3><p>{html.escape(v["teaser"])}</p><span class="hub-link"></span></div>\n'
                    '<div class="hub-acts"><button type="button" class="btn" data-copy="kunde">Kopiér link til kunde</button>'
                    '<a class="btn-line" data-open="moede" target="_blank" rel="noopener">Åbn mødeversion</a><span class="hub-ok" aria-live="polite"></span></div>\n</div>')
hub = f"""<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Alle tests | SondrupCxO</title>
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

<main>
<section class="tests">
<div class="wrap">
<!-- Genereret af build/build.py – ret i build/tests_data.py -->
<div class="intro">
<p class="kicker">Alle tests</p>
<h2>Testbibliotek</h2>
<p>Send en test til en kunde før et møde, eller tag den sammen med kunden i mødet. Mødeversionen viser hele rapporten og gemmer intet.</p>
</div>
<div class="hub-k">
<label for="kunde">Sendes til (valgfrit):</label>
<input id="kunde" placeholder="fx virksomhedens navn" autocomplete="off">
<span>Navnet sættes på linket, så besvarelsen er mærket med kunden i regnearket.</span>
</div>
{chr(10).join(rows)}
</div>
</section>
</main>

<footer>
<div class="wrap">
<span>SondrupCxO · CVR-nr. 43335231 · <a href="privatliv.html">Privatlivspolitik</a></span>
<span>© 2026 Per Sondrup</span>
</div>
</footer>

<script>
(function () {{
  var kunde = document.getElementById('kunde');
  function slug(s) {{ return s.toLowerCase().trim().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60); }}
  function link(id, meet) {{
    var k = slug(kunde.value), q = [];
    if (k && !meet) q.push('k=' + k);
    if (meet) q.push('m=1');
    return 'https://sondrupcxo.dk/test-' + id + '.html' + (q.length ? '?' + q.join('&') : '');
  }}
  function render() {{
    document.querySelectorAll('.test[data-id]').forEach(function (d) {{
      var id = d.getAttribute('data-id');
      d.querySelector('.hub-link').textContent = link(id, false);
      d.querySelector('[data-open]').href = link(id, true);
    }});
  }}
  document.querySelectorAll('[data-copy]').forEach(function (b) {{
    b.addEventListener('click', function () {{
      var d = b.closest('.test'), ok = d.querySelector('.hub-ok'), l = link(d.getAttribute('data-id'), false);
      try {{ navigator.clipboard.writeText(l).then(function () {{ ok.textContent = 'Kopieret'; }}, function () {{ ok.textContent = 'Markér linket og kopiér'; }}); }}
      catch (e) {{ ok.textContent = 'Markér linket og kopiér'; }}
    }});
  }});
  kunde.addEventListener('input', render);
  render();
}})();
</script>
</body>
</html>
"""
(root / 'tests.html').write_text(hub, encoding='utf8')
print('testside: tests.html')
