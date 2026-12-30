#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese — free-sample native MP3 QA (audio/sample/*.mp3 · 363 clips · MP3-first playback).

Covers the v2.4 audio upgrade:
  • every audio/sample/*.mp3 the app maps (window.MalPopZH.sampleAudioMap) is HTTP 200 · audio/mpeg · > 600 B
  • clicking a SOUND / VOCAB / SURVIVAL / PATTERN / VIBE / RIZZ / REGIONAL / TEXTBOOK / GLUE listen control
    plays <audio> = audio/sample/<id>.mp3 (mp3State.src · paused=false · rate 1.0)
  • playbackRate: 1.0x listen · 0.8x slow · 🔁 3x loop = 1.0 → 0.8 → 1.0
  • fallback: a missing / broken MP3 (request aborted) → speechSynthesis zh-CN
  • 16,000 search index · Pro lock intact · console errors 0 · page errors 0 · failed requests 0 · overflow 0
  • mobile 390×844 + desktop 1280×900 · evidence sheet → downloads/cn-sample-mp3-live-2026-12-30.png

Usage: python3 qa/verify_sample_mp3.py [--url https://cn.malpop.com/] [--out PATH] [--report PATH] [--no-shots]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
os.makedirs(OUTDIR, exist_ok=True)

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''), flush=True)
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


TTS_REC = r'''
window.__ttsCalls = [];
(function () {
  try {
    var ss = window.speechSynthesis;
    if (ss) {
      var orig = ss.speak.bind(ss);
      ss.speak = function (u) {
        try { window.__ttsCalls.push({ text: u.text, lang: u.lang, rate: u.rate }); } catch (e) {}
        try { return orig(u); } catch (e) {}
      };
    }
    var OU = window.SpeechSynthesisUtterance;
    if (OU) {
      window.SpeechSynthesisUtterance = function (t) { var u = new OU(t); return u; };
    }
  } catch (e) {}
})();
'''


def head(url):
    req = urllib.request.Request(url, method='GET', headers={'User-Agent': 'MalPopQA/1.0'})
    with urllib.request.urlopen(req, timeout=30) as r:
        body = r.read()
        return r.status, r.headers.get('Content-Type', ''), len(body), body[:3]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='')
    ap.add_argument('--out', default='')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report_sample_mp3.txt'))
    ap.add_argument('--no-shots', action='store_true')
    args = ap.parse_args()

    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur:
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
    from playwright.sync_api import sync_playwright

    srv = None
    if args.url:
        base = args.url.rstrip('/') + '/'
        mode = 'LIVE'
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port
        mode = 'LOCAL'

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
            ctx.add_init_script(TTS_REC)
            page = ctx.new_page()
            console_errors, page_errors, failed_reqs = [], [], []
            page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.on('requestfailed', lambda r: failed_reqs.append(r.url + ' :: ' + str(r.failure)))

            page.goto(base, wait_until='load')
            page.wait_for_selector('.py-tile', timeout=20000)
            page.wait_for_timeout(300)

            # ── 1. HTML / script cache-bust + map ──
            html = page.content()
            check('index.html loads cache-busted app.js?v=20261230core200 (core-200 build)', 'app.js?v=20261230core200' in html)
            amap = page.evaluate('() => window.MalPopZH.sampleAudioMap')
            check('sampleAudioMap exposed to the page · 363 unique clip ids', isinstance(amap, dict) and len(amap) == 363 and len(set(amap.values())) == 363, len(amap or {}))

            # ── 2. HTTP 200 for all 363 MP3s ──
            bad = []
            total_bytes = 0
            for k, fid in amap.items():
                u = urllib.parse.urljoin(base, 'audio/sample/%s.mp3' % fid)
                try:
                    st, ctype, n, magic = head(u)
                    total_bytes += n
                    if st != 200 or 'audio' not in ctype.lower() or n < 600:
                        bad.append((fid, st, ctype, n))
                except Exception as ex:
                    bad.append((fid, 'ERR', str(ex)[:60], 0))
            check('all 363 audio/sample/*.mp3 → HTTP 200 · audio/mpeg · > 600 B', not bad, bad[:4] or ('%.0f KB' % (total_bytes / 1024)))

            # ── 3. Sounds tab: tone tile · slow 0.8x · syllable tile · shared 马 · 便→便宜 ──
            def mp3s():
                return page.evaluate('() => window.MalPopZH.mp3State()')

            page.locator('.tone-tile[data-tone="tone-1"]').click()
            page.wait_for_timeout(250)
            s = mp3s()
            check('Sounds · tone tile 妈 → <audio> audio/sample/py-tone-1.mp3 @1.0x playing',
                  s['src'].endswith('/audio/sample/py-tone-1.mp3') and s['paused'] is False and abs(s['rate'] - 1.0) < 0.01, s)
            page.locator('#pyDetail [data-speak][data-rate="0.8"]').first.click()
            page.wait_for_timeout(200)
            s = mp3s()
            check('Sounds · 🐢 slow button → same MP3 at playbackRate 0.8', s['src'].endswith('/audio/sample/py-tone-1.mp3') and s['paused'] is False and abs(s['rate'] - 0.8) < 0.01, s)
            page.locator('.py-tile[data-py="py-03"]').click()
            page.wait_for_timeout(250)
            s = mp3s()
            check('Sounds · syllable tile 马 (py-03) → audio/sample/py-03.mp3 @1.0x', s['src'].endswith('/audio/sample/py-03.mp3') and s['paused'] is False and abs(s['rate'] - 1.0) < 0.01, s)
            page.locator('.tone-tile[data-tone="tone-3"]').click()
            page.wait_for_timeout(200)
            check('Sounds · tone-3 card 马 shares the py-03 clip', mp3s()['src'].endswith('/audio/sample/py-03.mp3'), mp3s()['src'][-40:])
            page.locator('.py-tile[data-py="py-40"]').click()
            page.wait_for_timeout(200)
            s = mp3s()
            check('Sounds · syllable tile 便 (pián) → audio/sample/py-40.mp3 (reads 便宜 · piányi)', s['src'].endswith('/audio/sample/py-40.mp3'), s['src'][-40:])
            page.locator('#pyDetail [data-speak][data-rate="1"]').last.click()
            page.wait_for_timeout(200)
            check('Sounds · 🗣️ word button 便宜 → same py-40 clip', mp3s()['src'].endswith('/audio/sample/py-40.mp3'), mp3s()['src'][-40:])

            # playbackRate 0.75x through the public speak() API (the player accepts any rate)
            page.evaluate('() => window.MalPopZH.speak("请给我菜单。", 0.75, "zh-CN")')
            page.wait_for_timeout(200)
            s = mp3s()
            check('playbackRate 0.75x · speak(text, 0.75) → sv-food-01.mp3 at 0.75', s['src'].endswith('/audio/sample/sv-food-01.mp3') and s['paused'] is False and abs(s['rate'] - 0.75) < 0.01, s)
            page.evaluate('() => window.MalPopZH.stopLoop(true)')

            # ── 4. Section sweep: first visible mapped control per tab ──
            def first_mapped(sel_root):
                return page.evaluate('''(root) => {
                  const els = [...document.querySelectorAll(root + ' [data-speak], ' + root + ' [data-loop3]')];
                  for (const el of els) {
                    const t = (el.getAttribute('data-speak') || el.getAttribute('data-loop3') || '').trim();
                    const url = window.MalPopZH.sampleAudioFor(t);
                    if (url) return { text: t, url: url, locked: !!el.closest('.is-locked') };
                  }
                  return null;
                }''', sel_root)

            def click_and_expect(root, label):
                m = first_mapped(root)
                if not m:
                    check('%s · first mapped listen control → MP3' % label, False, 'no mapped control found')
                    return
                page.locator('%s [data-speak="%s"]' % (root, m['text'].replace('"', '\\"'))).first.click()
                page.wait_for_timeout(250)
                st = mp3s()
                exp = m['url']
                check('%s · "%s" → <audio> %s @1.0x' % (label, m['text'], exp),
                      st['src'].endswith('/' + exp) and st['paused'] is False and abs(st['rate'] - 1.0) < 0.01, (st['src'][-46:], st['paused'], st['rate']))

            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_selector('#vocList .voc-card', timeout=15000); page.wait_for_timeout(300)
            m = first_mapped('#vocList')
            check('Vocab · first sample card word 饭 maps to audio/sample/vc-food-01.mp3', m and m['url'] == 'audio/sample/vc-food-01.mp3', m)
            page.locator('#vocList .speak-big').first.click(); page.wait_for_timeout(250)
            st = mp3s()
            check('Vocab · 🔊 饭 → <audio> vc-food-01.mp3', st['src'].endswith('/audio/sample/vc-food-01.mp3') and st['paused'] is False, st['src'][-46:])
            page.locator('#vocList .voc-card .act[data-rate="0.8"]').first.click(); page.wait_for_timeout(200)
            st = mp3s()
            check('Vocab · 🐢 example 吃饭了吗？ → vc-food-01-ex.mp3 @0.8x', st['src'].endswith('/audio/sample/vc-food-01-ex.mp3') and abs(st['rate'] - 0.8) < 0.01, (st['src'][-46:], st['rate']))

            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_selector('#survList .surv-card', timeout=15000); page.wait_for_timeout(300)
            click_and_expect('#survList', 'Survival')

            # 🔁 3x loop: 1.0 → 0.8 → 1.0 through playbackRate
            page.locator('#survList [data-loop3]').first.click()
            rates, last_paused = [], False
            t0 = time.time()
            while time.time() - t0 < 9.0:
                st = mp3s()
                r = round(st['rate'], 2)
                if not st['paused'] and (not rates or rates[-1] != r):
                    rates.append(r)
                last_paused = st['paused']
                if len(rates) >= 3 and last_paused:
                    break
                page.wait_for_timeout(60)
            check('Survival · 🔁 3x loop plays the MP3 with playbackRate 1.0 → 0.8 → 1.0 then stops', rates[:3] == [1.0, 0.8, 1.0] and last_paused, rates)

            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_selector('#patList .pat-card', timeout=15000); page.wait_for_timeout(400)
            click_and_expect('#patList', 'Patterns')

            page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_selector('#vibeList .vb-card', timeout=15000); page.wait_for_timeout(300)
            click_and_expect('#vibeList', 'Vibe')

            page.locator('#vibeSegRizz').click(); page.wait_for_selector('#rizzList .rz-card', timeout=15000); page.wait_for_timeout(300)
            click_and_expect('#rizzList', 'Rizz')

            page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_selector('#dialList .cmp-card', timeout=15000); page.wait_for_timeout(300)
            # first card (tw) is auto-opened → a & b sides
            a = page.evaluate('''() => [...document.querySelectorAll('#dialList .cmp-card:first-child .cmp-listen')].map(b => b.getAttribute('data-speak'))''')
            page.locator('#dialList .cmp-card:first-child .cmp-listen').nth(0).click(); page.wait_for_timeout(250)
            st = mp3s()
            check('Regional · 出租车 (Mainland) → dl-tw-01-a.mp3', st['src'].endswith('/audio/sample/dl-tw-01-a.mp3') and st['paused'] is False, (a[:2], st['src'][-44:]))
            page.locator('#dialList .cmp-card:first-child .cmp-listen').nth(1).click(); page.wait_for_timeout(250)
            st = mp3s()
            check('Regional · 計程車 (Taiwan) → dl-tw-01-b.mp3', st['src'].endswith('/audio/sample/dl-tw-01-b.mp3') and st['paused'] is False, st['src'][-44:])
            page.locator('#dialPills [data-dial-region="cantonese"]').click(); page.wait_for_timeout(400)
            page.locator('#dialList .cmp-card:first-child .cmp-listen').nth(1).click(); page.wait_for_timeout(250)
            st = mp3s()
            check('Regional · Cantonese 唔該 → dl-cantonese-01-b.mp3 (native zh-HK clip)', st['src'].endswith('/audio/sample/dl-cantonese-01-b.mp3') and st['paused'] is False, st['src'][-44:])
            page.locator('#dialPills [data-dial-region="all"]').click(); page.wait_for_timeout(300)

            page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_selector('#textbookList .tb-card', timeout=15000); page.wait_for_timeout(300)
            page.locator('#textbookList .tb-card:first-child .cmp-listen').nth(0).click(); page.wait_for_timeout(250)
            st = mp3s()
            check('Textbook · first card textbook line → tb-01-tb.mp3', st['src'].endswith('/audio/sample/tb-01-tb.mp3') and st['paused'] is False, st['src'][-44:])
            page.locator('#textbookList .tb-card:first-child .cmp-listen').nth(1).click(); page.wait_for_timeout(250)
            st = mp3s()
            check('Textbook · first card real line → tb-01-real.mp3', st['src'].endswith('/audio/sample/tb-01-real.mp3') and st['paused'] is False, st['src'][-44:])

            page.locator('.mode-tab[data-tab="connectors"]').click(); page.wait_for_selector('#glueList .glue-card', timeout=15000); page.wait_for_timeout(400)
            m = first_mapped('#glueList')
            check('Glue · first SAMPLE card example 我想去，但是今天太忙了。 maps to cg-001-ex.mp3', m and m['url'] == 'audio/sample/cg-001-ex.mp3', m)
            page.locator('#glueList .glue-card[data-glue-id="cg-001"] [data-speak]').first.click(); page.wait_for_timeout(250)
            st = mp3s()
            check('Glue · 🔊 example → <audio> cg-001-ex.mp3 @1.0x', st['src'].endswith('/audio/sample/cg-001-ex.mp3') and st['paused'] is False and abs(st['rate'] - 1.0) < 0.01, st['src'][-44:])

            # ── 5. Pro lock intact (locked vocab card → Pro modal, no audio) ──
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_selector('#vocList .voc-card', timeout=15000); page.wait_for_timeout(300)
            locked_n = page.locator('#vocList .voc-card.is-locked').count()
            before = mp3s()['src']
            page.locator('#vocList .voc-card.is-locked').first.click(); page.wait_for_timeout(300)
            pro_open = page.evaluate('() => !document.querySelector("#proModal").hidden')
            check('Pro lock intact · locked Vocab card count > 0 · click opens the Pro sheet (no audio switch)', locked_n > 0 and pro_open and mp3s()['src'] == before, (locked_n, pro_open))
            page.locator('#proCloseBtn').click(); page.wait_for_timeout(200)

            # ── 6. 16,000 search index ──
            page.locator('#gSearchBtn').click()
            page.wait_for_function('() => window.MalPopZH.gsIndex().length === 16000', timeout=15000)
            gs = page.evaluate('() => window.MalPopZH.gsIndex().length')
            check('Global search index still 16,000 items (search modal open)', gs == 16000, gs)
            page.locator('#gSearchClose').click(); page.wait_for_timeout(200)

            # ── 7. Overflow + console ──
            ov = page.evaluate('() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })')
            check('Mobile 390×844 · horizontal overflow 0', ov['sw'] <= ov['iw'] + 1, ov)

            check('Mobile · console errors 0 · page errors 0 (before the intentional fallback request)', not console_errors and not page_errors, (console_errors[:2], page_errors[:2]))
            check('Mobile · failed network requests 0 (before the intentional fallback request)', not failed_reqs, failed_reqs[:3])

            # ── 8. Fallback: broken MP3 → speechSynthesis zh-CN (the only expected network failure) ──
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_selector('#survList .surv-card', timeout=15000); page.wait_for_timeout(300)
            n_console = len(console_errors); n_fail = len(failed_reqs)
            ctx.route('**/audio/sample/sv-food-01.mp3*', lambda route: route.abort())
            page.evaluate('() => { window.__ttsCalls = []; }')
            page.locator('#survList .speak-big').first.click()
            page.wait_for_timeout(700)
            calls = page.evaluate('() => window.__ttsCalls')
            hit = [c for c in calls if c.get('text') == '请给我菜单。' and c.get('lang') == 'zh-CN' and abs(c.get('rate', 0) - 1.0) < 0.01]
            check('Fallback · aborted MP3 request → speechSynthesis speaks 请给我菜单。 (zh-CN · 1.0x)', bool(hit), calls[:2])
            new_fail = failed_reqs[n_fail:]
            new_console = console_errors[n_console:]
            check('Fallback · only the aborted sv-food-01.mp3 request failed (no other new errors)',
                  len(new_fail) == 1 and 'sv-food-01.mp3' in new_fail[0] and all('ERR_FAILED' in c or 'Failed to load resource' in c for c in new_console), (new_fail, new_console))
            ctx.unroute('**/audio/sample/sv-food-01.mp3*')

            # ── 9. Shots (mobile) ──
            shots = []
            if not args.no_shots:
                page.locator('.mode-tab[data-tab="pinyin"]').click(); page.wait_for_timeout(300)
                page.locator('.tone-tile[data-tone="tone-2"]').click(); page.wait_for_timeout(150)
                page.screenshot(path=os.path.join(OUTDIR, 's_mp3_m_sounds.png')); shots.append(os.path.join(OUTDIR, 's_mp3_m_sounds.png'))
                page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(400)
                page.screenshot(path=os.path.join(OUTDIR, 's_mp3_m_survival.png')); shots.append(os.path.join(OUTDIR, 's_mp3_m_survival.png'))
                page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(400)
                page.screenshot(path=os.path.join(OUTDIR, 's_mp3_m_vocab.png')); shots.append(os.path.join(OUTDIR, 's_mp3_m_vocab.png'))

            # ── 10. Desktop 1280×900 ──
            dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light')
            dctx.add_init_script(TTS_REC)
            dpg = dctx.new_page()
            d_err, d_perr, d_fail = [], [], []
            dpg.on('console', lambda m: d_err.append(m.text) if m.type == 'error' else None)
            dpg.on('pageerror', lambda e: d_perr.append(str(e)))
            dpg.on('requestfailed', lambda r: d_fail.append(r.url))
            dpg.goto(base, wait_until='load'); dpg.wait_for_selector('.py-tile', timeout=20000); dpg.wait_for_timeout(300)
            dpg.locator('.tone-tile[data-tone="tone-4"]').click(); dpg.wait_for_timeout(300)
            ds = dpg.evaluate('() => window.MalPopZH.mp3State()')
            check('Desktop 1280×900 · tone tile 骂 → py-tone-4.mp3 playing', ds['src'].endswith('/audio/sample/py-tone-4.mp3') and ds['paused'] is False, ds['src'][-40:])
            dpg.locator('.mode-tab[data-tab="patterns"]').click(); dpg.wait_for_selector('#patList .pat-card', timeout=15000); dpg.wait_for_timeout(500)
            dpg.locator('#patList [data-speak]').first.click(); dpg.wait_for_timeout(250)
            ds = dpg.evaluate('() => window.MalPopZH.mp3State()')
            check('Desktop · Patterns first example → pt-b-01-ex1.mp3 playing', ds['src'].endswith('/audio/sample/pt-b-01-ex1.mp3') and ds['paused'] is False, ds['src'][-44:])
            dov = dpg.evaluate('() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })')
            check('Desktop · horizontal overflow 0', dov['sw'] <= dov['iw'] + 1, dov)
            check('Desktop · console errors 0 · page errors 0 · failed requests 0', not d_err and not d_perr and not d_fail, (d_err[:2], d_perr[:2], d_fail[:2]))
            if not args.no_shots:
                dpg.screenshot(path=os.path.join(OUTDIR, 's_mp3_d_patterns.png')); shots.append(os.path.join(OUTDIR, 's_mp3_d_patterns.png'))
                try:
                    from PIL import Image as _I, ImageDraw as _D
                    ims = [_I.open(x) for x in shots]
                    scale = 0.5
                    ims = [im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale)))) for im in ims]
                    W = sum(im.width for im in ims) + 10 * (len(ims) + 1)
                    H = max(im.height for im in ims) + 44
                    sheet = _I.new('RGB', (W, H), (251, 245, 234))
                    dr = _D.Draw(sheet)
                    dr.text((10, 10), 'MalPop Chinese - free-sample native MP3 (363 clips, audio/sample/, MP3-first 1.0x/0.8x/0.75x) - %s' % base, fill=(21, 36, 63))
                    x = 10
                    for im in ims:
                        sheet.paste(im, (x, 34)); x += im.width + 10
                    outp = args.out or ('/workspace/downloads/cn-sample-mp3-live-2026-12-30.png' if args.url else os.path.join(OUTDIR, 'cn-sample-mp3-local.png'))
                    sheet.save(outp)
                    print('evidence →', outp)
                except Exception as ex:
                    print('stitch failed:', ex)
            browser.close()
    finally:
        if srv:
            srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print('\nMalPop Chinese SAMPLE-MP3 %s QA — %d/%d PASS' % (mode, passed, total))
    try:
        with open(args.report, 'w', encoding='utf-8') as f:
            f.write('MalPop Chinese SAMPLE-MP3 %s QA — %d/%d PASS · %s · %s\n\n' % (mode, passed, total, base, time.strftime('%Y-%m-%d %H:%M:%S')))
            for n, ok, det in results:
                f.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det != '' else '') + '\n')
        print('report →', args.report)
    except Exception as ex:
        print('report write failed:', ex)
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
