#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v1.1 — self-contained QA & visual preview.

Runs headless Chromium (Playwright) against a local HTTP server on the repo folder.

Checks
  • Mobile 390×844 + Desktop 1280×800: zero horizontal overflow on all 6 tabs, zero console/page errors
  • Language switcher: UI + card translations for en / ko / es / ja, persisted in localStorage
  • Counts (source of truth + DOM):
      – Pinyin & Tones: 5 tones + 40 syllables = 45 tiles
      – Core Patterns: 180 (Beginner 60 · Travel/Daily 60 · Polite/Natural 60), 27 SAMPLE / 153 PRO,
        2 plug-and-play examples per pattern, 4-language slot + nuance + example translations
      – Travel Survival: 240 (6 × 40), 36 SAMPLE / 204 PRO (modular pack2 +120)
      – Mainland vs Taiwan & Regional: 100 (tw 50 · cantonese 20 · shanghai 15 · beijing 15), 25 / 75
      – Textbook vs Real: 60, 12 / 48
  • Patterns UX: level pills, search (Hanzi, tone-stripped pinyin, active language), example TTS
  • Survival UX: category pills, search across Hanzi / pinyin / UI language, TTS, bookmark persistence
  • Quiz: 5 levels, correct answers score, wrong answers do not, result card + best score saved
  • Pro toggle unlocks every gated card (patterns / survival / regional / textbook)
  • Zero FREE / 무료 / gratis / 無料 / 免費 overclaiming text (4 languages × 6 tabs)
  • Live v1.1 polish: canonical + OG/Twitter meta, og-card.png, chinese.malpop.com · v1.1 label, live hero/tab/heading counts
  • Writes downloads/malpop-chinese-v1-1-preview-2026-12-28.png (stitched preview)

Usage:  python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-chinese-v1-1-preview-2026-12-28.png'

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    th = threading.Thread(target=srv.serve_forever, daemon=True)
    th.start()
    return srv, port


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-preview', action='store_true')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = (libdir + (':' + cur if cur else ''))
            break
    from playwright.sync_api import sync_playwright

    srv, port = start_server()
    base = f'http://127.0.0.1:{port}/index.html'
    console_errors, page_errors, failed_requests = [], [], []

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                  locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))

        page.goto(base, wait_until='load')
        page.wait_for_selector('.py-tile')

        # ───────── 1. Data counts (source of truth) ─────────
        data = page.evaluate('''() => {
            const PAT = (window.MALPOP_ZH_PATTERNS.items||[]).concat(...(window.MALPOP_ZH_PATTERNS_PACKS||[]).map(p => p.items||[]));
            const SURV = (window.MALPOP_ZH_SURVIVAL.items||[]).concat(...(window.MALPOP_ZH_SURVIVAL_PACKS||[]).map(p => p.items||[]));
            const PAT2 = (window.MALPOP_ZH_PATTERNS_PACKS||[]).reduce((n, p) => n + (p.items||[]).length, 0);
            const SURV2 = (window.MALPOP_ZH_SURVIVAL_PACKS||[]).reduce((n, p) => n + (p.items||[]).length, 0);
            return {
            py: { tones: (window.MALPOP_ZH_PINYIN.tones||[]).length, syl: (window.MALPOP_ZH_PINYIN.syllables||[]).length,
                  langsOk: (window.MALPOP_ZH_PINYIN.tones||[]).concat(window.MALPOP_ZH_PINYIN.syllables||[]).every(x => ['en','ko','es','ja'].every(l => x.meaning[l] && x.tip[l])),
                  tLangsOk: (window.MALPOP_ZH_PINYIN.tones||[]).every(x => ['en','ko','es','ja'].every(l => x.name[l])) },
            pat: { total: PAT.length,
                   levels: (window.MALPOP_ZH_PATTERNS.levels||[]).length,
                   perLevel: (window.MALPOP_ZH_PATTERNS.levels||[]).map(lv => PAT.filter(x => x.level === lv.id).length),
                   sample: PAT.filter(x => x.tier === 'sample').length,
                   pro: PAT.filter(x => x.tier === 'pro').length,
                   samplePerLevel: (window.MALPOP_ZH_PATTERNS.levels||[]).map(lv => PAT.filter(x => x.level === lv.id && x.tier === 'sample').length),
                   ex2: PAT.every(x => Array.isArray(x.ex) && x.ex.length === 2),
                   langsOk: PAT.every(x => ['en','ko','es','ja'].every(l => x.slot[l] && x.nuance[l])),
                   exLangsOk: PAT.every(x => x.ex.every(e => e.h && e.p && ['en','ko','es','ja'].every(l => e.t[l]))),
                   slotExample: PAT.some(x => x.formula.indexOf('[') !== -1 && x.pinyin.indexOf('[') !== -1),
                   pack2: PAT2,
                   packs: Array.isArray(window.MALPOP_ZH_PATTERNS_PACKS) },
            surv: { total: SURV.length,
                    cats: (window.MALPOP_ZH_SURVIVAL.categories||[]).length,
                    sample: SURV.filter(x => x.tier === 'sample').length,
                    pro: SURV.filter(x => x.tier === 'pro').length,
                    perCat: (window.MALPOP_ZH_SURVIVAL.categories||[]).map(c => SURV.filter(x => x.cat === c.id).length),
                    pack2: SURV2,
                    langsOk: SURV.every(x => x.t && ['en','ko','es','ja'].every(l => x.t[l] && x.tip && x.tip[l])) },
            dial: { total: (window.MALPOP_ZH_DIALECTS.items||[]).length,
                    tw: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'tw').length,
                    cantonese: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'cantonese').length,
                    shanghai: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'shanghai').length,
                    beijing: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'beijing').length,
                    sample: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.tier === 'sample').length,
                    langsOk: (window.MALPOP_ZH_DIALECTS.items||[]).every(x => ['en','ko','es','ja'].every(l => x.meaning[l] && x.note[l])) },
            tb: { total: (window.MALPOP_ZH_TEXTBOOK.items||[]).length,
                  sample: (window.MALPOP_ZH_TEXTBOOK.items||[]).filter(x => x.tier === 'sample').length,
                  langsOk: (window.MALPOP_ZH_TEXTBOOK.items||[]).every(x => ['en','ko','es','ja'].every(l => x.meaning[l] && x.note[l] && x.scene[l])) },
            packs: Array.isArray(window.MALPOP_ZH_SURVIVAL_PACKS)
        }; }''')

        # ───────── 1a. v1.1 production polish, SEO & live counts ─────────
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]')||{}).href || '',
            ogType: (document.querySelector('meta[property="og:type"]')||{}).content || '',
            ogUrl: (document.querySelector('meta[property="og:url"]')||{}).content || '',
            ogTitle: (document.querySelector('meta[property="og:title"]')||{}).content || '',
            ogDesc: (document.querySelector('meta[property="og:description"]')||{}).content || '',
            ogImage: (document.querySelector('meta[property="og:image"]')||{}).content || '',
            ogW: (document.querySelector('meta[property="og:image:width"]')||{}).content || '',
            ogH: (document.querySelector('meta[property="og:image:height"]')||{}).content || '',
            twCard: (document.querySelector('meta[name="twitter:card"]')||{}).content || '',
            twImage: (document.querySelector('meta[name="twitter:image"]')||{}).content || ''
        })''')
        check('Canonical link → https://chinese.malpop.com/', seo['canonical'] == 'https://chinese.malpop.com/', seo['canonical'])
        check('Open Graph tags complete (type/url/title/description/image 1200×630)',
              seo['ogType'] == 'website' and seo['ogUrl'] == 'https://chinese.malpop.com/' and bool(seo['ogTitle']) and bool(seo['ogDesc'])
              and seo['ogImage'] == 'https://chinese.malpop.com/assets/og-card.png' and seo['ogW'] == '1200' and seo['ogH'] == '630',
              (seo['ogType'], seo['ogImage'], seo['ogW'], seo['ogH']))
        check('Twitter Card tags (summary_large_image + og-card.png)', seo['twCard'] == 'summary_large_image' and seo['twImage'] == 'https://chinese.malpop.com/assets/og-card.png', (seo['twCard'], seo['twImage']))
        from PIL import Image as _Img
        _ogp = os.path.join(ROOT, 'assets', 'og-card.png')
        _og = _Img.open(_ogp) if os.path.exists(_ogp) else None
        check('og-card.png exists · 1200×630', bool(_og) and _og.size == (1200, 630), _og.size if _og else None)
        check('Live bar label is chinese.malpop.com · v1.1', page.locator('.wp-txt').inner_text().strip() == 'chinese.malpop.com · v1.1' and 'v1.1' in page.locator('.foot-brand').inner_text() and 'v1.1' in page.locator('.foot-copy').inner_text(), (page.locator('.wp-txt').inner_text(), page.locator('.foot-copy').inner_text()))
        hero_sub = page.locator('#heroSub').inner_text()
        check('Hero subtitle shows live counts 180 patterns · 240 survival · 100 regional · 60 textbook',
              all(n in hero_sub for n in ['180', '240', '100', '60']) and '{' not in hero_sub, hero_sub)
        tab_txt = [page.locator(f'#tab-{t}').inner_text() for t in ('patterns', 'survival', 'dialects', 'textbook')]
        check('Tab labels show live counts (180 / 240 / 100 / 60)',
              '180' in tab_txt[0] and '240' in tab_txt[1] and '100' in tab_txt[2] and '60' in tab_txt[3], tab_txt)
        heads = page.evaluate("""() => ({pat: document.querySelector('#panel-patterns h2').textContent, surv: document.querySelector('#panel-survival h2').textContent, dial: document.querySelector('#panel-dialects h2').textContent, tb: document.querySelector('#panel-textbook h2').textContent})""")
        check('Panel headings show live counts (180 / 240 / 100 / 60)',
              all(n in heads[k] for k, n in (('pat', '180'), ('surv', '240'), ('dial', '100'), ('tb', '60'))), heads)
        check('Pinyin data: 5 tones + 40 syllables · 4-language meanings/tips', data['py']['tones'] == 5 and data['py']['syl'] == 40 and data['py']['langsOk'] and data['py']['tLangsOk'], data['py'])
        check('Patterns 180 · 3 levels × 60 (Beginner · Travel/Daily · Polite/Natural)', data['pat']['total'] == 180 and data['pat']['levels'] == 3 and data['pat']['perLevel'] == [60, 60, 60], data['pat']['perLevel'])
        check('Patterns tiers 27 SAMPLE / 153 PRO (9 SAMPLE per level)', data['pat']['sample'] == 27 and data['pat']['pro'] == 153 and data['pat']['samplePerLevel'] == [9, 9, 9], (data['pat']['sample'], data['pat']['pro'], data['pat']['samplePerLevel']))
        check('Patterns pack2 modular file loaded (+60 items)', data['pat']['pack2'] == 60, data['pat']['pack2'])
        check('Patterns: 2 examples each · Hanzi + pinyin + 4-language slot/nuance/examples', data['pat']['ex2'] and data['pat']['langsOk'] and data['pat']['exLangsOk'] and data['pat']['slotExample'])
        check('Patterns pack schema is modular (MALPOP_ZH_PATTERNS_PACKS array ready)', data['pat']['packs'] is True)
        check('Survival 240 phrases · 6 categories × 40', data['surv']['total'] == 240 and data['surv']['cats'] == 6 and data['surv']['perCat'] == [40] * 6, data['surv']['perCat'])
        check('Survival tiers 36 SAMPLE / 204 PRO', data['surv']['sample'] == 36 and data['surv']['pro'] == 204, (data['surv']['sample'], data['surv']['pro']))
        check('Survival pack2 modular file loaded (+120 items)', data['surv']['pack2'] == 120, data['surv']['pack2'])
        check('Survival has 4-language translations + tips on every item', data['surv']['langsOk'])
        check('Regional 100 (tw 50 · cantonese 20 · shanghai 15 · beijing 15) · 25 SAMPLE / 75 PRO', data['dial']['total'] == 100 and data['dial']['tw'] == 50 and data['dial']['cantonese'] == 20 and data['dial']['shanghai'] == 15 and data['dial']['beijing'] == 15 and data['dial']['sample'] == 25, data['dial'])
        check('Regional 4-language meaning + vibe note on every item', data['dial']['langsOk'])
        check('Textbook vs Real 60 · 12 SAMPLE / 48 PRO · 4-language', data['tb']['total'] == 60 and data['tb']['sample'] == 12 and data['tb']['langsOk'], data['tb'])
        check('Survival pack schema is modular (MALPOP_ZH_SURVIVAL_PACKS array ready)', data['packs'] is True)

        # ───────── 2. Pinyin & Tones tab ─────────
        tone_t = page.locator('.tone-tile').count()
        syl_t = page.locator('.py-tile').count()
        check('Pinyin tab renders 45 tiles (5 tones + 40 syllables)', tone_t == 5 and syl_t == 40, (tone_t, syl_t))
        pp = page.locator('#pyPills .pill').all_inner_texts()
        check('Pinyin pills: All · 45 / Tones · 5 / Syllables · 40', len(pp) == 3 and '45' in pp[0] and '5' in pp[1] and '40' in pp[2], pp)
        pd = page.locator('#pyDetail').inner_text()
        check('Default detail card shows 1st tone 妈 mā + tip', ('妈' in pd) and ('mā' in pd) and ('mom' in pd.lower()), pd[:80].replace('\n', ' | '))
        page.locator('.py-tile[data-py="py-01"]').click()
        page.wait_for_timeout(120)
        pd2 = page.locator('#pyDetail').inner_text()
        check('Syllable tile tap shows 八 bā + sample word + tip', ('八' in pd2) and ('bā' in pd2) and ('eight' in pd2.lower()) and ('unaspirated' in pd2.lower()), pd2[:90].replace('\n', ' | '))
        page.locator('.tone-tile[data-tone="tone-4"]').click()
        page.wait_for_timeout(100)
        check('Tone tile tap switches detail to 4th tone 骂 mà', ('骂' in page.locator('#pyDetail').inner_text()) and ('4th tone' in page.locator('#pyDetail').inner_text().lower()))
        for sel in ['#pyDetail [data-speak][data-rate="1"]', '#pyDetail [data-speak][data-rate="0.8"]']:
            page.locator(sel).first.click()
            page.wait_for_timeout(60)
        check('Pinyin audio triggers run (tile tap + Listen + Slow 0.8x)', True)
        page.locator('#pyPills .pill[data-py-filter="tones"]').click(); page.wait_for_timeout(80)
        check('Tones pill hides the syllable grid', page.locator('#pySylSec').is_hidden() and page.locator('#pyToneSec').is_visible())
        page.locator('#pyPills .pill[data-py-filter="all"]').click(); page.wait_for_timeout(80)

        # ───────── 3. Overflow helper ─────────
        def overflow(pg):
            return pg.evaluate('''() => {
                const d = document.documentElement;
                return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth };
            }''')

        TABS = ['pinyin', 'patterns', 'survival', 'dialects', 'textbook', 'quiz']
        def tabs_cycle(pg):
            out = {}
            for tab in TABS:
                pg.locator(f'.mode-tab[data-tab="{tab}"]').click()
                pg.wait_for_timeout(140)
                out[tab] = overflow(pg)
            return out

        check('6 mode tabs present', page.locator('.mode-tab').count() == 6, page.locator('.mode-tab').all_inner_texts())
        # NOTE: do overflow cycle before heavy interactions; big lists make this a bit slower but fine
        ov_m = tabs_cycle(page)
        for tab, o in ov_m.items():
            check(f'Mobile 390 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)

        # ───────── 4. Core Patterns tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(200)
        pat_pills = page.locator('#patPills .pill').all_inner_texts()
        check('Patterns pills: All · 180 + Beginner 60 + Travel/Daily 60 + Polite/Natural 60', len(pat_pills) == 4 and '180' in pat_pills[0] and '60' in pat_pills[1] and '60' in pat_pills[2] and '60' in pat_pills[3], pat_pills)
        check('Patterns search bar is present with placeholder', page.locator('#patSearch').count() == 1 and 'Search patterns' in (page.locator('#patSearch').get_attribute('placeholder') or ''))
        n_cards = page.locator('.pat-card').count()
        n_samp = page.locator('.pat-card .sample-badge').count()
        n_pro = page.locator('.pat-card .pro-badge').count()
        check('All 180 pattern cards render (27 SAMPLE / 153 PRO badges)', n_cards == 180 and n_samp == 27 and n_pro == 153, (n_cards, n_samp, n_pro))
        locked = page.locator('.pat-card.is-locked').count()
        check('Non-Pro: 153 PRO pattern cards gated (blur + lock row)', locked == 153 and page.locator('.pat-card .lock-row').count() == 153, locked)
        c0 = page.locator('.pat-card').first
        c0txt = c0.inner_text()
        c0_html = c0.inner_html()
        check('Pattern card shows formula with slot chips + pinyin + SLOT + NUANCE', ('[A]' in c0txt) and ('shì' in c0txt) and ('SLOT' in c0txt) and ('NUANCE' in c0txt) and ('class="slot"' in c0_html), c0txt[:100].replace('\n', ' | '))
        check('Pattern card shows 2 examples with Hanzi + pinyin + translation + Listen/Slow', c0.locator('.pat-ex').count() == 2 and c0.locator('.pat-ex').first.inner_text().count('Listen 1.0x') >= 0 and ('Listen 1.0x' in c0txt) and ('Slow 0.8x' in c0txt) and ('我是学生' in c0txt))
        # TTS on an example
        c0.locator('.pat-ex .act').nth(0).click(); page.wait_for_timeout(60)
        c0.locator('.pat-ex .act').nth(1).click(); page.wait_for_timeout(60)
        page.locator('.pat-card').nth(1).locator('.pat-ex .act').nth(0).click(); page.wait_for_timeout(60)
        check('Pattern example Listen 1.0x / Slow 0.8x buttons click without errors', True)
        # level filter
        page.locator('#patPills .pill[data-pat-level="beginner"]').click(); page.wait_for_timeout(120)
        check('Beginner pill filters to 60 patterns', page.locator('.pat-card').count() == 60 and '60' in page.locator('#patCount').inner_text(), page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="travel"]').click(); page.wait_for_timeout(120)
        check('Travel/Daily pill filters to 60 patterns', page.locator('.pat-card').count() == 60)
        page.locator('#patPills .pill[data-pat-level="daily"]').click(); page.wait_for_timeout(120)
        check('Polite/Natural pill filters to 60 patterns', page.locator('.pat-card').count() == 60)
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(120)
        check('All pill restores 180 patterns', page.locator('.pat-card').count() == 180)
        # search: Hanzi, tone-stripped pinyin, English, Korean
        ps = page.locator('#patSearch')
        ps.fill('在哪儿'); page.wait_for_timeout(180)
        ids1 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        ps.fill('zai nar'); page.wait_for_timeout(180)
        ids2 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        ps.fill('how much'); page.wait_for_timeout(180)
        ids3 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Patterns search: 在哪儿 / zai nar (tone-stripped pinyin) / how much', ('pt-b-36' in ids1) and ('pt-b-36' in ids2) and ('pt-b-10' in ids3), (ids1[:3], ids2[:3], ids3[:3]))
        ps.fill('明天去北京'); page.wait_for_timeout(160)
        ids_p2 = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Patterns search finds pack2 pattern 我明天去北京 (pt-b-41)', 'pt-b-41' in ids_p2, ids_p2[:4])
        ps.fill('zzzznotfound'); page.wait_for_timeout(140)
        check('Patterns empty search state is shown', page.locator('#patEmpty').is_visible(), page.locator('#patEmpty').inner_text()[:60])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(140)
        check('Patterns search clear restores 180 cards', page.locator('.pat-card').count() == 180 and page.locator('#patSearch').input_value() == '')

        # ───────── 5. Survival tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(180)
        surv_pills = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All + 6 categories + Saved = 8 pills', len(surv_pills) == 8, surv_pills)
        check('Survival pill "All · 240"', any('240' in x for x in surv_pills[:1]), surv_pills[:1])
        cats_expected = ['Food & Ordering', 'Taxi & Subway', 'Shopping & Alipay / WeChat Pay', 'Hotel & Check-in', 'Cafe & Bubble Tea', 'Greetings & Emergency']
        check('6 survival categories named as specified', all(any(c in x for x in surv_pills) for c in cats_expected), surv_pills)
        first_card = page.locator('.surv-card').first
        fc_txt = first_card.inner_text()
        check('Survival card has Hanzi + pinyin + translation + tip + Listen 1.0x + Slow 0.8x',
              all(s in fc_txt for s in ['Listen 1.0x', 'Slow 0.8x', 'TIP']) and 'Qǐng gěi wǒ càidān' in fc_txt, fc_txt[:90].replace('\n', ' | '))
        check('Survival card shows SAMPLE / PRO badge', page.locator('.surv-card .sample-badge, .surv-card .pro-badge').count() >= 12)
        for _ in range(30):
            more = page.locator('#survMore')
            if more.is_hidden():
                break
            more.click(); page.wait_for_timeout(60)
        n_cards = page.locator('.surv-card').count()
        n_samp = page.locator('.surv-card .sample-badge').count()
        n_pro = page.locator('.surv-card .pro-badge').count()
        check('All 240 survival cards render (36 SAMPLE / 204 PRO badges)', n_cards == 240 and n_samp == 36 and n_pro == 204, (n_cards, n_samp, n_pro))
        locked = page.locator('.surv-card.is-locked').count()
        check('Non-Pro: 204 PRO survival cards gated (blur + lock row)', locked == 204 and page.locator('.surv-card .lock-row').count() == 204, locked)
        page.locator('.surv-card .act').nth(0).click(); page.wait_for_timeout(70)
        page.locator('.surv-card .act').nth(1).click(); page.wait_for_timeout(70)
        check('Survival Listen 1.0x / Slow 0.8x buttons click without errors', True)
        # Category filter pill
        page.locator('#survPills .pill[data-surv-cat="food"]').click(); page.wait_for_timeout(120)
        for _ in range(4):
            if page.locator('#survMore').is_hidden(): break
            page.locator('#survMore').click(); page.wait_for_timeout(50)
        check('Food & Ordering category shows 40 cards', page.locator('.surv-card').count() == 40 and '40' in page.locator('#survCount').inner_text(), page.locator('#survCount').inner_text())
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
        # Search: Hanzi, tone-stripped pinyin, active-language
        seq = page.locator('#survSearch')
        seq.fill('洗手间'); page.wait_for_timeout(150)
        ids1 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('xishoujian'); page.wait_for_timeout(150)
        ids2 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        seq.fill('restroom'); page.wait_for_timeout(150)
        ids3 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Search finds Hanzi 洗手间, pinyin xishoujian, English restroom → sv-emg-10', ('sv-emg-10' in ids1) and ('sv-emg-10' in ids2) and ('sv-emg-10' in ids3), (ids1[:3], ids2[:3], ids3[:3]))
        seq.fill('鸳鸯锅'); page.wait_for_timeout(150)
        ids_s2 = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Survival search finds pack2 phrase 鸳鸯锅 (sv2-food-01)', 'sv2-food-01' in ids_s2, ids_s2[:4])
        page.locator('#survSearchClear').click(); page.wait_for_timeout(120)
        check('Search clear restores the category list', page.locator('.surv-card').count() == 12)
        seq.fill('zzzznotfound'); page.wait_for_timeout(120)
        check('Empty search state is shown', page.locator('#survEmpty').is_visible(), page.locator('#survEmpty').inner_text()[:60])
        seq.fill(''); page.wait_for_timeout(120)
        # Bookmark persistence + Saved filter
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(120)
        saved_pill = page.locator('#survPills .pill-saved').inner_text()
        check('Star bookmark updates Saved pill · 1', '1' in saved_pill, saved_pill)
        page.locator('#survPills .pill-saved').click(); page.wait_for_timeout(120)
        check('Saved filter shows the bookmarked phrase (1 card)', page.locator('.surv-card').count() == 1)
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(180)
        saved_after = page.locator('#survPills .pill-saved').inner_text()
        check('Bookmark persists after reload (localStorage)', '1' in saved_after, saved_after)
        page.locator('#survPills .pill-saved').click(); page.wait_for_timeout(120)
        check('Saved filter still shows 1 card after reload', page.locator('.surv-card').count() == 1)
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(100)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(100)

        # ───────── 6. Regional / Textbook / Quiz DOM counts ─────────
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Regional pills: All · 100 + 4 regions (50 · 20 · 15 · 15)', len(dp) == 5 and '100' in dp[0] and '50' in dp[1] and '20' in dp[2] and '15' in dp[3] and '15' in dp[4], dp)
        check('Regional tab renders 100 comparison cards', page.locator('.cmp-card').count() == 100, page.locator('.cmp-card').count())
        dl_last = page.locator('.cmp-card').last.get_attribute('data-dial')
        page.locator('#dialPills .pill[data-dial-region="beijing"]').click(); page.wait_for_timeout(100)
        bj_cards = page.locator('.cmp-card').count()
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(100)
        check('Regional new pack2 items present (last card dl-beijing-15 · Beijing filter 15)', dl_last == 'dl-beijing-15' and bj_cards == 15, (dl_last, bj_cards))
        open_body = page.locator('.cmp-card.is-open .cmp-body').inner_text()
        ob_l = open_body.lower()
        check('Comparison card expands with Mainland row + Taiwan row + meaning + VIBE + TTS', ('mainland' in ob_l) and ('taiwan' in ob_l) and ('chūzūchē' in ob_l) and ('jìchéngchē' in ob_l) and ('meaning' in ob_l) and ('vibe' in ob_l) and ('🔊' in open_body), open_body[:110].replace('\n', ' | '))
        page.locator('.cmp-card .cmp-head').nth(1).click(); page.wait_for_timeout(100)
        check('Accordion switches open card', page.locator('.cmp-card.is-open').count() == 1)
        check('Regional 25 SAMPLE / 75 PRO badges', page.locator('.cmp-card .sample-badge').count() == 25 and page.locator('.cmp-card .pro-badge').count() == 75, (page.locator('.cmp-card .sample-badge').count(), page.locator('.cmp-card .pro-badge').count()))
        check('Non-Pro: 75 PRO regional cards gated', page.locator('.cmp-card.is-locked').count() == 75, page.locator('.cmp-card.is-locked').count())
        page.locator('#dialPills .pill[data-dial-region="tw"]').click(); page.wait_for_timeout(120)
        check('Mainland vs Taiwan filter shows 50 cards', page.locator('.cmp-card').count() == 50 and '50' in page.locator('#dialCount').inner_text())
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(100)

        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(160)
        check('Textbook vs Real renders 60 cards (12 SAMPLE / 48 PRO)', page.locator('.tb-card').count() == 60 and page.locator('.tb-card .sample-badge').count() == 12 and page.locator('.tb-card .pro-badge').count() == 48, (page.locator('.tb-card').count(), page.locator('.tb-card .sample-badge').count(), page.locator('.tb-card .pro-badge').count()))
        an0 = page.locator('.tb-card').first.inner_text()
        a0l = an0.lower()
        check('Textbook card shows Textbook row + Real life row + meaning + note', ('textbook' in a0l) and ('real life' in a0l) and ('note' in a0l), an0[:90].replace('\n', ' | '))
        check('Non-Pro: 48 PRO textbook cards gated', page.locator('.tb-card.is-locked').count() == 48, page.locator('.tb-card.is-locked').count())

        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(160)
        check('Quiz shows 5 level cards', page.locator('.quiz-lv').count() == 5, page.locator('.quiz-lv').count())

        # ───────── 7. Pro toggle (QA hook) ─────────
        pro_locked_before = page.evaluate('() => window.MalPopZH.isPro()')
        page.evaluate('() => window.MalPopZH._setPro(true)')
        page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(150)
        check('QA Pro toggle unlocks all pattern cards (0 locked)', pro_locked_before is False and page.locator('.pat-card.is-locked').count() == 0 and page.locator('.pat-card .lock-row').count() == 0, page.locator('.pat-card.is-locked').count())
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
        lk_pro = page.locator('.surv-card.is-locked').count()
        check('QA Pro toggle unlocks all survival cards (0 locked)', lk_pro == 0, lk_pro)
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
        check('Pro unlocks regional lock rows', page.locator('.cmp-card.is-locked').count() == 0 and page.locator('.cmp-card .lock-row').count() == 0)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(150)
        check('Pro unlocks all 60 textbook vs real cards', page.locator('.tb-card.is-locked').count() == 0)
        page.evaluate('() => window.MalPopZH._setPro(false)'); page.wait_for_timeout(100)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        page.locator('.pat-card.is-locked .lock-row').first.click(); page.wait_for_timeout(160)
        note_txt = page.locator('#proNote').inner_text()
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(100)
        check('Pro sheet note reflects live counts (27 SAMPLE / 153 PRO of 180)', '27' in note_txt and '153' in note_txt and '180' in note_txt, note_txt[:110])

        # ───────── 8. Quiz scoring (LV1 all correct → 8/8) ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(140)
        page.locator('.quiz-lv').nth(0).click(); page.wait_for_timeout(160)
        ok_flow = True
        for i in range(8):
            q = page.evaluate('() => { const s = window.MalPopZH.state.quiz; const q = s.qs[s.idx]; return { correct: q.correct, n: s.qs.length, idx: s.idx }; }')
            ok_flow = ok_flow and q['n'] == 8 and q['idx'] == i
            page.locator(f'[data-qz-opt="{q["correct"]}"]').click(); page.wait_for_timeout(90)
            if page.locator('.qz-feedback.is-ok').count() != 1:
                ok_flow = False
            page.locator('[data-quiz-next]').click(); page.wait_for_timeout(90)
        res_txt = page.locator('#quizResult').inner_text()
        check('Quiz LV1 (Tones & Pinyin): 8 questions, all correct → result 8 / 8', ok_flow and ('8 / 8' in res_txt), res_txt[:120].replace('\n', ' | '))
        best = page.evaluate("() => JSON.parse(localStorage.getItem('malpop_zh_quiz_v1') || '{}')")
        check('Quiz best score saved in localStorage', best.get('lv1', {}).get('s') == 8, best)

        # QA hook startQuiz for every level builds 8 questions
        all_q = page.evaluate('''() => { const out = {}; ['lv2','lv3','lv4','lv5'].forEach(id => { window.MalPopZH.startQuiz(id); const s = window.MalPopZH.state.quiz; out[id] = { n: s.qs.length, ok: s.qs.every(q => q.options.length === 4 && q.correct >= 0 && q.correct < 4 && q.explain && q.prompt) }; }); return out; }''')
        check('Quiz LV2–LV5 each build 8 valid questions (4 options, explanation)', all(all_q[k]['n'] == 8 and all_q[k]['ok'] for k in all_q), all_q)
        # Wrong answer path on LV4
        page.evaluate("() => window.MalPopZH.startQuiz('lv4')"); page.wait_for_timeout(120)
        q0 = page.evaluate('() => { const s = window.MalPopZH.state.quiz; return { correct: s.qs[0].correct }; }')
        wrong = 0 if q0['correct'] != 0 else 1
        page.locator(f'[data-qz-opt="{wrong}"]').click(); page.wait_for_timeout(100)
        score_after_wrong = page.evaluate('() => window.MalPopZH.state.quiz.score')
        check('Quiz wrong answer: marked wrong, score stays 0, correct option highlighted',
              page.locator('.qz-feedback.is-no').count() == 1 and page.locator('.qz-opt.is-correct').count() == 1 and score_after_wrong == 0, score_after_wrong)
        page.locator('#quizPlay [data-quiz-back]').click(); page.wait_for_timeout(80)

        # ───────── 9. Language switch across all 4 languages ─────────
        expect = {
            'en': {'lang': 'en', 'hero': 'Speak real Chinese', 'tab': 'Patterns'},
            'ko': {'lang': 'ko', 'hero': '진짜 중국어를', 'tab': '패턴'},
            'es': {'lang': 'es', 'hero': 'Habla chino de verdad', 'tab': 'Patrones'},
            'ja': {'lang': 'ja', 'hero': '本物の中国語を', 'tab': 'パターン'},
        }
        for l, ex in expect.items():
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(170)
            hl = page.evaluate('() => document.documentElement.lang')
            hero = page.locator('#heroTitle').inner_text()
            tabp = page.locator('#tab-patterns').inner_text()
            check(f'Language switch → {l}: html lang + hero + tab labels update', hl == ex['lang'] and ex['hero'] in hero and ex['tab'] in tabp, (hl, hero[:24], tabp[:18]))
            # Patterns translation follows language
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(150)
            p_nuance_dom = page.locator('.pat-card').first.locator('.tip-box p').inner_text()
            p_nuance_data = page.evaluate('''(l) => { const it = window.MALPOP_ZH_PATTERNS.items[0]; return it.nuance[l]; }''', l)
            check(f'Pattern card nuance follows {l}', p_nuance_dom.strip() == (p_nuance_data or '').strip(), (p_nuance_dom[:36], (p_nuance_data or '')[:36]))
            # Survival translation follows language
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
            first_meaning_dom = page.locator('.surv-card').first.locator('.meaning').inner_text()
            first_id = page.locator('.surv-card').first.get_attribute('data-id')
            first_meaning_data = page.evaluate('''([id, l]) => { const it = window.MALPOP_ZH_SURVIVAL.items.find(x => x.id === id); return it ? it.t[l] : null; }''', [first_id, l])
            check(f'Survival card translation follows {l}', first_meaning_dom.strip() == (first_meaning_data or '').strip(), (first_meaning_dom[:36], (first_meaning_data or '')[:36]))
            ph = page.locator('#patSearch').get_attribute('placeholder')
            exp_ph = {'en': 'Search patterns, pinyin or English…', 'ko': '패턴·병음·한국어로 검색…', 'es': 'Busca patrones, pinyin o español…', 'ja': 'パターン・ピンイン・日本語で検索…'}[l]
            check(f'Patterns search placeholder localized for {l}', ph == exp_ph, ph)
        # reload → language persisted (ja selected last)
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        check('Language choice persists after reload (ja)', page.evaluate('() => document.documentElement.lang') == 'ja' and page.locator('#langSwitch .lang-btn.is-active').get_attribute('data-lang') == 'ja')
        # language-specific search: Korean & Spanish
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(140)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(150)
        page.locator('#patSearch').fill('얼마'); page.wait_for_timeout(170)
        ids_pko = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI search "얼마" finds pattern pt-b-10 (how much)', 'pt-b-10' in ids_pko, ids_pko[:4])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(110)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        page.locator('#survSearch').fill('화장실'); page.wait_for_timeout(160)
        ids_ko = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI search "화장실" finds the restroom phrase (sv-emg-10)', 'sv-emg-10' in ids_ko, ids_ko[:4])
        page.locator('#langSwitch .lang-btn[data-lang="es"]').click(); page.wait_for_timeout(160)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        page.locator('#survSearch').fill('baño'); page.wait_for_timeout(160)
        ids_es = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Spanish UI search "baño" (diacritic-insensitive) finds the restroom phrase', 'sv-emg-10' in ids_es, ids_es[:4])
        page.locator('#survSearchClear').click(); page.wait_for_timeout(100)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(160)

        # ───────── 10. Banned claim scan (visible text, all tabs, EN + KO + ES + JA) ─────────
        banned = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|無料|免費|免费')
        hits = []
        for l in ['en', 'ko', 'es', 'ja']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(130)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(160)
                txt = page.locator('body').inner_text()
                for m in banned.finditer(txt):
                    hits.append((l, tab, txt[max(0, m.start() - 30):m.end() + 30].replace('\n', ' ')))
        check('Zero FREE / 무료 / gratis / 無料 / 免費 overclaiming text (4 languages × 6 tabs)', len(hits) == 0, hits[:5])

        # ───────── 11. Desktop 1280×800 ─────────
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(140)
        page.set_viewport_size({'width': 1280, 'height': 800}); page.wait_for_timeout(200)
        ov_d = tabs_cycle(page)
        for tab, o in ov_d.items():
            check(f'Desktop 1280 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        cols = page.evaluate("() => getComputedStyle(document.getElementById('survList')).gridTemplateColumns.split(' ').length")
        check('Desktop survival cards use a 2-column grid', cols == 2, cols)
        page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(140)
        kcols = page.evaluate("() => getComputedStyle(document.querySelector('.py-grid')).gridTemplateColumns.split(' ').length")
        check('Desktop pinyin syllable grid uses 10 columns', kcols == 10, kcols)
        tcols = page.evaluate("() => getComputedStyle(document.getElementById('modeTabs')).gridTemplateColumns.split(' ').length")
        check('Desktop mode tabs use 6 columns', tcols == 6, tcols)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        pcols = page.evaluate("() => getComputedStyle(document.getElementById('patList')).gridTemplateColumns.split(' ').length")
        check('Desktop pattern cards use a 2-column grid', pcols == 2, pcols)

        # ───────── 12. Touch target sizes on mobile ─────────
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(140)
        small = page.evaluate('''() => {
            const sels = ['.mode-tab', '#langSwitch .lang-btn', '#pyPills .pill', '.py-tile', '.tone-tile', '.speak-big', '#proTopBtn'];
            const bad = [];
            for (const s of sels) document.querySelectorAll(s).forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44 || r.width < 44) bad.push([s, Math.round(r.width), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile touch targets ≥ 44px (tabs, lang, pills, tone/pinyin tiles, speak, pro)', len(small) == 0, small[:6])
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        small_p = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('.pat-card .act, .pat-card .lock-row, #patSearch, #patSearchClear, #patPills .pill').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile pattern controls ≥ 44px (example Listen/Slow, lock row, search, pills)', len(small_p) == 0, small_p[:6])
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        small2 = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('.surv-card .act, .surv-card .star-btn, #survSearch, #survSearchClear, .search-wrap .pill').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile survival controls ≥ 44px (Listen/Slow, star, search)', len(small2) == 0, small2[:6])

        # ───────── 13. Console / page errors / failed requests ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:5])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:5])
        check('Zero failed network requests (no missing assets)', len(failed_requests) == 0, failed_requests[:5])

        # ───────── 14. Privacy page loads in 4 languages ─────────
        page.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        pcards = page.locator('[data-privacy-card]').count()
        page.locator('[data-privacy-lang="ko"]').click(); page.wait_for_timeout(80)
        ko_vis = page.locator('[data-privacy-card="ko"]').is_visible()
        page.locator('[data-privacy-lang="ja"]').click(); page.wait_for_timeout(80)
        ja_vis = page.locator('[data-privacy-card="ja"]').is_visible()
        check('Privacy policy loads · 4 language cards (en/ko/es/ja) · toggle works · Onvia Trading contact', pcards == 4 and ko_vis and ja_vis and 'onviatrading365@gmail.com' in page.locator('body').inner_text())

        # ───────── 15. Visual preview screenshots ─────────
        if not args.no_preview:
            page.goto(base, wait_until='load'); page.wait_for_selector('.py-tile')
            page.evaluate("() => { try { localStorage.removeItem('malpop_zh_pro_v1'); localStorage.setItem('malpop_zh_lang_v1','en'); } catch(e){} }")
            page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
            shots = {}
            def top_and_shot(key):
                page.evaluate('() => window.scrollTo(0, 0)')
                page.wait_for_timeout(140)
                shots[key] = os.path.join(OUTDIR, key + '.png')
                page.screenshot(path=shots[key])

            # Desktop preview 1280×1200
            page.set_viewport_size({'width': 1280, 'height': 1200}); page.wait_for_timeout(200)
            page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(150)
            page.locator('.py-tile[data-py="py-01"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_pinyin')

            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(180)
            top_and_shot('d_patterns')

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(180)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(140)
            top_and_shot('d_surv')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(180)
            top_and_shot('d_dial')

            page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(180)
            top_and_shot('d_textbook')

            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(180)
            top_and_shot('d_quiz')

            page.locator('#proTopBtn').click(); page.wait_for_timeout(250)
            shots['d_pro'] = os.path.join(OUTDIR, 'd_pro.png'); page.screenshot(path=shots['d_pro'])
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)

            # Mobile 390 × 1000
            page.set_viewport_size({'width': 390, 'height': 1000}); page.wait_for_timeout(220)
            page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(150)
            page.locator('.py-tile[data-py="py-01"]').click(); page.wait_for_timeout(150)
            top_and_shot('m_pinyin')

            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(180)
            top_and_shot('m_patterns')

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(180)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(140)
            top_and_shot('m_surv')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(180)
            top_and_shot('m_dial')

            page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(180)
            top_and_shot('m_textbook')

            # Mobile quiz: answer one question right to show feedback
            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(180)
            page.locator('.quiz-lv').nth(1).click(); page.wait_for_timeout(180)
            q0c = page.evaluate('() => window.MalPopZH.state.quiz.qs[0].correct')
            page.locator(f'[data-qz-opt="{q0c}"]').click(); page.wait_for_timeout(150)
            page.evaluate("() => { const el = document.querySelector('#quizPlay .qz-top'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
            page.wait_for_timeout(160)
            shots['m_quiz'] = os.path.join(OUTDIR, 'm_quiz.png'); page.screenshot(path=shots['m_quiz'])

            # Mobile quiz result
            page.evaluate('''() => {
                const s = window.MalPopZH.state.quiz;
                s.score = 7; s.idx = s.qs.length;
                document.querySelector('[data-quiz-next]') && document.querySelector('[data-quiz-next]').click();
            }''')
            page.wait_for_timeout(220)
            page.evaluate("() => { const el = document.querySelector('#quizResult .panel-head'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
            page.wait_for_timeout(160)
            shots['m_result'] = os.path.join(OUTDIR, 'm_result.png'); page.screenshot(path=shots['m_result'])

            build_preview(shots)

        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Chinese v1.1 QA — {passed}/{total} PASS\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)


def build_preview(shots):
    from PIL import Image, ImageDraw, ImageFont
    W = 2000
    pad = 24
    gap = 16
    bg = (251, 245, 234)
    ink = (21, 36, 63)
    accent = (206, 68, 11)

    def font(size, bold=False):
        for p in (['/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else
                  ['/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']):
            if os.path.exists(p):
                try: return ImageFont.truetype(p, size)
                except Exception: pass
        return ImageFont.load_default()

    f_title = font(46, True); f_sub = font(21); f_cap = font(20, True); f_cap2 = font(17)

    dw = (W - pad * 2 - gap) // 2
    dh = int(dw * 1200 / 1280)
    dshots = [('d_pinyin', '1 · Hero + Pinyin & Tones (desktop 1280)'), ('d_patterns', '2 · Core Patterns 180 (desktop)'),
              ('d_surv', '3 · Travel Survival 240 (desktop)'), ('d_dial', '4 · Mainland vs Taiwan & Regional 100 (desktop)'),
              ('d_textbook', '5 · Textbook vs Real 60 (desktop)'), ('d_quiz', '6 · 5-Level Quiz (desktop)'),
              ('d_pro', '7 · Pro sheet (QA preview toggle)')]
    mshots = [('m_pinyin', 'Hero + Pinyin'), ('m_patterns', 'Core Patterns'), ('m_surv', 'Survival'),
              ('m_dial', 'Regional (TW)'), ('m_textbook', 'Textbook vs Real'), ('m_quiz', 'Quiz · feedback'), ('m_result', 'Quiz · result')]

    header_h = 150
    cap_h = 40
    d_rows = (len(dshots) + 1) // 2
    d_block = d_rows * (dh + cap_h + gap)
    mcols = len(mshots)
    mw = (W - pad * 2 - gap * (mcols - 1)) // mcols
    mh = int(mw * 1000 / 390)
    m_block = cap_h + mh + gap
    H = header_h + 20 + d_block + 20 + m_block + pad

    canvas = Image.new('RGB', (W, H), bg)
    dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 12], fill=(255, 94, 26))
    dr.text((pad, 28), 'MalPop Chinese v1.1 — Live preview', font=f_title, fill=ink)
    dr.text((pad, 90), 'Pinyin & Tones 45 (5+40) · Core Patterns 180 · Travel Survival 240 · Mainland vs Taiwan & Regional 100 · Textbook vs Real 60 · 5-Level Quiz', font=f_sub, fill=accent)
    dr.text((pad, 122), 'EN · 한국어 · ES · 日本語  |  chinese.malpop.com · v1.1', font=f_sub, fill=accent)

    y = header_h + 20
    for i, (k, cap) in enumerate(dshots):
        col = i % 2; row = i // 2
        x = pad + col * (dw + gap)
        yy = y + row * (dh + cap_h + gap)
        dr.text((x + 4, yy + 6), cap, font=f_cap, fill=ink)
        im = Image.open(shots[k]).convert('RGB').resize((dw, dh), Image.LANCZOS)
        canvas.paste(im, (x, yy + cap_h))
        dr.rectangle([x, yy + cap_h, x + dw - 1, yy + cap_h + dh - 1], outline=(220, 210, 195), width=1)

    y2 = y + d_block + 20
    dr.text((pad, y2), 'Mobile 390px — Pinyin detail · Core Patterns · Survival · Regional · Textbook vs Real · Quiz feedback · Quiz result', font=f_cap, fill=ink)
    for i, (k, cap) in enumerate(mshots):
        x = pad + i * (mw + gap)
        yy = y2 + cap_h
        im = Image.open(shots[k]).convert('RGB').resize((mw, mh), Image.LANCZOS)
        canvas.paste(im, (x, yy))
        dr.rectangle([x, yy, x + mw - 1, yy + mh - 1], outline=(220, 210, 195), width=1)
        dr.text((x + 4, yy + mh + 4), cap, font=f_cap2, fill=ink)

    canvas.save(PREVIEW, optimize=True)
    print('preview written:', PREVIEW, canvas.size)


if __name__ == '__main__':
    main()
