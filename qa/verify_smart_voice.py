#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v2.5 — SMART TTS VOICE PICKER QA (local · Playwright · fake getVoices() injection).

Checks (A~G):
  A. exact-locale zh-CN first (1000) · other zh regions (zh-TW / zh-HK) = 300 fallback
  B. quality boost +40 (Natural / Neural / Premium / Enhanced / Wavenet / Siri / Google / Online · +6 online)
  C. low-quality penalty −80 (eSpeak / compact / novelty …)
  D. exact-locale compact (920) still beats zh-TW Enhanced (340)
  E. no zh voice at all → pickVoice() null → speak() triggers t('ttsNoVoice') toast ONCE per session (10 UI languages)
  F. voiceschanged listener resets the voice cache (safe addEventListener binding + onvoiceschanged fallback in source)
  G. MP3-first 363 clips untouched (sampleAudioMap 363 keys · still used before TTS)

Usage: python3 qa/verify_smart_voice.py
"""
import functools, http.server, os, re, socketserver, sys, threading

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LANGS = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']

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


FAKE_TTS = r'''() => {
  window.__voices = [];
  window.__ttsLog = [];
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
  var syn = window.speechSynthesis;
  syn.getVoices = function () { return window.__voices; };
  syn.cancel = function () {};
  syn.speak = function (u) { window.__ttsLog.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice ? (u.voice.name || u.voice.voiceURI || null) : null }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 20); };
  window.__setVoices = function (vs) { window.__voices = vs; MalPopZH.resetVoiceCache(); };
  window.__fireVoicesChanged = function () { try { syn.dispatchEvent(new Event('voiceschanged')); } catch (e) { try { syn.onvoiceschanged && syn.onvoiceschanged(); } catch (e2) {} } };
  return true;
}'''


def main():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    app_src = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    check('G0 · app.js smart-voice wiring: VOICE_BOOST_RE · VOICE_PENALTY_RE · voiceScore · pickVoice · applyVoice · notifyNoVoice · voiceschanged (addEventListener + onvoiceschanged fallback) · ttsNoVoice ×10',
          all(x in app_src for x in ['VOICE_BOOST_RE', 'VOICE_PENALTY_RE', 'function voiceScore', 'function pickVoice', 'function voiceFor',
                                     'function applyVoice', 'function notifyNoVoice', 'applyVoice(u, lang)', "applyVoice(u, 'zh-CN')",
                                     "addEventListener('voiceschanged'", 'onvoiceschanged = onV', 'malpop_zh_tts_novoice_v1'])
          and app_src.count('"ttsNoVoice":') == 10
          and all(x in app_src for x in ['natural', 'neural', 'premium', 'enhanced', 'wavenet', 'siri', 'google', 'online', 'espeak', 'compact']), '')

    srv, port = start_server()
    url = f'http://127.0.0.1:{port}/index.html'
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
            ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
            page = ctx.new_page()
            cerr, perr = [], []
            page.on('console', lambda m: cerr.append(m.text) if m.type == 'error' else None)
            page.on('pageerror', lambda e: perr.append(str(e)))
            page.goto(url, wait_until='domcontentloaded')
            page.wait_for_selector('.mode-tab', timeout=20000)
            page.wait_for_timeout(900)
            page.evaluate(FAKE_TTS)

            # ── A · B · C · D — pure picker scoring ──
            res = page.evaluate('''() => {
              const names = vs => vs.map(v => v.name);
              const F1 = [
                {lang:'zh-CN', name:'Chinese (China) compact', localService:true, voiceURI:'zh-CN-compact'},
                {lang:'zh-CN', name:'Microsoft Xiaoxiao Natural', localService:false, voiceURI:'zh-CN-xiaoxiao'},
                {lang:'zh-TW', name:'Google 國語（臺灣）', localService:false, voiceURI:'zh-TW-google'},
                {lang:'zh-HK', name:'Sinji', localService:true, voiceURI:'zh-HK-sinji'},
                {lang:'en-US', name:'Samantha', localService:true, voiceURI:'en-US-samantha'}
              ];
              const F2 = [
                {lang:'zh-CN', name:'Chinese (China) compact', localService:true, voiceURI:'zh-CN-compact'},
                {lang:'zh-TW', name:'Google 國語（臺灣） Enhanced', localService:false, voiceURI:'zh-TW-enhanced'}
              ];
              const F3 = [
                {lang:'zh-CN', name:'eSpeak Chinese', localService:true, voiceURI:'zh-CN-espeak'},
                {lang:'zh-CN', name:'Ting-Ting (Enhanced)', localService:true, voiceURI:'zh-CN-tingting'}
              ];
              const F4 = [
                {lang:'zh-CN', name:'eSpeak Chinese', localService:true, voiceURI:'zh-CN-espeak'},
                {lang:'zh-CN', name:'Google 普通话（中国大陆）', localService:false, voiceURI:'zh-CN-google'}
              ];
              const F5 = [
                {lang:'zh-TW', name:'Meijia', localService:true, voiceURI:'zh-TW-meijia'},
                {lang:'zh-HK', name:'Sinji', localService:true, voiceURI:'zh-HK-sinji'}
              ];
              const F6 = [ {lang:'en-US', name:'Samantha', localService:true, voiceURI:'en-US-sam'} ];
              const pick = (vs, lang) => { const v = MalPopZH.pickVoice(vs, lang); return v ? v.name : null; };
              const sc = (v, want, base) => MalPopZH.voiceScore(v, want, base);
              const out = {
                f1cn: pick(F1, 'zh-CN'), f1tw: pick(F1, 'zh-TW'), f1hk: pick(F1, 'zh-HK'), f1en: pick(F1, 'en-US'),
                f2cn: pick(F2, 'zh-CN'), f3cn: pick(F3, 'zh-CN'), f4cn: pick(F4, 'zh-CN'), f5cn: pick(F5, 'zh-CN'), f6cn: pick(F6, 'zh-CN'),
                sExact: sc(F1[1], 'zh-cn', 'zh'), sCompact: sc(F1[0], 'zh-cn', 'zh'), sTw: sc(F1[2], 'zh-cn', 'zh'),
                sNeural: sc({lang:'zh-CN', name:'Microsoft Xiaoyi Neural', localService:true}, 'zh-cn', 'zh'),
                sPremium: sc({lang:'zh-CN', name:'Premium Chinese', localService:true}, 'zh-cn', 'zh'),
                sSiri: sc({lang:'zh-CN', name:'Siri Voice 2', localService:true}, 'zh-cn', 'zh'),
                sEspeak: sc({lang:'zh-CN', name:'eSpeak NG', localService:true}, 'zh-cn', 'zh'),
                sEn: sc(F1[4], 'zh-cn', 'zh')
              };
              return out;
            }''')
            check('A · exact locale zh-CN wins: Natural beats compact (1046 vs 920) · zh-TW exact → Google 國語（臺灣） · zh-HK exact → Sinji · en-US request → Samantha · zh-CN request with only en-US voices → null',
                  res['f1cn'] == 'Microsoft Xiaoxiao Natural' and res['f1tw'] == 'Google 國語（臺灣）' and res['f1hk'] == 'Sinji'
                  and res['f1en'] == 'Samantha' and res['f6cn'] is None, res)
            check('B · quality boost +40: Neural / Premium / Siri names score 1040 over a bare exact 1000 · exact zh-CN online 1046 · zh-TW Google (300 + 40 + 6) 346',
                  res['sExact'] == 1046 and res['sNeural'] == 1040 and res['sPremium'] == 1040 and res['sSiri'] == 1040 and res['sTw'] == 346, res)
            check('C · low-quality penalty −80: eSpeak 920 · Enhanced Ting-Ting (1040) beats eSpeak · Google online (1046) beats eSpeak',
                  res['sEspeak'] == 920 and res['sCompact'] == 920 and res['f3cn'] == 'Ting-Ting (Enhanced)' and res['f4cn'] == 'Google 普通话（中国大陆）', res)
            check('D · exact-locale compact (920) beats zh-TW Enhanced (340) · zh-TW/zh-HK act as 300 fallback when no zh-CN exists',
                  res['f2cn'] == 'Chinese (China) compact' and res['f5cn'] in ('Meijia', 'Sinji'), res)

            # ── E · speak() applies chosen voice (unmapped text → TTS path) ──
            sp = page.evaluate('''() => {
              window.__setVoices([{lang:'zh-CN', name:'Chinese (China) compact', localService:true, voiceURI:'zh-CN-compact'},
                                  {lang:'zh-CN', name:'Microsoft Xiaoxiao Natural', localService:false, voiceURI:'zh-CN-xiaoxiao'},
                                  {lang:'zh-TW', name:'Google 國語（臺灣）', localService:false, voiceURI:'zh-TW-google'}]);
              window.__ttsLog.length = 0;
              MalPopZH.speak('这句话没有对应的录音片段。', 1, 'zh-CN');
              return { log: window.__ttsLog.slice(), toast: document.querySelector('#toast').textContent };
            }''')
            check('E1 · speak() assigns the picked zh-CN voice to the utterance (Microsoft Xiaoxiao Natural) · no ttsNoVoice toast when a voice exists',
                  len(sp['log']) == 1 and sp['log'][0]['voice'] == 'Microsoft Xiaoxiao Natural' and sp['log'][0]['lang'] == 'zh-CN' and sp['toast'] == '', sp)

            # ── F · no voice → ttsNoVoice toast once per session ──
            nv = page.evaluate('''() => {
              window.__setVoices([]);
              try { sessionStorage.removeItem('malpop_zh_tts_novoice_v1'); } catch (e) {}
              const el = document.querySelector('#toast'); el.textContent = '';
              window.__ttsLog.length = 0;
              MalPopZH.speak('这句也没有录音。', 1, 'zh-CN');
              const first = el.textContent; const flag = sessionStorage.getItem('malpop_zh_tts_novoice_v1');
              const expected = MalPopZH.t('ttsNoVoice');
              el.textContent = '';
              MalPopZH.speak('第二句还是没有录音。', 1, 'zh-CN');
              const second = el.textContent;
              // even if storage is cleared, the in-memory once-per-session guard holds
              el.textContent = '';
              try { sessionStorage.removeItem('malpop_zh_tts_novoice_v1'); } catch (e) {}
              MalPopZH.speak('第三句。', 1, 'zh-CN');
              const third = el.textContent;
              return { first, expected, flag, second, third, ntts: window.__ttsLog.length };
            }''')
            check('F1 · no voice (getVoices → []): first speak shows the ttsNoVoice toast 「🔈 No Chinese voice is installed…」 · sessionStorage flag = 1',
                  nv['first'] == nv['expected'] and nv['first'].startswith('🔈') and 'voice' in nv['first'] and nv['flag'] == '1', nv)
            check('F2 · toast shown only ONCE per session: second speak → empty toast · third (storage cleared) still empty (in-memory guard) · TTS still "spoke" 3 times',
                  nv['second'] == '' and nv['third'] == '' and nv['ntts'] == 3, nv)

            tv = page.evaluate('''() => {
              const out = {}; const zh = MalPopZH.LANGS;
              const before = MalPopZH.state.lang;
              for (const lg of MalPopZH.LANGS) { MalPopZH.setLang(lg); const s = MalPopZH.t('ttsNoVoice'); out[lg] = (typeof s === 'string' && s.length > 10 && s !== 'ttsNoVoice' && s.indexOf('undefined') === -1); }
              MalPopZH.setLang(before);
              return out;
            }''')
            check('F3 · ttsNoVoice localized & non-empty in all 10 UI languages (no raw key / undefined)',
                  all(tv.get(l) for l in LANGS), tv)

            # ── G · voiceschanged listener resets the cache ──
            vc = page.evaluate('''() => {
              window.__setVoices([{lang:'zh-CN', name:'Chinese (China) compact', localService:true, voiceURI:'zh-CN-compact'}]);
              const a = MalPopZH.voiceFor('zh-CN'); const aName = a ? a.name : null;
              window.__voices = [{lang:'zh-CN', name:'Microsoft Xiaoxiao Natural', localService:false, voiceURI:'zh-CN-xiaoxiao'}];
              window.__fireVoicesChanged();
              const b = MalPopZH.voiceFor('zh-CN'); const bName = b ? b.name : null;
              // empty → voices appear later: null then picked after voiceschanged
              window.__setVoices([]);
              const c0 = MalPopZH.voiceFor('zh-CN');
              window.__voices = [{lang:'zh-CN', name:'Google 普通话（中国大陆）', localService:false, voiceURI:'zh-CN-google'}];
              window.__fireVoicesChanged();
              const c1 = MalPopZH.voiceFor('zh-CN'); const c1Name = c1 ? c1.name : null;
              return { aName, bName, c0, c1Name };
            }''')
            check('G1 · voiceschanged resets the voice cache: compact → (voiceschanged) → Xiaoxiao Natural · empty → null → (voiceschanged) → Google 普通话',
                  vc['aName'] == 'Chinese (China) compact' and vc['bName'] == 'Microsoft Xiaoxiao Natural' and vc['c0'] is None and vc['c1Name'] == 'Google 普通话（中国大陆）', vc)

            # ── H · MP3-first untouched (363 keys) ──
            mp = page.evaluate('''() => { const m = MalPopZH.sampleAudioMap; const u = Array.from(new Set(Object.values(m))); return { keys: Object.keys(m).length, urls: u.length, hello: MalPopZH.sampleAudioFor('你好') }; }''')
            check('H · MP3-first untouched: SAMPLE_AUDIO_MAP 363 keys → 363 unique clips · sampleAudioFor(你好) mapped (MP3 path precedes TTS)',
                  mp['keys'] == 363 and mp['urls'] == 363 and bool(mp['hello']), mp)

            check('I · console errors 0 · page errors 0', not cerr and not perr, (cerr[:2], perr[:2]))
            b.close()
    finally:
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print('\nMalPop Chinese v2.5 SMART VOICE QA — %d/%d PASS' % (passed, total))
    try:
        os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
        with open(os.path.join(HERE, 'out', 'report_smart_voice.txt'), 'w', encoding='utf-8') as fh:
            fh.write('MalPop Chinese v2.5 SMART VOICE QA — %d/%d PASS\n\n' % (passed, total))
            for n, ok, det in results:
                fh.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det != '' else '') + '\n')
    except Exception as ex:
        print('report write failed:', ex)
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
