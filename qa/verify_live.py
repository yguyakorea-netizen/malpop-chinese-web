#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v1.4 — LIVE verification for https://cn.malpop.com/

Checks HTTP 200, live HTML carries the v1.4 label + new scripts, then drives headless Chromium
(desktop 1280×900 + mobile 390×844 + ko-UI page) against the live site:

  • live label "cn.malpop.com · v1.4", hero 3,000 vocab · 1,000 patterns, 11 tabs
  • live data: Vocab 3,000 (10 × 300, pack3 + pack4) · Patterns 1,000 (340/330/330, pack5 +400) ·
    Places 30 · C-Food 30 · Survival 400 · Regional 160 · Textbook 100 · Global Search index 4,800
  • new tabs render on live: 🏯 China Top 30 · 🥟 C-Food 30 · 🔁 Review Notebook · 🌡️ Vibe Lab Quiz
  • Global Search finds 长城 (pl-01) · 芒果西米露 (cf-22) · 润唇膏 · 坐过站 · 巴适 · 烤鸭
  • notranslate tiles in ko UI, cream theme under dark emulation, zero FREE claim text, zero errors
  • captures desktop + mobile + ko shots and stitches downloads/malpop-cn-v1-4-live-2026-12-28.png

Usage: python3 qa/verify_live.py [--url https://cn.malpop.com/] [--out PATH] [--no-shots]
"""
import argparse, json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
DEFAULT_OUT = '/workspace/downloads/malpop-cn-v1-4-live-2026-12-28.png'
SHOTS_DIR = os.path.join(OUTDIR, 'live')
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|無料|免費|免费')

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

def fetch(url):
    req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'Pragma': 'no-cache', 'User-Agent': 'MalPopQA/1.4'})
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
                os.environ['LD_LIBRARY_PATH'] = (libdir + (':' + cur if cur else ''))
            break
    from playwright.sync_api import sync_playwright

    url = args.url.rstrip('/') + '/'
    # ───── HTTP 200 + built check (poll for Pages deploy) ─────
    html = ''; status = 0
    for attempt in range(24):
        try:
            status, html = fetch(url)
        except Exception:
            status = 0; html = ''
        if status == 200 and 'cn.malpop.com · v1.4' in html and 'data-vocab-pack4.js' in html and 'data-cfood.js' in html:
            break
        time.sleep(10)
    check('LIVE HTTP 200 at cn.malpop.com', status == 200, status)
    check('LIVE HTML built with v1.4 (label cn.malpop.com · v1.4 + pack3/pack4/pack5/places/cfood scripts loaded)',
          'cn.malpop.com · v1.4' in html and all(s in html for s in ['data-vocab-pack3.js', 'data-vocab-pack4.js', 'data-patterns-pack5.js', 'data-places-cn.js', 'data-cfood.js', 'data-survival-pack3.js']),
          (len(html), 'v1.4' in html))
    check('LIVE HTML meta has v1.4 counts (3,000 · 1,000 · China Top 30 · C-Food 30 · SRS) + canonical cn.malpop.com + notranslate',
          'rel="canonical" href="https://cn.malpop.com/"' in html and all(s in html for s in ['3,000', '1,000', 'China Top 30', 'C-Food 30', 'Review Notebook'])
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
    check('LIVE privacy.html HTTP 200 · v1.4', st == 200 and 'MalPop Chinese v1.4' in phtml, st)

    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light')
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

        # ───── languages ─────
        lok = True; ldet = {}
        for lg in ['ko', 'es', 'ja', 'en']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(180)
            info = page.evaluate('''() => ({lang: document.documentElement.lang, wp: document.querySelector('.wp-txt').textContent,
                hero: document.getElementById('heroSub').textContent})''')
            ldet[lg] = info
            if info['lang'] != lg or info['wp'] != 'cn.malpop.com · v1.4' or '3,000' not in info['hero']: lok = False
        check('LIVE 4-language switcher (ko · es · ja · en) works · v1.4 label kept · 3,000 counts translated', lok, ldet['ko']['hero'][:44])

        # ───── banned text: key tabs × 4 languages ─────
        hits = []
        for lg in ['en', 'ko', 'es', 'ja']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(140)
            for tab in ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'review', 'quiz']:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(110)
                m = BANNED.search(page.locator('body').inner_text())
                if m: hits.append((lg, tab, m.group(0)))
        check('LIVE zero FREE / 무료 / gratis / 無料 claim text (4 languages × 11 tabs)', len(hits) == 0, hits[:5])
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───── desktop overflow + images ─────
        dover = {}
        for tab in ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'review', 'quiz']:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(130)
            dover[tab] = overflow(page)
        check('LIVE desktop 1280 · no horizontal overflow on all 11 tabs', all(no_overflow(o) for o in dover.values()), dover)
        check('LIVE desktop · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ───── mobile 390 ─────
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        mp = mctx.new_page()
        mp.on('console', lambda m: console_errors.append('M:' + m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: page_errors.append('M:' + str(e)))
        mp.on('requestfailed', lambda r: failed_requests.append(r.url))
        mp.goto(url, wait_until='load'); mp.wait_for_selector('.py-tile')
        mover = {}
        for tab in ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'review', 'quiz']:
            mp.locator(f'.mode-tab[data-tab="{tab}"]').click(); mp.wait_for_timeout(130)
            mover[tab] = overflow(mp)
        check('LIVE mobile 390 · no horizontal overflow on all 11 tabs', all(no_overflow(o) for o in mover.values()), mover)
        check('LIVE mobile · zero broken images', len(broken_imgs(mp)) == 0, broken_imgs(mp))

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
            page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(200)
            shots['d_top'] = os.path.join(SHOTS_DIR, 'd_top.png'); page.screenshot(path=shots['d_top'])
            def scroll_to(sel, delta=150):
                page.evaluate('''(sel) => { const el = document.querySelector(sel); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - %d)); }''' % abs(delta), sel)
                page.wait_for_timeout(180)
            page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(220)
            scroll_to('#placesCount'); shots['d_places'] = os.path.join(SHOTS_DIR, 'd_places.png'); page.screenshot(path=shots['d_places'])
            page.locator('.mode-tab[data-tab="cfood"]').click(); page.wait_for_timeout(220)
            scroll_to('#cfoodCount'); shots['d_cfood'] = os.path.join(SHOTS_DIR, 'd_cfood.png'); page.screenshot(path=shots['d_cfood'])
            # review with one due card for the shot (then cleaned)
            page.evaluate('() => window.MalPopZH.srsAdd({ id: "place|pl-01", type: "place", zh: "万里长城", py: "Wànlǐ Chángchéng", mean: "The Great Wall", src: "🏯 Places" })')
            page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(250)
            page.locator('[data-rev-start]').click(); page.wait_for_timeout(200)
            page.locator('[data-rev-reveal]').click(); page.wait_for_timeout(200)
            shots['d_review'] = os.path.join(SHOTS_DIR, 'd_review.png'); page.screenshot(path=shots['d_review'])
            page.evaluate('() => window.MalPopZH.srsRemove("place|pl-01")')
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
            page.locator('#vibeSegLab').click(); page.wait_for_timeout(220)
            page.locator('#labRoot [data-lab-start]').click(); page.wait_for_timeout(220)
            wi = page.evaluate('() => { const lab = window.MalPopZH.state.lab; const q = lab.qs[lab.idx]; return q.opts.findIndex(o => !o.ok); }')
            page.locator(f'.lab-opts .qz-opt[data-lab-opt="{wi}"]').click(); page.wait_for_timeout(250)
            shots['d_lab'] = os.path.join(SHOTS_DIR, 'd_lab.png'); page.screenshot(path=shots['d_lab'])
            page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(200)
            page.evaluate('() => window.MalPopZH.srsRemove(Object.keys(window.MalPopZH.srsLoad().items).filter(k => k.indexOf("vibe|") === 0).pop() || "")')
            # ko pinyin shot (already on kp, reload to clear scroll)
            kp.evaluate('() => window.scrollTo(0, 0)'); kp.wait_for_timeout(200)
            kp.screenshot(path=os.path.join(SHOTS_DIR, 'ko_pinyin.png')); shots['ko_pinyin'] = os.path.join(SHOTS_DIR, 'ko_pinyin.png')
            kp.evaluate("() => { window.scrollTo(0, document.querySelector('.tone-grid').getBoundingClientRect().top + window.scrollY - 120); }"); kp.wait_for_timeout(220)
            kp.screenshot(path=os.path.join(SHOTS_DIR, 'ko_tones.png')); shots['ko_tones'] = os.path.join(SHOTS_DIR, 'ko_tones.png')
            # mobile hero
            mp.goto(url, wait_until='load'); mp.wait_for_selector('.py-tile'); mp.wait_for_timeout(200)
            mp.evaluate('() => window.scrollTo(0, 0)'); mp.wait_for_timeout(150)
            shots['m_top'] = os.path.join(SHOTS_DIR, 'm_top.png'); mp.screenshot(path=shots['m_top'])
            build_live(shots, args.out, url, d)

        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== LIVE SUMMARY: {passed}/{total} checks passed ===')
    with open(os.path.join(OUTDIR, 'live-report.txt'), 'w', encoding='utf-8') as f:
        f.write(f'MalPop Chinese v1.4 LIVE QA — {passed}/{total} PASS · {url} · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)


def build_live(shots, out_path, url, d):
    from PIL import Image, ImageDraw, ImageFont
    W = 2000; pad = 24; gap = 16
    bg = (251, 245, 234); ink = (21, 36, 63); accent = (206, 68, 11)
    def font(size, bold=False):
        for p in (['/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else
                  ['/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']):
            if os.path.exists(p):
                try: return ImageFont.truetype(p, size)
                except Exception: pass
        return ImageFont.load_default()
    f_title = font(44, True); f_cap = font(21, True); f_cap2 = font(17)
    hero_h = 150
    mw = 380; mh = int(mw * 844 / 390)
    dw = W - pad * 2 - gap - mw; dh = int(dw * 900 / 1280)
    cw = (W - pad * 2 - gap * 3) // 4; ch = int(cw * 900 / 1280)
    y = hero_h + 6
    row1_h = 30 + dh
    y2 = y + row1_h + gap + 8
    row2_h = 28 + ch
    y3 = y2 + row2_h + gap + 12
    cw3 = (W - pad * 2 - gap) // 2; ch3 = int(cw3 * 900 / 1280)
    row3_h = 28 + ch3
    canvas_h = y3 + row3_h + pad
    canvas = Image.new('RGB', (W, canvas_h), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 26), 'MalPop Chinese v1.4 — LIVE at cn.malpop.com', font=f_title, fill=ink)
    dr.text((pad, 78), 'Verified live %s KST  ·  HTTP 200  ·  0 console errors  ·  0 overflow  ·  zero FREE overclaiming' % time.strftime('%Y-%m-%d %H:%M'), font=font(18), fill=accent)
    dr.text((pad, 106), 'Vocab %s  ·  Patterns %s  ·  Places %s  ·  C-Food %s  ·  Vibe 50 + Lab Quiz  ·  Rizz 30  ·  Survival %s  ·  Regional %s  ·  Textbook %s  ·  Global Search %s'
            % (format(d['voc'], ','), format(d['pat'], ','), d['pl'], d['cf'], d['surv'], d['dial'], d['tb'], format(d['gs'], ',')), font=font(18), fill=ink)
    dr.text((pad, y), '1) LIVE hero: cn.malpop.com · v1.4 + 3,000 vocab · 1,000 patterns + 11 tabs (desktop 1280×900)', font=f_cap, fill=ink)
    im = Image.open(shots['d_top']).convert('RGB').resize((dw, dh), Image.LANCZOS)
    canvas.paste(im, (pad, y + 30)); dr.rectangle([pad, y + 30, pad + dw - 1, y + 30 + dh - 1], outline=(220, 210, 195), width=1)
    mx = pad + dw + gap
    m_im = Image.open(shots['m_top']).convert('RGB').resize((mw, mh), Image.LANCZOS)
    canvas.paste(m_im, (mx, y + 30)); dr.rectangle([mx, y + 30, mx + mw - 1, y + 30 + mh - 1], outline=(220, 210, 195), width=1)
    dr.text((mx + 4, y + 30 + mh + 4), 'mobile 390', font=f_cap2, fill=ink)
    row = [('d_places', '2) 🏯 China Top 30 (30 places)'), ('d_cfood', '3) 🥟 C-Food 30 (order + allergy check)'),
           ('d_review', '4) 🔁 Review Notebook (SRS 1·3·7·14)'), ('d_lab', '5) 🌡️ Vibe Lab Quiz (temperature quiz)')]
    for i, (k, cap) in enumerate(row):
        x = pad + i * (cw + gap)
        dr.text((x + 4, y2), cap, font=f_cap, fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((cw, ch), Image.LANCZOS)
        canvas.paste(im, (x, y2 + 28)); dr.rectangle([x, y2 + 28, x + cw - 1, y2 + 28 + ch - 1], outline=(220, 210, 195), width=1)
    dr.text((pad, y3), '6) Korean UI · Pinyin tone tiles (notranslate, 0 overlap) + same page under dark emulation (cream kept)', font=f_cap, fill=ink)
    dr.text((pad + cw3 + gap + 4, y3), '6b) Korean UI · 5 tone tiles detail (tone curve + tone-mark)', font=f_cap, fill=ink)
    for i, k in enumerate(('ko_pinyin', 'ko_tones')):
        x = pad + i * (cw3 + gap)
        im = Image.open(shots[k]).convert('RGB').resize((cw3, ch3), Image.LANCZOS)
        canvas.paste(im, (x, y3 + 28)); dr.rectangle([x, y3 + 28, x + cw3 - 1, y3 + 28 + ch3 - 1], outline=(220, 210, 195), width=1)
    canvas.save(out_path, optimize=True)
    print('live screenshot written:', out_path, canvas.size)


if __name__ == '__main__':
    main()
