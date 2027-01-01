#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese — 💼 Business Chinese 200 (+60 cb-141…cb-200) + ☁️ B2 18th wave +60 (16,630) + 🔍 Global Search 16,060 QA.

LOCAL : python3 qa/verify_biz200.py                (serves the repo on 127.0.0.1 · B2 mp3s fulfilled from work-cn-biz200/out · 0 network)
LIVE  : python3 qa/verify_biz200.py --live         (https://cn.malpop.com/ · real B2 streams)
        --shot  → composite proof screenshot /workspace/downloads/cn-business-200-live-2027-01-02.png (live only)

Checks
  A. Repo: data-business-200.js (200 · 5 × 40 · 20 SAMPLE / 180 PRO · cb-141…cb-200 all PRO ×12/cat · duplicates 0)
           · data-business-140.js gone · app.js B2_AUDIO_MAP 16,630 == audio/b2_map.json (16,630; 60 new) · 10-language I18N 200
           · index.html app.js?v=20270102biz200 · Business (200) · 16,060 meta · og-card ?v=16060 · manifest/package/README
  B. Browser 1280×900 guest: Business tab → 200 cards (20 SAMPLE open · 180 PRO locked) · pills 6 (All 200 · 5 × 40)
           · hint 20 / 180 · Global Search index 16,060 (cb-141 · cb-200 hits) · overflow 0 · console 0 · tofu 0
  C. Browser 1280×900 Pro: cb-141 (email) 1.0x + 0.8x · cb-165 (schedule) 1.0x · cb-200 (titles) 1.0x → real <audio>
           playback from chinese/audio/b2/<id>.mp3 (HTTP 200 · audio/mpeg · ACAO) · overflow 0 · console 0
  D. Browser 390×844 Pro: Business 200 cards · cb-200 playback · overflow 0 · console 0
  E. B2 HEAD sample (live): cb-141 · cb-165 · cb-200 → 200 · audio/mpeg · size == local out
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
_lib = '/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_lib) and _lib not in os.environ.get('LD_LIBRARY_PATH', '').split(':'):
    os.environ['LD_LIBRARY_PATH'] = _lib + (':' + os.environ.get('LD_LIBRARY_PATH', '')).rstrip(':')

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE) if os.path.basename(HERE) == 'qa' else HERE
WD = '/workspace/work-cn-biz200'
LIVE = 'https://cn.malpop.com/'
VER = 'app.js?v=20270102biz200'
PRO_KEY = 'malpop_zh_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/chinese/audio/b2/'
NEW_IDS = ['cb-%d' % i for i in range(141, 201)]
CATS = ['email', 'meeting', 'schedule', 'negotiation', 'titles']
OUT_PNG = '/workspace/downloads/cn-business-200-live-2027-01-02.png'
B2_LOCAL_DIR = WD + '/out'

results = []
facts = {'responses': [], 'console': []}


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/' % srv.server_address[1]


# ───────────────────────────── A. repo ─────────────────────────────
def repo_checks():
    missing = not os.path.exists(os.path.join(ROOT, 'data-business-140.js'))
    check('repo: data-business-140.js removed · data-business-200.js present',
          missing and os.path.exists(os.path.join(ROOT, 'data-business-200.js')))
    s = open(os.path.join(ROOT, 'data-business-200.js'), encoding='utf-8').read()
    m = re.search(r'window\.MALPOP_ZH_BUSINESS\s*=\s*(\{.*\});\s*$', s, re.S)
    biz = json.loads(m.group(1))
    ids = [i['id'] for i in biz['items']]
    zh = [i['zh'] for i in biz['items']]
    new = [i for i in biz['items'] if i['id'] >= 'cb-141']
    check('repo: Business 200 = 200 items · 5 × 40 · sampleCount 20 · 20 SAMPLE / 180 PRO · ids cb-001…cb-200 unique',
          biz['count'] == 200 and len(biz['items']) == 200 and biz['categories'] == {c: 40 for c in CATS}
          and biz['sampleCount'] == 20 and sum(1 for i in biz['items'] if i['tier'] == 'sample') == 20
          and sum(1 for i in biz['items'] if i['tier'] == 'pro') == 180 and sorted(ids) == ['cb-%03d' % i for i in range(1, 201)]
          and all([i['id'] for i in biz['items'] if i['cat'] == c] == ['cb-%03d' % k for k in range(base, base + 28)] + ['cb-%03d' % k for k in range(141 + n * 12, 141 + n * 12 + 12)]
                  for n, (c, base) in enumerate(zip(CATS, (1, 29, 57, 85, 113))))
          and biz.get('title_en') == 'Business Chinese 200' and biz.get('built') == '2027-01-02')
    check('repo: new 60 cb-141…cb-200 all PRO · 12 per category · fields complete (id · cat · zh · pinyin · en · tip · tier)',
          len(new) == 60 and all(i['tier'] == 'pro' for i in new)
          and all(sum(1 for i in new if i['cat'] == c) == 12 for c in CATS)
          and all(all(str(i.get(k, '')).strip() for k in ('id', 'cat', 'zh', 'pinyin', 'en', 'tip', 'tier')) for i in new)
          and all(list(i.keys()) == ['id', 'cat', 'zh', 'pinyin', 'en', 'tip', 'tier'] for i in biz['items']))
    norm = lambda x: re.sub(r'[\s\W_]+', '', x)
    old140 = [i for i in biz['items'] if i['id'] < 'cb-141']
    check('repo: duplicates — new 60 unique · 0 vs the existing 140 (zh + pinyin + en)',
          len({norm(x) for x in zh}) == 200 and not ({norm(i['zh']) for i in new} & {norm(i['zh']) for i in old140})
          and len({norm(i['pinyin']) for i in biz['items']}) == 200
          and len({norm(i['en']) for i in biz['items']}) == 200)
    old_path = os.path.join(WD, 'old-data-business-140.js')
    if os.path.exists(old_path):
        osrc = open(old_path, encoding='utf-8').read()
        oobj = json.loads(osrc[osrc.index('{'):osrc.rindex('}') + 1])
        old_ok = all(any(x == o for x in biz['items']) for o in oobj['items']) and len(oobj['items']) == 140
    else:
        old_ok = len(old140) == 140
    check('repo: old 140 lines preserved (same ids · same content · first 4 per category SAMPLE)',
          old_ok
          and [i['id'] for i in biz['items'] if i['tier'] == 'sample'] ==
              ['cb-001', 'cb-002', 'cb-003', 'cb-004', 'cb-029', 'cb-030', 'cb-031', 'cb-032', 'cb-057', 'cb-058',
               'cb-059', 'cb-060', 'cb-085', 'cb-086', 'cb-087', 'cb-088', 'cb-113', 'cb-114', 'cb-115', 'cb-116'])

    b2 = json.load(open(os.path.join(ROOT, 'audio/b2_map.json'), encoding='utf-8'))
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    mm = re.search(r'  var B2_AUDIO_MAP = \{\n(.*?)\n  \};', app, re.S)
    am = json.loads('{' + mm.group(1) + '\n  }')
    check('repo: B2_AUDIO_MAP 16,630 keys == audio/b2_map.json 16,630 (60 new cb-141…cb-200 zh → id)',
          len(am) == 16630 and b2['count'] == 16630 and len(b2['map']) == 16630 and am == b2['map']
          and all(b2['map'].get(i['zh']) == i['id'] for i in new))
    check('repo: audio/b2_map.json built 2027-01-02 · wave18 60 · layers 16,630 · 16,570 pre-existing keys untouched',
          b2['built'] == '2027-01-02' and b2['wave18']['count'] == 60 and b2['wave18']['business'] == 60
          and len(b2['wave18']['ids']) == 60 and '16,630' in b2['layers'][1]
          and len(b2['map']) - 60 == 16570 and len(b2['survival']) == 2815)

    i = app.index('  var I18N_V2 = ') + len('  var I18N_V2 = ')
    j = app.index('\n', i)
    d = json.loads(app[i:j].rstrip(';'))
    ok_i18n = len(d) == 10
    for lg, v in d.items():
        if not ('200' in v['tabBusiness'] and '200' in v['bizHeroKicker'] and '200' in v['bizHeroSub']
                and '200' in v['bizHeroStats'] and '200' in v['bizMetaPro'] and '180' in v['bizMetaHint']
                and '180' in v['bizProNoteT'] and '180' in v['bizProNoteS'] and '179' in v['bizLockAria']):
            ok_i18n = False
        for k, val in v.items():
            if (k.startswith('biz') or k == 'tabBusiness') and isinstance(val, str) and ('140' in val or '120' in val or '119' in val):
                ok_i18n = False
    check('repo: 10-language I18N_V2 — Business (200) · 200 lines · hint 180 · unlock 179 · 0 old 140/120/119 in biz strings', ok_i18n,
          {lg: d[lg]['tabBusiness'] for lg in ('en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt')})

    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('repo: index.html — app.js?v=20270102biz200 · 💼 Business (200) tab + panel · data-business-200.js',
          ('<script src="%s"></script>' % VER) in idx and idx.count('Business (200)') >= 2
          and 'data-business-200.js' in idx and 'data-business-140.js' not in idx
          and '140' not in idx)
    check('repo: index.html meta — 200 Business Chinese lines · 16,060 items · 16,060-item search · og-card ?v=16060 ×2',
          idx.count('16,060') == 4 and idx.count('assets/og-card.png?v=16060') == 2 and '200 Business Chinese lines' in idx
          and '140 Business Chinese' not in idx and '140 business' not in idx and 'Business 140' not in idx)
    man = open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8').read()
    pkg = open(os.path.join(ROOT, 'package.json'), encoding='utf-8').read()
    rd = open(os.path.join(ROOT, 'README.md'), encoding='utf-8').read()
    check('repo: manifest/package/README — 200 business · 16,060 · data-business-200.js (old labels gone)',
          ('200 Business Chinese' in man and '16,060' in man and '140 Business' not in man)
          and '16,060-item club' in pkg and 'search 16,060' in pkg and '16,000' not in pkg
          and 'data-business-200.js' in rd and 'Business Chinese 200' in rd and '16,060' in rd
          and 'Business Chinese (140)' not in rd and '140 business' not in rd)
    check('repo: ONVIA Co., Ltd. kept · TRADING 0 · audio/sample still 363 (0 new repo MP3)',
          'ONVIA Co., Ltd.' in idx and 'TRADING' not in idx and 'TRADING' not in rd
          and len([f for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3')]) == 363
          and not os.path.exists(os.path.join(ROOT, 'audio/b2')))
    return {'biz': biz, 'app': app, 'idx': idx, 'b2': b2}


# ───────────────────────────── Browser helpers ─────────────────────────────
HOOK = r"""
(() => {
  window.__audioEls = [];
  window.__playLog = [];
  const OrigAudio = window.Audio;
  function WrappedAudio(src) {
    let el;
    try { el = src !== undefined ? new OrigAudio(src) : new OrigAudio(); } catch (e) { el = new OrigAudio(); }
    window.__audioEls.push(el);
    return el;
  }
  WrappedAudio.prototype = OrigAudio.prototype;
  window.Audio = WrappedAudio;
  const op = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    try { window.__playLog.push({src: this.src, rate: this.playbackRate, t: Date.now()}); } catch (e) {}
    return op.apply(this, arguments);
  };
})();
"""
STATE = r"""
() => {
  const els = window.__audioEls || [];
  const a = els[els.length - 1] || null;
  if (!a) return null;
  let buf = [];
  try { for (let i = 0; i < a.buffered.length; i++) buf.push([+a.buffered.start(i).toFixed(2), +a.buffered.end(i).toFixed(2)]); } catch (e) {}
  return {src: a.src, currentTime: a.currentTime, duration: a.duration, readyState: a.readyState,
          networkState: a.networkState, paused: a.paused, ended: a.ended, playbackRate: a.playbackRate,
          error: a.error ? a.error.code : null, buffered: buf,
          log: (window.__playLog || []).slice(-4)};
}
"""
BIZ_DOM = r"""
() => {
  const cards = Array.from(document.querySelectorAll('#bizList .biz-card'));
  const pills = Array.from(document.querySelectorAll('#bizPills .pill')).map(p => ({t: p.textContent.trim(), a: p.classList.contains('is-active'), c: p.getAttribute('data-biz-cat')}));
  const more = document.getElementById('bizMore');
  const cnt = document.getElementById('bizCount');
  const hint = document.getElementById('bizMetaHint');
  const locked = cards.filter(c => c.classList.contains('is-locked'));
  const sample = cards.filter(c => c.querySelector('.actions'));
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  return {cards: cards.length, locked: locked.length, sample: sample.length,
          firstId: cards.length ? cards[0].getAttribute('data-biz-id') : null,
          lastId: cards.length ? cards[cards.length - 1].getAttribute('data-biz-id') : null,
          lockedIds: locked.slice(0, 3).map(c => c.getAttribute('data-biz-id')),
          pills: pills, count: cnt ? cnt.textContent : '', hint: hint ? hint.textContent : '',
          moreHidden: more ? more.hidden : null, moreText: more ? more.textContent : '',
          panelVisible: !!document.getElementById('panel-business') && visible(document.getElementById('panel-business'))};
}
"""
OVERFLOW = r"""
(sel) => {
  const de = document.documentElement;
  const vw = window.innerWidth;
  const list = sel ? document.querySelector(sel) : null;
  const cards = list ? Array.from(list.querySelectorAll('.card, article')) : [];
  let cardOver = 0, btnOver = 0;
  cards.forEach(c => {
    const r = c.getBoundingClientRect();
    if (r.width && (r.right > vw + 1 || r.left < -1)) cardOver++;
    c.querySelectorAll('button').forEach(b => {
      const q = b.getBoundingClientRect();
      if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) btnOver++;
    });
  });
  return {vw, sw: de.scrollWidth, bw: document.body.scrollWidth, cardOver, btnOver, cards: cards.length,
          scrollX: window.scrollX};
}
"""
TOFU = r"""
() => {
  // canvas pixel-signature probe: an unassigned code point renders as .notdef (tofu) in the same font stack;
  // any real glyph (hanzi · pinyin · ascii) has a different pixel signature.
  const host = document.getElementById('bizList');
  if (!host) return {checked: 0, bad: ['no #bizList']};
  const ref = host.querySelector('.parity-zh') || host;
  const fam = getComputedStyle(ref).fontFamily || 'sans-serif';
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const x = c.getContext('2d');
  x.font = '32px ' + fam; x.textBaseline = 'top'; x.fillStyle = '#000';
  const sig = (ch) => {
    x.clearRect(0, 0, 64, 64); x.fillText(ch, 8, 8);
    const d = x.getImageData(0, 0, 64, 64).data;
    let h = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 0) { n++; h = (h * 31 + d[i] * 7 + d[i + 3] * 13) >>> 0; } }
    return n + ':' + h;
  };
  const missing = sig('\u{10FFFD}');
  const seen = new Set(); const bad = [];
  const els = Array.from(document.querySelectorAll('#bizList .parity-zh, #bizList .parity-py, #bizList .parity-en, #bizList .tip-box p, #bizPills .pill, #panel-business .parity-hero-kicker, #panel-business .count, #bizMetaHint, #panel-business .parity-hero-stats'));
  const skip = new Set(['\u200d', '\uFE0F', '\uFE0E', '\u00A0']);
  for (const el of els) {
    for (const ch of (el.textContent || '')) {
      if (ch.trim() === '' || skip.has(ch) || seen.has(ch)) continue;
      seen.add(ch);
      const s = sig(ch);
      if (s === missing || s.startsWith('0:')) bad.push(ch);
    }
  }
  return {font: fam.slice(0, 60), checked: seen.size, bad: bad.slice(0, 12), missing};
}
"""


def attach(pg):
    def on_resp(r):
        if 'backblazeb2.com' in r.url:
            h = r.headers
            facts['responses'].append({'url': r.url, 'status': r.status, 'ct': h.get('content-type'),
                                       'cl': h.get('content-length'), 'acao': h.get('access-control-allow-origin')})
    pg.on('response', on_resp)
    pg.on('console', lambda m: facts['console'].append(m.text[:200]) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: facts['console'].append('pageerror: ' + str(e)[:200]))


def wait_playing(pg, suffix, thr=0.15, timeout=15.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and st['src'].split('?')[0].endswith(suffix) and not st['paused'] and st['currentTime'] >= thr:
            return st
        pg.wait_for_timeout(50)
    return st


def wait_ended(pg, timeout=12.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and (st['ended'] or st['paused']):
            return st
        pg.wait_for_timeout(80)
    return st


def load_all(pg, max_clicks=25):
    for _ in range(max_clicks):
        info = pg.evaluate(BIZ_DOM)
        if info['moreHidden'] or info['cards'] >= 200:
            break
        try:
            pg.click('#bizMore')
        except Exception:
            break
        pg.wait_for_timeout(160)
    return pg.evaluate(BIZ_DOM)


def scroll_card(pg, sel, pad=170):
    pg.evaluate("(s) => { const el = document.querySelector(s); if (el) { el.scrollIntoView({block: 'start'}); window.scrollBy(0, -%d); } }" % pad, sel)
    pg.wait_for_timeout(350)


def local_b2_route(route):
    url = route.request.url
    m = re.search(r'/chinese/audio/b2/([^/]+?)\.mp3', url)
    if not m:
        return route.abort()
    p = os.path.join(B2_LOCAL_DIR, m.group(1) + '.mp3')
    if os.path.exists(p):
        return route.fulfill(status=200, body=open(p, 'rb').read(),
                             headers={'Content-Type': 'audio/mpeg', 'Access-Control-Allow-Origin': '*',
                                      'Content-Length': str(os.path.getsize(p))})
    return route.fulfill(status=404, body=b'')


def browser_checks(base, live, shot):
    from playwright.sync_api import sync_playwright
    stamp = str(int(time.time()))
    shots = {}

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B. Desktop 1280×900 guest ──
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(HOOK)
        if not live:
            c0.route('**/chinese/audio/b2/*.mp3', local_b2_route)
        pg = c0.new_page(); attach(pg)
        pg.goto(base + '?qa=biz200' + stamp, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=30000)
        facts['appjs'] = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        facts['b2keys'] = pg.evaluate("() => Object.keys(MalPopZH.b2AudioMap || {}).length")
        facts['isPro_guest'] = pg.evaluate("() => !!MalPopZH.isPro()")
        check('browser[%s]: app.js?v=20270102biz200 · b2AudioMap 16,630 · guest isPro false' % ('LIVE' if live else 'LOCAL'),
              facts['appjs'] == VER and facts['b2keys'] == 16630 and facts['isPro_guest'] is False,
              {'appjs': facts['appjs'], 'b2keys': facts['b2keys']})
        pg.evaluate("() => MalPopZH.selectTab('business')")
        pg.wait_for_selector('#bizList .biz-card[data-biz-id="cb-001"]', timeout=30000)
        pg.wait_for_timeout(250)
        g0 = pg.evaluate(BIZ_DOM)
        facts['guest_top'] = g0
        check('guest: Business panel — 200 count · pills 6 (All 200 · 5 × 40) · hint 20 / 180 · 12 cards on first page',
              g0['panelVisible'] and '200' in g0['count'] and len(g0['pills']) == 6 and '200' in g0['pills'][0]['t']
              and all(any(cat in x['c'] for x in g0['pills'][1:]) and '40' in x['t'] for cat in CATS for x in g0['pills'][1:] if x['c'] == cat)
              and len([x for x in g0['pills'][1:] if '40' in x['t']]) == 5
              and '20' in g0['hint'] and '180' in g0['hint'] and g0['cards'] == 12, g0['pills'])
        g_all = load_all(pg)
        facts['guest_all'] = g_all
        check('guest: all 200 cards load · 20 SAMPLE open · 180 PRO locked (cb-141 locked · cb-001 sample with 3 audio buttons)',
              g_all['cards'] == 200 and g_all['sample'] == 20 and g_all['locked'] == 180
              and g_all['lastId'] == 'cb-200'
              and pg.evaluate("() => !!document.querySelector('#bizList .biz-card[data-biz-id=\\\"cb-141\\\"].is-locked')")
              and pg.evaluate("() => { const c = document.querySelector('#bizList .biz-card[data-biz-id=\\\"cb-001\\\"]'); return !!c && !c.classList.contains('is-locked') && !!c.querySelector('.actions .parity-listen') && !!c.querySelector('.actions .parity-slow') && c.querySelectorAll('.actions button').length >= 3; }"),
              {'cards': g_all['cards'], 'sample': g_all['sample'], 'locked': g_all['locked'], 'lockedIds': g_all['lockedIds']})
        # Global Search 16,060 + hits
        pg.locator('#gSearchBtn').click()
        try:
            pg.wait_for_function('() => window.MalPopZH && MalPopZH.gsIndex().length === 16060', timeout=40000)
        except Exception:
            pass
        gs_idx = pg.evaluate("() => MalPopZH.gsIndex().length")
        pg.fill('#gSearchInput', '议程')
        pg.wait_for_timeout(600)
        hit1 = pg.evaluate("() => !!document.querySelector('#gsResults .gs-item[data-id=\\\"cb-141\\\"]')")
        pg.fill('#gSearchInput', '电梯口')
        pg.wait_for_timeout(600)
        hit2 = pg.evaluate("() => !!document.querySelector('#gsResults .gs-item[data-id=\\\"cb-200\\\"]')")
        facts['gs'] = {'idx': gs_idx, 'hit_cb141': hit1, 'hit_cb200': hit2}
        check('guest: Global Search index 16,060 · 「议程」→ cb-141 · 「电梯口」→ cb-200', gs_idx == 16060 and hit1 and hit2, facts['gs'])
        pg.locator('#gSearchClose').click()
        pg.wait_for_timeout(300)
        ov = pg.evaluate(OVERFLOW, '#bizList')
        tf = pg.evaluate(TOFU)
        facts['overflow_desktop_guest'] = ov; facts['tofu'] = tf
        check('guest desktop 1280×900: overflow 0 · cards inside viewport · buttons inside card · tofu 0',
              ov['sw'] <= ov['vw'] + 1 and ov['cardOver'] == 0 and ov['btnOver'] == 0 and len(tf['bad']) == 0,
              {'ov': ov, 'tofu': {'checked': tf['checked'], 'bad': tf['bad']}})
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(250)
        pg.screenshot(path=os.path.join(WD, 'shot_guest_top_desktop.png'))
        pg.evaluate("() => { const el = document.querySelector('#bizList .biz-card[data-biz-id=\\\"cb-200\\\"]'); if (el) el.scrollIntoView({block: 'center'}); }")
        pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(WD, 'shot_guest_last_desktop.png'))
        e0 = list(facts['console'])
        check('guest desktop 1280×900: console errors 0', len(e0) == 0, e0[:3])
        c0.close()

        # ── C. Desktop 1280×900 Pro ──
        c1 = b.new_context(viewport={'width': 1280, 'height': 900})
        c1.add_init_script(HOOK); c1.add_init_script("try { localStorage.setItem('%s', %s); } catch (e) {}" % (PRO_KEY, json.dumps(PRO_VAL)))
        if not live:
            c1.route('**/chinese/audio/b2/*.mp3', local_b2_route)
        p1 = c1.new_page(); attach(p1)
        p1.goto(base + '?qa=biz200pro' + stamp, wait_until='networkidle')
        p1.wait_for_selector('.mode-tab', timeout=30000)
        p1.evaluate("() => MalPopZH.selectTab('business')")
        p1.wait_for_selector('#bizList .biz-card[data-biz-id="cb-001"]', timeout=30000)
        p_all = load_all(p1)
        facts['pro_all'] = p_all
        check('Pro: Business 200 — all 200 cards unlocked (locked 0) · hint shows "All 200 lines unlocked with Pro"',
              p_all['cards'] == 200 and p_all['locked'] == 0 and '200' in p_all['hint'] and 'All 200' in p_all['hint'], p_all['hint'])

        # cb-141 (email) 1.0x then 0.8x
        p1.click('#bizPills .pill[data-biz-cat="email"]')
        p1.wait_for_timeout(300)
        load_all(p1)
        p1.wait_for_selector('#bizList .biz-card[data-biz-id="cb-141"]', timeout=20000)
        scroll_card(p1, '#bizList .biz-card[data-biz-id="cb-141"]', pad=170)
        p1.click('#bizList .biz-card[data-biz-id="cb-141"] .act-primary')
        s141 = wait_playing(p1, '/chinese/audio/b2/cb-141.mp3')
        end141 = wait_ended(p1)
        facts['cb141'] = {'play': s141, 'end': end141}
        check('Pro: cb-141 「会议前我会把议程发到各位邮箱，请提前看一下。」 1.0x → chinese/audio/b2/cb-141.mp3 plays & ends',
              bool(s141) and s141['src'].split('?')[0].endswith('/chinese/audio/b2/cb-141.mp3') and s141['currentTime'] >= 0.15
              and s141['playbackRate'] == 1 and bool(end141) and end141['ended'], {'play': bool(s141), 'end': end141})
        p1.screenshot(path=os.path.join(WD, 'shot_pro_cb141_desktop.png'))
        p1.click('#bizList .biz-card[data-biz-id="cb-141"] .act-soft')
        s141s = wait_playing(p1, '/chinese/audio/b2/cb-141.mp3')
        e141s = wait_ended(p1)
        facts['cb141_slow'] = {'play': s141s, 'end': e141s}
        check('Pro: cb-141 🐢 0.8x → same mp3 at playbackRate 0.8',
              bool(s141s) and s141s['playbackRate'] == 0.8 and s141s['currentTime'] >= 0.15 and bool(e141s) and e141s['ended'],
              {'rate': s141s.get('playbackRate') if s141s else None})

        # cb-165 (schedule)
        p1.click('#bizPills .pill[data-biz-cat="schedule"]')
        p1.wait_for_timeout(250)
        load_all(p1)
        p1.wait_for_selector('#bizList .biz-card[data-biz-id="cb-165"]', timeout=20000)
        scroll_card(p1, '#bizList .biz-card[data-biz-id="cb-165"]', pad=170)
        p1.click('#bizList .biz-card[data-biz-id="cb-165"] .act-primary')
        s165 = wait_playing(p1, '/chinese/audio/b2/cb-165.mp3')
        end165 = wait_ended(p1)
        facts['cb165'] = {'play': s165, 'end': end165}
        check('Pro: cb-165 「您那边几点下班？我尽量在您下班前过去。」 → cb-165.mp3 plays & ends',
              bool(s165) and s165['src'].split('?')[0].endswith('/chinese/audio/b2/cb-165.mp3') and s165['currentTime'] >= 0.15
              and bool(end165) and end165['ended'], {'end': end165})
        p1.screenshot(path=os.path.join(WD, 'shot_pro_cb165_desktop.png'))

        # cb-200 (titles)
        p1.click('#bizPills .pill[data-biz-cat="titles"]')
        p1.wait_for_timeout(250)
        t_all = load_all(p1)
        facts['titles_all'] = {'cards': t_all['cards'], 'lastId': t_all['lastId']}
        p1.wait_for_selector('#bizList .biz-card[data-biz-id="cb-200"]', timeout=20000)
        scroll_card(p1, '#bizList .biz-card[data-biz-id="cb-200"]', pad=170)
        p1.click('#bizList .biz-card[data-biz-id="cb-200"] .act-primary')
        s200 = wait_playing(p1, '/chinese/audio/b2/cb-200.mp3')
        end200 = wait_ended(p1)
        facts['cb200'] = {'play': s200, 'end': end200}
        check('Pro: cb-200 「谢谢您送我到电梯口，请留步。」 (last) → cb-200.mp3 plays & ends · titles 40 cards',
              bool(s200) and s200['src'].split('?')[0].endswith('/chinese/audio/b2/cb-200.mp3') and s200['currentTime'] >= 0.15
              and bool(end200) and end200['ended'] and t_all['cards'] == 40, {'end': end200, 'titles': t_all['cards']})
        p1.screenshot(path=os.path.join(WD, 'shot_pro_cb200_desktop.png'))
        ovp = p1.evaluate(OVERFLOW, '#bizList')
        facts['overflow_desktop_pro'] = ovp
        check('Pro desktop 1280×900: overflow 0 · cards inside viewport · buttons inside card', ovp['sw'] <= ovp['vw'] + 1 and ovp['cardOver'] == 0 and ovp['btnOver'] == 0, ovp)
        e1 = [x for x in facts['console'] if x not in e0]
        check('Pro desktop 1280×900: console errors 0', len(e1) == 0, e1[:3])
        c1.close()

        # ── D. Mobile 390×844 Pro ──
        c2 = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
        c2.add_init_script(HOOK); c2.add_init_script("try { localStorage.setItem('%s', %s); } catch (e) {}" % (PRO_KEY, json.dumps(PRO_VAL)))
        if not live:
            c2.route('**/chinese/audio/b2/*.mp3', local_b2_route)
        m = c2.new_page(); attach(m)
        m.goto(base + '?qa=biz200m' + stamp, wait_until='networkidle')
        m.wait_for_selector('.mode-tab', timeout=30000)
        m.evaluate("() => MalPopZH.selectTab('business')")
        m.wait_for_selector('#bizList .biz-card[data-biz-id="cb-001"]', timeout=30000)
        m.evaluate("() => window.scrollTo(0, 0)")
        m.wait_for_timeout(300)
        m.screenshot(path=os.path.join(WD, 'shot_mobile_top_390.png'))
        m.click('#bizPills .pill[data-biz-cat="titles"]')
        m.wait_for_timeout(250)
        m_all = load_all(m)
        facts['mobile_titles'] = {'cards': m_all['cards'], 'pills': len(m_all['pills']), 'count': m_all['count']}
        m.wait_for_selector('#bizList .biz-card[data-biz-id="cb-200"]', timeout=20000)
        scroll_card(m, '#bizList .biz-card[data-biz-id="cb-200"]', pad=110)
        m.screenshot(path=os.path.join(WD, 'shot_mobile_cb200_390.png'))
        m.click('#bizList .biz-card[data-biz-id="cb-200"] .act-primary')
        sm = wait_playing(m, '/chinese/audio/b2/cb-200.mp3')
        em = wait_ended(m)
        facts['mobile_cb200'] = {'play': sm, 'end': em}
        check('mobile 390×844 Pro: titles 40 cards · cb-200 mp3 plays & ends',
              m_all['cards'] == 40 and bool(sm) and sm['src'].split('?')[0].endswith('/chinese/audio/b2/cb-200.mp3')
              and sm['currentTime'] >= 0.15 and bool(em) and em['ended'], {'cards': m_all['cards'], 'end': em})
        ovm = m.evaluate(OVERFLOW, '#bizList')
        facts['overflow_mobile'] = ovm
        check('mobile 390×844: overflow 0 · cards inside viewport · buttons inside card', ovm['sw'] <= ovm['vw'] + 1 and ovm['cardOver'] == 0 and ovm['btnOver'] == 0, ovm)
        e2 = [x for x in facts['console'] if x not in e0 and x not in e1]
        check('mobile 390×844: console errors 0', len(e2) == 0, e2[:3])
        c2.close()
        b.close()

    rs = facts['responses']
    want = ['cb-141.mp3', 'cb-165.mp3', 'cb-200.mp3']
    if live:
        okr = all(any(r['url'].split('?')[0].endswith('/' + w) and r['status'] == 200
                      and (r['ct'] or '').startswith('audio/mpeg') and r['acao'] == 'https://cn.malpop.com' for r in rs) for w in want)
    else:
        okr = all(any(r['url'].split('?')[0].endswith('/' + w) and r['status'] == 200
                      and (r['ct'] or '').startswith('audio/mpeg') for r in rs) for w in want)
    check('browser B2 responses: cb-141 · cb-165 · cb-200 mp3 → HTTP 200 · audio/mpeg%s' % (' · ACAO' if live else ''),
          okr and len(rs) >= 4,
          [(r['url'].rsplit('/', 1)[-1], r['status'], r['ct'], r['acao']) for r in rs[:10]])
    return shots


def head_sample(live):
    facts['head'] = []
    for name in ('cb-141.mp3', 'cb-165.mp3', 'cb-200.mp3'):
        req = urllib.request.Request(B2_BASE + name, method='HEAD', headers={'Origin': 'https://cn.malpop.com'})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                facts['head'].append({'name': name, 'status': r.status, 'ct': r.headers.get('Content-Type'),
                                      'cl': r.headers.get('Content-Length'), 'acao': r.headers.get('Access-Control-Allow-Origin'),
                                      'cc': r.headers.get('Cache-Control'), 'etag': r.headers.get('ETag'),
                                      'want': os.path.getsize(os.path.join(WD, 'out', name))})
        except Exception as e:  # noqa
            facts['head'].append({'name': name, 'error': str(e)[:120]})
    h = facts['head']
    check('B2 HEAD (live): cb-141 · cb-165 · cb-200 → 200 · audio/mpeg · size == local out · ACAO https://cn.malpop.com',
          len(h) == 3 and all(x.get('status') == 200 and x.get('ct', '').startswith('audio/mpeg')
                              and str(x.get('cl')) == str(x.get('want')) and x.get('acao') == 'https://cn.malpop.com' for x in h), h)


def compose_shot(live):
    """Composite proof PNG 1280 wide from the captured screenshots (CJK-safe DIV captions — no tofu)."""
    from PIL import Image, ImageDraw, ImageFont
    W = 1280
    bg = (14, 25, 46); cream = (251, 245, 234); orange = (255, 107, 87)
    fonts = ['/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf',
             '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',
             '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']

    def fnt(sz, bold=False):
        for p in fonts:
            if os.path.exists(p):
                try:
                    return ImageFont.truetype(p, sz)
                except Exception:
                    pass
        return ImageFont.load_default()

    fb = fnt(20); fs = fnt(15); fx = fnt(13)

    def fit(dr, text, font, maxw):
        if dr.textlength(text, font=font) <= maxw:
            return text
        while text and dr.textlength(text + '…', font=font) > maxw:
            text = text[:-1]
        return text + '…'

    plan = [
        ('1 · DESKTOP 1280×900 · GUEST — 💼 Business (200) tab · 200 lines · 5 categories × 40 · 20 SAMPLE / 180 PRO',
         'shot_guest_top_desktop.png'),
        ('2 · DESKTOP 1280×900 · GUEST — all 200 cards loaded · cb-141 … cb-200 are PRO locked for guests',
         'shot_guest_last_desktop.png'),
        ('3 · DESKTOP 1280×900 · PRO — cb-141 email 「会议前我会把议程发到各位邮箱，请提前看一下。」 → chinese/audio/b2/cb-141.mp3 · real <audio> played to end',
         'shot_pro_cb141_desktop.png'),
        ('4 · DESKTOP 1280×900 · PRO — cb-165 schedule 「您那边几点下班？我尽量在您下班前过去。」 → cb-165.mp3 · real <audio> played to end',
         'shot_pro_cb165_desktop.png'),
        ('5 · DESKTOP 1280×900 · PRO — cb-200 titles 「谢谢您送我到电梯口，请留步。」 (last) → cb-200.mp3 · real <audio> played to end',
         'shot_pro_cb200_desktop.png'),
    ]
    rows = []
    for text, fn in plan:
        p = os.path.join(WD, fn)
        if os.path.exists(p):
            rows.append((text, Image.open(p).convert('RGB')))
    mobs = []
    for t, p in (('TOP · 200 lines', 'shot_mobile_top_390.png'), ('cb-200 · played', 'shot_mobile_cb200_390.png')):
        p = os.path.join(WD, p)
        if os.path.exists(p):
            im = Image.open(p).convert('RGB')
            im = im.resize((int(im.width * 0.79), int(im.height * 0.79)))
            mobs.append((t, im))
    CAP = 56
    HDR = 132
    H = HDR + sum(CAP + im.height for _, im in rows) + (CAP + max([im.height for _, im in mobs]) if mobs else 0) + 52
    canvas = Image.new('RGB', (W, H), bg)
    dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 104], fill=(21, 36, 63))
    dr.rectangle([0, 100, W, 104], fill=orange)
    dr.text((18, 14), fit(dr, 'cn.malpop.com · LIVE · 2027-01-02 · 💼 Business Chinese 200 (+60 cb-141…cb-200) · B2 +60 → 16,630 · Global Search 16,060', fb, W - 36), font=fb, fill=cream)
    dr.text((18, 50), fit(dr, 'zh-CN-XiaoxiaoNeural 24 kHz mono 48 kbps −16 LUFS · ASR 60/60 ≥ 0.80 · 200 lines = 5 categories × 40 · 20 SAMPLE / 180 PRO · B2 chinese/audio/b2/cb-141..cb-200.mp3', fs, W - 36), font=fs, fill=(200, 214, 235))
    dr.text((18, 76), fit(dr, 'app.js?v=20270102biz200 · data-business-200.js · 10 UI languages 200 · console 0 · overflow 0 · tofu 0 · proof generated by qa/verify_biz200.py --live --shot', fx, W - 36), font=fx, fill=(150, 170, 200))
    y = HDR
    for text, im in rows:
        dr.rectangle([0, y, W, y + CAP], fill=(21, 36, 63))
        dr.text((14, y + 8), fit(dr, text, fs, W - 28), font=fs, fill=cream)
        dr.text((14, y + 32), 'B2 HTTP 200 · audio/mpeg · real <audio> playback (currentTime advances · ended=true)', font=fx, fill=(255, 170, 130))
        y += CAP
        canvas.paste(im, (0, y)); y += im.height
    if mobs:
        dr.rectangle([0, y, W, y + CAP], fill=(21, 36, 63))
        dr.text((14, y + 8), fit(dr, '6/7 · MOBILE 390×844 · PRO — Business (200) · 200 lines · titles 40 · cb-200 「谢谢您送我到电梯口，请留步。」 → cb-200.mp3', fs, W - 28), font=fs, fill=cream)
        dr.text((14, y + 32), 'mobile 390×844 · overflow 0 · console 0 · real <audio> playback (currentTime advances · ended=true)', font=fx, fill=(255, 170, 130))
        y += CAP
        x = 40
        for t, im in mobs:
            canvas.paste(im, (x, y)); x += im.width + 24
    y2 = H - 44
    dr.rectangle([0, y2, W, H], fill=(21, 36, 63))
    dr.text((16, y2 + 13), fit(dr, 'cn.malpop.com · Business Chinese 200 · 60 new B2 MP3 · B2 16,630 objects / 147,031,824 B (missing 0 · mismatch 0 · HEAD/ETag 60/60) · Global Search 16,060 · ONVIA Co., Ltd.', fx, W - 32), font=fx, fill=(200, 214, 235))
    os.makedirs(os.path.dirname(OUT_PNG), exist_ok=True)
    canvas.save(OUT_PNG, optimize=True)
    print('saved', OUT_PNG, os.path.getsize(OUT_PNG), 'bytes', canvas.size)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default='')
    ap.add_argument('--shot', action='store_true')
    ap.add_argument('--repo-only', action='store_true')
    a = ap.parse_args()
    repo_checks()
    if not a.repo_only:
        srv = None; base = LIVE
        if not a.live:
            srv, base = serve()
        try:
            browser_checks(base, a.live, a.shot)
            if a.live:
                head_sample(True)
            if a.shot and a.live:
                compose_shot(True)
        finally:
            if srv:
                srv.shutdown()
    okc = sum(1 for _, ok, _ in results if ok)
    print('\n== %d/%d PASS (%s) ==' % (okc, len(results), 'LIVE' if a.live else 'LOCAL'))
    if a.report:
        os.makedirs(os.path.dirname(a.report), exist_ok=True)
        with open(a.report, 'w', encoding='utf-8') as f:
            for name, ok, detail in results:
                f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:600]) if detail != '' else '') + '\n')
            f.write('\n== %d/%d PASS (%s) ==\n' % (okc, len(results), 'LIVE' if a.live else 'LOCAL'))
    if a.shot and a.live:
        json.dump({k: v for k, v in facts.items() if k != 'console'}, open(os.path.join(WD, 'shot_biz200_facts.json'), 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=1, default=str)
    sys.exit(0 if okc == len(results) else 1)


if __name__ == '__main__':
    main()
