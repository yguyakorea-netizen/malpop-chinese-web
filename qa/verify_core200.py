#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎙️ MalPop Chinese — +200 core MP3 QA (Survival +100 · Patterns +100 → 363 sample clips).

Checks (local server by default · --live runs the same checks against https://cn.malpop.com/):
  A. Repo: audio/sample 363 files (sv-* 118 · pt-*-ex* 112 · other 133) · SAMPLE_AUDIO_MAP 363 keys → 363 unique files
           · legacy 163 entries intact (spot-checked) · 200 new clips mapped · index.html app.js?v=20261230core200
           · id="vipPass" · privacy.html · 200 new MP3 md5 all distinct · legacy audio untouched vs HEAD~1 (git)
  B. HTTP: all 363 sample MP3 return 200
  C. UI: Survival sv-food-02 Listen 1.0x / Slow 0.8x / 🔁 3× loop 1.0→0.8→1.0 · new pack6 situation cinema sv6-cinema-01
         Patterns pt-b-03 ex1/ex2 · travel pt-t-03 ex1 · daily pt-d-41 ex1 · shared-text pt-b-04 ex2 → sv-food-03.mp3
         legacy pt-b-01 ex1 → pt-b-01-ex1.mp3 · Guest Pro lock → Pro record unlocks
  D. Preserved: search index 16,000 · Vocab 7,000 · Patterns 4,000 · Survival 3,000 · 148/105 SAMPLE
  E. Desktop 1280 + mobile 390/360/320: no horizontal overflow · .actions buttons never clip · console/page errors 0

Usage: python3 qa/verify_core200.py [--live] [--report PATH]
"""
import argparse, functools, hashlib, http.server, json, os, re, socketserver, subprocess, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
os.makedirs(OUTDIR, exist_ok=True)
LIVE = 'https://cn.malpop.com/'
VER = 'app.js?v=20261231b2pro10570'
PRO_KEY = 'malpop_zh_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


def parse_map(app):
    m = re.search(r'  var SAMPLE_AUDIO_MAP = \{\n(.*?)\n  \};', app, re.S)
    assert m, 'SAMPLE_AUDIO_MAP not found'
    out = {}
    for mm in re.finditer(r'^    ("(?:[^"\\]|\\.)*"): "([^"]+)"(,?)$', m.group(1), re.M):
        out[json.loads(mm.group(1))] = mm.group(2)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default='')
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'
    report = a.report or os.path.join(OUTDIR, 'report_core200_%s.txt' % tag.lower())

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = parse_map(app)
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    check('repo: audio/sample = 363 MP3 files (163 v2.4 + 200 core-200)', len(sample_files) == 363, len(sample_files))
    check('repo: SAMPLE_AUDIO_MAP 363 keys → 363 unique clips · all present on disk',
          len(mp) == 363 and len(set(mp.values())) == 363 and set(mp.values()) == set(sample_files),
          {'keys': len(mp), 'files': len(sample_files), 'missing': sorted(set(sample_files) - set(mp.values()))[:5]})
    vals = list(mp.values())
    sv_n = sum(1 for v in vals if v.startswith('sv'))
    pt_n = sum(1 for v in vals if re.search(r'^pt-[btd]-\d+-ex\d+$', v))
    check('repo: Survival 118 clips (18 legacy + 100 new) · Patterns 112 clips (12 legacy + 100 new) · other 133 legacy → 363',
          sv_n == 118 and pt_n == 112 and len(vals) - sv_n - pt_n == 133, {'sv': sv_n, 'pt': pt_n, 'other': len(vals) - sv_n - pt_n})
    legacy_probe = ['妈', '八', '饭', '请给我菜单。', '这个多少钱？', '我是学生。', '好久不见！最近怎么样？',
                    '谢谢', '出租车', '我想去，但是今天太忙了。']
    legacy_ok = all(k in mp for k in legacy_probe) and mp.get('妈') == 'py-tone-1' and mp.get('请给我菜单。') == 'sv-food-01' \
        and mp.get('我是学生。') == 'pt-b-01-ex1' and mp.get('谢谢') == 'dl-cantonese-01-a' \
        and mp.get('好久不见！最近怎么样？') == 'vb-001-lv0' and mp.get('我想去，但是今天太忙了。') == 'cg-001-ex'
    check('repo: legacy 163 entries intact (spot-check 10 legacy keys · 6 exact clip ids)', legacy_ok,
          [k for k in legacy_probe if k not in mp])
    sel_path = os.path.join(os.path.dirname(ROOT), '..', 'work-cn-core200', 'selection.json')
    sel_path = '/workspace/work-cn-core200/selection.json'
    sel = json.load(open(sel_path, encoding='utf-8')) if os.path.exists(sel_path) else None
    new_probe = {'你们这儿有什么好吃的？': 'sv-food-02', '我要这个。': 'sv-food-03', '请问电影院在哪儿？': 'sv6-cinema-01',
                 '我想办一张电话卡。': 'sv5-mobile-01', '我要珍珠奶茶。': 'sv-cafe-02',
                 '我没有时间。': 'pt-b-03-ex1', '到机场多少钱？': 'pt-t-03-ex1', '有机会的话来我们家玩。': 'pt-d-104-ex2'}
    check('repo: new keys mapped (sv-food-02 · sv-food-03 · sv6-cinema-01 · sv-cafe-02 · pt-b-03-ex1 · pt-t-03-ex1 · pt-d-104-ex2)',
          all(mp.get(k) == v for k, v in new_probe.items()), {k: mp.get(k) for k in new_probe})
    if sel:
        ok_sel = (len(sel) == 200 and sum(1 for c in sel if c['section'] == 'survival') == 100
                  and sum(1 for c in sel if c['section'] == 'patterns') == 100
                  and all(mp.get(c['key']) == c['id'] for c in sel))
        check('repo: selection.json 200 clips (Survival 100 · Patterns 100) → each key maps to its own clip', ok_sel)
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    new_ids = [v for v in vals if v.startswith('sv6-') or (re.match(r'^pt-[btd]-\d+-ex\d+$', v))]
    sizes_ok = all(os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) >= 800 for s in new_ids)
    check('repo: new MP3 sizes ≥ 800 B (24 kHz mono 48 kbps)', sizes_ok and len(new_ids) >= 100, len(new_ids))
    # map file order = 163 legacy entries (v2.4) then the 200 appended core-200 entries
    ordered_vals = list(mp.values())
    new_200 = ordered_vals[163:]
    check('repo: new core-200 ids = 200 appended after the 163 legacy entries (Survival 100 + Patterns 100)',
          len(new_200) == 200 and sum(1 for v in new_200 if v.startswith('sv')) == 100
          and sum(1 for v in new_200 if re.match(r'^pt-[btd]-\d+-ex\d+$', v)) == 100,
          {'n': len(new_200), 'sv': sum(1 for v in new_200 if v.startswith('sv')), 'pt': sum(1 for v in new_200 if v.startswith('pt'))})
    md5s = []
    for s in new_200:
        md5s.append(hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest())
    check('repo: 200 new sample MP3 all distinct (md5 unique → 0 duplicate audio)', len(set(md5s)) == len(md5s) == 200,
          {'files': len(md5s), 'unique': len(set(md5s))})
    # git: legacy 163 audio files untouched vs previous commit
    try:
        r = subprocess.run(['git', '-C', ROOT, 'diff', '--name-status', 'HEAD~1', '--', 'audio/sample'],
                           capture_output=True, text=True, timeout=30)
        rows = [ln.split('\t') for ln in r.stdout.strip().split('\n') if ln.strip()]
        added = sum(1 for x in rows if x[0] == 'A')
        touched = [x for x in rows if x[0] != 'A']
        if r.returncode == 0 and rows:
            check('repo: git diff HEAD~1 -- audio/sample → 200 added · 0 modified/deleted (legacy 163 untouched)',
                  added == 200 and not touched, {'added': added, 'touched': touched[:4]})
    except Exception as ex:
        print('  (git check skipped: %s)' % ex)

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def state(pg):
        return pg.evaluate("""() => { const s = window.MalPopZH.mp3State(); return { src: s.src, rate: s.rate, paused: s.paused,
            last: (window.__audioLog || []).slice(-1)[0] || null, logN: (window.__audioLog || []).length }; }""")

    def wait_audio(pg, suffix, ms=5000):
        w = 0
        st = state(pg)
        while w < ms and not (st['src'] and st['src'].endswith(suffix) and not st['paused']):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def overflow_metrics(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        # ── B + C + D: desktop 1280 ─────────────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(HOOK)
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=' + tag.lower() if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        assets = pg.evaluate("""async () => {
          const M = MalPopZH.sampleAudioMap || {};
          const vals = Array.from(new Set(Object.values(M)));
          const bad = []; let ok = 0;
          for (let i = 0; i < vals.length; i += 40) {
            const res = await Promise.all(vals.slice(i, i + 40).map(f => fetch('audio/sample/' + f + '.mp3', {cache: 'no-store'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) ok++; else bad.push(f + ':' + s); });
          }
          return {n: vals.length, ok, bad: bad.slice(0, 5), keys: Object.keys(M).length};
        }""")
        check(tag + ': all 363 sample MP3 HTTP 200 (incl. +200 new)', assets['n'] == 363 and assets['ok'] == 363 and not assets['bad'] and assets['keys'] == 363,
              {'ok': assets['ok'], 'n': assets['n'], 'keys': assets['keys'], 'bad': assets['bad']})

        # Legacy sample still plays: sv-food-01
        pg.evaluate("() => MalPopZH.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-food-02"]', timeout=25000)
        pg.click('#survList .surv-card[data-id="sv-food-01"] .actions .act-primary')
        st0 = wait_audio(pg, '/sv-food-01.mp3')
        check(tag + ': legacy Survival sv-food-01 Listen → audio/sample/sv-food-01.mp3 (legacy 163 intact)',
              st0['src'].endswith('/sv-food-01.mp3') and abs(st0['rate'] - 1.0) < 0.01, st0['src'][-40:])
        # New sample card sv-food-02: Listen 1.0x · Slow 0.8x · loop 3x
        pg.wait_for_timeout(150)
        pg.click('#survList .surv-card[data-id="sv-food-02"] .actions .act-primary')
        st = wait_audio(pg, '/sv-food-02.mp3')
        check(tag + ': Survival sv-food-02 Listen → <audio> audio/sample/sv-food-02.mp3 1.0x playing',
              st['src'].endswith('/audio/sample/sv-food-02.mp3') and st['paused'] is False and abs(st['rate'] - 1.0) < 0.01, st)
        pg.click('#survList .surv-card[data-id="sv-food-02"] .actions .act-soft')
        st1 = wait_audio(pg, '/sv-food-02.mp3')
        check(tag + ': Survival sv-food-02 Slow → same MP3 at 0.8x playbackRate',
              st1['src'].endswith('/sv-food-02.mp3') and st1['paused'] is False and abs(st1['rate'] - 0.8) < 0.01, st1)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.wait_for_timeout(200)
        pg.click('#survList .surv-card[data-id="sv-food-02"] .actions .act-loop')
        try:
            pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=15000)
        except Exception:
            pass
        log = pg.evaluate("() => window.__audioLog.slice(0, 3)")
        rates = [round(x['rate'], 2) for x in log]
        srcs = [x['src'].split('/')[-1] for x in log]
        check(tag + ': Survival sv-food-02 🔁 3x loop → same MP3 1.0 → 0.8 → 1.0',
              rates == [1.0, 0.8, 1.0] and srcs == ['sv-food-02.mp3'] * 3, {'rates': rates, 'srcs': srcs})
        pg.click('#survList .surv-card[data-id="sv-food-02"] .actions .act-loop'); pg.wait_for_timeout(250)
        # new pack6 situation: cinema sv6-cinema-01
        pg.wait_for_function("() => MalPopZH.survPack6Loaded()", timeout=25000)
        pg.click('#survPills [data-surv-cat="cinema"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-cinema-01"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv6-cinema-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv6-cinema-01.mp3')
        check(tag + ': Survival pack6 cinema sv6-cinema-01 Listen → audio/sample/sv6-cinema-01.mp3 playing',
              st3['src'].endswith('/sv6-cinema-01.mp3') and st3['paused'] is False and abs(st3['rate'] - 1.0) < 0.01, st3['src'][-40:])
        # Guest Pro lock intact (sv5-bank-06 is PRO) · clicking opens the Pro sheet, no audio switch
        pg.click('#survPills [data-surv-cat="bank"]'); pg.wait_for_timeout(400)
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-bank-06"]', timeout=20000)
        locked06 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv5-bank-06\"].is-locked')")
        check(tag + ': guest Pro lock intact — new PRO card sv5-bank-06 is locked (isPro false)',
              locked06 and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': locked06})
        pg.click('#survPills [data-surv-cat="all"]'); pg.wait_for_timeout(300)

        # Patterns: new SAMPLE pt-b-03 ex1/ex2
        pg.evaluate("() => MalPopZH.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-03"]', timeout=25000)
        pg.click('#patList .pat-card[data-id="pt-b-03"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/pt-b-03-ex1.mp3')
        check(tag + ': Patterns pt-b-03 ex1 Listen → <audio> audio/sample/pt-b-03-ex1.mp3 playing',
              st4['src'].endswith('/pt-b-03-ex1.mp3') and st4['paused'] is False and abs(st4['rate'] - 1.0) < 0.01, st4['src'][-40:])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-03"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/pt-b-03-ex2.mp3')
        check(tag + ': Patterns pt-b-03 ex2 Listen → audio/sample/pt-b-03-ex2.mp3',
              st5['src'].endswith('/pt-b-03-ex2.mp3') and st5['paused'] is False, st5['src'][-40:])
        # legacy pattern clip kept: pt-b-01 ex1
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-01"] .pat-ex:nth-child(1) .act-primary')
        stl = wait_audio(pg, '/pt-b-01-ex1.mp3')
        check(tag + ': legacy Patterns pt-b-01 ex1 → pt-b-01-ex1.mp3 (legacy 163 intact)',
              stl['src'].endswith('/pt-b-01-ex1.mp3') and stl['paused'] is False, stl['src'][-40:])
        # shared text: pt-b-04 ex2 我要这个。 → new survival clip sv-food-03.mp3
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-04"] .pat-ex:nth-child(2) .act-primary')
        st6 = wait_audio(pg, '/sv-food-03.mp3')
        check(tag + ': Patterns pt-b-04 ex2 (我要这个。) shares the new survival clip → audio/sample/sv-food-03.mp3',
              st6['src'].endswith('/sv-food-03.mp3') and st6['paused'] is False, st6['src'][-40:])
        # travel level: pt-t-03 ex1
        pg.click('#patPills [data-pat-level="travel"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-03"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-t-03"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/pt-t-03-ex1.mp3')
        check(tag + ': Patterns travel pt-t-03 ex1 Listen → audio/sample/pt-t-03-ex1.mp3',
              st7['src'].endswith('/pt-t-03-ex1.mp3') and st7['paused'] is False, st7['src'][-40:])
        # daily level: pt-d-03 ex2
        pg.click('#patPills [data-pat-level="daily"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-d-03"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-d-03"] .pat-ex:nth-child(2) .act-primary')
        st8 = wait_audio(pg, '/pt-d-03-ex2.mp3')
        check(tag + ': Patterns daily pt-d-03 ex2 Listen → audio/sample/pt-d-03-ex2.mp3',
              st8['src'].endswith('/pt-d-03-ex2.mp3') and st8['paused'] is False, st8['src'][-40:])

        # Pro record → PRO cards unlock, counts still 16,000
        pg.click('#patPills [data-pat-level="beginner"]'); pg.wait_for_timeout(300)
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_zh_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        pg.evaluate("() => MalPopZH.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-07"]', timeout=25000)
        unlocked = pg.evaluate("() => MalPopZH.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-b-07\"]').classList.contains('is-locked')")
        check(tag + ': Pro record → isPro true · PRO pattern pt-b-07 unlocked (locked for guest before)', unlocked)
        pg.evaluate("() => MalPopZH.selectTab('survival')")
        pg.wait_for_function("() => MalPopZH.survPack6Loaded()", timeout=25000)
        pg.wait_for_timeout(500)
        gi = pg.evaluate("() => { try { return MalPopZH.gsIndex().length; } catch(e) { return -1; } }")
        if gi != 16000:
            pg.locator('#gSearchBtn').click()
            try:
                pg.wait_for_function('() => window.MalPopZH.gsIndex().length === 16000', timeout=15000)
            except Exception:
                pass
            gi = pg.evaluate('() => window.MalPopZH.gsIndex().length')
            pg.locator('#gSearchClose').click(); pg.wait_for_timeout(200)
        cnt = pg.evaluate("""() => ({ voc: MalPopZH.vocabData().items.length, pat: MalPopZH.patternsData().items.length,
            sv: MalPopZH.survivalData().items.length, svS: MalPopZH.survivalData().items.filter(x => x.tier === 'sample').length,
            patS: MalPopZH.patternsData().items.filter(x => x.tier === 'sample').length })""")
        check(tag + ' preserved: 16,000 items — Vocab 7,000 · Patterns 4,000 (105 SAMPLE) · Survival 3,000 (148 SAMPLE) · search 16,000',
              gi == 16000 and cnt == {'voc': 7000, 'pat': 4000, 'sv': 3000, 'svS': 148, 'patS': 105}, [gi, cnt])

        # Desktop layout
        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside card · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        pg.click('#survPills [data-surv-cat="cinema"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-cinema-01"]', timeout=20000)
        dm2 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside card',
              dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)
        c0.close()

        # ── E. mobile widths (fresh guest context: Pro locked) ──
        for W, H in ((390, 844), (360, 780), (320, 640)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            ctx.add_init_script(HOOK)
            e = []
            m = ctx.new_page(); hook(m, e)
            m.goto(base + ('?qa=' + tag.lower() + str(W) if live else ''), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopZH.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-food-02"]', timeout=25000)
            s1 = overflow_metrics(m, '#survList')
            m.wait_for_function("() => MalPopZH.survPack6Loaded()", timeout=25000)
            m.click('#survPills [data-surv-cat="cinema"]')
            m.wait_for_selector('#survList .surv-card[data-id="sv6-cinema-01"]', timeout=20000)
            s2 = overflow_metrics(m, '#survList')
            m.evaluate("() => MalPopZH.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-03"]', timeout=25000)
            p1 = overflow_metrics(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, p1)) and not e
            check(tag + ' mobile %d: new Survival + Patterns cards — no overflow · buttons never clip (n=%d/%d/%d) · console 0' % (W, s1['nBtn'], s2['nBtn'], p1['nBtn']),
                  okw, {'food': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'cinema': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'patterns': {k: p1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')}, 'errs': e[:2]})
            if W == 390:
                m.evaluate("() => MalPopZH.selectTab('survival')")
                m.click('#survPills [data-surv-cat="all"]')
                m.wait_for_selector('#survList .surv-card[data-id="sv-food-02"]', timeout=25000)
                m.click('#survList .surv-card[data-id="sv-food-02"] .actions .act-primary')
                stm = wait_audio(m, '/sv-food-02.mp3')
                check(tag + ' mobile 390: sv-food-02 Listen → audio/sample/sv-food-02.mp3 playing',
                      stm['src'].endswith('/sv-food-02.mp3') and stm['paused'] is False, stm['src'][-40:])
                m.evaluate("() => MalPopZH.selectTab('patterns')")
                m.wait_for_selector('#patList .pat-card[data-id="pt-b-03"]', timeout=25000)
                m.click('#patList .pat-card[data-id="pt-b-03"] .pat-ex:nth-child(1) .act-primary')
                stm2 = wait_audio(m, '/pt-b-03-ex1.mp3')
                check(tag + ' mobile 390: pt-b-03 ex1 Listen → audio/sample/pt-b-03-ex1.mp3 playing',
                      stm2['src'].endswith('/pt-b-03-ex1.mp3') and stm2['paused'] is False, stm2['src'][-40:])
            ctx.close()
        b.close()
    if srv:
        srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    head = 'MalPop Chinese · +200 core MP3 (363 clips) · %s QA — %d/%d PASS · %s' % (tag, ok, total, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, o, d in results]
    os.makedirs(os.path.dirname(report), exist_ok=True)
    open(report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
