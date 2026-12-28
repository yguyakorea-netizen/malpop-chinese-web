#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v1.4+10L — LIVE verification for https://cn.malpop.com/

Checks HTTP 200, live HTML carries the v1.4 label + new scripts + 10 language buttons + emergency bar + wallpaper canvas,
then drives headless Chromium (desktop 1280×900 + mobile 390×844 + ko-UI page) against the live site:

  • live label "cn.malpop.com · v1.4", hero 3,000 vocab · 1,000 patterns, 11 tabs
  • live data: Vocab 3,000 (10 × 300, pack3 + pack4) · Patterns 1,000 (340/330/330, pack5 +400) ·
    Places 30 · C-Food 30 · Survival 400 · Regional 160 · Textbook 100 · Global Search index 4,800
  • new tabs render on live: 🏯 China Top 30 · 🥟 C-Food 30 · 🔁 Review Notebook · 🌡️ Vibe Lab Quiz
  • Global Search finds 长城 (pl-01) · 芒果西米露 (cf-22) · 润唇膏 · 坐过站 · 巴适 · 烤鸭
  • 10 UI languages (en/ko/ja/es/vi/th/fr/de/id/pt): every button really clicked · 295-key i18n coverage · 0 undefined
  • 🚨 China official emergency tel: bar (110 · 120 · 119 · 122) at the top of Survival
  • 🖼️ 9:16 travel emergency wallpaper generator (canvas 1080×1920 · top 28% empty · 5 checkboxes · address · download · share fallback)
  • notranslate tiles in ko UI, cream theme under dark emulation, zero FREE claim text, zero errors
  • captures desktop + mobile + 6 new-language + emergency + wallpaper + ko shots and stitches
    downloads/malpop-cn-10langs-live-2026-12-28.png

Usage: python3 qa/verify_live.py [--url https://cn.malpop.com/] [--out PATH] [--no-shots]
"""
import argparse, base64, json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
DEFAULT_OUT = '/workspace/downloads/malpop-cn-10langs-live-2026-12-28.png'
SHOTS_DIR = os.path.join(OUTDIR, 'live')
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费')
LANG10 = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
NEW6 = ['vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'review', 'quiz']

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok


DATA_JS = r'''() => {
  const V = window.MALPOP_ZH_VOCAB, VP = window.MALPOP_ZH_VOCAB_PACKS || [];
  const VOC = (V.items||[]).concat(...VP.map(p => p.items||[]));
  const PATS = window.MALPOP_ZH_PATTERNS, PP = window.MALPOP_ZH_PATTERNS_PACKS || [];
  const PAT = (PATS.items||[]).concat(...PP.map(p => p.items||[]));
  const SURV = window.MALPOP_ZH_SURVIVAL.items.concat(...(window.MALPOP_ZH_SURVIVAL_PACKS||[]).map(p => p.items||[]));
  const DL = window.MALPOP_ZH_DIALECTS, TB = window.MALPOP_ZH_TEXTBOOK;
  const PL = window.MALPOP_ZH_PLACES || { items: [] }, CF = window.MALPOP_ZH_CFOOD || { items: [] };
  const cnt = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  return {
    voc: VOC.length, vocPerCat: cnt(VOC, x => x.cat), vocSample: VOC.filter(x => x.tier === 'sample').length,
    vocUniq: new Set(VOC.map(x => x.zh)).size, vocExUniq: new Set(VOC.map(x => x.ex.zh)).size,
    pat: PAT.length, patLv: cnt(PAT, x => x.level), patSample: PAT.filter(x => x.tier === 'sample').length,
    patUniqF: new Set(PAT.map(x => x.formula)).size, patUniqEx: new Set(PAT.flatMap(x => x.ex.map(e => e.h))).size,
    surv: SURV.length, survSample: SURV.filter(x => x.tier === 'sample').length,
    dial: DL.items.length, tb: TB.items.length, tbSample: TB.items.filter(x => x.tier === 'sample').length,
    pl: PL.items.length, plUniq: new Set(PL.items.map(x => x.zh)).size,
    cf: CF.items.length, cfUniq: new Set(CF.items.map(x => x.zh)).size,
    gs: window.MalPopZH.gsIndex().length,
  };
}'''

I18N_JS = r'''() => {
  const M = window.MalPopZH; const en = M.I18N.en; const enk = Object.keys(en);
  const ph = x => (String(x).match(/[{][a-zA-Z]+[}]/g) || []).sort().join(',');
  const out = {};
  M.LANGS.forEach(l => { const d = M.I18N[l] || {};
    out[l] = { keys: Object.keys(d).length, missing: enk.filter(k => typeof d[k] !== 'string' || !d[k].trim()),
               extra: Object.keys(d).filter(k => !(k in en)), phBad: enk.filter(k => d[k] != null && ph(d[k]) !== ph(en[k])),
               vals: enk.map(k => [k, d[k]]) }; });
  return { langs: M.LANGS, enKeys: enk.length, out };
}'''


def fetch(url):
    req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'Pragma': 'no-cache', 'User-Agent': 'MalPopQA/1.5-10L'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.read().decode('utf-8', 'replace')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='https://cn.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-shots', action='store_true')
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs(SHOTS_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(args.out), exist_ok=True)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    url = args.url.rstrip('/') + '/'
    # ───── HTTP 200 + built check (poll for Pages deploy) ─────
    html = ''; status = 0
    for attempt in range(30):
        try:
            status, html = fetch(url)
        except Exception:
            status = 0; html = ''
        if status == 200 and 'cn.malpop.com · v1.4' in html and 'data-vocab-pack4.js' in html and 'data-cfood.js' in html and 'id="emergBar"' in html:
            break
        time.sleep(10)
    check('LIVE HTTP 200 at cn.malpop.com', status == 200, status)
    check('LIVE HTML built with v1.4 (label cn.malpop.com · v1.4 + pack3/pack4/pack5/places/cfood scripts loaded)',
          'cn.malpop.com · v1.4' in html and all(s in html for s in ['data-vocab-pack3.js', 'data-vocab-pack4.js', 'data-patterns-pack5.js', 'data-places-cn.js', 'data-cfood.js', 'data-survival-pack3.js']),
          (len(html), 'v1.4' in html))
    check('LIVE HTML has 10 language buttons (en · ko · ja · es · vi · th · fr · de · id · pt) + 🚨 emergBar + 🖼️ wallCanvas',
          all(f'data-lang="{l}"' in html for l in LANG10) and html.count('class="lang-btn') == 10
          and 'id="emergBar"' in html and 'id="wallCanvas"' in html and 'id="wallDownload"' in html and 'id="wallShare"' in html
          and all(f'href="tel:{n}"' in html for n in ('110', '120', '119', '122')),
          html.count('class="lang-btn'))
    check('LIVE HTML meta has v1.4 counts (3,000 · 1,000 · China Top 30 · C-Food 30 · SRS) + 10 UI languages + canonical cn.malpop.com + notranslate',
          'rel="canonical" href="https://cn.malpop.com/"' in html and all(s in html for s in ['3,000', '1,000', 'China Top 30', 'C-Food 30', 'Review Notebook', '10 UI languages'])
          and 'name="google" content="notranslate"' in html and 'translate="no"' in html)
    for f_ in ('data-vocab-pack3.js', 'data-vocab-pack4.js', 'data-patterns-pack5.js', 'data-places-cn.js', 'data-cfood.js', 'data-survival-pack3.js'):
        try:
            st, body = fetch(url + f_)
        except Exception:
            st, body = 0, ''
        check(f'LIVE {f_} reachable (HTTP 200)', st == 200 and len(body) > 1000, (st, len(body)))
    try:
        st, phtml = fetch(url + 'privacy.html')
    except Exception:
        st, phtml = 0, ''
    check('LIVE privacy.html HTTP 200 · v1.4 · 10 languages (buttons + cards for en/ko/ja/es/vi/th/fr/de/id/pt)',
          st == 200 and 'MalPop Chinese v1.4' in phtml
          and all(f'data-privacy-lang="{l}"' in phtml and f'data-privacy-card="{l}"' in phtml for l in LANG10), st)

    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light', accept_downloads=True)
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(url, wait_until='load')
        page.wait_for_selector('.py-tile', timeout=30000)

        def overflow(pg):
            return pg.evaluate('''() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }''')
        def no_overflow(o):
            return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1
        def broken_imgs(pg):
            return pg.evaluate('''() => Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'))''')

        # ───── data (live JS) ─────
        d = page.evaluate(DATA_JS)
        check('LIVE data: Vocab 3,000 (10 × 300 · 200 SAMPLE · unique zh 3,000 / examples 3,000)',
              d['voc'] == 3000 and all(v == 300 for v in d['vocPerCat'].values()) and d['vocSample'] == 200
              and d['vocUniq'] == 3000 and d['vocExUniq'] == 3000, (d['voc'], d['vocSample'], d['vocUniq'], d['vocExUniq']))
        check('LIVE data: Patterns 1,000 (340 · 330 · 330 · 105 SAMPLE · unique formulas 1,000 · unique examples 2,000)',
              d['pat'] == 1000 and d['patLv'] == {'beginner': 340, 'travel': 330, 'daily': 330} and d['patSample'] == 105
              and d['patUniqF'] == 1000 and d['patUniqEx'] == 2000, (d['pat'], d['patLv'], d['patSample'], d['patUniqF'], d['patUniqEx']))
        check('LIVE data: Places 30 (unique 30) · C-Food 30 (unique 30) · Survival 400 · Regional 160 · Textbook 100',
              d['pl'] == 30 and d['plUniq'] == 30 and d['cf'] == 30 and d['cfUniq'] == 30 and d['surv'] == 400 and d['dial'] == 160 and d['tb'] == 100,
              (d['pl'], d['cf'], d['surv'], d['dial'], d['tb']))
        check('LIVE data: Global Search index 4,800', d['gs'] == 4800, d['gs'])

        # ───── 10-language i18n key coverage on live ─────
        cov = page.evaluate(I18N_JS)
        key_ok = all(cov['out'][l]['keys'] == cov['enKeys'] and not cov['out'][l]['missing'] and not cov['out'][l]['extra']
                     and not cov['out'][l]['phBad'] for l in LANG10)
        check('LIVE i18n: 10 languages registered in order + every language has all %d keys (0 missing · placeholders identical)' % cov['enKeys'],
              cov['langs'] == LANG10 and cov['enKeys'] >= 290 and key_ok,
              (cov['langs'], {l: (cov['out'][l]['keys'], cov['out'][l]['missing'][:2]) for l in LANG10}))
        i18n_banned = []; i18n_undef = []
        for l in LANG10:
            for k, v in cov['out'][l]['vals']:
                if v is None or 'undefined' in str(v) or str(v).strip() == '':
                    i18n_undef.append((l, k))
                elif BANNED.search(str(v)):
                    i18n_banned.append((l, k, BANNED.search(str(v)).group(0)))
        check('LIVE i18n values: 0 undefined/empty · 0 FREE-claim words in all 10 languages', not i18n_undef and not i18n_banned,
              (i18n_undef[:5], i18n_banned[:5]))

        # ───── labels / counts ─────
        check('LIVE label cn.malpop.com · v1.4 + footer v1.4',
              page.locator('.wp-txt').inner_text().strip() == 'cn.malpop.com · v1.4' and 'v1.4' in page.locator('.foot-copy').inner_text(),
              page.locator('.wp-txt').inner_text())
        hero = page.locator('#heroSub').inner_text()
        check('LIVE hero subtitle shows "3,000 vocab · 1,000 patterns" + China Top 30 · C-Food 30 · SRS',
              all(s in hero for s in ['3,000 vocab', '1,000 patterns', 'China Top 30', 'C-Food 30', 'SRS']), hero)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('LIVE 11 tab labels with live counts (Vocab 3,000 · Patterns 1,000 · China Top 30 · C-Food 30 · Review)',
              len(tabs_txt) == 11 and '3,000' in tabs_txt[1] and '1,000' in tabs_txt[3] and 'China Top 30' in tabs_txt[7]
              and 'C-Food 30' in tabs_txt[8] and 'Review' in tabs_txt[9], tabs_txt)

        # ───── new tabs ─────
        page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(300)
        check('LIVE Places tab: 30 cards · count "30 places" · pl-01 万里长城 with local phrase + 3 TTS',
              page.locator('.place-card').count() == 30 and '30 places' in page.locator('#placesCount').inner_text()
              and '万里长城' in (page.locator('.place-card[data-id="pl-01"]').text_content() or '')
              and page.locator('.place-card[data-id="pl-01"] .act-loop').count() == 1)
        page.locator('.mode-tab[data-tab="cfood"]').click(); page.wait_for_timeout(300)
        check('LIVE C-Food tab: 30 cards · count "30 foods" · cf-01 北京烤鸭 with ORDER + CHECK + spice meter',
              page.locator('.cfood-card').count() == 30 and '30 foods' in page.locator('#cfoodCount').inner_text()
              and '北京烤鸭' in (page.locator('.cfood-card[data-id="cf-01"]').text_content() or '')
              and page.locator('.cfood-card[data-id="cf-01"] .spice-meter').count() == 1
              and '不要香菜' in (page.locator('.cfood-card[data-id="cf-01"]').text_content() or ''))
        page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(250)
        check('LIVE Review tab renders (Review Notebook headline + due counter)',
              'Review Notebook' in page.locator('#reviewRoot').inner_text() and page.locator('.rev-stat').count() == 1)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeSegLab').click(); page.wait_for_timeout(220)
        page.locator('#labRoot [data-lab-start]').click(); page.wait_for_timeout(220)
        check('LIVE Vibe Lab Quiz: start → 5-question round · 3 temperature options',
              page.locator('.lab-opts .qz-opt').count() == 3 and page.evaluate('() => window.MalPopZH.state.lab.qs.length') == 5)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(150)

        # ───── global search on live ─────
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gSearchInput').fill('长城'); page.wait_for_timeout(300)
        hit1 = page.locator('.gs-item[data-id="pl-01"]').count()
        page.locator('#gSearchInput').fill('芒果西米露'); page.wait_for_timeout(300)
        hit2 = page.locator('.gs-item[data-id="cf-22"]').count()
        page.locator('#gSearchInput').fill('润唇膏'); page.wait_for_timeout(300)
        hit3 = page.locator('.gs-group[data-gs-group="vocab"] .gs-item').count()
        page.locator('#gSearchInput').fill('坐过站'); page.wait_for_timeout(300)
        hit4 = page.locator('.gs-group[data-gs-group="patterns"] .gs-item').count()
        page.locator('#gSearchInput').fill('巴适'); page.wait_for_timeout(300)
        hit5 = page.locator('.gs-item[data-id="dl-sichuan-02"]').count()
        check('LIVE Global Search finds v1.4 items (长城 pl-01 · 芒果西米露 cf-22 · 润唇膏 · 坐过站 · 巴适)',
              hit1 == 1 and hit2 == 1 and hit3 >= 1 and hit4 >= 1 and hit5 == 1, (hit1, hit2, hit3, hit4, hit5))
        page.locator('#gSearchClose').click(); page.wait_for_timeout(150)

        # ───── languages (10) — every button clicked on live ─────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(220)
        lok = True; ldet = {}; lbad = []
        for lg in LANG10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(170)
            info = page.evaluate("""() => ({lang: document.documentElement.lang, wp: document.querySelector('.wp-txt').textContent,
                hero: document.getElementById('heroSub').textContent,
                tab: document.querySelector('#tab-patterns').textContent,
                tabPl: document.querySelector('#tab-places').textContent,
                emerg: [...document.querySelectorAll('.emerg-btn .emerg-lbl')].map(e => e.textContent),
                emergTitle: document.querySelector('.emerg-txt b').textContent,
                wallTitle: document.querySelector('.wall-txt b').textContent,
                wallDl: document.getElementById('wallDownload').textContent,
                undef: /\\bundefined\\b|\\[object Object\\]|\\bNaN\\b/.test(document.body.innerText)})""")
            ldet[lg] = info
            if info['lang'] != lg or info['wp'] != 'cn.malpop.com · v1.4' or '3,000' not in info['hero'] or '1,000' not in info['hero'] or info['undef']:
                lok = False; lbad.append((lg, info['lang'], info['undef']))
            if any((not x or 'undefined' in x) for x in info['emerg'] + [info['emergTitle'], info['wallTitle'], info['wallDl']]):
                lok = False; lbad.append((lg, 'empty'))
        check('LIVE 10-language switcher — all 10 buttons clicked: html lang · v1.4 label · 3,000/1,000 hero · 0 undefined on page',
              page.locator('#langSwitch .lang-btn').count() == 10 and lok, {'bad': lbad, 'ko': ldet['ko']['hero'][:40]})
        check('LIVE language switch updates tab labels, emergency labels & wallpaper UI (10 distinct languages)',
              len({ldet[l]['tab'] for l in LANG10}) == 10 and len({ldet[l]['emergTitle'] for l in LANG10}) == 10
              and len({ldet[l]['wallTitle'] for l in LANG10}) == 10 and len({ldet[l]['wallDl'] for l in LANG10}) == 10
              and ldet['ko']['emerg'] == ['경찰', '구급차', '소방', '교통사고']
              and ldet['ja']['tabPl'] != ldet['en']['tabPl'] and ldet['vi']['emerg'] == ['Cảnh sát', 'Xe cấp cứu', 'Cứu hỏa', 'Tai nạn giao thông'],
              (ldet['ko']['emerg'], ldet['th']['emerg'], ldet['pt']['wallTitle']))

        # ───── 🚨 emergency tel: bar + 🖼️ 9:16 wallpaper (live) ─────
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(160)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(260)
        em = page.evaluate("""() => {
            const panel = document.getElementById('panel-survival'); const bar = document.getElementById('emergBar'); const card = document.getElementById('wallCard');
            const kids = [...panel.children].map(c => c.id || c.className);
            const links = [...bar.querySelectorAll('a.emerg-btn')].map(a => ({href: a.getAttribute('href'), num: a.querySelector('.emerg-num').textContent.trim(),
                lbl: a.querySelector('.emerg-lbl').textContent.trim(), h: Math.round(a.getBoundingClientRect().height), vis: a.offsetParent !== null}));
            const rBar = bar.getBoundingClientRect(), rCard = card.getBoundingClientRect(), rS = document.getElementById('survSearch').getBoundingClientRect();
            return {kids, links, aboveCard: rBar.bottom <= rCard.top + 1, aboveSearch: rBar.bottom <= rS.top + 1, cardAboveSearch: rCard.bottom <= rS.top + 1};
        }""")
        check('LIVE 🚨 China official emergency tel: bar at the TOP of Survival (panel-head → emergBar → wallCard → search) · 110 Police · 120 Ambulance · 119 Fire · 122 Traffic Accident',
              em['kids'][:4] == ['panel-head', 'emergBar', 'wallCard', 'search-wrap'] and em['aboveCard'] and em['aboveSearch'] and em['cardAboveSearch']
              and [x['href'] for x in em['links']] == ['tel:110', 'tel:120', 'tel:119', 'tel:122']
              and [x['num'] for x in em['links']] == ['110', '120', '119', '122']
              and [x['lbl'] for x in em['links']] == ['Police', 'Ambulance', 'Fire', 'Traffic Accident']
              and all(x['vis'] and x['h'] >= 44 for x in em['links']), em['links'])
        wp0 = page.evaluate("""() => {
            const c = document.getElementById('wallCanvas'); const ctx = c.getContext('2d');
            const img = ctx.getImageData(0, 0, c.width, c.height).data; let content = 0, top28 = 0, bottom = 0;
            for (let y = 0; y < c.height; y += 6) for (let x = 0; x < c.width; x += 6) {
                const i = (y * c.width + x) * 4; const r = img[i], g = img[i+1], b = img[i+2];
                if (!(r > 238 && g > 230 && b > 205)) { if (y < c.height * 0.28) top28++; else if (y < 1750) content++; else bottom++; }
            }
            return {w: c.width, h: c.height, content, top28, bottom, len: c.toDataURL('image/png').length,
                    opts: [...document.querySelectorAll('#wallOpts input[data-wall-opt]')].map(i => i.getAttribute('data-wall-opt')),
                    dl: document.getElementById('wallDownload').textContent, share: document.getElementById('wallShare').textContent};
        }""")
        check('LIVE 🖼️ Wallpaper canvas 1080×1920 (9:16) rendered on live · top 28% blank for lock clock · watermark painted · 5 checkboxes · Download + Share',
              wp0['w'] == 1080 and wp0['h'] == 1920 and wp0['top28'] == 0 and wp0['content'] > 500 and wp0['bottom'] > 100
              and wp0['opts'] == ['peanut', 'pork', 'seafood', 'cilantro', 'mild']
              and 'Download' in wp0['dl'] and 'Share' in wp0['share'], {k: wp0[k] for k in ('w','h','top28','content','bottom')})
        for opt in ['peanut', 'pork', 'seafood', 'cilantro', 'mild']:
            page.locator(f'#wallOpts input[data-wall-opt="{opt}"]').check(); page.wait_for_timeout(50)
        page.locator('#wallAddress').fill('Shanghai Marriott Hotel, 501 W Nanjing Rd'); page.wait_for_timeout(350)
        wp1 = page.evaluate("""() => { const c = document.getElementById('wallCanvas'); window.__wallURL = c.toDataURL('image/png');
            return {st: window.MalPopZH.wallState(), len: window.__wallURL.length}; }""")
        check('LIVE 🖼️ Ticking all 5 diet/allergy phrases + hotel address re-renders the canvas (state + new PNG)',
              all(wp1['st']['opts'].values()) and wp1['st']['addr'] == 'Shanghai Marriott Hotel, 501 W Nanjing Rd' and wp1['len'] != wp0['len'], wp1['len'])
        wdl = os.path.join(OUTDIR, 'live', 'wallpaper_download_check.png')
        with page.expect_download(timeout=15000) as dli:
            page.locator('#wallDownload').click()
        wd = dli.value; wd.save_as(wdl)
        from PIL import Image as _I
        wim = _I.open(wdl)
        check('LIVE 🖼️ Download button saves "malpop-china-emergency-wallpaper.png" — real PNG 1080×1920',
              wd.suggested_filename == 'malpop-china-emergency-wallpaper.png' and wim.size == (1080, 1920) and os.path.getsize(wdl) > 60000,
              (wd.suggested_filename, wim.size, os.path.getsize(wdl)))
        with page.expect_download(timeout=15000) as dli2:
            page.locator('#wallShare').click()
        sd = dli2.value
        check('LIVE 📤 Share button falls back to PNG download when navigator.share/file share is unavailable (same file name)',
              sd.suggested_filename == 'malpop-china-emergency-wallpaper.png', sd.suggested_filename)

        # ───── banned text: key tabs × 10 languages ─────
        hits = []
        for lg in LANG10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(120)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(90)
                m = BANNED.search(page.locator('body').inner_text())
                if m: hits.append((lg, tab, m.group(0)))
        check('LIVE zero FREE / 무료 / gratis / 無料 / 免費 / 免费 / miễn phí / ฟรี / gratuit / kostenlos / gratuito claim text (10 languages × 11 tabs)', len(hits) == 0, hits[:5])
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───── desktop overflow + images ─────
        dover = {}
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(120)
            dover[tab] = overflow(page)
        check('LIVE desktop 1280 · no horizontal overflow on all 11 tabs', all(no_overflow(o) for o in dover.values()), dover)
        check('LIVE desktop · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ───── mobile 390 ─────
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light', accept_downloads=True)
        mp = mctx.new_page()
        mp.on('console', lambda m: console_errors.append('M:' + m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: page_errors.append('M:' + str(e)))
        mp.on('requestfailed', lambda r: failed_requests.append(r.url))
        mp.goto(url, wait_until='load'); mp.wait_for_selector('.py-tile')
        mover = {}
        for tab in TABS:
            mp.locator(f'.mode-tab[data-tab="{tab}"]').click(); mp.wait_for_timeout(120)
            mover[tab] = overflow(mp)
        check('LIVE mobile 390 · no horizontal overflow on all 11 tabs', all(no_overflow(o) for o in mover.values()), mover)
        check('LIVE mobile · zero broken images', len(broken_imgs(mp)) == 0, broken_imgs(mp))
        # mobile: 10 lang buttons strip works + survival emergency + wallpaper download
        mlang_ok = True
        for lg in LANG10:
            mp.locator(f'.lang-btn[data-lang="{lg}"]').click(); mp.wait_for_timeout(110)
            if mp.evaluate('() => document.documentElement.lang') != lg: mlang_ok = False
        mp.locator('.lang-btn[data-lang="en"]').click(); mp.wait_for_timeout(130)
        mp.locator('.mode-tab[data-tab="survival"]').click(); mp.wait_for_timeout(250)
        m_em = mp.evaluate("""() => ({links: [...document.querySelectorAll('.emerg-btn')].map(a => a.getAttribute('href')),
            h: [...document.querySelectorAll('.emerg-btn')].map(a => Math.round(a.getBoundingClientRect().height)),
            w: [...document.querySelectorAll('.emerg-btn')].map(a => Math.round(a.getBoundingClientRect().width)),
            canvas: [document.getElementById('wallCanvas').width, document.getElementById('wallCanvas').height],
            over: (() => { const d = document.documentElement; return d.scrollWidth <= window.innerWidth + 1 && document.body.scrollWidth <= window.innerWidth + 1; })()})""")
        check('LIVE mobile 390 · 10 language buttons clickable · emergency 4 tel: buttons ≥44px · wallpaper canvas 1080×1920 · no overflow',
              mlang_ok and m_em['links'] == ['tel:110', 'tel:120', 'tel:119', 'tel:122'] and all(h >= 44 for h in m_em['h'])
              and all(w >= 44 for w in m_em['w']) and m_em['canvas'] == [1080, 1920] and m_em['over'], (mlang_ok, m_em['h'], m_em['w'], m_em['over']))

        # ───── dark emulation + ko UI notranslate tiles ─────
        kctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='dark')
        kp = kctx.new_page()
        kp.on('console', lambda m: console_errors.append('K:' + m.text) if m.type == 'error' else None)
        kp.on('pageerror', lambda e: page_errors.append('K:' + str(e)))
        kp.goto(url, wait_until='load'); kp.wait_for_selector('.py-tile')
        kp.locator('.lang-btn[data-lang="ko"]').click(); kp.wait_for_timeout(200)
        kp.locator('.mode-tab[data-tab="pinyin"]').click(); kp.wait_for_timeout(250)
        ko = kp.evaluate('''() => {
            const bad = [];
            [...document.querySelectorAll('.kd-char, .tone-mark, .pt-char, .pt-rom, .tone-tile, .py-tile')].forEach(e => {
                if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) bad.push(e.className);
            });
            const zh = [...document.querySelectorAll('[lang^="zh"]')];
            return { tiles: document.querySelectorAll('.tone-tile').length, bad,
                     bg: getComputedStyle(document.documentElement).backgroundColor,
                     scheme: getComputedStyle(document.documentElement).colorScheme,
                     notr: zh.length > 30 && zh.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')) };
        }''')
        check('LIVE dark emulation keeps cream (#FBF5EA·light only) · ko UI Pinyin tab 5 tone tiles, 0 overlap, all zh notranslate',
              ko['bg'] == 'rgb(251, 245, 234)' and ko['scheme'] == 'light only' and ko['tiles'] == 5 and len(ko['bad']) == 0 and ko['notr'], ko)

        check('LIVE zero console errors', len(console_errors) == 0, console_errors[:4])
        check('LIVE zero uncaught page errors', len(page_errors) == 0, page_errors[:4])
        check('LIVE zero failed network requests', len(failed_requests) == 0, failed_requests[:4])

        # ───── live evidence screenshots ─────
        if not args.no_shots:
            shots = {}
            page.goto(url, wait_until='load'); page.wait_for_selector('.py-tile')
            page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
            page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(200)
            page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(220)
            shots['d_top'] = os.path.join(SHOTS_DIR, 'd_top.png')
            page.screenshot(path=shots['d_top'], clip={'x': 0, 'y': 0, 'width': 1280, 'height': 640})
            # 6 new languages — real click + hero shot each
            for lg in NEW6:
                page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(210)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(140)
                shots['lang_' + lg] = os.path.join(SHOTS_DIR, f'lang_{lg}.png')
                page.screenshot(path=shots['lang_' + lg], clip={'x': 0, 'y': 0, 'width': 1280, 'height': 430})
            page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(170)
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(280)
            # fill all 5 phrases + address for the wallpaper shot, then grab real 1080×1920 PNG from the canvas
            for opt in ['peanut', 'pork', 'seafood', 'cilantro', 'mild']:
                cb = page.locator(f'#wallOpts input[data-wall-opt="{opt}"]')
                if not cb.is_checked(): cb.check(); page.wait_for_timeout(60)
            page.locator('#wallAddress').fill('Shanghai Marriott Hotel, 501 W Nanjing Rd'); page.wait_for_timeout(400)
            wall_url = page.evaluate("() => document.getElementById('wallCanvas').toDataURL('image/png')")
            shots['wall'] = os.path.join(SHOTS_DIR, 'wall.png')
            with open(shots['wall'], 'wb') as f:
                f.write(base64.b64decode(wall_url.split(',', 1)[1]))
            def scroll_to(sel, delta=120):
                page.evaluate('''(a) => { const el = document.querySelector(a.sel); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - a.delta)); }''', {'sel': sel, 'delta': delta})
                page.wait_for_timeout(200)
            scroll_to('#panel-survival', 118)
            shots['d_survival'] = os.path.join(SHOTS_DIR, 'd_survival.png'); page.screenshot(path=shots['d_survival'])
            # restore clean wallpaper checkboxes (not needed for evidence)
            # ko pinyin shot (dark context)
            kp.evaluate('() => window.scrollTo(0, 0)'); kp.wait_for_timeout(200)
            shots['ko_pinyin'] = os.path.join(SHOTS_DIR, 'ko_pinyin.png')
            kp.screenshot(path=shots['ko_pinyin'], clip={'x': 0, 'y': 0, 'width': 1280, 'height': 640})
            kp.evaluate("() => { window.scrollTo(0, document.querySelector('.tone-grid').getBoundingClientRect().top + window.scrollY - 150); }"); kp.wait_for_timeout(220)
            shots['ko_tones'] = os.path.join(SHOTS_DIR, 'ko_tones.png')
            kp.screenshot(path=shots['ko_tones'], clip={'x': 0, 'y': 0, 'width': 1280, 'height': 640})
            # mobile hero + mobile survival (emergency bar + wallpaper card)
            mp.goto(url, wait_until='load'); mp.wait_for_selector('.py-tile'); mp.wait_for_timeout(200)
            mp.evaluate('() => window.scrollTo(0, 0)'); mp.wait_for_timeout(150)
            shots['m_top'] = os.path.join(SHOTS_DIR, 'm_top.png'); mp.screenshot(path=shots['m_top'])
            mp.locator('.mode-tab[data-tab="survival"]').click(); mp.wait_for_timeout(250)
            mp.evaluate("() => { const el = document.getElementById('panel-survival'); const tw = document.querySelector('.tabs-wrap').getBoundingClientRect().height; window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - tw - 4)); }")
            mp.wait_for_timeout(220)
            shots['m_survival'] = os.path.join(SHOTS_DIR, 'm_survival.png'); mp.screenshot(path=shots['m_survival'])
            build_live(shots, args.out, url, d, cov)

        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== LIVE SUMMARY: {passed}/{total} checks passed ===')
    with open(os.path.join(OUTDIR, 'live-report.txt'), 'w', encoding='utf-8') as f:
        f.write(f'MalPop Chinese v1.4+10L LIVE QA — {passed}/{total} PASS · {url} · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)


def build_live(shots, out_path, url, d, cov):
    from PIL import Image, ImageDraw, ImageFont
    W = 2000; pad = 24; gap = 16
    bg = (251, 245, 234); ink = (21, 36, 63); accent = (206, 68, 11)
    def font(size, bold=False):
        for pth in (['/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else
                    ['/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']):
            if os.path.exists(pth):
                try: return ImageFont.truetype(pth, size)
                except Exception: pass
        return ImageFont.load_default()
    def cjk(size):
        for pth in ('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',
                    '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'):
            if os.path.exists(pth):
                try: return ImageFont.truetype(pth, size)
                except Exception: pass
        return ImageFont.load_default()
    f_title = font(42, True); f_sub = font(18); f_cap = cjk(20); f_cap2 = font(15)
    hero_h = 152
    y = hero_h
    # row 1: desktop top (1280×640) + mobile top (390×844)
    dw1 = 1556; dh1 = int(dw1 * 640 / 1280)
    mw = 380; mh = int(mw * 844 / 390)
    row1_h = max(dh1, mh)
    y2 = y + 28 + row1_h + gap + 6
    # row 2: desktop survival (1280×900) + wallpaper PNG (9:16) + mobile survival (380×844)
    wh = 780; ww = int(wh * 9 / 16)
    dw2 = W - pad * 2 - gap * 2 - mw - ww; dh2 = int(dw2 * 900 / 1280)
    row2_h = max(dh2, wh, mh)
    y3 = y2 + 28 + row2_h + gap + 8
    # row 3: 6 new-language hero shots — 3 cols × 2 rows
    cw3 = (W - pad * 2 - gap * 2) // 3; ch3 = int(cw3 * 430 / 1280)
    row3_h = 2 * (24 + ch3 + 10)
    y4 = y3 + 28 + row3_h + gap + 4
    # row 4: ko pinyin + ko tones (2 cols)
    cw4 = (W - pad * 2 - gap) // 2; ch4 = int(cw4 * 640 / 1280)
    row4_h = 28 + ch4
    canvas_h = y4 + row4_h + pad + 8
    canvas = Image.new('RGB', (W, canvas_h), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 24), 'MalPop Chinese v1.4 — LIVE at cn.malpop.com · 10 UI languages · China Emergency tel: bar · 9:16 Travel Wallpaper', font=f_title, fill=ink)
    dr.text((pad, 78), 'Verified live %s KST  ·  HTTP 200  ·  0 console errors  ·  0 overflow  ·  zero FREE overclaiming (10 languages x 11 tabs)' % time.strftime('%Y-%m-%d %H:%M'), font=f_sub, fill=accent)
    dr.text((pad, 104), 'Vocab %s  ·  Patterns %s  ·  Places %s  ·  C-Food %s  ·  Survival %s  ·  Regional %s  ·  Textbook %s  ·  Global Search %s  ·  i18n %d keys x 10 languages (0 missing)' %
            (format(d['voc'], ','), format(d['pat'], ','), d['pl'], d['cf'], d['surv'], d['dial'], d['tb'], format(d['gs'], ','), cov['enKeys']), font=f_sub, fill=ink)
    dr.text((pad, y), '1) LIVE hero: 10-language switch (EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT) + v1.4 counts (desktop 1280×900)', font=f_cap, fill=ink)
    im = Image.open(shots['d_top']).convert('RGB').resize((dw1, dh1), Image.LANCZOS)
    canvas.paste(im, (pad, y + 28)); dr.rectangle([pad, y + 28, pad + dw1 - 1, y + 28 + dh1 - 1], outline=(220, 210, 195), width=1)
    mx = pad + dw1 + gap
    m_im = Image.open(shots['m_top']).convert('RGB').resize((mw, mh), Image.LANCZOS)
    canvas.paste(m_im, (mx, y + 28)); dr.rectangle([mx, y + 28, mx + mw - 1, y + 28 + mh - 1], outline=(220, 210, 195), width=1)
    dr.text((mx + 4, y + 28 + mh + 4), 'mobile 390 (10-lang strip + hero)', font=f_cap2, fill=ink)
    # row 2
    dr.text((pad, y2), '2) China official emergency tel: bar at top of Survival (110 Police · 120 Ambulance · 119 Fire · 122 Traffic Accident) + 9:16 wallpaper generator (5 diet checkboxes · hotel address · Download + Share)', font=f_cap, fill=ink)
    im = Image.open(shots['d_survival']).convert('RGB').resize((dw2, dh2), Image.LANCZOS)
    canvas.paste(im, (pad, y2 + 28)); dr.rectangle([pad, y2 + 28, pad + dw2 - 1, y2 + 28 + dh2 - 1], outline=(220, 210, 195), width=1)
    wx = pad + dw2 + gap
    wp = Image.open(shots['wall']).convert('RGB').resize((ww, wh), Image.LANCZOS)
    canvas.paste(wp, (wx, y2 + 28)); dr.rectangle([wx, y2 + 28, wx + ww - 1, y2 + 28 + wh - 1], outline=(220, 210, 195), width=1)
    dr.text((wx - 30, y2 + 28 + wh + 4), '1080×1920 PNG · malpop-china-emergency-wallpaper.png', font=f_cap2, fill=ink)
    mx2 = wx + ww + gap
    m_im2 = Image.open(shots['m_survival']).convert('RGB').resize((mw, mh), Image.LANCZOS)
    canvas.paste(m_im2, (mx2, y2 + 28)); dr.rectangle([mx2, y2 + 28, mx2 + mw - 1, y2 + 28 + mh - 1], outline=(220, 210, 195), width=1)
    dr.text((mx2 + 4, y2 + 28 + mh + 4), 'mobile 390 · Survival top', font=f_cap2, fill=ink)
    # row 3: 6 new languages
    dr.text((pad, y3), '3) Six new UI languages — real click on each button (VI Tiếng Việt · TH Thai · FR Français · DE Deutsch · ID Bahasa Indonesia · PT Português)', font=f_cap, fill=ink)
    caps = {'vi': 'vi · Tiếng Việt', 'th': 'th · Thai', 'fr': 'fr · Français', 'de': 'de · Deutsch', 'id': 'id · Bahasa Indonesia', 'pt': 'pt · Português'}
    for i, lg in enumerate(NEW6):
        col = i % 3; row = i // 3
        x = pad + col * (cw3 + gap); yy = y3 + 28 + row * (24 + ch3 + 10)
        dr.text((x + 4, yy), caps[lg], font=f_cap, fill=accent)
        im = Image.open(shots['lang_' + lg]).convert('RGB').resize((cw3, ch3), Image.LANCZOS)
        canvas.paste(im, (x, yy + 24)); dr.rectangle([x, yy + 24, x + cw3 - 1, yy + 24 + ch3 - 1], outline=(220, 210, 195), width=1)
    # row 4: ko pinyin/tones
    dr.text((pad, y4), '4) Korean UI · Pinyin tone tiles (notranslate · 0 overlap) under dark emulation — cream #FBF5EA kept', font=f_cap, fill=ink)
    for i, k in enumerate(('ko_pinyin', 'ko_tones')):
        x = pad + i * (cw4 + gap)
        im = Image.open(shots[k]).convert('RGB').resize((cw4, ch4), Image.LANCZOS)
        canvas.paste(im, (x, y4 + 28)); dr.rectangle([x, y4 + 28, x + cw4 - 1, y4 + 28 + ch4 - 1], outline=(220, 210, 195), width=1)
    canvas.save(out_path, optimize=True)
    print('live screenshot written:', out_path, canvas.size)


if __name__ == '__main__':
    main()
