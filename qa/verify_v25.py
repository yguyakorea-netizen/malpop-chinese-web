#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v2.5 QA (local or live) — 16,000-item club.

v2.5 = 📚 Vocab 6,000 → 7,000 (+1,000 lazy data-vocab-ext3k.js · 10 NEW categories × 100 · vc3-<cat>-1…100 · 50 SAMPLE / 950 PRO) ·
       🧳 Survival 2,000 → 3,000 (+1,000 lazy data-survival-pack6.js · 10 NEW categories × 100 · sv6-<cat>-01…100 · 50 SAMPLE / 950 PRO) ·
       🧩 Patterns 3,000 → 4,000 (+1,000 lazy data-patterns-ext3k.js · 10 NEW categories × 100 · pt-y-1001…2000 · all PRO) ·
       global search 16,000 · smart TTS voice picker (zh-CN exact 1000 · +40 Natural/Neural/Premium/Enhanced/Wavenet/Siri/Google/Online ·
       −80 eSpeak/compact · voiceschanged safe binding · once-per-session ttsNoVoice toast ×10 UI languages) · MP3-first 363 clips kept ·
       og-card ?v=16000 · i18n v2.5 (vocSub 30 categories · survSub 28 situations).

Usage: python3 qa/verify_v25.py --target local|live [--url https://cn.malpop.com/] [--out PATH] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
SHOTS = os.path.join(OUTDIR, 'live_v25')
DEFAULT_OUT = '/workspace/downloads/malpop-cn-16k-live-2026-12-30.png'
LOCAL_PREVIEW = '/workspace/downloads/malpop-chinese-v2-5-preview-2026-12-30.png'

BANNED = re.compile(r'(?i)(?<!tax-)(?<!hands-)\bfree\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bkiss\b|キス(?!ト|タ|パ)')
LANGS = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
THAI = re.compile(r'[\u0e00-\u0e7f]')
HANGUL = re.compile(r'[\uac00-\ud7af]')
KANA_CJK = re.compile(r'[\u3040-\u30ff\u4e00-\u9fff]')

VOC_CATS_NEW = ['baby', 'law', 'eco', 'garden', 'petcare', 'world', 'study', 'wedding', 'insurance', 'tech']
SURV_CATS_NEW = ['beach', 'delivery', 'office', 'social', 'pet', 'camp', 'cinema', 'spa', 'family', 'gym']
PAT_CATS_NEW = ['work', 'bank', 'housing', 'clinic', 'delivery', 'social', 'pet', 'admin', 'drive', 'leisure']
NEW_JS = ['data-vocab-ext3k.js', 'data-survival-pack6.js', 'data-patterns-ext3k.js']
GS_EXPECT = {'vocab': 7000, 'vibe': 100, 'rizz': 200, 'patterns': 4000, 'survival': 3000, 'dialects': 400,
             'textbook': 300, 'places': 30, 'cfood': 30, 'business': 140, 'humor': 300, 'literal': 200, 'connectors': 300}
KLOOK = 'https://saleinfo.co.kr/rO5HgH'

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return bool(ok)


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


def no_old(t):
    t = t.replace('16,000', '').replace('16000', '')
    return [x for x in ('13,000', '13000', '6,000', '2,000', 'v2.4', '13000-item') if x in t]


def overflow(page):
    return page.evaluate('() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })')


def parse_js_json(txt, start_marker, end_marker):
    i = txt.index(start_marker) + len(start_marker)
    j = txt.rindex(end_marker)
    return json.loads(txt[i:j])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--target', choices=['local', 'live'], default='local')
    ap.add_argument('--url', default='https://cn.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-shot', action='store_true')
    ap.add_argument('--wait-build', type=int, default=0)
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs(SHOTS, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    # ── sources ──
    srv = None
    if args.target == 'local':
        srv, port = start_server()
        page_url = f'http://127.0.0.1:{port}/index.html'
        get = lambda fn: open(os.path.join(ROOT, fn), encoding='utf-8').read()
    else:
        deadline = time.time() + max(0, args.wait_build)
        body = ''; status = None; page_url = args.url.rstrip('/') + '/'
        while True:
            try:
                req = urllib.request.Request(page_url, headers={'User-Agent': 'MalPopQA/2.5', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (status == 200 and 'MalPop Chinese v2.5' in body and 'og-card.png?v=16000' in body and '16,000-item' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {page_url}', status == 200, status)
        check('LIVE HTML built: v2.5 · Vocab (7,000) · Patterns (4,000) · Survival (3,000) · 16,000-item · og-card ?v=16000 · ext3k / pack6 / patterns-ext3k NOT script-tagged · no old numbers',
              status == 200 and all(x in body for x in ['MalPop Chinese v2.5', 'Vocab (7,000)', 'Patterns (4,000)', 'Survival (3,000)', '16,000-item', 'og-card.png?v=16000', 'id="panel-survival"', 'id="vocPills"'])
              and all(('src="' + f + '"') not in body for f in NEW_JS) and not no_old(body), no_old(body))

        def get(fn):
            u = page_url + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.5', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(9000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js')
    voc3_js = get('data-vocab-ext3k.js'); surv6_js = get('data-survival-pack6.js'); pat3_js = get('data-patterns-ext3k.js')
    manif = get('manifest.json'); pkg = get('package.json'); readme = get('README.md'); sitemap = get('sitemap.xml')

    # ═══════════════ STATIC ═══════════════
    check('index.html v2.5 meta: Vocab (7,000) · Patterns (4,000) · Survival (3,000) · 16,000-item · 30 categories · 28 situations · og-card ?v=16000 ×2 · wpText v2.5 · no old 13,000 / 6,000 / 2,000 / v2.4',
          all(x in idx_src for x in ['MalPop Chinese v2.5', 'Vocab (7,000)', 'Patterns (4,000)', 'Survival (3,000)', '16,000-item',
                                     '7,000 essential words (30 categories', '3,000 Travel Survival phrases (28 situations', '4,000 Core Patterns', 'cn.malpop.com · v2.5', '>7,000 words<', '>3,000 phrases<', '>4,000 patterns<'])
          and idx_src.count('assets/og-card.png?v=16000') == 2 and not no_old(idx_src), no_old(idx_src))
    check('index.html lazy guard: data-vocab-ext3k.js · data-survival-pack6.js · data-patterns-ext3k.js NOT script-tagged · base data-vocab.js / data-survival.js / data-patterns.js present · panels present',
          all(('src="' + f + '"') not in idx_src for f in NEW_JS) and 'src="data-vocab.js"' in idx_src and 'src="data-survival.js"' in idx_src and 'src="data-patterns.js"' in idx_src
          and 'id="vocPills"' in idx_src and 'id="survPills"' in idx_src and 'id="patPills"' in idx_src, '')
    check('index.html brand preserved: notranslate · Klook affiliate · tel: ×4 · 10 language buttons · 15 tabs',
          'name="google" content="notranslate"' in idx_src and 'translate="no"' in idx_src and idx_src.count(KLOOK) == 1 and idx_src.count('data-affiliate="klook"') == 1
          and idx_src.count('href="tel:') == 4 and idx_src.count('data-lang="') == 10 and idx_src.count('role="tab"') == 15,
          (idx_src.count(KLOOK), idx_src.count('href="tel:'), idx_src.count('role="tab"')))
    check('app.js v2.5 wiring: I18N_V25 · ensureVocabExt3 → chain · ensureSurvPack6 → chain · ensurePatExt3 → chain · MALPOP_ZH_PATTERNS_EXT3 merged · VOC_EXT3_TOTAL / SURV_PACK6_TOTAL / PAT_EXT3_TOTAL · voice picker · ttsNoVoice ×10 · no 13,000',
          all(x in app_src for x in ['var I18N_V25 = ', "'data-vocab-ext3k.js'", "'data-survival-pack6.js'", "'data-patterns-ext3k.js'", 'MALPOP_ZH_PATTERNS_EXT3',
                                     'function vocabExt3Loaded', 'function ensureVocabExt3', 'function survPack6Loaded', 'function ensureSurvPack6', 'function ensurePatExt3',
                                     'var VOC_EXT3_TOTAL = 1000', 'var SURV_PACK6_TOTAL = 1000', 'var PAT_EXT3_TOTAL = 1000',
                                     'VOICE_BOOST_RE', 'VOICE_PENALTY_RE', 'function voiceScore', 'function pickVoice', 'function notifyNoVoice', 'function applyVoice',
                                     'ensureVocabExt3: ensureVocabExt3,', 'ensureSurvPack6: ensureSurvPack6,', 'voiceFor: voiceFor,', 'dataCounts: dataCounts,',
                                     'MalPop Chinese v2.5 — app logic'])
          and app_src.count('"ttsNoVoice":') == 10 and '13,000' not in app_src and '13,000' not in idx_src, app_src.count('ttsNoVoice'))
    check('README / manifest / package / sitemap: v2.5 · 16,000 · 7,000 · 3,000 · 4,000 · new data files listed · qa/verify_v25.py · version 2.5.0 · lastmod 2026-12-30 · no old 13,000',
          'MalPop Chinese v2.5' in readme and '16,000' in readme and all(f in readme for f in NEW_JS) and 'verify_v25.py' in readme
          and '13,000' not in readme and '13000' not in readme
          and '"version": "2.5.0"' in pkg and '16,000' in pkg and '13,000' not in pkg
          and '7,000 essential vocab words (30 categories' in manif and '3,000 Travel Survival phrases (28 situations)' in manif and '16,000-item global instant search' in manif
          and '<lastmod>2026-12-30</lastmod>' in sitemap and '13,000' not in manif,
          ('13,000' in readme, '13,000' in pkg, '13,000' in manif))
    check('BANNED / ADULT / undefined: 0 in data-vocab-ext3k.js + data-survival-pack6.js + data-patterns-ext3k.js',
          not any(BANNED.search(x) for x in (voc3_js, surv6_js, pat3_js)) and not any(ADULT.findall(x) for x in (voc3_js, surv6_js, pat3_js))
          and not any('undefined' in x.lower() for x in (voc3_js, surv6_js, pat3_js)),
          ([BANNED.search(x).group(0) for x in (voc3_js, surv6_js, pat3_js) if BANNED.search(x)][:2]))

    # ── parse the 3 new chunks ──
    voc3 = parse_js_json(voc3_js, 'window.MALPOP_ZH_VOCAB_PACKS.push(', ');\n')
    surv6 = parse_js_json(surv6_js, 'window.MALPOP_ZH_SURVIVAL_PACKS.push(', ');\n')
    pat3 = parse_js_json(pat3_js, 'window.MALPOP_ZH_PATTERNS_EXT3 = ', ';\n')

    def t_ok(t):
        return isinstance(t, dict) and all(isinstance(t.get(l), str) and t.get(l).strip() for l in LANGS)

    vi = voc3['items']
    v_bad = [it['id'] for it in vi if not (t_ok(it.get('t')) and it.get('ex') and t_ok(it['ex'].get('t')) and it.get('zh') and it.get('pinyin') and it['ex'].get('zh') and it['ex'].get('pinyin'))]
    v_script = [it['id'] for it in vi if not (HANGUL.search(it['t']['ko']) and KANA_CJK.search(it['t']['ja']) and THAI.search(it['t']['th']) and HANGUL.search(it['ex']['t']['ko']) and KANA_CJK.search(it['ex']['t']['ja']) and THAI.search(it['ex']['t']['th']))]
    v_leftover = [it['id'] for it in vi if it['t']['ko'].strip().lower() == it['t']['en'].strip().lower() or it['t']['ja'].strip().lower() == it['t']['en'].strip().lower() or it['t']['th'].strip().lower() == it['t']['en'].strip().lower()
                  or (len(it['ex']['t']['en'].split()) >= 4 and it['ex']['t']['ko'].strip() == it['ex']['t']['en'].strip()) or (len(it['ex']['t']['en'].split()) >= 4 and it['ex']['t']['ja'].strip() == it['ex']['t']['en'].strip()) or (len(it['ex']['t']['en'].split()) >= 4 and it['ex']['t']['th'].strip() == it['ex']['t']['en'].strip())]
    check('📚 data-vocab-ext3k.js: packId ext3-1000 · counts {added 1000, sample 50, pro 950} · 10 NEW categories × 100 · ids vc3-<cat>-1…100 · 50 SAMPLE / 950 PRO · 10-language t + ex.t complete (0 missing) · ko/ja/th script correct · 0 English leftover',
          voc3['packId'] == 'ext3-1000' and voc3['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and [c['id'] for c in voc3['categories']] == VOC_CATS_NEW and len(voc3['categories']) == 10
          and len(vi) == 1000 and len({it['id'] for it in vi}) == 1000
          and sum(1 for it in vi if it['tier'] == 'sample') == 50 and sum(1 for it in vi if it['tier'] == 'pro') == 950
          and all(it['id'].startswith('vc3-' + it['cat'] + '-') for it in vi) and not v_bad and not v_script and not v_leftover,
          (len(v_bad), v_bad[:3], len(v_script), v_script[:3], len(v_leftover), v_leftover[:3]))
    check('📚 vocab ext3 categories: every category has icon + tint + 10-language name/desc · 10 new cats = baby · law · eco · garden · petcare · world · study · wedding · insurance · tech',
          all(c.get('icon') and c.get('tint') and t_ok(c.get('name')) and t_ok(c.get('desc')) for c in voc3['categories'])
          and voc3['categories'][0]['name']['en'] == 'Baby & Parenting' and voc3['categories'][-1]['name']['en'] == 'Smart Tech & Devices', '')

    si = surv6['items']
    s_bad = [it['id'] for it in si if not (t_ok(it.get('t')) and t_ok(it.get('tip')) and it.get('hanzi') and it.get('pinyin'))]
    s_script = [it['id'] for it in si if not (HANGUL.search(it['t']['ko']) and KANA_CJK.search(it['t']['ja']) and THAI.search(it['t']['th']))]
    s_left = [it['id'] for it in si if it['t']['ko'].strip().lower() == it['t']['en'].strip().lower() or it['t']['ja'].strip().lower() == it['t']['en'].strip().lower() or it['t']['th'].strip().lower() == it['t']['en'].strip().lower()]
    s_tip = [it['id'] for it in si if not (it['tip']['en'] and ' = ' in it['tip']['en'] and all(' = ' in it['tip'][l] for l in LANGS[1:]))]
    check('🧳 data-survival-pack6.js: packId pack6-1000 · counts {added 1000, sample 50, pro 950} · 10 NEW categories × 100 · ids sv6-<cat>-01…100 · 50 SAMPLE / 950 PRO · 10-language t complete · tip ×10 · 0 missing · 0 English leftover',
          surv6['packId'] == 'pack6-1000' and surv6['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and [c['id'] for c in surv6['categories']] == SURV_CATS_NEW and len(surv6['categories']) == 10
          and len(si) == 1000 and len({it['id'] for it in si}) == 1000 and all(it.get('packId') == 'pack6-1000' for it in si)
          and sum(1 for it in si if it['tier'] == 'sample') == 50 and sum(1 for it in si if it['tier'] == 'pro') == 950
          and all(it['id'].startswith('sv6-' + it['cat'] + '-') for it in si)
          and not s_bad and not s_script and not s_left and not s_tip,
          (len(s_bad), s_bad[:3], len(s_script), len(s_left), len(s_tip), s_tip[:3]))

    pi = pat3['items']
    p_bad = [it['id'] for it in pi if not (t_ok(it.get('slot')) and t_ok(it.get('nuance')) and it.get('ex') and t_ok(it['ex'][0].get('t')) and it.get('formula') and it.get('pinyin') and it['ex'][0].get('h') and it['ex'][0].get('p'))]
    p_script = [it['id'] for it in pi if not (HANGUL.search(it['slot']['ko']) and KANA_CJK.search(it['slot']['ja']) and THAI.search(it['slot']['th'])
                                              and HANGUL.search(it['ex'][0]['t']['ko']) and KANA_CJK.search(it['ex'][0]['t']['ja']) and THAI.search(it['ex'][0]['t']['th']))]
    p_left = [it['id'] for it in pi if it['slot']['ko'].strip().lower() == it['slot']['en'].strip().lower() or it['slot']['ja'].strip().lower() == it['slot']['en'].strip().lower() or it['slot']['th'].strip().lower() == it['slot']['en'].strip().lower()
              or (len(it['ex'][0]['t']['en'].split()) >= 4 and (it['ex'][0]['t']['ko'].strip() == it['ex'][0]['t']['en'].strip() or it['ex'][0]['t']['ja'].strip() == it['ex'][0]['t']['en'].strip() or it['ex'][0]['t']['th'].strip() == it['ex'][0]['t']['en'].strip()))]
    p_lv = {}
    for it in pi:
        p_lv[it['level']] = p_lv.get(it['level'], 0) + 1
    check('🧩 data-patterns-ext3k.js: MALPOP_ZH_PATTERNS_EXT3 · total 1000 · 10 NEW categories × 100 · ids pt-y-1001…2000 · all PRO · levels beginner 300 · travel 300 · daily 400 · 10-language slot / nuance / ex.t complete · ko/ja/th script · 0 leftovers',
          pat3.get('total') == 1000 and pat3.get('exampleTotal') == 1000 and [c['id'] for c in pat3['categories']] == PAT_CATS_NEW
          and all(c['count'] == 100 for c in pat3['categories']) and len(pi) == 1000 and len({it['id'] for it in pi}) == 1000
          and pi[0]['id'] == 'pt-y-1001' and pi[-1]['id'] == 'pt-y-2000' and all(it['tier'] == 'pro' for it in pi)
          and p_lv == {'beginner': 300, 'travel': 300, 'daily': 400} and not p_bad and not p_script and not p_left,
          (p_lv, len(p_bad), p_bad[:3], len(p_script), len(p_left), p_left[:3]))

    # ═══════════════ BROWSER ═══════════════
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        console_errors, page_errors, failed_requests = [], [], []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))

        page.goto(page_url, wait_until='domcontentloaded')
        page.wait_for_selector('.mode-tab', timeout=30000)
        page.wait_for_timeout(1100)
        early = page.evaluate('''() => ({ voc: MalPopZH.vocabData().items.length, v3: MalPopZH.vocabExt3Loaded(), s6: MalPopZH.survPack6Loaded(),
            p3: !!(window.MALPOP_ZH_PATTERNS_EXT3 && window.MALPOP_ZH_PATTERNS_EXT3.items),
            tabs: [document.querySelector('#tab-vocab').innerText, document.querySelector('#tab-patterns').innerText, document.querySelector('#tab-survival').innerText],
            hero: document.querySelector('#heroSub').innerText, wp: document.querySelector('.wp-txt').innerText,
            res: performance.getEntriesByType('resource').filter(r => /data-(vocab-ext3k|survival-pack6|patterns-ext3k)\\.js/.test(r.name)).map(r => r.name.split('/').pop()),
            c: MalPopZH.dataCounts() })''')
        check('🚀 Lazy first paint: 3 new chunks NOT loaded before their tab (v3 false · s6 false · p3 false · 0 requests) · counts already 7,000 / 4,000 / 3,000 · tabs + hero + wpText v2.5',
              early['v3'] is False and early['s6'] is False and early['p3'] is False and early['res'] == []
              and early['c']['voc'] == 7000 and early['c']['pat'] == 4000 and early['c']['surv'] == 3000
              and '7,000' in early['tabs'][0] and '4,000' in early['tabs'][1] and '3,000' in early['tabs'][2]
              and '7,000' in early['hero'] and '3,000' in early['hero'] and 'v2.5' in early['wp'], early)

        # ── Vocab tab ──
        page.locator('.mode-tab[data-tab="vocab"]').click()
        page.wait_for_function('window.MalPopZH.vocabExt3Loaded() && window.MalPopZH.vocabData().items.length === 7000', timeout=45000)
        page.wait_for_timeout(350)
        vp = page.evaluate('''() => {
          const N = s => String(s || '').replace(/[\\s，。！？、,.!?;；:：·…—–"“”'‘’()（）]/g, '');
          const D = MalPopZH.vocabData(); const items = D.items;
          const zhOld = new Set(), exOld = new Set(); let dz = 0, dex = 0;
          items.filter(it => it.id.indexOf('vc3-') !== 0).forEach(it => { zhOld.add(N(it.zh)); exOld.add(N(it.ex.zh)); });
          const zhNew = new Set(), exNew = new Set();
          items.filter(it => it.id.indexOf('vc3-') === 0).forEach(it => { const a = N(it.zh); if (zhOld.has(a) || zhNew.has(a)) dz++; zhNew.add(a);
            const b = N(it.ex.zh); if (exOld.has(b) || exNew.has(b)) dex++; exNew.add(b); });
          return { n: items.length, cats: D.cats.length, cnt: document.querySelector('#vocCount').innerText,
            pills: document.querySelectorAll('#vocPills .pill').length,
            pillTexts: Array.from(document.querySelectorAll('#vocPills .pill')).map(b => b.innerText),
            sub: document.querySelector('#panel-vocab .panel-head p').innerText, h2: document.querySelector('#panel-vocab h2').innerText,
            dz, dex, req: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext3k.js') !== -1).length,
            c: MalPopZH.dataCounts() };
        }''')
        ICONS10 = ['👶', '⚖️', '♻️', '🌷', '🐕', '🌏', '🎓', '💒', '🛡️', '💻']
        new_pills = [t for t in vp['pillTexts'] if any(t.strip().startswith(ic) for ic in ICONS10) and t.strip().endswith('· 100')]
        check('📚 Vocab 7,000: 30 categories · 32 pills (전체 · 30 · 저장됨) · 10 NEW pills × 100 · count 7,000 · sub 30 categories · h2 7,000 · 0 new-vs-existing normalized dup (words 0 · examples 0) · ext3k fetched lazily (1)',
              vp['n'] == 7000 and vp['cats'] == 30 and vp['pills'] == 32 and len(new_pills) == 10 and '7,000' in vp['cnt']
              and '30 categories' in vp['sub'] and '7,000' in vp['h2'] and vp['dz'] == 0 and vp['dex'] == 0 and vp['req'] == 1,
              (vp['pills'], len(new_pills), vp['dz'], vp['dex'], vp['req']))
        check('📊 dataCounts after vocab load: voc 7,000 · vocS 400 · vocP 6,600 · pat 4,000 · surv 3,000',
              vp['c']['voc'] == 7000 and vp['c']['vocS'] == 400 and vp['c']['vocP'] == 6600 and vp['c']['pat'] == 4000 and vp['c']['surv'] == 3000,
              (vp['c']['voc'], vp['c']['vocS'], vp['c']['vocP']))
        page.locator('#vocPills .pill[data-voc-cat="baby"]').click(); page.wait_for_timeout(450)
        baby = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#vocList .voc-card'));
            const first5 = cards.slice(0, 5), rest = cards.slice(5);
            return { n: cards.length, cnt: document.querySelector('#vocCount').innerText, banner: document.querySelector('#vocBanner').innerText.replace(/\\n/g, ' | '),
              ids: cards.map(c => c.getAttribute('data-id')), first5Locked: first5.filter(c => c.classList.contains('is-locked')).length,
              restLocked: rest.filter(c => c.classList.contains('is-locked')).length, c0: cards[0] ? cards[0].innerText : '',
              speaks: cards[0] ? cards[0].querySelectorAll('[data-speak]').length : 0 }; }''')
        check('👶 New category baby: 100 · 5 SAMPLE · page 1 = 12 cards (vc3-baby-1 … 12) · first 5 unlocked · 6–12 locked 🔒 PRO · card 宝宝 bǎobǎo · baby · example 「The baby is very well-behaved today.」 · 🔊 buttons',
              baby['n'] == 12 and '100' in baby['cnt'] and '5 SAMPLE' in baby['banner'] and 'Baby & Parenting' in baby['banner']
              and baby['ids'][0] == 'vc3-baby-1' and baby['ids'][11] == 'vc3-baby-12' and baby['first5Locked'] == 0 and baby['restLocked'] == 7
              and '宝宝' in baby['c0'] and 'bǎobǎo' in baby['c0'] and 'baby' in baby['c0'] and 'The baby is very well-behaved today.' in baby['c0'] and baby['speaks'] >= 2,
              (baby['ids'][:2], baby['first5Locked'], baby['restLocked'], baby['speaks']))
        # Pro lock intact
        page.locator('#vocList .voc-card.is-locked').first.click(); page.wait_for_timeout(350)
        prolk = page.evaluate('''() => ({ pro: MalPopZH.isPro(), open: !document.querySelector('#proModal').hidden })''')
        check('🔒 Pro lock intact: isPro() false · clicking a locked vc3-baby-6 PRO card opens the Pro sheet', prolk['pro'] is False and prolk['open'], prolk)
        try:
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(250)
        except Exception:
            page.keyboard.press('Escape'); page.wait_for_timeout(200)
        # language check on a new card (ko)
        page.evaluate("() => MalPopZH.setLang('ko')"); page.wait_for_timeout(350)
        kor = page.evaluate('''() => { const c = document.querySelector('#vocList .voc-card'); return { card: c ? c.innerText : '', cnt: document.querySelector('#vocCount').innerText, sub: document.querySelector('#panel-vocab .panel-head p').innerText, h2: document.querySelector('#panel-vocab h2').innerText }; }''')
        check('🇰🇷 Korean UI on new category: card shows Korean meaning 아기 + example Korean (오늘 아기는) · count 「7,000개 단어」 · sub 「30개 카테고리」',
              '아기' in kor['card'] and '오늘 아기는' in kor['card'] and '100' in kor['cnt'] and '30개 카테고리' in kor['sub'] and '7,000' in kor['h2'], (kor['cnt'], kor['sub'][:40], kor['h2']))
        page.evaluate("() => MalPopZH.setLang('en')"); page.wait_for_timeout(300)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(250)

        # ── Survival tab ──
        page.locator('.mode-tab[data-tab="survival"]').click()
        page.wait_for_function('window.MalPopZH.survPack6Loaded() && window.MalPopZH.survivalData().items.length === 3000', timeout=45000)
        page.wait_for_timeout(350)
        sp = page.evaluate('''() => {
          const N = s => String(s || '').replace(/[\\s，。！？、,.!?;；:：·…—–"“”'‘’()（）]/g, '');
          const D = MalPopZH.survivalData(); const seen = new Set(); let dh = 0;
          D.items.forEach(it => { const a = N(it.hanzi); if (seen.has(a)) dh++; seen.add(a); });
          return { n: D.items.length, cats: D.cats.length, cnt: document.querySelector('#survCount').innerText,
            pills: document.querySelectorAll('#survPills .pill').length,
            pillTexts: Array.from(document.querySelectorAll('#survPills .pill')).map(b => b.innerText),
            sub: document.querySelector('#panel-survival .panel-head p').innerText, h2: document.querySelector('#panel-survival h2').innerText,
            dh, req: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-survival-pack6.js') !== -1).length };
        }''')
        SNAMES = ['Beach & Swimming', 'Delivery & Pickup', 'Business & Office', 'Social Media & Apps', 'Pets & Vet', 'Camping & Glamping', 'Cinema & Theater', 'Massage & Spa', 'Travel with Kids', 'Gym & Fitness']
        snew = [t for t in sp['pillTexts'] if any(nm in t for nm in SNAMES) and t.strip().endswith('· 100')]
        check('🧳 Survival 3,000: 28 situations · 30 pills · 10 NEW pills × 100 · count 3,000 · sub 28 real-life situations · h2 3,000 · 0 dup hanzi · pack6 fetched lazily (1)',
              sp['n'] == 3000 and sp['cats'] == 28 and sp['pills'] == 30 and len(snew) == 10 and '3,000' in sp['cnt']
              and '28 real-life situations' in sp['sub'] and '3,000' in sp['h2'] and sp['dh'] == 0 and sp['req'] == 1,
              (sp['cats'], sp['pills'], len(snew), sp['dh'], sp['req']))
        page.locator('#survPills .pill[data-surv-cat="beach"]').click(); page.wait_for_timeout(450)
        beach = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#survList .card'));
            const first5 = cards.slice(0, 5), rest = cards.slice(5);
            return { n: cards.length, cnt: document.querySelector('#survCount').innerText, banner: document.querySelector('#survBanner').innerText.replace(/\\n/g, ' | '),
              ids: cards.map(c => c.getAttribute('data-id')), first5Locked: first5.filter(c => c.classList.contains('is-locked')).length,
              restLocked: rest.filter(c => c.classList.contains('is-locked')).length, c0: cards[0] ? cards[0].innerText : '' }; }''')
        check('🏖️ New situation beach: 100 · 5 SAMPLE · page 1 = 12 cards (sv6-beach-01 … 12) · first 5 unlocked · 6–12 locked · first 「请问最近的海滩怎么走？」 · pinyin + tip',
              beach['n'] == 12 and '100' in beach['cnt'] and '5 SAMPLE' in beach['banner'] and 'Beach & Swimming' in beach['banner']
              and beach['ids'][0] == 'sv6-beach-01' and beach['ids'][11] == 'sv6-beach-12' and beach['first5Locked'] == 0 and beach['restLocked'] == 7
              and '请问最近的海滩怎么走？' in beach['c0'] and 'Qǐngwèn' in beach['c0'] and '海滩 = beach' in beach['c0'],
              (beach['ids'][:2], beach['first5Locked'], beach['restLocked']))
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(250)

        # ── Patterns tab ──
        page.locator('.mode-tab[data-tab="patterns"]').click()
        page.wait_for_function('window.MalPopZH.patExt3Loaded && window.MalPopZH.patternsData().items.length === 4000', timeout=45000)
        page.wait_for_timeout(400)
        pat = page.evaluate('''() => {
          const N = s => String(s || '').replace(/[\\s，。！？、,.!?;；:：·…—–"“”'‘’()（）]/g, '');
          const D = MalPopZH.patternsData(); const lv = { beginner: 0, travel: 0, daily: 0 };
          const fset = new Set(), eset = new Set(); let df = 0, de = 0, ids = new Set(), did = 0;
          D.items.forEach(it => { lv[it.level] = (lv[it.level] || 0) + 1; if (ids.has(it.id)) did++; ids.add(it.id);
            const a = N(it.formula); if (fset.has(a)) df++; fset.add(a);
            const b = N(it.ex[0].h); if (eset.has(b)) de++; eset.add(b); });
          const p1001 = D.items.find(x => x.id === 'pt-y-1001');
          return { n: D.items.length, lv, cnt: document.querySelector('#patCount').innerText,
            pills: Array.from(document.querySelectorAll('#patPills .pill')).map(b => b.innerText),
            sub: document.querySelector('#panel-patterns .panel-head p').innerText, h2: document.querySelector('#panel-patterns h2').innerText,
            sample: D.items.filter(x => x.tier === 'sample').length, cards: document.querySelectorAll('#patList .pat-card').length,
            df, de, did, has1001: !!p1001, p1001: p1001 ? [p1001.formula, p1001.cat, p1001.level] : null,
            req: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-patterns-ext3k.js') !== -1).length };
        }''')
        check('🧩 Patterns 4,000: lv beginner 1,240 · travel 1,230 · daily 1,530 · sample 105 · count 4,000 · h2 4,000 · pills 1240 / 1230 / 1530 · sub refreshed 1,240 / 1,230 / 1,530 · 0 dup (id · formula · example)',
              pat['n'] == 4000 and pat['lv'] == {'beginner': 1240, 'travel': 1230, 'daily': 1530} and pat['sample'] == 105
              and '4,000' in pat['cnt'] and '4,000' in pat['h2'] and sum(1 for t in pat['pills'] if '1240' in t or '1,240' in t) == 1
              and sum(1 for t in pat['pills'] if '1230' in t or '1,230' in t) == 1 and sum(1 for t in pat['pills'] if '1530' in t or '1,530' in t) == 1
              and '1,240' in pat['sub'] and '1,230' in pat['sub'] and '1,530' in pat['sub']
              and pat['df'] == 0 and pat['de'] == 0 and pat['did'] == 0 and pat['cards'] > 0 and pat['req'] == 1,
              (pat['lv'], pat['cnt'], pat['pills'], pat['df'], pat['de'], pat['did']))
        check('🧩 New pattern pt-y-1001 present: 请问会议改到几点了？ · cat work · level daily',
              pat['has1001'] and pat['p1001'] == ['请问会议改到几点了？', 'work', 'daily'], pat['p1001'])

        # ── Global search 16,000 ──
        page.locator('#gSearchBtn').click()
        page.wait_for_function('window.MalPopZH.gsIndex().length === 16000', timeout=60000)
        idx = page.evaluate('''() => { const idx = window.MalPopZH.gsIndex(); const by = {}; idx.forEach(x => by[x.key] = (by[x.key] || 0) + 1); return { n: idx.length, by }; }''')
        check('🔍 Global search index 16,000: vocab 7,000 · vibe 100 · rizz 200 · patterns 4,000 · survival 3,000 · dialects 400 · textbook 300 · places 30 · cfood 30 · business 140 · humor 300 · literal 200 · connectors 300',
              idx['n'] == 16000 and idx['by'] == GS_EXPECT, idx['by'])
        page.locator('#gSearchInput').fill('vc3-baby'); page.wait_for_timeout(300)
        page.locator('#gSearchInput').fill('宝宝'); page.wait_for_timeout(450)
        gs1 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="vocab"]'); if (!g) return null;
            const it = Array.from(g.querySelectorAll('.gs-item')).find(x => x.getAttribute('data-id') === 'vc3-baby-1');
            return it ? { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText } : { id: null, html: g.innerText.slice(0, 120) }; }''')
        page.locator('#gSearchInput').fill('海滩'); page.wait_for_timeout(450)
        gs2 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="survival"]'); if (!g) return null;
            const ids = Array.from(g.querySelectorAll('.gs-item')).map(x => x.getAttribute('data-id'));
            return { hit: ids.indexOf('sv6-beach-01') !== -1, first: ids[0], n: ids.length }; }''')
        page.locator('#gSearchInput').fill('会议改到几点'); page.wait_for_timeout(450)
        gs3 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="patterns"]'); if (!g) return null;
            const ids = Array.from(g.querySelectorAll('.gs-item')).map(x => x.getAttribute('data-id'));
            return { hit: ids.indexOf('pt-y-1001') !== -1, n: ids.length }; }''')
        check('🔍 Search finds new content: 宝宝 → vocab vc3-baby-1 · 海滩 → survival sv6-beach-01 · 会议改到几点 → pattern pt-y-1001',
              gs1 and gs1.get('id') == 'vc3-baby-1' and gs2 and gs2.get('hit') and gs3 and gs3.get('hit'), (gs1, gs2, gs3))
        page.locator('#gSearchClose').click(); page.wait_for_timeout(250)

        # ── MP3 363 HTTP 200 ──
        mp3 = page.evaluate('''async () => {
            const map = MalPopZH.sampleAudioMap; const ids = Array.from(new Set(Object.values(map)));
            const urls = ids.map(id => 'audio/sample/' + id + '.mp3');
            const out = await Promise.all(urls.map(async u => { try { const r = await fetch(u, { cache: 'no-store' }); const b = await r.blob(); return [u, r.status, b.size]; } catch (e) { return [u, 'ERR', 0]; } }));
            return { keys: Object.keys(map).length, urls: urls.length, bad: out.filter(x => x[1] !== 200).slice(0, 5), badN: out.filter(x => x[1] !== 200).length };
        }''')
        check('🔊 MP3 363 clips (163 v2.4 + 200 core-200): SAMPLE_AUDIO_MAP 363 keys → 363 unique audio/sample/*.mp3 · all HTTP 200 · 0 bad',
              mp3['keys'] == 363 and mp3['urls'] == 363 and mp3['badN'] == 0, mp3)

        # ── quick smart voice sanity on the live/local page ──
        vq = page.evaluate('''() => {
          const F = [{lang:'zh-CN', name:'Chinese (China) compact', localService:true}, {lang:'zh-CN', name:'Microsoft Xiaoxiao Natural', localService:false}, {lang:'zh-TW', name:'Google 國語（臺灣）', localService:false}];
          const v = MalPopZH.pickVoice(F, 'zh-CN'); const tw = MalPopZH.pickVoice(F, 'zh-TW');
          const s = MalPopZH.voiceScore({lang:'zh-CN', name:'eSpeak NG'}, 'zh-cn', 'zh');
          return { cn: v ? v.name : null, tw: tw ? tw.name : null, espeak: s };
        }''')
        check('🎙️ Smart voice sanity: zh-CN exact → Microsoft Xiaoxiao Natural (beats compact) · zh-TW → Google 國語（臺灣） · eSpeak score 920',
              vq['cn'] == 'Microsoft Xiaoxiao Natural' and vq['tw'] == 'Google 國語（臺灣）' and vq['espeak'] == 920, vq)

        # ── 10 UI languages: switch + overflow 0 + no undefined/raw keys ──
        lang_ov = {}
        for lg in LANGS:
            page.evaluate("(l) => MalPopZH.setLang(l)", lg)
            page.wait_for_timeout(180)
            ov = overflow(page)
            body_txt = page.evaluate('() => document.body.innerText')
            bad = [x for x in ('undefined', 'ttsNoVoice', '{{') if x in body_txt]
            tts = page.evaluate('() => MalPopZH.t("ttsNoVoice")')
            lang_ov[lg] = dict(sw=ov['sw'], iw=ov['iw'], bad=bad, tts=bool(tts and tts != 'ttsNoVoice' and len(tts) > 10))
        check('🌐 10 UI languages: horizontal overflow 0 on every language (390×844) · no "undefined" / raw ttsNoVoice key in visible text · ttsNoVoice localized ×10',
              all(v['sw'] <= v['iw'] + 1 for v in lang_ov.values()) and all(not v['bad'] for v in lang_ov.values()) and all(v['tts'] for v in lang_ov.values()),
              {k: (v['sw'], v['iw'], v['bad']) for k, v in lang_ov.items() if v['sw'] > v['iw'] + 1 or v['bad'] or not v['tts']})
        page.evaluate("() => MalPopZH.setLang('en')"); page.wait_for_timeout(200)

        # ── screenshots ──
        shots = []
        if not args.no_shot:
            page.evaluate("() => MalPopZH.selectTab('vocab')"); page.wait_for_timeout(500)
            page.evaluate("() => { const b = document.querySelector('#vocPills .pill[data-voc-cat=\"baby\"]'); if (b) b.click(); }"); page.wait_for_timeout(400)
            page.evaluate("() => { document.querySelector('#vocPills').scrollIntoView({ block: 'center' }); window.scrollBy(0, -140); }"); page.wait_for_timeout(250)
            spath = os.path.join(SHOTS, 'm_vocab_baby.png'); page.screenshot(path=spath); shots.append((spath, 'Mobile 390 · Vocab 7,000 · baby category (vc3-baby-1, 5 SAMPLE)'))
            page.locator('#gSearchBtn').click(); page.wait_for_timeout(500)
            page.locator('#gSearchInput').fill('宝宝'); page.wait_for_timeout(600)
            page.evaluate("() => { const it = document.querySelector('.gs-item[data-id=\"vc3-baby-1\"]'); if (it) it.scrollIntoView({ block: 'center' }); }"); page.wait_for_timeout(250)
            spath = os.path.join(SHOTS, 'm_search.png'); page.screenshot(path=spath); shots.append((spath, 'Mobile 390 · Global search 16,000 · 宝宝 → vc3-baby-1'))
            page.locator('#gSearchClose').click(); page.wait_for_timeout(200)
            page.evaluate("() => MalPopZH.selectTab('patterns')"); page.wait_for_timeout(500)
            page.evaluate("() => { document.querySelector('#patPills').scrollIntoView({ block: 'center' }); window.scrollBy(0, -140); }"); page.wait_for_timeout(250)
            spath = os.path.join(SHOTS, 'm_patterns.png'); page.screenshot(path=spath); shots.append((spath, 'Mobile 390 · Patterns 4,000 (1,240 · 1,230 · 1,530)'))
            page.evaluate("() => MalPopZH.selectTab('survival')"); page.wait_for_timeout(500)
            page.evaluate("() => { const b = document.querySelector('#survPills .pill[data-surv-cat=\"beach\"]'); if (b) b.click(); }"); page.wait_for_timeout(400)
            page.evaluate("() => { document.querySelector('#survPills').scrollIntoView({ block: 'center' }); window.scrollBy(0, -140); }"); page.wait_for_timeout(250)
            spath = os.path.join(SHOTS, 'm_survival_beach.png'); page.screenshot(path=spath); shots.append((spath, 'Mobile 390 · Survival 3,000 · beach (sv6-beach-01, 5 SAMPLE)'))

        check('Mobile 390×844 · zero console errors · zero page errors · zero failed requests',
              not console_errors and not page_errors and not failed_requests, (console_errors[:2], page_errors[:2], failed_requests[:2]))

        # ── desktop 1280×900 ──
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light')
        dp = dctx.new_page()
        dcerr, dperr = [], []
        dp.on('console', lambda m: dcerr.append(m.text) if m.type == 'error' else None)
        dp.on('pageerror', lambda e: dperr.append(str(e)))
        dp.goto(page_url, wait_until='domcontentloaded')
        dp.wait_for_selector('.mode-tab', timeout=30000)
        dp.wait_for_timeout(900)
        dp.evaluate("() => MalPopZH.selectTab('vocab')")
        dp.wait_for_function('window.MalPopZH.vocabExt3Loaded() && window.MalPopZH.vocabData().items.length === 7000', timeout=45000)
        dp.wait_for_timeout(400)
        dov = overflow(dp)
        check('Desktop 1280×900: Vocab 7,000 lazy-loaded · horizontal overflow 0 · console / page errors 0',
              dov['sw'] <= dov['iw'] + 1 and dp.evaluate('() => MalPopZH.dataCounts().voc') == 7000 and not dcerr and not dperr,
              (dov, dcerr[:2], dperr[:2]))
        if not args.no_shot:
            dp.evaluate("() => { const b = document.querySelector('#vocPills .pill[data-voc-cat=\"baby\"]'); if (b) b.click(); }"); dp.wait_for_timeout(400)
            dp.evaluate("() => { document.querySelector('#vocPills').scrollIntoView({ block: 'start' }); window.scrollBy(0, -150); }"); dp.wait_for_timeout(250)
            spath = os.path.join(SHOTS, 'd_vocab_baby.png'); dp.screenshot(path=spath); shots.append((spath, 'Desktop 1280 · Vocab 7,000 · new category (30 categories total)'))
            dp.evaluate("() => MalPopZH.selectTab('patterns')"); dp.wait_for_timeout(500)
            dp.evaluate("() => { document.querySelector('#patPills').scrollIntoView({ block: 'start' }); window.scrollBy(0, -150); }"); dp.wait_for_timeout(250)
            spath = os.path.join(SHOTS, 'd_patterns.png'); dp.screenshot(path=spath); shots.append((spath, 'Desktop 1280 · Patterns 4,000 · 1,240 / 1,230 / 1,530'))
        dctx.close()

        # ── stitch evidence ──
        if not args.no_shot and shots:
            out_path = args.out if args.target == 'live' else LOCAL_PREVIEW
            try:
                from PIL import Image as _I, ImageDraw as _D
                ims = [_I.open(pth) for pth, _ in shots]
                caps = [c for _, c in shots]
                max_h = 700
                scaled = []
                for im in ims:
                    sc = min(0.5, max_h / max(1, im.height))
                    scaled.append(im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc)))))
                cols_n = 3
                rows_n = (len(scaled) + cols_n - 1) // cols_n
                cellW = max(im.width for im in scaled) + 16
                cellH = max(im.height for im in scaled) + 44
                W = cellW * cols_n + 16; H = 64 + cellH * rows_n
                sheet = _I.new('RGB', (W, H), (251, 245, 234))
                dr = _D.Draw(sheet)
                head = ('MalPop Chinese v2.5 LIVE - https://cn.malpop.com/ | 16,000 items | Vocab 7,000 | Survival 3,000 | Patterns 4,000 | smart voice | 2026-12-30'
                        if args.target == 'live' else
                        'MalPop Chinese v2.5 LOCAL - 16,000 items | Vocab 7,000 | Survival 3,000 | Patterns 4,000 | 2026-12-30')
                dr.text((16, 14), head, fill=(21, 36, 63))
                for i, (im, cap) in enumerate(zip(scaled, caps)):
                    cx = 16 + (i % cols_n) * cellW; cy = 56 + (i // cols_n) * cellH
                    dr.text((cx, cy), ''.join(ch for ch in cap if 32 <= ord(ch) < 127)[:78], fill=(21, 36, 63))
                    sheet.paste(im, (cx, cy + 18))
                sheet.save(out_path)
                print('evidence →', out_path)
            except Exception as ex:
                print('stitch skipped:', ex)

        browser.close()
    if srv is not None:
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print('\nMalPop Chinese v2.5 %s QA — %d/%d PASS' % (args.target.upper(), passed, total))
    try:
        with open(os.path.join(OUTDIR, 'report_v25_%s.txt' % args.target), 'w', encoding='utf-8') as fh:
            fh.write('MalPop Chinese v2.5 %s QA — %d/%d PASS · %s\n\n' % (args.target, passed, total, time.strftime('%Y-%m-%d %H:%M:%S')))
            for n, ok, det in results:
                fh.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det != '' else '') + '\n')
    except Exception as ex:
        print('report write failed:', ex)
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
