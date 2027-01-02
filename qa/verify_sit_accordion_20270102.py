#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🧳 MalPop (jp · cn · Wave 5) — Travel Survival v3.0 · 검색창 + 1줄 카테고리 아코디언 UX (2027-01-02)

  A. static
     · sit-accordion.js · sit-accordion.css 존재 · index.html 이 css/js?v=20270102acc1 로드
     · SITE_GROUPS: 이 사이트의 기존 상황 카테고리를 100% 한 번씩 (중복 0 · 누락 0) → 8개 묶음 (+ ⭐ 저장됨 행)
     · 11개 UI 언어(ko·ja·zh·es·vi·th·fr·de·id·pt·en) 그룹명·1줄 요약·검색결과·빈 결과 문구 모두 존재 (하드코딩 0)
     · 11개 UI 언어 카테고리 이름 100% 번역 (데이터 name + CAT_NAME_EXTRA) — 비영어 UI 에서 영어 폴백 0
     · 검색 haystack: jp=일본어(it.jp)+가나·로마자 / cn=한자(it.hanzi)+병음(it.pinyin) + 뜻·팁 전 언어 + 카테고리명
     · index.html: #sitSearchInput(placeholder data-i18n-ph=survSearch) · #sitSearchClear · #sitAccordion · #sitSearchPanel
                   · 🎟️ Klook · 🚨 긴급번호 · 🖼️ 비상 배경화면 · 🎧 핸즈프리 · 제휴 안내 유지 · 옛 #survList/#survPills 제거
     · app.js: renderSurv → MalPopSitAcc.render 위임 · survival/_survCard/_savedCount 공개 · gsJump 훅
     · B2_AUDIO_MAP · audio/ · audio/b2_map.json 무변경 (git diff) · 타사 이름 0건
  B. Playwright LOCAL(로컬 http) / --live(https://<site>.malpop.com/)
     · 390×844 모바일 · 1280×800 데스크톱 · 검색창 + 카테고리 9줄(8+⭐) 전부 보임 · 기본 전체 접힘
     · 접힘 높이(전 → 후, −55~68%) · 펼침(1개만) → 하위 상황 칩 → 카드 12 → 더 보기 24 → 접힘
     · 검색 즉시 결과(원어/로마자/병음/뜻/카테고리명) · 상황 칩 점프 · 빈 결과 · × 지우기 · 더 보기
     · UI 언어 전환: 그룹명·칩·placeholder·빈 결과 모두 해당 언어 (영어 혼입 0)
     · ⭐ 저장 → 저장됨 행 · PRO 잠금 모달 · 🔊 재생 · 🎧 핸즈프리(하위 상황과 동기화) · WHY 3칩 · Commute · 문화·금기 · ↑ 맨 위로
     · jp: 일본어 고저 악센트(Pitch accent 100) 보존 · cn: 화살표 성조(→↗∨↘) 보존 · 🔍 통합검색 → 문장 점프(jp)
     · 콘솔 에러 0 · 가로 오버플로 0

usage: python3 qa/verify_sit_accordion_20270102.py [--live] [--out FILE] [--shots DIR]
"""
import functools, hashlib, http.server, json, os, re, socketserver, subprocess, sys, threading, time, urllib.request

os.environ.setdefault('LD_LIBRARY_PATH', '/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu')
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
SITE = open(os.path.join(REPO, 'CNAME')).read().strip().split('.')[0] if os.path.exists(os.path.join(REPO, 'CNAME')) else 'jp'
LIVE = '--live' in sys.argv
WORK = '/workspace/work-sit-accordion-wave5'
os.makedirs(WORK, exist_ok=True)
OUT = os.path.join(WORK, 'qa_acc_%s_%s.json' % (SITE, 'live' if LIVE else 'local'))
SHOTS = os.path.join(WORK, 'shots_%s_%s' % (SITE, 'live' if LIVE else 'local'))
for i, a in enumerate(sys.argv):
    if a == '--out' and i + 1 < len(sys.argv): OUT = sys.argv[i + 1]
    if a == '--shots' and i + 1 < len(sys.argv): SHOTS = sys.argv[i + 1]
os.makedirs(SHOTS, exist_ok=True)

VER_JS = 'sit-accordion.js?v=20270102acc1'
VER_CSS = 'sit-accordion.css?v=20270102acc1'
LANGS11 = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt', 'en']
UI_KEYS = ['all', 'catAria', 'searchAria', 'chipsAria', 'panelAria', 'resTitle', 'resCount', 'resCatsAria',
           'emptyTitle', 'emptyBody', 'resNone', 'savedName', 'savedSub', 'moreBtn', 'emptySaved', 'emptyCat']

CFG = {
    'jp': {'api': 'MalPopJP', 'locale': 'en-US', 'lang': 'en', 'total': 3000, 'cats': 29,
           'before': {'390x844': 6861, '1280x800': 4870},
           'counts': [50, 449, 502, 250, 400, 399, 400, 550],
           'first': {'ko': '출발·공항·입국', 'zh': '出發·機場·入境', 'es': 'Salida, aeropuerto e inmigración'},
           'es_chip': 'Ramen y restaurantes',
           'langs': ['zh', 'ko', 'es'],
           'search_term': 'hotel',
           'app_ver': 'app.js?v=20270102p0sample4',
           'kept': ['class="klook-bar"', 'id="emgBar"', 'id="wlCard"', 'class="klook-note"'],
           'kept_boxes': ['emgBar', 'wlCard'],
           'hf_kind': 'api', 'hf_btn': None,
           'star_sel': '.star-btn:not(.srs-btn)',
           'gsearch': 'globalSearchBtn',
           'order': ['id="panel-survival"', 'class="sit-search"', 'id="sitAccordion"', 'id="sitSearchPanel"', 'class="klook-note"'],
           'leak_allow': {'zh': {'ATM', 'OK'}, 'ko': {'ATM'}},
           'pitch': True, 'arrows': False, 'openitem': True,
           'native_terms': ['トイレ', 'toire', '화장실'],   # 일본어 원문 · 로마자 · 한국어 뜻
           'cats_expected': ['conv', 'dining', 'train', 'shop', 'hotel', 'emg', 'airport', 'clinic', 'reserve',
                             'disaster', 'delivery', 'bank', 'gomi', 'onsen', 'salon', 'police', 'mobile', 'izakaya',
                             'moving', 'beach', 'takeout', 'homefix', 'office', 'pets', 'ticket', 'onlineshop',
                             'cityhall', 'gym', 'camp']},
    'cn': {'api': 'MalPopZH', 'locale': 'en-US', 'lang': 'en', 'total': 3000, 'cats': 28,
           'before': {'390x844': 6729, '1280x800': 4730},
           'counts': [125, 325, 450, 225, 325, 350, 600, 600],
           'first': {'ko': '출발·공항·탑승', 'ja': '出発・空港・搭乗', 'es': 'Salida, aeropuerto y vuelos'},
           'es_chip': 'Comida y pedidos',
           'langs': ['ja', 'ko', 'es'],
           'search_term': 'hotel',
           'app_ver': 'app.js?v=20270102p0sample4',
           'kept': ['id="emergBar"', 'id="wallCard"', 'id="klookBanner"', 'data-hf-start="survival"', 'id="survAffiliate"'],
           'emg': 'emergBar', 'wall': 'wallCard',
           'kept_boxes': ['emergBar', 'wallCard', 'klookBanner'],
           'hf_kind': 'btn', 'hf_btn': '#panel-survival [data-hf-start="survival"]',
           'star_sel': '.star-btn',
           'gsearch': 'gSearchBtn',
           'order': ['id="panel-survival"', 'class="sit-search"', 'id="sitAccordion"', 'id="sitSearchPanel"', 'class="sit-hf"', 'id="survAffiliate"'],
           'leak_allow': {'ja': {'SIM', 'WeChat'}, 'ko': set()},
           'pitch': False, 'arrows': True, 'openitem': False,
           'native_terms': ['菜单', 'caidan', '메뉴'],      # 한자 원문 · 병음 · 한국어 뜻
           'cats_expected': ['food', 'taxi', 'shop', 'hotel', 'cafe', 'emg', 'airport', 'hospital', 'bank', 'police',
                             'ticket', 'mobile', 'post', 'salon', 'laundry', 'train', 'night', 'rent', 'beach',
                             'delivery', 'office', 'social', 'pet', 'camp', 'cinema', 'spa', 'family', 'gym']},
}[SITE]
API = CFG['api']
result = {'run': 'live' if LIVE else 'local', 'site': SITE, 'checks': [], 'facts': {}, 'console': [], 'pageerrors': []}


def check(name, ok, detail=None):
    ok = bool(ok)
    result['checks'].append({'name': name, 'ok': ok, 'detail': detail})
    print(('PASS ' if ok else 'FAIL ') + name + ('' if detail is None else '  ' + str(detail)[:190]), flush=True)
    return ok


def read(p):
    return open(p, encoding='utf-8').read()


def js_data(src, varname):
    m = re.search(r'var ' + re.escape(varname) + r' = (\{.*?\});\n', src, re.S)
    assert m, varname
    return json.loads(m.group(1))


# ───────────── A. static ─────────────
def static_checks():
    js_p = os.path.join(REPO, 'sit-accordion.js')
    css_p = os.path.join(REPO, 'sit-accordion.css')
    check('static.files.exist', os.path.exists(js_p) and os.path.exists(css_p))
    js = read(js_p); css = read(css_p)
    idx = read(os.path.join(REPO, 'index.html'))
    app = read(os.path.join(REPO, 'app.js'))

    sg = js_data(js, 'SITE_GROUPS')
    gt = js_data(js, 'GROUP_TEXT_ALL')
    ui = js_data(js, 'UI')
    catx = js_data(js, 'CAT_NAME_EXTRA')
    groups = sg[SITE]
    keys = [g['key'] for g in groups]
    all_cats = [c for g in groups for c in g['cats']]
    check('static.groups.8', len(groups) == 8 and len(set(keys)) == 8 and keys == ['arrive', 'stay', 'food', 'move', 'shop', 'help', 'fun', 'daily'], keys)
    check('static.groups.cats_covered_once', len(all_cats) == len(set(all_cats)) == len(CFG['cats_expected'])
          and set(all_cats) == set(CFG['cats_expected']), [len(all_cats), len(set(all_cats)), len(CFG['cats_expected'])])

    miss = []
    for l in LANGS11:
        if l not in gt.get(SITE, {}): miss.append('%s:site' % l); continue
        for k in keys:
            row = gt[SITE][l].get(k)
            if not row or len(row) != 2 or not row[0] or not row[1]: miss.append('%s:%s' % (l, k))
        for k in UI_KEYS:
            if not ui.get(l, {}).get(k): miss.append('%s:ui.%s' % (l, k))
    check('static.i18n.11langs.complete', not miss, miss[:8])
    bad = [l + ':' + k for l in LANGS11 for k in keys if not str(gt[SITE][l][k][1]).endswith('…')]
    check('static.i18n.subs_ellipsis', not bad, bad[:5])
    same = [k for k in ['all', 'chipsAria', 'resTitle', 'resCount', 'emptyTitle', 'emptyBody', 'savedSub'] if ui['ko'][k] == ui['ja'][k]]
    check('static.i18n.ko_ne_ja', not same, same)
    names_by_lang = {l: gt[SITE][l]['arrive'][0] for l in LANGS11}
    check('static.i18n.names_distinct', len(set(names_by_lang.values())) >= 10, names_by_lang)

    # 11개 UI 언어 그룹 요약이 서로 다른 문장인지 (복사 방지) — food 요약 앞 12자 기준
    subs_by_lang = {l: gt[SITE][l]['food'][1][:12] for l in LANGS11}
    check('static.i18n.subs_distinct', len(set(subs_by_lang.values())) >= 10, len(set(subs_by_lang.values())))

    # 카테고리 이름 11개 언어 100% 번역 (데이터 name + CAT_NAME_EXTRA) — 영어 폴백 0
    lack = []
    for cid in CFG['cats_expected']:
        ex = catx.get(cid, {})
        # 사이트 데이터의 카테고리 이름은 app.js 안의 survival 데이터에서 오므로, 여기서는 CAT_NAME_EXTRA 가
        # 비어 있지 않은 언어만 검사한다 (데이터 보유 언어는 아래 dynamic 칩 검사에서 실측).
        for l in LANGS11:
            if l in ex and not str(ex[l]).strip(): lack.append('%s:%s(empty)' % (cid, l))
    check('static.catname_extra.nonempty', not lack, lack[:6])
    # 데이터에 없는 언어를 CAT_NAME_EXTRA 가 정확히 채웠는지: 사이트 데이터 카테고리 이름 키를 직접 읽는다
    data_cats = site_category_names()
    lack2 = []
    for cid, nm in data_cats.items():
        for l in LANGS11:
            if not (nm.get(l) or catx.get(cid, {}).get(l)):
                lack2.append('%s:%s' % (cid, l))
    check('static.catname.11langs.covered', not lack2 and len(data_cats) == CFG['cats'], lack2[:10])

    check('static.js.api', all(x in js for x in ['function renderSearch(', 'function renderPanel(', 'function buildItem(',
                                                  'function syncState(', 'function initSearchInput(', 'window.MalPopSitAcc =']))
    check('static.js.site', ("var SITE = '%s';" % SITE) in js and ('window.%s;' % API) in js)
    check('static.js.catmap_shape', 'd.cats || d.categories' in js)
    src_token = 'it.jp || ' if SITE == 'jp' else 'it.hanzi || '
    check('static.js.itemhay_source', src_token in js and "k === 'packId'" in js and 'it.tip' in js)
    check('static.css.tokens', all(x in css for x in ['var(--card)', 'var(--ink)', 'var(--line)', 'var(--sand)', 'grid-template-rows:0fr',
                                                      'grid-template-rows:1fr', 'text-overflow:ellipsis']))
    check('static.css.accordion', '#sitAccordion' in css and '.sit-item.open > .sit-panel{grid-template-rows:1fr}' in css)
    check('static.css.mobile_compact', '@media (max-width:600px){.sit-row{min-height:48px' in css)

    # index.html
    check('static.index.css_js', VER_CSS in idx and VER_JS in idx and 'commute.js?v=20270102cm1' in idx)
    check('static.index.search_box', 'id="sitSearchInput"' in idx and 'id="sitSearchClear"' in idx and 'data-i18n-ph="survSearch"' in idx)
    check('static.index.accordion', 'id="sitAccordion"' in idx and 'id="sitSearchPanel"' in idx)
    check('static.index.old_list_removed', 'id="survList"' not in idx and 'id="survPills"' not in idx and 'id="survSearch"' not in idx
          and 'id="survMore"' not in idx and 'id="survBanner"' not in idx and 'id="survCount"' not in idx)
    check('static.index.kept', all(x in idx for x in CFG['kept']), [x for x in CFG['kept'] if x not in idx])
    order = [idx.find(x) for x in CFG['order']]
    check('static.index.order', all(x > 0 for x in order) and order == sorted(order), order)
    if SITE == 'cn':
        check('static.index.hf_once', idx.count('data-hf-start="survival"') == 1)
    else:
        check('static.index.quest_hf', 'id="questBar"' in idx and 'pitch.css' in idx)

    # app.js
    check('static.app.delegate', 'window.MalPopSitAcc.render()' in app)
    check('static.app.exports', 'survival: survival' in app and '_survCard: survCard' in app and '_savedCount: savedCount' in app)
    if SITE == 'jp':
        check('static.app.hook', 'MalPopSitAcc.openItem' in app and 'function renderSurv() {' in app and 't: t,' in app)
    else:
        check('static.app.hook', 'MalPopSitAcc.reset()' in app and 'function renderSurv() {' in app)

    # B2_AUDIO_MAP · audio/ 무변경 (git)
    r = subprocess.run(['git', '-C', REPO, 'diff', '-U0', 'HEAD', '--', 'app.js'], capture_output=True, text=True)
    touched = [l for l in r.stdout.split('\n') if (l.startswith('+') or l.startswith('-')) and not l.startswith('+++') and not l.startswith('---')]
    check('static.audio_map_untouched', not any(('B2_AUDIO_MAP' in l or 'B2_AUDIO_BASE' in l or 'b2AudioMap' in l or 'b2AudioBase' in l) for l in touched), len(touched))
    r2 = subprocess.run(['git', '-C', REPO, 'diff', '--name-only', 'HEAD', '--', 'audio/'], capture_output=True, text=True)
    check('static.audio_dir_untouched', not r2.stdout.strip(), r2.stdout.strip()[:80])
    check('static.app_version_same', CFG['app_ver'] in idx)

    banned = ['Duolingo', '듀오링고', 'Babbel', 'Rosetta', 'Busuu', 'Memrise', 'Quizlet', '카카오', 'Kakao']
    hit = [(f, b) for f in ['sit-accordion.js', 'sit-accordion.css'] for b in banned if b in read(os.path.join(REPO, f))]
    check('static.banned_names.0', not hit, hit[:5])


def site_category_names():
    """카테고리 id → {lang: name} — app.js 의 survival 데이터(파일들)에서 직접 읽는다."""
    import glob
    out = {}
    var = 'MALPOP_JP_SURVIVAL' if SITE == 'jp' else 'MALPOP_ZH_SURVIVAL'
    dec = json.JSONDecoder()
    for fn in sorted(glob.glob(os.path.join(REPO, 'data-survival*.js'))):
        s = read(fn)
        objs = []
        m = re.search(r'window\.%s\s*=\s*\{' % var, s)
        if m:
            try: objs.append(dec.raw_decode(s, m.end() - 1)[0])
            except Exception: pass
        for m in re.finditer(r'window\.%s_PACKS\.push\(' % var, s):
            try: objs.append(dec.raw_decode(s, m.end())[0])
            except Exception: pass
        for o in objs:
            for c in o.get('categories', []) or []:
                if c.get('id') and c['id'] not in out:
                    out[c['id']] = c.get('name') or {}
    return out


# ───────────── local server ─────────────
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def serve_local():
    handler = functools.partial(Quiet, directory=REPO)
    srv = socketserver.TCPServer(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/index.html' % port


HOOK = """
(() => {
  window.__speaks = []; window.__plays = [];
  try {
    const orig = window.speechSynthesis && window.speechSynthesis.speak;
    if (window.speechSynthesis && orig) window.speechSynthesis.speak = function (u) { window.__speaks.push(String(u && u.text || '')); return orig.apply(this, arguments); };
  } catch (e) {}
  try {
    const op = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { try { window.__plays.push({ src: String(this.src || this.currentSrc || ''), rate: Number(this.playbackRate || 1) }); } catch (e) {} return op.apply(this, arguments); };
  } catch (e) {}
})();
"""

WAIT_LOADED = "() => { const s = window.%s.survival(); return s ? s.items.length : 0; }"


def wait_survival(pg, want=3000, tries=60):
    for _ in range(tries):
        try:
            n = pg.evaluate(WAIT_LOADED % API)
            if n >= want: return n
        except Exception:
            pass
        pg.wait_for_timeout(500)
    return 0


STICKY_JS = """() => { const bar = document.querySelector('.tabs-wrap'); if (!bar) return 0;
  try { const cs = getComputedStyle(bar); if (cs.position !== 'sticky' && cs.position !== 'fixed') return 0;
    if (bar.classList.contains('is-hidden')) return 0; const r = bar.getBoundingClientRect(); if (r.bottom <= 0) return 0;
    if (cs.position === 'sticky' && r.top > 0) return 0; return Math.round(r.bottom); } catch (e) { return 0; } }"""


# ───────────── B. Playwright ─────────────
def run_playwright(base):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--autoplay-policy=no-user-gesture-required'])
        # ───────── mobile 390×844 ─────────
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, locale=CFG['locale'])
        ctx.add_init_script(HOOK)
        pg = ctx.new_page(); errs = []
        pg.on('console', lambda m: (errs.append(m.text), result['console'].append(m.text)) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: (errs.append(str(e)), result['pageerrors'].append(str(e))))
        pg.goto(base, wait_until='domcontentloaded', timeout=60000)
        pg.wait_for_timeout(1200 if not LIVE else 2200)
        pg.evaluate("window.%s.selectTab('survival')" % API)
        loaded = wait_survival(pg, CFG['total'])
        pg.wait_for_timeout(900)
        result['facts']['loaded_items'] = loaded

        f = pg.evaluate("""() => {
          const acc = document.getElementById('sitAccordion');
          const items = [...acc.querySelectorAll('.sit-item')];
          const rows = items.map(i => i.querySelector('.sit-row'));
          const inp = document.getElementById('sitSearchInput');
          const s = window.%s.survival();
          return {
            total: s.items.length, cats: (s.cats || s.categories || []).length,
            docH: document.documentElement.scrollHeight, vh: innerHeight,
            items: items.length, keys: items.map(i => i.dataset.group),
            names: items.map(i => i.querySelector('.sit-name').textContent),
            subs: items.map(i => i.querySelector('.sit-sub').textContent),
            ns: items.map(i => parseInt(i.querySelector('.sit-n').textContent.replace(/,/g, ''), 10)),
            open: document.querySelectorAll('.sit-item.open').length,
            cards: document.querySelectorAll('#panel-survival .surv-card').length,
            rowHs: rows.map(r => Math.round(r.getBoundingClientRect().height)),
            accH: Math.round(acc.getBoundingClientRect().height),
            ph: inp ? inp.placeholder : '', phApi: window.%s.t('survSearch'),
            clearHidden: document.getElementById('sitSearchClear').hidden,
            lang: window.%s.state.lang,
            overflowX: document.documentElement.scrollWidth - innerWidth,
            site: window.MalPopSitAcc.site
          };
        }""" % (API, API, API))
        result['facts']['m.collapsed'] = f
        check('pw.m.site', f['site'] == SITE, f['site'])
        check('pw.m.total', f['total'] == CFG['total'] and f['cats'] == CFG['cats'], (f['total'], f['cats']))
        check('pw.m.rows9_collapsed', f['items'] == 9 and f['keys'][:8] == ['arrive', 'stay', 'food', 'move', 'shop', 'help', 'fun', 'daily']
              and f['keys'][8] == '__saved' and f['open'] == 0 and f['cards'] == 0, f['keys'])
        check('pw.m.group_counts', f['ns'][:8] == CFG['counts'] and sum(f['ns'][:8]) == CFG['total'] and f['ns'][8] == 0, f['ns'])
        check('pw.m.rows_single_line', all(h <= 58 for h in f['rowHs']) and min(f['rowHs']) >= 44, f['rowHs'])
        check('pw.m.subs_ellipsis', all(s.endswith('…') and len(s) >= 8 for s in f['subs']), f['subs'][:3])
        check('pw.m.names_en', f['names'][0] == 'Departure, airport & immigration' or f['names'][0] == 'Departure, airport & flights', f['names'][0])
        check('pw.m.placeholder_i18n', bool(f['ph']) and f['ph'] == f['phApi'], (f['ph'], f['phApi']))
        check('pw.m.lang_default', f['lang'] == CFG['lang'], f['lang'])
        check('pw.m.no_overflow_x', f['overflowX'] == 0, f['overflowX'])
        before = CFG['before']['390x844']
        result['facts']['m.before_docH'] = before
        pct = 100 * (1 - f['docH'] / before)
        result['facts']['m.pct'] = round(pct, 1)
        check('pw.m.docH.compressed_55_68', 55.0 <= pct <= 68.0, '%d -> %d (-%.1f%%)' % (before, f['docH'], pct))
        pg.screenshot(path=os.path.join(SHOTS, 'collapsed_m390.png'))

        # 첫 화면: 검색창 + 9줄 전부 (스티키 탭바 고려해 검색창을 화면 상단에)
        pg.evaluate("""() => { const inp = document.getElementById('sitSearchInput');
          const bar = document.querySelector('.tabs-wrap'); let bt = 0;
          if (bar) { const cs = getComputedStyle(bar); if ((cs.position === 'sticky' || cs.position === 'fixed') && !bar.classList.contains('is-hidden')) { const r = bar.getBoundingClientRect(); if (r.top <= 0) bt = Math.max(0, r.bottom); } }
          window.scrollTo(0, Math.max(0, scrollY + inp.getBoundingClientRect().top - bt - 10)); }""")
        pg.wait_for_timeout(600)
        vis = pg.evaluate("""() => { const rows = [...document.querySelectorAll('#sitAccordion .sit-row')]; const vh = innerHeight;
          const bar = document.querySelector('.tabs-wrap'); const bt = Math.max(0, bar.getBoundingClientRect().bottom);
          return { vis: rows.filter(r => { const b = r.getBoundingClientRect(); return b.top >= bt - 2 && b.bottom <= vh + 1; }).length,
                   inpVis: (() => { const i = document.getElementById('sitSearchInput'); const r = i.getBoundingClientRect(); return r.top >= 0 && r.bottom <= vh; })() }; }""")
        result['facts']['m.firstscreen'] = vis
        check('pw.m.firstscreen.search+rows9', vis['vis'] >= 9 and vis['inpVis'], vis)
        pg.screenshot(path=os.path.join(SHOTS, 'collapsed_m390_screen.png'))

        # 모바일 스크롤 UX 유지: ↑ 맨 위로
        pg.evaluate("window.scrollTo(0, 900)"); pg.wait_for_timeout(700)
        st = pg.evaluate("() => { const t = document.getElementById('stTop') || document.getElementById('toTop'); return { id: t ? t.id : null, exists: !!t, show: !!(t && t.classList.contains('show')) }; }")
        check('pw.m.scrollux.to_top', st['exists'] and st['show'], st)
        pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(400)

        # 펼침 (하위 상황 4개 그룹 = food)
        grp = 'food'
        pg.locator('#sitAccordion .sit-item[data-group="%s"] .sit-row' % grp).scroll_into_view_if_needed()
        pg.wait_for_timeout(200)
        pg.locator('#sitAccordion .sit-item[data-group="%s"] .sit-row' % grp).click()
        pg.wait_for_timeout(900)
        o = pg.evaluate("""() => { const it = document.querySelector('#sitAccordion .sit-item[data-group="food"]');
          const pn = it.querySelector('.sit-panel'); const pin = it.querySelector('.sit-panel-in');
          return { open: document.querySelectorAll('.sit-item.open').length, aria: it.querySelector('.sit-row').getAttribute('aria-expanded'),
            inert: pn.inert, vis: getComputedStyle(pin).visibility, cards: it.querySelectorAll('.surv-card').length,
            chips: [...it.querySelectorAll('.sit-chip')].map(c => c.textContent.trim()),
            chipOn: it.querySelector('.sit-chip.on') ? it.querySelector('.sit-chip.on').textContent.trim() : '',
            more: it.querySelector('.sit-more') ? it.querySelector('.sit-more').textContent : '',
            st: window.MalPopSitAcc.getState(), survCat: window.%s.state.survCat,
            overflowX: document.documentElement.scrollWidth - innerWidth }; }""" % API)
        result['facts']['m.open_food'] = o
        check('pw.m.open.one_only', o['open'] == 1 and o['aria'] == 'true' and o['inert'] is False and o['vis'] == 'visible', o['aria'])
        check('pw.m.open.cards12', o['cards'] == 12, o['cards'])
        check('pw.m.open.chips', len(o['chips']) == 5 and o['chipOn'] == o['chips'][0], o['chips'])
        check('pw.m.open.more', o['more'] != '' and re.search(r'\d', o['more']) is not None, o['more'])
        check('pw.m.open.no_overflow_x', o['overflowX'] == 0, o['overflowX'])
        pg.evaluate("""() => { const it = document.querySelector('#sitAccordion .sit-item.open'); if (!it) return;
          const bar = document.querySelector('.tabs-wrap'); let bt = 0;
          if (bar) { const cs = getComputedStyle(bar); if ((cs.position === 'sticky' || cs.position === 'fixed') && !bar.classList.contains('is-hidden')) { const r = bar.getBoundingClientRect(); if (r.top <= 0) bt = Math.max(0, r.bottom); } }
          window.scrollTo(0, Math.max(0, it.getBoundingClientRect().top + scrollY - bt - 8)); }""")
        pg.wait_for_timeout(500)
        pg.screenshot(path=os.path.join(SHOTS, 'open_m390.png'))

        # 하위 상황 칩 전환
        chip2 = pg.evaluate("""() => { const c = document.querySelectorAll('#sitAccordion .sit-item.open .sit-chip')[1]; return c ? { tag: c.getAttribute('data-tag'), n: parseInt(c.querySelector('.sit-chip-n').textContent.replace(/,/g, ''), 10) } : null; }""")
        pg.locator('#sitAccordion .sit-item.open .sit-chip').nth(1).click()
        pg.wait_for_timeout(700)
        o2 = pg.evaluate("""() => ({ cards: document.querySelectorAll('#sitAccordion .sit-item.open .surv-card').length,
          chipOn: document.querySelector('#sitAccordion .sit-item.open .sit-chip.on').getAttribute('data-tag'),
          st: window.MalPopSitAcc.getState(), survCat: window.%s.state.survCat })""" % API)
        o2['chipTag'] = chip2['tag']
        check('pw.m.chip.filter', o2['chipOn'] == chip2['tag'] and o2['cards'] == min(12, chip2['n']) and o2['st']['sub'] == chip2['tag']
              and o2['survCat'] == chip2['tag'], (o2, chip2))

        # 전체 칩 → 더 보기 24장
        pg.locator('#sitAccordion .sit-item.open .sit-chip').nth(0).click(); pg.wait_for_timeout(600)
        pg.locator('#sitAccordion .sit-item.open .sit-more').click(); pg.wait_for_timeout(700)
        n24 = pg.evaluate("""() => ({ cards: document.querySelectorAll('#sitAccordion .sit-item.open .surv-card').length,
          pages: window.MalPopSitAcc.getState().pages, more: document.querySelector('#sitAccordion .sit-item.open .sit-more') ? document.querySelector('#sitAccordion .sit-item.open .sit-more').textContent : '',
          survCat: window.%s.state.survCat })""" % API)
        check('pw.m.more.24', n24['cards'] == 24 and n24['pages'] == 2 and n24['survCat'] == 'all', n24)

        # 다른 그룹 열면 기존 닫힘
        pg.locator('#sitAccordion .sit-item[data-group="stay"] .sit-row').click(); pg.wait_for_timeout(800)
        o3 = pg.evaluate("""() => ({ open: [...document.querySelectorAll('.sit-item.open')].map(i => i.dataset.group),
          foodInert: document.querySelector('#sitAccordion .sit-item[data-group="food"] .sit-panel').inert,
          cards: document.querySelectorAll('#sitAccordion .sit-item.open .surv-card').length,
          st: window.MalPopSitAcc.getState() })""")
        check('pw.m.accordion.exclusive', o3['open'] == ['stay'] and o3['foodInert'] is True and o3['cards'] == 12 and o3['st']['pages'] == 1, o3)

        # 접힘
        pg.locator('#sitAccordion .sit-item.open .sit-row').click(); pg.wait_for_timeout(700)
        o4 = pg.evaluate("""() => ({ open: document.querySelectorAll('.sit-item.open').length, accH: Math.round(document.getElementById('sitAccordion').getBoundingClientRect().height),
          st: window.MalPopSitAcc.getState(), survCat: window.%s.state.survCat })""" % API)
        check('pw.m.collapse.back', o4['open'] == 0 and o4['accH'] <= 48 * 9 + 24 and o4['st']['open'] is None and o4['survCat'] == 'all', o4)

        # 검색 (영어 단어 → 카테고리명 + 문장 매칭)
        ST = CFG['search_term']
        pg.evaluate("window.scrollTo(0, document.getElementById('sitSearchInput').getBoundingClientRect().top + scrollY - 20)"); pg.wait_for_timeout(300)
        pg.fill('#sitSearchInput', ST); pg.wait_for_timeout(1000)
        s = pg.evaluate("""() => ({ accHidden: document.getElementById('sitAccordion').hidden, panelShown: !document.getElementById('sitSearchPanel').hidden,
          head: document.querySelector('.sit-res-head b') ? document.querySelector('.sit-res-head b').textContent : '',
          n: document.querySelector('.sit-res-n') ? document.querySelector('.sit-res-n').textContent : '',
          cats: [...document.querySelectorAll('#sitSearchPanel .sit-chip')].map(c => c.textContent.trim()),
          cards: document.querySelectorAll('#sitSearchPanel .surv-card').length,
          more: document.querySelector('#sitSearchPanel .sit-more') ? document.querySelector('#sitSearchPanel .sit-more').textContent : '',
          clearShown: !document.getElementById('sitSearchClear').hidden, st: window.MalPopSitAcc.getState(),
          overflowX: document.documentElement.scrollWidth - innerWidth })""")
        result['facts']['m.search_hotel'] = s
        check('pw.m.search.instant', s['accHidden'] and s['panelShown'] and ST.lower() in s['head'].lower() and s['cards'] == 12 and len(s['cats']) >= 1 and s['clearShown'], (s['head'], s['n'], s['cats'][:3]))
        check('pw.m.search.no_overflow_x', s['overflowX'] == 0, s['overflowX'])
        pg.screenshot(path=os.path.join(SHOTS, 'search_m390.png'))

        # 검색 더 보기
        pg.locator('#sitSearchPanel .sit-more').click(); pg.wait_for_timeout(700)
        n24s = pg.evaluate("document.querySelectorAll('#sitSearchPanel .surv-card').length")
        check('pw.m.search.more24', n24s == 24, n24s)

        # 결과 칩 → 해당 카테고리 열림 + 검색 지우기
        cj = pg.evaluate("""() => { const c = document.querySelector('#sitSearchPanel .sit-chip'); return { g: c.getAttribute('data-group'), tag: c.getAttribute('data-tag') }; }""")
        pg.locator('#sitSearchPanel .sit-chip').first.click(); pg.wait_for_timeout(1000)
        s2 = pg.evaluate("""() => ({ q: document.getElementById('sitSearchInput').value, accHidden: document.getElementById('sitAccordion').hidden,
          open: [...document.querySelectorAll('.sit-item.open')].map(i => i.dataset.group),
          chipOn: document.querySelector('#sitAccordion .sit-item.open .sit-chip.on') ? document.querySelector('#sitAccordion .sit-item.open .sit-chip.on').getAttribute('data-tag') : '',
          cards: document.querySelectorAll('#sitAccordion .sit-item.open .surv-card').length, st: window.MalPopSitAcc.getState() })
        """)
        check('pw.m.search.cat_jump', s2['q'] == '' and s2['accHidden'] is False and s2['open'] == [cj['g']] and s2['chipOn'] == cj['tag'] and s2['cards'] == 12, (s2, cj))

        # 원어 검색 — 일본어 원문/로마자/한국어 뜻 (jp) · 한자/병음/한국어 뜻 (cn)
        nat = {}
        for term in CFG['native_terms']:
            pg.fill('#sitSearchInput', term); pg.wait_for_timeout(650)
            r = pg.evaluate("""() => ({ n: document.querySelector('.sit-res-n') ? document.querySelector('.sit-res-n').textContent : '',
              cards: document.querySelectorAll('#sitSearchPanel .surv-card').length,
              more: document.querySelector('#sitSearchPanel .sit-more') ? document.querySelector('#sitSearchPanel .sit-more').textContent : '' })""")
            exq = pg.evaluate("(q) => window.MalPopSitAcc._search(q)", term)
            nat[term] = {'ui': r, 'api': exq}
        result['facts']['m.search_native'] = nat
        check('pw.m.search.native_source', all(v['api']['hits'] > 0 and v['ui']['cards'] == min(12, v['api']['hits'])
              and (v['ui']['more'] != '') == (v['api']['hits'] > 12) for v in nat.values()), {k: (v['api']['hits'], v['ui']['cards'], v['ui']['more'][:18]) for k, v in nat.items()})
        # 검색 결과 수 표시가 실제 hit 수와 일치 (원어·로마자/병음·뜻 모두 같은 정규화 규칙)
        ok_cnt = all(str(v['api']['hits']) in v['ui']['n'] for v in nat.values())
        check('pw.m.search.native_counts', ok_cnt, {k: (v['api']['hits'], v['ui']['n']) for k, v in nat.items()})

        # 빈 결과 + × 지우기
        pg.fill('#sitSearchInput', 'zzzzqqq'); pg.wait_for_timeout(700)
        e = pg.evaluate("""() => ({ empty: document.querySelector('.sit-empty') ? document.querySelector('.sit-empty').textContent : '',
          cards: document.querySelectorAll('#sitSearchPanel .surv-card').length,
          head: document.querySelector('.sit-res-head b') ? document.querySelector('.sit-res-head b').textContent : '' })""")
        check('pw.m.search.empty_state', 'zzzzqqq' in e['empty'] and e['cards'] == 0 and 'zzzzqqq' in e['head'], e['empty'][:60])
        pg.locator('#sitSearchClear').click(); pg.wait_for_timeout(700)
        e2 = pg.evaluate("""() => ({ v: document.getElementById('sitSearchInput').value, accHidden: document.getElementById('sitAccordion').hidden,
          clearHidden: document.getElementById('sitSearchClear').hidden, rows: document.querySelectorAll('#sitAccordion .sit-item').length })""")
        check('pw.m.search.clear_btn', e2['v'] == '' and e2['accHidden'] is False and e2['clearHidden'] is True and e2['rows'] == 9, e2)

        # ⭐ 저장 → 저장됨 행
        if pg.evaluate("() => window.MalPopSitAcc.getState().open") != 'stay':
            pg.locator('#sitAccordion .sit-item[data-group="stay"] .sit-row').click(); pg.wait_for_timeout(800)
        star_sel = CFG['star_sel']
        pg.locator('#sitAccordion .sit-item.open ' + star_sel).first.click(); pg.wait_for_timeout(800)
        sv = pg.evaluate("""(sel) => ({ open: [...document.querySelectorAll('.sit-item.open')].map(i => i.dataset.group),
          cards: document.querySelectorAll('#sitAccordion .sit-item.open .surv-card').length,
          on: document.querySelectorAll('#sitAccordion .sit-item.open ' + sel + '.is-on').length,
          nSaved: document.querySelector('#sitAccordion .sit-item[data-group="__saved"] .sit-n').textContent,
          saved: Object.keys(window.%s.state.saved).length })""" % API, star_sel)
        check('pw.m.star.keeps_open', sv['open'] == ['stay'] and sv['cards'] == 12 and sv['on'] == 1 and sv['nSaved'] == '1' and sv['saved'] == 1, sv)
        pg.locator('#sitAccordion .sit-item[data-group="__saved"] .sit-row').click(); pg.wait_for_timeout(800)
        sv2 = pg.evaluate("""() => ({ open: [...document.querySelectorAll('.sit-item.open')].map(i => i.dataset.group),
          cards: document.querySelectorAll('#sitAccordion .sit-item.open .surv-card').length, survCat: window.%s.state.survCat })""" % API)
        check('pw.m.saved_row', sv2['open'] == ['__saved'] and sv2['cards'] == 1 and sv2['survCat'] == 'saved', sv2)

        # PRO 잠금 모달 (게스트)
        pg.locator('#sitAccordion .sit-item[data-group="stay"] .sit-row').click(); pg.wait_for_timeout(800)
        lock = pg.evaluate("""() => ({ locked: document.querySelectorAll('#sitAccordion .sit-item.open .surv-card.is-locked').length })""")
        check('pw.m.guest.locked_cards', lock['locked'] > 0, lock)
        pg.locator('#sitAccordion .sit-item.open .surv-card.is-locked .act.act-primary').first.click(); pg.wait_for_timeout(600)
        pm = pg.evaluate("() => ({ open: !document.getElementById('proModal').hidden })")
        check('pw.m.guest.pro_modal', pm['open'] is True, pm)
        pg.locator('#proCloseBtn').click(); pg.wait_for_timeout(400)

        # 🔊 재생 (SAMPLE 카드 → 오디오 또는 TTS)
        pg.locator('#sitAccordion .sit-item.open .surv-card:not(.is-locked) .act.act-primary').first.click(); pg.wait_for_timeout(1300)
        au = pg.evaluate("""(api) => { const A = window[api] || {}; const st = A.sampleAudioState ? A.sampleAudioState() : (A._sampleAudioState ? A._sampleAudioState() : null);
          return { audio: st, speaks: window.__speaks ? window.__speaks.length : 0, plays: window.__plays ? window.__plays.slice(-2) : [] }; }""", API)
        check('pw.m.card.audio_play', bool((au['audio'] and au['audio'].get('src')) or au['speaks'] > 0 or len(au['plays']) > 0), au)

        # 하위 상황 칩 → ⭐·🎧 핸즈프리 목록 동기화 (hotel)
        pg.locator('#sitAccordion .sit-item.open .sit-chip').nth(1).click(); pg.wait_for_timeout(700)
        hotel = pg.evaluate("""() => ({ tag: document.querySelector('#sitAccordion .sit-item.open .sit-chip.on').getAttribute('data-tag'),
          n: parseInt(document.querySelector('#sitAccordion .sit-item.open .sit-chip.on .sit-chip-n').textContent.replace(/,/g, ''), 10),
          survCat: window.%s.state.survCat })""" % API)
        result['facts']['m.hotel_chip'] = hotel
        check('pw.m.chip.state_sync', hotel['tag'] == 'hotel' and hotel['survCat'] == 'hotel', hotel)
        if CFG['hf_kind'] == 'api':
            pg.evaluate("window.%s._hfOpen()" % API); pg.wait_for_timeout(900)
            hf = pg.evaluate("window.%s._hf()" % API)
            pg.evaluate("window.%s._hfClose()" % API); pg.wait_for_timeout(300)
            okhf = hf['open'] is True and hf['tab'] == 'survival' and hf['total'] == hotel['n']
            check('pw.m.handsfree.api_synced', okhf, {k: hf[k] for k in ('open', 'tab', 'total')})
            qb = pg.evaluate("() => !!document.querySelector('#questBar [data-hf-open]')")
            check('pw.m.handsfree.quest_entry', qb is True, qb)
        else:
            pg.locator(CFG['hf_btn']).first.click(); pg.wait_for_timeout(1000)
            hf = pg.evaluate("() => { const h = window.%s.hfState; return { active: h.active, n: (h.queue || []).length, source: h.source }; }" % API)
            pg.evaluate("window.%s.hfClose()" % API); pg.wait_for_timeout(300)
            check('pw.m.handsfree.btn_synced', hf['active'] is True and hf['source'] == 'survival' and 0 < hf['n'] <= hotel['n'], hf)

        # cn: 화살표 성조 보존 확인 (ko UI 에서 .phonetic 이 →↗∨↘ 로 표시)
        if CFG['arrows']:
            pg.evaluate("window.%s.setLang('ko')" % API); pg.wait_for_timeout(800)
            arrows = pg.evaluate("""() => { const ps = [...document.querySelectorAll('#sitAccordion .sit-item.open .surv-card .phonetic')].map(e => e.textContent);
              return { n: ps.length, withArrow: ps.filter(t => /[→↗∨↘]/.test(t)).length, sample: ps.slice(0, 3), legend: (document.getElementById('toneLegend') || {}).textContent || '' }; }""")
            check('pw.m.cn.tone_arrows_kept', arrows['n'] >= 6 and arrows['withArrow'] == arrows['n'] and all(ch in arrows['legend'] for ch in '→↗∨↘'), arrows)
            pg.evaluate("window.%s.setLang('%s')" % (API, CFG['lang'])); pg.wait_for_timeout(700)

        # 기존 기능 보존: WHY 3칩 · Commute · 문화·금기 · Vibe · 통합검색 · FOUC · Klook/긴급번호/배경화면
        pres = pg.evaluate("""(boxes) => ({ why: document.querySelectorAll('.why-chip').length, commute: !!window.MalPopCommute,
          taboos: !!document.getElementById('panel-taboos'), vibe: !!document.getElementById('panel-vibe'),
          gsearch: !!document.getElementById('%s'),
          fouc: !document.documentElement.classList.contains('mp-i18n-wait') && getComputedStyle(document.body).opacity === '1',
          boxes: boxes.map(id => { const e = document.getElementById(id); return e ? Math.round(e.getBoundingClientRect().height) : -1; }) })""" % CFG['gsearch'], CFG['kept_boxes'])
        result['facts']['m.preserved'] = pres
        check('pw.m.preserved.why3', pres['why'] == 3, pres['why'])
        check('pw.m.preserved.others', pres['commute'] and pres['taboos'] and pres['vibe'] and pres['gsearch'] and pres['fouc']
              and all(h > 30 for h in pres['boxes']), pres)

        # jp: 일본어 고저 악센트(🎵 Pitch accent 100) 보존
        if CFG['pitch']:
            pg.evaluate("window.%s.selectTab('kana')" % API); pg.wait_for_timeout(600)
            pg.locator('#kanaSubPitch').click(); pg.wait_for_timeout(2600)
            pit = pg.evaluate("() => ({ cards: document.querySelectorAll('.pitch-card').length, pitchApi: typeof window.%s._pitch, wrap: document.getElementById('pitchWrap') ? !document.getElementById('pitchWrap').hidden : false })" % API)
            check('pw.m.jp.pitch_accent_kept', pit['cards'] == 100 and pit['pitchApi'] == 'object' and pit['wrap'], pit)
            pg.evaluate("window.%s.selectTab('survival')" % API); pg.wait_for_timeout(1500)

        # UI 언어 전환: langA → langB → es → en
        langA, langB, langC = CFG['langs']
        if pg.evaluate("() => window.MalPopSitAcc.getState().open") != 'stay':
            pg.locator('#sitAccordion .sit-item[data-group="stay"] .sit-row').click(); pg.wait_for_timeout(800)
        en_ph = pg.evaluate("window.%s.t('survSearch')" % API)
        pg.evaluate("window.%s.setLang('%s')" % (API, langA)); pg.wait_for_timeout(800)
        la = pg.evaluate("""() => ({ names: [...document.querySelectorAll('#sitAccordion .sit-name')].map(n => n.textContent),
          subs: [...document.querySelectorAll('#sitAccordion .sit-sub')].map(n => n.textContent),
          ph: document.getElementById('sitSearchInput').placeholder, phApi: window.%s.t('survSearch'), aria: document.querySelector('#panel-survival .sit-search').getAttribute('aria-label'),
          accAria: document.getElementById('sitAccordion').getAttribute('aria-label'),
          open: [...document.querySelectorAll('.sit-item.open')].map(i => i.dataset.group),
          chips: [...document.querySelectorAll('#sitAccordion .sit-item.open .sit-chip')].map(c => c.textContent.trim()),
          nsaved: document.querySelector('#sitAccordion .sit-item[data-group="__saved"] .sit-name').textContent })
        """ % API)
        result['facts']['m.langA'] = la
        savedName = {'zh': '已收藏', 'ja': '保存済み', 'ko': '저장됨'}[langA]
        check('pw.m.lang.A', la['names'][0] == CFG['first'][langA] and la['nsaved'] == savedName and la['ph'] == la['phApi'] and la['ph'] != en_ph,
              (la['names'][:1], la['ph'], la['nsaved']))
        check('pw.m.lang.A.keeps_open', la['open'] == ['stay'], la['open'])
        lat = re.compile(r'[A-Za-z]{2,}')
        allow = CFG['leak_allow'].get(langA, set())
        leaks = sorted({w for x in la['names'] + la['subs'] + la['chips'] for w in lat.findall(x) if w not in allow})
        check('pw.m.lang.A.no_english_leak', not leaks, leaks[:6])
        # 그 언어의 '전체' 칩 · 더 보기 라벨 확인
        allword = {'zh': '全部', 'ja': 'すべて', 'ko': '전체'}[langA]
        moreword = {'zh': ('顯示更多' if SITE == 'jp' else '显示更多'), 'ja': 'もっと見る', 'ko': '더 보기'}[langA]
        pg.locator('#sitAccordion .sit-item[data-group="food"] .sit-row').click(); pg.wait_for_timeout(800)
        la2 = pg.evaluate("""() => ({ chips: [...document.querySelectorAll('#sitAccordion .sit-item.open .sit-chip')].map(c => c.textContent.trim()),
          more: document.querySelector('#sitAccordion .sit-item.open .sit-more') ? document.querySelector('#sitAccordion .sit-item.open .sit-more').textContent : '',
          sub: document.querySelector('#sitAccordion .sit-item.open .sit-sub').textContent })""")
        check('pw.m.lang.A.chips_more', any(allword in c for c in la2['chips']) and moreword in la2['more'], (la2['chips'][:2], la2['more']))
        pg.screenshot(path=os.path.join(SHOTS, 'open_%s_m390.png' % langA))

        pg.evaluate("window.%s.setLang('%s')" % (API, langB)); pg.wait_for_timeout(800)
        lb = pg.evaluate("""() => ({ names: [...document.querySelectorAll('#sitAccordion .sit-name')].map(n => n.textContent),
          subs: [...document.querySelectorAll('#sitAccordion .sit-sub')].map(n => n.textContent),
          ph: document.getElementById('sitSearchInput').placeholder,
          chips: [...document.querySelectorAll('#sitAccordion .sit-item.open .sit-chip')].map(c => c.textContent.trim()),
          more: document.querySelector('#sitAccordion .sit-item.open .sit-more') ? document.querySelector('#sitAccordion .sit-item.open .sit-more').textContent : '',
          nsaved: document.querySelector('#sitAccordion .sit-item[data-group="__saved"] .sit-name').textContent })""")
        savedB = {'zh': '已收藏', 'ja': '保存済み', 'ko': '저장됨'}[langB]
        allwB = {'zh': '全部', 'ja': 'すべて', 'ko': '전체'}[langB]
        morewB = {'zh': ('顯示更多' if SITE == 'jp' else '显示更多'), 'ja': 'もっと見る', 'ko': '더 보기'}[langB]
        allowB = CFG['leak_allow'].get(langB, set())
        leaksB = sorted({w for x in lb['names'] + lb['subs'] + lb['chips'] for w in lat.findall(x) if w not in allowB})
        check('pw.m.lang.B', lb['names'][0] == CFG['first'][langB] and lb['nsaved'] == savedB and any(allwB in c for c in lb['chips']) and morewB in lb['more'], (lb['names'][0], lb['chips'][:2], lb['more']))
        check('pw.m.lang.B.no_english_leak', not leaksB, leaksB[:6])
        # 빈 결과 문구 (그 언어)
        pg.fill('#sitSearchInput', 'zzzzqqq'); pg.wait_for_timeout(800)
        ze = pg.evaluate("() => ({ head: document.querySelector('.sit-res-head b').textContent, n: document.querySelector('.sit-res-n').textContent, empty: document.querySelector('.sit-empty').textContent })")
        empty_exp = {'zh': ('搜尋結果' if SITE == 'jp' else '搜索结果', ('分類 0 · 句子 0' if SITE == 'jp' else '分类 0 · 句子 0'), ('沒有與' if SITE == 'jp' else '没有与'), '返回分類列表' if SITE == 'jp' else '返回分类列表'),
                     'ja': ('の検索結果', '状況 0 · フレーズ 0', '一致する表現がありません', 'カテゴリー一覧に戻ります'),
                     'ko': ('검색 결과', '상황 0 · 문장 0', '일치하는 표현이 없어요', '카테고리 목록으로 돌아가요')}[langB]
        check('pw.m.lang.B.empty', all(x in ze['head'] for x in [empty_exp[0]]) and empty_exp[1] in ze['n'] and empty_exp[2] in ze['empty'] and empty_exp[3] in ze['empty'], (ze['head'], ze['n'], ze['empty'][:40]))

        # 스페인어(라틴 문자 UI) — 그룹명·칩 번역 확인 (검색어를 먼저 지워 아코디언을 다시 그린 뒤 전환)
        pg.locator('#sitSearchClear').click(); pg.wait_for_timeout(600)
        pg.evaluate("window.%s.setLang('%s')" % (API, langC)); pg.wait_for_timeout(800)
        lc = pg.evaluate("""() => ({ names: [...document.querySelectorAll('#sitAccordion .sit-name')].map(n => n.textContent),
          chips: [...document.querySelectorAll('#sitAccordion .sit-item.open .sit-chip')].map(c => c.textContent.trim()) })""")
        check('pw.m.lang.C.es', lc['names'][0] == CFG['first']['es'] and any(CFG['es_chip'] in c for c in lc['chips']), (lc['names'][:1], lc['chips'][:3]))
        pg.evaluate("window.%s.setLang('%s')" % (API, CFG['lang'])); pg.wait_for_timeout(700)

        # jp: 🔍 통합검색 결과에서 문장 카드로 점프 → 아코디언이 해당 묶음·하위 상황을 펼침
        if CFG['openitem']:
            pg.evaluate("window.%s.selectTab('survival')" % API); pg.wait_for_timeout(600)
            jid = pg.evaluate("() => { const xs = window.%s.survival().items.filter(x => x.cat === 'onsen'); return xs.length > 29 ? xs[29].id : (xs[0] || {}).id || null; }" % API)
            pg.evaluate("(id) => window.%s.gsJump('survival', id)" % API, jid); pg.wait_for_timeout(1300)
            oj = pg.evaluate("""() => ({ open: [...document.querySelectorAll('.sit-item.open')].map(i => i.dataset.group),
              sub: document.querySelector('#sitAccordion .sit-item.open .sit-chip.on') ? document.querySelector('#sitAccordion .sit-item.open .sit-chip.on').getAttribute('data-tag') : '',
              card: !!document.querySelector('#sitAccordion .sit-item.open .surv-card[data-id="%s"]'), survCat: window.%s.state.survCat,
              flash: !!document.querySelector('.surv-card.gs-flash') })""" % (jid, API))
            check('pw.m.jp.gs_jump_opens_card', oj['open'] == ['fun'] and oj['sub'] == 'onsen' and oj['card'] and oj['survCat'] == 'onsen', oj)

        real = [e for e in errs if 'favicon' not in e and 'quiz-data.json' not in e and 'net::ERR' not in e]
        check('pw.m.console_errors.0', not real, real[:3])
        ctx.close()

        # ───────── desktop 1280×800 ─────────
        ctx = b.new_context(viewport={'width': 1280, 'height': 800}, locale=CFG['locale'])
        pg = ctx.new_page(); errs2 = []
        pg.on('console', lambda m: (errs2.append(m.text), result['console'].append(m.text)) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: (errs2.append(str(e)), result['pageerrors'].append(str(e))))
        pg.goto(base, wait_until='domcontentloaded', timeout=60000)
        pg.wait_for_timeout(1200 if not LIVE else 2200)
        pg.evaluate("window.%s.selectTab('survival')" % API)
        wait_survival(pg, CFG['total'])
        pg.wait_for_timeout(900)
        d = pg.evaluate("""() => ({ docH: document.documentElement.scrollHeight, items: document.querySelectorAll('#sitAccordion .sit-item').length,
          open: document.querySelectorAll('.sit-item.open').length, overflowX: document.documentElement.scrollWidth - innerWidth,
          accW: Math.round(document.getElementById('sitAccordion').getBoundingClientRect().width) })""")
        result['facts']['d.collapsed'] = d
        bd = CFG['before']['1280x800']
        result['facts']['d.before_docH'] = bd
        check('pw.d.collapsed', d['items'] == 9 and d['open'] == 0 and d['overflowX'] == 0, d)
        pctd = 100 * (1 - d['docH'] / bd)
        result['facts']['d.pct'] = round(pctd, 1)
        check('pw.d.docH.compressed', pctd >= 35.0, '%d -> %d (-%.1f%%)' % (bd, d['docH'], pctd))
        pg.evaluate("""() => { const e = document.querySelector('#panel-survival .sit-search'); window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - 96)); }"""); pg.wait_for_timeout(500)
        pg.screenshot(path=os.path.join(SHOTS, 'collapsed_d1280.png'))
        pg.locator('#sitAccordion .sit-item[data-group="food"] .sit-row').click(); pg.wait_for_timeout(900)
        pg.evaluate("""() => { const e = document.querySelector('#sitAccordion .sit-item.open'); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - 96)); }"""); pg.wait_for_timeout(500)
        do = pg.evaluate("""() => { const it = document.querySelector('#sitAccordion .sit-item.open'); const cs = getComputedStyle(it.querySelector('.sit-cards'));
          return { cards: it.querySelectorAll('.surv-card').length, display: cs.display, cols: cs.gridTemplateColumns.split(' ').length,
            overflowX: document.documentElement.scrollWidth - innerWidth }; }""")
        result['facts']['d.open'] = do
        check('pw.d.open.two_cols', do['cards'] == 12 and do['display'] == 'grid' and do['cols'] == 2 and do['overflowX'] == 0, do)
        pg.evaluate("""() => { const e = document.querySelector('#sitAccordion .sit-item.open'); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - 96)); }"""); pg.wait_for_timeout(500)
        pg.screenshot(path=os.path.join(SHOTS, 'open_d1280.png'))
        real2 = [e for e in errs2 if 'favicon' not in e and 'quiz-data.json' not in e and 'net::ERR' not in e]
        check('pw.d.console_errors.0', not real2, real2[:3])
        ctx.close()
        b.close()


def live_version_check():
    try:
        html = urllib.request.urlopen('https://%s.malpop.com/' % SITE, timeout=30).read().decode('utf-8', 'ignore')
        check('live.index.serves_acc1', 'sit-accordion.css?v=20270102acc1' in html and 'sit-accordion.js?v=20270102acc1' in html)
        js = urllib.request.urlopen('https://%s.malpop.com/sit-accordion.js?v=20270102acc1' % SITE, timeout=30).read().decode('utf-8', 'ignore')
        local = read(os.path.join(REPO, 'sit-accordion.js'))
        check('live.js.serves_module', 'window.MalPopSitAcc =' in js and 'SITE_GROUPS' in js
              and hashlib.md5(js.encode('utf-8')).hexdigest() == hashlib.md5(local.encode('utf-8')).hexdigest())
    except Exception as e:
        check('live.index.serves_acc1', False, str(e))


if __name__ == '__main__':
    static_checks()
    if LIVE:
        live_version_check()
        base = 'https://%s.malpop.com/' % SITE
    else:
        srv, base = serve_local()
    ok = False
    result['checks'] = [c for c in result['checks'] if not c['name'].startswith('pw.')]
    for attempt in range(3):
        try:
            run_playwright(base)
            ok = True
            break
        except Exception as ex:
            print('RETRY', attempt, str(ex)[:1200], flush=True)
            result['checks'] = [c for c in result['checks'] if not c['name'].startswith('pw.')]
            result['console'] = []; result['pageerrors'] = []
            time.sleep(3)
    passed = sum(1 for c in result['checks'] if c['ok'])
    total = len(result['checks'])
    result['summary'] = {'passed': passed, 'total': total, 'completed': ok}
    json.dump(result, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('SUMMARY %s %d/%d %s' % (SITE, passed, total, 'ALL PASS' if passed == total and ok else ('FAILURES' if ok else 'RUN FAILED')))
    sys.exit(0 if passed == total and ok else 1)
