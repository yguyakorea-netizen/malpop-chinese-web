#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Chinese — Backblaze B2 PRO MP3 QA (16,570 clips = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 + wave 13 1,000 + wave 14 1,000 + wave 15 1,000 + wave 16 1,000 + wave 17 1,000 · chinese/audio/b2/<id>.mp3).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 363 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 363 keys ·
           B2_AUDIO_MAP 16,570 keys / 16,570 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror (survival 2,815) ·
           legacy + wave-1..16 + Rizz keys intact · wave-17 keys point at chinese/audio/b2/<id> · index.html app.js?v=20270101b2pro16570 + id="vipPass" + privacy.html · hermes/scroll-tabs/stamp assets kept
B. http  : all 363 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFor() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept on wave-7 clip sv6-gym-36 · Pro → Survival sv6-gym-36 1.0x / 0.8x B2 URL ·
           wave-6 sv6-pet-08 · wave-5 sv6-pet-07 · wave-4 sv5-laundry-06 · wave-3 sv5-bank-06 · wave-2 sv3-airport-07 · wave-1 sv-food-05 still B2 ·
           local card sv-food-01 still hits audio/sample · aborted B2 request falls back ·
           wave-7 gym sv6-gym-100 · Patterns pt-x-1329 ex1 · pt-x-1962 ex1 · pt-x-2535 ex1 · pt-y-1284 ex1 → B2 URL ·
           wave-8 Patterns pt-y-1144 ex1 · pt-y-1285 ex1 · pt-x-2847 ex1 · pt-y-1976 ex1 → B2 URL ·
           wave-9 Patterns pt-y-2000 ex1 · pt-b-10 ex2 → B2 URL · Rizz rz-03 · Vibe vb-002-lv0/lv1 · Glue cg-004-ex · Business cb-005 · Humor ch-006 → B2 URL ·
           wave-10 Vibe vb-093-lv0 / vb-100-lv2 · Glue cg-270-ex / cg-300-ex · Humor ch-272 / ch-300 · Literal cl-005 / cl-200 · Textbook tb-09-real / tb-10-tb / tb-214-tb ·
           Vocab vc-food-06 / vc-food-06-ex / vc-verb-47-ex · Places pl-01-phrase / pl-30-phrase · C-food cf-01-order / cf-02-check / cf-30-order → B2 URL ·
           wave-11 Textbook tb-215-tb / tb-300-real · Dialects dl-tw-06-a / dl-tw-06-b (zh-TW 馬鈴薯) / dl-cantonese-06-b (zh-HK 你喺邊度？) / dl-dongbei-39-b (发毛) · Vocab vc-verb-48 / vc-verb-48-ex / vc-home-26 → B2 URL ·
           wave-12 Vocab vc-home-27 (电视 / 看电视) · vc-shop-96 (T恤 / 这件T恤是棉的。) · vc-work-61 (培训 / 新员工要培训。) → B2 URL ·
           wave-13 Vocab vc-work-62 (考核 / 年底考核。) · vc-shop-120 (皮鞋 / 上班要穿皮鞋。) · vc-time-117 (数周 / 这个项目需要数周时间。) → B2 URL ·
           wave-14 Vocab vc-time-118 (数月 / 他花了数月学会中文。) · vc-food-258 (松饼 / 周末做松饼当早餐。) · vc-work-149 (亏本 / 这单生意亏本了。) → B2 URL ·
           wave-15 Vocab vc-food-259 (华夫饼 / 华夫饼配蜂蜜很好吃。) · vc-place-206 (领事馆 / 护照丢了要去领事馆。) · vc-home-221 (收衣服 / 快下雨了，快收衣服。) → B2 URL ·
           wave-16 Vocab vc-home-222 (摆放 / 把花瓶摆在窗边。) · vc-health-235 (养生 / 老人家很讲究养生。) · vc-shop-360 (上新 / 这家店每周都上新。) → B2 URL ·
           wave-17 Vocab vc-shop-361 (补货 / 这个颜色缺货，正在补货。) · vc-home-320 (厨房纸 / 用厨房纸擦一下手。) · vc-home-390 (火柴 / 现在很少用火柴了。) → B2 URL ·
           hermes MORE tab regression (15 tabs → 5 core + More → 15 → real click on a hidden tab → collapse back · #hxBar kept)
E. kept  : 16,000 search · Vocab 7,000 · Patterns 4,000 (105 SAMPLE) · Survival 3,000 (148 SAMPLE)
F. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0

Usage: python3 qa/verify_b2pro16570.py [--report qa/out/report_b2pro16570_local.txt]
"""
import argparse
import functools
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
os.makedirs(OUTDIR, exist_ok=True)
VER = 'app.js?v=20270101b2pro16570'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/chinese/audio/b2/'
PRO_KEY = 'malpop_zh_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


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
    return json.loads('{' + m.group(1) + '}')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report_b2pro16570_local.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    b2j = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = parse_map(app)
    bm = json.loads(re.search(r'  var B2_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 363 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 363 and len(repo_mp3) == 363 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 363 keys → 363 unique clips · all present on disk',
          len(mp) == 363 and len(set(mp.values())) == 363 and set(mp.values()) == set(sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    check('repo: B2_AUDIO_MAP 16,570 keys / 16,570 unique ids / 0 shared key or id with the 363 local clips',
          len(bm) == 16570 and len(set(bm.values())) == 16570 and not (set(bm) & set(mp))
          and not (set(bm.values()) & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})
    check('repo: audio/b2_map.json = 16,570-key mirror of B2_AUDIO_MAP · prefix chinese/ · audio/b2/ · voice zh-CN-XiaoxiaoNeural · voices zh-CN 795 · zh-TW 144 · zh-HK 61 · survival 2,815 · wave2..16 1,000 each · wave11 1,000 (Textbook 165 · Dialects 628 · Vocab 207) · wave12 1,000 (Vocab 500 items = word + example · pairs not split · zh-CN 1,000) · wave13 1,000 (Vocab 500 items = word + example · pairs not split · zh-CN 1,000) · wave14 1,000 (Vocab 500 items = word + example · pairs not split · zh-CN 1,000) · wave15 1,000 (Vocab 500 items = word + example · pairs not split · zh-CN 1,000) · wave16 1,000 (Vocab 500 items = word + example · pairs not split · zh-CN 1,000) · wave17 1,000 (Vocab 500 items = word + example · pairs not split · zh-CN 1,000) · rizz 70',
          bool(b2j) and b2j['count'] == 16570 and b2j['map'] == bm and b2j['prefix'] == 'chinese/'
          and b2j['dir'] == 'audio/b2/' and b2j['voice'] == 'zh-CN-XiaoxiaoNeural'
          and len(b2j.get('survival', [])) == 2815
          and (b2j.get('wave2') or {}).get('count') == 1000
          and (b2j.get('wave3') or {}).get('count') == 1000
          and (b2j.get('wave4') or {}).get('count') == 1000
          and (b2j.get('wave5') or {}).get('count') == 1000
          and (b2j.get('wave6') or {}).get('count') == 1000
          and (b2j.get('wave7') or {}).get('count') == 1000
          and (b2j.get('wave8') or {}).get('count') == 1000
          and (b2j.get('wave9') or {}).get('count') == 1000
          and (b2j.get('wave9') or {}).get('patterns') == 46 and (b2j.get('wave9') or {}).get('rizz') == 116
          and (b2j.get('wave9') or {}).get('vibe') == 240 and (b2j.get('wave9') or {}).get('connectors') == 240
          and (b2j.get('wave9') or {}).get('business') == 119 and (b2j.get('wave9') or {}).get('humor') == 239
          and (b2j.get('wave9') or {}).get('patterns_pro_after') == '100%'
          and (b2j.get('wave10') or {}).get('count') == 1000
          and (b2j.get('wave10') or {}).get('vibe') == 23 and (b2j.get('wave10') or {}).get('connectors') == 30
          and (b2j.get('wave10') or {}).get('humor') == 29 and (b2j.get('wave10') or {}).get('literal') == 165
          and (b2j.get('wave10') or {}).get('textbook') == 346 and (b2j.get('wave10') or {}).get('vocab') == 346
          and (b2j.get('wave10') or {}).get('places') == 30 and (b2j.get('wave10') or {}).get('cfood') == 31
          and (b2j.get('wave10') or {}).get('survival') == 0 and (b2j.get('wave10') or {}).get('patterns') == 0
          and (b2j.get('wave11') or {}).get('count') == 1000
          and (b2j.get('wave11') or {}).get('textbook') == 165 and (b2j.get('wave11') or {}).get('dialects') == 628
          and (b2j.get('wave11') or {}).get('vocab') == 207
          and (b2j.get('wave11') or {}).get('survival') == 0 and (b2j.get('wave11') or {}).get('patterns') == 0
          and (b2j.get('wave11') or {}).get('voices') == {'zh-CN-XiaoxiaoNeural': 795, 'zh-TW-HsiaoChenNeural': 144, 'zh-HK-HiuMaanNeural': 61}
          and (b2j.get('wave11') or {}).get('dialects_lang') == {'zh-CN': 423, 'zh-TW': 144, 'zh-HK': 61}
          and (b2j.get('wave12') or {}).get('count') == 1000
          and (b2j.get('wave12') or {}).get('vocab') == 1000
          and (b2j.get('wave12') or {}).get('vocab_items') == 500
          and (b2j.get('wave12') or {}).get('vocab_words') == 500 and (b2j.get('wave12') or {}).get('vocab_examples') == 500
          and (b2j.get('wave12') or {}).get('pairs_not_split') is True
          and (b2j.get('wave12') or {}).get('voices') == {'zh-CN-XiaoxiaoNeural': 1000}
          and (b2j.get('wave12') or {}).get('textbook') == 0 and (b2j.get('wave12') or {}).get('dialects') == 0
          and (b2j.get('wave12') or {}).get('survival') == 0 and (b2j.get('wave12') or {}).get('patterns') == 0
          and (b2j.get('wave12') or {}).get('ranges', {}).get('vocab') == 'vc-home-27 … vc-work-61-ex'
          and (b2j.get('wave13') or {}).get('count') == 1000
          and (b2j.get('wave13') or {}).get('vocab') == 1000
          and (b2j.get('wave13') or {}).get('vocab_items') == 500
          and (b2j.get('wave13') or {}).get('vocab_words') == 500 and (b2j.get('wave13') or {}).get('vocab_examples') == 500
          and (b2j.get('wave13') or {}).get('pairs_not_split') is True
          and (b2j.get('wave13') or {}).get('voices') == {'zh-CN-XiaoxiaoNeural': 1000}
          and (b2j.get('wave13') or {}).get('textbook') == 0 and (b2j.get('wave13') or {}).get('dialects') == 0
          and (b2j.get('wave13') or {}).get('survival') == 0 and (b2j.get('wave13') or {}).get('patterns') == 0
          and (b2j.get('wave13') or {}).get('ranges', {}).get('vocab') == 'vc-work-62 … vc-time-117-ex'
          and (b2j.get('wave13') or {}).get('partial_items_skipped_in_range') == 25
          and (b2j.get('wave14') or {}).get('count') == 1000
          and (b2j.get('wave14') or {}).get('vocab') == 1000
          and (b2j.get('wave14') or {}).get('vocab_items') == 500
          and (b2j.get('wave14') or {}).get('vocab_words') == 500 and (b2j.get('wave14') or {}).get('vocab_examples') == 500
          and (b2j.get('wave14') or {}).get('pairs_not_split') is True
          and (b2j.get('wave14') or {}).get('voices') == {'zh-CN-XiaoxiaoNeural': 1000}
          and (b2j.get('wave14') or {}).get('textbook') == 0 and (b2j.get('wave14') or {}).get('dialects') == 0
          and (b2j.get('wave14') or {}).get('survival') == 0 and (b2j.get('wave14') or {}).get('patterns') == 0
          and (b2j.get('wave14') or {}).get('ranges', {}).get('vocab') == 'vc-time-118 … vc-food-258-ex'
          and (b2j.get('wave14') or {}).get('partial_items_skipped_in_range') == 16
          and (b2j.get('wave15') or {}).get('count') == 1000
          and (b2j.get('wave15') or {}).get('vocab') == 1000
          and (b2j.get('wave15') or {}).get('vocab_items') == 500
          and (b2j.get('wave15') or {}).get('vocab_words') == 500 and (b2j.get('wave15') or {}).get('vocab_examples') == 500
          and (b2j.get('wave15') or {}).get('pairs_not_split') is True
          and (b2j.get('wave15') or {}).get('voices') == {'zh-CN-XiaoxiaoNeural': 1000}
          and (b2j.get('wave15') or {}).get('textbook') == 0 and (b2j.get('wave15') or {}).get('dialects') == 0
          and (b2j.get('wave15') or {}).get('survival') == 0 and (b2j.get('wave15') or {}).get('patterns') == 0
          and (b2j.get('wave15') or {}).get('ranges', {}).get('vocab') == 'vc-food-259 … vc-home-221-ex'
          and (b2j.get('wave15') or {}).get('partial_items_skipped_in_range') == 32
          and (b2j.get('wave16') or {}).get('count') == 1000
          and (b2j.get('wave16') or {}).get('vocab') == 1000
          and (b2j.get('wave16') or {}).get('vocab_items') == 500
          and (b2j.get('wave16') or {}).get('vocab_words') == 500 and (b2j.get('wave16') or {}).get('vocab_examples') == 500
          and (b2j.get('wave16') or {}).get('pairs_not_split') is True
          and (b2j.get('wave16') or {}).get('voices') == {'zh-CN-XiaoxiaoNeural': 1000}
          and (b2j.get('wave16') or {}).get('textbook') == 0 and (b2j.get('wave16') or {}).get('dialects') == 0
          and (b2j.get('wave16') or {}).get('survival') == 0 and (b2j.get('wave16') or {}).get('patterns') == 0
          and (b2j.get('wave16') or {}).get('ranges', {}).get('vocab') == 'vc-home-222 … vc-shop-360-ex'
          and (b2j.get('wave16') or {}).get('partial_items_skipped_in_range') == 13
          and (b2j.get('wave17') or {}).get('count') == 1000
          and (b2j.get('wave17') or {}).get('vocab') == 1000
          and (b2j.get('wave17') or {}).get('vocab_items') == 500
          and (b2j.get('wave17') or {}).get('vocab_words') == 500 and (b2j.get('wave17') or {}).get('vocab_examples') == 500
          and (b2j.get('wave17') or {}).get('pairs_not_split') is True
          and (b2j.get('wave17') or {}).get('voices') == {'zh-CN-XiaoxiaoNeural': 1000}
          and (b2j.get('wave17') or {}).get('textbook') == 0 and (b2j.get('wave17') or {}).get('dialects') == 0
          and (b2j.get('wave17') or {}).get('survival') == 0 and (b2j.get('wave17') or {}).get('patterns') == 0
          and (b2j.get('wave17') or {}).get('ranges', {}).get('vocab') == 'vc-shop-361 … vc-home-390-ex'
          and (b2j.get('wave17') or {}).get('partial_items_skipped_in_range') == 5
          and len(b2j.get('rizz', [])) == 70,
          {'count': b2j and b2j.get('count'), 'map_eq': bool(b2j) and b2j['map'] == bm,
           'survival': b2j and len(b2j.get('survival', [])), 'wave2': (b2j or {}).get('wave2', {}).get('count'),
           'wave3': (b2j or {}).get('wave3', {}).get('count'),
           'wave4': (b2j or {}).get('wave4', {}).get('count'),
           'wave5': (b2j or {}).get('wave5', {}).get('count'),
           'wave6': (b2j or {}).get('wave6', {}).get('count'),
           'wave7': (b2j or {}).get('wave7', {}).get('count'),
           'wave8': (b2j or {}).get('wave8', {}).get('count'),
           'wave9': (b2j or {}).get('wave9', {}).get('count'),
           'wave10': (b2j or {}).get('wave10', {}).get('count'),
           'wave11': (b2j or {}).get('wave11', {}).get('count'),
           'wave12': (b2j or {}).get('wave12', {}).get('count'),
           'wave13': (b2j or {}).get('wave13', {}).get('count'),
           'wave14': (b2j or {}).get('wave14', {}).get('count'),
           'wave15': (b2j or {}).get('wave15', {}).get('count'),
           'wave16': (b2j or {}).get('wave16', {}).get('count'), 'wave17': (b2j or {}).get('wave17', {}).get('count'),
           'rizz': b2j and len(b2j.get('rizz', []))})
    legacy_probe = {'请给我菜单。': 'sv-food-01', '我要这个。': 'sv-food-03', '我是学生。': 'pt-b-01-ex1',
                    '妈': 'py-tone-1', '谢谢': 'dl-cantonese-01-a'}
    w1_probe = {'微辣。': 'sv-food-05', '我叫大卫。': 'pt-b-07-ex1', '这个叫什么？': 'pt-b-07-ex2',
                '我要一个汉堡。': 'pt-t-07-ex1', '看起来很好吃。': 'pt-d-07-ex1',
                '我的朋友突然晕倒了。': 'sv3-emg-04'}
    w2_probe = {'真好吃啊！': 'pt-b-55-ex1', '先取票，再安检。': 'pt-t-54-ex1', '千万别忘了带护照。': 'pt-d-51-ex1',
                '行李超重了吗？': 'sv3-airport-07', '我们的护照都在钱包里。': 'sv3-emg-05',
                '我要买地铁票。': 'sv4-taxi-35'}
    w3_probe = {'银行在邮局前面。': 'pt-b-151-ex1', '停车场在大楼后面。': 'pt-b-151-ex2',
                '这不是我点的。': 'pt-t-155-ex1', '那就这么定了，周五见。': 'pt-d-146-ex1',
                '用手机可以进站吗？': 'sv4-taxi-36', '有小卡吗？': 'sv5-mobile-40'}
    w4_probe = {'他走得很快，我跟不上。': 'pt-b-249-ex1', '请说得慢一点。': 'pt-b-249-ex2',
                '房间里没有热水。': 'pt-t-259-ex1', '快点走吧，不然要迟到了。': 'pt-d-243-ex1',
                '请问地铁站在哪儿？走远吗？': 'pt-x-1601-ex1',
                '帮我剪一下卡。': 'sv5-mobile-41', '有发票吗？': 'sv5-night-69'}
    w5_probe = {'这家的面比那家好吃。': 'pt-b-337-ex1', '自己做的饭比外面的好吃。': 'pt-b-337-ex2',
                '慢慢吃，还有很多。': 'pt-d-330-ex1', '我手机没电了，怎么走？': 'pt-x-1625-ex1',
                '哪里哪里，应该的，不用客气。': 'pt-x-1161-ex1',
                '这里的音乐太吵了。': 'sv5-night-71', '我的狗好像生病了。': 'sv6-pet-07'}
    w6_probe = {'别客气，小事一桩，谁都有不方便的时候。': 'pt-x-1162-ex1', '可以开窗吗？谢谢。': 'pt-x-1792-ex1',
                '能帮我拿个椅子吗？': 'pt-x-2367-ex1', '新年快乐！万事如意！': 'pt-x-2534-ex1',
                '它从昨天开始不吃东西。': 'sv6-pet-08', '我想请一个私人教练。': 'sv6-gym-35'}
    w7_probe = {'我等了很久了，麻烦帮我看看好了没。': 'pt-x-1329-ex1', '好，明天见。': 'pt-x-1962-ex1',
                '春节快乐！': 'pt-x-2535-ex1', '客厅的灯坏了，能来修吗？': 'pt-y-1284-ex1',
                '私教课多少钱一节？': 'sv6-gym-36', '运动完真舒服。': 'sv6-gym-100'}
    w8_probe = {'我想开通手机银行，怎么办理？': 'pt-y-1144-ex1', '房间的空调不制冷了。': 'pt-y-1285-ex1',
                '520快乐！': 'pt-x-2847-ex1', '这里没有光，晚上可以看星星。': 'pt-y-1976-ex1',
                '味道不错，下次还点这家。': 'pt-y-1500-ex1', '下车时，谢谢，开车小心。': 'pt-y-1900-ex1'}
    w9_probe = {'今天路上堵，下次我们早点出发。': 'pt-y-2000-ex1', '一杯奶茶多少钱？': 'pt-b-10-ex2', '怎么卖？': 'pt-t-16-ex1',
                '你声音好好听。': 'rz-03', '早啊！出门了？': 'vb-002-lv0', '早上好！今天天气不错。': 'vb-002-lv1',
                '她聪明，而且很努力。': 'cg-004-ex', '附件是这份合同的初稿，请您过目。': 'cb-005', '我这边时间有点紧。': 'ch-006'}
    w10_probe = {'有什么好吃的？': 'vb-093-lv0', '衷心祝贺您荣升，实至名归。': 'vb-100-lv2',
                 '这家店忒贵了。': 'cg-270-ex', '慢走，有空再来！': 'cg-300-ex',
                 '这个局你去吗？': 'ch-272', '那我们下次再聚。': 'ch-300',
                 '我去年去了日本。': 'cl-005', '我抽空过去。': 'cl-200',
                 '吃了吗？': 'tb-09-real', '我很忙。': 'tb-10-tb', '请不要担心。': 'tb-214-tb',
                 '米饭': 'vc-food-06', '一碗米饭': 'vc-food-06-ex', '切菜': 'vc-verb-47-ex',
                 '长城真壮观！': 'pl-01-phrase', '驳二的展览很有创意。': 'pl-30-phrase',
                 '来半只北京烤鸭。': 'cf-01-order', '这个辣吗？': 'cf-02-check', '一碗豆浆，两根油条。': 'cf-30-order'}
    w11_probe = {'这真让我惊讶。': 'tb-215-tb', '路上小心啊！': 'tb-300-real',
                 '土豆': 'dl-tw-06-a', '馬鈴薯': 'dl-tw-06-b', '你喺邊度？': 'dl-cantonese-06-b',
                 '好唔好食？': 'dl-cantonese-66-b', '发毛': 'dl-dongbei-39-b',
                 '煮': 'vc-verb-48', '煮面': 'vc-verb-48-ex', '洗衣机': 'vc-home-26'}
    w12_probe = {'电视': 'vc-home-27', '看电视': 'vc-home-27-ex', 'T恤': 'vc-shop-96', '这件T恤是棉的。': 'vc-shop-96-ex',
                 '培训': 'vc-work-61', '新员工要培训。': 'vc-work-61-ex', '窄': 'vc-adj-58', '送': 'vc-verb-61',
                 '胡同': 'vc-place-83', '过敏': 'vc-health-10', '我们': 'vc-people-07', '咸菜': 'vc-food-61'}
    w13_probe = {'考核': 'vc-work-62', '年底考核。': 'vc-work-62-ex', '煎饼': 'vc-food-110', '大排档': 'vc-food-150',
                 '皮鞋': 'vc-shop-120', '上班要穿皮鞋。': 'vc-shop-120-ex', '正点': 'vc-place-135',
                 '系': 'vc-verb-125', '擦': 'vc-verb-130', '细': 'vc-adj-182',
                 '数周': 'vc-time-117', '这个项目需要数周时间。': 'vc-time-117-ex'}
    w14_probe = {'数月': 'vc-time-118', '他花了数月学会中文。': 'vc-time-118-ex', '松饼': 'vc-food-258', '周末做松饼当早餐。': 'vc-food-258-ex',
                 '拜年': 'vc-time-168', '折叠椅': 'vc-home-123', '嘴唇': 'vc-health-108', '堂姐': 'vc-people-116',
                 '报价': 'vc-work-124', '亏本': 'vc-work-149', '火龙果': 'vc-food-209', '菊花茶': 'vc-food-234'}
    w15_probe = {'华夫饼': 'vc-food-259', '华夫饼配蜂蜜很好吃。': 'vc-food-259-ex', '收衣服': 'vc-home-221', '快下雨了，快收衣服。': 'vc-home-221-ex',
                 '销量': 'vc-shop-206', '领事馆': 'vc-place-206', '介绍': 'vc-verb-206', '干燥': 'vc-adj-206',
                 '许多': 'vc-time-206', '拖地': 'vc-home-206', '饭店': 'vc-food-300', '过时': 'vc-adj-300'}
    w16_probe = {'摆放': 'vc-home-222', '把花瓶摆在窗边。': 'vc-home-222-ex', '上新': 'vc-shop-360', '这家店每周都上新。': 'vc-shop-360-ex',
                 '养生': 'vc-health-235', '道别': 'vc-people-242', '月薪': 'vc-work-206', '肉松': 'vc-food-306',
                 '擦拭': 'vc-home-223', '冲洗': 'vc-home-224', '牙科': 'vc-health-206', '复合': 'vc-people-206'}
    w17_probe = {'补货': 'vc-shop-361', '这个颜色缺货，正在补货。': 'vc-shop-361-ex', '火柴': 'vc-home-390', '现在很少用火柴了。': 'vc-home-390-ex',
                 '到货': 'vc-shop-363', '火山': 'vc-place-311', '归还': 'vc-verb-354', '刺眼': 'vc-adj-353',
                 '立冬': 'vc-time-311', '汤勺': 'vc-home-311', '厨房纸': 'vc-home-320', '壁画': 'vc-place-395'}
    rz_probe = {'你今天穿得真精神。': 'rz2-001'}
    check('repo: 5 legacy keys intact · 6 wave-1 + 6 wave-2 + 6 wave-3 + 7 wave-4 + 7 wave-5 + 6 wave-6 + 6 wave-7 + 6 wave-8 + 9 wave-9 + 19 wave-10 + 10 wave-11 + 12 wave-12 + 12 wave-13 + 12 wave-14 + 12 wave-15 + 12 wave-16 + 12 wave-17 + 1 Rizz keys point at chinese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w1_probe.items())
          and all(bm.get(k) == v for k, v in w2_probe.items())
          and all(bm.get(k) == v for k, v in w3_probe.items())
          and all(bm.get(k) == v for k, v in w4_probe.items())
          and all(bm.get(k) == v for k, v in w5_probe.items())
          and all(bm.get(k) == v for k, v in w6_probe.items())
          and all(bm.get(k) == v for k, v in w7_probe.items())
          and all(bm.get(k) == v for k, v in w8_probe.items())
          and all(bm.get(k) == v for k, v in w9_probe.items())
          and all(bm.get(k) == v for k, v in w10_probe.items())
          and all(bm.get(k) == v for k, v in w11_probe.items())
          and all(bm.get(k) == v for k, v in w12_probe.items())
          and all(bm.get(k) == v for k, v in w13_probe.items())
          and all(bm.get(k) == v for k, v in w14_probe.items())
          and all(bm.get(k) == v for k, v in w15_probe.items())
          and all(bm.get(k) == v for k, v in w16_probe.items())
          and all(bm.get(k) == v for k, v in w17_probe.items())
          and all(bm.get(k) == v for k, v in rz_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if bm.get(k) != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if bm.get(k) != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if bm.get(k) != w3_probe[k]],
           'bad_w4': [k for k in w4_probe if bm.get(k) != w4_probe[k]],
           'bad_w5': [k for k in w5_probe if bm.get(k) != w5_probe[k]],
           'bad_w6': [k for k in w6_probe if bm.get(k) != w6_probe[k]],
           'bad_w7': [k for k in w7_probe if bm.get(k) != w7_probe[k]],
           'bad_w8': [k for k in w8_probe if bm.get(k) != w8_probe[k]],
           'bad_w9': [k for k in w9_probe if bm.get(k) != w9_probe[k]],
           'bad_w10': [k for k in w10_probe if bm.get(k) != w10_probe[k]],
           'bad_w11': [k for k in w11_probe if bm.get(k) != w11_probe[k]],
           'bad_w12': [k for k in w12_probe if bm.get(k) != w12_probe[k]],
           'bad_w13': [k for k in w13_probe if bm.get(k) != w13_probe[k]],
           'bad_w14': [k for k in w14_probe if bm.get(k) != w14_probe[k]],
           'bad_w15': [k for k in w15_probe if bm.get(k) != w15_probe[k]],
           'bad_w16': [k for k in w16_probe if bm.get(k) != w16_probe[k]],
           'bad_w17': [k for k in w17_probe if bm.get(k) != w17_probe[k]],
           'bad_rz': [k for k in rz_probe if bm.get(k) != rz_probe[k]]})
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    hx_assets = ['hermes.js', 'hermes.css', 'scroll-tabs.js', 'tab-polish.js', 'stamp.js', 'stamp.css', 'styles.css',
                 'app-ads.txt', 'privacy.html', 'manifest.json', 'package.json', 'data-vocab.js', 'data-dialects.js',
                 'data-textbook.js', 'data-vocab-pack2.js']
    check('repo: hermes · scroll-tabs · tab-polish · stamp · app-ads · privacy · data packs kept · index.html loads hermes.css/hermes.js/scroll-tabs.js/tab-polish.js/stamp.css/stamp.js + data-vocab/dialects/textbook',
          all(os.path.exists(os.path.join(ROOT, f)) for f in hx_assets)
          and all(x in idx for x in ('hermes.css', 'hermes.js', 'scroll-tabs.js', 'tab-polish.js', 'stamp.css', 'stamp.js',
                                     'data-vocab.js', 'data-vocab-pack2.js', 'data-dialects.js', 'data-textbook.js')),
          {'missing': [f for f in hx_assets if not os.path.exists(os.path.join(ROOT, f))]})

    sync_playwright = load_playwright()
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

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['src'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def open_pattern(pg, pid, max_more=200):
        """Patterns render 12 cards per page — jump state.patPage via the page's own 더 보기 handler (#patMore)
        so the target card renders in one pass (one render of the full level list instead of 100+ clicks)."""
        sel = '#patList .pat-card[data-id="%s"]' % pid
        js = """(sel) => {
            if (document.querySelector(sel)) return true;
            const st = window.MalPopZH && window.MalPopZH.state;
            const b = document.querySelector('#patMore');
            if (st && b && !b.hidden) { st.patPage = 400; b.click(); }
            for (let i = 0; i < 40 && !document.querySelector(sel); i++) {
                const bb = document.querySelector('#patMore');
                if (!bb || bb.hidden) break;
                bb.click();
            }
            return !!document.querySelector(sel);
        }"""
        for _ in range(40):          # the ext2k/ext3k pattern packs load lazily → re-render once loaded
            if pg.evaluate(js, sel):
                return True
            pg.wait_for_timeout(250)
        return False

    def open_surv(pg, fid, max_more=60):
        """Survival renders 12 cards per page — click 더 보기 (#survMore · sync render) until fid is on screen."""
        sel = '#survList .surv-card[data-id="%s"]' % fid
        return pg.evaluate("""(sel) => {
            for (let i = 0; i < 60; i++) {
                if (document.querySelector(sel)) return true;
                const b = document.querySelector('#survMore');
                if (!b || b.hidden) return false;
                b.click();
            }
            return !!document.querySelector(sel);
        }""", sel)

    def open_voc(pg, vid, cat):
        """Vocab renders 12 cards per page — switch to the card's category pill (500-item list), then set
        state.vocPage so ONE #vocMore click renders the target card (keeps the DOM light)."""
        sel = '#vocList .voc-card[data-id="%s"]' % vid
        pg.evaluate("""(c) => {
            const p = document.querySelector('#vocPills [data-voc-cat="' + c + '"]');
            if (p && !p.classList.contains('is-active')) p.click();
        }""", cat)
        pg.wait_for_timeout(250)
        return pg.evaluate("""([vid, sel, cat]) => {
            if (document.querySelector(sel)) return true;
            const st = window.MalPopZH && window.MalPopZH.state;
            const list = window.MalPopZH.vocabData().items.filter(it => it.cat === cat);
            const idx = list.findIndex(x => x.id === vid);
            if (idx < 0 || !st) return false;
            const page = Math.floor(idx / 12) + 1;
            const b = document.querySelector('#vocMore');
            if ((st.vocPage || 1) < page) {
                st.vocPage = page - 1;
                if (b && !b.hidden) b.click(); else return false;
            }
            for (let i = 0; i < 4 && !document.querySelector(sel); i++) {
                const bb = document.querySelector('#vocMore');
                if (!bb || bb.hidden) break;
                bb.click();
            }
            return !!document.querySelector(sel);
        }""", [vid, sel, cat])

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card, ' + root + ' .surv-card, ' + root + ' .pat-card, ' + root + ' .cmp-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .cmp-listen')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.width === 0 && r.height === 0) continue;   /* hidden card body (closed dialect card) */
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B: all 363 local sample MP3 over localhost ──
        ok = 0
        bad = []
        for s in sample_files:
            try:
                with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                    if r.status == 200:
                        ok += 1
                    else:
                        bad.append((s, r.status))
            except Exception as e:  # noqa
                bad.append((s, str(e)[:40]))
        check('http: all 363 repo-local sample MP3 → 200 on the local server', ok == 363 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest context (Pro locked) ──
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)

        def route_handler(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                b2_reqs.append(url)
                route.abort()
            else:
                route.continue_()

        ctx.route('**/*', route_handler)
        e0 = []
        pg = ctx.new_page()
        hook(pg, e0)
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('ui: page loads ' + VER + ' · MalPopZH.b2AudioMap 16,570 keys · b2AudioBase chinese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopZH.b2AudioMap || {}).length") == 16570
              and pg.evaluate("() => (MalPopZH.b2AudioBase || '').indexOf('/malpop-audio/chinese/') > 0"), src)

        js = pg.evaluate("""() => ({
            w17a: MalPopZH.sampleAudioFor('补货'),
            w17b: MalPopZH.sampleAudioFor('这个颜色缺货，正在补货。'),
            w17c: MalPopZH.sampleAudioFor('火柴'),
            w17d: MalPopZH.sampleAudioFor('现在很少用火柴了。'),
            w17e: MalPopZH.sampleAudioFor('厨房纸'),
            w17f: MalPopZH.sampleAudioFor('用厨房纸擦一下手。'),
            w17g: MalPopZH.sampleAudioFor('火山'),
            w17h: MalPopZH.sampleAudioFor('归还'),
            w17i: MalPopZH.sampleAudioFor('刺眼'),
            w16a: MalPopZH.sampleAudioFor('摆放'),
            w16b: MalPopZH.sampleAudioFor('把花瓶摆在窗边。'),
            w16c: MalPopZH.sampleAudioFor('上新'),
            w16d: MalPopZH.sampleAudioFor('这家店每周都上新。'),
            w16e: MalPopZH.sampleAudioFor('养生'),
            w16f: MalPopZH.sampleAudioFor('道别'),
            w16g: MalPopZH.sampleAudioFor('月薪'),
            w16h: MalPopZH.sampleAudioFor('肉松'),
            w16i: MalPopZH.sampleAudioFor('擦拭'),
            w15a: MalPopZH.sampleAudioFor('华夫饼'),
            w15b: MalPopZH.sampleAudioFor('华夫饼配蜂蜜很好吃。'),
            w15c: MalPopZH.sampleAudioFor('收衣服'),
            w15d: MalPopZH.sampleAudioFor('快下雨了，快收衣服。'),
            w15e: MalPopZH.sampleAudioFor('销量'),
            w15f: MalPopZH.sampleAudioFor('领事馆'),
            w15g: MalPopZH.sampleAudioFor('介绍'),
            w15h: MalPopZH.sampleAudioFor('干燥'),
            w15i: MalPopZH.sampleAudioFor('许多'),
            w14a: MalPopZH.sampleAudioFor('数月'),
            w14b: MalPopZH.sampleAudioFor('他花了数月学会中文。'),
            w14c: MalPopZH.sampleAudioFor('松饼'),
            w14d: MalPopZH.sampleAudioFor('周末做松饼当早餐。'),
            w14e: MalPopZH.sampleAudioFor('亏本'),
            w14f: MalPopZH.sampleAudioFor('拜年'),
            w14g: MalPopZH.sampleAudioFor('报价'),
            w14h: MalPopZH.sampleAudioFor('嘴唇'),
            w14i: MalPopZH.sampleAudioFor('菊花茶'),
            w13a: MalPopZH.sampleAudioFor('考核'),
            w13b: MalPopZH.sampleAudioFor('年底考核。'),
            w13c: MalPopZH.sampleAudioFor('煎饼'),
            w13d: MalPopZH.sampleAudioFor('路边摊的煎饼很便宜。'),
            w13e: MalPopZH.sampleAudioFor('皮鞋'),
            w13f: MalPopZH.sampleAudioFor('正点'),
            w13g: MalPopZH.sampleAudioFor('数周'),
            w13h: MalPopZH.sampleAudioFor('这个项目需要数周时间。'),
            w13i: MalPopZH.sampleAudioFor('大排档'),
            w12a: MalPopZH.sampleAudioFor('电视'),
            w12b: MalPopZH.sampleAudioFor('看电视'),
            w12c: MalPopZH.sampleAudioFor('T恤'),
            w12d: MalPopZH.sampleAudioFor('这件T恤是棉的。'),
            w12e: MalPopZH.sampleAudioFor('培训'),
            w12f: MalPopZH.sampleAudioFor('新员工要培训。'),
            w12g: MalPopZH.sampleAudioFor('窄'),
            w12h: MalPopZH.sampleAudioFor('胡同'),
            w12i: MalPopZH.sampleAudioFor('过敏'),
            w11tb1: MalPopZH.sampleAudioFor('这真让我惊讶。'),
            w11tb2: MalPopZH.sampleAudioFor('路上小心啊！'),
            w11dla: MalPopZH.sampleAudioFor('土豆'),
            w11dlb: MalPopZH.sampleAudioFor('馬鈴薯'),
            w11hk1: MalPopZH.sampleAudioFor('你喺邊度？'),
            w11hk2: MalPopZH.sampleAudioFor('好唔好食？'),
            w11dlend: MalPopZH.sampleAudioFor('发毛'),
            w11vc1: MalPopZH.sampleAudioFor('煮'),
            w11vc2: MalPopZH.sampleAudioFor('煮面'),
            w11vc3: MalPopZH.sampleAudioFor('洗衣机'),
            w10v0: MalPopZH.sampleAudioFor('有什么好吃的？'),
            w10v2: MalPopZH.sampleAudioFor('衷心祝贺您荣升，实至名归。'),
            w10g1: MalPopZH.sampleAudioFor('这家店忒贵了。'),
            w10g2: MalPopZH.sampleAudioFor('慢走，有空再来！'),
            w10h1: MalPopZH.sampleAudioFor('这个局你去吗？'),
            w10h2: MalPopZH.sampleAudioFor('那我们下次再聚。'),
            w10l1: MalPopZH.sampleAudioFor('我去年去了日本。'),
            w10l2: MalPopZH.sampleAudioFor('我抽空过去。'),
            w10t1: MalPopZH.sampleAudioFor('吃了吗？'),
            w10t2: MalPopZH.sampleAudioFor('我很忙。'),
            w10t3: MalPopZH.sampleAudioFor('请不要担心。'),
            w10vc: MalPopZH.sampleAudioFor('米饭'),
            w10vce: MalPopZH.sampleAudioFor('一碗米饭'),
            w10vce2: MalPopZH.sampleAudioFor('切菜'),
            w10pl1: MalPopZH.sampleAudioFor('长城真壮观！'),
            w10pl2: MalPopZH.sampleAudioFor('驳二的展览很有创意。'),
            w10cf1: MalPopZH.sampleAudioFor('来半只北京烤鸭。'),
            w10cf2: MalPopZH.sampleAudioFor('这个辣吗？'),
            w10cf3: MalPopZH.sampleAudioFor('一碗豆浆，两根油条。'),
            w9d: MalPopZH.sampleAudioFor('今天路上堵，下次我们早点出发。'),
            w9b: MalPopZH.sampleAudioFor('一杯奶茶多少钱？'),
            w9t: MalPopZH.sampleAudioFor('怎么卖？'),
            w9rz: MalPopZH.sampleAudioFor('你声音好好听。'),
            w9v0: MalPopZH.sampleAudioFor('早啊！出门了？'),
            w9v1: MalPopZH.sampleAudioFor('早上好！今天天气不错。'),
            w9g: MalPopZH.sampleAudioFor('她聪明，而且很努力。'),
            w9biz: MalPopZH.sampleAudioFor('附件是这份合同的初稿，请您过目。'),
            w9h: MalPopZH.sampleAudioFor('我这边时间有点紧。'),
            w8: MalPopZH.sampleAudioFor('我想开通手机银行，怎么办理？'),
            w8b: MalPopZH.sampleAudioFor('房间的空调不制冷了。'),
            w8c: MalPopZH.sampleAudioFor('520快乐！'),
            w8d: MalPopZH.sampleAudioFor('这里没有光，晚上可以看星星。'),
            w8e: MalPopZH.sampleAudioFor('味道不错，下次还点这家。'),
            w8f: MalPopZH.sampleAudioFor('下车时，谢谢，开车小心。'),
            w7: MalPopZH.sampleAudioFor('我等了很久了，麻烦帮我看看好了没。'),
            w7b: MalPopZH.sampleAudioFor('好，明天见。'),
            w7c: MalPopZH.sampleAudioFor('春节快乐！'),
            w7d: MalPopZH.sampleAudioFor('客厅的灯坏了，能来修吗？'),
            w7e: MalPopZH.sampleAudioFor('私教课多少钱一节？'),
            w7f: MalPopZH.sampleAudioFor('运动完真舒服。'),
            w6: MalPopZH.sampleAudioFor('别客气，小事一桩，谁都有不方便的时候。'),
            w6b: MalPopZH.sampleAudioFor('可以开窗吗？谢谢。'),
            w6c: MalPopZH.sampleAudioFor('它从昨天开始不吃东西。'),
            w6d: MalPopZH.sampleAudioFor('我想请一个私人教练。'),
            w6e: MalPopZH.sampleAudioFor('新年快乐！万事如意！'),
            w5: MalPopZH.sampleAudioFor('这家的面比那家好吃。'),
            w5b: MalPopZH.sampleAudioFor('我手机没电了，怎么走？'),
            w5c: MalPopZH.sampleAudioFor('我的狗好像生病了。'),
            w5d: MalPopZH.sampleAudioFor('这里的音乐太吵了。'),
            w5e: MalPopZH.sampleAudioFor('哪里哪里，应该的，不用客气。'),
            w4: MalPopZH.sampleAudioFor('帮我剪一下卡。'),
            w4b: MalPopZH.sampleAudioFor('他走得很快，我跟不上。'),
            w4c: MalPopZH.sampleAudioFor('有个洞。'),
            w4d: MalPopZH.sampleAudioFor('请问地铁站在哪儿？走远吗？'),
            w3: MalPopZH.sampleAudioFor('有小卡吗？'),
            w3b: MalPopZH.sampleAudioFor('银行在邮局前面。'),
            w2: MalPopZH.sampleAudioFor('行李超重了吗？'),
            w1: MalPopZH.sampleAudioFor('微辣。'),
            local: MalPopZH.sampleAudioFor('请给我菜单。'),
            b2slow: MalPopZH.sampleAudioFor('  那就这么定了，周五见。 '),
            none: MalPopZH.sampleAudioFor('zzz not a mapped sentence zzz'),
            fn: MalPopZH.b2AudioFor('有发票吗？')
        })""")
        check('js: sampleAudioFor() = local audio/sample first → B2 URL second (whitespace-normalised) → null third',
              js['w17a'] == B2_BASE + 'vc-shop-361.mp3' and js['w17b'] == B2_BASE + 'vc-shop-361-ex.mp3'
              and js['w17c'] == B2_BASE + 'vc-home-390.mp3' and js['w17d'] == B2_BASE + 'vc-home-390-ex.mp3'
              and js['w17e'] == B2_BASE + 'vc-home-320.mp3' and js['w17f'] == B2_BASE + 'vc-home-320-ex.mp3'
              and js['w17g'] == B2_BASE + 'vc-place-311.mp3' and js['w17h'] == B2_BASE + 'vc-verb-354.mp3'
              and js['w17i'] == B2_BASE + 'vc-adj-353.mp3'
              and js['w16a'] == B2_BASE + 'vc-home-222.mp3' and js['w16b'] == B2_BASE + 'vc-home-222-ex.mp3'
              and js['w16c'] == B2_BASE + 'vc-shop-360.mp3' and js['w16d'] == B2_BASE + 'vc-shop-360-ex.mp3'
              and js['w16e'] == B2_BASE + 'vc-health-235.mp3' and js['w16f'] == B2_BASE + 'vc-people-242.mp3'
              and js['w16g'] == B2_BASE + 'vc-work-206.mp3' and js['w16h'] == B2_BASE + 'vc-food-306.mp3'
              and js['w16i'] == B2_BASE + 'vc-home-223.mp3'
              and js['w15a'] == B2_BASE + 'vc-food-259.mp3' and js['w15b'] == B2_BASE + 'vc-food-259-ex.mp3'
              and js['w15c'] == B2_BASE + 'vc-home-221.mp3' and js['w15d'] == B2_BASE + 'vc-home-221-ex.mp3'
              and js['w15e'] == B2_BASE + 'vc-shop-206.mp3' and js['w15f'] == B2_BASE + 'vc-place-206.mp3'
              and js['w15g'] == B2_BASE + 'vc-verb-206.mp3' and js['w15h'] == B2_BASE + 'vc-adj-206.mp3'
              and js['w15i'] == B2_BASE + 'vc-time-206.mp3'
              and js['w14a'] == B2_BASE + 'vc-time-118.mp3' and js['w14b'] == B2_BASE + 'vc-time-118-ex.mp3'
              and js['w14c'] == B2_BASE + 'vc-food-258.mp3' and js['w14d'] == B2_BASE + 'vc-food-258-ex.mp3'
              and js['w14e'] == B2_BASE + 'vc-work-149.mp3' and js['w14f'] == B2_BASE + 'vc-time-168.mp3'
              and js['w14g'] == B2_BASE + 'vc-work-124.mp3' and js['w14h'] == B2_BASE + 'vc-health-108.mp3'
              and js['w14i'] == B2_BASE + 'vc-food-234.mp3'
              and js['w13a'] == B2_BASE + 'vc-work-62.mp3' and js['w13b'] == B2_BASE + 'vc-work-62-ex.mp3'
              and js['w13c'] == B2_BASE + 'vc-food-110.mp3' and js['w13d'] == B2_BASE + 'vc-food-110-ex.mp3'
              and js['w13e'] == B2_BASE + 'vc-shop-120.mp3' and js['w13f'] == B2_BASE + 'vc-place-135.mp3'
              and js['w13g'] == B2_BASE + 'vc-time-117.mp3' and js['w13h'] == B2_BASE + 'vc-time-117-ex.mp3'
              and js['w13i'] == B2_BASE + 'vc-food-150.mp3'
              and js['w12a'] == B2_BASE + 'vc-home-27.mp3' and js['w12b'] == B2_BASE + 'vc-home-27-ex.mp3'
              and js['w12c'] == B2_BASE + 'vc-shop-96.mp3' and js['w12d'] == B2_BASE + 'vc-shop-96-ex.mp3'
              and js['w12e'] == B2_BASE + 'vc-work-61.mp3' and js['w12f'] == B2_BASE + 'vc-work-61-ex.mp3'
              and js['w12g'] == B2_BASE + 'vc-adj-58.mp3' and js['w12h'] == B2_BASE + 'vc-place-83.mp3'
              and js['w12i'] == B2_BASE + 'vc-health-10.mp3'
              and js['w11tb1'] == B2_BASE + 'tb-215-tb.mp3' and js['w11tb2'] == B2_BASE + 'tb-300-real.mp3'
              and js['w11dla'] == B2_BASE + 'dl-tw-06-a.mp3' and js['w11dlb'] == B2_BASE + 'dl-tw-06-b.mp3'
              and js['w11hk1'] == B2_BASE + 'dl-cantonese-06-b.mp3' and js['w11hk2'] == B2_BASE + 'dl-cantonese-66-b.mp3'
              and js['w11dlend'] == B2_BASE + 'dl-dongbei-39-b.mp3'
              and js['w11vc1'] == B2_BASE + 'vc-verb-48.mp3' and js['w11vc2'] == B2_BASE + 'vc-verb-48-ex.mp3'
              and js['w11vc3'] == B2_BASE + 'vc-home-26.mp3'
              and js['w10v0'] == B2_BASE + 'vb-093-lv0.mp3' and js['w10v2'] == B2_BASE + 'vb-100-lv2.mp3'
              and js['w10g1'] == B2_BASE + 'cg-270-ex.mp3' and js['w10g2'] == B2_BASE + 'cg-300-ex.mp3'
              and js['w10h1'] == B2_BASE + 'ch-272.mp3' and js['w10h2'] == B2_BASE + 'ch-300.mp3'
              and js['w10l1'] == B2_BASE + 'cl-005.mp3' and js['w10l2'] == B2_BASE + 'cl-200.mp3'
              and js['w10t1'] == B2_BASE + 'tb-09-real.mp3' and js['w10t2'] == B2_BASE + 'tb-10-tb.mp3'
              and js['w10t3'] == B2_BASE + 'tb-214-tb.mp3'
              and js['w10vc'] == B2_BASE + 'vc-food-06.mp3' and js['w10vce'] == B2_BASE + 'vc-food-06-ex.mp3'
              and js['w10vce2'] == B2_BASE + 'vc-verb-47-ex.mp3'
              and js['w10pl1'] == B2_BASE + 'pl-01-phrase.mp3' and js['w10pl2'] == B2_BASE + 'pl-30-phrase.mp3'
              and js['w10cf1'] == B2_BASE + 'cf-01-order.mp3' and js['w10cf2'] == B2_BASE + 'cf-02-check.mp3'
              and js['w10cf3'] == B2_BASE + 'cf-30-order.mp3'
              and js['w9d'] == B2_BASE + 'pt-y-2000-ex1.mp3' and js['w9b'] == B2_BASE + 'pt-b-10-ex2.mp3'
              and js['w9t'] == B2_BASE + 'pt-t-16-ex1.mp3' and js['w9rz'] == B2_BASE + 'rz-03.mp3'
              and js['w9v0'] == B2_BASE + 'vb-002-lv0.mp3' and js['w9v1'] == B2_BASE + 'vb-002-lv1.mp3'
              and js['w9g'] == B2_BASE + 'cg-004-ex.mp3' and js['w9biz'] == B2_BASE + 'cb-005.mp3'
              and js['w9h'] == B2_BASE + 'ch-006.mp3'
              and js['w8'] == B2_BASE + 'pt-y-1144-ex1.mp3' and js['w8b'] == B2_BASE + 'pt-y-1285-ex1.mp3'
              and js['w8c'] == B2_BASE + 'pt-x-2847-ex1.mp3' and js['w8d'] == B2_BASE + 'pt-y-1976-ex1.mp3'
              and js['w8e'] == B2_BASE + 'pt-y-1500-ex1.mp3' and js['w8f'] == B2_BASE + 'pt-y-1900-ex1.mp3'
              and js['w7'] == B2_BASE + 'pt-x-1329-ex1.mp3' and js['w7b'] == B2_BASE + 'pt-x-1962-ex1.mp3'
              and js['w7c'] == B2_BASE + 'pt-x-2535-ex1.mp3' and js['w7d'] == B2_BASE + 'pt-y-1284-ex1.mp3'
              and js['w7e'] == B2_BASE + 'sv6-gym-36.mp3' and js['w7f'] == B2_BASE + 'sv6-gym-100.mp3'
              and js['w6'] == B2_BASE + 'pt-x-1162-ex1.mp3' and js['w6b'] == B2_BASE + 'pt-x-1792-ex1.mp3'
              and js['w6c'] == B2_BASE + 'sv6-pet-08.mp3' and js['w6d'] == B2_BASE + 'sv6-gym-35.mp3'
              and js['w6e'] == B2_BASE + 'pt-x-2534-ex1.mp3'
              and js['w5'] == B2_BASE + 'pt-b-337-ex1.mp3' and js['w5b'] == B2_BASE + 'pt-x-1625-ex1.mp3'
              and js['w5c'] == B2_BASE + 'sv6-pet-07.mp3' and js['w5d'] == B2_BASE + 'sv5-night-71.mp3'
              and js['w5e'] == B2_BASE + 'pt-x-1161-ex1.mp3'
              and js['w4'] == B2_BASE + 'sv5-mobile-41.mp3' and js['w4b'] == B2_BASE + 'pt-b-249-ex1.mp3'
              and js['w4c'] == B2_BASE + 'sv5-laundry-53.mp3' and js['w4d'] == B2_BASE + 'pt-x-1601-ex1.mp3'
              and js['w3'] == B2_BASE + 'sv5-mobile-40.mp3' and js['w3b'] == B2_BASE + 'pt-b-151-ex1.mp3'
              and js['w2'] == B2_BASE + 'sv3-airport-07.mp3' and js['w1'] == B2_BASE + 'sv-food-05.mp3'
              and js['local'] == 'audio/sample/sv-food-01.mp3'
              and js['b2slow'] == B2_BASE + 'pt-d-146-ex1.mp3' and js['none'] is None
              and js['fn'] == B2_BASE + 'sv5-night-69.mp3', js)

        # guest lock on the wave-1, wave-2 and wave-3 PRO survival clips
        pg.evaluate("() => MalPopZH.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-food-05"]', timeout=25000)
        locked05 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-food-05\\\"].is-locked')")
        check('ui: guest — wave-1 PRO clip sv-food-05 stays locked (Pro gate kept)',
              locked05 and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': locked05})
        pg.click('#survPills [data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv3-airport-07"]', timeout=25000)
        locked07 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv3-airport-07\\\"].is-locked')")
        check('ui: guest — wave-2 PRO clip sv3-airport-07 stays locked (Pro gate kept)',
              locked07 and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': locked07})
        pg.click('#survPills [data-surv-cat="bank"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-bank-06"]', timeout=25000)
        locked06 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv5-bank-06\\\"].is-locked')")
        check('ui: guest — wave-3 PRO clip sv5-bank-06 stays locked (Pro gate kept)',
              locked06 and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': locked06})
        pg.click('#survPills [data-surv-cat="laundry"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-laundry-06"]', timeout=25000)
        lockedL6 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv5-laundry-06\\\"]').classList.contains('is-locked')")
        check('ui: guest — wave-4 PRO clip sv5-laundry-06 stays locked (Pro gate kept)',
              lockedL6 and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': lockedL6})
        pg.click('#survPills [data-surv-cat="pet"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-pet-07"]', timeout=25000)
        lockedP7 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv6-pet-07\\\"]').classList.contains('is-locked')")
        check('ui: guest — wave-5 PRO clip sv6-pet-07 stays locked (Pro gate kept)',
              lockedP7 and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': lockedP7})
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-pet-08"]', timeout=25000)
        lockedP8 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv6-pet-08\\\"]').classList.contains('is-locked')")
        check('ui: guest — wave-6 PRO clip sv6-pet-08 stays locked (Pro gate kept)',
              lockedP8 and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': lockedP8})
        pg.click('#survPills [data-surv-cat="gym"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-gym-01"]', timeout=25000)
        gOpened = open_surv(pg, 'sv6-gym-36')
        lockedG36 = gOpened and pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv6-gym-36\\\"]').classList.contains('is-locked')")
        check('ui: guest — wave-7 PRO clip sv6-gym-36 stays locked (Pro gate kept)',
              bool(lockedG36) and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': lockedG36, 'opened': gOpened})

        # guest: wave-9 PRO clip Rizz rz-03 stays locked
        pg.evaluate("() => MalPopZH.selectTab('vibe')")
        pg.wait_for_selector('#vibeSeg [data-vibe-mode="rizz"]', timeout=20000)
        pg.click('#vibeSeg [data-vibe-mode="rizz"]')
        pg.wait_for_selector('#rizzList .rz-card[data-id="rz-03"]', timeout=20000)
        lockedRZ = pg.evaluate("() => !!document.querySelector('#rizzList .rz-card[data-id=\\\"rz-03\\\"]').classList.contains('is-locked')")
        check('ui: guest — wave-9 PRO clip Rizz rz-03 stays locked (Pro gate kept)',
              bool(lockedRZ) and pg.evaluate("() => MalPopZH.isPro()") is False, {'locked': lockedRZ})

        # guest: wave-10 PRO clips — Literal cl-005 · Textbook tb-09 · Vocab vc-food-06 stay locked
        pg.evaluate("() => MalPopZH.selectTab('literal')")
        pg.wait_for_selector('#litList .lit-card[data-lit-id="cl-005"]', timeout=30000)
        lockedLit = pg.evaluate("() => !!document.querySelector('#litList .lit-card[data-lit-id=\"cl-005\"]').classList.contains('is-locked')")
        pg.evaluate("() => MalPopZH.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-09"]', timeout=30000)
        lockedTb = pg.evaluate("() => !!document.querySelector('#textbookList .tb-card[data-id=\"tb-09\"]').classList.contains('is-locked')")
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card[data-id="vc-food-06"]', timeout=30000)
        lockedVc = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"vc-food-06\"]').classList.contains('is-locked')")
        check('ui: guest — wave-10 PRO clips Literal cl-005 · Textbook tb-09 · Vocab vc-food-06 stay locked (Pro gate kept)',
              bool(lockedLit) and bool(lockedTb) and bool(lockedVc) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'literal': lockedLit, 'textbook': lockedTb, 'vocab': lockedVc})

        # guest: wave-11 PRO clips — Textbook tb-215 · Dialects dl-tw-06 stay locked
        pg.evaluate("() => MalPopZH.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-215"]', timeout=30000)
        lockedTb11 = pg.evaluate("(sel) => !!document.querySelector(sel).classList.contains('is-locked')", '#textbookList .tb-card[data-id="tb-215"]')
        pg.evaluate("() => MalPopZH.selectTab('dialects')")
        pg.wait_for_selector('#dialList .cmp-card[data-dial="dl-tw-06"]', timeout=30000)
        lockedDl11 = pg.evaluate("(sel) => !!document.querySelector(sel).classList.contains('is-locked')", '#dialList .cmp-card[data-dial="dl-tw-06"]')
        check('ui: guest — wave-11 PRO clips Textbook tb-215 · Dialects dl-tw-06 stay locked (Pro gate kept)',
              bool(lockedTb11) and bool(lockedDl11) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'textbook': lockedTb11, 'dialects': lockedDl11})

        # guest: wave-12 PRO clips — Vocab vc-home-27 · vc-work-61 stay locked
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        g12a = open_voc(pg, 'vc-home-27', 'home')
        lockedV27 = g12a and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-home-27"]')
        g12b = open_voc(pg, 'vc-work-61', 'work')
        lockedV61 = g12b and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-work-61"]')
        check('ui: guest — wave-12 PRO clips Vocab vc-home-27 · vc-work-61 stay locked (Pro gate kept)',
              bool(lockedV27) and bool(lockedV61) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'opened': [g12a, g12b], 'vc-home-27': lockedV27, 'vc-work-61': lockedV61})

        # guest: wave-13 PRO clips — Vocab vc-work-62 · vc-time-117 stay locked
        g13a = open_voc(pg, 'vc-work-62', 'work')
        lockedV62 = g13a and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-work-62"]')
        g13b = open_voc(pg, 'vc-time-117', 'time')
        lockedV117 = g13b and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-time-117"]')
        check('ui: guest — wave-13 PRO clips Vocab vc-work-62 · vc-time-117 stay locked (Pro gate kept)',
              bool(lockedV62) and bool(lockedV117) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'opened': [g13a, g13b], 'vc-work-62': lockedV62, 'vc-time-117': lockedV117})

        # guest: wave-14 PRO clips — Vocab vc-time-118 · vc-food-258 stay locked
        g14a = open_voc(pg, 'vc-time-118', 'time')
        lockedV118 = g14a and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-time-118"]')
        g14b = open_voc(pg, 'vc-food-258', 'food')
        lockedV258 = g14b and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-food-258"]')
        check('ui: guest — wave-14 PRO clips Vocab vc-time-118 · vc-food-258 stay locked (Pro gate kept)',
              bool(lockedV118) and bool(lockedV258) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'opened': [g14a, g14b], 'vc-time-118': lockedV118, 'vc-food-258': lockedV258})

        # guest: wave-15 PRO clips — Vocab vc-food-259 · vc-home-221 stay locked
        g15a = open_voc(pg, 'vc-food-259', 'food')
        lockedV259 = g15a and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-food-259"]')
        g15b = open_voc(pg, 'vc-home-221', 'home')
        lockedV221 = g15b and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-home-221"]')
        check('ui: guest — wave-15 PRO clips Vocab vc-food-259 · vc-home-221 stay locked (Pro gate kept)',
              bool(lockedV259) and bool(lockedV221) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'opened': [g15a, g15b], 'vc-food-259': lockedV259, 'vc-home-221': lockedV221})

        # guest: wave-16 PRO clips — Vocab vc-home-222 · vc-shop-360 stay locked
        g16a = open_voc(pg, 'vc-home-222', 'home')
        lockedV222 = g16a and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-home-222"]')
        g16b = open_voc(pg, 'vc-shop-360', 'shop')
        lockedV360 = g16b and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-shop-360"]')
        check('ui: guest — wave-16 PRO clips Vocab vc-home-222 · vc-shop-360 stay locked (Pro gate kept)',
              bool(lockedV222) and bool(lockedV360) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'opened': [g16a, g16b], 'vc-home-222': lockedV222, 'vc-shop-360': lockedV360})

        # guest: wave-17 PRO clips — Vocab vc-shop-361 · vc-home-390 stay locked
        g17a = open_voc(pg, 'vc-shop-361', 'shop')
        lockedV361 = g17a and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-shop-361"]')
        g17b = open_voc(pg, 'vc-home-390', 'home')
        lockedV390 = g17b and pg.evaluate("(sel) => !!document.querySelector(sel) && document.querySelector(sel).classList.contains('is-locked')", '#vocList .voc-card[data-id="vc-home-390"]')
        check('ui: guest — wave-17 PRO clips Vocab vc-shop-361 · vc-home-390 stay locked (Pro gate kept)',
              bool(lockedV361) and bool(lockedV390) and pg.evaluate("() => MalPopZH.isPro()") is False,
              {'opened': [g17a, g17b], 'vc-shop-361': lockedV361, 'vc-home-390': lockedV390})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        # ── hermes v1.0 regression (2026-12-31): tabs 15 → 5 core + More · #hxBar ──
        HX_STATE = """() => {
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.querySelector('#hxMoreBtn');
            const tabs = Array.from(document.querySelectorAll('.mode-tabs .mode-tab'));
            const shown = tabs.filter(t => getComputedStyle(t).display !== 'none');
            const act = tabs.filter(t => t.classList.contains('is-active')).map(t => t.getAttribute('data-tab'));
            const bar = document.querySelector('#hxBar');
            return {btn: !!btn, expanded: btn && btn.getAttribute('aria-expanded'),
                    collapsed: !!nav && nav.classList.contains('is-collapsed'), open: !!nav && nav.classList.contains('is-open'),
                    tabs: tabs.length, extra: tabs.filter(t => t.classList.contains('hx-x')).length,
                    shown: shown.map(t => t.getAttribute('data-tab')), active: act,
                    bar: !!bar, barH: bar ? Math.round(bar.getBoundingClientRect().height) : 0,
                    over: document.documentElement.scrollWidth > window.innerWidth + 1};
        }"""
        hx0 = pg.evaluate(HX_STATE)
        check('hermes: collapsed on load — 15 tabs → 5 core visible (pinyin · vocab · patterns · survival · textbook) · 10 .hx-x hidden · #hxMoreBtn aria-expanded=false · #hxBar present',
              hx0['btn'] and hx0['expanded'] == 'false' and hx0['collapsed'] and not hx0['open']
              and hx0['tabs'] == 15 and hx0['extra'] == 10
              and hx0['shown'] == ['pinyin', 'vocab', 'patterns', 'survival', 'textbook']
              and hx0['bar'] and hx0['barH'] > 0 and not hx0['over'], hx0)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(450)
        hx1 = pg.evaluate(HX_STATE)
        check('hermes: More → aria-expanded=true · .is-open · all 15 tabs visible · no horizontal overflow',
              hx1['expanded'] == 'true' and hx1['open'] and len(hx1['shown']) == 15 and not hx1['over'],
              {k: hx1[k] for k in ('expanded', 'open', 'tabs', 'shown', 'over')})
        pg.click('#tab-dialects')
        pg.wait_for_timeout(400)
        hx2 = pg.evaluate(HX_STATE)
        dial_ok = pg.evaluate("() => document.querySelectorAll('#dialList .cmp-card').length")
        check('hermes: real click on the previously hidden Dialects tab → tab active · #dialList renders 400 cards',
              hx2['active'] == ['dialects'] and dial_ok == 400, {'active': hx2['active'], 'cards': dial_ok})
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(450)
        hx3 = pg.evaluate(HX_STATE)
        check('hermes: collapse with an extra tab active → falls back to a core tab (hermes safe switch) · 5 visible · no overflow',
              hx3['collapsed'] and hx3['expanded'] == 'false' and len(hx3['shown']) == 5
              and len(hx3['active']) == 1 and hx3['active'][0] in ('pinyin', 'vocab', 'patterns', 'survival', 'textbook')
              and not hx3['over'], {k: hx3[k] for k in ('collapsed', 'expanded', 'shown', 'active', 'over')})
        pg.evaluate("() => MalPopZH.selectTab('survival')")
        pg.click('#survPills [data-surv-cat="gym"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-gym-01"]', timeout=25000)
        unlockedG36 = open_surv(pg, 'sv6-gym-36') and pg.evaluate("() => MalPopZH.isPro() && !document.querySelector('#survList .surv-card[data-id=\\\"sv6-gym-36\\\"]').classList.contains('is-locked')")
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv6-gym-36"] .actions .act-primary')
        st = wait_audio(pg, '/chinese/audio/b2/sv6-gym-36.mp3')
        check('ui: Pro — wave-7 sv6-gym-36 Listen → B2 stream chinese/audio/b2/sv6-gym-36.mp3 at 1.0x',
              unlockedG36 and bool(st['last']) and st['last']['src'] == B2_BASE + 'sv6-gym-36.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlockedG36, 'last': st['last']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('chinese/audio/b2/sv6-gym-36.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#survList .surv-card[data-id="sv6-gym-36"] .actions .act-soft')
        pg.wait_for_timeout(300)
        st2 = wait_audio(pg, '/chinese/audio/b2/sv6-gym-36.mp3')
        check('ui: sv6-gym-36 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['src'] == B2_BASE + 'sv6-gym-36.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])

        # wave-6 still plays from B2 after the map extension
        pg.click('#survPills [data-surv-cat="pet"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-pet-08"]', timeout=25000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv6-pet-08"] .actions .act-primary')
        stw6 = wait_audio(pg, '/chinese/audio/b2/sv6-pet-08.mp3')
        check('ui: wave-6 key kept — sv6-pet-08 still → B2 stream chinese/audio/b2/sv6-pet-08.mp3',
              bool(stw6['last']) and stw6['last']['src'] == B2_BASE + 'sv6-pet-08.mp3', stw6['last'])

        # wave-5 still plays from B2 after the map extension
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv6-pet-07"] .actions .act-primary')
        stw5 = wait_audio(pg, '/chinese/audio/b2/sv6-pet-07.mp3')
        check('ui: wave-5 key kept — sv6-pet-07 still → B2 stream chinese/audio/b2/sv6-pet-07.mp3',
              bool(stw5['last']) and stw5['last']['src'] == B2_BASE + 'sv6-pet-07.mp3', stw5['last'])

        # wave-7 last Survival PRO card (sv6-gym-100 · finishes Survival PRO 100%)
        pg.click('#survPills [data-surv-cat="gym"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv6-gym-01"]', timeout=25000)
        openedG100 = open_surv(pg, 'sv6-gym-100')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv6-gym-100"] .actions .act-primary')
        stSpa = wait_audio(pg, '/chinese/audio/b2/sv6-gym-100.mp3')
        check('ui: wave-7 Survival last PRO card sv6-gym-100 Listen → B2 stream chinese/audio/b2/sv6-gym-100.mp3',
              openedG100 and bool(stSpa['last']) and stSpa['last']['src'] == B2_BASE + 'sv6-gym-100.mp3', stSpa['last'])

        # wave-4 still plays from B2 after the map extension
        pg.click('#survPills [data-surv-cat="laundry"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-laundry-06"]', timeout=25000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv5-laundry-06"] .actions .act-primary')
        stw4 = wait_audio(pg, '/chinese/audio/b2/sv5-laundry-06.mp3')
        check('ui: wave-4 key kept — sv5-laundry-06 still → B2 stream chinese/audio/b2/sv5-laundry-06.mp3',
              bool(stw4['last']) and stw4['last']['src'] == B2_BASE + 'sv5-laundry-06.mp3', stw4['last'])

        # wave-3 still plays from B2 after the map extension
        pg.click('#survPills [data-surv-cat="bank"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-bank-06"]', timeout=25000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv5-bank-06"] .actions .act-primary')
        stw3 = wait_audio(pg, '/chinese/audio/b2/sv5-bank-06.mp3')
        check('ui: wave-3 key kept — sv5-bank-06 still → B2 stream chinese/audio/b2/sv5-bank-06.mp3',
              bool(stw3['last']) and stw3['last']['src'] == B2_BASE + 'sv5-bank-06.mp3', stw3['last'])

        # wave-2 still plays from B2 after the map extension
        pg.click('#survPills [data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv3-airport-07"]', timeout=25000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv3-airport-07"] .actions .act-primary')
        stw2 = wait_audio(pg, '/chinese/audio/b2/sv3-airport-07.mp3')
        check('ui: wave-2 key kept — sv3-airport-07 still → B2 stream chinese/audio/b2/sv3-airport-07.mp3',
              bool(stw2['last']) and stw2['last']['src'] == B2_BASE + 'sv3-airport-07.mp3', stw2['last'])

        # wave-1 still plays from B2 after the map extension + local-first kept
        pg.click('#survPills [data-surv-cat="all"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-food-05"]', timeout=25000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv-food-05"] .actions .act-primary')
        stw = wait_audio(pg, '/chinese/audio/b2/sv-food-05.mp3')
        check('ui: wave-1 key kept — sv-food-05 still → B2 stream chinese/audio/b2/sv-food-05.mp3',
              bool(stw['last']) and stw['last']['src'] == B2_BASE + 'sv-food-05.mp3', stw['last'])

        # local-first: a repo-local sample card still plays audio/sample
        pg.click('#survList .surv-card[data-id="sv-food-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/audio/sample/sv-food-01.mp3')
        check('ui: local-first kept — sv-food-01 → audio/sample/sv-food-01.mp3 (not B2)',
              bool(st3['last']) and st3['last']['src'].endswith('/audio/sample/sv-food-01.mp3') and st3['paused'] is False,
              st3['last'])

        # Patterns: beginner / travel / daily wave-7 PRO single-example patterns
        pg.evaluate("() => MalPopZH.selectTab('patterns')")
        pg.click('#patPills [data-pat-level="beginner"]')
        opened = open_pattern(pg, 'pt-x-1329')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-x-1329"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/chinese/audio/b2/pt-x-1329-ex1.mp3')
        check('ui: Patterns beginner pt-x-1329 ex1 (wave-7 single-example) → B2 stream pt-x-1329-ex1.mp3',
              opened and bool(st4['last']) and st4['last']['src'] == B2_BASE + 'pt-x-1329-ex1.mp3',
              {'opened': opened, 'ex1': st4['last']})
        opened6 = open_pattern(pg, 'pt-x-1162')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-x-1162"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/chinese/audio/b2/pt-x-1162-ex1.mp3')
        check('ui: wave-6 pattern kept — pt-x-1162 ex1 still → B2 stream pt-x-1162-ex1.mp3',
              opened6 and bool(st6['last']) and st6['last']['src'] == B2_BASE + 'pt-x-1162-ex1.mp3', st6['last'])
        pg.click('#patPills [data-pat-level="travel"]')
        opened7 = open_pattern(pg, 'pt-x-1962')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-x-1962"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/chinese/audio/b2/pt-x-1962-ex1.mp3')
        openedL = open_pattern(pg, 'pt-y-1284')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-y-1284"] .pat-ex:nth-child(1) .act-primary')
        stL = wait_audio(pg, '/chinese/audio/b2/pt-y-1284-ex1.mp3')
        pg.click('#patPills [data-pat-level="daily"]')
        opened8 = open_pattern(pg, 'pt-x-2535')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-x-2535"] .pat-ex:nth-child(1) .act-primary')
        st8 = wait_audio(pg, '/chinese/audio/b2/pt-x-2535-ex1.mp3')
        check('ui: Patterns travel pt-x-1962 ex1 + travel last pt-y-1284 ex1 + daily pt-x-2535 ex1 → B2 stream',
              opened7 and openedL and opened8 and bool(st7['last']) and st7['last']['src'] == B2_BASE + 'pt-x-1962-ex1.mp3'
              and bool(stL['last']) and stL['last']['src'] == B2_BASE + 'pt-y-1284-ex1.mp3'
              and bool(st8['last']) and st8['last']['src'] == B2_BASE + 'pt-x-2535-ex1.mp3',
              {'travel': st7['last'], 'travel_last': stL['last'], 'daily': st8['last']})
        # wave-8 single-example PRO patterns: beginner pt-y-1144 · travel pt-y-1285 · daily pt-x-2847 … daily last pt-y-1976
        pg.click('#patPills [data-pat-level="beginner"]')
        op8b = open_pattern(pg, 'pt-y-1144')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-y-1144"] .pat-ex:nth-child(1) .act-primary')
        st8b = wait_audio(pg, '/chinese/audio/b2/pt-y-1144-ex1.mp3')
        pg.click('#patPills [data-pat-level="travel"]')
        op8t = open_pattern(pg, 'pt-y-1285')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-y-1285"] .pat-ex:nth-child(1) .act-primary')
        st8t = wait_audio(pg, '/chinese/audio/b2/pt-y-1285-ex1.mp3')
        pg.click('#patPills [data-pat-level="daily"]')
        op8d = open_pattern(pg, 'pt-x-2847')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-x-2847"] .pat-ex:nth-child(1) .act-primary')
        st8d = wait_audio(pg, '/chinese/audio/b2/pt-x-2847-ex1.mp3')
        op8e = open_pattern(pg, 'pt-y-1976')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-y-1976"] .pat-ex:nth-child(1) .act-primary')
        st8e = wait_audio(pg, '/chinese/audio/b2/pt-y-1976-ex1.mp3')
        check('ui: wave-8 Patterns beginner pt-y-1144 ex1 + travel pt-y-1285 ex1 + daily pt-x-2847 ex1 + daily last pt-y-1976 ex1 → B2 stream',
              op8b and op8t and op8d and op8e
              and bool(st8b['last']) and st8b['last']['src'] == B2_BASE + 'pt-y-1144-ex1.mp3'
              and bool(st8t['last']) and st8t['last']['src'] == B2_BASE + 'pt-y-1285-ex1.mp3'
              and bool(st8d['last']) and st8d['last']['src'] == B2_BASE + 'pt-x-2847-ex1.mp3'
              and bool(st8e['last']) and st8e['last']['src'] == B2_BASE + 'pt-y-1976-ex1.mp3',
              {'opened': [op8b, op8t, op8d, op8e], 'beginner': st8b['last'], 'travel': st8t['last'],
               'daily': st8d['last'], 'daily_last': st8e['last']})
        # ── wave-9 Patterns PRO leftovers (pt-y-2000 ex1 · pt-b-10 ex2 · pt-t-16 ex1) → Patterns PRO 100% ──
        pg.click('#patPills [data-pat-level="daily"]')
        op9d = open_pattern(pg, 'pt-y-2000')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-y-2000"] .pat-ex:nth-child(1) .act-primary')
        st9d = wait_audio(pg, '/chinese/audio/b2/pt-y-2000-ex1.mp3')
        pg.click('#patPills [data-pat-level="beginner"]')
        op9b = open_pattern(pg, 'pt-b-10')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-b-10"] .pat-ex:nth-child(2) .act-primary')
        st9b = wait_audio(pg, '/chinese/audio/b2/pt-b-10-ex2.mp3')
        pg.click('#patPills [data-pat-level="travel"]')
        op9t = open_pattern(pg, 'pt-t-16')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-t-16"] .pat-ex:nth-child(1) .act-primary')
        st9t = wait_audio(pg, '/chinese/audio/b2/pt-t-16-ex1.mp3')
        check('ui: wave-9 Patterns PRO leftovers — daily pt-y-2000 ex1 · beginner pt-b-10 ex2 · travel pt-t-16 ex1 → B2 stream (Patterns PRO 100%)',
              op9d and op9b and op9t
              and bool(st9d['last']) and st9d['last']['src'] == B2_BASE + 'pt-y-2000-ex1.mp3'
              and bool(st9b['last']) and st9b['last']['src'] == B2_BASE + 'pt-b-10-ex2.mp3'
              and bool(st9t['last']) and st9t['last']['src'] == B2_BASE + 'pt-t-16-ex1.mp3',
              {'opened': [op9d, op9b, op9t], 'daily': st9d['last'], 'beginner': st9b['last'], 'travel': st9t['last']})

        # ── wave-9 next pools: Rizz rz-03 · Vibe vb-002-lv0/lv1 · Glue cg-004-ex · Business cb-005 · Humor ch-006 ──
        pg.evaluate("() => MalPopZH.selectTab('vibe')")
        pg.wait_for_selector('#vibeSeg [data-vibe-mode="rizz"]', timeout=20000)
        pg.click('#vibeSeg [data-vibe-mode="rizz"]')
        pg.wait_for_selector('#rizzList .rz-card[data-id="rz-03"]', timeout=20000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#rizzList .rz-card[data-id="rz-03"] .actions .act-primary')
        st9rz = wait_audio(pg, '/chinese/audio/b2/rz-03.mp3')
        pg.click('#vibeSeg [data-vibe-mode="slider"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-002"]', timeout=20000)
        pg.click('#vibeList .vb-card[data-id="vb-002"] [data-vb-set="vb-002"][data-vb-lv="0"]')
        pg.wait_for_timeout(200)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vibeList .vb-card[data-id="vb-002"] .vb-stage .act-primary')
        st9v0 = wait_audio(pg, '/chinese/audio/b2/vb-002-lv0.mp3')
        pg.click('#vibeList .vb-card[data-id="vb-002"] [data-vb-set="vb-002"][data-vb-lv="1"]')
        pg.wait_for_timeout(200)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vibeList .vb-card[data-id="vb-002"] .vb-stage .act-primary')
        st9v1 = wait_audio(pg, '/chinese/audio/b2/vb-002-lv1.mp3')
        check('ui: wave-9 Vibe · Rizz — Rizz rz-03 Listen → B2 rz-03.mp3 · Vibe vb-002 lv0 (早啊！出门了？) → B2 vb-002-lv0.mp3 · lv1 → vb-002-lv1.mp3',
              bool(st9rz['last']) and st9rz['last']['src'] == B2_BASE + 'rz-03.mp3'
              and bool(st9v0['last']) and st9v0['last']['src'] == B2_BASE + 'vb-002-lv0.mp3'
              and bool(st9v1['last']) and st9v1['last']['src'] == B2_BASE + 'vb-002-lv1.mp3',
              {'rizz': st9rz['last'], 'vibe_lv0': st9v0['last'], 'vibe_lv1': st9v1['last']})

        pg.evaluate("() => MalPopZH.selectTab('connectors')")
        pg.wait_for_selector('#glueList .glue-card[data-glue-id="cg-004"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#glueList .glue-card[data-glue-id="cg-004"] .parity-listen')
        st9g = wait_audio(pg, '/chinese/audio/b2/cg-004-ex.mp3')
        pg.evaluate("() => MalPopZH.selectTab('business')")
        pg.wait_for_selector('#bizList .biz-card[data-biz-id="cb-005"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#bizList .biz-card[data-biz-id="cb-005"] .parity-listen')
        st9biz = wait_audio(pg, '/chinese/audio/b2/cb-005.mp3')
        pg.evaluate("() => MalPopZH.selectTab('humor')")
        pg.wait_for_selector('#humList .hum-card[data-hum-id="ch-006"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#humList .hum-card[data-hum-id="ch-006"] .parity-listen')
        st9h = wait_audio(pg, '/chinese/audio/b2/ch-006.mp3')
        check('ui: wave-9 next pools — Glue cg-004-ex · Business cb-005 · Humor ch-006 Listen → B2 stream',
              bool(st9g['last']) and st9g['last']['src'] == B2_BASE + 'cg-004-ex.mp3'
              and bool(st9biz['last']) and st9biz['last']['src'] == B2_BASE + 'cb-005.mp3'
              and bool(st9h['last']) and st9h['last']['src'] == B2_BASE + 'ch-006.mp3',
              {'glue': st9g['last'], 'business': st9biz['last'], 'humor': st9h['last']})


        # ── wave-10 pools: Vibe 23 · Glue 30 · Humor 29 · Literal 165 · Textbook 346 · Vocab 346 · Places 30 · C-food 31 ──
        def open_more(pg, sel, btn, maxn=80):
            return pg.evaluate('''([sel, btn, maxn]) => {
                for (let i = 0; i < maxn; i++) {
                    if (document.querySelector(sel)) return true;
                    const b = document.querySelector(btn);
                    if (!b || b.hidden) return false;
                    b.click();
                }
                return !!document.querySelector(sel);
            }''', [sel, btn, maxn])

        pg.evaluate("() => MalPopZH.selectTab('vibe')")
        pg.wait_for_selector('#vibeList .vb-card', timeout=30000)
        opv93 = open_more(pg, '#vibeList .vb-card[data-id="vb-093"]', '#vibeMore')
        pg.click('#vibeList .vb-card[data-id="vb-093"] [data-vb-set="vb-093"][data-vb-lv="0"]')
        pg.wait_for_timeout(200)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vibeList .vb-card[data-id="vb-093"] .vb-stage .act-primary')
        stv93 = wait_audio(pg, '/chinese/audio/b2/vb-093-lv0.mp3')
        opv100 = open_more(pg, '#vibeList .vb-card[data-id="vb-100"]', '#vibeMore')
        pg.click('#vibeList .vb-card[data-id="vb-100"] [data-vb-set="vb-100"][data-vb-lv="2"]')
        pg.wait_for_timeout(200)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vibeList .vb-card[data-id="vb-100"] .vb-stage .act-primary')
        stv100 = wait_audio(pg, '/chinese/audio/b2/vb-100-lv2.mp3')
        check('ui: wave-10 Vibe — vb-093 lv0 (有什么好吃的？) → B2 vb-093-lv0.mp3 · vb-100 lv2 (衷心祝贺您荣升，实至名归。) → B2 vb-100-lv2.mp3 (Vibe pool complete)',
              opv93 and opv100 and bool(stv93['last']) and stv93['last']['src'] == B2_BASE + 'vb-093-lv0.mp3'
              and bool(stv100['last']) and stv100['last']['src'] == B2_BASE + 'vb-100-lv2.mp3',
              {'opened': [opv93, opv100], 'lv0': stv93['last'], 'lv2': stv100['last']})

        pg.evaluate("() => MalPopZH.selectTab('connectors')")
        pg.wait_for_selector('#glueList .glue-card', timeout=30000)
        opg270 = open_more(pg, '#glueList .glue-card[data-glue-id="cg-270"]', '#glueMore')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#glueList .glue-card[data-glue-id="cg-270"] .parity-listen')
        stg270 = wait_audio(pg, '/chinese/audio/b2/cg-270-ex.mp3')
        opg300 = open_more(pg, '#glueList .glue-card[data-glue-id="cg-300"]', '#glueMore')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#glueList .glue-card[data-glue-id="cg-300"] .parity-listen')
        stg300 = wait_audio(pg, '/chinese/audio/b2/cg-300-ex.mp3')
        check('ui: wave-10 Glue — cg-270-ex (这家店忒贵了。) → B2 cg-270-ex.mp3 · cg-300-ex (慢走，有空再来！) → B2 cg-300-ex.mp3 (Glue pool complete)',
              opg270 and opg300 and bool(stg270['last']) and stg270['last']['src'] == B2_BASE + 'cg-270-ex.mp3'
              and bool(stg300['last']) and stg300['last']['src'] == B2_BASE + 'cg-300-ex.mp3',
              {'opened': [opg270, opg300], 'first': stg270['last'], 'last': stg300['last']})

        pg.evaluate("() => MalPopZH.selectTab('humor')")
        pg.wait_for_selector('#humList .hum-card', timeout=30000)
        oph272 = open_more(pg, '#humList .hum-card[data-hum-id="ch-272"]', '#humMore')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#humList .hum-card[data-hum-id="ch-272"] .parity-listen')
        sth272 = wait_audio(pg, '/chinese/audio/b2/ch-272.mp3')
        oph300 = open_more(pg, '#humList .hum-card[data-hum-id="ch-300"]', '#humMore')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#humList .hum-card[data-hum-id="ch-300"] .parity-listen')
        sth300 = wait_audio(pg, '/chinese/audio/b2/ch-300.mp3')
        check('ui: wave-10 Humor — ch-272 (这个局你去吗？) → B2 ch-272.mp3 · ch-300 (那我们下次再聚。) → B2 ch-300.mp3 (Humor pool complete)',
              oph272 and oph300 and bool(sth272['last']) and sth272['last']['src'] == B2_BASE + 'ch-272.mp3'
              and bool(sth300['last']) and sth300['last']['src'] == B2_BASE + 'ch-300.mp3',
              {'opened': [oph272, oph300], 'first': sth272['last'], 'last': sth300['last']})

        pg.evaluate("() => MalPopZH.selectTab('literal')")
        pg.wait_for_selector('#litList .lit-card', timeout=30000)
        oplit5 = open_more(pg, '#litList .lit-card[data-lit-id="cl-005"]', '#litMore')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#litList .lit-card[data-lit-id="cl-005"] .parity-listen')
        stlit5 = wait_audio(pg, '/chinese/audio/b2/cl-005.mp3')
        oplit200 = open_more(pg, '#litList .lit-card[data-lit-id="cl-200"]', '#litMore')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#litList .lit-card[data-lit-id="cl-200"] .parity-listen')
        stlit200 = wait_audio(pg, '/chinese/audio/b2/cl-200.mp3')
        check('ui: wave-10 Literal — cl-005 (我去年去了日本。) → B2 cl-005.mp3 · cl-200 (我抽空过去。) → B2 cl-200.mp3 (Literal pool complete)',
              oplit5 and oplit200 and bool(stlit5['last']) and stlit5['last']['src'] == B2_BASE + 'cl-005.mp3'
              and bool(stlit200['last']) and stlit200['last']['src'] == B2_BASE + 'cl-200.mp3',
              {'opened': [oplit5, oplit200], 'first': stlit5['last'], 'last': stlit200['last']})

        pg.evaluate("() => MalPopZH.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-09"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#textbookList .tb-card[data-id="tb-09"] .tb-real .cmp-listen')
        sttb9r = wait_audio(pg, '/chinese/audio/b2/tb-09-real.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#textbookList .tb-card[data-id="tb-10"] .tb-textbook .cmp-listen')
        sttb10t = wait_audio(pg, '/chinese/audio/b2/tb-10-tb.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#textbookList .tb-card[data-id="tb-214"] .tb-textbook .cmp-listen')
        sttb214 = wait_audio(pg, '/chinese/audio/b2/tb-214-tb.mp3')
        check('ui: wave-10 Textbook vs real — tb-09 real (吃了吗？) → B2 tb-09-real.mp3 · tb-10 textbook (我很忙。) → B2 tb-10-tb.mp3 · tb-214 textbook (请不要担心。) → B2 tb-214-tb.mp3',
              bool(sttb9r['last']) and sttb9r['last']['src'] == B2_BASE + 'tb-09-real.mp3'
              and bool(sttb10t['last']) and sttb10t['last']['src'] == B2_BASE + 'tb-10-tb.mp3'
              and bool(sttb214['last']) and sttb214['last']['src'] == B2_BASE + 'tb-214-tb.mp3',
              {'tb-09': sttb9r['last'], 'tb-10': sttb10t['last'], 'tb-214': sttb214['last']})

        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card[data-id="vc-food-06"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-food-06"] .speak-big')
        stvcw = wait_audio(pg, '/chinese/audio/b2/vc-food-06.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-food-06"] .actions .act-primary')
        stvce = wait_audio(pg, '/chinese/audio/b2/vc-food-06-ex.mp3')
        check('ui: wave-10 Vocab — vc-food-06 word (米饭) → B2 vc-food-06.mp3 · example (一碗米饭) → B2 vc-food-06-ex.mp3',
              bool(stvcw['last']) and stvcw['last']['src'] == B2_BASE + 'vc-food-06.mp3'
              and bool(stvce['last']) and stvce['last']['src'] == B2_BASE + 'vc-food-06-ex.mp3',
              {'word': stvcw['last'], 'example': stvce['last']})

        pg.evaluate("() => MalPopZH.selectTab('places')")
        pg.wait_for_selector('#placesList .place-card[data-id="pl-01"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#placesList .place-card[data-id="pl-01"] .actions .act-primary')
        stpl1 = wait_audio(pg, '/chinese/audio/b2/pl-01-phrase.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#placesList .place-card[data-id="pl-30"] .actions .act-primary')
        stpl30 = wait_audio(pg, '/chinese/audio/b2/pl-30-phrase.mp3')
        check('ui: wave-10 Places — pl-01 phrase (长城真壮观！) → B2 pl-01-phrase.mp3 · pl-30 phrase (驳二的展览很有创意。) → B2 pl-30-phrase.mp3 (Places pool complete)',
              bool(stpl1['last']) and stpl1['last']['src'] == B2_BASE + 'pl-01-phrase.mp3'
              and bool(stpl30['last']) and stpl30['last']['src'] == B2_BASE + 'pl-30-phrase.mp3',
              {'pl-01': stpl1['last'], 'pl-30': stpl30['last']})

        pg.evaluate("() => MalPopZH.selectTab('cfood')")
        pg.wait_for_selector('#cfoodList .cfood-card[data-id="cf-01"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#cfoodList .cfood-card[data-id="cf-01"] .cfood-phrases .actions .act-primary')
        stcf1 = wait_audio(pg, '/chinese/audio/b2/cf-01-order.mp3')
        pg.evaluate("() => { const c = document.querySelector('#cfoodList .cfood-card[data-id=\"cf-02\"]'); c.querySelectorAll('.cfood-phrases .actions .act-primary')[1].click(); }")
        stcf2 = wait_audio(pg, '/chinese/audio/b2/cf-02-check.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#cfoodList .cfood-card[data-id="cf-30"] .cfood-phrases .actions .act-primary')
        stcf30 = wait_audio(pg, '/chinese/audio/b2/cf-30-order.mp3')
        check('ui: wave-10 C-food — cf-01 order (来半只北京烤鸭。) → B2 cf-01-order.mp3 · cf-02 check (这个辣吗？) → B2 cf-02-check.mp3 · cf-30 order (一碗豆浆，两根油条。) → B2 cf-30-order.mp3',
              bool(stcf1['last']) and stcf1['last']['src'] == B2_BASE + 'cf-01-order.mp3'
              and bool(stcf2['last']) and stcf2['last']['src'] == B2_BASE + 'cf-02-check.mp3'
              and bool(stcf30['last']) and stcf30['last']['src'] == B2_BASE + 'cf-30-order.mp3',
              {'cf-01': stcf1['last'], 'cf-02': stcf2['last'], 'cf-30': stcf30['last']})


        # ── wave-11 pools: Textbook 165 (PRO 100%) · Dialects 628 (PRO 100% · zh-CN 423 · zh-TW 144 · zh-HK 61) · Vocab 207 ──
        pg.evaluate("() => MalPopZH.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-215"]', timeout=30000)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#textbookList .tb-card[data-id="tb-215"] .tb-textbook .cmp-listen')
        sttb215 = wait_audio(pg, '/chinese/audio/b2/tb-215-tb.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#textbookList .tb-card[data-id="tb-300"] .tb-real .cmp-listen')
        sttb300 = wait_audio(pg, '/chinese/audio/b2/tb-300-real.mp3')
        check('ui: wave-11 Textbook vs real — tb-215 textbook (这真让我惊讶。) → B2 tb-215-tb.mp3 · tb-300 real (路上小心啊！) → B2 tb-300-real.mp3 (Textbook PRO 100%)',
              bool(sttb215['last']) and sttb215['last']['src'] == B2_BASE + 'tb-215-tb.mp3'
              and bool(sttb300['last']) and sttb300['last']['src'] == B2_BASE + 'tb-300-real.mp3',
              {'tb-215': sttb215['last'], 'tb-300': sttb300['last']})

        pg.evaluate("() => MalPopZH.selectTab('dialects')")
        pg.wait_for_selector('#dialList .cmp-card[data-dial="dl-tw-06"]', timeout=30000)
        pg.click('#dialList .cmp-card[data-dial="dl-tw-06"] .cmp-head')
        pg.wait_for_timeout(150)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#dialList .cmp-card[data-dial="dl-tw-06"] .cmpr-a .cmp-listen')
        stdl06a = wait_audio(pg, '/chinese/audio/b2/dl-tw-06-a.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#dialList .cmp-card[data-dial="dl-tw-06"] .cmpr-dial .cmp-listen')
        stdl06b = wait_audio(pg, '/chinese/audio/b2/dl-tw-06-b.mp3')
        pg.click('#dialList .cmp-card[data-dial="dl-cantonese-06"] .cmp-head')
        pg.wait_for_timeout(150)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#dialList .cmp-card[data-dial="dl-cantonese-06"] .cmpr-dial .cmp-listen')
        stdlhk06 = wait_audio(pg, '/chinese/audio/b2/dl-cantonese-06-b.mp3')
        pg.click('#dialList .cmp-card[data-dial="dl-dongbei-39"] .cmp-head')
        pg.wait_for_timeout(150)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#dialList .cmp-card[data-dial="dl-dongbei-39"] .cmpr-dial .cmp-listen')
        stdl39 = wait_audio(pg, '/chinese/audio/b2/dl-dongbei-39-b.mp3')
        check('ui: wave-11 Dialects — dl-tw-06 a (土豆) → B2 dl-tw-06-a.mp3 · b (馬鈴薯 · zh-TW) → dl-tw-06-b.mp3 · dl-cantonese-06 b (你喺邊度？ · zh-HK) → dl-cantonese-06-b.mp3 · dl-dongbei-39 b (发毛) → dl-dongbei-39-b.mp3 (Dialects PRO 100%)',
              bool(stdl06a['last']) and stdl06a['last']['src'] == B2_BASE + 'dl-tw-06-a.mp3'
              and bool(stdl06b['last']) and stdl06b['last']['src'] == B2_BASE + 'dl-tw-06-b.mp3'
              and bool(stdlhk06['last']) and stdlhk06['last']['src'] == B2_BASE + 'dl-cantonese-06-b.mp3'
              and bool(stdl39['last']) and stdl39['last']['src'] == B2_BASE + 'dl-dongbei-39-b.mp3',
              {'tw-a': stdl06a['last'], 'tw-b': stdl06b['last'], 'hk-b': stdlhk06['last'], 'dongbei-b': stdl39['last']})

        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        opvc48 = open_more(pg, '#vocList .voc-card[data-id="vc-verb-48"]', '#vocMore', 80)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-verb-48"] .speak-big')
        stvc48 = wait_audio(pg, '/chinese/audio/b2/vc-verb-48.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-verb-48"] .actions .act-primary')
        stvc48e = wait_audio(pg, '/chinese/audio/b2/vc-verb-48-ex.mp3')
        opvc26 = open_more(pg, '#vocList .voc-card[data-id="vc-home-26"]', '#vocMore', 80)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-26"] .speak-big')
        stvc26 = wait_audio(pg, '/chinese/audio/b2/vc-home-26.mp3')
        check('ui: wave-11 Vocab — vc-verb-48 word (煮) → B2 vc-verb-48.mp3 · example (煮面) → vc-verb-48-ex.mp3 · vc-home-26 word (洗衣机) → B2 vc-home-26.mp3',
              opvc48 and opvc26 and bool(stvc48['last']) and stvc48['last']['src'] == B2_BASE + 'vc-verb-48.mp3'
              and bool(stvc48e['last']) and stvc48e['last']['src'] == B2_BASE + 'vc-verb-48-ex.mp3'
              and bool(stvc26['last']) and stvc26['last']['src'] == B2_BASE + 'vc-home-26.mp3',
              {'word': stvc48['last'], 'example': stvc48e['last'], 'home-26': stvc26['last']})

        # ── wave-12 pool: Vocab 500 complete items = word + example = 1,000 clips (vc-home-27 … vc-work-61-ex · pairs not split) ──
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        opv27 = open_voc(pg, 'vc-home-27', 'home')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-27"] .speak-big')
        stv27 = wait_audio(pg, '/chinese/audio/b2/vc-home-27.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-27"] .actions .act-primary')
        stv27e = wait_audio(pg, '/chinese/audio/b2/vc-home-27-ex.mp3')
        opv96 = open_voc(pg, 'vc-shop-96', 'shop')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-96"] .speak-big')
        stv96 = wait_audio(pg, '/chinese/audio/b2/vc-shop-96.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-96"] .actions .act-primary')
        stv96e = wait_audio(pg, '/chinese/audio/b2/vc-shop-96-ex.mp3')
        opv61 = open_voc(pg, 'vc-work-61', 'work')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-work-61"] .speak-big')
        stv61 = wait_audio(pg, '/chinese/audio/b2/vc-work-61.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-work-61"] .actions .act-primary')
        stv61e = wait_audio(pg, '/chinese/audio/b2/vc-work-61-ex.mp3')
        check('ui: wave-12 Vocab — vc-home-27 word (电视) → B2 vc-home-27.mp3 · example (看电视) → vc-home-27-ex.mp3 · vc-shop-96 (T恤 / 这件T恤是棉的。) · vc-work-61 (培训 / 新员工要培训。) → B2 stream (500 items × word+example · pairs not split)',
              opv27 and opv96 and opv61
              and bool(stv27['last']) and stv27['last']['src'] == B2_BASE + 'vc-home-27.mp3'
              and bool(stv27e['last']) and stv27e['last']['src'] == B2_BASE + 'vc-home-27-ex.mp3'
              and bool(stv96['last']) and stv96['last']['src'] == B2_BASE + 'vc-shop-96.mp3'
              and bool(stv96e['last']) and stv96e['last']['src'] == B2_BASE + 'vc-shop-96-ex.mp3'
              and bool(stv61['last']) and stv61['last']['src'] == B2_BASE + 'vc-work-61.mp3'
              and bool(stv61e['last']) and stv61e['last']['src'] == B2_BASE + 'vc-work-61-ex.mp3',
              {'opened': [opv27, opv96, opv61], 'word27': stv27['last'], 'ex27': stv27e['last'],
               'word96': stv96['last'], 'ex96': stv96e['last'], 'word61': stv61['last'], 'ex61': stv61e['last']})

        # ── wave-13 pool: Vocab 500 complete items = word + example = 1,000 clips (vc-work-62 … vc-time-117-ex · pairs not split) ──
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        opv62 = open_voc(pg, 'vc-work-62', 'work')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-work-62"] .speak-big')
        stv62 = wait_audio(pg, '/chinese/audio/b2/vc-work-62.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-work-62"] .actions .act-primary')
        stv62e = wait_audio(pg, '/chinese/audio/b2/vc-work-62-ex.mp3')
        opv120 = open_voc(pg, 'vc-shop-120', 'shop')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-120"] .speak-big')
        stv120 = wait_audio(pg, '/chinese/audio/b2/vc-shop-120.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-120"] .actions .act-primary')
        stv120e = wait_audio(pg, '/chinese/audio/b2/vc-shop-120-ex.mp3')
        opv117 = open_voc(pg, 'vc-time-117', 'time')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-time-117"] .speak-big')
        stv117 = wait_audio(pg, '/chinese/audio/b2/vc-time-117.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-time-117"] .actions .act-primary')
        stv117e = wait_audio(pg, '/chinese/audio/b2/vc-time-117-ex.mp3')
        check('ui: wave-13 Vocab — vc-work-62 word (考核) → B2 vc-work-62.mp3 · example (年底考核。) → vc-work-62-ex.mp3 · vc-shop-120 (皮鞋 / 上班要穿皮鞋。) · vc-time-117 (数周 / 这个项目需要数周时间。) → B2 stream (500 items × word+example · pairs not split)',
              opv62 and opv120 and opv117
              and bool(stv62['last']) and stv62['last']['src'] == B2_BASE + 'vc-work-62.mp3'
              and bool(stv62e['last']) and stv62e['last']['src'] == B2_BASE + 'vc-work-62-ex.mp3'
              and bool(stv120['last']) and stv120['last']['src'] == B2_BASE + 'vc-shop-120.mp3'
              and bool(stv120e['last']) and stv120e['last']['src'] == B2_BASE + 'vc-shop-120-ex.mp3'
              and bool(stv117['last']) and stv117['last']['src'] == B2_BASE + 'vc-time-117.mp3'
              and bool(stv117e['last']) and stv117e['last']['src'] == B2_BASE + 'vc-time-117-ex.mp3',
              {'opened': [opv62, opv120, opv117], 'word62': stv62['last'], 'ex62': stv62e['last'],
               'word120': stv120['last'], 'ex120': stv120e['last'], 'word117': stv117['last'], 'ex117': stv117e['last']})

        # ── wave-14 pool: Vocab 500 complete items = word + example = 1,000 clips (vc-time-118 … vc-food-258-ex · pairs not split) ──
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        opv118 = open_voc(pg, 'vc-time-118', 'time')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-time-118"] .speak-big')
        stv118 = wait_audio(pg, '/chinese/audio/b2/vc-time-118.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-time-118"] .actions .act-primary')
        stv118e = wait_audio(pg, '/chinese/audio/b2/vc-time-118-ex.mp3')
        opv149 = open_voc(pg, 'vc-work-149', 'work')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-work-149"] .speak-big')
        stv149 = wait_audio(pg, '/chinese/audio/b2/vc-work-149.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-work-149"] .actions .act-primary')
        stv149e = wait_audio(pg, '/chinese/audio/b2/vc-work-149-ex.mp3')
        opv258 = open_voc(pg, 'vc-food-258', 'food')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-food-258"] .speak-big')
        stv258 = wait_audio(pg, '/chinese/audio/b2/vc-food-258.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-food-258"] .actions .act-primary')
        stv258e = wait_audio(pg, '/chinese/audio/b2/vc-food-258-ex.mp3')
        check('ui: wave-14 Vocab — vc-time-118 word (数月) → B2 vc-time-118.mp3 · example (他花了数月学会中文。) → vc-time-118-ex.mp3 · vc-work-149 (亏本 / 这单生意亏本了。) · vc-food-258 (松饼 / 周末做松饼当早餐。) → B2 stream (500 items × word+example · pairs not split)',
              opv118 and opv149 and opv258
              and bool(stv118['last']) and stv118['last']['src'] == B2_BASE + 'vc-time-118.mp3'
              and bool(stv118e['last']) and stv118e['last']['src'] == B2_BASE + 'vc-time-118-ex.mp3'
              and bool(stv149['last']) and stv149['last']['src'] == B2_BASE + 'vc-work-149.mp3'
              and bool(stv149e['last']) and stv149e['last']['src'] == B2_BASE + 'vc-work-149-ex.mp3'
              and bool(stv258['last']) and stv258['last']['src'] == B2_BASE + 'vc-food-258.mp3'
              and bool(stv258e['last']) and stv258e['last']['src'] == B2_BASE + 'vc-food-258-ex.mp3',
              {'opened': [opv118, opv149, opv258], 'word118': stv118['last'], 'ex118': stv118e['last'],
               'word149': stv149['last'], 'ex149': stv149e['last'], 'word258': stv258['last'], 'ex258': stv258e['last']})

        # ── wave-15 pool: Vocab 500 complete items = word + example = 1,000 clips (vc-food-259 … vc-home-221-ex · pairs not split) ──
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        opv259 = open_voc(pg, 'vc-food-259', 'food')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-food-259"] .speak-big')
        stv259 = wait_audio(pg, '/chinese/audio/b2/vc-food-259.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-food-259"] .actions .act-primary')
        stv259e = wait_audio(pg, '/chinese/audio/b2/vc-food-259-ex.mp3')
        opv206 = open_voc(pg, 'vc-place-206', 'place')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-place-206"] .speak-big')
        stv206 = wait_audio(pg, '/chinese/audio/b2/vc-place-206.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-place-206"] .actions .act-primary')
        stv206e = wait_audio(pg, '/chinese/audio/b2/vc-place-206-ex.mp3')
        opv221 = open_voc(pg, 'vc-home-221', 'home')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-221"] .speak-big')
        stv221 = wait_audio(pg, '/chinese/audio/b2/vc-home-221.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-221"] .actions .act-primary')
        stv221e = wait_audio(pg, '/chinese/audio/b2/vc-home-221-ex.mp3')
        check('ui: wave-15 Vocab — vc-food-259 word (华夫饼) → B2 vc-food-259.mp3 · example (华夫饼配蜂蜜很好吃。) → vc-food-259-ex.mp3 · vc-place-206 (领事馆 / 护照丢了要去领事馆。) · vc-home-221 (收衣服 / 快下雨了，快收衣服。) → B2 stream (500 items × word+example · pairs not split)',
              opv259 and opv206 and opv221
              and bool(stv259['last']) and stv259['last']['src'] == B2_BASE + 'vc-food-259.mp3'
              and bool(stv259e['last']) and stv259e['last']['src'] == B2_BASE + 'vc-food-259-ex.mp3'
              and bool(stv206['last']) and stv206['last']['src'] == B2_BASE + 'vc-place-206.mp3'
              and bool(stv206e['last']) and stv206e['last']['src'] == B2_BASE + 'vc-place-206-ex.mp3'
              and bool(stv221['last']) and stv221['last']['src'] == B2_BASE + 'vc-home-221.mp3'
              and bool(stv221e['last']) and stv221e['last']['src'] == B2_BASE + 'vc-home-221-ex.mp3',
              {'opened': [opv259, opv206, opv221], 'word259': stv259['last'], 'ex259': stv259e['last'],
               'word206': stv206['last'], 'ex206': stv206e['last'], 'word221': stv221['last'], 'ex221': stv221e['last']})

        # ── wave-16 pool: Vocab 500 complete items = word + example = 1,000 clips (vc-home-222 … vc-shop-360-ex · pairs not split) ──
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        opv222 = open_voc(pg, 'vc-home-222', 'home')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-222"] .speak-big')
        stv222 = wait_audio(pg, '/chinese/audio/b2/vc-home-222.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-222"] .actions .act-primary')
        stv222e = wait_audio(pg, '/chinese/audio/b2/vc-home-222-ex.mp3')
        opv235 = open_voc(pg, 'vc-health-235', 'health')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-health-235"] .speak-big')
        stv235 = wait_audio(pg, '/chinese/audio/b2/vc-health-235.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-health-235"] .actions .act-primary')
        stv235e = wait_audio(pg, '/chinese/audio/b2/vc-health-235-ex.mp3')
        opv360 = open_voc(pg, 'vc-shop-360', 'shop')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-360"] .speak-big')
        stv360 = wait_audio(pg, '/chinese/audio/b2/vc-shop-360.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-360"] .actions .act-primary')
        stv360e = wait_audio(pg, '/chinese/audio/b2/vc-shop-360-ex.mp3')
        check('ui: wave-16 Vocab — vc-home-222 word (摆放) → B2 vc-home-222.mp3 · example (把花瓶摆在窗边。) → vc-home-222-ex.mp3 · vc-health-235 (养生 / 老人家很讲究养生。) · vc-shop-360 (上新 / 这家店每周都上新。) → B2 stream (500 items × word+example · pairs not split)',
              opv222 and opv235 and opv360
              and bool(stv222['last']) and stv222['last']['src'] == B2_BASE + 'vc-home-222.mp3'
              and bool(stv222e['last']) and stv222e['last']['src'] == B2_BASE + 'vc-home-222-ex.mp3'
              and bool(stv235['last']) and stv235['last']['src'] == B2_BASE + 'vc-health-235.mp3'
              and bool(stv235e['last']) and stv235e['last']['src'] == B2_BASE + 'vc-health-235-ex.mp3'
              and bool(stv360['last']) and stv360['last']['src'] == B2_BASE + 'vc-shop-360.mp3'
              and bool(stv360e['last']) and stv360e['last']['src'] == B2_BASE + 'vc-shop-360-ex.mp3',
              {'opened': [opv222, opv235, opv360], 'word222': stv222['last'], 'ex222': stv222e['last'],
               'word235': stv235['last'], 'ex235': stv235e['last'], 'word360': stv360['last'], 'ex360': stv360e['last']})

        # ── wave-17 pool: Vocab 500 complete items = word + example = 1,000 clips (vc-shop-361 … vc-home-390-ex · pairs not split) ──
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        opv361 = open_voc(pg, 'vc-shop-361', 'shop')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-361"] .speak-big')
        stv361 = wait_audio(pg, '/chinese/audio/b2/vc-shop-361.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-shop-361"] .actions .act-primary')
        stv361e = wait_audio(pg, '/chinese/audio/b2/vc-shop-361-ex.mp3')
        opv320 = open_voc(pg, 'vc-home-320', 'home')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-320"] .speak-big')
        stv320 = wait_audio(pg, '/chinese/audio/b2/vc-home-320.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-320"] .actions .act-primary')
        stv320e = wait_audio(pg, '/chinese/audio/b2/vc-home-320-ex.mp3')
        opv390 = open_voc(pg, 'vc-home-390', 'home')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-390"] .speak-big')
        stv390 = wait_audio(pg, '/chinese/audio/b2/vc-home-390.mp3')
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#vocList .voc-card[data-id="vc-home-390"] .actions .act-primary')
        stv390e = wait_audio(pg, '/chinese/audio/b2/vc-home-390-ex.mp3')
        check('ui: wave-17 Vocab — vc-shop-361 word (补货) → B2 vc-shop-361.mp3 · example (这个颜色缺货，正在补货。) → vc-shop-361-ex.mp3 · vc-home-320 (厨房纸 / 用厨房纸擦一下手。) · vc-home-390 (火柴 / 现在很少用火柴了。) → B2 stream (500 items × word+example · pairs not split)',
              opv361 and opv320 and opv390
              and bool(stv361['last']) and stv361['last']['src'] == B2_BASE + 'vc-shop-361.mp3'
              and bool(stv361e['last']) and stv361e['last']['src'] == B2_BASE + 'vc-shop-361-ex.mp3'
              and bool(stv320['last']) and stv320['last']['src'] == B2_BASE + 'vc-home-320.mp3'
              and bool(stv320e['last']) and stv320e['last']['src'] == B2_BASE + 'vc-home-320-ex.mp3'
              and bool(stv390['last']) and stv390['last']['src'] == B2_BASE + 'vc-home-390.mp3'
              and bool(stv390e['last']) and stv390e['last']['src'] == B2_BASE + 'vc-home-390-ex.mp3',
              {'opened': [opv361, opv320, opv390], 'word361': stv361['last'], 'ex361': stv361e['last'],
               'word320': stv320['last'], 'ex320': stv320e['last'], 'word390': stv390['last'], 'ex390': stv390e['last']})

        check('ui: B2 abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # E. preserved counts
        pg.evaluate("() => MalPopZH.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="all"]', timeout=20000)
        pg.click('#patPills [data-pat-level="all"]')
        pg.evaluate("() => MalPopZH.selectTab('survival')")
        pg.wait_for_function("() => MalPopZH.survPack6Loaded()", timeout=30000)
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
        check('kept: 16,000 search · Vocab 7,000 · Patterns 4,000 (105 SAMPLE) · Survival 3,000 (148 SAMPLE)',
              gi == 16000 and cnt == {'voc': 7000, 'pat': 4000, 'sv': 3000, 'svS': 148, 'patS': 105}, [gi, cnt])

        # F. layout desktop
        pg.evaluate("() => MalPopZH.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=20000)
        pg.wait_for_timeout(300)
        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopZH.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-food-05"]', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2],
               'b2_abort_console': len(e0) - len(app_errors(e0))})

        # F2. layout desktop 1280 — the 5 wave-9 pool tabs (Rizz · Vibe · Glue · Business · Humor lists)
        lay9 = {}
        pg.evaluate("() => MalPopZH.selectTab('humor')")
        pg.wait_for_selector('#humList .hum-card', timeout=30000)
        lay9['humor'] = overflow(pg, '#humList')
        pg.evaluate("() => MalPopZH.selectTab('business')")
        pg.wait_for_selector('#bizList .biz-card', timeout=30000)
        lay9['business'] = overflow(pg, '#bizList')
        pg.evaluate("() => MalPopZH.selectTab('connectors')")
        pg.wait_for_selector('#glueList .glue-card', timeout=30000)
        lay9['connectors'] = overflow(pg, '#glueList')
        pg.evaluate("() => MalPopZH.selectTab('vibe')")
        pg.wait_for_selector('#vibeList .vb-card', timeout=30000)
        lay9['vibe'] = overflow(pg, '#vibeList')
        pg.wait_for_selector('#vibeSeg [data-vibe-mode="rizz"]', timeout=20000)
        pg.click('#vibeSeg [data-vibe-mode="rizz"]')
        pg.wait_for_selector('#rizzList .rz-card', timeout=20000)
        lay9['rizz'] = overflow(pg, '#rizzList')
        check('layout desktop 1280: wave-9 pool tabs (Rizz · Vibe · Glue · Business · Humor) — no horizontal overflow · buttons inside cards · console 0',
              all(v['w'] <= v['vw'] + 1 and v['cardOver'] == 0 and v['btnOver'] == 0 for v in lay9.values())
              and not app_errors(e0),
              {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'btnOver')} for k, v in lay9.items()})

        # F3. layout desktop 1280 — the 5 wave-10 pool tabs (Literal · Textbook · Vocab · Places · C-food)
        lay10 = {}
        pg.evaluate("() => MalPopZH.selectTab('literal')")
        pg.wait_for_selector('#litList .lit-card', timeout=30000)
        lay10['literal'] = overflow(pg, '#litList')
        pg.evaluate("() => MalPopZH.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card', timeout=30000)
        lay10['textbook'] = overflow(pg, '#textbookList')
        pg.evaluate("() => MalPopZH.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        lay10['vocab'] = overflow(pg, '#vocList')
        pg.evaluate("() => MalPopZH.selectTab('places')")
        pg.wait_for_selector('#placesList .place-card', timeout=30000)
        lay10['places'] = overflow(pg, '#placesList')
        pg.evaluate("() => MalPopZH.selectTab('cfood')")
        pg.wait_for_selector('#cfoodList .cfood-card', timeout=30000)
        lay10['cfood'] = overflow(pg, '#cfoodList')
        check('layout desktop 1280: wave-10 pool tabs (Literal · Textbook · Vocab · Places · C-food) — no horizontal overflow · buttons inside cards · console 0',
              all(v['w'] <= v['vw'] + 1 and v['cardOver'] == 0 and v['btnOver'] == 0 for v in lay10.values())
              and not app_errors(e0),
              {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'btnOver')} for k, v in lay10.items()})

        # F4. layout desktop 1280 — wave-11 Dialects tab (400 cards)
        pg.evaluate("() => MalPopZH.selectTab('dialects')")
        pg.wait_for_selector('#dialList .cmp-card', timeout=30000)
        lay11 = {'dialects': overflow(pg, '#dialList')}
        check('layout desktop 1280: wave-11 Dialects tab (400 cards) — no horizontal overflow · buttons inside cards · console 0',
              all(v['w'] <= v['vw'] + 1 and v['cardOver'] == 0 and v['btnOver'] == 0 for v in lay11.values())
              and not app_errors(e0),
              {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'btnOver')} for k, v in lay11.items()})
        ctx.close()

        # ── mobile widths (guest) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []

            def rh(route, seen=seen):
                if 'backblazeb2.com' in route.request.url:
                    seen.append(route.request.url)
                    route.abort()
                else:
                    route.continue_()
            c.route('**/*', rh)
            e = []
            m = c.new_page()
            hook(m, e)
            m.goto(base, wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            hm0 = m.evaluate("""() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const b = document.querySelector('#hxMoreBtn');
                if (!nav || !b) return {ok:false};
                const vis = () => Array.from(nav.querySelectorAll('.mode-tab')).filter(t => getComputedStyle(t).display !== 'none').length;
                const before = vis(); b.click();
                return {ok:true, before, expanded: b.getAttribute('aria-expanded')}; }""")
            m.wait_for_timeout(400)
            hm1 = m.evaluate("""() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const b = document.querySelector('#hxMoreBtn');
                const vis = Array.from(nav.querySelectorAll('.mode-tab')).filter(t => getComputedStyle(t).display !== 'none').length;
                const over = document.documentElement.scrollWidth > window.innerWidth + 1; b.click();
                return {vis, over, expanded: b.getAttribute('aria-expanded')}; }""")
            m.wait_for_timeout(400)
            hm2 = m.evaluate("""() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const b = document.querySelector('#hxMoreBtn');
                const vis = Array.from(nav.querySelectorAll('.mode-tab')).filter(t => getComputedStyle(t).display !== 'none').length;
                return {vis, expanded: b.getAttribute('aria-expanded'), compact: !!document.querySelector('.tabs-wrap.is-compact')}; }""")
            check('layout mobile %d: hermes MORE tab — 5 visible when collapsed → More → 15 visible · no horizontal overflow · collapse → 5' % W,
                  bool(hm0.get('ok')) and hm0.get('before') == 5 and hm0.get('expanded') == 'true'
                  and hm1.get('vis') == 15 and not hm1.get('over') and hm1.get('expanded') == 'false' and hm2.get('vis') == 5,
                  {'before': hm0.get('before'), 'open': hm1, 'after': hm2, 'errs': app_errors(e)[:2]})
            m.evaluate("() => MalPopZH.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-food-05"]', timeout=25000)
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopZH.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-07"]', timeout=20000)
            s2 = overflow(m, '#patList')
            m.evaluate("() => MalPopZH.selectTab('dialects')")
            m.wait_for_selector('#dialList .cmp-card', timeout=25000)
            s3 = overflow(m, '#dialList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, s3)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns + Dialects — no overflow · buttons never clip (n=%d/%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn'], s3['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'dialects': {k: s3[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': app_errors(e)[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Chinese — B2 PRO MP3 QA (16,570 = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 + wave 13 1,000 + wave 14 1,000 + wave 15 1,000 + wave 16 1,000 + wave 17 1,000 · chinese/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
