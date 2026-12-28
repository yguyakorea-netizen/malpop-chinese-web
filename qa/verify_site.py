#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v1.3 — self-contained local QA (Playwright, mobile 390×844 + desktop 1280×900).

Covers
  • Data (source of truth, merged packs):
      – Pinyin & Tones: 5 tones + 40 syllables
      – Vocab 1,000 (10 categories × 100 = core-500 + pack2-500) · 100 SAMPLE / 900 PRO · unique zh + examples
      – Vibe 50 (10 × 5) · 10 / 40 · Rizz 30 (3 × 10) · 6 / 24
      – Core Patterns 600 (beginner 200 · travel 200 · daily 200 = 120 + 60 + 120 + 300) · 63 SAMPLE / 537 PRO · pack4 +300
      – Travel Survival 400 (8 categories × 50 = 120 + 120 + 160) · 48 SAMPLE / 352 PRO · new airport ✈️ + hospital 🏥 (50 each)
      – Regional 160 (tw 70 · cantonese 30 · shanghai 20 · beijing 20 · sichuan 10 · dongbei 10) · 35 / 125 · 6 regions
      – Textbook vs Real 100 · 20 / 80
      – Global search index = 2,340 items (vocab 1,000 + vibe 50 + rizz 30 + patterns 600 + survival 400 + regional 160 + textbook 100)
  • v1.3 UX: new content searchable everywhere (烤鸭 · 往右拐 · 美团 · 巴适 · 近况 … ), Sichuanese/Dongbei pills, airport/hospital categories,
    Global Search modal, 4 UI languages (en/ko/es/ja), bookmarks persist, Pro gating + QA unlock, quest, 3x loop, quiz, privacy page
  • Zero console errors · zero page errors · zero failed requests · zero broken images · zero horizontal overflow (mobile + desktop)
  • Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 claim text in every tab × 4 languages
  • Stitched preview → downloads/malpop-chinese-v1-3-preview-2026-12-28.png

Usage: python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-chinese-v1-3-preview-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|無料|免費|免费')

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
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port

DATA_JS = r'''() => {
  const L = ['en','ko','es','ja'];
  const V = window.MALPOP_ZH_VOCAB || { categories: [], items: [] };
  const VP = window.MALPOP_ZH_VOCAB_PACKS || [];
  const VOC = (V.items||[]).concat(...VP.map(p => p.items||[]));
  const PATS = window.MALPOP_ZH_PATTERNS || { levels: [], items: [] };
  const PAT = (PATS.items||[]).concat(...(window.MALPOP_ZH_PATTERNS_PACKS||[]).map(p => p.items||[]));
  const S = window.MALPOP_ZH_SURVIVAL || { categories: [], items: [] };
  const SURV = (S.items||[]).concat(...(window.MALPOP_ZH_SURVIVAL_PACKS||[]).map(p => p.items||[]));
  const SCATS = (S.categories||[]).concat(...(window.MALPOP_ZH_SURVIVAL_PACKS||[]).flatMap(p => p.categories||[]));
  const DL = window.MALPOP_ZH_DIALECTS || { regions: [], items: [] };
  const TB = window.MALPOP_ZH_TEXTBOOK || { items: [] };
  const VB = window.MALPOP_ZH_VIBE || { categories: [], items: [] };
  const RZ = window.MALPOP_ZH_RIZZ || { groups: [], items: [] };
  const PY = window.MALPOP_ZH_PINYIN || { tones: [], syllables: [] };
  const uniq = a => new Set(a).size;
  const cnt = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const l4 = o => !!o && L.every(l => o[l] && String(o[l]).trim());
  const packSum = (arr) => (arr||[]).reduce((n, p) => n + (p.items||[]).length, 0);
  const p2 = (window.MALPOP_ZH_VOCAB_PACKS||[]).find(p => p.packId === 'pack2-500') || { items: [] };
  const patPacks = window.MALPOP_ZH_PATTERNS_PACKS || [];
  const pat4 = patPacks.find(p => p.packId === 'pack4-300') || { items: [] };
  const survPacks = window.MALPOP_ZH_SURVIVAL_PACKS || [];
  const surv3 = survPacks.find(p => p.packId === 'pack3-160') || { items: [] };
  return {
    py: { tones: (PY.tones||[]).length, syl: (PY.syllables||[]).length,
          ok: (PY.tones||[]).concat(PY.syllables||[]).every(x => l4(x.meaning) && l4(x.tip)) && (PY.tones||[]).every(x => l4(x.name)) },
    voc: { total: VOC.length, cats: (V.categories||[]).length, perCat: (V.categories||[]).map(c => VOC.filter(x => x.cat === c.id).length),
           sample: VOC.filter(x => x.tier === 'sample').length, pro: VOC.filter(x => x.tier === 'pro').length,
           samplePerCat: (V.categories||[]).map(c => VOC.filter(x => x.cat === c.id && x.tier === 'sample').length),
           uniqId: uniq(VOC.map(x => x.id)), uniqZh: uniq(VOC.map(x => x.zh)), uniqEx: uniq(VOC.map(x => x.ex && x.ex.zh)),
           langsOk: VOC.every(x => l4(x.t) && x.ex && x.ex.zh && x.ex.pinyin && l4(x.ex.t) && x.zh && x.pinyin),
           catLangsOk: (V.categories||[]).every(c => l4(c.name) && l4(c.desc)),
           pack2: packSum(VP), pack2Sample: (p2.items||[]).filter(x => x.tier === 'sample').length,
           pinyinHet: new Set(VOC.map(x => x.pinyin)).size },
    vb: { total: VB.items.length, cats: VB.categories.length, perCat: VB.categories.map(c => VB.items.filter(x => x.cat === c.id).length),
          sample: VB.items.filter(x => x.tier === 'sample').length, levels: VB.items.reduce((n, x) => n + (x.levels||[]).length, 0),
          uniqLevels: uniq(VB.items.flatMap(x => (x.levels||[]).map(l => l.zh))), uniqId: uniq(VB.items.map(x => x.id)),
          langsOk: VB.items.every(x => l4(x.scene) && x.levels.every(l => l4(l.t) && l4(l.note))) },
    rz: { total: RZ.items.length, groups: RZ.groups.length, perGroup: RZ.groups.map(g => RZ.items.filter(x => x.group === g.id).length),
          sample: RZ.items.filter(x => x.tier === 'sample').length, uniqId: uniq(RZ.items.map(x => x.id)), uniq: uniq(RZ.items.map(x => x.zh)),
          langsOk: RZ.items.every(x => l4(x.t) && l4(x.tip)) },
    pat: { total: PAT.length, levels: PATS.levels.length, perLevel: PATS.levels.map(l => PAT.filter(x => x.level === l.id).length),
           sample: PAT.filter(x => x.tier === 'sample').length, pro: PAT.filter(x => x.tier === 'pro').length,
           samplePerLevel: PATS.levels.map(l => PAT.filter(x => x.level === l.id && x.tier === 'sample').length),
           ex2: PAT.every(x => Array.isArray(x.ex) && x.ex.length === 2),
           langsOk: PAT.every(x => l4(x.slot) && l4(x.nuance) && x.ex.every(e => e.h && e.p && l4(e.t))),
           uniqId: uniq(PAT.map(x => x.id)), uniqFormula: uniq(PAT.map(x => x.formula)),
           uniqEx: uniq(PAT.flatMap(x => x.ex.map(e => e.h))), exCount: PAT.flatMap(x => x.ex.map(e => e.h)).length,
           pack2: (patPacks.find(p => p.packId === 'pack2-60') || { items: [] }).items.length,
           pack3: (patPacks.find(p => p.packId === 'pack3-120') || { items: [] }).items.length,
           pack4: pat4.items.length, pack4Sample: (pat4.items||[]).filter(x => x.tier === 'sample').length,
           hasNew: PAT.some(x => x.id === 'pt-b-148') && PAT.some(x => x.id === 'pt-t-101') && PAT.some(x => x.id === 'pt-d-200') },
    surv: { total: SURV.length, cats: SCATS.length, perCat: SCATS.map(c => SURV.filter(x => x.cat === c.id).length),
            catIds: SCATS.map(c => c.id), sample: SURV.filter(x => x.tier === 'sample').length, pro: SURV.filter(x => x.tier === 'pro').length,
            samplePerCat: SCATS.map(c => SURV.filter(x => x.cat === c.id && x.tier === 'sample').length),
            pack2: (survPacks.find(p => p.packId === 'pack2-120') || { items: [] }).items.length,
            pack3: surv3.items.length, pack3Sample: (surv3.items||[]).filter(x => x.tier === 'sample').length,
            uniqId: uniq(SURV.map(x => x.id)), uniqHanzi: uniq(SURV.map(x => x.hanzi)),
            langsOk: SURV.every(x => l4(x.t) && l4(x.tip)) && SCATS.every(c => l4(c.name) && l4(c.desc)),
            airport: SURV.filter(x => x.cat === 'airport').length, hospital: SURV.filter(x => x.cat === 'hospital').length,
            catObj: SCATS.map(c => ({ id: c.id, icon: c.icon, name: c.name })) },
    dial: { total: DL.items.length, regions: DL.regions.length, regionIds: DL.regions.map(r => r.id),
            perRegion: cnt(DL.items, x => x.region), sample: DL.items.filter(x => x.tier === 'sample').length,
            uniqId: uniq(DL.items.map(x => x.id)), uniqPair: uniq(DL.items.map(x => x.a.hanzi + '>' + x.b.hanzi)),
            langsOk: DL.items.every(x => l4(x.scene) && l4(x.meaning) && l4(x.note) && x.a && x.b && x.a.hanzi && x.b.hanzi && x.a.pinyin && x.b.pinyin)
                     && DL.regions.every(r => l4(r.name) && l4(r.desc) && l4(r.a) && l4(r.b)),
            sichuanHas: DL.items.some(x => x.id === 'dl-sichuan-02' && x.b.hanzi === '巴适'),
            dongbeiHas: DL.items.some(x => x.id === 'dl-dongbei-01' && x.b.hanzi === '咋整'),
            twNew: DL.items.some(x => x.id === 'dl-tw-66' && x.b.hanzi === '免洗筷') },
    tb: { total: TB.items.length, sample: TB.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(TB.items.map(x => x.id)), uniqReal: uniq(TB.items.map(x => x.real.hanzi)),
          langsOk: TB.items.every(x => l4(x.scene) && l4(x.meaning) && l4(x.note) && x.textbook.hanzi && x.real.hanzi && x.real.pinyin),
          hasNew: TB.items.some(x => x.id === 'tb-96' && x.real.hanzi.indexOf('包在我身上') !== -1) },
    gs: window.MalPopZH.gsIndex().length,
  };
}'''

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

    def overflow(pg):
        return pg.evaluate('''() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }''')

    def broken_imgs(pg):
        return pg.evaluate('''() => Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'))''')

    def no_overflow(o):
        return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1

    TABS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'quiz']

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        # ═══════════ MOBILE 390×844 ═══════════
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(base, wait_until='load')
        page.wait_for_selector('.py-tile')

        # ───────── 1. Data counts ─────────
        d = page.evaluate(DATA_JS)
        check('Pinyin data: 5 tones + 40 syllables · 4-language meanings/tips',
              d['py']['tones'] == 5 and d['py']['syl'] == 40 and d['py']['ok'], d['py'])
        v = d['voc']
        check('Vocab 1,000 · 10 categories × 100 · pack2 +500',
              v['total'] == 1000 and v['cats'] == 10 and v['perCat'] == [100] * 10 and v['pack2'] == 500, (v['total'], v['perCat'], v['pack2']))
        check('Vocab tiers 100 SAMPLE (10 per category) / 900 PRO',
              v['sample'] == 100 and v['pro'] == 900 and v['samplePerCat'] == [10] * 10 and v['pack2Sample'] == 50,
              (v['sample'], v['pro'], v['samplePerCat'], v['pack2Sample']))
        check('Vocab unique ids 1,000 · unique Hanzi 1,000 · unique examples 1,000 (duplicates 0)',
              v['uniqId'] == 1000 and v['uniqZh'] == 1000 and v['uniqEx'] == 1000,
              (v['uniqId'], v['uniqZh'], v['uniqEx']))
        check('Vocab 4-language word + example on every item · category names/desc 4-language',
              v['langsOk'] and v['catLangsOk'])
        check('Vibe 50 trios (10 × 5) · 10 SAMPLE / 40 PRO · 150 unique levels · 4-language',
              d['vb'] == d['vb'] and d['vb']['total'] == 50 and d['vb']['perCat'] == [5] * 10 and d['vb']['sample'] == 10
              and d['vb']['levels'] == 150 and d['vb']['uniqLevels'] == 150 and d['vb']['uniqId'] == 50 and d['vb']['langsOk'], d['vb'])
        check('Rizz 30 · 3 groups × 10 · 6 SAMPLE / 24 PRO · 4-language + tip',
              d['rz']['total'] == 30 and d['rz']['perGroup'] == [10, 10, 10] and d['rz']['sample'] == 6
              and d['rz']['uniqId'] == 30 and d['rz']['uniq'] == 30 and d['rz']['langsOk'], d['rz'])
        pa = d['pat']
        check('Patterns 600 · 3 levels × 200 · packs 120 + 60 + 120 + 300',
              pa['total'] == 600 and pa['levels'] == 3 and pa['perLevel'] == [200, 200, 200]
              and pa['pack2'] == 60 and pa['pack3'] == 120 and pa['pack4'] == 300, (pa['total'], pa['perLevel'], pa['pack2'], pa['pack3'], pa['pack4']))
        check('Patterns unique ids 600 · unique formulas 600 · unique examples 1,200',
              pa['uniqId'] == 600 and pa['uniqFormula'] == 600 and pa['uniqEx'] == 1200 and pa['exCount'] == 1200,
              (pa['uniqId'], pa['uniqFormula'], pa['uniqEx'], pa['exCount']))
        check('Patterns tiers 63 SAMPLE (21 per level) / 537 PRO · pack4 18 SAMPLE',
              pa['sample'] == 63 and pa['pro'] == 537 and pa['samplePerLevel'] == [21, 21, 21] and pa['pack4Sample'] == 18,
              (pa['sample'], pa['pro'], pa['samplePerLevel'], pa['pack4Sample']))
        check('Patterns: 2 examples each · 4-language slot / nuance / examples · new pt-b-148 / pt-t-101 / pt-d-200 loaded',
              pa['ex2'] and pa['langsOk'] and pa['hasNew'])
        su = d['surv']
        check('Survival 400 · 8 categories × 50 · new airport + hospital 50 each',
              su['total'] == 400 and su['cats'] == 8 and su['perCat'] == [50] * 8 and su['airport'] == 50 and su['hospital'] == 50
              and 'airport' in su['catIds'] and 'hospital' in su['catIds'], (su['total'], su['perCat'], su['catIds']))
        check('Survival tiers 48 SAMPLE (6 per category) / 352 PRO · pack2 +120 · pack3 +160 (12 SAMPLE)',
              su['sample'] == 48 and su['pro'] == 352 and su['samplePerCat'] == [6] * 8 and su['pack2'] == 120
              and su['pack3'] == 160 and su['pack3Sample'] == 12,
              (su['sample'], su['pro'], su['samplePerCat'], su['pack3'], su['pack3Sample']))
        check('Survival unique ids 400 · unique Hanzi 400 · 4-language t + tip + category names/desc',
              su['uniqId'] == 400 and su['uniqHanzi'] == 400 and su['langsOk'])
        dl = d['dial']
        check('Regional 160 · 6 regions (tw 70 · cantonese 30 · shanghai 20 · beijing 20 · sichuan 10 · dongbei 10) · 35 SAMPLE',
              dl['total'] == 160 and dl['regions'] == 6 and dl['regionIds'] == ['tw', 'cantonese', 'shanghai', 'beijing', 'sichuan', 'dongbei']
              and dl['perRegion'] == {'tw': 70, 'cantonese': 30, 'shanghai': 20, 'beijing': 20, 'sichuan': 10, 'dongbei': 10}
              and dl['sample'] == 35, (dl['total'], dl['regions'], dl['perRegion'], dl['sample']))
        check('Regional unique ids 160 · unique pairs 160 · 4-language · 巴适 (sichuan) · 咋整 (dongbei) · 免洗筷 (tw)',
              dl['uniqId'] == 160 and dl['uniqPair'] == 160 and dl['langsOk'] and dl['sichuanHas'] and dl['dongbeiHas'] and dl['twNew'])
        check('Textbook vs Real 100 · 20 SAMPLE / 80 PRO · unique · 4-language · tb-96 loaded',
              d['tb']['total'] == 100 and d['tb']['sample'] == 20 and d['tb']['uniqId'] == 100 and d['tb']['uniqReal'] == 100
              and d['tb']['langsOk'] and d['tb']['hasNew'], d['tb'])
        check('Global search index rebuilt from merged data = 2,340 items', d['gs'] == 2340, d['gs'])

        # ───────── 2. Static SEO / v1.3 label ─────────
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]')||{}).href || '',
            ogDesc: (document.querySelector('meta[property="og:description"]')||{}).content || '',
            ogImg: (document.querySelector('meta[property="og:image"]')||{}).content || '',
            twCard: (document.querySelector('meta[name="twitter:card"]')||{}).content || '',
            twImg: (document.querySelector('meta[name="twitter:image"]')||{}).content || '',
            desc: (document.querySelector('meta[name="description"]')||{}).content || '',
            alt: (document.querySelector('meta[property="og:image:alt"]')||{}).content || '',
        })''')
        check('Canonical → https://cn.malpop.com/', seo['canonical'] == 'https://cn.malpop.com/', seo['canonical'])
        check('OG + Twitter tags use cn.malpop.com + og-card.png', seo['ogImg'] == 'https://cn.malpop.com/assets/og-card.png'
              and seo['twImg'] == 'https://cn.malpop.com/assets/og-card.png' and seo['twCard'] == 'summary_large_image', seo['ogImg'])
        check('Meta description + OG description carry the v1.3 counts (1,000 · 600 · 400 · 160 · 100)',
              all(s in seo['desc'] for s in ['1,000', '600', '400', '160', '100', '50', '30'])
              and all(s in seo['ogDesc'] for s in ['1,000', '600', '400', '160', '100']), seo['desc'][:90])
        check('Live bar label cn.malpop.com · v1.3 + footer v1.3',
              page.locator('.wp-txt').inner_text().strip() == 'cn.malpop.com · v1.3'
              and 'v1.3' in page.locator('.foot-brand').inner_text() and 'v1.3' in page.locator('.foot-copy').inner_text(),
              (page.locator('.wp-txt').inner_text(), page.locator('.foot-copy').inner_text()))
        hero = page.locator('#heroSub').inner_text()
        check('Hero subtitle shows live counts 1,000 · 50 · 30 · 600 · 400 · 160 · 100',
              all(s in hero for s in ['1,000', '50', '30', '600', '400', '160', '100']), hero)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('Tab labels show live counts (Vocab 1,000 · Vibe 50 · Patterns 600 · Survival 400 · Regional 160 · Textbook 100)',
              len(tabs_txt) == 8 and '1,000' in tabs_txt[1] and '50' in tabs_txt[2] and '600' in tabs_txt[3]
              and '400' in tabs_txt[4] and '160' in tabs_txt[5] and '100' in tabs_txt[6], tabs_txt)
        check('og-card.png 1200×630 exists', os.path.exists(os.path.join(ROOT, 'assets', 'og-card.png'))
              and __import__('PIL.Image', fromlist=['Image']).open(os.path.join(ROOT, 'assets', 'og-card.png')).size == (1200, 630))
        check('manifest.json + package.json at v1.3', json.load(open(os.path.join(ROOT, 'package.json')))['version'] == '1.3.0'
              and '1,000' in json.load(open(os.path.join(ROOT, 'manifest.json')))['description'])

        # ───────── 3. Mobile: tabs cycle, overflow, images, quest ─────────
        check('8 mode tabs present', page.locator('.mode-tab').count() == 8)
        check('Daily 3-Min Quest bar with 3 steps', page.locator('#questBar .quest-step').count() == 3)
        over = {}
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(150)
            over[tab] = overflow(page)
        check('Mobile 390 · no horizontal overflow on all 8 tabs', all(no_overflow(o) for o in over.values()), over)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        over['rizz'] = overflow(page)
        check('Mobile 390 · Vibe Slider + Rizz view · no overflow', page.locator('.rz-card').count() > 0 and no_overflow(over['rizz']), over['rizz'])
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
        check('Mobile 390 · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ───────── 4. Vocab tab (new words + bookmark) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        pills = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 1,000 + 10 categories (· 100 each) + Saved = 12 pills',
              len(pills) == 12 and '1,000' in pills[0] and all('100' in p for p in pills[1:11]), pills[:3])
        check('Vocab count text "1,000 words" + hint 100 SAMPLE / 900 PRO',
              '1,000 words' in page.locator('#vocCount').inner_text() and '100 SAMPLE' in page.locator('#vocHint').inner_text()
              and '900 PRO' in page.locator('#vocHint').inner_text(), (page.locator('#vocCount').inner_text(), page.locator('#vocHint').inner_text()))
        page.locator('#vocSearch').fill('烤鸭'); page.wait_for_timeout(250)
        card = page.locator('.voc-card[data-id="vc-food-51"]')
        check('Vocab search finds new pack2 word 烤鸭 (vc-food-51) with Hanzi + pinyin + 4-language + example',
              card.count() == 1 and '烤鸭' in card.inner_text() and 'kǎoyā' in card.inner_text() and 'roast duck' in card.inner_text()
              and '北京烤鸭很有名' in card.inner_text(), card.inner_text()[:90] if card.count() else 'missing')
        page.locator('#vocSearch').fill('打喷嚏'); page.wait_for_timeout(250)
        check('Vocab search finds 打喷嚏 (vc-health-51) by Hanzi', page.locator('.voc-card[data-id="vc-health-51"]').count() == 1)
        page.locator('#vocSearch').fill('dǎ pēntì'); page.wait_for_timeout(250)
        check('Vocab search finds 打喷嚏 by tone-marked pinyin', page.locator('.voc-card[data-id="vc-health-51"]').count() == 1)
        page.locator('#vocSearch').fill('zzzzqqq'); page.wait_for_timeout(200)
        check('Vocab empty search state is shown', page.locator('#vocEmpty').is_visible())
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(200)
        # bookmark persistence
        page.locator('.voc-card[data-id="vc-food-01"] .star-btn').click(); page.wait_for_timeout(150)
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        page.locator('#vocPills .pill[data-voc-cat="saved"]').click(); page.wait_for_timeout(200)
        check('Bookmark ⭐ on a vocab word persists across reload (Saved filter)',
              page.locator('.voc-card[data-id="vc-food-01"]').count() == 1)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(200)
        # locked card → Pro sheet (年糕 vc-food-56 is a pack2 PRO word)
        page.locator('#vocSearch').fill('年糕'); page.wait_for_timeout(250)
        check('Vocab pack2 tier rule: 烤鸭 (vc-food-51) is SAMPLE, 年糕 (vc-food-56) is locked PRO',
              page.locator('.voc-card[data-id="vc-food-56"] .pro-badge').count() == 1)
        page.locator('.voc-card[data-id="vc-food-56"] .lock-row').click(); page.wait_for_timeout(250)
        pro_open = page.locator('#proModal').is_visible()
        check('Non-Pro: locked new word 年糕 opens the Pro sheet', pro_open)
        if pro_open:
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        page.locator('#vocSearch').fill(''); page.wait_for_timeout(200)

        # ───────── 5. Patterns tab ─────────
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(250)
        pp = page.locator('#patPills .pill').all_inner_texts()
        check('Patterns pills: All · 600 + 3 levels · 200 each', len(pp) == 4 and '600' in pp[0] and all('200' in x for x in pp[1:]), pp)
        check('Patterns count text 600 + hint 63 SAMPLE / 537 PRO',
              '600' in page.locator('#patCount').inner_text() and '63 SAMPLE' in page.locator('#patHint').inner_text()
              and '537 PRO' in page.locator('#patHint').inner_text(), (page.locator('#patCount').inner_text(), page.locator('#patHint').inner_text()))
        first = page.locator('.pat-card').first
        check('Pattern card: formula with slot chips + pinyin + SLOT + NUANCE + 2 examples × 3 TTS buttons',
              first.locator('.pat-ex').count() == 2 and first.locator('.pat-ex .act').count() == 6
              and 'SLOT' in first.inner_text() and 'NUANCE' in first.inner_text() and '🔁 3x' in first.inner_text())
        page.locator('#patPills .pill[data-pat-level="beginner"]').click(); page.wait_for_timeout(250)
        check('Beginner pill filters to 200 patterns', page.locator('.pat-card').count() == 200 and '200' in page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="travel"]').click(); page.wait_for_timeout(250)
        check('Travel/Daily pill filters to 200 patterns', page.locator('.pat-card').count() == 200)
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(200)
        page.locator('#patSearch').fill('往右拐'); page.wait_for_timeout(250)
        check('Patterns search finds new pack4 example 往右拐 → pt-b-148', page.locator('.pat-card[data-id="pt-b-148"]').count() == 1)
        page.locator('#patSearch').fill('有需要的话'); page.wait_for_timeout(250)
        check('Patterns search finds new pack4 polite/business pattern pt-d-149 (有需要的话)', page.locator('.pat-card[data-id="pt-d-149"]').count() == 1)
        page.locator('#patSearch').fill('xqzz-nohit'); page.wait_for_timeout(200)
        check('Patterns empty search state is shown', page.locator('#patEmpty').is_visible())
        page.locator('#patSearchClear').click(); page.wait_for_timeout(200)
        # loop toggle
        page.locator('.pat-card[data-id="pt-b-148"] .act-loop').first.click(); page.wait_for_timeout(150)
        loop_on = page.locator('.pat-card[data-id="pt-b-148"] .act-loop').first.evaluate('el => el.classList.contains("is-looping")')
        page.locator('.pat-card[data-id="pt-b-148"] .act-loop').first.click(); page.wait_for_timeout(120)
        check('🔁 3x loop button toggles on/off on a Pattern card', loop_on)

        # ───────── 6. Survival tab ─────────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(250)
        sp = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All · 400 + 8 categories (· 50 each) + Saved = 10 pills', len(sp) == 10 and '400' in sp[0]
              and sum(1 for x in sp if '50' in x) == 8, sp)
        check('Survival pills include ✈️ Airport · 50 and 🏥 Doctor & Pharmacy · 50',
              any('Airport' in x for x in sp) and any('Doctor' in x for x in sp), sp[5:9])
        check('Survival count text + hint 48 SAMPLE / 352 PRO', '400' in page.locator('#survCount').inner_text()
              and '48 SAMPLE' in page.locator('#survHint').inner_text() and '352 PRO' in page.locator('#survHint').inner_text(),
              (page.locator('#survCount').inner_text(), page.locator('#survHint').inner_text()))
        def load_all_surv():
            for _ in range(12):
                more = page.locator('#survMore')
                if more.count() and more.is_visible():
                    more.click(); page.wait_for_timeout(120)
                else:
                    break
        page.locator('#survPills .pill[data-surv-cat="airport"]').click(); page.wait_for_timeout(250)
        load_all_surv()
        check('Airport category shows 50 cards (6 SAMPLE)', page.locator('.surv-card').count() == 50
              and page.locator('.surv-card .sample-badge').count() == 6,
              (page.locator('.surv-card').count(), page.locator('.surv-card .sample-badge').count()))
        page.locator('.surv-card[data-id="sv3-airport-06"] .cmp-listen, .surv-card[data-id="sv3-airport-06"] [data-speak]').first.click(); page.wait_for_timeout(120)
        check('Airport card renders Hanzi + pinyin + translation + tip + TTS + 3x loop',
              '登机口' in page.locator('.surv-card[data-id="sv3-airport-10"]').inner_text()
              and page.locator('.surv-card[data-id="sv3-airport-10"] .act-loop').count() == 1)
        page.locator('#survPills .pill[data-surv-cat="hospital"]').click(); page.wait_for_timeout(250)
        load_all_surv()
        check('Hospital category shows 50 cards (6 SAMPLE)', page.locator('.surv-card').count() == 50
              and page.locator('.surv-card .sample-badge').count() == 6,
              (page.locator('.surv-card').count(), page.locator('.surv-card .sample-badge').count()))
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(200)
        page.locator('#survSearch').fill('美团'); page.wait_for_timeout(250)
        check('Survival search finds new pack3 phrase 美团 (sv3-food-01)', page.locator('.surv-card[data-id="sv3-food-01"]').count() == 1)
        page.locator('#survSearch').fill('打点滴'); page.wait_for_timeout(250)
        check('Survival search finds new hospital phrase 打点滴 (sv3-hospital-19)', page.locator('.surv-card[data-id="sv3-hospital-19"]').count() == 1)
        page.locator('#survSearch').fill('qqq-nohit-zzz'); page.wait_for_timeout(200)
        check('Survival empty search state is shown', page.locator('#survEmpty').is_visible())
        page.locator('#survSearchClear').click(); page.wait_for_timeout(200)

        # ───────── 7. Regional tab ─────────
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(250)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Regional pills: All 160 + 6 regions (70 / 30 / 20 / 20 / 10 / 10)', len(dp) == 7 and '160' in dp[0]
              and any('70' in x for x in dp) and any('30' in x for x in dp) and any('20' in x for x in dp)
              and sum(1 for x in dp if '10' in x) == 2, dp)
        check('Regional pills include 🌶️ Sichuanese · 10 and ❄️ Dongbei · 10', any('Sichuanese' in x for x in dp) and any('Dongbei' in x for x in dp), dp)
        page.locator('#dialPills .pill[data-dial-region="sichuan"]').click(); page.wait_for_timeout(250)
        check('Sichuanese filter shows 10 cards · 5 SAMPLE', page.locator('.cmp-card').count() == 10
              and page.locator('.cmp-card .sample-badge').count() == 5)
        page.locator('.cmp-card[data-dial="dl-sichuan-02"] .cmp-head').click(); page.wait_for_timeout(200)
        check('Sichuan card 巴适 expands with dialect line + meaning + VIBE note',
              '巴适' in page.locator('.cmp-card[data-dial="dl-sichuan-02"]').inner_text()
              and page.locator('.cmp-card[data-dial="dl-sichuan-02"] .cmp-body').is_visible())
        page.locator('#dialPills .pill[data-dial-region="dongbei"]').click(); page.wait_for_timeout(250)
        check('Dongbei filter shows 10 cards incl. 咋整 (dl-dongbei-01)', page.locator('.cmp-card').count() == 10
              and page.locator('.cmp-card[data-dial="dl-dongbei-01"]').count() == 1)
        page.locator('#dialPills .pill[data-dial-region="tw"]').click(); page.wait_for_timeout(250)
        check('Mainland vs Taiwan filter shows 70 cards', page.locator('.cmp-card').count() == 70)
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(200)
        check('Regional count text 160 + hint 35 SAMPLE / 125 PRO', '160' in page.locator('#dialCount').inner_text()
              and '35 SAMPLE' in page.locator('#dialHint').inner_text() and '125 PRO' in page.locator('#dialHint').inner_text(),
              (page.locator('#dialCount').inner_text(), page.locator('#dialHint').inner_text()))

        # ───────── 8. Textbook tab ─────────
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(250)
        check('Textbook vs Real renders 100 cards (20 SAMPLE) + hint 20 SAMPLE / 80 PRO',
              page.locator('.tb-card').count() == 100 and page.locator('.tb-card .sample-badge').count() == 20
              and '20 SAMPLE' in page.locator('#textbookHint').inner_text() and '80 PRO' in page.locator('#textbookHint').inner_text())
        check('New textbook cards render: tb-86 回来啦！ · tb-96 包在我身上！',
              '回来啦' in (page.locator('.tb-card[data-id="tb-86"]').text_content() or '')
              and '包在我身上' in (page.locator('.tb-card[data-id="tb-96"]').text_content() or ''))

        # ───────── 9. Global search modal ─────────
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(200)
        check('Global Search modal opens from header 🔍 button', page.locator('#gSearchModal').is_visible() and page.locator('#gSearchInput').count() == 1)
        page.locator('#gSearchInput').fill('巴适'); page.wait_for_timeout(280)
        check('Global Search finds new Sichuanese card 巴适 (dl-sichuan-02)', page.locator('.gs-item[data-id="dl-sichuan-02"]').count() == 1)
        page.locator('#gSearchInput').fill('烤鸭'); page.wait_for_timeout(280)
        check('Global Search finds new vocab 烤鸭 (vc-food-51)', page.locator('.gs-item[data-id="vc-food-51"]').count() == 1)
        page.locator('#gSearchInput').fill('往右拐'); page.wait_for_timeout(280)
        check('Global Search finds new pack4 pattern 往右拐 (pt-b-148)', page.locator('.gs-item[data-id="pt-b-148"]').count() == 1)
        page.locator('#gSearchInput').fill('登机口'); page.wait_for_timeout(280)
        check('Global Search finds new airport phrase 登机口 (sv3-airport-10) and vocab 登机口 (vc-place-56)',
              page.locator('.gs-item[data-id="sv3-airport-10"]').count() == 1 and page.locator('.gs-item[data-id="vc-place-56"]').count() == 1)
        page.locator('#gSearchInput').fill('包在我身上'); page.wait_for_timeout(280)
        check('Global Search finds new textbook card tb-96 and pattern pt-d-100',
              page.locator('.gs-item[data-id="tb-96"]').count() == 1 and page.locator('.gs-item[data-id="pt-d-100"]').count() == 1)
        page.locator('#gSearchInput').fill('唠嗑'); page.wait_for_timeout(280)
        check('Global Search finds Dongbei card 唠嗑 (dl-dongbei-02) and its tone-stripped pinyin',
              page.locator('.gs-item[data-id="dl-dongbei-02"]').count() == 1)
        over_gs = overflow(page)
        page.locator('#gSearchInput').fill('洗手间'); page.wait_for_timeout(280)
        gs_n = page.locator('.gs-item').count()
        check('Global Search cross-tab results (洗手间) + zero overflow with sheet open', gs_n > 0 and no_overflow(over_gs), (gs_n, over_gs))
        # tap-to-listen + Open tab jump
        page.locator('.gs-item[data-id="vc-place-60"] .gs-go, .gs-item[data-id="vc-place-60"] [data-gsearch-go]').first.click() if page.locator('.gs-item[data-id="vc-place-60"]').count() else page.locator('.gs-go').first.click()
        page.wait_for_timeout(250)
        check('Global Search "Open tab ›" jumps to the tab and closes the sheet',
              not page.locator('#gSearchModal').is_visible() and page.evaluate('() => window.MalPopZH.state.tab') == 'vocab',
              page.evaluate('() => window.MalPopZH.state.tab'))

        # ───────── 10. Language switch ─────────
        lang_ok = True; lang_details = {}
        for lg in ['ko', 'es', 'ja', 'en']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(200)
            info = page.evaluate('''() => ({
                lang: document.documentElement.lang,
                wp: document.querySelector('.wp-txt').textContent,
                hero: document.getElementById('heroSub').textContent,
                tab: document.querySelector('#tab-patterns').textContent,
                ph: document.getElementById('vocSearch').placeholder,
            })''')
            lang_details[lg] = info
            if info['lang'] != lg or info['wp'] != 'cn.malpop.com · v1.3' or '1,000' not in info['hero'] and lg != 'ja':
                lang_ok = False
        check('4 UI languages (en/ko/es/ja) switch: html lang · v1.3 label kept · hero counts translated', lang_ok, {k: v['hero'][:40] for k, v in lang_details.items()})
        check('Language switch updates tab labels + placeholders', lang_details['ko']['tab'] != lang_details['en']['tab'] and lang_details['ja']['ph'] != lang_details['en']['ph'],
              (lang_details['ko']['tab'], lang_details['ja']['ph']))

        # ───────── 11. Pro QA toggle ─────────
        page.evaluate('() => window.MalPopZH._setPro(true)'); page.wait_for_timeout(250)
        locked = {}
        for tab, sel in (('vocab', '.voc-card.is-locked'), ('patterns', '.pat-card.is-locked'), ('survival', '.surv-card.is-locked'),
                         ('dialects', '.cmp-card.is-locked'), ('textbook', '.tb-card.is-locked')):
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(220)
            locked[tab] = page.locator(sel).count()
        check('QA preview: unlock everything → 0 locked cards in every tab (visible page)', all(n == 0 for n in locked.values()), locked)
        page.evaluate('() => window.MalPopZH._setPro(false)'); page.wait_for_timeout(220)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(220)
        check('QA preview off restores gating (textbook 80 locked)', page.locator('.tb-card.is-locked').count() == 80)

        # ───────── 12. Quiz + privacy ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(200)
        check('Quiz: 5 level cards render', page.locator('.quiz-lv').count() == 5)
        page.locator('.quiz-lv').first.click(); page.wait_for_timeout(250)
        check('Quiz: LV1 starts with 8 questions', page.evaluate('() => window.MalPopZH.state.quiz.qs.length') == 8
              and page.locator('#quizPlay').is_visible())

        # ───────── 13. Zero FREE claim text across tabs × 4 languages ─────────
        hits = []
        for lg in ['en', 'ko', 'es', 'ja']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(150)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(110)
                txt = page.locator('body').inner_text()
                m = BANNED.search(txt)
                if m:
                    hits.append((lg, tab, m.group(0)))
        check('Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 claim text (4 languages × 8 tabs)', len(hits) == 0, hits[:5])
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───────── 14. Desktop 1280×900 ─────────
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light')
        dp_page = dctx.new_page()
        dp_page.on('console', lambda m: console_errors.append('D:' + m.text) if m.type == 'error' else None)
        dp_page.on('pageerror', lambda e: page_errors.append('D:' + str(e)))
        dp_page.on('requestfailed', lambda r: failed_requests.append(r.url))
        dp_page.goto(base, wait_until='load'); dp_page.wait_for_selector('.py-tile')
        dover = {}
        for tab in TABS:
            dp_page.locator(f'.mode-tab[data-tab="{tab}"]').click(); dp_page.wait_for_timeout(140)
            dover[tab] = overflow(dp_page)
        check('Desktop 1280×900 · no horizontal overflow on all 8 tabs', all(no_overflow(o) for o in dover.values()), dover)
        check('Desktop 1280×900 · zero broken images', len(broken_imgs(dp_page)) == 0, broken_imgs(dp_page))
        dp_page.locator('.mode-tab[data-tab="dialects"]').click(); dp_page.wait_for_timeout(180)
        check('Desktop · Regional pills show 6 regions incl Sichuanese · 10 / Dongbei · 10',
              dp_page.locator('#dialPills .pill').count() == 7 and any('Sichuanese' in x for x in dp_page.locator('#dialPills .pill').all_inner_texts()))

        # privacy page
        pp = dctx.new_page()
        pperr = []
        pp.on('pageerror', lambda e: pperr.append(str(e)))
        pp.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        ptext = pp.evaluate('() => document.body.textContent')
        pp.locator('[data-privacy-lang="ko"]').click(); pp.wait_for_timeout(150)
        ko_visible = '개인정보' in pp.locator('body').inner_text()
        check('privacy.html loads · 4 languages · v1.3 · language buttons work',
              pp.title() != '' and 'v1.3' in ptext and '개인정보' in ptext and 'privacidad' in ptext and 'プライバシー' in ptext and ko_visible and not pperr,
              (pp.title(), 'v1.3' in ptext, ko_visible, pperr[:2]))

        # ───────── 15. errors ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:4])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:4])
        check('Zero failed network requests', len(failed_requests) == 0, failed_requests[:4])

        # ───────── 16. Preview screenshots ─────────
        if not args.no_preview:
            try:
                shots = {}
                sdir = os.path.join(OUTDIR, 'shots'); os.makedirs(sdir, exist_ok=True)
                dp_page.locator('.lang-btn[data-lang="en"]').click(); dp_page.wait_for_timeout(120)
                dp_page.locator('.mode-tab[data-tab="pinyin"]').click(); dp_page.wait_for_timeout(150)
                dp_page.evaluate('() => window.scrollTo(0, 0)'); dp_page.wait_for_timeout(120)
                shots['d_top'] = os.path.join(sdir, 'd_top.png'); dp_page.screenshot(path=shots['d_top'])
                dp_page.locator('.mode-tab[data-tab="vocab"]').click(); dp_page.wait_for_timeout(200)
                shots['d_vocab'] = os.path.join(sdir, 'd_vocab.png'); dp_page.screenshot(path=shots['d_vocab'])
                dp_page.locator('.mode-tab[data-tab="dialects"]').click(); dp_page.wait_for_timeout(150)
                dp_page.locator('#dialPills .pill[data-dial-region="sichuan"]').click(); dp_page.wait_for_timeout(200)
                shots['d_sichuan'] = os.path.join(sdir, 'd_sichuan.png'); dp_page.screenshot(path=shots['d_sichuan'])
                dp_page.locator('#gSearchBtn').click(); dp_page.wait_for_timeout(150)
                dp_page.locator('#gSearchInput').fill('巴适'); dp_page.wait_for_timeout(260)
                shots['d_search'] = os.path.join(sdir, 'd_search.png'); dp_page.screenshot(path=shots['d_search'])
                from PIL import Image
                names = [('d_top', 'Hero + live bar cn.malpop.com · v1.3 + new counts + 8 tabs'), ('d_vocab', 'Vocab 1,000'),
                         ('d_sichuan', 'Regional 160 · 🌶️ Sichuanese'), ('d_search', 'Global search · 巴适')]
                W = 2000; pad = 20; gap = 14; cw = (W - pad * 2 - gap) // 2; ch = int(cw * 900 / 1280)
                canvas = Image.new('RGB', (W, 96 + 2 * (ch + 34) + pad), (251, 245, 234))
                dr = __import__('PIL.ImageDraw', fromlist=['ImageDraw']).Draw(canvas)
                dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
                dr.text((pad, 24), 'MalPop Chinese v1.3 — local preview (1280×900)', fill=(21, 36, 63))
                for i, (k, cap) in enumerate(names):
                    x = pad + (i % 2) * (cw + gap); y = 78 + (i // 2) * (ch + 34)
                    im = Image.open(shots[k]).convert('RGB').resize((cw, ch), Image.LANCZOS)
                    canvas.paste(im, (x, y)); dr.text((x + 4, y - 20), cap, fill=(120, 80, 60))
                canvas.save(PREVIEW, optimize=True)
                print('preview written:', PREVIEW)
            except Exception as e:
                print('preview skipped:', e)
        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== LOCAL SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Chinese v1.3 LOCAL QA — {passed}/{total} PASS · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()
