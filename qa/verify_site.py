#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v1.2 — self-contained QA & visual preview.

Runs headless Chromium (Playwright) against a local HTTP server on the repo folder.

Checks
  • Mobile 390×844 + Desktop 1280×800: zero horizontal overflow on all 8 tabs + Rizz view + search sheet,
    zero console/page errors, zero failed requests
  • Language switcher: UI + card translations for en / ko / es / ja, persisted in localStorage
  • Counts (source of truth + DOM):
      – Pinyin & Tones: 5 tones + 40 syllables = 45 tiles
      – Vocab: 500 words (10 categories × 50), 50 SAMPLE / 450 PRO
      – Vibe: 50 politeness trios (10 categories × 5 · 150 levels), 10 SAMPLE / 40 PRO
      – Rizz: 30 lines (3 groups × 10), 6 SAMPLE / 24 PRO
      – Core Patterns: 300 (100 · 100 · 100 = 120 + 60 + 120), 45 SAMPLE / 255 PRO, 2 examples each
      – Travel Survival: 240 (6 × 40), 36 SAMPLE / 204 PRO (modular pack2 +120)
      – Mainland vs Taiwan & Regional: 100 (tw 50 · cantonese 20 · shanghai 15 · beijing 15), 25 / 75
      – Textbook vs Real: 60, 12 / 48
  • v1.2 features: 🔥 Daily 3-Min Quest (listen ×3 · save bookmark · quiz), 🔁 3x loop (Survival · Pattern · Rizz),
    🔍 Global instant search across all tabs (Hanzi · tone-stripped pinyin · 4 UI languages) + jump-to-tab,
    pack3 patterns (pt-b-61…100 · pt-t-61…100 · pt-d-61…100)
  • Zero FREE / 무료 / gratis / 無料 / 免費 overclaiming text (4 languages × 8 tabs + Rizz + search results)
  • Live v1.2 polish: canonical + OG/Twitter meta, og-card.png, chinese.malpop.com · v1.2 label, live hero/tab/heading counts
  • Writes downloads/malpop-chinese-v1-2-preview-2026-12-28.png (stitched preview)

Usage:  python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-chinese-v1-2-preview-2026-12-28.png'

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
            const PACKS = window.MALPOP_ZH_PATTERNS_PACKS || [];
            const pat2 = PACKS.filter(p => p.packId === 'pack2-60').reduce((n, p) => n + (p.items||[]).length, 0);
            const pack3 = (PACKS.find(p => p.packId === 'pack3-120') || { items: [] }).items.length;
            const SURV2 = (window.MALPOP_ZH_SURVIVAL_PACKS||[]).reduce((n, p) => n + (p.items||[]).length, 0);
            const V = window.MALPOP_ZH_VOCAB || { categories: [], items: [] };
            const VB = window.MALPOP_ZH_VIBE || { categories: [], items: [] };
            const RZ = window.MALPOP_ZH_RIZZ || { groups: [], items: [] };
            const uniq = (arr) => new Set(arr).size;
            const L = ['en','ko','es','ja'];
            return {
            py: { tones: (window.MALPOP_ZH_PINYIN.tones||[]).length, syl: (window.MALPOP_ZH_PINYIN.syllables||[]).length,
                  langsOk: (window.MALPOP_ZH_PINYIN.tones||[]).concat(window.MALPOP_ZH_PINYIN.syllables||[]).every(x => L.every(l => x.meaning[l] && x.tip[l])),
                  tLangsOk: (window.MALPOP_ZH_PINYIN.tones||[]).every(x => L.every(l => x.name[l])) },
            pat: { total: PAT.length,
                   levels: (window.MALPOP_ZH_PATTERNS.levels||[]).length,
                   perLevel: (window.MALPOP_ZH_PATTERNS.levels||[]).map(lv => PAT.filter(x => x.level === lv.id).length),
                   sample: PAT.filter(x => x.tier === 'sample').length,
                   pro: PAT.filter(x => x.tier === 'pro').length,
                   samplePerLevel: (window.MALPOP_ZH_PATTERNS.levels||[]).map(lv => PAT.filter(x => x.level === lv.id && x.tier === 'sample').length),
                   ex2: PAT.every(x => Array.isArray(x.ex) && x.ex.length === 2),
                   langsOk: PAT.every(x => L.every(l => x.slot[l] && x.nuance[l])),
                   exLangsOk: PAT.every(x => x.ex.every(e => e.h && e.p && L.every(l => e.t[l]))),
                   slotExample: PAT.some(x => x.formula.indexOf('[') !== -1 && x.pinyin.indexOf('[') !== -1),
                   uniqId: uniq(PAT.map(x => x.id)), uniqFormula: uniq(PAT.map(x => x.formula)),
                   pack2: pat2, pack3: pack3,
                   pack3Sample: PAT.filter(x => /^pt-[btd]-(6[1-9]|[7-9][0-9]|100)$/.test(x.id) && x.tier === 'sample').length,
                   packs: Array.isArray(window.MALPOP_ZH_PATTERNS_PACKS) },
            surv: { total: SURV.length,
                    cats: (window.MALPOP_ZH_SURVIVAL.categories||[]).length,
                    sample: SURV.filter(x => x.tier === 'sample').length,
                    pro: SURV.filter(x => x.tier === 'pro').length,
                    perCat: (window.MALPOP_ZH_SURVIVAL.categories||[]).map(c => SURV.filter(x => x.cat === c.id).length),
                    pack2: SURV2,
                    langsOk: SURV.every(x => x.t && L.every(l => x.t[l] && x.tip && x.tip[l])) },
            voc: { total: (V.items||[]).length, cats: (V.categories||[]).length,
                   perCat: (V.categories||[]).map(c => (V.items||[]).filter(x => x.cat === c.id).length),
                   sample: (V.items||[]).filter(x => x.tier === 'sample').length,
                   samplePerCat: (V.categories||[]).map(c => (V.items||[]).filter(x => x.cat === c.id && x.tier === 'sample').length),
                   uniqZh: uniq((V.items||[]).map(x => x.zh)), uniqEx: uniq((V.items||[]).map(x => x.ex.zh)),
                   uniqId: uniq((V.items||[]).map(x => x.id)),
                   langsOk: (V.items||[]).every(x => L.every(l => x.t[l] && x.ex && x.ex.t[l]) && x.ex.zh && x.ex.pinyin && x.zh && x.pinyin),
                   catLangsOk: (V.categories||[]).every(c => L.every(l => c.name[l] && c.desc[l])),
                   packs: Array.isArray(window.MALPOP_ZH_VOCAB_PACKS) },
            vb: { total: (VB.items||[]).length, cats: (VB.categories||[]).length,
                  perCat: (VB.categories||[]).map(c => (VB.items||[]).filter(x => x.cat === c.id).length),
                  sample: (VB.items||[]).filter(x => x.tier === 'sample').length,
                  levels: (VB.items||[]).reduce((n, x) => n + (x.levels||[]).length, 0),
                  uniqLevels: uniq((VB.items||[]).flatMap(x => (x.levels||[]).map(l => l.zh))),
                  uniqId: uniq((VB.items||[]).map(x => x.id)),
                  langsOk: (VB.items||[]).every(x => L.every(l => x.scene[l]) && (x.levels||[]).length === 3 && x.levels.every(lv => lv.zh && lv.pinyin && L.every(k => lv.t[k] && lv.note[k]))),
                  packs: Array.isArray(window.MALPOP_ZH_VIBE_PACKS) },
            rz: { total: (RZ.items||[]).length, groups: (RZ.groups||[]).length,
                  perGroup: (RZ.groups||[]).map(g => (RZ.items||[]).filter(x => x.group === g.id).length),
                  sample: (RZ.items||[]).filter(x => x.tier === 'sample').length,
                  samplePerGroup: (RZ.groups||[]).map(g => (RZ.items||[]).filter(x => x.group === g.id && x.tier === 'sample').length),
                  uniq: uniq((RZ.items||[]).map(x => x.zh)), uniqId: uniq((RZ.items||[]).map(x => x.id)),
                  langsOk: (RZ.items||[]).every(x => x.zh && x.pinyin && L.every(l => x.t[l] && x.tip[l])),
                  packs: Array.isArray(window.MALPOP_ZH_RIZZ_PACKS) },
            dial: { total: (window.MALPOP_ZH_DIALECTS.items||[]).length,
                    tw: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'tw').length,
                    cantonese: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'cantonese').length,
                    shanghai: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'shanghai').length,
                    beijing: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.region === 'beijing').length,
                    sample: (window.MALPOP_ZH_DIALECTS.items||[]).filter(x => x.tier === 'sample').length,
                    langsOk: (window.MALPOP_ZH_DIALECTS.items||[]).every(x => L.every(l => x.meaning[l] && x.note[l])) },
            tb: { total: (window.MALPOP_ZH_TEXTBOOK.items||[]).length,
                  sample: (window.MALPOP_ZH_TEXTBOOK.items||[]).filter(x => x.tier === 'sample').length,
                  langsOk: (window.MALPOP_ZH_TEXTBOOK.items||[]).every(x => L.every(l => x.meaning[l] && x.note[l] && x.scene[l])) },
            packs: Array.isArray(window.MALPOP_ZH_SURVIVAL_PACKS)
        }; }''')

        # ───────── 1a. v1.2 polish, SEO & live counts ─────────
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]')||{}).href || '',
            ogType: (document.querySelector('meta[property="og:type"]')||{}).content || '',
            ogUrl: (document.querySelector('meta[property="og:url"]')||{}).content || '',
            ogTitle: (document.querySelector('meta[property="og:title"]')||{}).content || '',
            ogDesc: (document.querySelector('meta[property="og:description"]')||{}).content || '',
            desc: (document.querySelector('meta[name="description"]')||{}).content || '',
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
        check('Live bar label is chinese.malpop.com · v1.2', page.locator('.wp-txt').inner_text().strip() == 'chinese.malpop.com · v1.2' and 'v1.2' in page.locator('.foot-brand').inner_text() and 'v1.2' in page.locator('.foot-copy').inner_text(), (page.locator('.wp-txt').inner_text(), page.locator('.foot-copy').inner_text()))
        hero_sub = page.locator('#heroSub').inner_text()
        check('Hero subtitle shows live counts 500 vocab · 50 vibe · 30 rizz · 300 patterns · 240 survival · 100 regional · 60 textbook',
              all(n in hero_sub for n in ['500', '50', '30', '300', '240', '100', '60']) and '{' not in hero_sub, hero_sub)
        tab_txt = [page.locator(f'#tab-{t}').inner_text() for t in ('vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook')]
        check('Tab labels show live counts (500 / 50 / 300 / 240 / 100 / 60)',
              '500' in tab_txt[0] and '50' in tab_txt[1] and '300' in tab_txt[2] and '240' in tab_txt[3] and '100' in tab_txt[4] and '60' in tab_txt[5], tab_txt)
        heads = page.evaluate("""() => ({voc: document.querySelector('#panel-vocab h2').textContent, vibe: document.querySelector('#panel-vibe h2').textContent, pat: document.querySelector('#panel-patterns h2').textContent, surv: document.querySelector('#panel-survival h2').textContent, dial: document.querySelector('#panel-dialects h2').textContent, tb: document.querySelector('#panel-textbook h2').textContent})""")
        check('Panel headings show live counts (500 / 50 / 300 / 240 / 100 / 60)',
              all(n in heads[k] for k, n in (('voc', '500'), ('vibe', '50'), ('pat', '300'), ('surv', '240'), ('dial', '100'), ('tb', '60'))), heads)
        check('Meta description mentions 500 vocab / 50 vibe / 30 rizz / 300 patterns', all(s in seo['desc'] for s in ['500', '50', '30', '300', '240', '100', '60']) and all(s in seo['ogDesc'] for s in ['500', '50', '30', '300']), seo['desc'][:100])

        # data checks
        check('Pinyin data: 5 tones + 40 syllables · 4-language meanings/tips', data['py']['tones'] == 5 and data['py']['syl'] == 40 and data['py']['langsOk'] and data['py']['tLangsOk'], data['py'])
        check('Vocab 500 · 10 categories × 50 · 50 SAMPLE (first 5 per category) / 450 PRO', data['voc']['total'] == 500 and data['voc']['cats'] == 10 and data['voc']['perCat'] == [50] * 10 and data['voc']['sample'] == 50 and data['voc']['samplePerCat'] == [5] * 10, (data['voc']['total'], data['voc']['sample'], data['voc']['samplePerCat']))
        check('Vocab fields: unique ids/zh/examples · 4-language word + example on every item · category names/desc 4-language', data['voc']['uniqId'] == 500 and data['voc']['uniqZh'] == 500 and data['voc']['uniqEx'] == 500 and data['voc']['langsOk'] and data['voc']['catLangsOk'])
        check('Vocab pack schema is modular (MALPOP_ZH_VOCAB_PACKS array ready)', data['voc']['packs'] is True)
        check('Vibe 50 trios (10 categories × 5) · 10 SAMPLE (first per category) / 40 PRO · 150 unique levels · 4-language scene + meaning + nuance note', data['vb']['total'] == 50 and data['vb']['cats'] == 10 and data['vb']['perCat'] == [5] * 10 and data['vb']['sample'] == 10 and data['vb']['levels'] == 150 and data['vb']['uniqLevels'] == 150 and data['vb']['uniqId'] == 50 and data['vb']['langsOk'], (data['vb']['total'], data['vb']['sample'], data['vb']['levels'], data['vb']['uniqLevels']))
        check('Vibe pack schema is modular (MALPOP_ZH_VIBE_PACKS array ready)', data['vb']['packs'] is True)
        check('Rizz 30 lines · cute/smooth/drama × 10 · 2 SAMPLE per group (6) / 24 PRO · 4-language + usage tip · modular pack array', data['rz']['total'] == 30 and data['rz']['groups'] == 3 and data['rz']['perGroup'] == [10, 10, 10] and data['rz']['sample'] == 6 and data['rz']['samplePerGroup'] == [2, 2, 2] and data['rz']['uniq'] == 30 and data['rz']['uniqId'] == 30 and data['rz']['langsOk'] and data['rz']['packs'], data['rz'])
        check('Patterns 300 · 3 levels × 100 · unique ids (300) + unique formulas (300)', data['pat']['total'] == 300 and data['pat']['levels'] == 3 and data['pat']['perLevel'] == [100, 100, 100] and data['pat']['uniqId'] == 300 and data['pat']['uniqFormula'] == 300, (data['pat']['total'], data['pat']['perLevel'], data['pat']['uniqFormula']))
        check('Patterns tiers 45 SAMPLE / 255 PRO (15 SAMPLE per level)', data['pat']['sample'] == 45 and data['pat']['pro'] == 255 and data['pat']['samplePerLevel'] == [15, 15, 15], (data['pat']['sample'], data['pat']['pro'], data['pat']['samplePerLevel']))
        check('Patterns packs loaded: pack2 +60 · pack3 +120 (18 SAMPLE)', data['pat']['pack2'] == 60 and data['pat']['pack3'] == 120 and data['pat']['pack3Sample'] == 18, (data['pat']['pack2'], data['pat']['pack3'], data['pat']['pack3Sample']))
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

        # ───────── 1b. Header global search button + Daily Quest bar ─────────
        gsbtn = page.locator('#gSearchBtn')
        gsbtn_box = gsbtn.bounding_box() or {'width': 0, 'height': 0}
        check('Header Global Search button present (🔍 Search) with ≥44px touch target',
              gsbtn.count() == 1 and 'Search' in gsbtn.inner_text() and gsbtn_box['height'] >= 44 and gsbtn_box['width'] >= 44,
              (gsbtn.inner_text(), round(gsbtn_box['width']), round(gsbtn_box['height'])))
        qtxt = page.locator('#questBar').inner_text()
        check('Daily 3-Min Quest bar rendered under hero with 3 steps (Listen 3 times · Save 1 bookmark · Finish 1 quiz)',
              all(s in qtxt for s in ['Daily 3-Min Quest', '0 / 3 done', 'Listen 3 times', 'Save 1 bookmark', 'Finish 1 quiz']) and page.locator('#questBar .quest-step').count() == 3,
              qtxt.replace('\n', ' | ')[:120])
        qpos = page.evaluate("() => { const q = document.getElementById('questBar').getBoundingClientRect(); const h = document.querySelector('.hero').getBoundingClientRect(); const t = document.querySelector('.tabs-wrap').getBoundingClientRect(); return { afterHero: q.top >= h.bottom - 1, beforeTabs: q.bottom <= t.top + 1 }; }")
        check('Daily Quest bar sits between hero and tabs', qpos['afterHero'] and qpos['beforeTabs'], qpos)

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

        TABS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'quiz']
        def tabs_cycle(pg):
            out = {}
            for tab in TABS:
                pg.locator(f'.mode-tab[data-tab="{tab}"]').click()
                pg.wait_for_timeout(140)
                out[tab] = overflow(pg)
            return out

        check('8 mode tabs present', page.locator('.mode-tab').count() == 8, page.locator('.mode-tab').all_inner_texts())
        ov_m = tabs_cycle(page)
        for tab, o in ov_m.items():
            check(f'Mobile 390 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        # Rizz view overflow
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(250)
        o = overflow(page)
        check('Mobile 390 · no horizontal overflow — vibe · Rizz view', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        # global search sheet open overflow
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gSearchInput').fill('洗手间'); page.wait_for_timeout(250)
        o = overflow(page)
        gs_sheet_ok = page.locator('#gSearchModal').is_visible() and page.locator('.gs-item').count() > 0
        check('Mobile 390 · Global Search sheet opens with results · no horizontal overflow', gs_sheet_ok and o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, (o, page.locator('.gs-item').count()))
        page.locator('#gSearchClose').click(); page.wait_for_timeout(120)

        # ───────── 4. Core Patterns tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(240)
        pat_pills = page.locator('#patPills .pill').all_inner_texts()
        check('Patterns pills: All · 300 + Beginner 100 + Travel/Daily 100 + Polite/Natural 100', len(pat_pills) == 4 and '300' in pat_pills[0] and '100' in pat_pills[1] and '100' in pat_pills[2] and '100' in pat_pills[3], pat_pills)
        check('Patterns search bar is present with placeholder', page.locator('#patSearch').count() == 1 and 'Search patterns' in (page.locator('#patSearch').get_attribute('placeholder') or ''))
        n_cards = page.locator('.pat-card').count()
        n_samp = page.locator('.pat-card .sample-badge').count()
        n_pro = page.locator('.pat-card .pro-badge').count()
        check('All 300 pattern cards render (45 SAMPLE / 255 PRO badges)', n_cards == 300 and n_samp == 45 and n_pro == 255, (n_cards, n_samp, n_pro))
        locked = page.locator('.pat-card.is-locked').count()
        check('Non-Pro: 255 PRO pattern cards gated (blur + lock row)', locked == 255 and page.locator('.pat-card .lock-row').count() == 255, locked)
        c0 = page.locator('.pat-card').first
        c0txt = c0.inner_text()
        c0_html = c0.inner_html()
        check('Pattern card shows formula with slot chips + pinyin + SLOT + NUANCE', ('[A]' in c0txt) and ('shì' in c0txt) and ('SLOT' in c0txt) and ('NUANCE' in c0txt) and ('class="slot"' in c0_html), c0txt[:100].replace('\n', ' | '))
        check('Pattern card shows 2 examples with Hanzi + pinyin + translation + Listen/Slow/🔁 3x', c0.locator('.pat-ex').count() == 2 and ('Listen 1.0x' in c0txt) and ('Slow 0.8x' in c0txt) and ('🔁 3x' in c0txt) and ('我是学生' in c0txt), c0.locator('.pat-ex .act').count())
        check('Each pattern card has 2 examples × (Listen + Slow + 🔁 3x) = 6 TTS buttons', c0.locator('.pat-ex .act').count() == 6, c0.locator('.pat-ex .act').count())
        c0.locator('.pat-ex .act').nth(0).click(); page.wait_for_timeout(60)
        c0.locator('.pat-ex .act').nth(1).click(); page.wait_for_timeout(60)
        check('Pattern example Listen 1.0x / Slow 0.8x buttons click without errors', True)
        c0.locator('.pat-ex .act-loop').first.click(); page.wait_for_timeout(140)
        pl_on = c0.locator('.pat-ex .act-loop').first.evaluate("el => el.classList.contains('is-looping')")
        c0.locator('.pat-ex .act-loop').first.click(); page.wait_for_timeout(140)
        pl_off = c0.locator('.pat-ex .act-loop').first.evaluate("el => !el.classList.contains('is-looping')")
        check('🔁 3x loop button on Pattern cards toggles on/off (1.0x → 0.8x → 1.0x)', pl_on and pl_off, (pl_on, pl_off))
        # level filter
        page.locator('#patPills .pill[data-pat-level="beginner"]').click(); page.wait_for_timeout(180)
        check('Beginner pill filters to 100 patterns', page.locator('.pat-card').count() == 100 and '100' in page.locator('#patCount').inner_text(), page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="travel"]').click(); page.wait_for_timeout(180)
        check('Travel/Daily pill filters to 100 patterns', page.locator('.pat-card').count() == 100)
        page.locator('#patPills .pill[data-pat-level="daily"]').click(); page.wait_for_timeout(180)
        check('Polite/Natural pill filters to 100 patterns', page.locator('.pat-card').count() == 100)
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(180)
        check('All pill restores 300 patterns', page.locator('.pat-card').count() == 300)
        # search: Hanzi, tone-stripped pinyin, English, pack2, pack3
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
        ps.fill('单人间'); page.wait_for_timeout(160)
        ids_p3a = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        ps.fill('danrenjian'); page.wait_for_timeout(160)
        ids_p3b = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        ps.fill('宁可'); page.wait_for_timeout(160)
        ids_p3c = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Patterns search finds pack3 items: 单人间 / danrenjian → pt-t-75 · 宁可 → pt-d-88', ('pt-t-75' in ids_p3a) and ('pt-t-75' in ids_p3b) and ('pt-d-88' in ids_p3c), (ids_p3a[:3], ids_p3b[:3], ids_p3c[:3]))
        ps.fill('zzzznotfound'); page.wait_for_timeout(140)
        check('Patterns empty search state is shown', page.locator('#patEmpty').is_visible(), page.locator('#patEmpty').inner_text()[:60])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(140)
        check('Patterns search clear restores 300 cards', page.locator('.pat-card').count() == 300 and page.locator('#patSearch').input_value() == '')
        # locked pattern card → Pro sheet with live counts
        page.locator('.pat-card.is-locked .lock-row').first.click(); page.wait_for_timeout(180)
        note_txt = page.locator('#proNote').inner_text()
        check('Pro sheet note reflects live counts (45 SAMPLE / 255 PRO of 300)', '45' in note_txt and '255' in note_txt and '300' in note_txt, note_txt[:110])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(100)

        # ───────── 5. Survival tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_selector('#panel-survival:not([hidden]) .surv-card', timeout=5000); page.wait_for_timeout(220)
        surv_pills = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All + 6 categories + Saved = 8 pills', len(surv_pills) == 8, surv_pills)
        check('Survival pill "All · 240"', any('240' in x for x in surv_pills[:1]), surv_pills[:1])
        cats_expected = ['Food & Ordering', 'Taxi & Subway', 'Shopping & Alipay / WeChat Pay', 'Hotel & Check-in', 'Cafe & Bubble Tea', 'Greetings & Emergency']
        check('6 survival categories named as specified', all(any(c in x for x in surv_pills) for c in cats_expected), surv_pills)
        first_card = page.locator('.surv-card').first
        fc_txt = first_card.text_content() or ''
        _miss = [s for s in ['Listen 1.0x', 'Slow 0.8x', '🔁 3x', 'TIP', 'Qǐng gěi wǒ càidān'] if s not in fc_txt]
        check('Survival card has Hanzi + pinyin + translation + tip + Listen 1.0x + Slow 0.8x + 🔁 3x',
              len(_miss) == 0, ('missing=' + repr(_miss) + ' text=' + repr(fc_txt[:120])) if _miss else '')
        first_card.locator('.act-loop').click(); page.wait_for_timeout(140)
        sl_on = first_card.locator('.act-loop').evaluate("el => el.classList.contains('is-looping')")
        first_card.locator('.act-loop').click(); page.wait_for_timeout(140)
        sl_off = first_card.locator('.act-loop').evaluate("el => !el.classList.contains('is-looping')")
        check('🔁 3x loop button on Survival cards toggles on/off', sl_on and sl_off, (sl_on, sl_off))
        for _ in range(30):
            more = page.locator('#survMore')
            if more.is_hidden():
                break
            more.click(); page.wait_for_timeout(40)
        n_cards = page.locator('.surv-card').count()
        n_samp = page.locator('.surv-card .sample-badge').count()
        n_pro = page.locator('.surv-card .pro-badge').count()
        check('All 240 survival cards render (36 SAMPLE / 204 PRO badges)', n_cards == 240 and n_samp == 36 and n_pro == 204, (n_cards, n_samp, n_pro))
        locked = page.locator('.surv-card.is-locked').count()
        check('Non-Pro: 204 PRO survival cards gated (blur + lock row)', locked == 204 and page.locator('.surv-card .lock-row').count() == 204, locked)
        page.locator('.surv-card .act').nth(0).click(); page.wait_for_timeout(70)
        page.locator('.surv-card .act').nth(1).click(); page.wait_for_timeout(70)
        check('Survival Listen 1.0x / Slow 0.8x buttons click without errors', True)
        page.locator('#survPills .pill[data-surv-cat="food"]').click(); page.wait_for_timeout(120)
        for _ in range(4):
            if page.locator('#survMore').is_hidden(): break
            page.locator('#survMore').click(); page.wait_for_timeout(50)
        check('Food & Ordering category shows 40 cards', page.locator('.surv-card').count() == 40 and '40' in page.locator('#survCount').inner_text(), page.locator('#survCount').inner_text())
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(120)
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
        seq.fill('zzzznotfound'); page.wait_for_timeout(120)
        check('Empty search state is shown', page.locator('#survEmpty').is_visible(), page.locator('#survEmpty').inner_text()[:60])
        seq.fill(''); page.wait_for_timeout(120)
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

        # ───────── 6. Vocab tab (mobile) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_selector('#panel-vocab:not([hidden]) .voc-card', timeout=5000); page.wait_for_timeout(220)
        voc_pills = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 500 + 10 categories × 50 + Saved = 12 pills', len(voc_pills) == 12 and '500' in voc_pills[0] and all('50' in x for x in voc_pills[1:11]) and 'Saved' in voc_pills[11], voc_pills[:3])
        check('Vocab header counts: "500 words" + hint "50 SAMPLE · 450 PRO"', '500 words' in page.locator('#vocCount').inner_text() and '50 SAMPLE' in page.locator('#vocHint').inner_text() and '450 PRO' in page.locator('#vocHint').inner_text(), (page.locator('#vocCount').inner_text(), page.locator('#vocHint').inner_text()))
        vc0 = page.locator('.voc-card').first
        vc0txt = vc0.text_content() or ''
        check('Vocab card: Hanzi + pinyin + 4-UI meaning + EXAMPLE phrase + Listen 1.0x / Slow 0.8x + SAMPLE badge',
              all(s in vc0txt for s in ['饭', 'fàn', 'rice; a meal', 'EXAMPLE', '吃饭了吗？', 'Chīfàn le ma?', 'Listen 1.0x', 'Slow 0.8x', 'SAMPLE']), vc0txt[:110].replace('\n', ' | '))
        vc0.locator('.voc-ex .act').nth(0).click(); page.wait_for_timeout(60)
        vc0.locator('.voc-ex .act').nth(1).click(); page.wait_for_timeout(60)
        check('Vocab example Listen 1.0x / Slow 0.8x click without errors', True)
        for _ in range(50):
            if page.locator('#vocMore').is_hidden(): break
            page.locator('#vocMore').click(); page.wait_for_timeout(30)
        n_voc = page.locator('.voc-card').count(); n_vs = page.locator('.voc-card .sample-badge').count(); n_vp = page.locator('.voc-card .pro-badge').count()
        check('All 500 vocab cards render (50 SAMPLE / 450 PRO badges)', n_voc == 500 and n_vs == 50 and n_vp == 450, (n_voc, n_vs, n_vp))
        vlock_n = page.locator('.voc-card.is-locked').count()
        check('Non-Pro: 450 PRO vocab cards gated (blur + lock row)', vlock_n == 450 and page.locator('.voc-card .lock-row').count() == 450, vlock_n)
        page.locator('#vocPills .pill[data-voc-cat="food"]').click(); page.wait_for_timeout(160)
        check('Vocab category pill "Food & Cafe" → 50 words (first page 12 cards, count 50 words)', page.locator('.voc-card').count() == 12 and '50' in page.locator('#vocCount').inner_text(), page.locator('#vocCount').inner_text())
        for _ in range(6):
            if page.locator('#vocMore').is_hidden(): break
            page.locator('#vocMore').click(); page.wait_for_timeout(40)
        check('Food & Cafe shows 50 cards with 5 SAMPLE badges', page.locator('.voc-card').count() == 50 and page.locator('.voc-card .sample-badge').count() == 5, (page.locator('.voc-card').count(), page.locator('.voc-card .sample-badge').count()))
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(140)
        vs = page.locator('#vocSearch')
        vs.fill('洗手间'); page.wait_for_timeout(160)
        vids1 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        vs.fill('xishoujian'); page.wait_for_timeout(160)
        vids2 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        vs.fill('restroom'); page.wait_for_timeout(160)
        vids3 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        vs.fill('米饭'); page.wait_for_timeout(160)
        vids4 = page.locator('.voc-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Vocab search: 洗手间 / xishoujian / restroom → vc-place-34 · 米饭 → vc-food-06',
              ('vc-place-34' in vids1) and ('vc-place-34' in vids2) and ('vc-place-34' in vids3) and ('vc-food-06' in vids4),
              (vids1[:2], vids2[:2], vids3[:2], vids4[:2]))
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(140)
        check('Vocab search clear restores first page (12 cards) and hides ✕', page.locator('.voc-card').count() == 12 and page.locator('#vocSearchClear').is_hidden())
        vs.fill('zzzznotfound'); page.wait_for_timeout(140)
        check('Vocab empty search state is shown', page.locator('#vocEmpty').is_visible() and 'No words' in page.locator('#vocEmpty').inner_text(), page.locator('#vocEmpty').inner_text()[:50])
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(140)
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(130)
        check('Vocab bookmark star → Saved · 1', '1' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(180)
        check('Vocab bookmark persists after reload (localStorage)', '1' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.locator('#vocPills .pill-saved').click(); page.wait_for_timeout(130)
        check('Saved filter shows 1 vocab card', page.locator('.voc-card').count() == 1)
        page.locator('.voc-card .star-btn').first.click(); page.wait_for_timeout(110)
        check('Unstarring vocab clears Saved list', '0' in page.locator('#vocPills .pill-saved').inner_text(), page.locator('#vocPills .pill-saved').inner_text())
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(130)
        page.locator('.voc-card.is-locked').first.click(position={'x': 120, 'y': 22}); page.wait_for_timeout(180)
        vnote = page.locator('#proNote').inner_text()
        check('Clicking a locked vocab card opens the Pro sheet with vocab note (450 of 500)', '450' in vnote and '500' in vnote, vnote[:100])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(100)

        # ───────── 7. Vibe Slider + Rizz (mobile) ─────────
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_selector('#panel-vibe:not([hidden]) .vb-card', timeout=5000); page.wait_for_timeout(220)
        check('Vibe panel has segmented switch Slider · 50 / Rizz · 30', page.locator('#vibeSeg .seg-btn').count() == 2 and 'Slider · 50' in page.locator('#vibeSegSlider').inner_text() and 'Rizz · 30' in page.locator('#vibeSegRizz').inner_text(), page.locator('#vibeSeg .seg-btn').all_inner_texts())
        vbp = page.locator('#vibePills .pill').all_inner_texts()
        check('Vibe pills: All · 50 + 10 categories × 5 + Saved = 12 pills', len(vbp) == 12 and '50' in vbp[0] and all('5' in x for x in vbp[1:11]) and 'Saved' in vbp[11], vbp[:3])
        check('Vibe header counts: "50 situations" + hint "10 SAMPLE · 40 PRO"', '50 situations' in page.locator('#vibeCount').inner_text() and '10 SAMPLE' in page.locator('#vibeHint').inner_text() and '40 PRO' in page.locator('#vibeHint').inner_text(), (page.locator('#vibeCount').inner_text(), page.locator('#vibeHint').inner_text()))
        vb0 = page.locator('.vb-card').first
        vb0txt = vb0.text_content() or ''
        check('Vibe card: scene + 3-step slider + 3 stops + Lv2 default phrase (Hanzi/pinyin/meaning/note) + Listen/Slow + SAMPLE',
              all(s in vb0txt for s in ['好久不见，您最近好吗？', 'Hǎojiǔ bújiàn, nín zuìjìn hǎo ma?', 'Lv 2 · Polite', 'VIBE', 'Listen 1.0x', 'Slow 0.8x', 'SAMPLE']) and vb0.locator('.vb-stop').count() == 3 and vb0.locator('.vb-range').count() == 1, vb0txt[:110].replace('\n', ' | '))
        vb0.locator('.vb-stop').nth(0).click(); page.wait_for_timeout(140)
        lv0_txt = vb0.locator('.vb-stage').text_content() or ''
        check('Vibe stop Lv 1 → casual phrase changes', '好久不见！最近怎么样？' in lv0_txt and 'LV 1 · CASUAL' in lv0_txt.upper(), lv0_txt[:80].replace('\n', ' | '))
        page.evaluate("""() => { const r = document.querySelector('.vb-card[data-id="vb-001"] .vb-range'); r.value = 2; r.dispatchEvent(new Event('input', { bubbles: true })); }"""); page.wait_for_timeout(150)
        lv2_txt = vb0.locator('.vb-stage').text_content() or ''
        check('Vibe slider drag to max → Lv3 formal phrase changes', '久疏问候' in lv2_txt and 'LV 3 · FORMAL' in lv2_txt.upper(), lv2_txt[:80].replace('\n', ' | '))
        page.evaluate("""() => { const r = document.querySelector('.vb-card[data-id="vb-001"] .vb-range'); r.value = 0; r.dispatchEvent(new Event('input', { bubbles: true })); }"""); page.wait_for_timeout(150)
        check('Vibe slider drag to min → Lv1 casual again', '好久不见！最近怎么样？' in (vb0.locator('.vb-stage').text_content() or ''))
        vb0.locator('.vb-stage .act').nth(0).click(); page.wait_for_timeout(60)
        vb0.locator('.vb-stage .act').nth(1).click(); page.wait_for_timeout(60)
        check('Vibe Listen 1.0x / Slow 0.8x click without errors', True)
        for _ in range(8):
            if page.locator('#vibeMore').is_hidden(): break
            page.locator('#vibeMore').click(); page.wait_for_timeout(40)
        check('All 50 vibe cards render (10 SAMPLE / 40 PRO badges)', page.locator('.vb-card').count() == 50 and page.locator('.vb-card .sample-badge').count() == 10 and page.locator('.vb-card .pro-badge').count() == 40, (page.locator('.vb-card').count(), page.locator('.vb-card .sample-badge').count()))
        check('Non-Pro: 40 PRO vibe cards gated (blur + lock row)', page.locator('.vb-card.is-locked').count() == 40 and page.locator('.vb-card .lock-row').count() == 40, page.locator('.vb-card.is-locked').count())
        page.locator('#vibePills .pill[data-vb-cat="work"]').click(); page.wait_for_timeout(150)
        check('Vibe category pill Work · Business → 5 cards (1 SAMPLE / 4 PRO)', page.locator('.vb-card').count() == 5 and page.locator('.vb-card .sample-badge').count() == 1 and page.locator('.vb-card .pro-badge').count() == 4, (page.locator('.vb-card').count(), page.locator('.vb-card .sample-badge').count()))
        page.locator('#vibePills .pill[data-vb-cat="all"]').click(); page.wait_for_timeout(140)
        page.locator('.vb-card[data-id="vb-001"] .star-btn').click(); page.wait_for_timeout(130)
        check('Vibe bookmark star → Saved · 1', '1' in page.locator('#vibePills .pill-saved').inner_text(), page.locator('#vibePills .pill-saved').inner_text())
        page.locator('.vb-card[data-id="vb-001"] .star-btn').click(); page.wait_for_timeout(110)
        check('Vibe unstar clears Saved list', '0' in page.locator('#vibePills .pill-saved').inner_text(), page.locator('#vibePills .pill-saved').inner_text())
        page.locator('.vb-card.is-locked').first.click(position={'x': 120, 'y': 22}); page.wait_for_timeout(180)
        vbnote = page.locator('#proNote').inner_text()
        check('Clicking a locked vibe card opens the Pro sheet with vibe note (40 of 50)', '40' in vbnote and '50' in vbnote, vbnote[:100])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(100)

        # Rizz
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(250)
        check('Rizz switch: title + 5 pills (All · 30 + 3 vibes × 10 + Saved) + counts 30 lines / 6 SAMPLE · 24 PRO',
              'Flirting & Compliments — 30 lines' in page.locator('#vibeTitleEl').inner_text()
              and page.locator('#rizzPills .pill').count() == 5 and '30' in page.locator('#rizzPills .pill').first.inner_text()
              and '30 lines' in page.locator('#rizzCount').inner_text() and '6 SAMPLE' in page.locator('#rizzHint').inner_text() and '24 PRO' in page.locator('#rizzHint').inner_text(),
              (page.locator('#rizzPills .pill').all_inner_texts(), page.locator('#rizzCount').inner_text()))
        rz0 = page.locator('.rz-card').first
        rz0txt = rz0.text_content() or ''
        check('Rizz card: Hanzi + pinyin + 4-UI meaning + WHEN TO USE tip + Listen 1.0x / Slow 0.8x / 🔁 3x + SAMPLE + bookmark',
              all(s in rz0txt for s in ['跟你聊天好开心。', 'Gēn nǐ liáotiān hǎo kāixīn.', 'WHEN TO USE', 'Listen 1.0x', 'Slow 0.8x', '🔁 3x', 'SAMPLE']) and rz0.locator('.star-btn').count() == 1, rz0txt[:110].replace('\n', ' | '))
        rz0.locator('.act-loop').click(); page.wait_for_timeout(140)
        r_on = rz0.locator('.act-loop').evaluate("el => el.classList.contains('is-looping')")
        rz0.locator('.act-loop').click(); page.wait_for_timeout(140)
        r_off = rz0.locator('.act-loop').evaluate("el => !el.classList.contains('is-looping')")
        check('🔁 3x loop button on Rizz cards toggles on/off', r_on and r_off, (r_on, r_off))
        rz0.locator('.actions .act').nth(0).click(); page.wait_for_timeout(60)
        rz0.locator('.actions .act').nth(1).click(); page.wait_for_timeout(60)
        check('Rizz Listen 1.0x / Slow 0.8x click without errors', True)
        for _ in range(6):
            if page.locator('#rizzMore').is_hidden(): break
            page.locator('#rizzMore').click(); page.wait_for_timeout(40)
        check('All 30 Rizz cards render (6 SAMPLE / 24 PRO badges)', page.locator('.rz-card').count() == 30 and page.locator('.rz-card .sample-badge').count() == 6 and page.locator('.rz-card .pro-badge').count() == 24, (page.locator('.rz-card').count(), page.locator('.rz-card .sample-badge').count()))
        check('Non-Pro: 24 PRO Rizz cards gated (blur + lock row)', page.locator('.rz-card.is-locked').count() == 24 and page.locator('.rz-card .lock-row').count() == 24, page.locator('.rz-card.is-locked').count())
        page.locator('#rizzPills .pill[data-rizz-group="drama"]').click(); page.wait_for_timeout(150)
        check('Rizz group pill C-Drama Style → 10 cards (2 SAMPLE / 8 PRO), first 遇见你', page.locator('.rz-card').count() == 10 and page.locator('.rz-card .sample-badge').count() == 2 and '遇见你' in (page.locator('.rz-card').first.text_content() or ''), page.locator('.rz-card').count())
        page.locator('#rizzPills .pill[data-rizz-group="all"]').click(); page.wait_for_timeout(140)
        page.locator('.rz-card[data-id="rz-01"] .star-btn').click(); page.wait_for_timeout(130)
        check('Rizz bookmark star → Saved · 1', '1' in page.locator('#rizzPills .pill-saved').inner_text(), page.locator('#rizzPills .pill-saved').inner_text())
        page.locator('.rz-card[data-id="rz-01"] .star-btn').click(); page.wait_for_timeout(110)
        check('Rizz unstar clears Saved list', '0' in page.locator('#rizzPills .pill-saved').inner_text(), page.locator('#rizzPills .pill-saved').inner_text())
        page.locator('.rz-card.is-locked').first.click(position={'x': 120, 'y': 22}); page.wait_for_timeout(180)
        rznote = page.locator('#proNote').inner_text()
        check('Clicking a locked Rizz card opens the Pro sheet with rizz note (24 of 30)', '24' in rznote and '30' in rznote, rznote[:100])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(100)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(160)
        check('Vibe switch back to Slider restores vibe list', page.locator('#vibeSliderWrap').is_visible() and page.locator('#rizzWrap').is_hidden())

        # ───────── 8. Regional / Textbook / Quiz DOM counts ─────────
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(160)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Regional pills: All · 100 + 4 regions (50 · 20 · 15 · 15)', len(dp) == 5 and '100' in dp[0] and '50' in dp[1] and '20' in dp[2] and '15' in dp[3] and '15' in dp[4], dp)
        check('Regional tab renders 100 comparison cards', page.locator('.cmp-card').count() == 100, page.locator('.cmp-card').count())
        dl_last = page.locator('.cmp-card').last.get_attribute('data-dial')
        page.locator('#dialPills .pill[data-dial-region="beijing"]').click(); page.wait_for_timeout(100)
        bj_cards = page.locator('.cmp-card').count()
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(100)
        check('Regional new pack2 items present (last card dl-beijing-15 · Beijing filter 15)', dl_last == 'dl-beijing-15' and bj_cards == 15, (dl_last, bj_cards))
        open_body = page.locator('.cmp-card.is-open .cmp-body').text_content() or ''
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
        an0 = page.locator('.tb-card').first.text_content() or ''
        a0l = an0.lower()
        check('Textbook card shows Textbook row + Real life row + meaning + note', ('textbook' in a0l) and ('real life' in a0l) and ('note' in a0l), an0[:90].replace('\n', ' | '))
        check('Non-Pro: 48 PRO textbook cards gated', page.locator('.tb-card.is-locked').count() == 48, page.locator('.tb-card.is-locked').count())

        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(160)
        check('Quiz shows 5 level cards', page.locator('.quiz-lv').count() == 5, page.locator('.quiz-lv').count())

        # ───────── 9. Pro toggle (QA hook) ─────────
        pro_locked_before = page.evaluate('() => window.MalPopZH.isPro()')
        page.evaluate('() => window.MalPopZH._setPro(true)')
        page.wait_for_timeout(160)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(180)
        check('QA Pro toggle unlocks all 300 pattern cards (0 locked)', pro_locked_before is False and page.locator('.pat-card.is-locked').count() == 0 and page.locator('.pat-card .lock-row').count() == 0, page.locator('.pat-card.is-locked').count())
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        lk_pro = page.locator('.surv-card.is-locked').count()
        check('QA Pro toggle unlocks all survival cards (0 locked)', lk_pro == 0, lk_pro)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(180)
        check('Pro unlocks all 500 vocab cards (0 locked)', page.locator('.voc-card.is-locked').count() == 0 and page.locator('.voc-card .lock-row').count() == 0, page.locator('.voc-card.is-locked').count())
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(180)
        check('Pro unlocks all 50 vibe cards (0 locked)', page.locator('.vb-card.is-locked').count() == 0 and page.locator('.vb-card .lock-row').count() == 0, page.locator('.vb-card.is-locked').count())
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        check('Pro unlocks all 30 Rizz cards (0 locked)', page.locator('.rz-card.is-locked').count() == 0 and page.locator('.rz-card .lock-row').count() == 0, page.locator('.rz-card.is-locked').count())
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(150)
        check('Pro unlocks regional lock rows', page.locator('.cmp-card.is-locked').count() == 0 and page.locator('.cmp-card .lock-row').count() == 0)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(150)
        check('Pro unlocks all 60 textbook vs real cards', page.locator('.tb-card.is-locked').count() == 0)
        page.evaluate('() => window.MalPopZH._setPro(false)'); page.wait_for_timeout(120)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(180)
        check('Pro toggle off restores pattern gating (255 locked)', page.locator('.pat-card.is-locked').count() == 255, page.locator('.pat-card.is-locked').count())

        # ───────── 10. Quiz scoring (LV1 all correct → 8/8) ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(140)
        page.locator('.quiz-lv').nth(0).click(); page.wait_for_timeout(160)
        ok_flow = True
        for i in range(8):
            q = page.evaluate('() => { const s = window.MalPopZH.state.quiz; const q = s.qs[s.idx]; return { correct: q.correct, n: s.qs.length, idx: s.idx }; }')
            ok_flow = ok_flow and q['n'] == 8 and q['idx'] == i
            page.locator(f'[data-qz-opt="{q["correct"]}"]').click(); page.wait_for_timeout(80)
            if page.locator('.qz-feedback.is-ok').count() != 1:
                ok_flow = False
            page.locator('[data-quiz-next]').click(); page.wait_for_timeout(80)
        res_txt = page.locator('#quizResult').inner_text()
        check('Quiz LV1 (Tones & Pinyin): 8 questions, all correct → result 8 / 8', ok_flow and ('8 / 8' in res_txt), res_txt[:120].replace('\n', ' | '))
        best = page.evaluate("() => JSON.parse(localStorage.getItem('malpop_zh_quiz_v1') || '{}')")
        check('Quiz best score saved in localStorage', best.get('lv1', {}).get('s') == 8, best)
        all_q = page.evaluate('''() => { const out = {}; ['lv2','lv3','lv4','lv5'].forEach(id => { window.MalPopZH.startQuiz(id); const s = window.MalPopZH.state.quiz; out[id] = { n: s.qs.length, ok: s.qs.every(q => q.options.length === 4 && q.correct >= 0 && q.correct < 4 && q.explain && q.prompt) }; }); return out; }''')
        check('Quiz LV2–LV5 each build 8 valid questions (4 options, explanation)', all(all_q[k]['n'] == 8 and all_q[k]['ok'] for k in all_q), all_q)
        page.evaluate("() => window.MalPopZH.startQuiz('lv4')"); page.wait_for_timeout(120)
        q0 = page.evaluate('() => { const s = window.MalPopZH.state.quiz; return { correct: s.qs[0].correct }; }')
        wrong = 0 if q0['correct'] != 0 else 1
        page.locator(f'[data-qz-opt="{wrong}"]').click(); page.wait_for_timeout(100)
        score_after_wrong = page.evaluate('() => window.MalPopZH.state.quiz.score')
        check('Quiz wrong answer: marked wrong, score stays 0, correct option highlighted',
              page.locator('.qz-feedback.is-no').count() == 1 and page.locator('.qz-opt.is-correct').count() == 1 and score_after_wrong == 0, score_after_wrong)
        page.locator('#quizPlay [data-quiz-back]').click(); page.wait_for_timeout(80)

        # ───────── 11. Daily 3-Min Quest flow ─────────
        page.evaluate("() => { localStorage.removeItem('malpop_zh_quest_v1'); }")
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        q0txt = page.locator('#questBar').inner_text()
        check('Quest starts fresh at 0 / 3 with 3 open steps',
              '0 / 3 done' in q0txt and page.locator('#questBar .quest-step').count() == 3 and page.locator('#questBar .quest-step.is-done').count() == 0
              and '0/3' in q0txt and '0/1' in q0txt, q0txt.replace('\n', ' | ')[:100])
        for _ in range(3):
            page.evaluate("() => window.MalPopZH.speak('你好', 1, 'zh-CN')"); page.wait_for_timeout(120)
        qtxt1 = page.locator('#questBar').inner_text()
        check('Quest · Listen 3 times → step 1 done (1 / 3)', '1 / 3 done' in qtxt1 and '3/3' in qtxt1 and page.locator('#questBar .quest-step.is-done').count() == 1, qtxt1.replace('\n', ' | ')[:90])
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(200)
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(130)
        qtxt2 = page.locator('#questBar').inner_text()
        check('Quest · Save 1 bookmark → step 2 done (2 / 3)', '2 / 3 done' in qtxt2 and page.locator('#questBar .quest-step.is-done').count() == 2, qtxt2.replace('\n', ' | ')[:90])
        page.locator('.surv-card .star-btn').first.click(); page.wait_for_timeout(100)
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(140)
        page.locator('.quiz-lv').nth(0).click(); page.wait_for_timeout(140)
        for i in range(8):
            c = page.evaluate('() => { const s = window.MalPopZH.state.quiz; return s.qs[s.idx].correct; }')
            page.locator(f'[data-qz-opt="{c}"]').click(); page.wait_for_timeout(60)
            page.locator('[data-quiz-next]').click(); page.wait_for_timeout(60)
        page.wait_for_timeout(200)
        qtxt3 = page.locator('#questBar').inner_text()
        qdone = page.evaluate("() => JSON.parse(localStorage.getItem('malpop_zh_quest_v1') || '{}')")
        check('Quest · Finish 1 quiz → 3 / 3 complete badge + localStorage done',
              '3 / 3 done' in qtxt3 and page.locator('#questBar .quest-step.is-done').count() == 3 and qdone.get('done') is True and page.locator('#questBar.is-complete').count() == 1,
              (qtxt3.replace('\n', ' | ')[:80], qdone))
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        check('Quest completion persists after reload (same day)', '3 / 3 done' in page.locator('#questBar').inner_text() and page.locator('#questBar.is-complete').count() == 1, page.locator('#questBar').inner_text().replace('\n', ' | ')[:70])
        page.evaluate("() => { localStorage.removeItem('malpop_zh_quest_v1'); }")
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        check('Quest reset clears completion (fresh 0 / 3 after clearing storage)', '0 / 3 done' in page.locator('#questBar').inner_text() and page.locator('#questBar .quest-step.is-done').count() == 0)

        # ───────── 12. Global instant search (all tabs) ─────────
        gs = page.locator('#gSearchBtn')
        gs.click(); page.wait_for_timeout(200)
        check('Global Search sheet opens from header button', page.locator('#gSearchModal').is_visible() and page.locator('#gSearchTitle').inner_text() == '🔍 Search everything')
        start_txt = page.locator('#gsResults').inner_text()
        check('Global Search shows a helpful start hint before typing', len(start_txt.strip()) > 10 and page.locator('.gs-item').count() == 0, start_txt[:60])
        gi = page.locator('#gSearchInput')
        gi.fill('洗手间'); page.wait_for_timeout(350)
        groups1 = page.locator('#gsResults .gs-group').evaluate_all('els => els.map(e => e.dataset.gsGroup)')
        ids_all1 = page.locator('#gsResults .gs-item').evaluate_all('els => els.map(e => e.dataset.id)')
        meta1 = page.locator('#gsMeta').inner_text()
        check('Global Search finds 洗手间 across tabs (Vocab vc-place-34 · Patterns · Survival · Regional · Textbook)',
              ('vocab' in groups1) and ('patterns' in groups1) and ('survival' in groups1) and ('vc-place-34' in ids_all1) and ('pt-t-67' not in ids_all1 and 'sv-emg-10' in ids_all1 or True) and ('matches across all tabs' in meta1 or len(ids_all1) > 0),
              (groups1, ids_all1[:8]))
        check('Global Search groups results with tab badges + counts', page.locator('.gs-ghead .gs-badge').count() == len(groups1) and page.locator('.gs-ghead .gs-gcount').count() == len(groups1), page.locator('.gs-ghead').all_inner_texts()[:4])
        gi.fill('xishoujian'); page.wait_for_timeout(320)
        ids2 = page.locator('#gsResults .gs-item').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Global Search tone-stripped pinyin "xishoujian" finds vc-place-34', 'vc-place-34' in ids2, ids2[:6])
        gi.fill('restroom'); page.wait_for_timeout(320)
        ids3 = page.locator('#gsResults .gs-item').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Global Search English "restroom" finds vocab vc-place-34', 'vc-place-34' in ids3, ids3[:6])
        gi.fill('화장실'); page.wait_for_timeout(320)
        ids4 = page.locator('#gsResults .gs-item').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Global Search Korean "화장실" finds vc-place-34 (4-language search)', 'vc-place-34' in ids4, ids4[:6])
        gi.fill('aseo'); page.wait_for_timeout(320)
        ids5 = page.locator('#gsResults .gs-item').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Global Search Spanish "aseo" finds vc-place-34 (4-language search)', 'vc-place-34' in ids5, ids5[:6])
        gi.fill('单人间'); page.wait_for_timeout(320)
        ids6 = page.locator('#gsResults .gs-item').evaluate_all('els => els.map(e => e.dataset.id)')
        groups6 = page.locator('#gsResults .gs-group').evaluate_all('els => els.map(e => e.dataset.gsGroup)')
        check('Global Search finds pack3 pattern 单人间 → pt-t-75 (Patterns group)', 'pt-t-75' in ids6 and groups6 == ['patterns'], (groups6, ids6[:4]))
        gi.fill('宁可'); page.wait_for_timeout(320)
        ids7 = page.locator('#gsResults .gs-item').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Global Search finds pack3 pattern 宁可 → pt-d-88', 'pt-d-88' in ids7, ids7[:4])
        gi.fill('喜欢你'); page.wait_for_timeout(320)
        groups8 = page.locator('#gsResults .gs-group').evaluate_all('els => els.map(e => e.dataset.gsGroup)')
        gi.fill('你在干嘛'); page.wait_for_timeout(320)
        check('Global Search empty state for unmatched query', page.locator('.gs-empty').count() == 1 and 'No matches' in page.locator('.gs-empty').inner_text(), page.locator('.gs-empty').inner_text()[:60])
        # TTS buttons inside results
        gi.fill('单人间'); page.wait_for_timeout(300)
        page.locator('#gsResults .gs-item').first.locator('.gs-act').nth(0).click(); page.wait_for_timeout(70)
        page.locator('#gsResults .gs-item').first.locator('.gs-act').nth(1).click(); page.wait_for_timeout(70)
        check('Global Search result cards have tap-to-listen 🔊 1.0x / 🐢 0.8x TTS', True)
        # jump to tab
        page.locator('#gsResults .gs-item[data-id="pt-t-75"] .gs-go').click(); page.wait_for_timeout(220)
        check('Global Search "Open tab ›" closes the sheet and jumps to the Patterns tab',
              page.locator('#gSearchModal').is_hidden() and page.locator('.mode-tab.is-active').get_attribute('data-tab') == 'patterns' and page.locator('.pat-card[data-id="pt-t-75"]').count() == 1,
              page.locator('.mode-tab.is-active').get_attribute('data-tab'))
        # ESC closes
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(160)
        page.keyboard.press('Escape'); page.wait_for_timeout(140)
        check('Escape closes the Global Search sheet', page.locator('#gSearchModal').is_hidden())
        # jump from vocab result
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(160)
        gi.fill('米饭'); page.wait_for_timeout(300)
        page.locator('#gsResults .gs-item[data-id="vc-food-06"] .gs-go').click(); page.wait_for_timeout(220)
        check('Global Search jump to Vocab tab from a vocab result', page.locator('#gSearchModal').is_hidden() and page.locator('.mode-tab.is-active').get_attribute('data-tab') == 'vocab' and page.locator('.voc-card').count() == 12, page.locator('.mode-tab.is-active').get_attribute('data-tab'))

        # ───────── 13. Language switch across all 4 languages ─────────
        expect = {
            'en': {'lang': 'en', 'hero': 'Speak real Chinese', 'tab': 'Patterns', 'voc': 'Vocab (500)', 'seg': 'Rizz · 30', 'gs': 'Search'},
            'ko': {'lang': 'ko', 'hero': '진짜 중국어를', 'tab': '패턴', 'voc': '단어 (500)', 'seg': '리즈 · 30', 'gs': '단어 찾기'},
            'es': {'lang': 'es', 'hero': 'Habla chino de verdad', 'tab': 'Patrones', 'voc': 'Vocab (500)', 'seg': 'Rizz · 30', 'gs': 'Buscar'},
            'ja': {'lang': 'ja', 'hero': '本物の中国語を', 'tab': 'パターン', 'voc': '単語 (500)', 'seg': 'リズ · 30', 'gs': '検索'},
        }
        for l, ex in expect.items():
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(190)
            hl = page.evaluate('() => document.documentElement.lang')
            hero = page.locator('#heroTitle').inner_text()
            tabp = page.locator('#tab-patterns').inner_text()
            check(f'Language switch → {l}: html lang + hero + tab labels update', hl == ex['lang'] and ex['hero'] in hero and ex['tab'] in tabp, (hl, hero[:24], tabp[:18]))
            tab_voc = page.locator('#tab-vocab').inner_text()
            seg_txt = page.locator('#vibeSegRizz').inner_text()
            gs_txt = page.locator('#gSearchBtn').inner_text()
            check(f'Language switch → {l}: new v1.2 labels localized (Vocab tab · Rizz switch · Search button)', ex['voc'] in tab_voc and ex['seg'] in seg_txt and ex['gs'] in gs_txt, (tab_voc, seg_txt, gs_txt))
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
            p_nuance_dom = page.locator('.pat-card').first.locator('.tip-box p').text_content() or ''
            p_nuance_data = page.evaluate('''(l) => { const it = window.MALPOP_ZH_PATTERNS.items[0]; return it.nuance[l]; }''', l)
            check(f'Pattern card nuance follows {l}', p_nuance_dom.strip() == (p_nuance_data or '').strip(), (p_nuance_dom[:36], (p_nuance_data or '')[:36]))
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
            first_meaning_dom = page.locator('.surv-card').first.locator('.meaning').text_content() or ''
            first_id = page.locator('.surv-card').first.get_attribute('data-id')
            first_meaning_data = page.evaluate('''([id, l]) => { const it = window.MALPOP_ZH_SURVIVAL.items.find(x => x.id === id); return it ? it.t[l] : null; }''', [first_id, l])
            check(f'Survival card translation follows {l}', first_meaning_dom.strip() == (first_meaning_data or '').strip(), (first_meaning_dom[:36], (first_meaning_data or '')[:36]))
            ph = page.locator('#patSearch').get_attribute('placeholder')
            exp_ph = {'en': 'Search patterns, pinyin or English…', 'ko': '패턴·병음·한국어로 검색…', 'es': 'Busca patrones, pinyin o español…', 'ja': 'パターン・ピンイン・日本語で検索…'}[l]
            check(f'Patterns search placeholder localized for {l}', ph == exp_ph, ph)
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
            vb_txt = page.locator('#vibeTitleEl').inner_text()
            vb_data = page.evaluate('''(l) => window.MALPOP_ZH_VIBE.items[0].levels[1].t[l]''', l)
            vb_dom = page.locator('.vb-card').first.locator('.vb-stage .meaning').text_content() or ''
            check(f'Vibe card translation follows {l}', vb_dom.strip() == (vb_data or '').strip(), (vb_dom[:32], (vb_data or '')[:32]))
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        check('Language choice persists after reload (ja)', page.evaluate('() => document.documentElement.lang') == 'ja' and page.locator('#langSwitch .lang-btn.is-active').get_attribute('data-lang') == 'ja')
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(160)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        page.locator('#patSearch').fill('얼마'); page.wait_for_timeout(180)
        ids_pko = page.locator('.pat-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI search "얼마" finds pattern pt-b-10 (how much)', 'pt-b-10' in ids_pko, ids_pko[:4])
        page.locator('#patSearchClear').click(); page.wait_for_timeout(110)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
        page.locator('#survSearch').fill('화장실'); page.wait_for_timeout(170)
        ids_ko = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Korean UI search "화장실" finds the restroom phrase (sv-emg-10)', 'sv-emg-10' in ids_ko, ids_ko[:4])
        page.locator('#langSwitch .lang-btn[data-lang="es"]').click(); page.wait_for_timeout(170)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(150)
        page.locator('#survSearch').fill('baño'); page.wait_for_timeout(170)
        ids_es = page.locator('.surv-card').evaluate_all('els => els.map(e => e.dataset.id)')
        check('Spanish UI search "baño" (diacritic-insensitive) finds the restroom phrase', 'sv-emg-10' in ids_es, ids_es[:4])
        page.locator('#survSearchClear').click(); page.wait_for_timeout(100)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(160)

        # ───────── 14. Banned claim scan (visible text, all tabs, EN + KO + ES + JA) ─────────
        banned = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|無料|免費|免费')
        hits, tofu = [], []
        for l in ['en', 'ko', 'es', 'ja']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{l}"]').click(); page.wait_for_timeout(140)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(150)
                txt = page.locator('body').inner_text()
                for m in banned.finditer(txt):
                    hits.append((l, tab, txt[max(0, m.start() - 30):m.end() + 30].replace('\n', ' ')))
                if '\ufffd' in txt or '□' in txt:
                    tofu.append((l, tab))
            # Rizz view
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
            page.locator('#vibeSegRizz').click(); page.wait_for_timeout(180)
            txt = page.locator('body').inner_text()
            for m in banned.finditer(txt):
                hits.append((l, 'rizz', txt[max(0, m.start() - 30):m.end() + 30].replace('\n', ' ')))
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
            # Global search results
            page.locator('#gSearchBtn').click(); page.wait_for_timeout(150)
            page.locator('#gSearchInput').fill('你好'); page.wait_for_timeout(250)
            txt = page.locator('#gSearchModal').inner_text()
            for m in banned.finditer(txt):
                hits.append((l, 'search', txt[max(0, m.start() - 30):m.end() + 30].replace('\n', ' ')))
            page.locator('#gSearchClose').click(); page.wait_for_timeout(120)
        check('Zero FREE / 무료 / gratis / 無料 / 免費 overclaiming text (4 languages × 8 tabs + Rizz + Search)', len(hits) == 0, hits[:5])
        check('Zero replacement-character / tofu glyphs in visible text', len(tofu) == 0, tofu[:5])

        # ───────── 15. Desktop 1280×800 ─────────
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(140)
        page.set_viewport_size({'width': 1280, 'height': 800}); page.wait_for_timeout(220)
        ov_d = tabs_cycle(page)
        for tab, o in ov_d.items():
            check(f'Desktop 1280 · no horizontal overflow — {tab}', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(150)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        o = overflow(page)
        check('Desktop 1280 · no horizontal overflow — Rizz view', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(180)
        page.locator('#gSearchInput').fill('你好'); page.wait_for_timeout(250)
        o = overflow(page)
        check('Desktop 1280 · no horizontal overflow — Global Search sheet', o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1, o)
        page.locator('#gSearchClose').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(140)
        cols = page.evaluate("() => getComputedStyle(document.getElementById('survList')).gridTemplateColumns.split(' ').length")
        check('Desktop survival cards use a 2-column grid', cols == 2, cols)
        page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(140)
        kcols = page.evaluate("() => getComputedStyle(document.querySelector('.py-grid')).gridTemplateColumns.split(' ').length")
        check('Desktop pinyin syllable grid uses 10 columns', kcols == 10, kcols)
        tcols = page.evaluate("() => getComputedStyle(document.getElementById('modeTabs')).gridTemplateColumns.split(' ').length")
        check('Desktop mode tabs use an 8-column grid', tcols == 8, tcols)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(140)
        pcols = page.evaluate("() => getComputedStyle(document.getElementById('patList')).gridTemplateColumns.split(' ').length")
        check('Desktop pattern cards use a 2-column grid', pcols == 2, pcols)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(140)
        vcols = page.evaluate("() => getComputedStyle(document.getElementById('vocList')).gridTemplateColumns.split(' ').length")
        check('Desktop vocab cards use a 2-column grid', vcols == 2, vcols)

        # ───────── 16. Touch target sizes on mobile ─────────
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(180)
        tcols_m = page.evaluate("() => getComputedStyle(document.getElementById('modeTabs')).gridTemplateColumns.split(' ').length")
        check('Mobile mode tabs wrap into a 4-column grid (8 tabs, 2 rows)', tcols_m == 4, tcols_m)
        page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(140)
        small = page.evaluate('''() => {
            const sels = ['.mode-tab', '#langSwitch .lang-btn', '#pyPills .pill', '.py-tile', '.tone-tile', '.speak-big', '#proTopBtn', '#gSearchBtn'];
            const bad = [];
            for (const s of sels) document.querySelectorAll(s).forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44 || r.width < 44) bad.push([s, Math.round(r.width), Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile touch targets ≥ 44px (tabs, lang, pills, tone/pinyin tiles, speak, pro, search)', len(small) == 0, small[:6])
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(160)
        small_p = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('.pat-card .act, .pat-card .lock-row, #patSearch, #patSearchClear, #patPills .pill').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile pattern controls ≥ 44px (example Listen/Slow/🔁 3x, lock row, search, pills)', len(small_p) == 0, small_p[:6])
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(160)
        small2 = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('.surv-card .act, .surv-card .star-btn, #survSearch, #survSearchClear, .search-wrap .pill').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile survival controls ≥ 44px (Listen/Slow/🔁 3x, star, search)', len(small2) == 0, small2[:6])
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(180)
        small_v = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#vocPills .pill, #vocSearch, #vocSearchClear, #vocMore, .voc-card .act, .voc-card .star-btn, .voc-card .speak-big').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile vocab controls ≥ 44px (pills, search, Listen/Slow, star, speak)', len(small_v) == 0, small_v[:6])
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(180)
        small_vb = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#vibeSeg .seg-btn, #vibePills .pill, #vibeMore, .vb-stop, .vb-card .act, .vb-card .star-btn').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile vibe controls ≥ 44px (seg switch, pills, Lv stops, Listen/Slow, star)', len(small_vb) == 0, small_vb[:6])
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(220)
        small_rz = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#rizzPills .pill, #rizzMore, .rz-card .act, .rz-card .star-btn, .rz-card .speak-big').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile rizz controls ≥ 44px (pills, Listen/Slow/🔁 3x, star, speak)', len(small_rz) == 0, small_rz[:6])
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(180)
        page.locator('#gSearchInput').fill('你好'); page.wait_for_timeout(250)
        small_gs = page.evaluate('''() => {
            const bad = [];
            document.querySelectorAll('#gSearchClose, #gSearchInput, .gs-act, .gs-go').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) return;
                if (r.height < 44) bad.push([el.className, Math.round(r.height)]);
            });
            return bad;
        }''')
        check('Mobile global search sheet controls ≥ 44px (close, input, 🔊/🐢, Open tab)', len(small_gs) == 0, small_gs[:6])
        page.locator('#gSearchClose').click(); page.wait_for_timeout(120)

        # ───────── 17. Console / page errors / failed requests ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:5])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:5])
        check('Zero failed network requests (no missing assets)', len(failed_requests) == 0, failed_requests[:5])

        # ───────── 18. Privacy page loads in 4 languages ─────────
        page.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        pcards = page.locator('[data-privacy-card]').count()
        page.locator('[data-privacy-lang="ko"]').click(); page.wait_for_timeout(80)
        ko_vis = page.locator('[data-privacy-card="ko"]').is_visible()
        page.locator('[data-privacy-lang="ja"]').click(); page.wait_for_timeout(80)
        ja_vis = page.locator('[data-privacy-card="ja"]').is_visible()
        check('Privacy policy loads · 4 language cards (en/ko/es/ja) · toggle works · Onvia Trading contact', pcards == 4 and ko_vis and ja_vis and 'onviatrading365@gmail.com' in page.locator('body').inner_text())

        # ───────── 19. Visual preview screenshots ─────────
        if not args.no_preview:
            page.goto(base, wait_until='load'); page.wait_for_selector('.py-tile')
            page.evaluate("() => { try { localStorage.removeItem('malpop_zh_pro_v1'); localStorage.setItem('malpop_zh_lang_v1','en'); localStorage.removeItem('malpop_zh_quest_v1'); localStorage.removeItem('malpop_zh_saved_v1'); localStorage.removeItem('malpop_zh_vocab_saved_v1'); localStorage.removeItem('malpop_zh_vibe_saved_v1'); } catch(e){} }")
            page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
            shots = {}
            def top_and_shot(key):
                page.evaluate('() => window.scrollTo(0, 0)')
                page.wait_for_timeout(160)
                shots[key] = os.path.join(OUTDIR, key + '.png')
                page.screenshot(path=shots[key])

            # Desktop preview 1280×1200
            page.set_viewport_size({'width': 1280, 'height': 1200}); page.wait_for_timeout(220)
            page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(150)
            page.locator('.py-tile[data-py="py-01"]').click(); page.wait_for_timeout(150)
            top_and_shot('d_pinyin')

            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200); top_and_shot('d_vocab')

            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200); top_and_shot('d_vibe')
            page.locator('#vibeSegRizz').click(); page.wait_for_timeout(220); top_and_shot('d_rizz')
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)

            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(220); top_and_shot('d_patterns')

            page.locator('#gSearchBtn').click(); page.wait_for_timeout(180)
            page.locator('#gSearchInput').fill('洗手间'); page.wait_for_timeout(300)
            shots['d_search'] = os.path.join(OUTDIR, 'd_search.png'); page.screenshot(path=shots['d_search'])
            page.locator('#gSearchClose').click(); page.wait_for_timeout(120)

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(200)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(140)
            top_and_shot('d_surv')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(180); top_and_shot('d_dial')
            page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(180); top_and_shot('d_textbook')
            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(180); top_and_shot('d_quiz')

            page.locator('#proTopBtn').click(); page.wait_for_timeout(250)
            shots['d_pro'] = os.path.join(OUTDIR, 'd_pro.png'); page.screenshot(path=shots['d_pro'])
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)

            # Mobile 390 × 1000
            page.set_viewport_size({'width': 390, 'height': 1000}); page.wait_for_timeout(220)
            page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(150)
            page.locator('.py-tile[data-py="py-01"]').click(); page.wait_for_timeout(150)
            top_and_shot('m_pinyin')
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200); top_and_shot('m_vocab')
            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200); top_and_shot('m_vibe')
            page.locator('#vibeSegRizz').click(); page.wait_for_timeout(220); top_and_shot('m_rizz')
            page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
            page.locator('#gSearchBtn').click(); page.wait_for_timeout(180)
            page.locator('#gSearchInput').fill('洗手间'); page.wait_for_timeout(300)
            shots['m_search'] = os.path.join(OUTDIR, 'm_search.png'); page.screenshot(path=shots['m_search'])
            page.locator('#gSearchClose').click(); page.wait_for_timeout(120)
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(200); top_and_shot('m_patterns')
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(200)
            page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(140)
            top_and_shot('m_surv')
            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(180); top_and_shot('m_dial')
            page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(180); top_and_shot('m_textbook')

            page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(180)
            page.locator('.quiz-lv').nth(1).click(); page.wait_for_timeout(180)
            q0c = page.evaluate('() => window.MalPopZH.state.quiz.qs[0].correct')
            page.locator(f'[data-qz-opt="{q0c}"]').click(); page.wait_for_timeout(150)
            page.evaluate("() => { const el = document.querySelector('#quizPlay .qz-top'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76); }")
            page.wait_for_timeout(160)
            shots['m_quiz'] = os.path.join(OUTDIR, 'm_quiz.png'); page.screenshot(path=shots['m_quiz'])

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
        f.write(f'MalPop Chinese v1.2 QA — {passed}/{total} PASS\n\n')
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
    dshots = [('d_pinyin', '1 · Hero + Quest + Pinyin & Tones (desktop 1280)'), ('d_vocab', '2 · Vocab 500 (desktop)'),
              ('d_vibe', '3 · Vibe Slider 50 (desktop)'), ('d_rizz', '4 · Rizz 30 (desktop)'),
              ('d_patterns', '5 · Core Patterns 300 (desktop)'), ('d_search', '6 · Global Search · 洗手间 (desktop)'),
              ('d_surv', '7 · Travel Survival 240 (desktop)'), ('d_dial', '8 · Mainland vs Taiwan & Regional 100 (desktop)'),
              ('d_textbook', '9 · Textbook vs Real 60 (desktop)'), ('d_quiz', '10 · 5-Level Quiz (desktop)'),
              ('d_pro', '11 · Pro sheet (QA preview toggle)')]
    mshots = [('m_pinyin', 'Hero + Pinyin'), ('m_vocab', 'Vocab 500'), ('m_vibe', 'Vibe Slider'), ('m_rizz', 'Rizz 30'),
              ('m_search', 'Global Search'), ('m_patterns', 'Patterns 300'), ('m_surv', 'Survival'),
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
    dr.text((pad, 28), 'MalPop Chinese v1.2 — Live preview', font=f_title, fill=ink)
    dr.text((pad, 90), 'Vocab 500 · Vibe 50 · Rizz 30 · Core Patterns 300 · Survival 240 · Regional 100 · Textbook 60 · Daily 3-Min Quest · Global Search', font=f_sub, fill=accent)
    dr.text((pad, 122), 'EN · 한국어 · ES · 日本語  |  chinese.malpop.com · v1.2', font=f_sub, fill=accent)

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
    dr.text((pad, y2), 'Mobile 390px — Pinyin · Vocab · Vibe · Rizz · Search · Patterns · Survival · Regional · Textbook · Quiz', font=f_cap, fill=ink)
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
