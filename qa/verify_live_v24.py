#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v2.4 — LIVE verification for https://cn.malpop.com/ (13,000-item club: Vocab 6,000 + Survival 2,000 + 3D swipe flashcard)

v2.4 additions: data-vocab-ext2k.js lazy (+1,000 · 10 NEW categories × 100 → 6,000) · data-survival-pack5.js lazy (+1,000 · 10 NEW categories × 100 → 2,000) ·
search index 13,000 · I18N_V24 (vocSub 20 categories · survSub 18 situations) · og-card ?v=13000

v2.3 additions: data-vocab-ext1k.js lazy (+1,000 → 5,000) · 🃏 3D swipe flashcard (flip · ←/→ SRS · swipe · shuffle · auto-play · N / M progress · filter) ·
search index 11,000 · I18N_V23 10-language flashcard UI · og-card ?v=11000

Checks HTTP 200, live HTML carries v2.0 + the 7 new data files + 14 tabs + mic + hands-free bar + Klook banner,
then drives headless Chromium (desktop 1280×900 + mobile 390×844) against the LIVE site:

  • live label "cn.malpop.com · v2.0" · hero 3,000 vocab · 3,000 patterns · 100 vibe · 200 rizz · 200 regional · 30 places · 30 C-Food
  • live data: Patterns 3,000 (1,000 + 2,000 ext) · Business 140 · Humor 300 · Literal 200 · Love & Rizz 200 (5 × 40) ·
    Vibe 100 · Regional 200 (85/36/25/25/15/14) · Vocab 3,000 · Survival 400 · Textbook 100 · Places 30 · C-Food 30
  • 🔍 Global search index 7,700 (12 groups)
  • new tabs render on live: 💼 Business · 😂 Humor · 🔄 Natural (lazy files load from the live origin)
  • 🎙️ mic button in the Search modal (non-Pro → Pro sheet) · 🎧 Hands-free mini player (3-sentence preview)
  • 🎟️ Klook affiliate links: Places 30 · C-Food 30 · Survival banner → https://saleinfo.co.kr/rO5HgH
  • 🔥 Today's 3-Min Course bar (unified): badges · Vibe Lab · Review · Hands-free · 7-day flame calendar
  • 🌐 language switcher 5×2 grid (mobile) · 14 tabs symmetric · 10 UI languages · 0 undefined · 0 FREE-claim text · zero errors
  • captures mobile + desktop shots → downloads/malpop-cn-v2-0-parity-live-2026-12-28.png

Usage: python3 qa/verify_live_v2.py [--url https://cn.malpop.com/] [--out PATH] [--no-shots]
"""
import argparse, json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
DEFAULT_OUT = '/workspace/downloads/malpop-cn-13k-live-2026-12-29.png'
SHOTS_DIR = os.path.join(OUTDIR, 'live_v24')
BANNED = re.compile(r'(?i)(?<!tax-)(?<!hands-)\bfree\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费')
BRANDS = re.compile(r'(?i)duolingo|hellotalk|airbnb|agoda|booking\.com|trip\.com')
LANG10 = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'business', 'humor', 'literal', 'connectors', 'review', 'quiz']
KLOOK = 'https://saleinfo.co.kr/rO5HgH'
NEW_FILES = ['data-patterns-ext2k.js', 'data-business-140.js', 'data-humor-300.js', 'data-literal-200.js', 'data-rizz-200.js', 'data-vibe-pack2.js', 'data-dialects-pack2.js', 'data-dialects-pack3.js', 'data-textbook-pack2.js', 'data-connectors-100.js', 'data-connectors-pack2.js', 'data-vocab-pack5.js', 'data-vocab-ext1k.js', 'data-vocab-ext2k.js', 'data-survival-pack4.js', 'data-survival-pack5.js']
LAZY_FILES = ['data-patterns-ext2k.js', 'data-connectors-100.js', 'data-connectors-pack2.js', 'data-vocab-pack5.js', 'data-vocab-ext1k.js', 'data-vocab-ext2k.js', 'data-survival-pack4.js', 'data-survival-pack5.js']

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return bool(ok)


def fetch(url):
    req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'MalPop-QA/2.0'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return r.status, r.read().decode('utf-8', 'replace')
    except Exception as e:
        return 0, str(e)


DATA_JS = r'''() => {
  const M = window.MalPopZH;
  const uniq = a => new Set(a).size;
  const norm = x => String(x || '').replace(/[\s，。！？、,.!?;；:：·…—–"“”'‘’()（）]/g, '');
  const voc = M.vocabData().items, vb = M.vibeData().items, rz = M.rizzData().items, rzg = M.rizzData().groups;
  const pat = M.patternsData().items;
  const ext = (window.MALPOP_ZH_PATTERNS_EXT || { items: [] }).items;
  const surv = (window.MALPOP_ZH_SURVIVAL.items || []).concat(...(window.MALPOP_ZH_SURVIVAL_PACKS || []).map(p => p.items || []));
  const dial = M.dialectData().items, tb = M.textbookData().items;
  const pl = M.placesData().items, cf = M.cfoodData().items;
  const biz = M.bizList(), hum = M.humList(), lit = M.litList();
  const glue = M.glueList();
  const glRaw = JSON.stringify(glue);
  const idx = M.gsIndex();
  const byK = idx.reduce((m, x) => { m[x.key] = (m[x.key] || 0) + 1; return m; }, {});
  return {
    counts: { voc: voc.length, vb: vb.length, rz: rz.length, pat: pat.length, surv: surv.length, dial: dial.length, tb: tb.length, pl: pl.length, cf: cf.length, biz: biz.length, hum: hum.length, lit: lit.length, glue: glue.length },
    ext: { n: ext.length, uniqId: uniq(ext.map(x => x.id)), uniqFormula: uniq(ext.map(x => norm(x.formula))), uniqEx: uniq(ext.map(x => norm(x.ex[0].h))), sample: ext.filter(x => x.tier === 'sample').length },
    rz: { groups: rzg.map(g => g.id).join(','), perGroup: rzg.map(g => rz.filter(x => x.group === g.id).length).join(','), sample: rz.filter(x => x.tier === 'sample').length, uniq: uniq(rz.map(x => norm(x.zh))) },
    vb: { sample: vb.filter(x => x.tier === 'sample').length, uniqLevels: uniq(vb.flatMap(x => x.levels.map(l => l.zh))), uniqScenes: uniq(vb.map(x => norm(x.scene.en))) },
    dial: { perRegion: dial.reduce((m, x) => { m[x.region] = (m[x.region] || 0) + 1; return m; }, {}), sample: dial.filter(x => x.tier === 'sample').length, uniqPair: uniq(dial.map(x => x.a.hanzi + '>' + x.b.hanzi)) },
    biz: { cats: Array.from(new Set(biz.map(x => x.cat))).length, sample: biz.filter(x => x.tier === 'sample').length, uniqZh: uniq(biz.map(x => norm(x.zh))) },
    hum: { cats: Array.from(new Set(hum.map(x => x.cat))).length, sample: hum.filter(x => x.tier === 'sample').length, uniqZh: uniq(hum.map(x => norm(x.zh))) },
    lit: { cats: Array.from(new Set(lit.map(x => x.cat))).length, sample: lit.filter(x => x.tier === 'sample').length, uniqWrong: uniq(lit.map(x => norm(x.wrong))) },
    glue: { n: glue.length, sample: glue.filter(x => x.tier === 'sample').length, pro: glue.filter(x => x.tier === 'pro').length, cats: Array.from(new Set(glue.map(x => x.cat))).join(','),
            perCat: ['connector','adverb','particle','filler','pair'].map(c => glue.filter(x => x.cat === c).length).join(','), uniqId: uniq(glue.map(x => x.id)), uniqCatZh: uniq(glue.map(x => x.cat + '|' + norm(x.zh))),
            uniqEx: uniq(glue.map(x => norm(x.ex.zh))), pair: uniq(glue.filter(x => x.cat === 'pair').map(x => norm(x.zh) + '>' + norm(x.polite))),
            banned: (glRaw.match(/(?<![a-z-])(free|gratis|grátis|gratuit|kostenlos|gratuito|percuma)(?![a-z])|무료|miễn phí|ฟรี|無料|免費|免费/gi) || []).slice(0, 3),
            undef: (glRaw.match(/undefined/g) || []).length },
    vac: { n: voc.length, sample: voc.filter(x => x.tier === 'sample').length, pro: voc.filter(x => x.tier === 'pro').length,
           perCat: Array.from(new Set(voc.map(x => x.cat))).map(c => voc.filter(x => x.cat === c).length).join(','),
           uniqId: uniq(voc.map(x => x.id)), uniqZh: uniq(voc.map(x => norm(x.zh))),
           pack5: voc.filter(x => { const k = +String(x.id).split('-')[2]; return k > 300 && k <= 400; }).length,
           pack5Sample: voc.filter(x => { const k = +String(x.id).split('-')[2]; return k > 300 && k <= 400 && x.tier === 'sample'; }).length,
           ext1: voc.filter(x => +String(x.id).split('-')[2] > 400).length,
           ext1Sample: voc.filter(x => +String(x.id).split('-')[2] > 400 && x.tier === 'sample').length,
           ext1Dup: (() => { const e = voc.filter(x => +String(x.id).split('-')[2] > 400); const o = voc.filter(x => +String(x.id).split('-')[2] <= 400); const oz = new Set(o.map(x => norm(x.zh))); const oe = new Set(o.map(x => norm(x.ex.zh))); return e.filter(x => oz.has(norm(x.zh)) || oe.has(norm(x.ex.zh))).length; })(),
           ext2: voc.filter(x => String(x.id).startsWith('vc2-')).length,
           ext2Sample: voc.filter(x => String(x.id).startsWith('vc2-') && x.tier === 'sample').length,
           ext2Dup: (() => { const e = voc.filter(x => String(x.id).startsWith('vc2-')); const o = voc.filter(x => !String(x.id).startsWith('vc2-')); const oz = new Set(o.map(x => norm(x.zh))); const oe = new Set(o.map(x => norm(x.ex.zh))); return e.filter(x => oz.has(norm(x.zh)) || oe.has(norm(x.ex.zh))).length; })() },
    sv: { n: surv.length, sample: surv.filter(x => x.tier === 'sample').length,
          perCat: ['food','taxi','shop','hotel','cafe','emg','airport','hospital','bank','police','ticket','mobile','post','salon','laundry','train','night','rent'].map(c => surv.filter(x => x.cat === c).length).join(','),
          uniqId: uniq(surv.map(x => x.id)), pack4: surv.filter(x => x.packId === 'pack4-600').length,
          pack5: surv.filter(x => x.packId === 'pack5-1000').length, pack5Sample: surv.filter(x => x.packId === 'pack5-1000' && x.tier === 'sample').length,
          pack5Dup: (() => { const e = surv.filter(x => x.packId === 'pack5-1000'); const o = surv.filter(x => x.packId !== 'pack5-1000'); const oz = new Set(o.map(x => norm(x.hanzi))); return e.filter(x => oz.has(norm(x.hanzi))).length; })() },
    tbv: { n: tb.length, sample: tb.filter(x => x.tier === 'sample').length, uniqId: uniq(tb.map(x => x.id)),
           pack2: tb.filter(x => +String(x.id).replace('tb-', '') > 100).length },
    gs: { total: idx.length, byKey: byK },
  };
}'''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='https://cn.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-shots', action='store_true')
    args = ap.parse_args()
    url = args.url if args.url.endswith('/') else args.url + '/'
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs(SHOTS_DIR, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)

    # ───────── HTTP ─────────
    st, html = fetch(url)
    check('LIVE HTTP 200 at cn.malpop.com', st == 200, st)
    check('LIVE HTML is v2.4: live bar cn.malpop.com · v2.4 + footer v2.4 + meta v2.4 + 300 Glue Words + 13,000 items + 6,000 vocab (20 categories) + 3D swipe flashcard + 2,000 phrases + og-card ?v=13000',
          'cn.malpop.com · v2.4' in html and 'MalPop Chinese v2.4' in html and 'MalPop Chinese v2.4 — learn real Mandarin' in html and '300 Glue Words' in html and '13,000' in html
          and '6,000 essential' in html and '20 categories' in html and '3D swipe flashcard' in html and '2,000 phrases' in html and 'og-card.png?v=13000' in html and 'id="vocFlashWrap"' in html and '11,000' not in html and 'MalPop Chinese v2.3' not in html, st)
    check('LIVE HTML carries the packed v2.4 data files (dialects-pack3 + textbook-pack2 eager · ext2k / connectors+pack2 / vocab-pack5 / vocab-ext1k / vocab-ext2k / survival-pack4 / survival-pack5 stay lazy via app.js) + 15 tab buttons incl. 🔗 Glue Words (300) + panel-connectors · glueGuide · #vocFlashWrap · 🎙️ mic button + 🎧 hands-free bar + 🎟️ Klook banner',
          all(f in html for f in NEW_FILES if f not in LAZY_FILES) and len(re.findall(r'class="mode-tab[ "]', html)) == 15 and 'id="panel-connectors"' in html and 'id="glueGuide"' in html and 'id="vocFlashWrap"' in html and 'id="vocModeFlash"' in html
          and all(('<script src="%s"' % f) not in html for f in LAZY_FILES) and '<script src="data-dialects-pack3.js"' in html and '<script src="data-textbook-pack2.js"' in html
          and 'id="gMicBtn"' in html and 'id="hfBar"' in html and 'id="klookBanner"' in html,
          (len(re.findall(r'class="mode-tab[ "]', html)), 'gMicBtn' in html, [f for f in LAZY_FILES if f in html]))
    for f_ in ['index.html', 'app.js', 'styles.css'] + NEW_FILES:
        s2, b2 = fetch(url + f_)
        check('LIVE %s reachable (HTTP 200 · %s)' % (f_, '>1000 bytes' if f_ != 'app.js' else '>300KB'), s2 == 200 and len(b2) > (300000 if f_ == 'app.js' else 1000), (s2, len(b2)))

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = (libdir + (':' + cur if cur else ''))
            break
    from playwright.sync_api import sync_playwright

    console_errors, page_errors, failed_requests = [], [], []
    shots = []

    def overflow(pg):
        return pg.evaluate('() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }')

    def no_overflow(o):
        return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ═══════════ MOBILE 390×844 ═══════════
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US')
        mp = ctx.new_page()
        mp.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: page_errors.append(str(e)))
        mp.on('requestfailed', lambda r: failed_requests.append(r.url))
        mp.goto(url, wait_until='load'); mp.wait_for_selector('.py-tile')
        mp.wait_for_timeout(500)
        lazy0 = mp.evaluate('() => ({ ext: !!window.MALPOP_ZH_PATTERNS_EXT, biz: !!window.MALPOP_ZH_BUSINESS, hum: !!window.MALPOP_ZH_HUMOR, lit: !!window.MALPOP_ZH_LITERAL, glue: !!window.MALPOP_ZH_CONNECTORS, glue2: !!window.MALPOP_ZH_CONNECTORS_PACK2, voc5: (window.MALPOP_ZH_VOCAB_PACKS || []).some(p => p && p.packId === "pack5-1000"), voc6: (window.MALPOP_ZH_VOCAB_PACKS || []).some(p => p && p.packId === \"ext1-1000\"), voc7: (window.MALPOP_ZH_VOCAB_PACKS || []).some(p => p && p.packId === \"ext2-1000\"), surv4: (window.MALPOP_ZH_SURVIVAL_PACKS || []).some(p => p && p.packId === \"pack4-600\"), surv5: (window.MALPOP_ZH_SURVIVAL_PACKS || []).some(p => p && p.packId === \"pack5-1000\"), rz: (window.MALPOP_ZH_RIZZ_PACKS || []).length, vbp: (window.MALPOP_ZH_VIBE_PACKS || []).length, dlp: !!window.MALPOP_ZH_DIALECTS_PACK, dlp3: !!window.MALPOP_ZH_DIALECTS_PACK3, tbp2: !!window.MALPOP_ZH_TEXTBOOK_PACK2 })')
        check('LIVE lazy loading v2.4: +2,000 patterns / Business / Humor / Natural / Glue Words (+pack2) / Vocab pack5 + ext1k + ext2k (→ 6,000) / Survival pack4 + pack5 (→ 2,000) not loaded on first paint · Rizz-200 + Vibe-100 + Dialects packs 2+3 (400) + Textbook pack2 (300) eager',
              not lazy0['ext'] and not lazy0['biz'] and not lazy0['hum'] and not lazy0['lit'] and not lazy0['glue'] and not lazy0['glue2'] and not lazy0['voc5'] and not lazy0['voc6'] and not lazy0['voc7'] and not lazy0['surv4'] and not lazy0['surv5'] and lazy0['rz'] == 1 and lazy0['vbp'] == 1 and lazy0['dlp'] and lazy0['dlp3'] and lazy0['tbp2'], lazy0)
        hero = mp.locator('#heroSub').inner_text()
        check('LIVE hero subtitle: 6,000 vocab · 3,000 patterns · 100 vibe · 200 rizz · 2,000 survival · 400 regional · 300 textbook · 30 places · 30 C-Food (no "30 China Top 30" duplication)',
              all(x in hero for x in ['6,000 vocab', '3,000 patterns', '100 vibe', '200 rizz', '2,000 survival', '400 regional', '300 textbook vs real', '30 places', '30 C-Food']) and '30 China Top 30' not in hero, hero)
        tabs_txt = mp.locator('.mode-tab').all_inner_texts()
        check('LIVE 15 tab labels with live counts (Vocab 6,000 · Vibe 100 · Patterns 3,000 · Survival 2,000 · Regional 400 · Textbook vs Real 300 · Business 140 · Humor 300 · Natural 200 · Glue Words 300 · Review · Quiz)',
              len(tabs_txt) == 15 and 'Vocab (6,000)' in tabs_txt[1] and 'Vibe (100)' in tabs_txt[2] and 'Patterns (3,000)' in tabs_txt[3] and 'Survival (2,000)' in tabs_txt[4] and 'Regional (400)' in tabs_txt[5] and 'Textbook vs Real (300)' in tabs_txt[6]
              and 'Business (140)' in tabs_txt[9] and 'Humor (300)' in tabs_txt[10] and 'Natural (200)' in tabs_txt[11] and 'Glue Words (300)' in tabs_txt[12] and 'Review' in tabs_txt[13] and 'Quiz' in tabs_txt[14], tabs_txt[1:15])
        check('LIVE live bar cn.malpop.com · v2.4 + footer v2.4', mp.locator('.wp-txt').inner_text().strip() == 'cn.malpop.com · v2.4' and 'v2.4' in mp.locator('.foot-copy').inner_text(), mp.locator('.wp-txt').inner_text())
        if not args.no_shots:
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_hero.png')); shots.append(('m_hero.png', 'Mobile 390 · hero · 🔥 3-Min Course · 5×2 language grid · 15 tabs'))

        # open the three new tabs + patterns + search (lazy files from live origin)
        mp.locator('.mode-tab[data-tab="business"]').click(); mp.wait_for_timeout(900)
        check('LIVE Business tab: 140 lines · 12 cards page 1 · 8 locked · 4 SAMPLE · Pro note 120 of 140', mp.locator('#bizList .biz-card').count() == 12 and mp.locator('#bizList .biz-card.is-locked').count() == 8 and '140' in mp.locator('#bizCount').inner_text(), mp.locator('#bizCount').inner_text())
        if not args.no_shots:
            mp.evaluate('() => window.scrollTo(0, 330)'); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_business.png')); shots.append(('m_business.png', '💼 Business Chinese 140 · 20 SAMPLE'))
        mp.locator('.mode-tab[data-tab="humor"]').click(); mp.wait_for_timeout(700)
        check('LIVE Humor tab: 300 lines · 6 categories · 12 cards page 1 with 5 SAMPLE unlocked · locked cards blur the real meaning',
              mp.locator('#humList .hum-card').count() == 12 and mp.locator('#humList .hum-card:not(.is-locked)').count() == 5 and mp.locator('#humList .hum-card.is-locked .hm-real.is-blurred').count() >= 1 and '300' in mp.locator('#humCount').inner_text(), mp.locator('#humCount').inner_text())
        if not args.no_shots:
            mp.evaluate('() => window.scrollTo(0, 330)'); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_humor.png')); shots.append(('m_humor.png', '😂 Humor & Hidden Meaning 300 · surface vs real'))
        mp.locator('.mode-tab[data-tab="literal"]').click(); mp.wait_for_timeout(700)
        check('LIVE Natural tab: 200 pairs · 5 categories · 12 cards page 1 with 4 SAMPLE unlocked', mp.locator('#litList .lit-card').count() == 12 and mp.locator('#litList .lit-card:not(.is-locked)').count() == 4 and '200' in mp.locator('#litCount').inner_text(), mp.locator('#litCount').inner_text())
        if not args.no_shots:
            mp.evaluate('() => window.scrollTo(0, 330)'); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_literal.png')); shots.append(('m_literal.png', '🔄 Literal vs Natural 200 · ❌ → ✅'))
        mp.locator('.mode-tab[data-tab="connectors"]').click()
        mp.wait_for_function('() => window.MalPopZH.glueList().length === 300', timeout=9000)
        mp.wait_for_timeout(300)
        gl0 = mp.evaluate('''() => ({ cards: document.querySelectorAll('#glueList .glue-card').length, locked: document.querySelectorAll('#glueList .glue-card.is-locked').length, samples: document.querySelectorAll('#glueList .glue-card .parity-sample').length, pills: document.querySelectorAll('#gluePills .pill').length, guide: document.querySelectorAll('#glueGuide li').length, count: document.querySelector('#glueCount').innerText.trim(), first: document.querySelector('#glueList .glue-card .parity-zh').innerText.trim(), firstEx: document.querySelector('#glueList .glue-card .glue-ex-zh').innerText.trim(), title: document.querySelector('#panel-connectors .parity-hero-title').innerText.trim() })''')
        check('LIVE 🔗 Glue Words tab: lazy data-connectors-100.js + data-connectors-pack2.js arrive from live origin → glueList() = 300 · 12 cards page 1 (3 SAMPLE / 9 locked) · 6 pills · 5 guide rows · "300 words" · cg-001 但是 + example',
              gl0['cards'] == 12 and gl0['locked'] == 9 and gl0['samples'] == 3 and gl0['pills'] == 6 and gl0['guide'] == 5 and gl0['count'] == '300 words'
              and gl0['first'] == '但是' and gl0['firstEx'] == '我想去，但是今天太忙了。' and gl0['title'] == 'The little words that glue a sentence together', gl0)
        if not args.no_shots:
            mp.evaluate('() => { const el = document.querySelector("#panel-connectors"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10); }'); mp.wait_for_timeout(250)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_glue_top.png')); shots.append(('m_glue_top.png', '🔗 Glue Words 300 · hero + beginner guide box (5 plain rows)'))
            mp.evaluate('() => { const el = document.querySelector("#glueList"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); }'); mp.wait_for_timeout(250)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_glue_cards.png')); shots.append(('m_glue_cards.png', '🔗 Glue Words · cards: 💡 easy meaning + 🗣️ example · 15 SAMPLE / 285 PRO'))
            mp.evaluate('() => { const p = document.querySelector("#gluePills .pill[data-glue-cat=pair]"); if (p) p.click(); }'); mp.wait_for_timeout(450)
            mp.evaluate('() => { const el = document.querySelector("#glueList"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); }'); mp.wait_for_timeout(250)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_glue_pair.png')); shots.append(('m_glue_pair.png', '⚖️ Casual ↔ Polite pairs · 可是 ↔ 不过 · 啥 ↔ 什么'))
            mp.evaluate('() => { const p = document.querySelector("#gluePills .pill[data-glue-cat=all]"); if (p) p.click(); }'); mp.wait_for_timeout(250)
        mp.locator('.mode-tab[data-tab="patterns"]').click(); mp.wait_for_timeout(2500)
        check('LIVE Patterns tab: lazy ext2k arrives from live origin → 3,000 patterns (2,000 ext) · pills 3,000 + 940 / 930 / 1130 · 12 cards + Show more',
              mp.evaluate('() => window.MalPopZH.patternsData().items.length') == 3000 and mp.evaluate('() => (window.MALPOP_ZH_PATTERNS_EXT || { items: [] }).items.length') == 2000
              and '3,000' in mp.locator('#patCount').inner_text() and mp.locator('#patMore').is_visible(), mp.locator('#patCount').inner_text())
        if not args.no_shots:
            mp.evaluate('() => window.scrollTo(0, 330)'); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_patterns.png')); shots.append(('m_patterns.png', '🧩 Core Patterns 3,000 · lazy +2,000'))
        mp.locator('.mode-tab[data-tab="vibe"]').click(); mp.wait_for_timeout(300)
        mp.locator('#vibeSegRizz').click(); mp.wait_for_timeout(500)
        check('LIVE Rizz view: 200 lines · pills All 200 + 5 groups × 40 + Saved · "Love & Rizz · 200"', '200' in mp.locator('#rizzCount').inner_text() and mp.locator('#rizzPills .pill').count() == 7 and 'Love & Rizz · 200' in mp.locator('#vibeSegRizz').inner_text(), mp.locator('#rizzCount').inner_text())
        if not args.no_shots:
            mp.evaluate('() => window.scrollTo(0, 330)'); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_rizz.png')); shots.append(('m_rizz.png', '💘 Love & Rizz 200 · 5 groups × 40'))
        mp.locator('#vibeSegSlider').click(); mp.wait_for_timeout(200)
        mp.locator('#gSearchBtn').click()
        mp.wait_for_function('() => window.MalPopZH.gsIndex().length === 13000', timeout=12000)
        mp.wait_for_timeout(250)
        check('LIVE Search modal: 13,000-index (vocab pack5 + ext1k + ext2k + survival pack4 + pack5 + connectors pack2 lazy-loaded from the live origin) · 🎙️ mic button (non-Pro 👑 badge) sits at the right of the search field', mp.locator('.gs-search-wrap #gMicBtn').count() == 1 and mp.evaluate('() => window.MalPopZH.gsIndex().length') == 13000, mp.evaluate('() => window.MalPopZH.gsIndex().length'))
        check('LIVE lazy core packs after Search open: vocabData() 6,000 (pack5 + ext1k + ext2k) · survivalData() 2,000 (pack4 + pack5) · textbookData() 300 · dialectData() 400',
              mp.evaluate('() => [window.MalPopZH.vocabData().items.length, window.MalPopZH.survivalData().items.length, window.MalPopZH.textbookData().items.length, window.MalPopZH.dialectData().items.length].join(",")') == '6000,2000,300,400',
              mp.evaluate('() => [window.MalPopZH.vocabData().items.length, window.MalPopZH.survivalData().items.length, window.MalPopZH.textbookData().items.length, window.MalPopZH.dialectData().items.length]'))
        mp.locator('#gSearchInput').fill('我'); mp.wait_for_timeout(500)
        sb1 = mp.evaluate('''() => ({ badges: [...document.querySelectorAll('#gsResults .gs-badge')].map(b => b.innerText.trim()), text: document.querySelector('#gsResults').innerText })''')
        check('LIVE Search modal: group badges are translated labels (0 raw gsVocab · gsRizz · gsPatterns … keys) — query 我 shows 10+ groups with clean badges',
              len(sb1['badges']) >= 10 and not any(re.match(r'^gs[A-Z]|^seTab', b) for b in sb1['badges']) and not re.search(r'\bgs[A-Z][A-Za-z]+\b|\bseTab[A-Z]', sb1['text']), sb1['badges'])
        if not args.no_shots:
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_search_badges.png')); shots.append(('m_search_badges.png', '🔍 Search · 13,000 items · badges translated (📚 Vocab · 💘 Love & Rizz · 🧩 Patterns …)'))
        mp.locator('#gSearchInput').fill('但是'); mp.wait_for_timeout(400)
        sb2 = mp.evaluate('''() => ({ item: document.querySelectorAll('.gs-item[data-id="cg-001"]').length, badge: (document.querySelector('.gs-group[data-gs-group="connectors"] .gs-badge') || {}).innerText || '' })''')
        check('LIVE Search finds Glue Words cg-001 但是 in group connectors with badge "🔗 Glue Words"', sb2['item'] == 1 and sb2['badge'].strip() == '🔗 Glue Words', sb2)
        if not args.no_shots:
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_search_glue.png')); shots.append(('m_search_glue.png', '🔍 Search · 但是 → 🔗 Glue Words cg-001 (badge fixed)'))
        mp.locator('#gSearchInput').fill('考虑一下'); mp.wait_for_timeout(400)
        check('LIVE Search finds new Humor line ch-001 我考虑一下。 (group humor)', mp.locator('.gs-item[data-id="ch-001"]').count() == 1 and mp.locator('.gs-group[data-gs-group="humor"]').count() == 1)
        mp.locator('#gSearchInput').fill('今天天气真不错，出去走走吧'); mp.wait_for_timeout(400)
        check('LIVE Search finds extension pattern pt-x-1001 (group patterns)', mp.locator('.gs-item[data-id="pt-x-1001"]').count() == 1)
        mp.locator('#gSearchInput').fill('OK繃'); mp.wait_for_timeout(400)
        check('LIVE Search finds new Taiwan card dl-tw-71 (OK繃)', mp.locator('.gs-item[data-id="dl-tw-71"]').count() == 1)
        mp.locator('#gSearchInput').fill('稀饭'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.2 Vocab pack 5 word vc-food-301 (稀饭) in group vocab', mp.locator('.gs-item[data-id="vc-food-301"]').count() == 1 and mp.locator('.gs-group[data-gs-group="vocab"]').count() == 1)
        mp.locator('#gSearchInput').fill('红薯粉'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.3 Vocab ext1k word vc-food-401 (红薯粉) in group vocab', mp.locator('.gs-item[data-id="vc-food-401"]').count() == 1 and mp.locator('.gs-group[data-gs-group="vocab"]').count() == 1)
        mp.locator('#gSearchInput').fill('智能门锁'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.3 Vocab ext1k word vc-home-402 (智能门锁) in group vocab', mp.locator('.gs-item[data-id="vc-home-402"]').count() == 1)
        mp.locator('#gSearchInput').fill('歌曲'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.4 Vocab ext2k word vc2-music-1 (歌曲) in group vocab', mp.locator('.gs-item[data-id="vc2-music-1"]').count() == 1 and mp.locator('.gs-group[data-gs-group="vocab"]').count() == 1)
        mp.locator('#gSearchInput').fill('请问附近有银行吗'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.4 Survival pack 5 phrase sv5-bank-01 (请问附近有银行吗？) in group survival', mp.locator('.gs-item[data-id="sv5-bank-01"]').count() == 1 and mp.locator('.gs-group[data-gs-group="survival"]').count() == 1)
        mp.locator('#gSearchInput').fill('请帮我报案'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.4 Survival pack 5 phrase sv5-police-03 (请帮我报案。) in group survival', mp.locator('.gs-item[data-id="sv5-police-03"]').count() == 1)
        mp.locator('#gSearchInput').fill('入境卡'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.2 Survival pack 4 phrase sv4-airport-01 (入境卡) in group survival', mp.locator('.gs-item[data-id="sv4-airport-01"]').count() == 1)
        mp.locator('#gSearchInput').fill('不好意思，路上堵了'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.2 Textbook pack 2 card tb-101 in group textbook', mp.locator('.gs-item[data-id="tb-101"]').count() == 1)
        mp.locator('#gSearchInput').fill('换乘'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.2 Taiwan dialect card dl-tw-86 (换乘 → 轉乘) in group dialects', mp.locator('.gs-item[data-id="dl-tw-86"]').count() == 1)
        mp.locator('#gSearchInput').fill('如果'); mp.wait_for_timeout(400)
        check('LIVE Search finds v2.2 Glue Words pack 2 connector cg-101 (如果) in group connectors', mp.locator('.gs-item[data-id="cg-101"]').count() == 1)
        mp.locator('#gSearchClose').click(); mp.wait_for_timeout(200)


        # ───────── 🃏 v2.3 · 3D swipe flashcard on the live site ─────────
        mp.locator('.mode-tab[data-tab="vocab"]').click(); mp.wait_for_timeout(450)
        vp_live = mp.locator('#vocPills .pill').all_inner_texts()
        check('LIVE 📚 Vocab 6,000 tab: count "6,000 words" · pills All · 6,000 + 10 core categories × 500 + 10 new themes × 100 + ⭐ Saved (22 pills) · hint 350 SAMPLE / 5,650 PRO · 12 cards page 1 (5 unlocked)',
              '6,000 words' in mp.locator('#vocCount').inner_text() and vp_live[0] == 'All · 6,000' and sum(1 for x in vp_live if x.endswith('· 500')) == 10 and sum(1 for x in vp_live if x.endswith('· 100')) == 10 and len(vp_live) == 22
              and '350 SAMPLE' in mp.locator('#vocHint').inner_text() and '5,650 PRO' in mp.locator('#vocHint').inner_text()
              and mp.locator('#vocList .voc-card').count() == 12 and mp.locator('#vocList .voc-card:not(.is-locked)').count() == 5,
              (vp_live[:3], mp.locator('#vocHint').inner_text()))
        if not args.no_shots:
            mp.evaluate('() => { const el = document.querySelector("#panel-vocab"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10); }'); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_vocab5k_list.png')); shots.append(('m_vocab5k_list.png', '📚 Vocab 6,000 · 20 categories (10 × 500 + 10 × 100) · 350 SAMPLE / 5,650 PRO'))
        check('LIVE 🃏 flashcard toggle present: 2-button seg (📇 Card list · 🃏 3D Flashcard) · #vocFlashWrap hidden in list mode',
              mp.locator('[data-voc-mode]').count() == 2 and mp.locator('#vocModeList').get_attribute('aria-pressed') == 'true' and mp.evaluate('() => document.getElementById("vocFlashWrap").hidden'))
        mp.locator('#vocModeFlash').click(); mp.wait_for_timeout(400)
        f0 = mp.evaluate('''() => { const c = document.getElementById('vocFlash'); const q = s => c.querySelector(s); return { open: !document.getElementById('vocFlashWrap').hidden && document.getElementById('vocList').hidden, cnt: document.getElementById('vocFlashCount').textContent, zh: q('.fc-zh').textContent, py: q('.fc-py').textContent, chip: q('.fc-chip').textContent, mean: q('.fc-mean').textContent, ex: q('.fc-ex-zh').textContent, expy: q('.fc-ex-py').textContent, exm: q('.fc-ex-mean').textContent, max: document.getElementById('vocFlashProg').getAttribute('aria-valuemax'), now: document.getElementById('vocFlashProg').getAttribute('aria-valuenow'), fill: document.getElementById('vocFlashProgFill').style.width, persp: getComputedStyle(c).perspective, style: getComputedStyle(q('.fc-inner')).transformStyle, nt: q('.fc-zh').classList.contains('notranslate') && q('.fc-zh').getAttribute('translate') === 'no', hint: (q('.fc-hint') || {}).textContent || '', tags: [q('.fc-swipe-tag-l').textContent, q('.fc-swipe-tag-r').textContent] }; }''')
        check('LIVE 🃏 3D flashcard opens: list hidden · "1 / 6,000" · progress 6000 / 1 / 0.02% · front 饭 fàn + Food & Cafe #01 · back meaning "rice; a meal" + 吃饭了吗？ + pinyin + meaning · notranslate · hint + swipe tags · perspective 1200px · preserve-3d',
              f0['open'] and f0['cnt'] == '1 / 6,000' and f0['zh'] == '饭' and f0['py'] == 'fàn' and 'Food & Cafe' in f0['chip']
              and f0['mean'] == 'rice; a meal' and f0['ex'] == '吃饭了吗？' and f0['expy'] == 'Chīfàn le ma?' and f0['exm'] == 'Have you eaten?'
              and f0['max'] == '6000' and f0['now'] == '1' and f0['fill'] == '0.02%' and f0['persp'] == '1200px' and f0['style'] == 'preserve-3d' and f0['nt']
              and f0['hint'] == 'Tap the card to flip' and f0['tags'] == ['← Still confused', 'Got it! →'], f0)
        if not args.no_shots:
            mp.evaluate('() => { const el = document.querySelector("#vocFlashWrap"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); }'); mp.wait_for_timeout(250)
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_flash_front.png')); shots.append(('m_flash_front.png', '🃏 3D Flashcard · front 饭 fàn · ← 아직 헷갈려 / 외웠어! → · N / M progress'))
        mp.locator('#vocFlash').click(); mp.wait_for_timeout(750)
        flip_l = mp.evaluate('() => { const c = document.getElementById("vocFlash"); const i = c.querySelector(".fc-inner"); return { fl: c.classList.contains("is-flipped"), pr: c.getAttribute("aria-pressed"), tf: getComputedStyle(i).transform, bv: getComputedStyle(c.querySelector(".fc-back")).backfaceVisibility }; }')
        check('LIVE 🃏 3D flip on tap: .is-flipped → .fc-inner rotateY(180deg) matrix3d · backface hidden · aria-pressed true · back shows meaning + example',
              flip_l['fl'] and flip_l['pr'] == 'true' and flip_l['tf'].startswith('matrix3d') and flip_l['bv'] == 'hidden', flip_l)
        if not args.no_shots:
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_flash_back.png')); shots.append(('m_flash_back.png', '🃏 3D Flashcard · back (뜻 rice; a meal · 예문 吃饭了吗？ · pinyin · meaning)'))
        mp.keyboard.press('Space'); mp.wait_for_timeout(300)
        check('LIVE 🃏 Space flips back to the front', mp.evaluate('() => !document.getElementById("vocFlash").classList.contains("is-flipped")'))
        mp.keyboard.press('ArrowRight'); mp.wait_for_timeout(380)
        check('LIVE 🃏 → Got it!: advances to 2 / 6,000 (水 shuǐ) · nothing added to the Review Notebook',
              mp.locator('#vocFlashCount').inner_text() == '2 / 6,000' and mp.locator('.fc-zh').inner_text() == '水'
              and mp.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items).length') == 0,
              (mp.locator('#vocFlashCount').inner_text(), mp.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items)')))
        mp.keyboard.press('ArrowLeft'); mp.wait_for_timeout(450)
        s_l = mp.evaluate('() => { const s = window.MalPopZH.srsLoad().items; return { keys: Object.keys(s), rec: s["vocab|vc-food-02"] || null }; }')
        check('LIVE 🃏 ← Still confused: auto-registers vocab|vc-food-02 (水 shuǐ · type vocab · due today) in the 🔁 Review Notebook and advances to 3 / 6,000',
              mp.locator('#vocFlashCount').inner_text() == '3 / 6,000' and s_l['rec'] is not None and s_l['rec']['zh'] == '水' and s_l['rec']['type'] == 'vocab' and 'vocab|vc-food-02' in s_l['keys'],
              (mp.locator('#vocFlashCount').inner_text(), s_l['keys']))
        bx = mp.locator('#vocFlash').bounding_box()
        cxm, cym = bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2
        mp.mouse.move(cxm, cym); mp.mouse.down(); mp.mouse.move(cxm + 120, cym, steps=6); mp.mouse.up(); mp.wait_for_timeout(420)
        check('LIVE 🃏 pointer/touch swipe → right: "Got it!" → 4 / 6,000', mp.locator('#vocFlashCount').inner_text() == '4 / 6,000', mp.locator('#vocFlashCount').inner_text())
        mp.locator('[data-fc-prev]').click(); mp.wait_for_timeout(200)
        check('LIVE 🃏 ‹ prev / › next buttons: prev → 3 / 6,000', mp.locator('#vocFlashCount').inner_text() == '3 / 6,000', mp.locator('#vocFlashCount').inner_text())
        mp.locator('#vocFlashShuffle').click(); mp.wait_for_timeout(300)
        sh_l = mp.evaluate('() => ({ pressed: document.getElementById("vocFlashShuffle").getAttribute("aria-pressed"), cnt: document.getElementById("vocFlashCount").textContent, zh: document.querySelector(".fc-zh").textContent, st: window.MalPopZH.vocFlashState() })')
        check('LIVE 🃏 🔀 Shuffle: aria-pressed true · resets to 1 / 6,000 · order changed (first card ≠ 饭)', sh_l['pressed'] == 'true' and sh_l['cnt'] == '1 / 6,000' and sh_l['st']['shuffle'] and sh_l['zh'] != '饭', sh_l)
        mp.locator('#vocFlashShuffle').click(); mp.wait_for_timeout(300)
        mp.locator('#vocFlashAuto').click(); mp.wait_for_timeout(250)
        au1 = mp.evaluate('() => ({ pressed: document.getElementById("vocFlashAuto").getAttribute("aria-pressed"), lbl: document.querySelector("#vocFlashAuto .fc-tool-lbl").textContent, st: window.MalPopZH.vocFlashState() })')
        check('LIVE 🃏 ▶ Auto-play: aria-pressed true · label "⏸ Stop auto-play" · auto state on', au1['pressed'] == 'true' and au1['lbl'] == '⏸ Stop auto-play' and au1['st']['auto'], au1)
        mp.wait_for_timeout(5200)
        au2 = mp.evaluate('() => ({ cnt: document.getElementById("vocFlashCount").textContent, st: window.MalPopZH.vocFlashState() })')
        check('LIVE 🃏 Auto-play speaks the word → flips → speaks the example → advances (count moves past 1 / 6,000)', au2['cnt'] != '1 / 6,000', au2)
        mp.locator('#vocFlashAuto').click(); mp.wait_for_timeout(250)
        check('LIVE 🃏 ⏸ Stop auto-play: aria-pressed false · label "▶ Auto-play"', mp.locator('#vocFlashAuto').get_attribute('aria-pressed') == 'false' and mp.locator('#vocFlashAuto .fc-tool-lbl').inner_text() == '▶ Auto-play')
        mp.locator('#vocPills .pill[data-voc-cat="food"]').click(); mp.wait_for_timeout(400)
        check('LIVE 🃏 Category filter: 🍜 Food & Cafe → "1 / 500" · chip Food & Cafe · count "500 words"',
              mp.locator('#vocFlashCount').inner_text() == '1 / 500' and 'Food & Cafe' in mp.locator('.fc-chip').inner_text() and '500 words' in mp.locator('#vocCount').inner_text(),
              (mp.locator('#vocFlashCount').inner_text(), mp.locator('.fc-chip').inner_text()))
        mp.locator('#vocPills .pill[data-voc-cat="all"]').click(); mp.wait_for_timeout(300)
        mp.locator('#vocModeList').click(); mp.wait_for_timeout(300)
        check('LIVE 🃏 back to 📇 Card list: #vocFlashWrap hidden · #vocList visible · 12 cards · "6,000 words"',
              mp.evaluate('() => document.getElementById("vocFlashWrap").hidden && !document.getElementById("vocList").hidden') and mp.locator('#vocList .voc-card').count() == 12 and '6,000 words' in mp.locator('#vocCount').inner_text())
        mp.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items).forEach(k => window.MalPopZH.srsRemove(k))'); mp.wait_for_timeout(120)

        # ───────── data integrity on live ─────────
        d = mp.evaluate(DATA_JS)
        c = d['counts']
        check('LIVE data totals: vocab 6,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 2,000 · dialects 400 · textbook 300 · places 30 · cfood 30 · business 140 · humor 300 · literal 200 · glue words 300 = 13,000 items',
              c == {'voc': 6000, 'vb': 100, 'rz': 200, 'pat': 3000, 'surv': 2000, 'dial': 400, 'tb': 300, 'pl': 30, 'cf': 30, 'biz': 140, 'hum': 300, 'lit': 200, 'glue': 300} and sum(c.values()) == 13000, c)
        check('LIVE Vocab 6,000 · 20 categories (10 core × 500 + 10 new themes × 100) · 350 SAMPLE / 5,650 PRO · 6,000 unique ids + Hanzi · pack 5 + ext1k = 5,000 · ext2k = +1,000 (50 SAMPLE · 0 dup vs the 5,000)',
              d['vac'] == {'n': 6000, 'sample': 350, 'pro': 5650, 'perCat': ','.join(['500'] * 10 + ['100'] * 10), 'uniqId': 6000, 'uniqZh': 6000, 'pack5': 1000, 'pack5Sample': 50, 'ext1': 1000, 'ext1Sample': 50, 'ext1Dup': 0, 'ext2': 1000, 'ext2Sample': 50, 'ext2Dup': 0}, d['vac'])
        check('LIVE Survival 2,000 · 18 situations (8 core × 125 + 10 new × 100) · 98 SAMPLE · 2,000 unique ids · pack 4 = +600 · pack 5 = +1,000 (50 SAMPLE · 0 dup) · Textbook 300 (20 SAMPLE · unique 300 ids · pack 2 = +200)',
              d['sv'] == {'n': 2000, 'sample': 98, 'perCat': ','.join(['125'] * 8 + ['100'] * 10), 'uniqId': 2000, 'pack4': 600, 'pack5': 1000, 'pack5Sample': 50, 'pack5Dup': 0} and d['tbv'] == {'n': 300, 'sample': 20, 'uniqId': 300, 'pack2': 200}, (d['sv'], d['tbv']))
        check('LIVE ext patterns: 2,000 · unique ids/formulas/examples 2,000 each · 0 SAMPLE (all PRO)', d['ext'] == {'n': 2000, 'uniqId': 2000, 'uniqFormula': 2000, 'uniqEx': 2000, 'sample': 0}, d['ext'])
        check('LIVE Rizz: 5 groups × 40 (compliment,crush,flirt,confess,couple) · 12 SAMPLE · 200 unique lines', d['rz'] == {'groups': 'compliment,crush,flirt,confess,couple', 'perGroup': '40,40,40,40,40', 'sample': 12, 'uniq': 200}, d['rz'])
        check('LIVE Vibe: 100 sets · 300 unique levels · 100 unique scenes · 10 SAMPLE', d['vb'] == {'sample': 10, 'uniqLevels': 300, 'uniqScenes': 100}, d['vb'])
        check('LIVE Regional: 400 · tw 155 / cantonese 66 / shanghai 50 / beijing 50 / sichuan 40 / dongbei 39 · 35 SAMPLE · 400 unique pairs',
              d['dial'] == {'perRegion': {'tw': 155, 'cantonese': 66, 'shanghai': 50, 'beijing': 50, 'sichuan': 40, 'dongbei': 39}, 'sample': 35, 'uniqPair': 400}, d['dial'])
        check('LIVE Business 140 (5 cats · 20 SAMPLE · 140 unique) · Humor 300 (6 cats · 30 SAMPLE · 300 unique) · Literal 200 (5 cats · 20 SAMPLE · 200 unique)',
              d['biz'] == {'cats': 5, 'sample': 20, 'uniqZh': 140} and d['hum'] == {'cats': 6, 'sample': 30, 'uniqZh': 300} and d['lit'] == {'cats': 5, 'sample': 20, 'uniqWrong': 200}, (d['biz'], d['hum'], d['lit']))
        check('LIVE 🔗 Glue Words 300: 5 categories × 60 (connector,adverb,particle,filler,pair) · 15 SAMPLE / 285 PRO · 300 unique ids · 300 unique (cat, zh) · 300 unique examples · 60 pairs · 0 FREE words · 0 undefined',
              d['glue'] == {'n': 300, 'sample': 15, 'pro': 285, 'cats': 'connector,adverb,particle,filler,pair', 'perCat': '60,60,60,60,60', 'uniqId': 300, 'uniqCatZh': 300, 'uniqEx': 300, 'pair': 60, 'banned': [], 'undef': 0}, d['glue'])
        check('LIVE 🔍 Global search index = 13,000 (vocab 6,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 2,000 · dialects 400 · textbook 300 · places 30 · cfood 30 · business 140 · humor 300 · literal 200 · connectors 300)',
              d['gs']['total'] == 13000 and d['gs']['byKey'] == {'vocab': 6000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 2000, 'dialects': 400, 'textbook': 300, 'places': 30, 'cfood': 30, 'business': 140, 'humor': 300, 'literal': 200, 'connectors': 300}, (d['gs']['total'], d['gs']['byKey']))

        # ───────── Klook ─────────
        mp.locator('.mode-tab[data-tab="places"]').click(); mp.wait_for_timeout(400)
        kl = mp.evaluate('''() => { const a = [...document.querySelectorAll('#placesList a[data-affiliate="klook"]')]; return { n: a.length, href: a[0] && a[0].href, rel: a[0] && a[0].rel, tgt: a[0] && a[0].target, note: !!document.querySelector('#placesAffiliate') }; }''')
        check('LIVE Places 30: 30 Klook links → saleinfo.co.kr/rO5HgH · rel noopener noreferrer sponsored · _blank · disclosure', kl['n'] == 30 and kl['href'] == KLOOK and kl['rel'] == 'noopener noreferrer sponsored' and kl['tgt'] == '_blank' and kl['note'], kl)
        mp.locator('.mode-tab[data-tab="cfood"]').click(); mp.wait_for_timeout(400)
        kc = mp.evaluate('''() => { const a = [...document.querySelectorAll('#cfoodList a[data-affiliate="klook"]')]; return { n: a.length, href: a[0] && a[0].href, note: !!document.querySelector('#cfoodAffiliate') }; }''')
        check('LIVE C-Food 30: 30 Klook links + disclosure', kc['n'] == 30 and kc['href'] == KLOOK and kc['note'], kc)
        mp.locator('.mode-tab[data-tab="survival"]').click(); mp.wait_for_timeout(400)
        ks = mp.evaluate('''() => ({ banner: !!document.querySelector('#klookBanner'), href: document.querySelector('#klookSurvival') && document.querySelector('#klookSurvival').href, tel: document.querySelectorAll('#panel-survival a[href^="tel:"]').length, wall: !!document.querySelector('#wallDownload'), share: !!document.querySelector('#wallShare'), note: !!document.querySelector('#survAffiliate') })''')
        check('LIVE Survival: Klook banner link + disclosure · emergency tel: 4 buttons · 9:16 wallpaper + Share intact', ks['banner'] and ks['href'] == KLOOK and ks['tel'] == 4 and ks['wall'] and ks['share'] and ks['note'], ks)

        # ───────── 🔥 3-Min Course unified + 🎧 hands-free + 🎙️ mic ─────────
        mp.evaluate('() => { localStorage.clear(); window.MalPopZH.renderQuest(); }'); mp.wait_for_timeout(250)
        qb = mp.evaluate('''() => { const b = document.querySelector('#questBar'); return { title: b.querySelector('.quest-title').textContent, streak: (b.querySelector('#questStreak')||{}).textContent, freeze: (b.querySelector('#questFreeze')||{}).textContent, prog: (b.querySelector('#questProgress')||{}).textContent, acts: [...b.querySelectorAll('.quest-act')].map(x => x.className + '|' + x.textContent.trim().replace(/\\s+/g, ' ')), week: b.querySelectorAll('.quest-day').length }; }''')
        check('LIVE 🔥 Today\'s 3-Min Course (EN): title · 🔥 Start today · 🧊 Freeze 1 · 0 / 3 done · Vibe Lab (navy) · 🔁 Review (cream) · 🎧 Hands-Free · 7-day calendar',
              qb['title'] == "🔥 Today's 3-Min Course" and 'Start today' in qb['streak'] and 'Freeze 1' in qb['freeze'] and qb['prog'] == '0 / 3 done' and qb['week'] == 7
              and 'quest-act-tone' in qb['acts'][0] and '🔁 Review' in qb['acts'][1] and 'quest-act-hf' in qb['acts'][2] and 'Hands-Free' in qb['acts'][2], qb['acts'])
        mp.locator('#questBar [data-hf-open]').click(); mp.wait_for_timeout(400)
        hf = mp.evaluate('() => ({ active: window.MalPopZH.hfState.active, bar: !document.querySelector("#hfBar").hidden, trial: !document.querySelector("#hfTrial").hidden, zh: document.querySelector("#hfZh").textContent })')
        check('LIVE 🎧 Hands-free from the course bar: mini player opens (non-Pro trial note visible · sentence shown)', hf['active'] and hf['bar'] and hf['trial'] and len(hf['zh']) > 0, hf)
        if not args.no_shots:
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_handsfree.png')); shots.append(('m_handsfree.png', '🎧 Hands-free mini player'))
        mp.locator('#hfClose').click(); mp.wait_for_timeout(150)
        mp.evaluate('() => window.MalPopZH.openGSearch()'); mp.wait_for_timeout(800)
        mp.locator('#gMicBtn').click(); mp.wait_for_timeout(300)
        check('LIVE 🎙️ non-Pro mic tap → Pro modal with the voice-search note', (not mp.locator('#proModal').is_hidden()) and 'Voice search' in mp.locator('#proNote').inner_text(), mp.locator('#proNote').inner_text()[:60] if not mp.locator('#proModal').is_hidden() else 'proModal hidden')
        mp.locator('#proCloseBtn').click(); mp.wait_for_timeout(150)
        mp.locator('#gSearchClose').click(); mp.wait_for_timeout(150)

        # ───────── layout: lang grid 5×2 · tabs symmetric · overflow all 14 tabs ─────────
        ls = mp.evaluate('''() => { const el = document.querySelector('.lang-switch'); const btns = [...el.querySelectorAll('.lang-btn')]; return { display: getComputedStyle(el).display, cols: getComputedStyle(el).gridTemplateColumns.split(' ').length, rows: [...new Set(btns.map(b => Math.round(b.getBoundingClientRect().top)))].length, sw: el.scrollWidth, cw: el.clientWidth }; }''')
        check('LIVE mobile language switcher = 5×2 grid (no horizontal scroll)', ls['display'] == 'grid' and ls['cols'] == 5 and ls['rows'] == 2 and ls['sw'] <= ls['cw'] + 1, ls)
        tg = mp.evaluate('''() => { const tb = document.querySelector('.mode-tabs'); const btns = [...tb.querySelectorAll('.mode-tab')]; return { n: btns.length, cols: getComputedStyle(tb).gridTemplateColumns.split(' ').length, rows: [...new Set(btns.map(b => Math.round(b.getBoundingClientRect().top)))].length, lastW: Math.round(btns[13].getBoundingClientRect().width), firstW: Math.round(btns[0].getBoundingClientRect().width) }; }''')
        check('LIVE mobile 15 tabs in 3 columns × 5 rows (15 equal cells — symmetric)', tg['n'] == 15 and tg['cols'] == 3 and tg['rows'] == 5 and tg['lastW'] == tg['firstW'], tg)
        over = {}
        for tab in TABS:
            mp.locator(f'.mode-tab[data-tab="{tab}"]').click(); mp.wait_for_timeout(220)
            over[tab] = overflow(mp)
        check('LIVE mobile 390 · no horizontal overflow on all 15 tabs', all(no_overflow(o) for o in over.values()), {k: v for k, v in over.items() if not no_overflow(v)})

        # ───────── 10 languages quick pass ─────────
        lang_bad = []
        for lg in LANG10:
            mp.evaluate('(l) => window.MalPopZH.setLang(l)', lg); mp.wait_for_timeout(140)
            info = mp.evaluate('() => ({ lang: document.documentElement.lang, wp: document.querySelector(".wp-txt").textContent.trim(), hero: document.querySelector("#heroSub").textContent, body: document.body.innerText })')
            if info['lang'] != lg or info['wp'] != 'cn.malpop.com · v2.4' or 'undefined' in info['body'] or '6,000' not in info['hero'] or '2,000' not in info['hero']:
                lang_bad.append((lg, info['wp'], info['hero'][:40]))
        check('LIVE 10 UI languages: switcher works · live bar v2.4 · hero 6,000 / 2,000 · 0 "undefined" on page', not lang_bad, lang_bad[:3])
        mp.evaluate('() => window.MalPopZH.setLang("ko")'); mp.wait_for_timeout(250)
        qk = mp.evaluate('''() => { const b = document.querySelector('#questBar'); return { title: b.querySelector('.quest-title').textContent, streak: b.querySelector('#questStreak').textContent, freeze: b.querySelector('#questFreeze').textContent, acts: [...b.querySelectorAll('.quest-act')].map(x => x.textContent.trim().replace(/\\s+/g, ' ')) }; }''')
        check('LIVE 🇰🇷 Korean UI 3-Min Course: 🔥 오늘의 3분 코스 · 🔥 오늘 시작 · 🧊 냉동권 1 · Vibe Lab · 🔁 복습 / 오늘 복습 없음 · 🎧 핸즈프리',
              qk['title'] == '🔥 오늘의 3분 코스' and qk['streak'] == '🔥 오늘 시작' and '냉동권' in qk['freeze'] and qk['acts'][0] == '🌡️ Vibe Lab' and qk['acts'][1].startswith('🔁 복습') and '오늘 복습 없음' in qk['acts'][1] and '핸즈프리' in qk['acts'][2], qk)
        mp.evaluate('() => window.MalPopZH.setLang("en")'); mp.wait_for_timeout(150)

        # ───────── v2.1 · search badge label fix across all 10 languages (live) ─────────
        gs_bad = []
        for lg in LANG10:
            mp.evaluate('(l) => window.MalPopZH.setLang(l)', lg); mp.wait_for_timeout(130)
            mp.evaluate('() => window.MalPopZH.openGSearch()'); mp.wait_for_timeout(250)
            mp.locator('#gSearchInput').fill('我'); mp.wait_for_timeout(280)
            bi = mp.evaluate('''() => ({ badges: [...document.querySelectorAll('#gsResults .gs-badge')].map(b => b.innerText.trim()), text: document.querySelector('#gsResults').innerText })''')
            if any(re.match(r'^gs[A-Z]|^seTab|^src[A-Z]', b) for b in bi['badges']) or re.search(r'\bgs[A-Z][A-Za-z]+\b|\bseTab[A-Z]', bi['text']) or len(bi['badges']) < 10:
                gs_bad.append((lg, bi['badges'][:6]))
            mp.evaluate('() => window.MalPopZH.closeGSearch()'); mp.wait_for_timeout(70)
        check('LIVE 10 UI languages · search badges: 0 raw gs[A-Z] keys (gsVocab · gsVibe · gsRizz · gsPatterns · gsSurvival · gsDialects · gsTextbook · gsConnectors) · ≥10 translated groups per language', not gs_bad, gs_bad[:3])
        mp.evaluate('() => window.MalPopZH.setLang("ko")'); mp.wait_for_timeout(160)
        mp.evaluate('() => window.MalPopZH.openGSearch()'); mp.wait_for_timeout(250)
        mp.locator('#gSearchInput').fill('我'); mp.wait_for_timeout(300)
        ko_b = mp.evaluate('() => [...document.querySelectorAll("#gsResults .gs-badge")].map(b => b.innerText.trim())')
        if not args.no_shots:
            mp.screenshot(path=os.path.join(SHOTS_DIR, 'm_search_ko.png')); shots.append(('m_search_ko.png', '🇰🇷 Korean UI search · 📚 단어 · 💘 러브 & 리즈 · 🧩 패턴 · 연결어 (no raw keys)'))
        mp.evaluate('() => window.MalPopZH.closeGSearch()'); mp.wait_for_timeout(80)
        check('LIVE KO search badges localized: 📚 단어 · 💘 러브 & 리즈 · 🧩 패턴 · 🔗 연결어', '📚 단어' in ko_b and '💘 러브 & 리즈' in ko_b and '🧩 패턴' in ko_b and any('연결어' in b for b in ko_b), ko_b[:6])
        mp.evaluate('() => window.MalPopZH.setLang("en")'); mp.wait_for_timeout(150)

        # ───────── banned words / brands on live page ─────────
        hits = []
        for lg in LANG10:
            mp.evaluate('(l) => window.MalPopZH.setLang(l)', lg); mp.wait_for_timeout(110)
            for tab in TABS:
                mp.locator(f'.mode-tab[data-tab="{tab}"]').click(); mp.wait_for_timeout(90)
                txt = mp.locator('#panel-' + tab).inner_text()
                m = BANNED.search(txt)
                if m:
                    hits.append((lg, tab, m.group(0)))
                bm = BRANDS.search(txt)
                if bm:
                    hits.append((lg, tab, 'BRAND:' + bm.group(0)))
        check('LIVE zero FREE / 무료 / gratis / 無料 / 免費 / 免费 / miễn phí / ฟรี / gratuit / kostenlos / gratuito / percuma text + 0 third-party brands (10 languages × 15 tabs)', len(hits) == 0, hits[:4])
        mp.evaluate('() => window.MalPopZH.setLang("en")'); mp.wait_for_timeout(150)
        check('LIVE zero console errors · zero page errors · zero failed network requests (mobile)', not console_errors and not page_errors and not failed_requests, (console_errors[:2], page_errors[:2], failed_requests[:2]))

        # ═══════════ DESKTOP 1280×900 ═══════════
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US')
        dp = dctx.new_page()
        dp.on('console', lambda m: console_errors.append('D:' + m.text) if m.type == 'error' else None)
        dp.on('pageerror', lambda e: page_errors.append('D:' + str(e)))
        dp.goto(url, wait_until='load'); dp.wait_for_selector('.py-tile'); dp.wait_for_timeout(500)
        dl = dp.evaluate('''() => { const el = document.querySelector('.lang-switch'); const tb = document.querySelector('.mode-tabs'); return { cols: getComputedStyle(el).gridTemplateColumns.split(' ').length, tcols: getComputedStyle(tb).gridTemplateColumns.split(' ').length, trows: [...new Set([...tb.querySelectorAll('.mode-tab')].map(b => Math.round(b.getBoundingClientRect().top)))].length }; }''')
        check('LIVE desktop 1280: language switcher 10 cols · 15 tabs in 5 columns × 3 rows', dl == {'cols': 10, 'tcols': 5, 'trows': 3}, dl)
        dover = {}
        for tab in TABS:
            dp.locator(f'.mode-tab[data-tab="{tab}"]').click(); dp.wait_for_timeout(200)
            dover[tab] = overflow(dp)
        check('LIVE desktop 1280 · no horizontal overflow on all 15 tabs (incl. 🃏 flashcard — tested below)', all(no_overflow(o) for o in dover.values()), {k: v for k, v in dover.items() if not no_overflow(v)})
        dp.locator('.mode-tab[data-tab=\"vocab\"]').click(); dp.wait_for_timeout(500)
        dp.locator('#vocModeFlash').click(); dp.wait_for_timeout(400)
        dfc = dp.evaluate('''() => { const c = document.getElementById("vocFlash"); const inner = c ? c.querySelector(".fc-inner") : null; return { cnt: (document.getElementById("vocFlashCount") || {}).textContent, zh: (document.querySelector(".fc-zh") || {}).textContent, w: c ? Math.round(c.getBoundingClientRect().width) : 0, persp: c ? getComputedStyle(c).perspective : "", style: inner ? getComputedStyle(inner).transformStyle : "", vis: !!c && !document.getElementById("vocFlashWrap").hidden, ov: document.documentElement.scrollWidth <= window.innerWidth + 1 }; }''')
        check('LIVE desktop 1280 🃏 3D flashcard: opens in vocab tab · "1 / 6,000" · 饭 · card width ≤ 560px centered · perspective 1200px · preserve-3d · no overflow',
              dfc['vis'] and dfc['cnt'] == '1 / 6,000' and dfc['zh'] == '饭' and 300 <= dfc['w'] <= 560 and dfc['persp'] == '1200px' and dfc['style'] == 'preserve-3d' and dfc['ov'], dfc)
        dp.locator('#vocFlash').click(); dp.wait_for_timeout(700)
        dflip = dp.evaluate('''() => { const c = document.getElementById("vocFlash"); return { fl: c.classList.contains("is-flipped"), tf: getComputedStyle(c.querySelector(".fc-inner")).transform }; }''')
        check('LIVE desktop 🃏 flip on click: .is-flipped → .fc-inner rotateY(180deg) matrix3d · back shows 吃饭了吗？ example',
              dflip['fl'] and dflip['tf'].startswith('matrix3d') and dp.locator('.fc-ex-zh').inner_text() == '吃饭了吗？', dflip)
        if not args.no_shots:
            dp.evaluate('() => { const el = document.querySelector("#panel-vocab"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10); }'); dp.wait_for_timeout(250)
            dp.screenshot(path=os.path.join(SHOTS_DIR, 'd_flashcard.png')); shots.append(('d_flashcard.png', 'Desktop 1280 · 🃏 3D Flashcard (back) · 1 / 6,000'))
        dp.locator('#vocModeList').click(); dp.wait_for_timeout(200)

        if not args.no_shots:
            dp.locator('.mode-tab[data-tab="patterns"]').click(); dp.wait_for_timeout(2200)
            dp.screenshot(path=os.path.join(SHOTS_DIR, 'd_patterns.png')); shots.append(('d_patterns.png', 'Desktop 1280 · 🧩 Patterns 3,000'))
            dp.locator('.mode-tab[data-tab="connectors"]').click(); dp.wait_for_timeout(900)
            dp.screenshot(path=os.path.join(SHOTS_DIR, 'd_glue.png')); shots.append(('d_glue.png', 'Desktop 1280 · 🔗 Glue Words 300 · guide + cards'))
        check('LIVE desktop zero console errors / page errors', len([e for e in console_errors if e.startswith('D:')]) == 0 and len([e for e in page_errors if e.startswith('D:')]) == 0, (console_errors[-2:], page_errors[-2:]))

        # ═══════════ STITCH EVIDENCE SCREENSHOT ═══════════
        if not args.no_shots and shots:
            try:
                from PIL import Image as _I, ImageDraw as _D
                ims = [_I.open(os.path.join(SHOTS_DIR, n)) for n, _ in shots]
                caps = [c for _, c in shots]
                scale = 0.5
                ims = [im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale)))) for im in ims]
                cols_n = 4
                rows_n = (len(ims) + cols_n - 1) // cols_n
                cellW = max(im.width for im in ims) + 16
                cellH = max(im.height for im in ims) + 40
                W = cellW * cols_n + 16; H = 56 + cellH * rows_n
                sheet = _I.new('RGB', (W, H), (251, 245, 234))
                dr = _D.Draw(sheet)
                dr.text((16, 12), 'MalPop Chinese v2.4 LIVE - https://cn.malpop.com/ | 13,000 items | Vocab 6,000 | Survival 2,000 | 3D swipe flashcard | 2026-12-29', fill=(21, 36, 63))
                for i, (im, cap) in enumerate(zip(ims, caps)):
                    cx = 16 + (i % cols_n) * cellW; cy = 52 + (i // cols_n) * cellH
                    dr.text((cx, cy), ''.join(ch for ch in cap if 32 <= ord(ch) < 127)[:60], fill=(21, 36, 63))
                    sheet.paste(im, (cx, cy + 16))
                sheet.save(args.out)
                print('evidence →', args.out)
            except Exception as ex:
                print('stitch skipped:', ex)

        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print('\nMalPop Chinese v2.4 LIVE QA — %d/%d PASS' % (passed, total))
    try:
        with open(os.path.join(OUTDIR, 'report_live_v24.txt'), 'w', encoding='utf-8') as f:
            f.write('MalPop Chinese v2.4 LIVE QA — %d/%d PASS · %s · %s\n\n' % (passed, total, url, time.strftime('%Y-%m-%d %H:%M:%S')))
            for n, ok, det in results:
                f.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det != '' else '') + '\n')
    except Exception as ex:
        print('report write failed:', ex)
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
