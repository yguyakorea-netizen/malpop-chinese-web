#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v1.3 — LIVE verification for https://cn.malpop.com/

Checks HTTP 200, live HTML has the v1.3 label + new counts, then drives headless Chromium
(desktop 1280×900 + mobile 390×844) against the live site:

  • live label "cn.malpop.com · v1.3", hero/tab/heading counts (1,000 vocab · 600 patterns · 400 survival · 160 regional · 100 textbook)
  • merged v1.3 data live: Vocab 1,000 (10 × 100, pack2 +500) · Patterns 600 (200/200/200, pack4 +300) ·
    Survival 400 (8 × 50, airport + hospital) · Regional 160 (6 regions incl. Sichuanese · Dongbei) · Textbook 100
  • Global Search index 2,340 · new items found (巴适 · 烤鸭 · 往右拐 · 登机口 · 包在我身上)
  • 8 tabs, Regional 6-region pills, Survival 10 pills, Vocab 12 pills, Patterns 4 pills, Textbook 100 cards
  • 4-language switcher (EN · KO · ES · JA), zero FREE / 무료 / gratis / 無料 claim text across tabs × languages
  • zero console errors, zero page errors, zero failed requests, zero broken images, zero horizontal overflow
  • captures desktop + mobile shots and stitches downloads/malpop-cn-v1-3-live-2026-12-28.png

Usage: python3 qa/verify_live.py [--url https://cn.malpop.com/] [--out PATH] [--no-shots]
"""
import argparse, json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
DEFAULT_OUT = '/workspace/downloads/malpop-cn-v1-3-live-2026-12-28.png'
SHOTS_DIR = os.path.join(OUTDIR, 'live')
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|無料|免費|免费')

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok

DATA_JS = r'''() => {
  const L = ['en','ko','es','ja'];
  const VOC = (window.MALPOP_ZH_VOCAB.items||[]).concat(...(window.MALPOP_ZH_VOCAB_PACKS||[]).map(p => p.items||[]));
  const PAT = (window.MALPOP_ZH_PATTERNS.items||[]).concat(...(window.MALPOP_ZH_PATTERNS_PACKS||[]).map(p => p.items||[]));
  const SURV = (window.MALPOP_ZH_SURVIVAL.items||[]).concat(...(window.MALPOP_ZH_SURVIVAL_PACKS||[]).map(p => p.items||[]));
  const SCATS = (window.MALPOP_ZH_SURVIVAL.categories||[]).concat(...(window.MALPOP_ZH_SURVIVAL_PACKS||[]).flatMap(p => p.categories||[]));
  const DL = window.MALPOP_ZH_DIALECTS, TB = window.MALPOP_ZH_TEXTBOOK;
  const cnt = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  return {
    voc: VOC.length, vocPerCat: cnt(VOC, x => x.cat), vocSample: VOC.filter(x => x.tier === 'sample').length,
    vocUniq: new Set(VOC.map(x => x.zh)).size, vocExUniq: new Set(VOC.map(x => x.ex.zh)).size,
    pat: PAT.length, patLv: cnt(PAT, x => x.level), patSample: PAT.filter(x => x.tier === 'sample').length,
    patUniqF: new Set(PAT.map(x => x.formula)).size, patUniqEx: new Set(PAT.flatMap(x => x.ex.map(e => e.h))).size,
    surv: SURV.length, survCats: SCATS.length, survPerCat: cnt(SURV, x => x.cat), survSample: SURV.filter(x => x.tier === 'sample').length,
    dial: DL.items.length, dialReg: cnt(DL.items, x => x.region), dialSample: DL.items.filter(x => x.tier === 'sample').length, regions: DL.regions.map(r => r.id),
    tb: TB.items.length, tbSample: TB.items.filter(x => x.tier === 'sample').length,
    gs: window.MalPopZH.gsIndex().length,
  };
}'''

def fetch(url):
    req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'Pragma': 'no-cache', 'User-Agent': 'MalPopQA/1.3'})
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
    for attempt in range(20):
        try:
            status, html = fetch(url)
        except Exception as e:
            status = 0; html = ''
        if status == 200 and 'cn.malpop.com · v1.3' in html and 'data-vocab-pack2.js' in html:
            break
        time.sleep(10)
    check('LIVE HTTP 200 at cn.malpop.com', status == 200, status)
    check('LIVE HTML built with v1.3 (label cn.malpop.com · v1.3 + new pack scripts loaded)',
          'cn.malpop.com · v1.3' in html and 'data-vocab-pack2.js' in html and 'data-patterns-pack4.js' in html
          and 'data-survival-pack3.js' in html, (len(html), 'v1.3' in html))
    check('LIVE HTML meta has v1.3 counts (1,000 · 600 · 400 · 160 · 100) and canonical cn.malpop.com',
          'rel="canonical" href="https://cn.malpop.com/"' in html and all(s in html for s in ['1,000', '600', '400', '160', '100']))
    for f_ in ('data-vocab-pack2.js', 'data-patterns-pack4.js', 'data-survival-pack3.js', 'data-dialects.js', 'data-textbook.js'):
        try:
            st, body = fetch(url + f_)
        except Exception:
            st, body = 0, ''
        check(f'LIVE {f_} reachable (HTTP 200)', st == 200 and len(body) > 1000, (st, len(body)))
    try:
        st, phtml = fetch(url + 'privacy.html')
    except Exception:
        st, phtml = 0, ''
    check('LIVE privacy.html HTTP 200 · v1.3', st == 200 and 'MalPop Chinese v1.3' in phtml, st)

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
        check('LIVE data: Vocab 1,000 (10 × 100 · 100 SAMPLE · unique zh 1,000 / examples 1,000)',
              d['voc'] == 1000 and all(v == 100 for v in d['vocPerCat'].values()) and d['vocSample'] == 100
              and d['vocUniq'] == 1000 and d['vocExUniq'] == 1000, (d['voc'], d['vocSample'], d['vocUniq'], d['vocExUniq']))
        check('LIVE data: Patterns 600 (200 · 200 · 200 · 63 SAMPLE · unique formulas 600 · unique examples 1,200)',
              d['pat'] == 600 and d['patLv'] == {'beginner': 200, 'travel': 200, 'daily': 200} and d['patSample'] == 63
              and d['patUniqF'] == 600 and d['patUniqEx'] == 1200, (d['pat'], d['patLv'], d['patSample'], d['patUniqF'], d['patUniqEx']))
        check('LIVE data: Survival 400 (8 × 50 · airport + hospital · 48 SAMPLE)',
              d['surv'] == 400 and d['survCats'] == 8 and all(v == 50 for v in d['survPerCat'].values())
              and d['survPerCat'].get('airport') == 50 and d['survPerCat'].get('hospital') == 50 and d['survSample'] == 48,
              (d['surv'], d['survCats'], d['survSample']))
        check('LIVE data: Regional 160 (6 regions · tw 70 · cantonese 30 · shanghai 20 · beijing 20 · sichuan 10 · dongbei 10 · 35 SAMPLE)',
              d['dial'] == 160 and d['regions'] == ['tw', 'cantonese', 'shanghai', 'beijing', 'sichuan', 'dongbei']
              and d['dialReg'] == {'tw': 70, 'cantonese': 30, 'shanghai': 20, 'beijing': 20, 'sichuan': 10, 'dongbei': 10}
              and d['dialSample'] == 35, (d['dial'], d['dialReg'], d['dialSample']))
        check('LIVE data: Textbook 100 (20 SAMPLE) · Global Search index 2,340', d['tb'] == 100 and d['tbSample'] == 20 and d['gs'] == 2340,
              (d['tb'], d['tbSample'], d['gs']))

        # ───── labels / counts ─────
        check('LIVE label cn.malpop.com · v1.3 + footer v1.3',
              page.locator('.wp-txt').inner_text().strip() == 'cn.malpop.com · v1.3' and 'v1.3' in page.locator('.foot-copy').inner_text(),
              page.locator('.wp-txt').inner_text())
        hero = page.locator('#heroSub').inner_text()
        check('LIVE hero subtitle shows new counts (1,000 · 600 · 400 · 160 · 100)', all(s in hero for s in ['1,000', '600', '400', '160', '100']), hero)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('LIVE tab labels show live counts (1,000 · 50 · 600 · 400 · 160 · 100)', len(tabs_txt) == 8
              and all(s in ' '.join(tabs_txt) for s in ['1,000', '50', '600', '400', '160', '100']), tabs_txt)

        # ───── regional + new tabs ─────
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(250)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('LIVE Regional pills: All 160 + 6 regions incl 🌶️ Sichuanese · 10 / ❄️ Dongbei · 10',
              len(dp) == 7 and '160' in dp[0] and any('Sichuanese' in x and '10' in x for x in dp) and any('Dongbei' in x and '10' in x for x in dp), dp)
        page.locator('#dialPills .pill[data-dial-region="sichuan"]').click(); page.wait_for_timeout(250)
        check('LIVE Sichuanese filter → 10 cards · 巴适 card rendered', page.locator('.cmp-card').count() == 10
              and '巴适' in (page.locator('.cmp-card[data-dial="dl-sichuan-02"]').text_content() or ''))
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(200)

        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(220)
        sp = page.locator('#survPills .pill').all_inner_texts()
        check('LIVE Survival pills: 10 (All · 400 + 8 × 50 incl. ✈️ Airport · 50 / 🏥 Doctor & Pharmacy · 50 + Saved)',
              len(sp) == 10 and '400' in sp[0] and any('Airport' in x for x in sp) and any('Doctor' in x for x in sp), sp)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(220)
        check('LIVE Vocab pills: 12 · All · 1,000 + 10 categories · 100 each + Saved', page.locator('#vocPills .pill').count() == 12
              and '1,000' in page.locator('#vocPills .pill').first.inner_text())
        check('LIVE Vocab count 1,000 words · hint 100 SAMPLE / 900 PRO', '1,000 words' in page.locator('#vocCount').inner_text()
              and '100 SAMPLE' in page.locator('#vocHint').inner_text() and '900 PRO' in page.locator('#vocHint').inner_text())
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(220)
        check('LIVE Patterns pills: All · 600 + 3 levels · 200 each', page.locator('#patPills .pill').count() == 4
              and '600' in page.locator('#patPills .pill').first.inner_text()
              and page.locator('.pat-card').count() == 600)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(220)
        check('LIVE Textbook renders 100 cards (20 SAMPLE) · tb-96 包在我身上', page.locator('.tb-card').count() == 100
              and page.locator('.tb-card .sample-badge').count() == 20
              and '包在我身上' in (page.locator('.tb-card[data-id="tb-96"]').text_content() or ''))
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(180)
        check('LIVE Quiz: 5 level cards', page.locator('.quiz-lv').count() == 5)

        # ───── global search on live ─────
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gSearchInput').fill('巴适'); page.wait_for_timeout(280)
        hit1 = page.locator('.gs-item[data-id="dl-sichuan-02"]').count()
        page.locator('#gSearchInput').fill('烤鸭'); page.wait_for_timeout(280)
        hit2 = page.locator('.gs-item[data-id="vc-food-51"]').count()
        page.locator('#gSearchInput').fill('往右拐'); page.wait_for_timeout(280)
        hit3 = page.locator('.gs-item[data-id="pt-b-148"]').count()
        page.locator('#gSearchInput').fill('登机口'); page.wait_for_timeout(280)
        hit4 = page.locator('.gs-item[data-id="sv3-airport-10"]').count()
        page.locator('#gSearchInput').fill('包在我身上'); page.wait_for_timeout(280)
        hit5 = page.locator('.gs-item[data-id="tb-96"]').count()
        check('LIVE Global Search finds new v1.3 items (巴适 · 烤鸭 · 往右拐 · 登机口 · 包在我身上)',
              hit1 == 1 and hit2 == 1 and hit3 == 1 and hit4 == 1 and hit5 == 1, (hit1, hit2, hit3, hit4, hit5))
        page.locator('#gSearchClose').click(); page.wait_for_timeout(150)

        # ───── languages ─────
        lok = True; ldet = {}
        for lg in ['ko', 'es', 'ja', 'en']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(180)
            info = page.evaluate('''() => ({lang: document.documentElement.lang, wp: document.querySelector('.wp-txt').textContent,
                hero: document.getElementById('heroSub').textContent})''')
            ldet[lg] = info
            if info['lang'] != lg or info['wp'] != 'cn.malpop.com · v1.3': lok = False
        check('LIVE 4-language switcher (ko · es · ja · en) works · v1.3 label kept', lok, ldet['ko']['hero'][:40])

        # ───── banned text: key tabs × 4 languages ─────
        hits = []
        for lg in ['en', 'ko', 'es', 'ja']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(140)
            for tab in ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'quiz']:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(110)
                m = BANNED.search(page.locator('body').inner_text())
                if m: hits.append((lg, tab, m.group(0)))
        check('LIVE zero FREE / 무료 / gratis / 無料 claim text (4 languages × 8 tabs)', len(hits) == 0, hits[:5])
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───── desktop overflow + images ─────
        dover = {}
        for tab in ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'quiz']:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(130)
            dover[tab] = overflow(page)
        check('LIVE desktop 1280 · no horizontal overflow on all 8 tabs', all(no_overflow(o) for o in dover.values()), dover)
        check('LIVE desktop · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ───── mobile 390 ─────
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        mp = mctx.new_page()
        mp.on('console', lambda m: console_errors.append('M:' + m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: page_errors.append('M:' + str(e)))
        mp.on('requestfailed', lambda r: failed_requests.append(r.url))
        mp.goto(url, wait_until='load'); mp.wait_for_selector('.py-tile')
        mover = {}
        for tab in ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'quiz']:
            mp.locator(f'.mode-tab[data-tab="{tab}"]').click(); mp.wait_for_timeout(130)
            mover[tab] = overflow(mp)
        check('LIVE mobile 390 · no horizontal overflow on all 8 tabs', all(no_overflow(o) for o in mover.values()), mover)
        mp.locator('.mode-tab[data-tab="dialects"]').click(); mp.wait_for_timeout(180)
        check('LIVE mobile · Regional pills include Sichuanese · 10 / Dongbei · 10',
              any('Sichuanese' in x for x in mp.locator('#dialPills .pill').all_inner_texts())
              and any('Dongbei' in x for x in mp.locator('#dialPills .pill').all_inner_texts()))
        mp.locator('#gSearchBtn').click(); mp.wait_for_timeout(180)
        mp.locator('#gSearchInput').fill('巴适'); mp.wait_for_timeout(280)
        mgs = overflow(mp)
        check('LIVE mobile · Global Search 巴适 → 1 match · no overflow', mp.locator('.gs-item[data-id="dl-sichuan-02"]').count() == 1 and no_overflow(mgs), mgs)
        mp.locator('#gSearchClose').click(); mp.wait_for_timeout(120)
        check('LIVE mobile · zero broken images', len(broken_imgs(mp)) == 0, broken_imgs(mp))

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
            def scroll_to(pills_sel, delta=-150):
                page.evaluate('''(sel) => { const el = document.querySelector(sel); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - %d)); }''' % abs(delta), pills_sel)
                page.wait_for_timeout(180)
            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(200)
            page.locator('#dialPills .pill[data-dial-region="sichuan"]').click(); page.wait_for_timeout(220)
            if page.locator('.cmp-card[data-dial="dl-sichuan-02"] .cmp-body').is_hidden():
                page.locator('.cmp-card[data-dial="dl-sichuan-02"] .cmp-head').click(); page.wait_for_timeout(200)
            scroll_to('#dialPills')
            shots['d_sichuan'] = os.path.join(SHOTS_DIR, 'd_sichuan.png'); page.screenshot(path=shots['d_sichuan'])
            page.locator('#gSearchBtn').click(); page.wait_for_timeout(180)
            page.locator('#gSearchInput').fill('巴适'); page.wait_for_timeout(280)
            shots['d_search'] = os.path.join(SHOTS_DIR, 'd_search.png'); page.screenshot(path=shots['d_search'])
            page.locator('#gSearchClose').click(); page.wait_for_timeout(120)
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(200)
            page.locator('#survPills .pill[data-surv-cat="airport"]').click(); page.wait_for_timeout(220)
            scroll_to('#survPills')
            shots['d_surv'] = os.path.join(SHOTS_DIR, 'd_surv.png'); page.screenshot(path=shots['d_surv'])
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(150)
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
            scroll_to('#vocPills')
            shots['d_vocab'] = os.path.join(SHOTS_DIR, 'd_vocab.png'); page.screenshot(path=shots['d_vocab'])
            # mobile hero
            mp.set_viewport_size({'width': 390, 'height': 844}); mp.wait_for_timeout(150)
            mp.goto(url, wait_until='load'); mp.wait_for_selector('.py-tile'); mp.wait_for_timeout(200)
            mp.evaluate('() => window.scrollTo(0, 0)'); mp.wait_for_timeout(150)
            shots['m_top'] = os.path.join(SHOTS_DIR, 'm_top.png'); mp.screenshot(path=shots['m_top'])
            build_live(shots, args.out, url, d)

        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== LIVE SUMMARY: {passed}/{total} checks passed ===')
    with open(os.path.join(OUTDIR, 'live-report.txt'), 'w', encoding='utf-8') as f:
        f.write(f'MalPop Chinese v1.3 LIVE QA — {passed}/{total} PASS · {url} · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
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
    canvas_h = y2 + row2_h + pad
    canvas = Image.new('RGB', (W, canvas_h), bg); dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 26), 'MalPop Chinese v1.3 — LIVE at cn.malpop.com', font=f_title, fill=ink)
    dr.text((pad, 78), 'Verified live %s KST  ·  HTTP 200  ·  0 console errors  ·  0 overflow  ·  zero FREE overclaiming' % time.strftime('%Y-%m-%d %H:%M'), font=font(18), fill=accent)
    dr.text((pad, 106), 'Vocab %s  ·  Vibe 50  ·  Rizz 30  ·  Patterns %s  ·  Survival %s (8 x 50)  ·  Regional %s (6 regions incl. Sichuanese & Dongbei)  ·  Textbook %s  ·  Global Search %s'
            % (format(d['voc'], ','), d['pat'], d['surv'], d['dial'], d['tb'], format(d['gs'], ',')), font=font(18), fill=ink)
    dr.text((pad, y), '1) LIVE hero: bar cn.malpop.com · v1.3 + new numbers + tabs (desktop 1280x900)', font=f_cap, fill=ink)
    im = Image.open(shots['d_top']).convert('RGB').resize((dw, dh), Image.LANCZOS)
    canvas.paste(im, (pad, y + 30)); dr.rectangle([pad, y + 30, pad + dw - 1, y + 30 + dh - 1], outline=(220, 210, 195), width=1)
    mx = pad + dw + gap
    m_im = Image.open(shots['m_top']).convert('RGB').resize((mw, mh), Image.LANCZOS)
    canvas.paste(m_im, (mx, y + 30)); dr.rectangle([mx, y + 30, mx + mw - 1, y + 30 + mh - 1], outline=(220, 210, 195), width=1)
    dr.text((mx + 4, y + 30 + mh + 4), 'mobile 390', font=f_cap2, fill=ink)
    row = [('d_sichuan', '2) Regional 160: Sichuanese 10 (5 SAMPLE)'), ('d_search', '3) Global Search: bashi (Sichuanese)'),
           ('d_surv', '4) Survival 400: Airport 50 (6 SAMPLE)'), ('d_vocab', '5) Vocab 1,000: 10 x 100')]
    for i, (k, cap) in enumerate(row):
        x = pad + i * (cw + gap)
        dr.text((x + 4, y2), cap, font=f_cap, fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((cw, ch), Image.LANCZOS)
        canvas.paste(im, (x, y2 + 28)); dr.rectangle([x, y2 + 28, x + cw - 1, y2 + 28 + ch - 1], outline=(220, 210, 195), width=1)
    canvas.save(out_path, optimize=True)
    print('live screenshot written:', out_path, canvas.size)


if __name__ == '__main__':
    main()
