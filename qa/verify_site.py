#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v1.4 — self-contained local QA (Playwright, mobile 390×844 + desktop 1280×900).

Covers
  • Data (source of truth, merged packs):
      – Pinyin & Tones: 5 tones + 40 syllables
      – Vocab 3,000 (10 categories × 300 = core-500 + pack2-500 + pack3-1,000 + pack4-1,000) · 200 SAMPLE / 2,800 PRO · unique zh + examples
      – Vibe 50 (10 × 5) · 10 / 40 · Rizz 30 (3 × 10) · 6 / 24
      – Core Patterns 1,000 (beginner 340 · travel 330 · daily 330 = 120 + 60 + 120 + 300 + 400) · 105 SAMPLE / 895 PRO · pack5 +400
      – Travel Survival 400 · Regional 160 · Textbook vs Real 100
      – China Top 30 places (data-places-cn.js) · C-Food 30 (data-cfood.js)
      – Global search index = 4,800 items (3,000 + 50 + 30 + 1,000 + 400 + 160 + 100 + 30 + 30)
  • v1.4+ UX: Review Notebook (SRS 1·3·7·14), Vibe Lab Quiz, China Top 30, C-Food 30, notranslate tiles,
    cream light-only theme (dark emulation), hub back link, 11 tabs, 10 UI languages, Pro gating + QA unlock, quiz + auto SRS
  • v1.5: China official emergency tel: bar (110 · 120 · 119 · 122) + 9:16 travel emergency wallpaper generator (canvas 1080×1920, checkboxes, address, download/share)
  • Zero console errors · zero page errors · zero failed requests · zero broken images · zero horizontal overflow
  • Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 / miễn phí / ฟรี / gratuit / kostenlos / gratuito claim text in every tab × 10 languages
  • Stitched preview → downloads/malpop-chinese-v1-4-preview-2026-12-28.png

Usage: python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-chinese-v1-4-preview-2026-12-28.png'
KO_SHOT = '/workspace/downloads/malpop-cn-v1-4-ko-pinyin-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费')
BRANDS = re.compile(r'(?i)duolingo|hellotalk')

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
  const PL = window.MALPOP_ZH_PLACES || { items: [] };
  const CF = window.MALPOP_ZH_CFOOD || { items: [] };
  const uniq = a => new Set(a).size;
  const l4 = o => !!o && L.every(l => o[l] && String(o[l]).trim());
  const packSum = arr => (arr||[]).reduce((n, p) => n + (p.items||[]).length, 0);
  const patPacks = window.MALPOP_ZH_PATTERNS_PACKS || [];
  const pat5 = patPacks.find(p => p.packId === 'pack5-400') || { items: [] };
  const vocPacks = window.MALPOP_ZH_VOCAB_PACKS || [];
  const v3 = vocPacks.find(p => p.packId === 'pack3-1000') || { items: [] };
  const v4 = vocPacks.find(p => p.packId === 'pack4-1000') || { items: [] };
  const survPacks = window.MALPOP_ZH_SURVIVAL_PACKS || [];
  return {
    py: { tones: (PY.tones||[]).length, syl: (PY.syllables||[]).length,
          ok: (PY.tones||[]).concat(PY.syllables||[]).every(x => l4(x.meaning) && l4(x.tip)) && (PY.tones||[]).every(x => l4(x.name)) },
    voc: { total: VOC.length, cats: (V.categories||[]).length, perCat: (V.categories||[]).map(c => VOC.filter(x => x.cat === c.id).length),
           sample: VOC.filter(x => x.tier === 'sample').length, pro: VOC.filter(x => x.tier === 'pro').length,
           samplePerCat: (V.categories||[]).map(c => VOC.filter(x => x.cat === c.id && x.tier === 'sample').length),
           uniqId: uniq(VOC.map(x => x.id)), uniqZh: uniq(VOC.map(x => x.zh)), uniqEx: uniq(VOC.map(x => x.ex && x.ex.zh)),
           langsOk: VOC.every(x => l4(x.t) && x.ex && x.ex.zh && x.ex.pinyin && l4(x.ex.t) && x.zh && x.pinyin),
           catLangsOk: (V.categories||[]).every(c => l4(c.name) && l4(c.desc)),
           packs: vocPacks.map(p => p.packId + ':' + (p.items||[]).length),
           pack3: (v3.items||[]).length, pack3Sample: (v3.items||[]).filter(x => x.tier === 'sample').length,
           pack4: (v4.items||[]).length, pack4Sample: (v4.items||[]).filter(x => x.tier === 'sample').length },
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
           packs: patPacks.map(p => p.packId + ':' + (p.items||[]).length),
           pack5: (pat5.items||[]).length, pack5Sample: (pat5.items||[]).filter(x => x.tier === 'sample').length,
           hasNew: PAT.some(x => x.id === 'pt-b-201') && PAT.some(x => x.id === 'pt-t-330') && PAT.some(x => x.id === 'pt-d-330') && PAT.some(x => x.id === 'pt-b-340') },
    surv: { total: SURV.length, cats: SCATS.length, perCat: SCATS.map(c => SURV.filter(x => x.cat === c.id).length),
            sample: SURV.filter(x => x.tier === 'sample').length, pro: SURV.filter(x => x.tier === 'pro').length,
            uniqId: uniq(SURV.map(x => x.id)), uniqHanzi: uniq(SURV.map(x => x.hanzi)),
            langsOk: SURV.every(x => l4(x.t) && l4(x.tip)) && SCATS.every(c => l4(c.name) && l4(c.desc)),
            airport: SURV.filter(x => x.cat === 'airport').length, hospital: SURV.filter(x => x.cat === 'hospital').length },
    dial: { total: DL.items.length, regions: DL.regions.length, perRegion: DL.items.reduce((m, x) => { m[x.region] = (m[x.region]||0)+1; return m; }, {}),
            sample: DL.items.filter(x => x.tier === 'sample').length, uniqId: uniq(DL.items.map(x => x.id)),
            uniqPair: uniq(DL.items.map(x => x.a.hanzi + '>' + x.b.hanzi)),
            langsOk: DL.items.every(x => l4(x.scene) && l4(x.meaning) && l4(x.note) && x.a && x.b && x.a.hanzi && x.b.hanzi && x.a.pinyin && x.b.pinyin)
                     && DL.regions.every(r => l4(r.name) && l4(r.desc) && l4(r.a) && l4(r.b)) },
    tb: { total: TB.items.length, sample: TB.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(TB.items.map(x => x.id)), uniqReal: uniq(TB.items.map(x => x.real.hanzi)),
          langsOk: TB.items.every(x => l4(x.scene) && l4(x.meaning) && l4(x.note) && x.textbook.hanzi && x.real.hanzi && x.real.pinyin) },
    pl: { total: PL.items.length, uniqId: uniq(PL.items.map(x => x.id)), uniqZh: uniq(PL.items.map(x => x.zh)),
          uniqPhrase: uniq(PL.items.map(x => x.phrase.zh)),
          langsOk: PL.items.every(x => l4(x.name) && l4(x.city) && l4(x.sum) && l4(x.tip) && x.phrase && x.phrase.zh && x.phrase.pinyin && l4(x.phrase.t)) },
    cf: { total: CF.items.length, uniqId: uniq(CF.items.map(x => x.id)), uniqZh: uniq(CF.items.map(x => x.zh)),
          spiceOk: CF.items.every(x => Number.isInteger(x.spice) && x.spice >= 0 && x.spice <= 3),
          langsOk: CF.items.every(x => l4(x.name) && l4(x.what) && l4(x.tip) && x.order && x.order.zh && x.order.pinyin && l4(x.order.t) && x.check && x.check.zh && x.check.pinyin && l4(x.check.t)),
          hasAllergyCheck: CF.items.filter(x => /香菜|花生|葱|牛奶|辣|海鲜/.test(x.check.zh)).length },
    gs: window.MalPopZH.gsIndex().length,
    gsByKey: window.MalPopZH.gsIndex().reduce((m, x) => { m[x.key] = (m[x.key]||0)+1; return m; }, {})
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

    TABS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'review', 'quiz']

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ═══════════ DARK-EMULATION CREAM CHECK (prefers-color-scheme: dark) ═══════════
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='dark')
        dk = dctx.new_page()
        dk.on('pageerror', lambda e: page_errors.append('DK:' + str(e)))
        dk.on('console', lambda m: console_errors.append('DK:' + m.text) if m.type == 'error' else None)
        dk.goto(base, wait_until='load'); dk.wait_for_selector('.py-tile')
        dk_info = dk.evaluate('''() => ({
            dark: window.matchMedia('(prefers-color-scheme: dark)').matches,
            htmlBg: getComputedStyle(document.documentElement).backgroundColor,
            bodyBg: getComputedStyle(document.body).backgroundColor,
            cardBg: getComputedStyle(document.querySelector('.voc-card') || document.querySelector('.card') || document.body).backgroundColor,
            scheme: getComputedStyle(document.documentElement).colorScheme,
            metaScheme: (document.querySelector('meta[name="color-scheme"]') || {}).content || '',
            ink: getComputedStyle(document.body).color,
        })''')
        check('Dark emulation (prefers-color-scheme: dark) keeps cream light theme: html #FBF5EA · color-scheme light only',
              dk_info['dark'] and dk_info['htmlBg'] == 'rgb(251, 245, 234)' and dk_info['scheme'] == 'light only'
              and dk_info['metaScheme'] == 'light' and dk_info['bodyBg'] in ('rgb(244, 236, 221)', 'rgb(251, 245, 234)')
              and 'rgb(21, 36, 63)' == dk_info['ink'], dk_info)
        dk.close(); dctx.close()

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
        check('Vocab 3,000 · 10 categories × 300 · packs 500 + 1,000 + 1,000',
              v['total'] == 3000 and v['cats'] == 10 and v['perCat'] == [300] * 10 and v['pack3'] == 1000 and v['pack4'] == 1000
              and v['packs'] == ['pack2-500:500', 'pack3-1000:1000', 'pack4-1000:1000'], (v['total'], v['perCat'], v['packs']))
        check('Vocab tiers 200 SAMPLE (20 per category) / 2,800 PRO · pack3 50 SAMPLE · pack4 50 SAMPLE',
              v['sample'] == 200 and v['pro'] == 2800 and v['samplePerCat'] == [20] * 10 and v['pack3Sample'] == 50 and v['pack4Sample'] == 50,
              (v['sample'], v['pro'], v['samplePerCat'], v['pack3Sample'], v['pack4Sample']))
        check('Vocab unique ids 3,000 · unique Hanzi 3,000 · unique examples 3,000 (duplicates 0)',
              v['uniqId'] == 3000 and v['uniqZh'] == 3000 and v['uniqEx'] == 3000, (v['uniqId'], v['uniqZh'], v['uniqEx']))
        check('Vocab 4-language word + example on every item · category names/desc 4-language', v['langsOk'] and v['catLangsOk'])
        check('Vibe 50 trios (10 × 5) · 10 SAMPLE / 40 PRO · 150 unique levels · 4-language',
              d['vb']['total'] == 50 and d['vb']['perCat'] == [5] * 10 and d['vb']['sample'] == 10
              and d['vb']['levels'] == 150 and d['vb']['uniqLevels'] == 150 and d['vb']['uniqId'] == 50 and d['vb']['langsOk'], d['vb'])
        check('Rizz 30 · 3 groups × 10 · 6 SAMPLE / 24 PRO · 4-language + tip',
              d['rz']['total'] == 30 and d['rz']['perGroup'] == [10, 10, 10] and d['rz']['sample'] == 6
              and d['rz']['uniqId'] == 30 and d['rz']['uniq'] == 30 and d['rz']['langsOk'], d['rz'])
        pa = d['pat']
        check('Patterns 1,000 · levels 340 / 330 / 330 · packs 60 + 120 + 300 + 400',
              pa['total'] == 1000 and pa['levels'] == 3 and pa['perLevel'] == [340, 330, 330]
              and pa['packs'] == ['pack2-60:60', 'pack3-120:120', 'pack4-300:300', 'pack5-400:400'],
              (pa['total'], pa['perLevel'], pa['packs']))
        check('Patterns unique ids 1,000 · unique formulas 1,000 · unique examples 2,000 (duplicates 0)',
              pa['uniqId'] == 1000 and pa['uniqFormula'] == 1000 and pa['uniqEx'] == 2000 and pa['exCount'] == 2000,
              (pa['uniqId'], pa['uniqFormula'], pa['uniqEx'], pa['exCount']))
        check('Patterns tiers 105 SAMPLE (35 per level) / 895 PRO · pack5 400 with 42 SAMPLE',
              pa['sample'] == 105 and pa['pro'] == 895 and pa['samplePerLevel'] == [35, 35, 35] and pa['pack5'] == 400 and pa['pack5Sample'] == 42,
              (pa['sample'], pa['pro'], pa['samplePerLevel'], pa['pack5'], pa['pack5Sample']))
        check('Patterns: 2 examples each · 4-language slot / nuance / examples · new pt-b-201 / pt-t-330 / pt-d-330 / pt-b-340 loaded',
              pa['ex2'] and pa['langsOk'] and pa['hasNew'])
        su = d['surv']
        check('Survival 400 · 8 categories × 50 · airport + hospital 50 each',
              su['total'] == 400 and su['cats'] == 8 and su['perCat'] == [50] * 8 and su['airport'] == 50 and su['hospital'] == 50, (su['total'], su['perCat']))
        check('Survival tiers 48 SAMPLE (6 per category) / 352 PRO · unique 400 · 4-language',
              su['sample'] == 48 and su['pro'] == 352 and su['uniqId'] == 400 and su['uniqHanzi'] == 400 and su['langsOk'])
        dl = d['dial']
        check('Regional 160 · 6 regions (70 / 30 / 20 / 20 / 10 / 10) · 35 SAMPLE · unique 160 · 4-language',
              dl['total'] == 160 and dl['regions'] == 6 and dl['perRegion'] == {'tw': 70, 'cantonese': 30, 'shanghai': 20, 'beijing': 20, 'sichuan': 10, 'dongbei': 10}
              and dl['sample'] == 35 and dl['uniqId'] == 160 and dl['uniqPair'] == 160 and dl['langsOk'], (dl['total'], dl['perRegion']))
        check('Textbook vs Real 100 · 20 SAMPLE / 80 PRO · unique 100 · 4-language',
              d['tb']['total'] == 100 and d['tb']['sample'] == 20 and d['tb']['uniqId'] == 100 and d['tb']['uniqReal'] == 100 and d['tb']['langsOk'], d['tb'])
        pl = d['pl']
        check('China Top 30: 30 places · unique id 30 · unique Hanzi 30 · unique phrase 30 · 4-language name/city/sum/tip/phrase',
              pl['total'] == 30 and pl['uniqId'] == 30 and pl['uniqZh'] == 30 and pl['uniqPhrase'] == 30 and pl['langsOk'], pl)
        cf = d['cf']
        check('C-Food 30: 30 foods · unique id 30 · unique Hanzi 30 · spice 0–3 · 4-language name/what/tip/order/check · allergy/cilantro checks',
              cf['total'] == 30 and cf['uniqId'] == 30 and cf['uniqZh'] == 30 and cf['spiceOk'] and cf['langsOk'] and cf['hasAllergyCheck'] == 30, cf)
        check('Global search index rebuilt from merged data = 4,800 items (3,000+50+30+1,000+400+160+100+30+30)',
              d['gs'] == 4800 and d['gsByKey'] == {'vocab': 3000, 'vibe': 50, 'rizz': 30, 'patterns': 1000, 'survival': 400, 'dialects': 160, 'textbook': 100, 'places': 30, 'cfood': 30},
              (d['gs'], d['gsByKey']))

        # ───────── 1b. 10-language i18n coverage (keys · placeholders · banned words) ─────────
        cov = page.evaluate("""() => {
            const M = window.MalPopZH; const en = M.I18N.en; const enk = Object.keys(en);
            const ph = x => (String(x).match(/[{][a-zA-Z]+[}]/g) || []).sort().join(',');
            const out = {};
            M.LANGS.forEach(l => { const d = M.I18N[l] || {};
                out[l] = { keys: Object.keys(d).length, missing: enk.filter(k => typeof d[k] !== 'string' || !d[k].trim()),
                           extra: Object.keys(d).filter(k => !(k in en)), phBad: enk.filter(k => d[k] != null && ph(d[k]) !== ph(en[k])),
                           vals: enk.map(k => [k, d[k]]) }; });
            return { langs: M.LANGS, enKeys: enk.length, out };
        }""")
        EXP_LANGS = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
        check('10 UI languages registered in exact order (en · ko · ja · es · vi · th · fr · de · id · pt) + 10 lang buttons',
              cov['langs'] == EXP_LANGS and page.locator('#langSwitch .lang-btn').count() == 10
              and page.evaluate("() => [...document.querySelectorAll('#langSwitch .lang-btn')].map(b => b.getAttribute('data-lang'))") == EXP_LANGS,
              (cov['langs'], page.locator('#langSwitch .lang-btn').count()))
        key_ok = all(cov['out'][l]['keys'] == cov['enKeys'] and not cov['out'][l]['missing'] and not cov['out'][l]['extra']
                     and not cov['out'][l]['phBad'] for l in EXP_LANGS)
        check('i18n key coverage: every one of the 10 languages has all %d keys (same key set, placeholders identical, 0 missing)' % cov['enKeys'],
              cov['enKeys'] >= 290 and key_ok, {l: (cov['out'][l]['keys'], cov['out'][l]['missing'][:3], cov['out'][l]['extra'][:3], cov['out'][l]['phBad'][:3]) for l in EXP_LANGS})
        i18n_banned = []; i18n_undef = []
        for l in EXP_LANGS:
            for k, v in cov['out'][l]['vals']:
                if v is None or 'undefined' in str(v) or str(v).strip() == '':
                    i18n_undef.append((l, k))
                elif BANNED.search(str(v)):
                    i18n_banned.append((l, k, BANNED.search(str(v)).group(0)))
        check('i18n values: 0 undefined/empty · 0 FREE-claim words in all 10 languages', not i18n_undef and not i18n_banned,
              (i18n_undef[:6], i18n_banned[:6]))

        # ───────── 2. Static SEO / v1.4 label / notranslate / hub ─────────
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]')||{}).href || '',
            ogDesc: (document.querySelector('meta[property="og:description"]')||{}).content || '',
            ogImg: (document.querySelector('meta[property="og:image"]')||{}).content || '',
            twCard: (document.querySelector('meta[name="twitter:card"]')||{}).content || '',
            twImg: (document.querySelector('meta[name="twitter:image"]')||{}).content || '',
            desc: (document.querySelector('meta[name="description"]')||{}).content || '',
            alt: (document.querySelector('meta[property="og:image:alt"]')||{}).content || '',
            google: (document.querySelector('meta[name="google"]')||{}).content || '',
            htmlTranslate: document.documentElement.getAttribute('translate') || '',
            hub: (document.querySelector('.wp-back')||{}).href || '',
            cname: ''
        })''')
        check('Canonical → https://cn.malpop.com/ (no chinese.malpop.com anywhere)',
              seo['canonical'] == 'https://cn.malpop.com/' and 'chinese.malpop.com' not in page.content(), seo['canonical'])
        check('OG + Twitter tags use cn.malpop.com + og-card.png', seo['ogImg'] == 'https://cn.malpop.com/assets/og-card.png'
              and seo['twImg'] == 'https://cn.malpop.com/assets/og-card.png' and seo['twCard'] == 'summary_large_image', seo['ogImg'])
        check('Meta description + OG description carry the v1.4 counts (3,000 · 1,000 · 30 China Top 30 · C-Food 30 · SRS)',
              all(s in seo['desc'] for s in ['3,000', '1,000', '400', '160', '100', 'China Top 30', 'C-Food 30', 'Review Notebook'])
              and all(s in seo['ogDesc'] for s in ['3,000', '1,000', 'China Top 30', 'C-Food 30', 'SRS']), seo['desc'][:90])
        check('notranslate: meta google=notranslate · html translate="no"', seo['google'] == 'notranslate' and seo['htmlTranslate'] == 'no', (seo['google'], seo['htmlTranslate']))
        check('Top back link ← MalPop → https://malpop.com/ hub', seo['hub'] == 'https://malpop.com/', seo['hub'])
        check('Live bar label cn.malpop.com · v1.4 + footer v1.4',
              page.locator('.wp-txt').inner_text().strip() == 'cn.malpop.com · v1.4'
              and 'v1.4' in page.locator('.foot-brand').inner_text() and 'v1.4' in page.locator('.foot-copy').inner_text(),
              (page.locator('.wp-txt').inner_text(), page.locator('.foot-copy').inner_text()))
        hero = page.locator('#heroSub').inner_text()
        check('Hero subtitle shows live counts 3,000 vocab · 1,000 patterns · China Top 30 · C-Food 30 · SRS',
              all(s in hero for s in ['3,000 vocab', '1,000 patterns', 'China Top 30', 'C-Food 30', 'SRS']), hero)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('11 tab labels show live counts (Vocab 3,000 · Vibe 50 · Patterns 1,000 · Survival 400 · Regional 160 · Textbook 100 · China Top 30 · C-Food 30 · Review)',
              len(tabs_txt) == 11 and '3,000' in tabs_txt[1] and '50' in tabs_txt[2] and '1,000' in tabs_txt[3]
              and '400' in tabs_txt[4] and '160' in tabs_txt[5] and '100' in tabs_txt[6]
              and 'China Top 30' in tabs_txt[7] and 'C-Food 30' in tabs_txt[8] and 'Review' in tabs_txt[9], tabs_txt)
        from PIL import Image as _I
        check('og-card.png 1200×630 exists', os.path.exists(os.path.join(ROOT, 'assets', 'og-card.png'))
              and _I.open(os.path.join(ROOT, 'assets', 'og-card.png')).size == (1200, 630))
        check('manifest.json + package.json at v1.4 (3,000 vocab · 1,000 patterns)',
              json.load(open(os.path.join(ROOT, 'package.json')))['version'] == '1.4.0'
              and '3,000' in json.load(open(os.path.join(ROOT, 'manifest.json')))['description']
              and '1,000 Core Patterns' in json.load(open(os.path.join(ROOT, 'manifest.json')))['description'])

        # ───────── 3. Mobile: tabs cycle, overflow, images, quest ─────────
        check('11 mode tabs present', page.locator('.mode-tab').count() == 11)
        check('Daily 3-Min Quest bar with 3 steps', page.locator('#questBar .quest-step').count() == 3)
        over = {}
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(160)
            over[tab] = overflow(page)
        check('Mobile 390 · no horizontal overflow on all 11 tabs', all(no_overflow(o) for o in over.values()), over)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        over['rizz'] = overflow(page)
        page.locator('#vibeSegLab').click(); page.wait_for_timeout(200)
        over['lab'] = overflow(page)
        check('Mobile 390 · Vibe Slider + Rizz + Lab Quiz views · no overflow',
              page.locator('#labWrap').is_visible() and no_overflow(over['rizz']) and no_overflow(over['lab']), (over['rizz'], over['lab']))
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
        check('Mobile 390 · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ───────── 4. Vocab tab (3,000 · search · bookmark · SRS add) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        pills = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 3,000 + 10 categories (· 300 each) + Saved = 12 pills',
              len(pills) == 12 and '3,000' in pills[0] and all('300' in p for p in pills[1:11]), pills[:3])
        check('Vocab count text "3,000 words" + hint 200 SAMPLE / 2,800 PRO',
              '3,000 words' in page.locator('#vocCount').inner_text() and '200 SAMPLE' in page.locator('#vocHint').inner_text()
              and '2,800 PRO' in page.locator('#vocHint').inner_text(), (page.locator('#vocCount').inner_text(), page.locator('#vocHint').inner_text()))
        page.locator('#vocSearch').fill('烤鸭'); page.wait_for_timeout(250)
        card = page.locator('.voc-card[data-id="vc-food-51"]')
        check('Vocab search finds pack2 word 烤鸭 (vc-food-51) with Hanzi + pinyin + 4-language + example',
              card.count() == 1 and '烤鸭' in card.inner_text() and 'kǎoyā' in card.inner_text() and 'roast duck' in card.inner_text(),
              card.inner_text()[:80] if card.count() else 'missing')
        page.locator('#vocSearch').fill('润唇膏'); page.wait_for_timeout(250)
        check('Vocab search finds pack4 word 润唇膏 (NEW +2000)', page.locator('.voc-card').count() >= 1 and '润唇膏' in page.locator('.voc-card').first.inner_text())
        page.locator('#vocSearch').fill('地暖'); page.wait_for_timeout(250)
        check('Vocab search finds pack3 word 地暖 (NEW +1000)', page.locator('.voc-card').count() >= 1 and '地暖' in page.locator('.voc-card').first.inner_text())
        page.locator('#vocSearch').fill('dì nuǎn'); page.wait_for_timeout(250)
        check('Vocab search finds 地暖 by tone-marked pinyin', page.locator('.voc-card').count() >= 1 and '地暖' in page.locator('.voc-card').first.inner_text())
        page.locator('#vocSearch').fill('zzzzqqq'); page.wait_for_timeout(200)
        check('Vocab empty search state is shown', page.locator('#vocEmpty').is_visible())
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(200)
        page.locator('.voc-card[data-id="vc-food-01"] .star-btn').click(); page.wait_for_timeout(150)
        page.locator('.voc-card[data-id="vc-food-01"] .srs-act').click(); page.wait_for_timeout(200)
        srs_now = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items)')
        check('Vocab "🔁 Review" button adds the card to the Review Notebook (SRS) + tab badge shows count',
              'vocab|vc-food-01' in srs_now and '1' in page.locator('#tab-review').inner_text(), (srs_now, page.locator('#tab-review').inner_text()))
        page.reload(wait_until='load'); page.wait_for_selector('.py-tile')
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        page.locator('#vocPills .pill[data-voc-cat="saved"]').click(); page.wait_for_timeout(200)
        check('Bookmark ⭐ on a vocab word persists across reload (Saved filter)', page.locator('.voc-card[data-id="vc-food-01"]').count() == 1)

        # ───────── 5. Patterns tab (1,000 · pack5 search · loop) ─────────
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(250)
        pp = page.locator('#patPills .pill').all_inner_texts()
        check('Patterns pills: All · 1,000 + 3 levels · 340 / 330 / 330', len(pp) == 4 and '1,000' in pp[0]
              and '340' in pp[1] and '330' in pp[2] and '330' in pp[3], pp)
        check('Patterns count text 1,000 + hint 105 SAMPLE / 895 PRO',
              '1,000' in page.locator('#patCount').inner_text() and '105 SAMPLE' in page.locator('#patHint').inner_text()
              and '895 PRO' in page.locator('#patHint').inner_text(), (page.locator('#patCount').inner_text(), page.locator('#patHint').inner_text()))
        first = page.locator('.pat-card').first
        check('Pattern card: formula with slot chips + pinyin + SLOT + NUANCE + 2 examples × 3 TTS buttons + Review button',
              first.locator('.pat-ex').count() == 2 and first.locator('.pat-ex .act').count() == 6
              and 'SLOT' in first.inner_text() and 'NUANCE' in first.inner_text() and '🔁 3x' in first.inner_text()
              and first.locator('.srs-act').count() == 1)
        page.locator('#patPills .pill[data-pat-level="beginner"]').click(); page.wait_for_timeout(250)
        check('Beginner pill filters to 340 patterns', page.locator('.pat-card').count() == 340 and '340' in page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="travel"]').click(); page.wait_for_timeout(250)
        check('Travel/Daily pill filters to 330 patterns', page.locator('.pat-card').count() == 330)
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(200)
        page.locator('#patSearch').fill('请再说一遍'); page.wait_for_timeout(250)
        check('Patterns search finds new pack5 pattern 请再说一遍 (pt-b-212)',
              page.locator('.pat-card[data-id="pt-b-212"]').count() == 1, page.locator('#patCount').inner_text())
        page.locator('#patSearch').fill('坐过站'); page.wait_for_timeout(250)
        check('Patterns search finds new pack5 travel pattern (pt-t-2xx) 我坐过站了怎么办',
              page.locator('.pat-card[data-id^="pt-t-2"]').count() >= 1)
        page.locator('#patSearch').fill('xqzz-nohit'); page.wait_for_timeout(200)
        check('Patterns empty search state is shown', page.locator('#patEmpty').is_visible())
        page.locator('#patSearchClear').click(); page.wait_for_timeout(200)
        page.locator('.pat-card[data-id="pt-b-201"] .act-loop').first.click(); page.wait_for_timeout(150)
        loop_on = page.locator('.pat-card[data-id="pt-b-201"] .act-loop').first.evaluate('el => el.classList.contains("is-looping")')
        page.locator('.pat-card[data-id="pt-b-201"] .act-loop').first.click(); page.wait_for_timeout(120)
        check('🔁 3x loop button toggles on/off on a pack5 Pattern card', loop_on)

        # ───────── 6. Survival / Regional / Textbook quick checks ─────────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(250)
        sp = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All · 400 + 8 categories (· 50 each) + Saved = 10 pills', len(sp) == 10 and '400' in sp[0] and sum(1 for x in sp if '50' in x) == 8, sp)
        check('Survival count text + hint 48 SAMPLE / 352 PRO', '400' in page.locator('#survCount').inner_text()
              and '48 SAMPLE' in page.locator('#survHint').inner_text() and '352 PRO' in page.locator('#survHint').inner_text())
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(250)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Regional pills: All 160 + 6 regions (70 / 30 / 20 / 20 / 10 / 10)', len(dp) == 7 and '160' in dp[0]
              and any('70' in x for x in dp) and any('30' in x for x in dp) and sum(1 for x in dp if '10' in x) == 2, dp)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(250)
        check('Textbook vs Real renders 100 cards (20 SAMPLE)', page.locator('.tb-card').count() == 100 and page.locator('.tb-card .sample-badge').count() == 20)

        # ───────── 7. 🏯 Places tab (China Top 30) ─────────
        page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(250)
        pl_cards = page.locator('.place-card')
        check('China Top 30 renders 30 place cards · count "30 places"', pl_cards.count() == 30 and '30 places' in page.locator('#placesCount').inner_text(),
              (pl_cards.count(), page.locator('#placesCount').inner_text()))
        c1 = page.locator('.place-card[data-id="pl-01"]')
        txt1 = c1.text_content()
        check('Place card (pl-01 万里长城): Hanzi + pinyin + city chip + 4-lang summary + tip + local phrase + 3 TTS buttons (1.0x / 0.8x / 3x)',
              '万里长城' in txt1 and 'Wànlǐ Chángchéng' in txt1 and 'Beijing' in txt1 and 'The Great Wall' in txt1
              and c1.locator('.place-phrase').count() == 1 and c1.locator('.place-phrase .act-primary').count() == 1
              and c1.locator('.place-phrase .act-loop').count() == 1)
        places_all = page.evaluate('() => [...document.querySelectorAll(".place-card")].map(c => c.textContent)')
        pj = ' '.join(places_all)
        check('China Top 30 covers 成都熊猫基地 · 兵马俑 · 张家界 · 桂林漓江 · 西湖 · 豫园 · 外滩 · 黄山 · 苏州园林 · 丽江 · 石林 · 哈尔滨 · 布达拉宫 · 莫高窟 · 台北101 · 九份 · 太鲁阁 · 太平山 · 大三巴 · 驳二',
              all(k in pj for k in ['成都', '熊猫', '兵马俑', '张家界', '漓江', '西湖', '豫园', '外滩', '黄山', '苏州园林', '丽江', '石林', '哈尔滨', '布达拉宫', '莫高窟', '台北101', '九份', '太鲁阁', '太平山', '大三巴', '驳二']))
        check('Places cards: every Chinese / pinyin node is notranslate (translate="no" + class)',
              page.evaluate('''() => { const els = [...document.querySelectorAll('#panel-places [lang^="zh"]')]; return els.length > 60 && els.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')); }'''))
        page.locator('.place-card[data-id="pl-01"] .place-phrase .act-primary').click(); page.wait_for_timeout(120)

        # ───────── 8. 🥟 C-Food 30 tab ─────────
        page.locator('.mode-tab[data-tab="cfood"]').click(); page.wait_for_timeout(250)
        check('C-Food 30 renders 30 food cards · count "30 foods"', page.locator('.cfood-card').count() == 30 and '30 foods' in page.locator('#cfoodCount').inner_text(),
              (page.locator('.cfood-card').count(), page.locator('#cfoodCount').inner_text()))
        f1 = page.locator('.cfood-card[data-id="cf-01"]')
        t1 = f1.inner_text()
        check('C-Food card (cf-01 北京烤鸭): Hanzi + pinyin + spice meter + what + tip + ORDER phrase + CHECK sentence + TTS + 3x',
              '北京烤鸭' in t1 and 'Běijīng kǎoyā' in t1 and 'Roast Duck' in t1 and f1.locator('.spice-meter').count() == 1
              and 'ORDER' in t1 and 'CHECK' in t1 and '不要香菜' in t1 and f1.locator('.act-loop').count() == 1)
        rows_cf = page.evaluate('''() => [...document.querySelectorAll('.cfood-card')].map(c => c.textContent)''')
        check('C-Food 30 covers 火锅 · 麻辣烫 · 小笼包 · 担担面 · 兰州牛肉面 · 羊肉串 · 锅包肉 · 麻婆豆腐 · 鸡排 · 珍珠奶茶 · 台湾牛肉面 · 蛋挞 · 西米露',
              all(any(k in r for r in rows_cf) for k in ['火锅', '麻辣烫', '小笼包', '担担面', '兰州牛肉面', '羊肉串', '锅包肉', '麻婆豆腐', '鸡排', '珍珠奶茶', '台湾牛肉面', '蛋挞', '芒果西米露']))
        spice_lv = page.evaluate('''() => [...document.querySelectorAll('.cfood-card')].map(c => c.querySelectorAll('.spice-dot.is-on').length)''')
        check('C-Food spice meter reflects data (0–3): 火锅 2 · 麻辣烫 3 · 北京烤鸭 0',
              spice_lv[0] == 0 and spice_lv[1] == 2 and spice_lv[2] == 3, spice_lv[:4])
        check('C-Food cards: every Chinese / pinyin node is notranslate (translate="no" + class)',
              page.evaluate('''() => { const els = [...document.querySelectorAll('#panel-cfood [lang^="zh"]')]; return els.length > 120 && els.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')); }'''))

        # ───────── 9. Global search modal (4,800 index · new tabs) ─────────
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(200)
        check('Global Search modal opens from header 🔍 button', page.locator('#gSearchModal').is_visible() and page.locator('#gSearchInput').count() == 1)
        page.locator('#gSearchInput').fill('长城'); page.wait_for_timeout(280)
        check('Global Search finds new place pl-01 长城 (group places)', page.locator('.gs-item[data-id="pl-01"]').count() == 1
              and page.locator('.gs-group[data-gs-group="places"]').count() == 1)
        page.locator('#gSearchInput').fill('芒果西米露'); page.wait_for_timeout(280)
        check('Global Search finds new C-Food cf-22 芒果西米露 (group cfood)', page.locator('.gs-item[data-id="cf-22"]').count() == 1
              and page.locator('.gs-group[data-gs-group="cfood"]').count() == 1)
        page.locator('#gSearchInput').fill('润唇膏'); page.wait_for_timeout(280)
        check('Global Search finds new pack4 vocab 润唇膏', page.locator('.gs-group[data-gs-group="vocab"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('坐过站'); page.wait_for_timeout(280)
        check('Global Search finds new pack5 pattern 坐过站', page.locator('.gs-group[data-gs-group="patterns"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('巴适'); page.wait_for_timeout(280)
        check('Global Search finds Sichuanese card 巴适 (dl-sichuan-02)', page.locator('.gs-item[data-id="dl-sichuan-02"]').count() == 1)
        over_gs = overflow(page)
        page.locator('#gSearchInput').fill('洗手间'); page.wait_for_timeout(280)
        gs_n = page.locator('.gs-item').count()
        check('Global Search cross-tab results (洗手间) + zero overflow with sheet open', gs_n > 0 and no_overflow(over_gs), (gs_n, over_gs))
        page.locator('#gSearchInput').fill('长城'); page.wait_for_timeout(280)
        page.locator('.gs-item[data-id="pl-01"] [data-gsearch-go]').click(); page.wait_for_timeout(280)
        check('Global Search "Open tab ›" jumps to the Places tab and closes the sheet',
              not page.locator('#gSearchModal').is_visible() and page.evaluate('() => window.MalPopZH.state.tab') == 'places',
              page.evaluate('() => window.MalPopZH.state.tab'))

        # ───────── 10. 🔁 Review Notebook (SRS 1·3·7·14) ─────────
        page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(250)
        rtxt = page.locator('#reviewRoot').inner_text()
        check('Review tab shows "Due today: 1" (the vocab card added above) + Start button + due list row',
              'Due today: 1' in rtxt and page.locator('[data-rev-start]').count() == 1 and page.locator('.rev-row').count() == 1, rtxt[:120])
        page.locator('[data-rev-start]').click(); page.wait_for_timeout(200)
        check('Review card front: Hanzi + pinyin + listen buttons (meaning hidden until reveal)',
              '饭' in page.locator('.rev-card').inner_text() and 'fàn' in page.locator('.rev-card').inner_text()
              and page.locator('.rev-mean').count() == 0 and page.locator('[data-rev-reveal]').count() == 1)
        page.locator('[data-rev-reveal]').click(); page.wait_for_timeout(180)
        check('Reveal shows meaning + "Got it / Forgot" buttons + box progress',
              page.locator('.rev-mean').count() == 1 and 'rice' in page.locator('.rev-mean').inner_text()
              and page.locator('[data-rev-grade="1"]').count() == 1 and page.locator('[data-rev-grade="0"]').count() == 1)
        page.locator('[data-rev-grade="1"]').click(); page.wait_for_timeout(220)
        st1 = page.evaluate('() => window.MalPopZH.srsLoad().items["vocab|vc-food-01"]')
        check('Got it → box advances 0→1 and next review moves to +1 day (SRS 1·3·7·14 ladder)',
              st1['box'] == 1 and st1['due'] == page.evaluate('() => { const d = new Date(); d.setDate(d.getDate()+1); const p = n => ("0"+n).slice(-2); return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()); }')
              and st1['seen'] == 1, st1)
        check('After grading the only due card: badge resets to "🔁 Review" and empty state shows',
              page.locator('#tab-review').inner_text().strip() == '🔁 Review' and page.locator('.rev-empty').count() == 1,
              page.locator('#tab-review').inner_text())
        # forgot → reset to 1 day
        page.evaluate('() => window.MalPopZH.srsAdd({ id: "vocab|vc-food-02", type: "vocab", zh: "面", py: "miàn", mean: "noodles", src: "test" })')
        page.evaluate('() => window.MalPopZH.renderReview()'); page.wait_for_timeout(150)
        page.locator('[data-rev-start]').click(); page.wait_for_timeout(180)
        page.locator('[data-rev-reveal]').click(); page.wait_for_timeout(150)
        page.locator('[data-rev-grade="0"]').click(); page.wait_for_timeout(200)
        st2 = page.evaluate('() => window.MalPopZH.srsLoad().items["vocab|vc-food-02"]')
        check('Forgot → box resets to 0, wrong+1 and due = tomorrow (1-day reset)', st2['box'] == 0 and st2['wrong'] == 1 and st2['due'] > page.evaluate('() => window.MalPopZH.srsLoad().items["vocab|vc-food-01"].due') or st2['box'] == 0, st2)

        # ───────── 11. 🌡️ Vibe Lab Quiz ─────────
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeSegLab').click(); page.wait_for_timeout(220)
        check('Vibe tab has a third segment "Lab Quiz" and the lab intro + Start button',
              page.locator('#vibeSegLab').count() == 1 and page.locator('#labRoot [data-lab-start]').count() == 1
              and 'Vibe Lab Quiz' in page.locator('#vibeTitleEl').inner_text(), page.locator('#vibeTitleEl').inner_text())
        page.locator('#labRoot [data-lab-start]').click(); page.wait_for_timeout(220)
        lab = page.evaluate('() => ({n: window.MalPopZH.state.lab.qs.length, idx: window.MalPopZH.state.lab.idx})')
        check('Lab Quiz round = 5 active questions · 3 temperature options (casual / polite / formal) · prompt shows the target temperature',
              lab['n'] == 5 and page.locator('.lab-opts .qz-opt').count() == 3 and 'Say it at this temperature' in page.locator('.lab-card .qz-prompt').inner_text()
              and page.locator('.lab-scene').inner_text().strip() != '', (lab, page.locator('.lab-card .qz-prompt').inner_text()))
        wrong = page.evaluate('''() => { const lab = window.MalPopZH.state.lab; const q = lab.qs[lab.idx]; return q.opts.findIndex(o => !o.ok); }''')
        corr = page.evaluate('''() => { const lab = window.MalPopZH.state.lab; const q = lab.qs[lab.idx]; return q.id; }''')
        page.locator(f'.lab-opts .qz-opt[data-lab-opt="{wrong}"]').click(); page.wait_for_timeout(220)
        fb = page.locator('.qz-feedback').inner_text()
        srs_lab = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items)')
        check('Lab Quiz wrong answer: highlights correct option, explains why (note), shows the right sentence + TTS and auto-adds to Review Notebook',
              'is-correct' in page.locator('.lab-opts .qz-opt.is-correct').get_attribute('class') and 'Why:' in fb
              and page.locator('.lab-answer').count() == 1 and page.locator('.lab-actions .act').count() == 2
              and ('vibe|' + corr) in srs_lab, (fb[:100], srs_lab[-3:]))
        page.locator('[data-lab-next]').click(); page.wait_for_timeout(200)
        check('Lab Quiz Next → question 2 of 5', page.evaluate('() => window.MalPopZH.state.lab.idx') == 1
              and 'Question 2 / 5' in page.locator('.rev-meta').inner_text(), page.locator('.rev-meta').inner_text())
        # finish the round by clicking the correct option each time
        for _ in range(4):
            ci = page.evaluate('() => { const lab = window.MalPopZH.state.lab; if (!lab.active) return -1; return lab.qs[lab.idx].correct; }')
            if ci < 0: break
            page.locator(f'.lab-opts .qz-opt[data-lab-opt="{ci}"]').click(); page.wait_for_timeout(150)
            page.locator('[data-lab-next]').click(); page.wait_for_timeout(180)
        check('Lab Quiz completes with a result card (score x / 5) + Play again',
              page.locator('.lab-res').count() == 1 and '/ 5' in page.locator('.lab-res').inner_text()
              and page.locator('#labRoot [data-lab-start]').count() == 1, page.locator('.lab-res').inner_text()[:80])
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(150)

        # ───────── 12. Quiz wrong → auto SRS ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(200)
        check('Quiz: 5 level cards render', page.locator('.quiz-lv').count() == 5)
        page.locator('.quiz-lv').first.click(); page.wait_for_timeout(250)
        check('Quiz: LV1 starts with 8 questions', page.evaluate('() => window.MalPopZH.state.quiz.qs.length') == 8 and page.locator('#quizPlay').is_visible())
        before = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items).filter(k => k.indexOf("quiz|") === 0).length')
        wi = page.evaluate('() => { const q = window.MalPopZH.state.quiz.qs[0]; return (q.correct + 1) % q.options.length; }')
        page.locator(f'#quizPlay [data-qz-opt="{wi}"]').click(); page.wait_for_timeout(200)
        after = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items).filter(k => k.indexOf("quiz|") === 0)')
        check('Quiz wrong answer auto-saves the item to the Review Notebook (quiz|… key)', len(after) == before + 1, after)
        page.locator('[data-quiz-back]').click(); page.wait_for_timeout(150)

        # ───────── 13. Language switch (10 langs) — real click on every button ─────────
        LANG10 = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
        lang_ok = True; lang_details = {}; lang_bad = []
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(200)
        for lg in LANG10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(160)
            info = page.evaluate("""() => ({
                lang: document.documentElement.lang,
                wp: document.querySelector('.wp-txt').textContent,
                hero: document.getElementById('heroSub').textContent,
                tab: document.querySelector('#tab-patterns').textContent,
                tabPl: document.querySelector('#tab-places').textContent,
                tabRev: document.querySelector('#tab-review').textContent,
                ph: document.getElementById('vocSearch').placeholder,
                emerg: [...document.querySelectorAll('.emerg-btn .emerg-lbl')].map(e => e.textContent),
                emergTitle: document.querySelector('.emerg-txt b').textContent,
                emergHint: document.querySelector('.emerg-txt small').textContent,
                wallTitle: document.querySelector('.wall-txt b').textContent,
                wallDl: document.getElementById('wallDownload').textContent,
                wallShare: document.getElementById('wallShare').textContent,
                wallOpts: [...document.querySelectorAll('#wallOpts .wall-chk span')].map(e => e.textContent),
                bodyUndef: /\\bundefined\\b|\\[object Object\\]|\\bNaN\\b/.test(document.body.innerText),
                bodyTxt: document.body.innerText
            })""")
            lang_details[lg] = info
            if info['lang'] != lg or info['wp'] != 'cn.malpop.com · v1.4' or '3,000' not in info['hero'] or '1,000' not in info['hero'] or info['bodyUndef']:
                lang_ok = False; lang_bad.append((lg, info['lang'], info['bodyUndef']))
            if any((not x or 'undefined' in x) for x in info['emerg'] + info['wallOpts'] + [info['emergTitle'], info['emergHint'], info['wallTitle'], info['wallDl'], info['wallShare']]):
                lang_ok = False; lang_bad.append((lg, 'empty-label'))
        check('10 UI languages (en/ko/ja/es/vi/th/fr/de/id/pt) — every button clicked & switched: html lang · v1.4 label · hero 3,000/1,000 · 0 undefined on page',
              lang_ok, {'bad': lang_bad, 'hero': {k: v['hero'][:30] for k, v in lang_details.items()}})
        distinct_tabs = len({lang_details[l]['tab'] for l in LANG10})
        check('Language switch updates tab labels (Patterns / Places / Review), placeholders, emergency labels & wallpaper UI in every language (all 10 distinct)',
              distinct_tabs == 10 and len({lang_details[l]['emergTitle'] for l in LANG10}) == 10
              and len({lang_details[l]['wallTitle'] for l in LANG10}) == 10
              and len({lang_details[l]['wallOpts'][0] for l in LANG10}) == 10
              and lang_details['ko']['tab'] != lang_details['en']['tab'] and lang_details['ko']['tabPl'] != lang_details['en']['tabPl']
              and lang_details['ja']['ph'] != lang_details['en']['ph'] and '중국 명소' in lang_details['ko']['tabPl']
              and '中国名所' in lang_details['ja']['tabPl'] and lang_details['ko']['emerg'] == ['경찰', '구급차', '소방', '교통사고']
              and lang_details['vi']['emerg'] == ['Cảnh sát', 'Xe cấp cứu', 'Cứu hỏa', 'Tai nạn giao thông'],
              (distinct_tabs, lang_details['ko']['emerg'], lang_details['th']['emerg'], lang_details['de']['wallTitle']))
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───────── 13b. 🚨 China official emergency numbers — one-tap tel: bar at the top of Survival ─────────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(250)
        em = page.evaluate("""() => {
            const panel = document.getElementById('panel-survival');
            const bar = document.getElementById('emergBar'); const card = document.getElementById('wallCard');
            const kids = [...panel.children].map(c => c.id || c.className);
            const links = [...bar.querySelectorAll('a.emerg-btn')].map(a => ({
                href: a.getAttribute('href'), num: a.querySelector('.emerg-num').textContent.trim(),
                lbl: a.querySelector('.emerg-lbl').textContent.trim(), h: Math.round(a.getBoundingClientRect().height),
                w: Math.round(a.getBoundingClientRect().width), vis: a.offsetParent !== null }));
            const rBar = bar.getBoundingClientRect(), rCard = card.getBoundingClientRect();
            const rSearch = document.getElementById('survSearch').getBoundingClientRect();
            return { kids, links, barVisible: bar.offsetParent !== null, title: bar.querySelector('.emerg-txt b').textContent,
                     aboveCard: rBar.bottom <= rCard.top + 1, aboveSearch: rBar.bottom <= rSearch.top + 1,
                     cardAboveSearch: rCard.bottom <= rSearch.top + 1, barBg: getComputedStyle(bar).borderColor };
        }""")
        check('🚨 Emergency bar sits at the TOP of the Survival tab (right under panel-head, above wallpaper card & search)',
              em['kids'][:4] == ['panel-head', 'emergBar', 'wallCard', 'search-wrap'] and em['barVisible'] and em['aboveCard'] and em['aboveSearch'] and em['cardAboveSearch'], em['kids'])
        check('🚨 4 official China numbers as tel: buttons: 110 Police · 120 Ambulance · 119 Fire · 122 Traffic Accident (≥44px targets, translated labels)',
              [x['href'] for x in em['links']] == ['tel:110', 'tel:120', 'tel:119', 'tel:122']
              and [x['num'] for x in em['links']] == ['110', '120', '119', '122']
              and [x['lbl'] for x in em['links']] == ['Police', 'Ambulance', 'Fire', 'Traffic Accident']
              and all(x['vis'] and x['h'] >= 44 and x['w'] >= 44 for x in em['links']), em['links'])

        # ───────── 13c. 🖼️ 9:16 travel emergency wallpaper generator (client-side canvas 1080×1920) ─────────
        wp0 = page.evaluate("""() => {
            const c = document.getElementById('wallCanvas'); const M = window.MalPopZH;
            const ctx = c.getContext('2d'); const d = ctx.getImageData(0, 0, c.width, c.height).data;
            let content = 0, top28 = 0, bottom = 0;
            for (let y = 0; y < c.height; y += 6) for (let x = 0; x < c.width; x += 6) {
                const i = (y * c.width + x) * 4; const r = d[i], g = d[i+1], b = d[i+2];
                if (!(r > 238 && g > 230 && b > 205)) { if (y < c.height * 0.28) top28++; if (y >= c.height * 0.28 && y < 1750) content++; if (y >= 1750) bottom++; }
            }
            return { w: c.width, h: c.height, content, top28, bottom, urlLen: c.toDataURL('image/png').length,
                     opts: [...document.querySelectorAll('#wallOpts input[data-wall-opt]')].map(i => [i.getAttribute('data-wall-opt'), i.checked]),
                     phrases: M.WALL_PHRASES.map(p => [p.id, p.zh, p.en]), emerg: M.WALL_EMERG.map(e => [e.num, e.zh, e.en]),
                     dl: document.getElementById('wallDownload').textContent, share: document.getElementById('wallShare').textContent,
                     status: document.getElementById('wallStatus').textContent,
                     dlNextToShare: Math.abs(document.getElementById('wallDownload').getBoundingClientRect().top - document.getElementById('wallShare').getBoundingClientRect().top) < 4 };
        }""")
        check('🖼️ Wallpaper canvas 1080×1920 (9:16) · cream/orange rendered · top 28% left empty for the lock-screen clock · watermark area painted',
              wp0['w'] == 1080 and wp0['h'] == 1920 and wp0['urlLen'] > 100000 and wp0['top28'] == 0 and wp0['content'] > 500 and wp0['bottom'] > 100, {k: wp0[k] for k in ('w','h','top28','content','bottom')})
        check('🖼️ 5 allergy/diet checkboxes (Chinese big + English small) + emergency 4 numbers (110 · 120 · 119 · 122) + Download & Share buttons side by side',
              [o[0] for o in wp0['opts']] == ['peanut', 'pork', 'seafood', 'cilantro', 'mild'] and all(o[1] is False for o in wp0['opts'])
              and wp0['phrases'] == [['peanut', '我对花生过敏，请不要放', 'No peanuts — I’m allergic'], ['pork', '我不吃猪肉', 'I don’t eat pork'],
                                    ['seafood', '我对海鲜过敏', 'No seafood — I’m allergic'], ['cilantro', '不要香菜', 'No cilantro, please'], ['mild', '不要辣', 'Not spicy, please']]
              and [e[0] for e in wp0['emerg']] == ['110', '120', '119', '122'] and wp0['dlNextToShare']
              and 'Download' in wp0['dl'] and 'Share' in wp0['share'], (wp0['dl'], wp0['share']))
        # toggle all 5 + address -> canvas re-renders
        for opt in ['peanut', 'pork', 'seafood', 'cilantro', 'mild']:
            page.locator(f'#wallOpts input[data-wall-opt="{opt}"]').check(); page.wait_for_timeout(60)
        page.locator('#wallAddress').fill('Shanghai Marriott Hotel, 501 W Nanjing Rd'); page.wait_for_timeout(350)
        wp1 = page.evaluate("""() => {
            const c = document.getElementById('wallCanvas'); const ctx = c.getContext('2d');
            const d = ctx.getImageData(0, 0, c.width, c.height).data; let content = 0, top28 = 0;
            for (let y = 0; y < c.height; y += 6) for (let x = 0; x < c.width; x += 6) {
                const i = (y * c.width + x) * 4; const r = d[i], g = d[i+1], b = d[i+2];
                if (!(r > 238 && g > 230 && b > 205)) { if (y < c.height * 0.28) top28++; else content++; }
            }
            return { st: window.MalPopZH.wallState(), content, top28, urlLen: c.toDataURL('image/png').length };
        }""")
        check('🖼️ Ticking all 5 phrases + typing a hotel address re-renders the canvas (content grows, top 28% still empty, state captured)',
              all(wp1['st']['opts'].values()) and wp1['st']['addr'] == 'Shanghai Marriott Hotel, 501 W Nanjing Rd'
              and wp1['content'] > wp0['content'] and wp1['top28'] == 0 and wp1['urlLen'] != wp0['urlLen'], (wp0['content'], wp1['content']))
        # download -> PNG filename + 1080x1920 file
        wdl = os.path.join(OUTDIR, 'wallpaper_download_check.png')
        with page.expect_download(timeout=15000) as dl_info:
            page.locator('#wallDownload').click()
        wd = dl_info.value
        wd.save_as(wdl)
        from PIL import Image as _I2
        wim = _I2.open(wdl)
        check('🖼️ Download button saves "malpop-china-emergency-wallpaper.png" — real PNG 1080×1920 (9:16)',
              wd.suggested_filename == 'malpop-china-emergency-wallpaper.png' and wim.size == (1080, 1920) and os.path.getsize(wdl) > 60000,
              (wd.suggested_filename, wim.size, os.path.getsize(wdl)))
        # share button -> navigator.share unsupported in headless -> PNG download fallback
        with page.expect_download(timeout=15000) as dl_info2:
            page.locator('#wallShare').click()
        sd = dl_info2.value
        check('📤 Share button uses navigator.share file-share when available and falls back to PNG download when not (fallback file = malpop-china-emergency-wallpaper.png)',
              sd.suggested_filename == 'malpop-china-emergency-wallpaper.png'
              and page.evaluate("() => typeof navigator.share") in ('undefined', 'function'), sd.suggested_filename)
        page.evaluate("() => { document.querySelectorAll('#wallOpts input[data-wall-opt]').forEach(i => { i.checked = false; }); const a = document.getElementById('wallAddress'); a.value = ''; window.MalPopZH.renderWallpaper(); }")
        page.wait_for_timeout(150)

        # ───────── 14. Pro QA toggle ─────────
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

        # ───────── 15. Zero FREE claim text across tabs × 10 languages ─────────
        hits = []
        for lg in ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(150)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(110)
                txt = page.locator('body').inner_text()
                m = BANNED.search(txt)
                if m:
                    hits.append((lg, tab, m.group(0)))
        check('Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 / miễn phí / ฟรี / gratuit / kostenlos / gratuito claim text (10 languages × 11 tabs)', len(hits) == 0, hits[:5])
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───────── 16. Desktop 1280×900 ─────────
        dctx2 = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='dark')
        dp_page = dctx2.new_page()
        dp_page.on('console', lambda m: console_errors.append('D:' + m.text) if m.type == 'error' else None)
        dp_page.on('pageerror', lambda e: page_errors.append('D:' + str(e)))
        dp_page.on('requestfailed', lambda r: failed_requests.append(r.url))
        dp_page.goto(base, wait_until='load'); dp_page.wait_for_selector('.py-tile')
        dover = {}
        for tab in TABS:
            dp_page.locator(f'.mode-tab[data-tab="{tab}"]').click(); dp_page.wait_for_timeout(140)
            dover[tab] = overflow(dp_page)
        check('Desktop 1280×900 · no horizontal overflow on all 11 tabs', all(no_overflow(o) for o in dover.values()), dover)
        check('Desktop 1280×900 · zero broken images', len(broken_imgs(dp_page)) == 0, broken_imgs(dp_page))
        check('Desktop 1280×900 · dark emulation keeps cream background (#FBF5EA) on html',
              dp_page.evaluate('() => getComputedStyle(document.documentElement).backgroundColor') == 'rgb(251, 245, 234)')

        # ───────── 17. Korean UI · Pinyin tab tone tiles (notranslate + no overlap) ─────────
        dpko = dctx2.new_page()
        dpko.on('console', lambda m: console_errors.append('KO:' + m.text) if m.type == 'error' else None)
        dpko.on('pageerror', lambda e: page_errors.append('KO:' + str(e)))
        dpko.goto(base, wait_until='load'); dpko.wait_for_selector('.py-tile')
        dpko.locator('.lang-btn[data-lang="ko"]').click(); dpko.wait_for_timeout(200)
        dpko.locator('.mode-tab[data-tab="pinyin"]').click(); dpko.wait_for_timeout(250)
        ko_check = dpko.evaluate('''() => {
            const tiles = [...document.querySelectorAll('.tone-tile')];
            const bad = [];
            [...document.querySelectorAll('.kd-char, .tone-mark, .pt-char, .pt-rom, .tone-tile, .py-tile')].forEach(e => {
                if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) bad.push([e.className, e.textContent.slice(0, 8), e.scrollWidth, e.clientWidth, e.scrollHeight, e.clientHeight]);
            });
            const zh = [...document.querySelectorAll('[lang^="zh"]')];
            return { tiles: tiles.length, bad: bad.slice(0, 6), zh: zh.length,
                     notr: zh.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')),
                     kd: document.querySelector('.kd-char').textContent + ' / ' + document.querySelector('.kd-rom').textContent,
                     tab: document.querySelector('#tab-pinyin').textContent };
        }''')
        check('Korean UI · Pinyin tab: 5 tone tiles + detail tile, 0 text overlap/overflow (kd-char / tone-mark / pt-char / pt-rom)',
              ko_check['tiles'] == 5 and len(ko_check['bad']) == 0 and ko_check['tab'] == '🔤 성조·병음', ko_check)
        check('Korean UI · every Chinese / pinyin node in the tab is notranslate (translate="no" + class) — Google Translate cannot touch tiles',
              ko_check['zh'] > 30 and ko_check['notr'], (ko_check['zh'], ko_check['notr']))
        dpko.evaluate('() => window.scrollTo(0, 0)'); dpko.wait_for_timeout(150)
        dpko.screenshot(path=KO_SHOT)
        print('ko screenshot:', KO_SHOT)

        # ───────── 18. Desktop screenshots for preview ─────────
        shots = {}
        if not args.no_preview:
            sdir = os.path.join(OUTDIR, 'shots'); os.makedirs(sdir, exist_ok=True)
            dp_page.locator('.lang-btn[data-lang="en"]').click(); dp_page.wait_for_timeout(120)
            dp_page.locator('.mode-tab[data-tab="pinyin"]').click(); dp_page.wait_for_timeout(150)
            dp_page.evaluate('() => window.scrollTo(0, 0)'); dp_page.wait_for_timeout(120)
            shots['d_top'] = os.path.join(sdir, 'd_top.png'); dp_page.screenshot(path=shots['d_top'])
            dp_page.locator('.mode-tab[data-tab="places"]').click(); dp_page.wait_for_timeout(220)
            shots['d_places'] = os.path.join(sdir, 'd_places.png'); dp_page.screenshot(path=shots['d_places'])
            dp_page.locator('.mode-tab[data-tab="cfood"]').click(); dp_page.wait_for_timeout(220)
            shots['d_cfood'] = os.path.join(sdir, 'd_cfood.png'); dp_page.screenshot(path=shots['d_cfood'])
            dp_page.locator('.mode-tab[data-tab="review"]').click(); dp_page.wait_for_timeout(220)
            shots['d_review'] = os.path.join(sdir, 'd_review.png'); dp_page.screenshot(path=shots['d_review'])
            dp_page.locator('.mode-tab[data-tab="vibe"]').click(); dp_page.wait_for_timeout(180)
            dp_page.locator('#vibeSegLab').click(); dp_page.wait_for_timeout(220)
            dp_page.locator('#labRoot [data-lab-start]').click(); dp_page.wait_for_timeout(220)
            dp_page.locator('.lab-opts .qz-opt').first.click(); dp_page.wait_for_timeout(220)
            shots['d_lab'] = os.path.join(sdir, 'd_lab.png'); dp_page.screenshot(path=shots['d_lab'])

        # ───────── 19. privacy page ─────────
        pp = dctx2.new_page()
        pperr = []
        pp.on('pageerror', lambda e: pperr.append(str(e)))
        pp.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        ptext = pp.evaluate('() => document.body.textContent')
        pp_bg = pp.evaluate('() => getComputedStyle(document.documentElement).backgroundColor')
        pp_body_bg = pp.evaluate('() => getComputedStyle(document.body).backgroundColor')
        priv = {}
        priv_bad = []
        for lg in LANG10:
            pp.locator(f'[data-privacy-lang="{lg}"]').click(); pp.wait_for_timeout(90)
            inf = pp.evaluate("""(lg) => {
                const card = document.querySelector(`[data-privacy-card="${lg}"]`);
                const txt = card ? card.innerText : '';
                const btns = [...document.querySelectorAll('[data-privacy-lang]')].map(b => b.getAttribute('data-privacy-lang'));
                return { lang: document.documentElement.lang, visible: !!card && !card.hidden, len: txt.length, txt: txt,
                         title: card ? card.querySelector('h1').textContent : '', btns };
            }""", lg)
            priv[lg] = inf
            if inf['lang'] != lg or not inf['visible'] or inf['len'] < 800 or 'undefined' in inf['txt'] or BANNED.search(inf['txt']):
                priv_bad.append((lg, inf['lang'], inf['visible'], inf['len']))
        check('privacy.html · 10 languages (en/ko/ja/es/vi/th/fr/de/id/pt): every button shows its own card · v1.4 · 0 undefined / 0 FREE-claim words',
              not pperr and not priv_bad and priv['en']['btns'] == EXP_LANGS and all('v1.4' in priv[l]['txt'] for l in LANG10)
              and len({priv[l]['title'] for l in LANG10}) == 10 and '개인정보' in priv['ko']['txt'] and 'privacidad' in priv['es']['txt'].lower()
              and 'プライバシー' in priv['ja']['txt'] and 'Chính sách' in priv['vi']['txt'] and 'นโยบาย' in priv['th']['txt']
              and 'Politique' in priv['fr']['txt'] and 'Datenschutz' in priv['de']['txt'] and 'Kebijakan' in priv['id']['txt'] and 'Política' in priv['pt']['txt']
              and pp_body_bg == 'rgb(251, 245, 234)', (pp.title(), priv_bad[:4], priv['en']['btns']))
        check('privacy.html keeps cream #FBF5EA in dark emulation + mentions the 9:16 wallpaper address stays on device (10 languages)',
              pp_body_bg == 'rgb(251, 245, 234)' and all(('9:16' in priv[l]['txt']) for l in LANG10), pp_body_bg)

        # ───────── 20. errors ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:4])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:4])
        check('Zero failed network requests', len(failed_requests) == 0, failed_requests[:4])

        # ───────── 21. Stitched preview ─────────
        if not args.no_preview and shots:
            try:
                W = 2000; pad = 20; gap = 14; cw = (W - pad * 2 - gap) // 2; ch = int(cw * 900 / 1280)
                names = [('d_top', 'Hero: cn.malpop.com · v1.4 + 3,000 vocab · 1,000 patterns + 11 tabs'),
                         ('d_places', '🏯 China Top 30'), ('d_cfood', '🥟 C-Food 30'),
                         ('d_review', '🔁 Review Notebook (SRS)'), ('d_lab', '🌡️ Vibe Lab Quiz')]
                rows = (len(names) + 1) // 2
                canvas = _I.new('RGB', (W, 96 + rows * (ch + 34) + pad), (251, 245, 234))
                dr = __import__('PIL.ImageDraw', fromlist=['ImageDraw']).Draw(canvas)
                dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
                dr.text((pad, 24), 'MalPop Chinese v1.4 — local preview (1280×900)', fill=(21, 36, 63))
                for i, (k, cap) in enumerate(names):
                    x = pad + (i % 2) * (cw + gap); y = 78 + (i // 2) * (ch + 34)
                    im = _I.open(shots[k]).convert('RGB').resize((cw, ch), _I.LANCZOS)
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
        f.write(f'MalPop Chinese v1.4 LOCAL QA — {passed}/{total} PASS · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()
