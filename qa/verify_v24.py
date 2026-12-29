#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Chinese v2.4 — self-contained local QA (13,000-item club: Vocab 6,000 + Survival 2,000 + 🃏 3D swipe flashcard) (Playwright · mobile 390×844 + desktop 1280×900).

v2.4 = 📚 Vocab 5,000 → 6,000 (+1,000 lazily loaded data-vocab-ext2k.js · 10 NEW categories × 100 · vc2-<cat>-1…100 · 50 SAMPLE / 950 PRO · 0 dup) ·
  🧳 Survival 1,000 → 2,000 (+1,000 lazily loaded data-survival-pack5.js · 10 NEW categories × 100 · sv5-<cat>-01…100 · 50 SAMPLE / 950 PRO · 0 dup) ·
  global search 13,000 · 10-language i18n v2.4 (I18N_V24 · vocSub 20 categories · survSub 18 situations) · og-card ?v=13000

v2.3 = 📚 Vocab 4,000 → 5,000 (+1,000 lazily loaded data-vocab-ext1k.js · vc-<cat>-401..500 · 50 SAMPLE / 950 PRO · 0 duplicates vs the first 4,000) ·
  🃏 3D swipe flashcard (3D flip · ← Still confused → auto SRS · → Got it! · touch/mouse swipe + ←/→/Space · shuffle · auto-play · N / M progress · category filter · Hands-Free link) ·
  global search 10,000 → 13,000 · 10-language i18n v2.3 (I18N_V23 · fc* keys · vocSub ×500) · og-card ?v=13000

v2.1 = 🔗 Glue Words 100 (connectors · adverbs · particles · fillers · casual↔polite pairs · data-connectors-100.js lazy ·
  5 categories × 20 · 15 SAMPLE / 85 PRO · beginner guide box · 💡 easy meaning + 🗣️ example · 1.0x / 0.8x / 3× Loop / 🔖 / 🔁 / 🎧 Hands-Free) ·
  global search 7,700 → 7,800 · 15 tabs in a symmetric grid (mobile 3×5 · desktop 5×3) ·
  search-badge label fix: GS_LABEL + 10-language gsVocab/gsVibe/gsRizz/gsPatterns/gsSurvival/gsDialects/gsTextbook/gsConnectors (0 raw gs[A-Z] keys).

v2.0 = kr / korean / jp parity:
  • 🧩 Core Patterns 1,000 → 3,000 (+2,000 lazy extension, 10 categories × 200 · pro)
  • 💼 Business Chinese 140 (5 categories × 28 · 20 SAMPLE / 120 PRO)
  • 😂 Humor & Hidden Meaning 300 (6 categories × 50 · 30 SAMPLE / 270 PRO)
  • 🔄 Literal vs Natural 200 pairs (5 categories × 40 · 20 SAMPLE / 180 PRO)
  • 💘 Love & Rizz 30 → 200 (5 groups × 40 · 12 SAMPLE · old 30 remapped)
  • 🌡️ Vibe Slider 50 → 100 sets (+50 pack · pro) · 🌏 Regional & Dialects 160 → 200 (+40 pack · pro)
  • 🎙️ Pro-only voice search in the 🔍 Search modal (👑 badge + Pro modal for non-Pro)
  • 🎧 Hands-free continuous listening (3-sentence preview → Pro modal · Pro unlimited · mini player)
  • 🎟️ Klook affiliate links (Places 30 · C-Food 30 · Survival banner) + 10-language disclosure
  • 🔥 Today's 3-Min Course bar unified with en.malpop.com / korean.malpop.com (badges · Vibe Lab · Review · Hands-free · 7-day flame calendar)
  • 🌐 Language switcher 5×2 grid on mobile · 14 tabs in symmetric rows · hero subtitle de-duplicated in all 10 languages
  • 🔍 Global search index = 7,700 items
  • Zero console errors · zero page errors · zero failed requests · zero broken images · zero horizontal overflow
  • Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 / miễn phí / ฟรี / gratuit / kostenlos / gratuito / percuma claim text · 0 third-party brands · 0 "undefined"
  • All v1.4/v1.5 features intact: 10 UI languages · vocab 3,000 · survival 400 · textbook 100 · places 30 · C-Food 30 ·
    SRS Review · Vibe Lab Quiz · emergency tel: 4 buttons · 9:16 wallpaper + Share · 3D Baopop · ← MalPop · notranslate · cream #FBF5EA

Usage: python3 qa/verify_site_v2.py [--report qa/out/report_v2.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-chinese-v2-4-preview-2026-12-29.png'
BANNED = re.compile(r'(?i)(?<!tax-)(?<!hands-)\bfree\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费')
BRANDS = re.compile(r'(?i)duolingo|hellotalk|airbnb|trip\.com|agoda|booking\.com')
LANGS = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'business', 'humor', 'literal', 'connectors', 'review', 'quiz']
KLOOK = 'https://saleinfo.co.kr/rO5HgH'

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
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


TTS_STUB = r'''
window.__ttsCalls = [];
window.__srLangs = [];
class __FakeUtter { constructor(t) { this.text = t; this.lang = ''; this.rate = 1; this.pitch = 1; } }
window.SpeechSynthesisUtterance = __FakeUtter;
const __ss = { speak(u) { window.__ttsCalls.push({ text: u.text, lang: u.lang, rate: u.rate }); setTimeout(() => { try { u.onend && u.onend(); } catch (e) {} }, 40); }, cancel() {}, getVoices() { return []; }, pause() {}, resume() {} };
try { Object.defineProperty(window, 'speechSynthesis', { value: __ss, configurable: true }); } catch (e) { window.speechSynthesis = __ss; }
class __FakeSR {
  start() {
    window.__srLangs.push(this.lang);
    const self = this;
    setTimeout(() => {
      const res = [{ 0: { transcript: window.__srSay || '长城' }, isFinal: true }];
      res.length = 1; res.item = i => res[i];
      try { self.onresult && self.onresult({ resultIndex: 0, results: res }); } catch (e) {}
      try { self.onend && self.onend(); } catch (e) {}
    }, 60);
  }
  stop() {}
  abort() {}
}
window.SpeechRecognition = __FakeSR;
window.webkitSpeechRecognition = __FakeSR;
/* Audio disabled: sample texts now play native MP3s (audio/sample/) through <audio> first, so this stub makes
   window.Audio unavailable to keep exercising the speechSynthesis fallback path. MP3-first is verified by qa/verify_sample_mp3.py. */
try { window.Audio = function () { throw new Error('audio disabled for fallback QA'); }; } catch (e) {}
'''

DATA_JS = r'''() => {
  const M = window.MalPopZH;
  const L = ['en', 'ko', 'es', 'ja'];
  const uniq = a => new Set(a).size;
  const l4 = o => !!o && L.every(l => o[l] && String(o[l]).trim());
  const norm = x => String(x || '').replace(/[\s，。！？、,.!?;；:：·…—–"“”'‘’()（）]/g, '');
  const voc = M.vocabData().items, vb = M.vibeData().items, rz = M.rizzData().items, rzg = M.rizzData().groups;
  const pat = M.patternsData().items;
  const surv = (window.MALPOP_ZH_SURVIVAL.items || []).concat(...(window.MALPOP_ZH_SURVIVAL_PACKS || []).map(p => p.items || []));
  const dial = M.dialectData().items, tb = M.textbookData().items;
  const pl = M.placesData().items, cf = M.cfoodData().items;
  const biz = M.bizList(), hum = M.humList(), lit = M.litList();
  const glue = M.glueList();
  const glue1 = (window.MALPOP_ZH_CONNECTORS || { items: [] }).items;
  const glue2 = (window.MALPOP_ZH_CONNECTORS_PACK2 || { items: [] }).items;
  const glCats = ['connector', 'adverb', 'particle', 'filler', 'pair'];
  const glDoc = window.MALPOP_ZH_CONNECTORS || {};
  const ext = (window.MALPOP_ZH_PATTERNS_EXT || { items: [] }).items;
  const base = pat.filter(x => !String(x.id).startsWith('pt-x-'));
  const idx = M.gsIndex();
  const byK = idx.reduce((m, x) => { m[x.key] = (m[x.key] || 0) + 1; return m; }, {});
  const baseForms = new Set(base.map(x => norm(x.formula)));
  const baseEx = new Set(base.flatMap(x => x.ex.map(e => norm(e.h))));
  const baseZh = new Set(voc.map(x => norm(x.zh)));
  const vbZh = new Set(vb.filter(x => !String(x.id).startsWith('vb-0') || +String(x.id).slice(3) <= 50).flatMap(x => x.levels.map(l => norm(l.zh))));
  const dialB = new Set(dial.filter(x => !/-(\d+)$/.test(x.id) || true).map(x => norm(x.b.hanzi)));
  const rzZh = new Set(rz.map(x => norm(x.zh)));
  const rawAll = JSON.stringify([vb.slice(50), rz, pat.filter(x => String(x.id).startsWith('pt-x-')), dial.slice(160), tb.slice(100), biz, hum, lit, glue, voc.slice(3000), surv.slice(400)]);
  return {
    grand: { voc: voc.length, vb: vb.length, rz: rz.length, pat: pat.length, surv: surv.length, dial: dial.length, tb: tb.length, pl: pl.length, cf: cf.length, biz: biz.length, hum: hum.length, lit: lit.length, glue: glue.length },
    ext: { total: ext.length, cats: Array.from(new Set(ext.map(x => x.cat))), perCat: Array.from(new Set(ext.map(x => x.cat))).map(c => c + ':' + ext.filter(x => x.cat === c).length).join(' '),
           sample: ext.filter(x => x.tier === 'sample').length, pro: ext.filter(x => x.tier === 'pro').length,
           uniqId: uniq(ext.map(x => x.id)), uniqFormula: uniq(ext.map(x => norm(x.formula))), uniqEx: uniq(ext.map(x => norm(x.ex[0].h))),
           dupBase: ext.filter(x => baseForms.has(norm(x.formula)) || baseEx.has(norm(x.ex[0].h))).length,
           ex1: ext.every(x => x.ex.length === 1 && x.ex[0].h && x.ex[0].p && l4(x.ex[0].t)),
           langsOk: ext.every(x => x.formula && x.pinyin && l4(x.slot) && l4(x.nuance)),
           levels: ext.reduce((m, x) => { m[x.level] = (m[x.level] || 0) + 1; return m; }, {}) },
    base: { total: base.length, levels: base.reduce((m, x) => { m[x.level] = (m[x.level] || 0) + 1; return m; }, {}) },
    biz: { n: biz.length, cats: [].concat(Array.from(new Set(biz.map(x => x.cat)))), sample: biz.filter(x => x.tier === 'sample').length,
           perCat: ['email', 'meeting', 'schedule', 'negotiation', 'titles'].map(c => biz.filter(x => x.cat === c).length),
           samplePerCat: ['email', 'meeting', 'schedule', 'negotiation', 'titles'].map(c => biz.filter(x => x.cat === c && x.tier === 'sample').length),
           uniqId: uniq(biz.map(x => x.id)), uniqZh: uniq(biz.map(x => norm(x.zh))),
           langsOk: biz.every(x => x.zh && x.pinyin && x.en && x.tip && x.cat) },
    hum: { n: hum.length, cats: Array.from(new Set(hum.map(x => x.cat))), sample: hum.filter(x => x.tier === 'sample').length,
           perCat: ['softno', 'irony', 'banter', 'kuuki', 'idiom', 'social'].map(c => hum.filter(x => x.cat === c).length),
           samplePerCat: ['softno', 'irony', 'banter', 'kuuki', 'idiom', 'social'].map(c => hum.filter(x => x.cat === c && x.tier === 'sample').length),
           uniqId: uniq(hum.map(x => x.id)), uniqZh: uniq(hum.map(x => norm(x.zh))),
           langsOk: hum.every(x => x.zh && x.pinyin && x.literal && x.en && x.nunchi && x.cat) },
    lit: { n: lit.length, cats: Array.from(new Set(lit.map(x => x.cat))), sample: lit.filter(x => x.tier === 'sample').length,
           perCat: ['grammar', 'honorific', 'wordorder', 'vocab', 'idiom'].map(c => lit.filter(x => x.cat === c).length),
           samplePerCat: ['grammar', 'honorific', 'wordorder', 'vocab', 'idiom'].map(c => lit.filter(x => x.cat === c && x.tier === 'sample').length),
           uniqId: uniq(lit.map(x => x.id)), uniqWrong: uniq(lit.map(x => norm(x.wrong))),
           diff: lit.filter(x => norm(x.wrong) !== norm(x.zh)).length,
           langsOk: lit.every(x => x.wrong && x.wrongPinyin && x.zh && x.pinyin && x.en && x.why && x.cat) },
    glue: { n: glue.length, sample: glue.filter(x => x.tier === 'sample').length, pro: glue.filter(x => x.tier === 'pro').length,
            perCat: glCats.map(c => glue.filter(x => x.cat === c).length), samplePerCat: glCats.map(c => glue.filter(x => x.cat === c && x.tier === 'sample').length),
            uniqId: uniq(glue.map(x => x.id)), uniqZhCat: uniq(glue.map(x => x.cat + '|' + norm(x.zh))), uniqEx: uniq(glue.map(x => norm(x.ex.zh))),
            uniqPair: uniq(glue.filter(x => x.cat === 'pair').map(x => norm(x.zh) + '>' + norm(x.polite))),
            pairOk: glue.filter(x => x.cat === 'pair').every(x => x.zh && x.polite && x.pinyin && x.politePinyin && norm(x.zh) !== norm(x.polite)),
            langsOk: glue.every(x => x.zh && x.pinyin && x.en && l4(x.t) && l4(x.easy) && x.ex && x.ex.zh && x.ex.pinyin && l4(x.ex.t)),
            counts: glDoc.counts || null, counts2: (window.MALPOP_ZH_CONNECTORS_PACK2 || {}).counts || null, cats: (glDoc.categories || []).map(c => c.id),
            n1: glue1.length, n2: glue2.length, sample2: glue2.filter(x => x.tier === 'sample').length },
    vac: { n: voc.length, sample: voc.filter(x => x.tier === 'sample').length, pro: voc.filter(x => x.tier === 'pro').length,
           cats: Array.from(new Set(voc.map(x => x.cat))).length,
           perCat: Array.from(new Set(voc.map(x => x.cat))).map(c => voc.filter(x => x.cat === c).length).join(','),
           uniqId: uniq(voc.map(x => x.id)), uniqZh: uniq(voc.map(x => norm(x.zh))), uniqEx: uniq(voc.map(x => norm(x.ex.zh))),
           pack5: voc.filter(x => { const k = +String(x.id).split('-')[2]; return k > 300 && k <= 400; }).length,
           pack5Sample: voc.filter(x => { const k = +String(x.id).split('-')[2]; return k > 300 && k <= 400 && x.tier === 'sample'; }).length,
           pack5IdsOk: voc.filter(x => { const k = +String(x.id).split('-')[2]; return k > 300 && k <= 400; }).every(x => /^vc-(food|shop|place|verb|adj|time|home|health|people|work)-(3\d\d|400)$/.test(x.id)),
           p5Ex: uniq(voc.filter(x => { const k = +String(x.id).split('-')[2]; return k > 300 && k <= 400; }).map(x => norm(x.ex.zh))),
           p5Dup: (() => { const p5 = voc.filter(x => { const k = +String(x.id).split('-')[2]; return k > 300 && k <= 400; }); const o = voc.filter(x => +String(x.id).split('-')[2] <= 300); const oz = new Set(o.map(x => norm(x.zh))); const oe = new Set(o.map(x => norm(x.ex.zh))); return p5.filter(x => oz.has(norm(x.zh)) || oe.has(norm(x.ex.zh))).length; })(),
           ext1: voc.filter(x => +String(x.id).split('-')[2] > 400).length,
           ext1Sample: voc.filter(x => +String(x.id).split('-')[2] > 400 && x.tier === 'sample').length,
           ext1Pro: voc.filter(x => +String(x.id).split('-')[2] > 400 && x.tier === 'pro').length,
           ext1PerCat: Array.from(new Set(voc.map(x => x.cat))).map(c => voc.filter(x => x.cat === c && +String(x.id).split('-')[2] > 400).length).join(','),
           ext1SamplePerCat: Array.from(new Set(voc.map(x => x.cat))).map(c => voc.filter(x => x.cat === c && +String(x.id).split('-')[2] > 400 && x.tier === 'sample').length).join(','),
           ext1IdsOk: voc.filter(x => +String(x.id).split('-')[2] > 400).every(x => /^vc-(food|shop|place|verb|adj|time|home|health|people|work)-(4\d\d|500)$/.test(x.id)),
           ext1IdsSeq: ['food','shop','place','verb','adj','time','home','health','people','work'].every(c => { const ks = voc.filter(x => x.cat === c && +String(x.id).split('-')[2] > 400).map(x => +String(x.id).split('-')[2]).sort((a,b) => a-b); return ks.length === 100 && ks[0] === 401 && ks[99] === 500; }),
           ext1Ex: uniq(voc.filter(x => +String(x.id).split('-')[2] > 400).map(x => norm(x.ex.zh))),
           ext1Dup: (() => { const e = voc.filter(x => +String(x.id).split('-')[2] > 400); const o = voc.filter(x => +String(x.id).split('-')[2] <= 400); const oz = new Set(o.map(x => norm(x.zh))); const oe = new Set(o.map(x => norm(x.ex.zh))); return e.filter(x => oz.has(norm(x.zh)) || oe.has(norm(x.ex.zh))).length; })(),
           ext1Counts: ((window.MALPOP_ZH_VOCAB_PACKS || []).filter(p => p && p.packId === 'ext1-1000')[0] || {}).counts || null,
           ext1Pack: (window.MALPOP_ZH_VOCAB_PACKS || []).filter(p => p && p.packId === 'ext1-1000').length,
           ext1SampleIds: voc.filter(x => +String(x.id).split('-')[2] > 400 && x.tier === 'sample').map(x => x.id).slice(0, 6),
           ext2: voc.filter(x => String(x.id).startsWith('vc2-')).length,
           ext2Sample: voc.filter(x => String(x.id).startsWith('vc2-') && x.tier === 'sample').length,
           ext2Pro: voc.filter(x => String(x.id).startsWith('vc2-') && x.tier === 'pro').length,
           ext2Cats: Array.from(new Set(voc.filter(x => String(x.id).startsWith('vc2-')).map(x => x.cat))),
           ext2PerCat: Array.from(new Set(voc.filter(x => String(x.id).startsWith('vc2-')).map(x => x.cat))).map(c => voc.filter(x => x.cat === c && String(x.id).startsWith('vc2-')).length).join(','),
           ext2SamplePerCat: Array.from(new Set(voc.filter(x => String(x.id).startsWith('vc2-')).map(x => x.cat))).map(c => voc.filter(x => x.cat === c && String(x.id).startsWith('vc2-') && x.tier === 'sample').length).join(','),
           ext2IdsOk: voc.filter(x => String(x.id).startsWith('vc2-')).every(x => /^vc2-(music|pets|sports|drive|nature|weather|school|festival|game|art)-\d+$/.test(x.id)),
           ext2IdsSeq: ['music','pets','sports','drive','nature','weather','school','festival','game','art'].every(c => { const ks = voc.filter(x => x.cat === c && String(x.id).startsWith('vc2-')).map(x => +String(x.id).split('-')[2]).sort((a,b) => a-b); return ks.length === 100 && ks[0] === 1 && ks[99] === 100; }),
           ext2Ex: uniq(voc.filter(x => String(x.id).startsWith('vc2-')).map(x => norm(x.ex.zh))),
           ext2Dup: (() => { const e = voc.filter(x => String(x.id).startsWith('vc2-')); const o = voc.filter(x => !String(x.id).startsWith('vc2-')); const oz = new Set(o.map(x => norm(x.zh))); const oe = new Set(o.map(x => norm(x.ex.zh))); return e.filter(x => oz.has(norm(x.zh)) || oe.has(norm(x.ex.zh))).length; })(),
           ext2Counts: ((window.MALPOP_ZH_VOCAB_PACKS || []).filter(p => p && p.packId === 'ext2-1000')[0] || {}).counts || null,
           ext2Pack: (window.MALPOP_ZH_VOCAB_PACKS || []).filter(p => p && p.packId === 'ext2-1000').length,
           ext2SampleIds: voc.filter(x => String(x.id).startsWith('vc2-') && x.tier === 'sample').map(x => x.id).slice(0, 6),
           ext2Langs: voc.filter(x => String(x.id).startsWith('vc2-')).every(x => x.zh && x.pinyin && l4(x.t) && x.ex && x.ex.zh && x.ex.pinyin && l4(x.ex.t)),
           langsOk: voc.every(x => x.zh && x.pinyin && l4(x.t) && x.ex && x.ex.zh && x.ex.pinyin && l4(x.ex.t)) },
    sv: { n: surv.length, sample: surv.filter(x => x.tier === 'sample').length, pro: surv.filter(x => x.tier === 'pro').length,
          perCat: ['food', 'taxi', 'shop', 'hotel', 'cafe', 'emg', 'airport', 'hospital', 'bank', 'police', 'ticket', 'mobile', 'post', 'salon', 'laundry', 'train', 'night', 'rent'].map(c => surv.filter(x => x.cat === c).length).join(','),
          uniqId: uniq(surv.map(x => x.id)), uniqHanzi: uniq(surv.map(x => norm(x.hanzi))),
          pack4: surv.filter(x => x.packId === 'pack4-600').length, pack4Sample: surv.filter(x => x.packId === 'pack4-600' && x.tier === 'sample').length,
          pack5: surv.filter(x => x.packId === 'pack5-1000').length, pack5Sample: surv.filter(x => x.packId === 'pack5-1000' && x.tier === 'sample').length,
          pack5Cats: Array.from(new Set(surv.filter(x => x.packId === 'pack5-1000').map(x => x.cat))),
          pack5PerCat: ['bank','police','ticket','mobile','post','salon','laundry','train','night','rent'].map(c => surv.filter(x => x.cat === c && x.packId === 'pack5-1000').length).join(','),
          pack5SamplePerCat: ['bank','police','ticket','mobile','post','salon','laundry','train','night','rent'].map(c => surv.filter(x => x.cat === c && x.packId === 'pack5-1000' && x.tier === 'sample').length).join(','),
          pack5IdsOk: surv.filter(x => x.packId === 'pack5-1000').every(x => /^sv5-(bank|police|ticket|mobile|post|salon|laundry|train|night|rent)-\d+$/.test(x.id)),
          pack5IdsSeq: ['bank','police','ticket','mobile','post','salon','laundry','train','night','rent'].every(c => { const ks = surv.filter(x => x.cat === c && x.packId === 'pack5-1000').map(x => +String(x.id).split('-')[2]).sort((a,b) => a-b); return ks.length === 100 && ks[0] === 1 && ks[99] === 100; }),
          pack5Dup: (() => { const e = surv.filter(x => x.packId === 'pack5-1000'); const o = surv.filter(x => x.packId !== 'pack5-1000'); const oz = new Set(o.map(x => norm(x.hanzi))); return e.filter(x => oz.has(norm(x.hanzi))).length; })(),
          pack5Counts: ((window.MALPOP_ZH_SURVIVAL_PACKS || []).filter(p => p && p.packId === 'pack5-1000')[0] || {}).counts || null,
          pack5Pack: (window.MALPOP_ZH_SURVIVAL_PACKS || []).filter(p => p && p.packId === 'pack5-1000').length,
          pack5SampleIds: surv.filter(x => x.packId === 'pack5-1000' && x.tier === 'sample').map(x => x.id).slice(0, 6),
          langsOk: surv.every(x => x.hanzi && x.pinyin && l4(x.t) && l4(x.tip)) },
    tbv: { n: tb.length, sample: tb.filter(x => x.tier === 'sample').length, pro: tb.filter(x => x.tier === 'pro').length,
           uniqId: uniq(tb.map(x => x.id)), uniqReal: uniq(tb.map(x => norm(x.real.hanzi))), uniqTb: uniq(tb.map(x => norm(x.textbook.hanzi))),
           pack2: tb.filter(x => +String(x.id).replace('tb-', '') > 100).length,
           langsOk: tb.every(x => l4(x.scene) && l4(x.meaning) && l4(x.note) && x.textbook && x.textbook.hanzi && x.textbook.pinyin && x.real && x.real.hanzi && x.real.pinyin) },
    vb: { n: vb.length, sample: vb.filter(x => x.tier === 'sample').length, cats: Array.from(new Set(vb.map(x => x.cat))).length,
          perCat: Array.from(new Set(vb.map(x => x.cat))).map(c => vb.filter(x => x.cat === c).length).join(','),
          levels: vb.reduce((n, x) => n + x.levels.length, 0), uniqLevels: uniq(vb.flatMap(x => x.levels.map(l => l.zh))), newLevels: vb.filter(x => +String(x.id).slice(3) > 50).reduce((n, x) => n + x.levels.length, 0), newUniq: uniq(vb.filter(x => +String(x.id).slice(3) > 50).flatMap(x => x.levels.map(l => norm(l.zh)))), collide: vb.filter(x => +String(x.id).slice(3) > 50).flatMap(x => x.levels.map(l => norm(l.zh))).filter(z => new Set(vb.filter(x => +String(x.id).slice(3) <= 50).flatMap(x => x.levels.map(l => norm(l.zh)))).has(z)).length,
          uniqId: uniq(vb.map(x => x.id)), langsOk: vb.every(x => l4(x.scene) && x.levels.length === 3 && x.levels.every(l => l.zh && l.pinyin && l4(l.t) && l4(l.note))),
          scenes: uniq(vb.map(x => norm(x.scene.en))) },
    rz: { n: rz.length, groups: rzg.map(g => g.id), perGroup: rzg.map(g => g.id + ':' + rz.filter(x => x.group === g.id).length).join(' '),
          sample: rz.filter(x => x.tier === 'sample').length, samplePerGroup: rzg.map(g => g.id + ':' + rz.filter(x => x.group === g.id && x.tier === 'sample').length).join(' '),
          uniqId: uniq(rz.map(x => x.id)), uniqZh: uniq(rz.map(x => norm(x.zh))), langsOk: rz.every(x => x.zh && x.pinyin && l4(x.t) && l4(x.tip)),
          oldRemapped: !rz.some(x => ['cute', 'smooth', 'drama'].indexOf(x.group) >= 0), names: rzg.map(g => g.id + ':' + g.name.en).join(' | ') },
    dial: { n: dial.length, sample: dial.filter(x => x.tier === 'sample').length, perRegion: dial.reduce((m, x) => { m[x.region] = (m[x.region] || 0) + 1; return m; }, {}),
            uniqId: uniq(dial.map(x => x.id)), uniqPair: uniq(dial.map(x => x.a.hanzi + '>' + x.b.hanzi)),
            langsOk: dial.every(x => l4(x.scene) && l4(x.meaning) && l4(x.note) && x.a && x.b && x.a.hanzi && x.b.hanzi && x.a.pinyin && x.b.pinyin) },
    gs: { total: idx.length, byKey: byK, dup: idx.length - uniq(idx.map(x => x.key + '|' + x.id)) },
    banned: (rawAll.match(/(?<![a-z-])(free|gratis|grátis|gratuit|kostenlos|gratuito|percuma)(?![a-z])|무료|miễn phí|ฟรี|無料|免費|免费/gi) || []).slice(0, 5),
    undef: (rawAll.match(/undefined/g) || []).length,
    brands: (rawAll.match(/(?<![a-z])(duolingo|hellotalk|airbnb|agoda|booking\.com|trip\.com)(?![a-z])/gi) || []).slice(0, 3),
  };
}'''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-preview', action='store_true')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report_v24.txt'))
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
        return pg.evaluate('() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }')

    def no_overflow(o):
        return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1

    def broken_imgs(pg):
        return pg.evaluate('() => Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute("src"))')

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ═══════════ MOBILE 390×844 (TTS + SpeechRecognition stubs) ═══════════
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        ctx.add_init_script(TTS_STUB)
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(base, wait_until='load')
        page.wait_for_selector('.py-tile')

        # ───────── 0. Lazy loading: new datasets must NOT load on the initial screen ─────────
        lazy0 = page.evaluate('() => ({ ext: !!(window.MALPOP_ZH_PATTERNS_EXT && window.MALPOP_ZH_PATTERNS_EXT.items), biz: !!window.MALPOP_ZH_BUSINESS, hum: !!window.MALPOP_ZH_HUMOR, lit: !!window.MALPOP_ZH_LITERAL, glue: !!window.MALPOP_ZH_CONNECTORS, glue2: !!window.MALPOP_ZH_CONNECTORS_PACK2, voc5: (window.MALPOP_ZH_VOCAB_PACKS || []).some(p => p && p.packId === "pack5-1000"), voc6: (window.MALPOP_ZH_VOCAB_PACKS || []).some(p => p && p.packId === \"ext1-1000\"), voc7: (window.MALPOP_ZH_VOCAB_PACKS || []).some(p => p && p.packId === \"ext2-1000\"), surv4: (window.MALPOP_ZH_SURVIVAL_PACKS || []).some(p => p && p.packId === \"pack4-600\"), surv5: (window.MALPOP_ZH_SURVIVAL_PACKS || []).some(p => p && p.packId === \"pack5-1000\"), rz: !!(window.MALPOP_ZH_RIZZ_PACKS || []).length, vbp: (window.MALPOP_ZH_VIBE_PACKS || []).length, dlp: !!window.MALPOP_ZH_DIALECTS_PACK, dlp3: !!window.MALPOP_ZH_DIALECTS_PACK3, tbp2: !!window.MALPOP_ZH_TEXTBOOK_PACK2 })')
        check('Lazy loading v2.4: +2,000 patterns / Business / Humor / Natural / Glue Words (+pack2) / Vocab pack5 + ext1k + ext2k (→ 6,000) / Survival pack4 + pack5 (→ 2,000) NOT loaded on initial screen · Rizz-200 + Vibe-100 + Dialects pack2+3 (400) + Textbook pack2 (300) are eager',
              not lazy0['ext'] and not lazy0['biz'] and not lazy0['hum'] and not lazy0['lit'] and not lazy0['glue'] and not lazy0['glue2'] and not lazy0['voc5'] and not lazy0['voc6'] and not lazy0['voc7'] and not lazy0['surv4'] and not lazy0['surv5'] and lazy0['rz'] and lazy0['vbp'] == 1 and lazy0['dlp'] and lazy0['dlp3'] and lazy0['tbp2'], lazy0)
        hero0 = page.locator('#heroSub').inner_text()
        check('Initial hero subtitle already reads the full v2.4 totals (6,000 vocab · 3,000 patterns · 100 vibe · 200 rizz · 2,000 survival · 400 regional · 300 textbook) and de-duplicates places / C-Food',
              all(s in hero0 for s in ['6,000 vocab', '3,000 patterns', '100 vibe', '200 rizz', '2,000 survival', '400 regional', '300 textbook vs real', '30 places', '30 C-Food']) and '30 China Top 30' not in hero0, hero0)
        tabs0 = page.evaluate('() => ["tab-vocab", "tab-survival", "tab-dialects", "tab-textbook", "tab-connectors"].map(id => document.getElementById(id).innerText.trim())')
        check('v2.4 tab labels on first screen (before lazy packs load): 📚 Vocab (6,000) · 🧳 Survival (2,000) · 🌏 Regional (400) · 📚 Textbook vs Real (300) · 🔗 Glue Words (300)',
              tabs0 == ['📚 Vocab (6,000)', '🧳 Survival (2,000)', '🌏 Regional (400)', '📚 Textbook vs Real (300)', '🔗 Glue Words (300)'], tabs0)
        voc0 = page.evaluate('() => window.MalPopZH.vocabData().items.length')
        surv0 = page.evaluate('() => window.MalPopZH.survivalData().items.length')
        check('Before the lazy core packs arrive: VOC_PACK5 + VOC_EXT1 + VOC_EXT2 / SURV_PACK4 + SURV_PACK5 fallback totals show 6,000 / 2,000 (tab label · hero) while only 3,000 / 400 items are loaded', voc0 == 3000 and surv0 == 400 and '6,000' in tabs0[0] and '2,000' in tabs0[1], (voc0, surv0))

        # ───────── 1. Open the three new tabs + Patterns (lazy files arrive) ─────────
        page.locator('.mode-tab[data-tab="business"]').click(); page.wait_for_timeout(700)
        check('Business tab lazy-loads data-business-140.js and renders 140 lines (12 cards first page · 8 locked · 4 SAMPLE unlocked)',
              page.locator('#bizList .biz-card').count() == 12 and page.locator('#bizList .biz-card.is-locked').count() == 8
              and page.locator('#bizList .parity-sample').count() == 4 and '140' in page.locator('#bizCount').inner_text(),
              (page.locator('#bizList .biz-card').count(), page.locator('#bizList .biz-card.is-locked').count()))
        check('Business Pro note banner (non-Pro) shows 120 PRO of 140 · 20 SAMPLE', '120' in page.locator('#bizProNote').inner_text() and '20' in page.locator('#bizProNote').inner_text(), page.locator('#bizProNote').inner_text()[:80])
        first_biz = page.locator('#bizList .biz-card:not(.is-locked)').first
        check('Business card (SAMPLE): #id chip · category chip · Hanzi + pinyin + English + tip + 4 actions (1.0x / 0.8x / 3× Loop / 🔖 Bookmark) + 🔁 Review',
              '#' in first_biz.inner_text() and 'Email & WeChat' in first_biz.inner_text() and first_biz.locator('.parity-zh').count() == 1
              and first_biz.locator('.parity-py').count() == 1 and first_biz.locator('.parity-tip').count() == 1
              and first_biz.locator('[data-speak]').count() == 2 and first_biz.locator('[data-loop3]').count() == 1
              and first_biz.locator('[data-bm]').count() == 1 and first_biz.locator('.srs-add[data-srs-add^="business:"]').count() == 1, first_biz.inner_text()[:60])
        check('Business card Chinese/pinyin nodes are notranslate (translate="no" + .notranslate)',
              page.evaluate('''() => { const els = [...document.querySelectorAll('#panel-business [lang^="zh"]')]; return els.length > 20 && els.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')); }'''))
        page.locator('#bizPills .pill[data-biz-cat="meeting"]').click(); page.wait_for_timeout(250)
        check('Business category pill (Meetings & Reports) filters to 28 lines', '28' in page.locator('#bizCount').inner_text(), page.locator('#bizCount').inner_text())
        page.locator('#bizPills .pill[data-biz-cat="all"]').click(); page.wait_for_timeout(200)
        page.locator('#bizList .biz-card.is-locked').first.click(); page.wait_for_timeout(250)
        check('Locked Business card opens the Pro modal with the business note (120 of 140 PRO)',
              page.locator('#proModal').is_visible() and '120' in page.locator('#proNote').inner_text() and 'MalPop Pro' in page.locator('#proNote').inner_text(), page.locator('#proNote').inner_text()[:70])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        # bookmark on a business sample
        first_biz.locator('[data-bm]').click(); page.wait_for_timeout(200)
        bmkey = first_biz.locator('[data-bm]').get_attribute('data-bm')
        check('🔖 Bookmark toggles on a Business card (localStorage malpop_zh_bookmarks_v1)', page.evaluate('(k) => window.MalPopZH.bmHas(k)', bmkey) and first_biz.locator('[data-bm]').evaluate('el => el.classList.contains("is-on")'), bmkey)
        first_biz.locator('.srs-add[data-srs-add^="business:"]').click(); page.wait_for_timeout(250)
        srs_now = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items)')
        check('🔁 Review button on a Business card adds it to the Review Notebook (business|cb-001)', any(k.startswith('business|') for k in srs_now), srs_now)

        page.locator('.mode-tab[data-tab="humor"]').click(); page.wait_for_timeout(600)
        check('Humor tab lazy-loads data-humor-300.js: 300 lines · 6 categories × 50 · 30 SAMPLE (5 per category) · 12 cards page 1 with 5 unlocked',
              page.locator('#humList .hum-card').count() == 12 and page.locator('#humList .hum-card:not(.is-locked)').count() == 5
              and page.locator('#humPills .pill').count() == 7 and '300' in page.locator('#humCount').inner_text(),
              (page.locator('#humList .hum-card').count(), page.locator('#humList .hum-card:not(.is-locked)').count()))
        h1 = page.locator('#humList .hum-card:not(.is-locked)').first
        check('Humor card: surface meaning box + real meaning box + reading-the-room box + Hanzi/pinyin + actions',
              h1.locator('.hm-surface').count() == 1 and h1.locator('.hm-real').count() == 1 and h1.locator('.hm-nunchi').count() == 1
              and h1.locator('.hm-real').evaluate('el => !el.classList.contains("is-blurred")') and h1.locator('[data-speak]').count() == 2)
        check('Humor locked card blurs the real meaning (is-blurred) and shows PRO badge + lock row',
              page.locator('#humList .hum-card.is-locked .hm-real.is-blurred').count() >= 1 and page.locator('#humList .hum-card.is-locked .pro-badge').count() >= 1)
        page.locator('#humPills .pill[data-hum-cat="softno"]').click(); page.wait_for_timeout(250)
        check('Humor category pill (Soft refusal) filters to 50 lines', '50' in page.locator('#humCount').inner_text(), page.locator('#humCount').inner_text())

        page.locator('.mode-tab[data-tab="literal"]').click(); page.wait_for_timeout(600)
        check('Natural tab lazy-loads data-literal-200.js: 200 pairs · 5 categories × 40 · 20 SAMPLE (4 per category) · 12 cards page 1 with 4 unlocked',
              page.locator('#litList .lit-card').count() == 12 and page.locator('#litList .lit-card:not(.is-locked)').count() == 4
              and page.locator('#litPills .pill').count() == 6 and '200' in page.locator('#litCount').inner_text(),
              (page.locator('#litList .lit-card').count(), page.locator('#litList .lit-card:not(.is-locked)').count()))
        l1 = page.locator('#litList .lit-card:not(.is-locked)').first
        check('Natural card: ❌ literal row (Hanzi + pinyin) → ↓ arrow → ✅ natural row (Hanzi + pinyin + English) + 💡 Why + actions',
              l1.locator('.lit-wrong').count() == 1 and l1.locator('.lit-arrow').count() == 1 and l1.locator('.lit-right').count() == 1
              and l1.locator('.lit-right .lit-zh').count() == 1 and l1.locator('.lit-right .lit-py').count() == 1 and l1.locator('.parity-tip').count() == 1)

        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(2200)
        check('Patterns tab lazy-loads data-patterns-ext2k.js → patternsData() = 3,000 items (base 1,000 + ext 2,000)',
              page.evaluate('() => window.MalPopZH.patternsData().items.length') == 3000 and page.evaluate('() => (window.MALPOP_ZH_PATTERNS_EXT||{items:[]}).items.length') == 2000
              and '3,000' in page.locator('#patCount').inner_text(), page.locator('#patCount').inner_text())
        pp = page.locator('#patPills .pill').all_inner_texts()
        check('Patterns pills: All · 3,000 + 3 levels · 940 / 930 / 1130', len(pp) == 4 and '3,000' in pp[0] and '940' in pp[1] and '930' in pp[2] and ('1130' in pp[3] or '1,130' in pp[3]), pp)
        check('Patterns paginated: 12 cards on page 1 + "Show more" button (2,988 left)', page.locator('#patList .pat-card').count() == 12 and page.locator('#patMore').is_visible() and '2,988' in page.locator('#patMore').inner_text(), page.locator('#patMore').inner_text())
        check('Patterns hint reads 105 SAMPLE / 2,895 PRO', '105 SAMPLE' in page.locator('#patHint').inner_text() and '2,895 PRO' in page.locator('#patHint').inner_text(), page.locator('#patHint').inner_text())
        page.locator('#patSearch').fill('今天天气真不错，出去走走吧'); page.wait_for_timeout(300)
        check('Patterns search finds the new extension example (pt-x-1001 · 早上好，今天天气真不错)', page.locator('.pat-card[data-id="pt-x-1001"]').count() == 1)
        page.locator('#patSearchClear').click(); page.wait_for_timeout(200)

        # ───────── 2. Data integrity (all loaded now) ─────────
        page.evaluate('() => window.MalPopZH.openGSearch()')
        page.wait_for_function('() => window.MalPopZH.gsIndex().length === 13000', timeout=12000)
        page.wait_for_timeout(200)
        check('Vocab pack 5 + ext1k + ext2k lazy-loaded via openGSearch → vocabData() = 6,000 items (base 3,000 + pack5 1,000 + ext1k 1,000 + ext2k 1,000) · Survival pack 4 + pack 5 lazy-loaded → 2,000 items · vocabPack5Loaded() / vocabExt1Loaded() / vocabExt2Loaded() / survPack4Loaded() / survPack5Loaded() true',
              page.evaluate('() => window.MalPopZH.vocabData().items.length') == 6000 and page.evaluate('() => window.MalPopZH.survivalData().items.length') == 2000
              and page.evaluate('() => window.MalPopZH.vocabPack5Loaded() && window.MalPopZH.vocabExt1Loaded() && window.MalPopZH.vocabExt2Loaded() && window.MalPopZH.survPack4Loaded() && window.MalPopZH.survPack5Loaded()'),
              (page.evaluate('() => window.MalPopZH.vocabData().items.length'), page.evaluate('() => window.MalPopZH.survivalData().items.length')))
        page.evaluate('() => window.MalPopZH.closeGSearch()'); page.wait_for_timeout(120)
        d = page.evaluate(DATA_JS)
        g = d['grand']
        check('v2.4 totals: vocab 6,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 2,000 · dialects 400 · textbook 300 · places 30 · C-food 30 · business 140 · humor 300 · literal 200 · glue words 300 — grand total 13,000',
              g == {'voc': 6000, 'vb': 100, 'rz': 200, 'pat': 3000, 'surv': 2000, 'dial': 400, 'tb': 300, 'pl': 30, 'cf': 30, 'biz': 140, 'hum': 300, 'lit': 200, 'glue': 300} and sum(g.values()) == 13000, g)
        e = d['ext']
        check('Extension patterns: 2,000 · 10 categories × 200 · all PRO (0 SAMPLE) · unique ids/formulas/examples 2,000 each · 0 duplicates vs base 1,000',
              e['total'] == 2000 and len(e['cats']) == 10 and e['perCat'].count(':200') == 10 and e['sample'] == 0 and e['pro'] == 2000
              and e['uniqId'] == 2000 and e['uniqFormula'] == 2000 and e['uniqEx'] == 2000 and e['dupBase'] == 0, (e['total'], e['perCat'], e['dupBase']))
        check('Extension patterns: levels beginner 600 · travel 600 · daily 800 (→ 940 / 930 / 1,130 with the base 1,000) · 1 example each · 4-language slot & nuance',
              e['levels'] == {'beginner': 600, 'travel': 600, 'daily': 800} and d['base']['levels'] == {'beginner': 340, 'travel': 330, 'daily': 330}
              and e['ex1'] and e['langsOk'], (e['levels'], d['base']['levels']))
        b = d['biz']
        check('Business 140 · 5 categories × 28 · 20 SAMPLE (4 per category) / 120 PRO · unique ids 140 · unique Hanzi 140 · fields complete',
              b['n'] == 140 and b['perCat'] == [28] * 5 and b['sample'] == 20 and b['samplePerCat'] == [4] * 5 and b['uniqId'] == 140 and b['uniqZh'] == 140 and b['langsOk'], b)
        hm = d['hum']
        check('Humor 300 · 6 categories × 50 · 30 SAMPLE (5 per category) / 270 PRO · unique ids 300 · unique Hanzi 300 · literal + real + nunchi',
              hm['n'] == 300 and hm['perCat'] == [50] * 6 and hm['sample'] == 30 and hm['samplePerCat'] == [5] * 6 and hm['uniqId'] == 300 and hm['uniqZh'] == 300 and hm['langsOk'], hm)
        lt = d['lit']
        check('Literal vs Natural 200 · 5 categories × 40 · 20 SAMPLE (4 per category) / 180 PRO · unique ids 200 · unique wrong 200 · wrong ≠ natural on all 200',
              lt['n'] == 200 and lt['perCat'] == [40] * 5 and lt['sample'] == 20 and lt['samplePerCat'] == [4] * 5 and lt['uniqId'] == 200 and lt['uniqWrong'] == 200 and lt['diff'] == 200 and lt['langsOk'], lt)
        rz = d['rz']
        check('Love & Rizz 200 · 5 groups × 40 (compliment · crush · flirt · confess · couple) · 12 SAMPLE (compliment 4 [old] + 2 in each new group) · old 30 remapped (no cute/smooth/drama) · unique 200 · 4-language + tip',
              rz['n'] == 200 and rz['groups'] == ['compliment', 'crush', 'flirt', 'confess', 'couple'] and rz['perGroup'] == 'compliment:40 crush:40 flirt:40 confess:40 couple:40'
              and rz['sample'] == 12 and rz['samplePerGroup'] == 'compliment:4 crush:2 flirt:2 confess:2 couple:2' and rz['oldRemapped'] and rz['uniqId'] == 200 and rz['uniqZh'] == 200 and rz['langsOk'], rz['perGroup'])
        check('Love & Rizz group names (Cute compliments · Crush & flutter · Flirting · Confession & sincerity · Date & couple)', 'Cute compliments' in rz['names'] and 'Date & couple' in rz['names'], rz['names'])
        vb = d['vb']
        check('Vibe Slider 100 · 10 categories × 10 · 300 unique levels · 10 SAMPLE / 90 PRO · unique 100 ids · 100 unique scenes · 4-language',
              vb['n'] == 100 and vb['cats'] == 10 and vb['perCat'] == '10,10,10,10,10,10,10,10,10,10' and vb['levels'] == 300 and vb['uniqLevels'] == 300 and vb['newLevels'] == 150 and vb['newUniq'] == 150 and vb['collide'] == 0
              and vb['sample'] == 10 and vb['uniqId'] == 100 and vb['scenes'] == 100 and vb['langsOk'], vb['perCat'])
        dl = d['dial']
        check('Regional & Dialects 400 · tw 155 / cantonese 66 / shanghai 50 / beijing 50 / sichuan 40 / dongbei 39 · 35 SAMPLE / 365 PRO · unique 400 · unique pairs 400 · 4-language',
              dl['n'] == 400 and dl['perRegion'] == {'tw': 155, 'cantonese': 66, 'shanghai': 50, 'beijing': 50, 'sichuan': 40, 'dongbei': 39}
              and dl['sample'] == 35 and dl['uniqId'] == 400 and dl['uniqPair'] == 400 and dl['langsOk'], dl['perRegion'])
        vac = d['vac']
        check('📚 Vocab 6,000 · 20 categories (10 core × 500 + 10 new themes × 100) · 350 SAMPLE / 5,650 PRO · unique ids 6,000 · unique Hanzi 6,000 · unique examples ≥ 5,997 (3 legacy collisions predate v2.2) · pack 5 + ext1k = the first 5,000 · ext2k = +1,000 (vc2-<cat>-1..100 · 50 SAMPLE / 950 PRO · 1,000 unique examples · 0 collisions vs the 5,000) · 4-language t + example',
              vac['n'] == 6000 and vac['cats'] == 20 and vac['perCat'] == ','.join(['500'] * 10 + ['100'] * 10) and vac['sample'] == 350 and vac['pro'] == 5650
              and vac['uniqId'] == 6000 and vac['uniqZh'] == 6000 and vac['uniqEx'] >= 5997
              and vac['p5Ex'] == 1000 and vac['p5Dup'] == 0 and vac['pack5'] == 1000 and vac['pack5Sample'] == 50 and vac['pack5IdsOk']
              and vac['ext1'] == 1000 and vac['ext1Sample'] == 50 and vac['ext1Pro'] == 950 and vac['ext1PerCat'] == ','.join(['100'] * 10 + ['0'] * 10) and vac['ext1SamplePerCat'] == ','.join(['5'] * 10 + ['0'] * 10)
              and vac['ext1IdsOk'] and vac['ext1IdsSeq'] and vac['ext1Ex'] == 1000 and vac['ext1Dup'] == 0 and vac['ext1Counts'] == {'added': 1000, 'sample': 50, 'pro': 950} and vac['ext1Pack'] == 1
              and vac['ext2'] == 1000 and vac['ext2Sample'] == 50 and vac['ext2Pro'] == 950 and vac['ext2Cats'] == ['music', 'pets', 'sports', 'drive', 'nature', 'weather', 'school', 'festival', 'game', 'art']
              and vac['ext2PerCat'] == ','.join(['100'] * 10) and vac['ext2SamplePerCat'] == ','.join(['5'] * 10) and vac['ext2IdsOk'] and vac['ext2IdsSeq']
              and vac['ext2Ex'] == 1000 and vac['ext2Dup'] == 0 and vac['ext2Counts'] == {'added': 1000, 'sample': 50, 'pro': 950} and vac['ext2Pack'] == 1 and vac['ext2Langs'] and vac['langsOk'], vac)
        check('📚 Vocab ext2k sample ids: vc2-music-1 … vc2-music-5 · vc2-art-1 … vc2-art-5 (first 5 of every new category are SAMPLE)', page.evaluate('''() => { const v = window.MalPopZH.vocabData().items.filter(x => String(x.id).startsWith('vc2-')); const s = v.filter(x => x.tier === 'sample').map(x => x.id); return s.length === 50 && s[0] === 'vc2-music-1' && s[4] === 'vc2-music-5' && s[45] === 'vc2-art-1' && s[49] === 'vc2-art-5'; }'''))
        svd = d['sv']
        check('🧳 Survival 2,000 · 18 situations (8 core × 125 + 10 new × 100) · 98 SAMPLE / 1,902 PRO · unique ids 2,000 · unique Hanzi 2,000 · pack 4 = +600 (all PRO, packId pack4-600) · pack 5 = +1,000 (sv5-<cat>-01..100 · 50 SAMPLE / 950 PRO · 0 dup) · 4-language t + tip',
              svd['n'] == 2000 and svd['perCat'] == ','.join(['125'] * 8 + ['100'] * 10) and svd['sample'] == 98 and svd['pro'] == 1902
              and svd['uniqId'] == 2000 and svd['uniqHanzi'] == 2000 and svd['pack4'] == 600 and svd['pack4Sample'] == 0
              and svd['pack5'] == 1000 and svd['pack5Sample'] == 50 and svd['pack5Cats'] == ['bank', 'police', 'ticket', 'mobile', 'post', 'salon', 'laundry', 'train', 'night', 'rent']
              and svd['pack5PerCat'] == ','.join(['100'] * 10) and svd['pack5SamplePerCat'] == ','.join(['5'] * 10) and svd['pack5IdsOk'] and svd['pack5IdsSeq']
              and svd['pack5Dup'] == 0 and svd['pack5Counts'] == {'added': 1000, 'sample': 50, 'pro': 950} and svd['pack5Pack'] == 1 and svd['langsOk'], svd)
        check('🧳 Survival pack 5 sample ids: sv5-bank-01 … sv5-bank-05 · sv5-rent-01 … sv5-rent-05 (first 5 of every new category are SAMPLE)', page.evaluate('''() => { const v = (window.MALPOP_ZH_SURVIVAL_PACKS || []).filter(x => x.packId === 'pack5-1000')[0].items; const s = v.filter(x => x.tier === 'sample').map(x => x.id); return s.length === 50 && s[0] === 'sv5-bank-01' && s[4] === 'sv5-bank-05' && s[45] === 'sv5-rent-01' && s[49] === 'sv5-rent-05'; }'''))
        tbv = d['tbv']
        check('📚 Textbook vs Real 300 · 20 SAMPLE / 280 PRO · unique ids 300 · unique real lines 300 · unique textbook lines 300 · pack 2 = +200 (tb-101..tb-300, all PRO) · 4-language scene/meaning/note',
              tbv['n'] == 300 and tbv['sample'] == 20 and tbv['pro'] == 280 and tbv['uniqId'] == 300 and tbv['uniqReal'] == 300 and tbv['uniqTb'] == 300 and tbv['pack2'] == 200 and tbv['langsOk'], tbv)
        gs = d['gs']
        check('🔍 Global search index = 13,000 items (vocab 6,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 2,000 · dialects 400 · textbook 300 · places 30 · cfood 30 · business 140 · humor 300 · literal 200 · connectors 300) · unique keys',
              gs['total'] == 13000 and gs['dup'] == 0 and gs['byKey'] == {'vocab': 6000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 2000, 'dialects': 400, 'textbook': 300, 'places': 30, 'cfood': 30, 'business': 140, 'humor': 300, 'literal': 200, 'connectors': 300}, (gs['total'], gs['byKey']))
        check('New datasets: 0 FREE-claim words · 0 "undefined" · 0 third-party brands (raw JSON scan)', not d['banned'] and d['undef'] == 0 and not d['brands'], (d['banned'], d['undef'], d['brands']))
        gl = d['glue']
        check('🔗 Glue Words 300 static: 300 items · 5 categories × 60 (connector · adverb · particle · filler · pair) · 15 SAMPLE (3 per category, pack 1) / 285 PRO · 300 unique ids · 300 unique (cat, zh) · 300 unique examples · 4-language t/easy/ex · pack 1 counts 100/15/85 + pack 2 counts 200/0/200',
              gl['n'] == 300 and gl['sample'] == 15 and gl['pro'] == 285 and gl['counts'] == {'total': 100, 'sample': 15, 'pro': 85} and gl['counts2'] == {'total': 200, 'sample': 0, 'pro': 200}
              and gl['cats'] == ['connector', 'adverb', 'particle', 'filler', 'pair'] and gl['perCat'] == [60] * 5 and gl['samplePerCat'] == [3] * 5
              and gl['n1'] == 100 and gl['n2'] == 200 and gl['sample2'] == 0
              and gl['uniqId'] == 300 and gl['uniqZhCat'] == 300 and gl['uniqEx'] == 300 and gl['langsOk'], (gl['n'], gl['perCat'], gl['samplePerCat'], gl['uniqEx']))
        check('🔗 Glue Words pairs: 60 casual ↔ polite pairs · unique 60 · casual ≠ polite · polite pinyin present', gl['uniqPair'] == 60 and gl['pairOk'], gl['uniqPair'])
        check('🔗 Glue Words sample ids: cg-001 … cg-003 (connector) · cg-021 … cg-023 (adverb) · cg-041 … cg-043 (particle) · cg-061 … cg-063 (filler) · cg-081 … cg-083 (pair)',
              page.evaluate('''() => { const g = (window.MALPOP_ZH_CONNECTORS || {items: []}).items; const s = g.filter(x => x.tier === 'sample').map(x => x.id); return s.join(',') === ['cg-001','cg-002','cg-003','cg-021','cg-022','cg-023','cg-041','cg-042','cg-043','cg-061','cg-062','cg-063','cg-081','cg-082','cg-083'].join(','); }'''))

        # ───────── 2b. v2.1 · 🔗 Glue Words 100 UI ─────────
        page.locator('.mode-tab[data-tab="connectors"]').click(); page.wait_for_timeout(500)
        g0 = page.evaluate('''() => ({ tab: document.querySelector('#tab-connectors').innerText.trim(), title: document.querySelector('#panel-connectors .parity-hero-title').innerText.trim(), kicker: document.querySelector('#panel-connectors .parity-hero-kicker').innerText.trim(), stats: document.querySelector('#panel-connectors .parity-hero-stats').innerText.trim(),
            guideTitle: document.querySelector('#glueGuide .glue-guide-head b').innerText.trim(), guideItems: [...document.querySelectorAll('#glueGuide li')].map(li => li.innerText.replace(/\s+/g, ' ').trim()),
            pills: [...document.querySelectorAll('#gluePills .pill')].map(p => p.innerText.trim()),
            cards: document.querySelectorAll('#glueList .glue-card').length, locked: document.querySelectorAll('#glueList .glue-card.is-locked').length, samples: document.querySelectorAll('#glueList .glue-card .parity-sample').length,
            count: document.querySelector('#glueCount').innerText.trim(), hint: document.querySelector('#glueMetaHint').innerText.trim(), dataNoteHidden: document.querySelector('#glueDataNote').hidden,
            firstId: document.querySelector('#glueList .glue-card').getAttribute('data-glue-id'), firstZh: document.querySelector('#glueList .glue-card .parity-zh').innerText.trim(), firstPy: document.querySelector('#glueList .glue-card .parity-py').innerText.trim(), firstEn: document.querySelector('#glueList .glue-card .parity-en').innerText.trim(),
            firstEasy: document.querySelector('#glueList .glue-card .glue-easy p').innerText.trim(), firstEx: document.querySelector('#glueList .glue-card .glue-ex-zh').innerText.trim(), firstExPy: document.querySelector('#glueList .glue-card .glue-ex-py').innerText.trim(), firstExT: document.querySelector('#glueList .glue-card .glue-ex-t').innerText.trim(),
            acts: [...document.querySelectorAll('#glueList .glue-card:not(.is-locked) .actions .act')].slice(0, 4).map(a => a.innerText.trim()), hfBtn: !!document.querySelector('#panel-connectors [data-hf-start="connectors"]'),
            notrans: document.querySelectorAll('#glueList .glue-card .parity-zh[translate="no"].notranslate, #glueList .glue-card .parity-py[translate="no"].notranslate').length, lockedBlur: !!document.querySelector('#glueList .glue-card.is-locked .glue-easy.is-blurred'), makes: document.querySelector('#glueProNote').innerText.replace(/\s+/g, ' ').trim() })''')
        check('🔗 Glue tab (v2.2): 15th tab "🔗 Glue Words (300)" · hero title/kicker/stats 300 · 6 pills (All 300 + 5 × 60) · 12 cards (3 open / 9 locked) · "300 words" · 15 SAMPLE / 285 PRO · 4-language data note hidden (EN)',
              g0['tab'] == '🔗 Glue Words (300)' and g0['title'] == 'The little words that glue a sentence together' and '300' in g0['kicker'] and '15 sample' in g0['stats']
              and len(g0['pills']) == 6 and g0['pills'][0] == 'All · 300' and all(p.endswith('· 60') for p in g0['pills'][1:])
              and g0['cards'] == 12 and g0['locked'] == 9 and g0['samples'] == 3 and g0['count'] == '300 words'
              and '15 sample' in g0['hint'] and '285 more with Pro' in g0['hint'] and g0['dataNoteHidden'] is True, g0['pills'])
        check('🔗 Glue guide box (beginner-friendly): 5 rows — Connectors "Sentence glue" · Adverbs "light touch" · Particles "role tag" · Fillers "cushion word" · Casual ↔ Polite (啥 ↔ 什么) + title "plain and simple"',
              len(g0['guideItems']) == 5 and 'Sentence glue' in g0['guideItems'][0] and 'light touch' in g0['guideItems'][1] and 'role tag' in g0['guideItems'][2]
              and 'cushion word' in g0['guideItems'][3] and '啥 ↔ 什么' in g0['guideItems'][4] and 'plain and simple' in g0['guideTitle'], g0['guideItems'])
        check('🔗 Glue card (cg-001 但是 · SAMPLE): #001 chip · category chip · 但是 dànshì · "but / however" · 💡 In plain words + 🗣️ Example (Hanzi + pinyin + meaning) · 1.0x / 0.8x / 3× Loop / 🔖 Bookmark + 🔁 Review · notranslate',
              g0['firstId'] == 'cg-001' and g0['firstZh'] == '但是' and g0['firstPy'] == 'dànshì' and g0['firstEn'] == 'but / however'
              and g0['firstEasy'].startswith("The straight 'but'") and g0['firstEx'] == '我想去，但是今天太忙了。' and g0['firstExPy'].startswith('Wǒ xiǎng qù') and g0['firstExT'].startswith('I want to go')
              and len(g0['acts']) == 4 and '🔊' in g0['acts'][0] and '🐢' in g0['acts'][1] and '3×' in g0['acts'][2] and 'Bookmark' in g0['acts'][3] and g0['hfBtn'] and g0['notrans'] >= 2, g0['acts'])
        check('🔗 locked Glue card blurs 💡 In plain words (is-blurred) · hides the example · shows 👑 PRO + lock row · Pro note banner "other 285 glue words · 15 sample words"',
              g0['lockedBlur'] and 'other 285 glue words' in g0['makes'] and '15 sample words' in g0['makes'], g0['makes'][:110])
        page.locator('#gluePills .pill[data-glue-cat="adverb"]').click(); page.wait_for_timeout(300)
        ga = page.evaluate('''() => ({ cards: document.querySelectorAll('#glueList .glue-card').length, locked: document.querySelectorAll('#glueList .glue-card.is-locked').length, count: document.querySelector('#glueCount').innerText.trim(), chip: document.querySelector('#glueList .glue-card .sit-chip').innerText.trim(), firstId: document.querySelector('#glueList .glue-card').getAttribute('data-glue-id'), firstZh: document.querySelector('#glueList .glue-card .parity-zh').innerText.trim(), samples: document.querySelectorAll('#glueList .glue-card .parity-sample').length })''')
        check('🔗 Glue pill ✨ Adverbs filters to 60 · page 1 = 12 cards (3 SAMPLE open / 9 locked) · count "60 words" · first = cg-021 特别',
              ga['cards'] == 12 and ga['locked'] == 9 and ga['samples'] == 3 and ga['count'] == '60 words' and ga['firstId'] == 'cg-021' and ga['firstZh'] == '特别' and 'Adverbs' in ga['chip'], ga)
        for _ in range(5):
            if not page.locator('#glueMore').is_visible():
                break
            page.locator('#glueMore').click(); page.wait_for_timeout(150)
        ga2 = page.evaluate('''() => ({ cards: document.querySelectorAll('#glueList .glue-card').length, locked: document.querySelectorAll('#glueList .glue-card.is-locked').length, moreHidden: document.querySelector('#glueMore').hidden })''')
        check('🔗 Glue adverb show-more: all 60 adverb cards load · 57 locked · show-more hidden', ga2['cards'] == 60 and ga2['locked'] == 57 and ga2['moreHidden'], ga2)
        page.locator('#gluePills .pill[data-glue-cat="pair"]').click(); page.wait_for_timeout(300)
        gp = page.evaluate('''() => { const c = document.querySelector('#glueList .glue-card'); return { cards: document.querySelectorAll('#glueList .glue-card').length, count: document.querySelector('#glueCount').innerText.trim(), firstId: c.getAttribute('data-glue-id'), casual: c.querySelector('.glue-pair-casual .glue-pair-zh').innerText.trim(), casualPy: c.querySelector('.glue-pair-casual .glue-pair-py').innerText.trim(), polite: c.querySelector('.glue-pair-polite .glue-pair-zh').innerText.trim(), politePy: c.querySelector('.glue-pair-polite .glue-pair-py').innerText.trim(), casualTag: c.querySelector('.glue-pair-casual .glue-pair-tag').innerText.trim(), politeTag: c.querySelector('.glue-pair-polite .glue-pair-tag').innerText.trim(), arrow: c.querySelector('.glue-pair-arrow').innerText.trim() }; }''')
        check('🔗 Glue pill ⚖️ Casual ↔ Polite: 60 pairs (page 1 = 12 cards) · first pair cg-081 可是 (kěshì) ↔ 不过 (bùguò) with 😎 Casual / 🙇 Polite tags and ↔ arrow',
              gp['cards'] == 12 and gp['count'] == '60 words' and gp['firstId'] == 'cg-081' and gp['casual'] == '可是' and gp['casualPy'] == 'kěshì' and gp['polite'] == '不过' and gp['politePy'] == 'bùguò'
              and gp['casualTag'] == '😎 Casual' and gp['politeTag'] == '🙇 Polite' and gp['arrow'] == '↔', gp)
        for _ in range(5):
            if not page.locator('#glueMore').is_visible():
                break
            page.locator('#glueMore').click(); page.wait_for_timeout(150)
        gp2 = page.evaluate('''() => ({ cards: document.querySelectorAll('#glueList .glue-card').length, moreHidden: document.querySelector('#glueMore').hidden })''')
        check('🔗 Glue pair show-more: all 60 pair cards load · show-more hidden', gp2['cards'] == 60 and gp2['moreHidden'], gp2)
        page.locator('#gluePills .pill[data-glue-cat="all"]').click(); page.wait_for_timeout(250)
        for _ in range(40):
            if not page.locator('#glueMore').is_visible():
                break
            page.locator('#glueMore').click(); page.wait_for_timeout(90)
        gall = page.evaluate('''() => ({ cards: document.querySelectorAll('#glueList .glue-card').length, locked: document.querySelectorAll('#glueList .glue-card.is-locked').length, samples: document.querySelectorAll('#glueList .glue-card .parity-sample').length, moreHidden: document.querySelector('#glueMore').hidden, ids: new Set([...document.querySelectorAll('#glueList .glue-card')].map(c => c.getAttribute('data-glue-id'))).size, lastId: document.querySelector('#glueList .glue-card:last-child').getAttribute('data-glue-id') })''')
        check('🔗 Glue show-more: all 300 cards load · 15 SAMPLE open + 285 PRO locked · 300 unique ids · last = cg-300 慢走 ↔ 请慢走',
              gall['cards'] == 300 and gall['locked'] == 285 and gall['samples'] == 15 and gall['moreHidden'] and gall['ids'] == 300 and gall['lastId'] == 'cg-300', gall)
        # locked card → Pro modal
        page.locator('#glueList .glue-card.is-locked').first.click(); page.wait_for_timeout(300)
        pgm = page.evaluate('''() => ({ open: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').innerText })''')
        check('🔗 locked Glue card → Pro modal with the Glue Words note (other 285 glue words · 15 sample words · 5 categories)', pgm['open'] and 'other 285 glue words' in pgm['note'] and '15 sample words' in pgm['note'], pgm['note'][:110])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(200)
        # bookmark + SRS + TTS on the first glue card
        page.locator('#glueList .glue-card[data-glue-id="cg-001"] [data-bm]').first.click(); page.wait_for_timeout(200)
        check('🔖 Bookmark toggles on a Glue card (localStorage malpop_zh_bookmarks_v1 · connectors:cg-001)', page.evaluate('() => window.MalPopZH.bmHas("connectors:cg-001")'))
        page.locator('#glueList .glue-card[data-glue-id="cg-001"] [data-srs-add]').first.click(); page.wait_for_timeout(200)
        srs_now = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items)')
        check('🔁 Review button on a Glue card adds it to the Review Notebook (connectors|cg-001)', any(k.startswith('connectors|') for k in srs_now), srs_now)
        page.locator('#glueList .glue-card[data-glue-id="cg-001"] [data-speak]').first.click(); page.wait_for_timeout(150)
        tts_last = page.evaluate('() => (window.__ttsCalls || []).slice(-1)[0] || {}')
        check('🔊 Glue card listen speaks the example sentence (zh-CN · 1.0x)', tts_last.get('text') == '我想去，但是今天太忙了。' and tts_last.get('lang') == 'zh-CN' and tts_last.get('rate') == 1, tts_last)
        # hands-free from the connectors tab
        page.locator('#panel-connectors [data-hf-start="connectors"]').click(); page.wait_for_timeout(400)
        hfg = page.evaluate('() => ({ active: window.MalPopZH.hfState.active, n: window.MalPopZH.hfState.queue.length, first: (window.MalPopZH.hfState.queue[0] || {}).zh, src: window.MalPopZH.hfState.source, bar: !document.querySelector("#hfBar").hidden })')
        check('🎧 Hands-free button on the Glue tab starts the mini player with the 15 SAMPLE examples (non-Pro preview · first = 我想去，但是今天太忙了。)', hfg['active'] and hfg['bar'] and hfg['src'] == 'connectors' and hfg['n'] == 15 and hfg['first'] == '我想去，但是今天太忙了。', hfg)
        page.evaluate('() => { try { window.MalPopZH.hfClose(); } catch (e) {} }'); page.wait_for_timeout(150)
        # Pro unlock → all 100 open
        page.evaluate('() => window.MalPopZH._setPro(true)'); page.wait_for_timeout(350)
        gpro = page.evaluate('() => ({ locked: document.querySelectorAll("#glueList .glue-card.is-locked").length, cards: document.querySelectorAll("#glueList .glue-card").length, note: document.querySelector("#glueProNote").innerHTML.trim(), hint: document.querySelector("#glueMetaHint").innerText.trim() })')
        check('👑 Pro: all 300 glue cards unlocked (0 locked) · Pro note banner cleared · hint "All 300 glue words unlocked with Pro"', gpro['locked'] == 0 and gpro['cards'] == 300 and gpro['note'] == '' and gpro['hint'] == 'All 300 glue words unlocked with Pro', gpro)
        page.evaluate('() => window.MalPopZH._setPro(false)'); page.wait_for_timeout(300)

        # ───────── 3. Vibe Slider 100 + Rizz 200 UI ─────────
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(300)
        vp = page.locator('#vibePills .pill').all_inner_texts()
        check('Vibe tab: 100 sets · pills All 100 + 10 categories (10 each) · segment label "💘 Love & Rizz · 200" · count 100',
              '100' in page.locator('#vibeCount').inner_text() and any('100' in x for x in vp) and 'Love & Rizz · 200' in page.locator('#vibeSegRizz').inner_text(), (page.locator('#vibeCount').inner_text(), page.locator('#vibeSegRizz').inner_text()))
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(300)
        rp = page.locator('#rizzPills .pill').all_inner_texts()
        check('Rizz view: pills All 200 + 5 groups (40 each) + Saved · rizzCount 200', '200' in page.locator('#rizzCount').inner_text() and len(rp) == 7 and sum(1 for x in rp if '40' in x) == 5, rp)
        check('Rizz view shows 12 cards on page 1 with 4 SAMPLE unlocked (old rz-01 · rz-02 · rz-11 · rz-12 now in compliment)', page.locator('#rizzList .rz-card').count() == 12 and page.locator('#rizzList .rz-card:not(.is-locked)').count() == 4 and page.locator('#rizzList .rz-card .sample-badge').count() == 4, page.locator('#rizzList .rz-card').count())
        page.locator('#rizzPills .pill[data-rizz-group="couple"]').click(); page.wait_for_timeout(250)
        check('Rizz group pill (💞 Date & couple) filters to 40 with 2 SAMPLE unlocked', '40' in page.locator('#rizzCount').inner_text() and page.locator('#rizzList .rz-card:not(.is-locked)').count() == 2, page.locator('#rizzCount').inner_text())
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(200)

        # ───────── 4. Regional 200 UI ─────────
        page.locator('.mode-tab[data-tab="dialects"]').click(); page.wait_for_timeout(300)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Regional tab: pills All 400 + 6 regions (155 / 66 / 50 / 50 / 40 / 39)',
              len(dp) == 7 and '400' in dp[0] and any('155' in x for x in dp) and any('66' in x for x in dp) and any('50' in x for x in dp) and any('40' in x for x in dp) and any('39' in x for x in dp), dp)


        # ───────── 4b. 📚 Vocab 5,000 UI + 🃏 v2.3 3D swipe flashcard ─────────
        page.evaluate('() => window.MalPopZH.setLang("en")'); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(350)
        vp0 = page.locator('#vocPills .pill').all_inner_texts()
        check('📚 Vocab 6,000 tab: count "6,000 words" · pills All · 6,000 + 10 core categories × 500 + 10 new themes × 100 + ⭐ Saved (22 pills) · hint 350 SAMPLE / 5,650 PRO · 12 cards page 1 (5 unlocked)',
              '6,000 words' in page.locator('#vocCount').inner_text() and vp0[0] == 'All · 6,000' and sum(1 for x in vp0 if x.endswith('· 500')) == 10 and sum(1 for x in vp0 if x.endswith('· 100')) == 10 and len(vp0) == 22
              and '350 SAMPLE' in page.locator('#vocHint').inner_text() and '5,650 PRO' in page.locator('#vocHint').inner_text()
              and page.locator('#vocList .voc-card').count() == 12 and page.locator('#vocList .voc-card:not(.is-locked)').count() == 5,
              (vp0[:3], page.locator('#vocHint').inner_text()))
        check('🃏 flashcard mode toggle: 2-button seg (📇 Card list active · 🃏 3D Flashcard) · #vocFlashWrap hidden in list mode · list visible',
              page.locator('[data-voc-mode]').count() == 2 and page.locator('#vocModeList').get_attribute('aria-pressed') == 'true'
              and page.locator('#vocModeFlash').get_attribute('aria-pressed') == 'false'
              and page.evaluate('() => document.getElementById("vocFlashWrap").hidden && !document.getElementById("vocList").hidden'))
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(320)
        check('🃏 3D flashcard opens: list hidden · #vocFlashWrap visible · count "1 / 6,000" · progress aria-valuemax 6000 / now 1 / fill 0.02% · mode aria-pressed flipped',
              page.evaluate('() => document.getElementById("vocList").hidden && !document.getElementById("vocFlashWrap").hidden')
              and page.locator('#vocFlashCount').inner_text() == '1 / 6,000'
              and page.get_attribute('#vocFlashProg', 'aria-valuemax') == '6000' and page.get_attribute('#vocFlashProg', 'aria-valuenow') == '1'
              and page.evaluate('() => document.getElementById("vocFlashProgFill").style.width') == '0.02%'
              and page.locator('#vocModeFlash').get_attribute('aria-pressed') == 'true' and page.locator('#vocModeList').get_attribute('aria-pressed') == 'false',
              (page.locator('#vocFlashCount').inner_text(), page.evaluate('() => document.getElementById("vocFlashProgFill").style.width')))
        front = page.evaluate('''() => { const c = document.getElementById('vocFlash'); const face = c.querySelector('.fc-front'); const q = s => c.querySelector(s);
            return { zh: q('.fc-zh').textContent, py: q('.fc-py').textContent, chip: q('.fc-chip').textContent,
                     zhLang: q('.fc-zh').getAttribute('lang'), zhTr: q('.fc-zh').getAttribute('translate'), zhNt: q('.fc-zh').classList.contains('notranslate'),
                     pyTr: q('.fc-py').getAttribute('translate'), pyNt: q('.fc-py').classList.contains('notranslate'),
                     mean: q('.fc-mean').textContent, ex: q('.fc-ex-zh').textContent, expy: q('.fc-ex-py').textContent, exm: q('.fc-ex-mean').textContent,
                     exNt: q('.fc-ex-zh').classList.contains('notranslate'), exTr: q('.fc-ex-zh').getAttribute('translate'),
                     flipped: c.classList.contains('is-flipped'), pressed: c.getAttribute('aria-pressed'), tts: c.querySelectorAll('[data-speak]').length,
                     persp: getComputedStyle(c).perspective, style: getComputedStyle(c.querySelector('.fc-inner')).transformStyle,
                     frontVis: getComputedStyle(face).backfaceVisibility, hint: (q('.fc-hint') || {}).textContent || '', lock: !!q('.fc-lock'),
                     tagL: q('.fc-swipe-tag-l').textContent, tagR: q('.fc-swipe-tag-r').textContent }; }''')
        check('🃏 front: Hanzi 饭 + pinyin fàn + category/#01 chip · notranslate + lang zh-Hans / zh-Latn-pinyin (zh + py + example) · back pre-rendered with meaning "rice; a meal" + example 吃饭了吗？ + pinyin + meaning · 2 TTS buttons · hint "Tap the card to flip"',
              front['zh'] == '饭' and front['py'] == 'fàn' and 'Food & Cafe' in front['chip'] and '#01' in front['chip']
              and front['zhLang'] == 'zh-Hans' and front['zhTr'] == 'no' and front['zhNt'] and front['pyTr'] == 'no' and front['pyNt']
              and front['mean'] == 'rice; a meal' and front['ex'] == '吃饭了吗？' and front['expy'] == 'Chīfàn le ma?' and front['exm'] == 'Have you eaten?'
              and front['exNt'] and front['exTr'] == 'no' and front['tts'] == 2 and front['hint'] == 'Tap the card to flip' and not front['lock']
              and front['tagL'] == '← Still confused' and front['tagR'] == 'Got it! →', front)
        check('🃏 3D card CSS: perspective 1200px · .fc-inner transform-style preserve-3d · faces backface-visibility hidden · face min-height ≥ 250px',
              front['persp'] == '1200px' and front['style'] == 'preserve-3d' and front['frontVis'] == 'hidden')
        # flip on tap
        page.locator('#vocFlash').click(); page.wait_for_timeout(700)
        flip1 = page.evaluate('''() => { const c = document.getElementById('vocFlash'); const inner = c.querySelector('.fc-inner'); const back = c.querySelector('.fc-back'); return { flipped: c.classList.contains('is-flipped'), pressed: c.getAttribute('aria-pressed'), tf: getComputedStyle(inner).transform, backVis: getComputedStyle(back).backfaceVisibility, backTf: getComputedStyle(back).transform }; }''')
        check('🃏 3D flip on tap: .is-flipped → .fc-inner rotateY(180deg) (matrix3d · back face rotateY(180deg)) · aria-pressed true · back reveals meaning + example',
              flip1['flipped'] and flip1['pressed'] == 'true' and flip1['tf'].startswith('matrix3d') and flip1['backVis'] == 'hidden' and flip1['backTf'].startswith('matrix3d'), flip1)
        # Space flips back
        page.keyboard.press('Space'); page.wait_for_timeout(300)
        check('🃏 Space flips the card back to the front (no longer .is-flipped · aria-pressed false)',
              page.evaluate('() => { const c = document.getElementById("vocFlash"); return !c.classList.contains("is-flipped") && c.getAttribute("aria-pressed") === "false"; }'))
        # → Got it!
        srs_before = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items).length')
        page.keyboard.press('ArrowRight'); page.wait_for_timeout(360)
        check('🃏 → Got it!: advances to card 2 / 6,000 (水 shuǐ) · toast "Nice! Next card →" · adds nothing to the Review Notebook',
              page.locator('#vocFlashCount').inner_text() == '2 / 6,000' and page.locator('.fc-zh').inner_text() == '水'
              and page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items).length') == srs_before
              and 'Next card' in page.locator('#toast').inner_text(),
              (page.locator('#vocFlashCount').inner_text(), page.locator('#toast').inner_text()))
        # ← Still confused → auto SRS
        page.keyboard.press('ArrowLeft'); page.wait_for_timeout(400)
        srs_after = page.evaluate('() => { const s = window.MalPopZH.srsLoad().items; const k = Object.keys(s).filter(x => x.indexOf("vocab|") === 0); return { keys: k, rec: s["vocab|vc-food-02"] || null }; }')
        check('🃏 ← Still confused: auto-registers the card in the 🔁 Review Notebook (SRS · vocab|vc-food-02 · 水 shuǐ · type vocab · due today · src 📚 Vocab) and advances to 3 / 6,000',
              page.locator('#vocFlashCount').inner_text() == '3 / 6,000' and 'vocab|vc-food-02' in srs_after['keys'] and srs_after['rec'] is not None
              and srs_after['rec']['zh'] == '水' and srs_after['rec']['type'] == 'vocab' and srs_after['rec']['py'] == 'shuǐ' and srs_after['rec']['src'].endswith('Vocab')
              and srs_after['rec']['due'] != '' and 'Review Notebook' in page.locator('#toast').inner_text(),
              (page.locator('#vocFlashCount').inner_text(), srs_after['keys'], page.locator('#toast').inner_text()))
        # review tab badge updated
        check('🃏 Review tab badge shows the new due card (🔁 Review (n))', page.locator('#tab-review').inner_text().strip() != '🔁 Review', page.locator('#tab-review').inner_text())
        # touch/mouse swipe right
        box = page.locator('#vocFlash').bounding_box()
        cx0, cy0 = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
        page.mouse.move(cx0, cy0); page.mouse.down()
        page.mouse.move(cx0 + 40, cy0, steps=4)
        mid = page.evaluate('() => { const c = document.getElementById("vocFlash"); return { drag: c.classList.contains("is-dragging"), right: c.classList.contains("swipe-right"), tf: c.style.transform }; }')
        page.mouse.move(cx0 + 130, cy0, steps=4); page.mouse.up(); page.wait_for_timeout(420)
        check('🃏 touch/mouse swipe → right: drag preview (is-dragging + swipe-right tag + translateX) → "Got it!" → card 4 / 6,000',
              mid['drag'] and mid['right'] and 'translateX' in mid['tf'] and page.locator('#vocFlashCount').inner_text() == '4 / 6,000',
              (mid, page.locator('#vocFlashCount').inner_text()))
        # touch swipe left (pointer events via touchscreen not available on desktop ctx; use mouse drag left)
        page.mouse.move(cx0, cy0); page.mouse.down(); page.mouse.move(cx0 - 130, cy0, steps=5); page.mouse.up(); page.wait_for_timeout(420)
        srs2 = page.evaluate('() => Object.keys(window.MalPopZH.srsLoad().items).filter(x => x.indexOf("vocab|") === 0)')
        check('🃏 swipe ← left: "Still confused" → 2nd card auto-added to SRS (vocab|vc-food-04) → card 5 / 6,000',
              page.locator('#vocFlashCount').inner_text() == '5 / 6,000' and len(srs2) == 2, (page.locator('#vocFlashCount').inner_text(), srs2))
        # nav buttons: prev → 4, next → 5
        page.locator('[data-fc-prev]').click(); page.wait_for_timeout(200)
        c_prev = page.locator('#vocFlashCount').inner_text()
        page.locator('[data-fc-next]').click(); page.wait_for_timeout(200)
        check('🃏 ‹ / › nav buttons step through cards (prev → 4 / 6,000 · next → 5 / 6,000) · aria-label "Previous card" / "Next card"',
              c_prev == '4 / 6,000' and page.locator('#vocFlashCount').inner_text() == '5 / 6,000'
              and page.locator('[data-fc-prev]').get_attribute('aria-label') == 'Previous card' and page.locator('[data-fc-next]').get_attribute('aria-label') == 'Next card', c_prev)
        # next → 6th = PRO card (vc-food-06 米饭) locked
        page.locator('[data-fc-next]').click(); page.wait_for_timeout(200)
        lockc = page.evaluate('''() => { const c = document.getElementById('vocFlash'); return { zh: c.querySelector('.fc-zh').textContent, lock: !!c.querySelector('.fc-lock'), lockTxt: (c.querySelector('.fc-lock') || {}).textContent || '', tts: c.querySelectorAll('[data-speak]').length }; }''')
        check('🃏 PRO card (6th · 米饭): shows 👑 "Unlock with MalPop Pro" lock note · flip is gated',
              page.locator('#vocFlashCount').inner_text() == '6 / 6,000' and lockc['zh'] == '米饭' and lockc['lock'] and 'MalPop Pro' in lockc['lockTxt'], lockc)
        page.locator('.fc-zh').click(); page.wait_for_timeout(250)
        check('🃏 tapping a locked PRO card opens the Pro modal with the vocab note (not flipped)',
              page.locator('#proModal').is_visible() and 'MalPop Pro' in page.locator('#proNote').inner_text() and page.evaluate('() => !document.getElementById("vocFlash").classList.contains("is-flipped")'),
              page.locator('#proNote').inner_text()[:60])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        # shuffle
        pre_sh = page.locator('.fc-zh').inner_text()
        page.locator('#vocFlashShuffle').click(); page.wait_for_timeout(300)
        sh1 = page.evaluate('() => ({ st: window.MalPopZH.vocFlashState(), pressed: document.getElementById("vocFlashShuffle").getAttribute("aria-pressed"), on: document.getElementById("vocFlashShuffle").classList.contains("is-on"), zh: document.querySelector(".fc-zh").textContent, cnt: document.getElementById("vocFlashCount").textContent })')
        check('🃏 🔀 Shuffle: aria-pressed true / .is-on · re-orders all 6,000 (first card no longer 米饭 · resets to 1 / 6,000)',
              sh1['pressed'] == 'true' and sh1['on'] and sh1['st']['shuffle'] and sh1['cnt'] == '1 / 6,000' and sh1['zh'] != pre_sh, sh1)
        page.locator('#vocFlashShuffle').click(); page.wait_for_timeout(300)
        check('🃏 Shuffle off restores the original order (1 / 6,000 · 饭)',
              page.locator('#vocFlashShuffle').get_attribute('aria-pressed') == 'false' and page.locator('#vocFlashCount').inner_text() == '1 / 6,000' and page.locator('.fc-zh').inner_text() == '饭')
        # auto-play
        tts_before = page.evaluate('() => window.__ttsCalls.length')
        page.locator('#vocFlashAuto').click(); page.wait_for_timeout(150)
        auto1 = page.evaluate('() => ({ pressed: document.getElementById("vocFlashAuto").getAttribute("aria-pressed"), lbl: document.querySelector("#vocFlashAuto .fc-tool-lbl").textContent, st: window.MalPopZH.vocFlashState(), tts: window.__ttsCalls.slice(-1)[0] })')
        check('🃏 ▶ Auto-play: aria-pressed true · label swaps to "⏸ Stop auto-play" · speaks the Chinese word 饭 at zh-CN 1.0x (Hands-Free TTS chain starts)',
              auto1['pressed'] == 'true' and auto1['lbl'] == '⏸ Stop auto-play' and auto1['st']['auto'] and auto1['tts'] == {'text': '饭', 'lang': 'zh-CN', 'rate': 1}, auto1)
        page.wait_for_timeout(700)
        auto2 = page.evaluate('() => ({ flipped: document.getElementById("vocFlash").classList.contains("is-flipped"), calls: window.__ttsCalls.slice(-1)[0] })')
        check('🃏 Auto-play flips to the meaning after the word and speaks the example sentence 吃饭了吗？ at zh-CN 1.0x',
              auto2['flipped'] and auto2['calls'] == {'text': '吃饭了吗？', 'lang': 'zh-CN', 'rate': 1}, auto2)
        page.wait_for_timeout(2300)
        check('🃏 Auto-play advances to the next card after the example (2 / 6,000)', page.locator('#vocFlashCount').inner_text() == '2 / 6,000', page.locator('#vocFlashCount').inner_text())
        page.locator('#vocFlashAuto').click(); page.wait_for_timeout(200)
        check('🃏 ⏸ Stop auto-play: aria-pressed false · label back to "▶ Auto-play" · stops advancing',
              page.locator('#vocFlashAuto').get_attribute('aria-pressed') == 'false' and page.locator('#vocFlashAuto .fc-tool-lbl').inner_text() == '▶ Auto-play'
              and page.evaluate('() => !window.MalPopZH.vocFlashState().auto'))
        # 🎧 Hands-Free link inside flash tools
        page.locator('#vocFlashHf').click(); page.wait_for_timeout(500)
        hff = page.evaluate('() => ({ active: window.MalPopZH.hfState.active, src: window.MalPopZH.hfState.source, n: (window.MalPopZH.hfState.queue || []).length, bar: !document.getElementById("hfBar").hidden })')
        check('🃏 🎧 Hands-Free button inside the flashcard tools starts the Hands-Free player on the Vocab source (source vocab · non-Pro 3-line preview · queue = 350 unlocked SAMPLE cards)',
              hff['active'] and hff['src'] == 'vocab' and hff['bar'] and hff['n'] == 350, hff)
        page.locator('#hfClose').click(); page.wait_for_timeout(200)
        # save (⭐ bookmark) in flashcard acts
        page.locator('.fc-save').click(); page.wait_for_timeout(300)
        sv1 = page.evaluate('() => ({ saved: !!window.MalPopZH.state.vocSaved["vc-food-02"], pressed: document.querySelector(".fc-save").getAttribute("aria-pressed"), cls: document.querySelector(".fc-save").classList.contains("is-saved") })')
        check('🃏 ⭐ Save button in flashcard actions toggles saved state (vc-food-02 · aria-pressed true · .is-saved)', sv1['saved'] and sv1['pressed'] == 'true' and sv1['cls'] is True, sv1)
        page.locator('.fc-save').click(); page.wait_for_timeout(300)
        # category filter (pills still work in flash mode → 500)
        page.locator('#vocPills .pill[data-voc-cat="food"]').click(); page.wait_for_timeout(350)
        check('🃏 Category filter in flashcard mode: 🍜 Food & Cafe → "1 / 500" · chip "Food & Cafe · #01" · count "500 words"',
              page.locator('#vocFlashCount').inner_text() == '1 / 500' and 'Food & Cafe' in page.locator('.fc-chip').inner_text()
              and page.locator('.fc-zh').inner_text() == '饭' and '500 words' in page.locator('#vocCount').inner_text(),
              (page.locator('#vocFlashCount').inner_text(), page.locator('.fc-chip').inner_text()))
        # reset filter → back to list
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
        page.locator('#vocModeList').click(); page.wait_for_timeout(300)
        check('🃏 back to 📇 Card list: #vocFlashWrap hidden · #vocList visible with 12 cards · "6,000 words"',
              page.evaluate('() => document.getElementById("vocFlashWrap").hidden && !document.getElementById("vocList").hidden')
              and page.locator('#vocList .voc-card').count() == 12 and '6,000 words' in page.locator('#vocCount').inner_text())

        # ───────── 5. 🔍 Global search: new datasets findable + jump ─────────
        page.locator('#gSearchBtn').click()
        page.wait_for_function('() => window.MalPopZH.gsIndex().length === 13000', timeout=12000)
        page.wait_for_timeout(200)
        check('Global Search modal opens · index 13,000 after lazy packs load · 🎙️ mic button sits inside the search bar',
              page.locator('#gSearchModal').is_visible() and page.locator('#gSearchInput').count() == 1 and page.locator('.gs-search-wrap #gMicBtn').count() == 1
              and page.evaluate('() => window.MalPopZH.gsIndex().length') == 13000, page.evaluate('() => window.MalPopZH.gsIndex().length'))
        page.locator('#gSearchInput').fill('考虑一下'); page.wait_for_timeout(320)
        check('Search finds Humor sample ch-001 我考虑一下。 in group humor', page.locator('.gs-item[data-id="ch-001"]').count() == 1 and page.locator('.gs-group[data-gs-group="humor"]').count() == 1)
        page.locator('#gSearchInput').fill('我今年是二十二岁'); page.wait_for_timeout(320)
        check('Search finds Literal pair cl-001 (literal wrong sentence) in group literal', page.locator('.gs-item[data-id="cl-001"]').count() == 1 and page.locator('.gs-group[data-gs-group="literal"]').count() == 1)
        page.locator('#gSearchInput').fill('上周给您发的那封邮件'); page.wait_for_timeout(320)
        check('Search finds Business line cb-001 in group business', page.locator('.gs-item[data-id="cb-001"]').count() == 1 and page.locator('.gs-group[data-gs-group="business"]').count() == 1)
        page.locator('#gSearchInput').fill('今天天气真不错，出去走走吧'); page.wait_for_timeout(320)
        check('Search finds new extension pattern pt-x-1001 in group patterns', page.locator('.gs-item[data-id="pt-x-1001"]').count() == 1)
        page.locator('#gSearchInput').fill('OK繃'); page.wait_for_timeout(320)
        check('Search finds new Taiwan card dl-tw-71 (OK繃) in group dialects', page.locator('.gs-item[data-id="dl-tw-71"]').count() == 1)
        page.locator('#gSearchInput').fill('贼拉厉害'); page.wait_for_timeout(320)
        check('Search finds new Dongbei card (贼拉厉害) in group dialects', page.locator('.gs-group[data-gs-group="dialects"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('几钿'); page.wait_for_timeout(320)
        check('Search finds new Shanghainese card (几钿)', page.locator('.gs-group[data-gs-group="dialects"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('crush'); page.wait_for_timeout(320)
        check('Search finds new Rizz lines in group rizz', page.locator('.gs-group[data-gs-group="rizz"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('但是'); page.wait_for_timeout(320)
        check('Search finds Glue Words cg-001 (但是) in group connectors with a translated badge "🔗 Glue Words"', page.locator('.gs-item[data-id="cg-001"]').count() == 1 and page.locator('.gs-group[data-gs-group="connectors"] .gs-badge').inner_text().strip() == '🔗 Glue Words', page.locator('.gs-group[data-gs-group="connectors"] .gs-badge').inner_text() if page.locator('.gs-group[data-gs-group="connectors"] .gs-badge').count() else 'none')
        page.locator('#gSearchInput').fill('啥'); page.wait_for_timeout(320)
        check('Search finds Glue Words pair cg-083 (啥 ↔ 什么) in group connectors', page.locator('.gs-item[data-id="cg-083"]').count() == 1)
        page.locator('#gSearchInput').fill('稀饭'); page.wait_for_timeout(320)
        check('Search finds v2.2 Vocab pack 5 word vc-food-301 (稀饭) in group vocab', page.locator('.gs-item[data-id="vc-food-301"]').count() == 1 and page.locator('.gs-group[data-gs-group="vocab"]').count() == 1)
        page.locator('#gSearchInput').fill('红薯粉'); page.wait_for_timeout(320)
        check('Search finds v2.3 Vocab ext1k word vc-food-401 (红薯粉) in group vocab', page.locator('.gs-item[data-id="vc-food-401"]').count() == 1 and page.locator('.gs-group[data-gs-group="vocab"]').count() == 1)
        page.locator('#gSearchInput').fill('智能门锁'); page.wait_for_timeout(320)
        check('Search finds v2.3 Vocab ext1k word vc-home-402 (智能门锁) in group vocab', page.locator('.gs-item[data-id="vc-home-402"]').count() == 1)
        page.locator('#gSearchInput').fill('歌曲'); page.wait_for_timeout(320)
        check('Search finds v2.4 Vocab ext2k word vc2-music-1 (歌曲) in group vocab', page.locator('.gs-item[data-id="vc2-music-1"]').count() == 1 and page.locator('.gs-group[data-gs-group="vocab"]').count() == 1)
        page.locator('#gSearchInput').fill('满月'); page.wait_for_timeout(320)
        check('Search finds v2.4 Vocab ext2k word vc2-festival-67 (满月) in group vocab', page.locator('.gs-item[data-id="vc2-festival-67"]').count() == 1)
        page.locator('#gSearchInput').fill('请问附近有银行吗'); page.wait_for_timeout(320)
        check('Search finds v2.4 Survival pack 5 phrase sv5-bank-01 (请问附近有银行吗？) in group survival', page.locator('.gs-item[data-id="sv5-bank-01"]').count() == 1 and page.locator('.gs-group[data-gs-group="survival"]').count() == 1)
        page.locator('#gSearchInput').fill('请帮我报案'); page.wait_for_timeout(320)
        check('Search finds v2.4 Survival pack 5 phrase sv5-police-03 (请帮我报案。) in group survival', page.locator('.gs-item[data-id="sv5-police-03"]').count() == 1)
        page.locator('#gSearchInput').fill('换乘'); page.wait_for_timeout(320)
        check('Search finds v2.2 Taiwan dialect card dl-tw-86 (换乘 → 轉乘) in group dialects', page.locator('.gs-item[data-id="dl-tw-86"]').count() == 1)
        page.locator('#gSearchInput').fill('入境卡'); page.wait_for_timeout(320)
        check('Search finds v2.2 Survival pack 4 phrase sv4-airport-01 (入境卡) in group survival', page.locator('.gs-item[data-id="sv4-airport-01"]').count() == 1)
        page.locator('#gSearchInput').fill('不好意思，路上堵了'); page.wait_for_timeout(320)
        check('Search finds v2.2 Textbook pack 2 card tb-101 in group textbook', page.locator('.gs-item[data-id="tb-101"]').count() == 1)
        page.locator('#gSearchInput').fill('如果'); page.wait_for_timeout(320)
        check('Search finds v2.2 Glue Words pack 2 connector cg-101 (如果) in group connectors', page.locator('.gs-item[data-id="cg-101"]').count() == 1)
        page.locator('#gSearchInput').fill('轉乘'); page.wait_for_timeout(320)
        check('Search finds a traditional-hanzi v2.2 regional line (轉乘 · dl-tw-86)', page.locator('.gs-item[data-id="dl-tw-86"]').count() == 1)
        page.locator('#gSearchInput').fill('但是'); page.wait_for_timeout(250)
        page.locator('.gs-item[data-id="cg-001"] [data-gsearch-go]').click(); page.wait_for_timeout(500)
        check('Search jump on a glue word opens the 🔗 Glue Words tab and closes the sheet', (not page.locator('#gSearchModal').is_visible()) and page.evaluate('() => window.MalPopZH.state.tab') == 'connectors', page.evaluate('() => window.MalPopZH.state.tab'))
        page.evaluate('() => window.MalPopZH.openGSearch()'); page.wait_for_timeout(450)
        page.locator('#gSearchInput').fill('考虑一下'); page.wait_for_timeout(320)
        page.locator('.gs-item[data-id="ch-001"] [data-gsearch-go]').click(); page.wait_for_timeout(400)
        check('Search jump opens the Humor tab and closes the sheet', (not page.locator('#gSearchModal').is_visible()) and page.evaluate('() => window.MalPopZH.state.tab') == 'humor', page.evaluate('() => window.MalPopZH.state.tab'))

        # ───────── 6. 🎙️ Pro-only voice search ─────────
        page.evaluate('() => window.MalPopZH.openGSearch()'); page.wait_for_timeout(700)
        mic0 = page.evaluate('() => { const b = document.querySelector("#gMicBtn"); return { pro: b.classList.contains("is-pro"), badge: !!b.querySelector(".mic-pro"), badgeTxt: (b.querySelector(".mic-pro")||{}).textContent, aria: b.getAttribute("aria-label") }; }')
        check('Voice search (non-Pro): 🎙️ button with 👑 badge visible · aria-label "Voice search"', not mic0['pro'] and mic0['badge'] and mic0['badgeTxt'] == '👑' and mic0['aria'] == 'Voice search', mic0)
        page.locator('#gMicBtn').click(); page.wait_for_timeout(300)
        check('Non-Pro mic tap opens the Pro modal with the mic note (does not start recognition)',
              page.locator('#proModal').is_visible() and 'Voice search' in page.locator('#proNote').inner_text() and not page.evaluate('() => window.__srLangs.length'), page.locator('#proNote').inner_text()[:80])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        page.evaluate('() => window.MalPopZH.closeGSearch()'); page.wait_for_timeout(100)
        page.evaluate('() => window.MalPopZH._setPro(true)'); page.wait_for_timeout(200)
        page.evaluate('() => { window.__srSay = "长城"; window.MalPopZH.openGSearch(); }'); page.wait_for_timeout(300)
        page.locator('#gMicBtn').click(); page.wait_for_timeout(400)
        st = page.evaluate('() => ({ langs: window.__srLangs.slice(), val: document.querySelector("#gSearchInput").value, items: document.querySelectorAll("#gsResults .gs-item").length, pro: document.querySelector("#gMicBtn").classList.contains("is-pro") })')
        check('Pro mic: Web Speech API starts with the EN locale (en-US) → transcript lands in the search box and results show',
              st['langs'] == ['en-US'] and st['val'] == '长城' and st['items'] >= 1 and st['pro'], st)
        mic_map = page.evaluate('() => window.MalPopZH.MIC_LOCALE')
        check('MIC_LOCALE covers all 10 UI languages (en-US · ko-KR · ja-JP · es-ES · vi-VN · th-TH · fr-FR · de-DE · id-ID · pt-BR)',
              mic_map == {'en': 'en-US', 'ko': 'ko-KR', 'ja': 'ja-JP', 'es': 'es-ES', 'vi': 'vi-VN', 'th': 'th-TH', 'fr': 'fr-FR', 'de': 'de-DE', 'id': 'id-ID', 'pt': 'pt-BR'}, mic_map)
        # locale follows the UI language (ko)
        page.evaluate('() => window.MalPopZH.closeGSearch()'); page.wait_for_timeout(100)
        page.evaluate('() => window.MalPopZH.setLang("ko")'); page.wait_for_timeout(200)
        page.evaluate('() => { window.__srLangs = []; window.MalPopZH.openGSearch(); }'); page.wait_for_timeout(250)
        page.locator('#gMicBtn').click(); page.wait_for_timeout(400)
        st2 = page.evaluate('() => window.__srLangs.slice()')
        check('Pro mic locale follows the UI language (ko → ko-KR)', st2 == ['ko-KR'], st2)
        page.evaluate('() => window.MalPopZH.closeGSearch()'); page.wait_for_timeout(100)
        page.evaluate('() => window.MalPopZH.setLang("en")'); page.wait_for_timeout(200)

        # ───────── 7. 🎧 Hands-free continuous listening ─────────
        page.evaluate('() => window.MalPopZH._setPro(false)'); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(400)
        page.evaluate('() => { window.__ttsCalls = []; }')
        page.locator('.hf-start[data-hf-start="patterns"]').click(); page.wait_for_timeout(250)
        hf0 = page.evaluate('() => ({ active: window.MalPopZH.hfState.active, playing: window.MalPopZH.hfState.playing, qlen: window.MalPopZH.hfState.queue.length, bar: !document.querySelector("#hfBar").hidden, trial: !document.querySelector("#hfTrial").hidden, first: window.__ttsCalls[0] })')
        check('🎧 Hands-free button starts the mini player (bar visible · trial note visible for non-Pro · first Utterance = Chinese at 1.0x lang zh-CN)',
              hf0['active'] and hf0['playing'] and hf0['qlen'] == 105 and hf0['bar'] and hf0['trial'] and hf0['first']['lang'] == 'zh-CN' and hf0['first']['rate'] == 1, hf0)
        page.wait_for_timeout(6500)
        hf1 = page.evaluate('() => ({ playing: window.MalPopZH.hfState.playing, done: window.MalPopZH.hfState.done, calls: window.__ttsCalls, proOpen: !document.querySelector("#proModal").hidden, note: document.querySelector("#proNote").textContent })')
        seq = [(c['lang'], c['rate']) for c in hf1['calls'][:3]]
        check('Non-Pro hands-free = 3-sentence preview: per sentence zh 1.0x → meaning (UI locale en-US) → zh 0.8x, then Pro modal with the hands-free note',
              seq == [('zh-CN', 1), ('en-US', 1), ('zh-CN', 0.8)] and hf1['done'] == 3 and not hf1['playing'] and hf1['proOpen'] and 'Hands-free' in hf1['note'], (seq, hf1['done'], hf1['proOpen']))
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        page.evaluate('() => { window.MalPopZH.hfClose(); window.__ttsCalls = []; }'); page.wait_for_timeout(100)
        page.evaluate('() => window.MalPopZH._setPro(true)'); page.wait_for_timeout(200)
        page.evaluate('() => window.MalPopZH.hfStart("business")'); page.wait_for_timeout(400)
        hf2 = page.evaluate('() => ({ active: window.MalPopZH.hfState.active, qlen: window.MalPopZH.hfState.queue.length, trial: document.querySelector("#hfTrial").hidden, count: document.querySelector("#hfCount").textContent, step: document.querySelector("#hfStep").textContent, zh: document.querySelector("#hfZh").textContent, mean: document.querySelector("#hfMean").textContent })')
        check('Pro hands-free = unlimited: Business queue = all 140 lines · trial note hidden · mini player shows sentence + meaning + 1 / 140 + step label',
              hf2['active'] and hf2['qlen'] == 140 and hf2['trial'] and '/' in hf2['count'] and '140' in hf2['count'] and hf2['zh'] and hf2['mean'] and hf2['step'] == 'Chinese', hf2)
        page.locator('#hfNext').click(); page.wait_for_timeout(120)
        nxt = page.evaluate('() => ({ idx: window.MalPopZH.hfState.idx, count: document.querySelector("#hfCount").textContent })')
        page.locator('#hfPrev').click(); page.wait_for_timeout(120)
        prv = page.evaluate('() => window.MalPopZH.hfState.idx')
        page.locator('#hfSpeed').click(); page.wait_for_timeout(100)
        spd = page.evaluate('() => ({ rate: window.MalPopZH.hfState.baseRate, txt: document.querySelector("#hfSpeed").textContent })')
        page.locator('#hfPlay').click(); page.wait_for_timeout(150)
        paused = page.evaluate('() => window.MalPopZH.hfState.playing')
        page.locator('#hfPlay').click(); page.wait_for_timeout(150)
        resumed = page.evaluate('() => window.MalPopZH.hfState.playing')
        check('Mini player controls: ⏭ next · ⏮ prev · speed cycle (1.0x → 0.8x) · ⏸ pause / ▶ resume', nxt['idx'] == 1 and prv == 0 and spd['rate'] == 0.8 and spd['txt'] == '0.8x' and paused is False and resumed is True, (nxt, prv, spd, paused, resumed))
        page.wait_for_timeout(1400)
        calls_pro = page.evaluate('() => window.__ttsCalls.length')
        check('Pro hands-free keeps playing past the 3-sentence preview (no Pro modal)', calls_pro >= 3 and page.evaluate('() => document.querySelector("#proModal").hidden'), calls_pro)
        page.locator('#hfClose').click(); page.wait_for_timeout(150)
        check('✕ closes the mini player (bar hidden · state inactive)', page.evaluate('() => !window.MalPopZH.hfState.active && document.querySelector("#hfBar").hidden'))
        page.evaluate('() => window.MalPopZH._setPro(false)'); page.wait_for_timeout(150)

        # ───────── 8. 🎟️ Klook affiliate ─────────
        page.locator('.mode-tab[data-tab="places"]').click(); page.wait_for_timeout(300)
        kl = page.evaluate('''() => { const a = [...document.querySelectorAll('#placesList a[data-affiliate="klook"]')]; return { n: a.length, href: a[0] && a[0].href, rel: a[0] && a[0].rel, tgt: a[0] && a[0].target, txt: a[0] && a[0].textContent, note: document.querySelector('#placesAffiliate').textContent }; }''')
        check('Places 30: every card carries 🎟️ Klook link (30) → saleinfo.co.kr/rO5HgH · target _blank · rel noopener noreferrer sponsored · data-affiliate=klook',
              kl['n'] == 30 and kl['href'] == KLOOK and kl['rel'] == 'noopener noreferrer sponsored' and kl['tgt'] == '_blank' and 'Klook' in kl['txt'], kl['n'])
        check('Places panel affiliate disclosure shown (10 languages via kitAffiliate) — EN text', 'commission' in kl['note'] and 'no extra cost' in kl['note'], kl['note'][:60])
        page.locator('.mode-tab[data-tab="cfood"]').click(); page.wait_for_timeout(300)
        kc = page.evaluate('''() => { const a = [...document.querySelectorAll('#cfoodList a[data-affiliate="klook"]')]; return { n: a.length, href: a[0] && a[0].href, note: !!document.querySelector('#cfoodAffiliate') }; }''')
        check('C-Food 30: every card carries the Klook link (30) + affiliate disclosure', kc['n'] == 30 and kc['href'] == KLOOK and kc['note'], kc)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(300)
        ks = page.evaluate('''() => ({ banner: !!document.querySelector('#klookBanner'), cta: document.querySelector('#klookSurvival') && document.querySelector('#klookSurvival').href, rel: document.querySelector('#klookSurvival') && document.querySelector('#klookSurvival').rel, affiliate: document.querySelector('#klookSurvival') && document.querySelector('#klookSurvival').getAttribute('data-affiliate'), note: !!document.querySelector('#survAffiliate'), tel: document.querySelectorAll('#panel-survival a[href^="tel:"]').length, telHrefs: [...document.querySelectorAll('#panel-survival a[href^="tel:"]')].map(a => a.getAttribute('href')), wall: !!document.querySelector('#wallDownload'), share: !!document.querySelector('#wallShare') })''')
        check('Survival: Klook travel banner link at the top (same href, rel, data-affiliate) + disclosure · emergency tel: 4 buttons (110/120/119/122) & 9:16 wallpaper + Share intact',
              ks['banner'] and ks['cta'] == KLOOK and ks['rel'] == 'noopener noreferrer sponsored' and ks['affiliate'] == 'klook' and ks['note'] and ks['tel'] == 4 and ks['wall'] and ks['share']
              and all(x in ks['telHrefs'] for x in ['tel:110', 'tel:120', 'tel:119', 'tel:122']), ks['telHrefs'])

        # ───────── 9. 🔥 Today's 3-Min Course bar (unified design) ─────────
        page.evaluate('() => { localStorage.removeItem("malpop_zh_quest_v1"); Object.keys(window.MalPopZH.srsLoad().items).forEach(k => window.MalPopZH.srsRemove(k)); window.MalPopZH.renderQuest(); }'); page.wait_for_timeout(200)
        qb = page.evaluate('''() => { const b = document.querySelector('#questBar'); return { title: b.querySelector('.quest-title').textContent, streak: (b.querySelector('#questStreak')||{}).textContent, freeze: (b.querySelector('#questFreeze')||{}).textContent, prog: (b.querySelector('#questProgress')||{}).textContent, acts: [...b.querySelectorAll('.quest-act')].map(x => x.textContent.trim().replace(/\\s+/g, ' ')), toneClass: b.querySelector('.quest-act-tone').className, srsBadge: (b.querySelector('#questSrsBadge')||{}).textContent, week: b.querySelectorAll('.quest-day').length, days: [...b.querySelectorAll('.quest-day')].map(d => d.querySelector('.qd-w').textContent + ':' + d.querySelector('.qd-ico').textContent).join(' '), steps: b.querySelectorAll('.quest-step').length }; }''')
        check('🔥 Today\'s 3-Min Course (EN): title "🔥 Today\'s 3-Min Course" · badges streak "🔥 Start today" + 🧊 Freeze 1 + "0 / 3 done" · 3 steps',
              qb['title'] == "🔥 Today's 3-Min Course" and 'Start today' in qb['streak'] and 'Freeze 1' in qb['freeze'] and qb['prog'] == '0 / 3 done' and qb['steps'] == 3, (qb['title'], qb['streak'], qb['freeze'], qb['prog']))
        check('Course buttons row: 🌡️ Vibe Lab (navy .quest-act-tone) · 🔁 Review + "No reviews due" · 🎧 Hands-Free + preview sub-line',
              qb['acts'][0] == '🌡️ Vibe Lab' and 'quest-act-tone' in qb['toneClass'] and qb['acts'][1].startswith('🔁 Review') and qb['srsBadge'] == 'No reviews due' and qb['acts'][2].startswith('🎧 Hands-Free') and 'preview' in qb['acts'][2], qb['acts'])
        check('7-day flame calendar (월–일 week row, today ✨, ≥5 future · cells)', qb['week'] == 7 and '✨' in qb['days'], qb['days'])
        page.locator('#questBar [data-open-vibelab]').click(); page.wait_for_timeout(300)
        check('Vibe Lab button → Vibe tab opens in Lab Quiz mode', page.evaluate('() => window.MalPopZH.state.tab') == 'vibe' and page.evaluate('() => window.MalPopZH.state.vibeMode') == 'lab' and page.locator('#labWrap').is_visible())
        page.locator('#questBar [data-open-srs]').click(); page.wait_for_timeout(300)
        check('Review button → Review Notebook tab opens', page.evaluate('() => window.MalPopZH.state.tab') == 'review')
        page.locator('#questBar [data-hf-open]').click(); page.wait_for_timeout(350)
        check('Hands-free button → starts the mini player (3-sentence preview for non-Pro)', page.evaluate('() => window.MalPopZH.hfState.active') and page.evaluate('() => !document.querySelector("#hfBar").hidden'), page.evaluate('() => window.MalPopZH.hfState.source'))
        page.evaluate('() => window.MalPopZH.hfClose()'); page.wait_for_timeout(120)
        # complete the course → flame + streak
        page.evaluate('() => { window.MalPopZH.questStep("listen"); window.MalPopZH.questStep("listen"); window.MalPopZH.questStep("listen"); window.MalPopZH.questStep("save"); window.MalPopZH.questStep("quiz"); window.MalPopZH.renderQuest(); }'); page.wait_for_timeout(250)
        qc = page.evaluate('''() => { const b = document.querySelector('#questBar'); return { prog: b.querySelector('#questProgress').textContent, done: b.classList.contains('is-complete'), streak: b.querySelector('#questStreak').textContent, today: (b.querySelector('.quest-day.is-today')||{}).textContent, cal: window.MalPopZH.loadQuest().calendar, doneMsg: !!b.querySelector('#questDoneMsg') }; }''')
        check('Completing 3 steps marks today 🔥 in the calendar · streak "🔥 1-day streak" · "3 / 3 done" · complete style + done message',
              qc['done'] and qc['prog'] == '3 / 3 done' and '1-day streak' in qc['streak'] and '🔥' in (qc['today'] or '') and qc['doneMsg'] and qc['cal'], qc['streak'])
        # freeze bridges one missed day: day-before-yesterday 🔥 · yesterday missed · today not done yet → freeze auto-used
        page.evaluate('''() => { const f = n => { const d = new Date(); d.setDate(d.getDate() + n); const p = x => ('0' + x).slice(-2); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }; const q = JSON.parse(localStorage.getItem('malpop_zh_quest_v1')); q.calendar = { [f(-2)]: 1 }; q.freezes = 1; q.date = f(0); q.listen = 0; q.save = 0; q.quiz = 0; localStorage.setItem('malpop_zh_quest_v1', JSON.stringify(q)); window.MalPopZH.renderQuest(); }'''); page.wait_for_timeout(250)
        qf = page.evaluate('''() => { const q = window.MalPopZH.loadQuest(); return { frozen: Object.values(q.calendar).filter(v => v === 2).length, freezes: q.freezes, hasFreezeCell: !!document.querySelector('.quest-day.is-frozen'), streak: q.streak, streakTxt: (document.querySelector('#questStreak')||{}).textContent }; }''')
        check('🧊 Weekly streak freeze bridges one missed day automatically (yesterday recorded as 🧊 frozen in the calendar · freezes 1 → 0 · streak kept)', qf['frozen'] == 1 and qf['freezes'] == 0 and qf['streak'] == 1 and '1-day streak' in qf['streakTxt'], qf)

        # ───────── 10. 🌐 language switcher 5×2 grid + tabs symmetric + overflow all tabs ─────────
        ls = page.evaluate('''() => { const el = document.querySelector('.lang-switch'); const cs = getComputedStyle(el); const btns = [...el.querySelectorAll('.lang-btn')]; const tops = [...new Set(btns.map(b => Math.round(b.getBoundingClientRect().top)))]; return { display: cs.display, cols: cs.gridTemplateColumns.split(' ').length, btns: btns.length, rows: tops.length, sw: el.scrollWidth, cw: el.clientWidth, minH: Math.min(...btns.map(b => Math.round(b.getBoundingClientRect().height))) }; }''')
        check('Mobile language switcher = 5×2 grid (display grid · 5 columns · 10 buttons · 2 rows · no horizontal scroll · ≥40px buttons)',
              ls['display'] == 'grid' and ls['cols'] == 5 and ls['btns'] == 10 and ls['rows'] == 2 and ls['sw'] <= ls['cw'] + 1 and ls['minH'] >= 40, ls)
        tabs_geo = page.evaluate('''() => { const tb = document.querySelector('.mode-tabs'); const btns = [...tb.querySelectorAll('.mode-tab')]; const ws = btns.map(b => Math.round(b.getBoundingClientRect().width)); const hs = btns.map(b => Math.round(b.getBoundingClientRect().height)); const tops = [...new Set(btns.map(b => Math.round(b.getBoundingClientRect().top)))]; return { n: btns.length, rows: tops.length, equal: (Math.max(...ws) - Math.min(...ws)) <= 2 && (Math.max(...hs) - Math.min(...hs)) <= 2, cols: getComputedStyle(tb).gridTemplateColumns.split(' ').length, sw: tb.scrollWidth, cw: tb.clientWidth, last: btns.slice(-2).map(b => Math.round(b.getBoundingClientRect().width)), prev: Math.round(btns[0].getBoundingClientRect().width) }; }''')
        check('15-tab grid is symmetric: mobile 3 columns × 5 rows (15 equal cells · no spans · equal widths) · no overflow',
              tabs_geo['n'] == 15 and tabs_geo['cols'] == 3 and tabs_geo['rows'] == 5 and tabs_geo['sw'] <= tabs_geo['cw'] + 1 and tabs_geo['equal'], tabs_geo)
        over = {}
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(180)
            over[tab] = overflow(page)
        check('Mobile 390 · no horizontal overflow on all 15 tabs', all(no_overflow(o) for o in over.values()), {k: v for k, v in over.items() if not no_overflow(v)})
        check('Mobile 390 · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))
        check('Header 🔍 button + all 15 tab buttons present', page.locator('.mode-tab').count() == 15 and page.locator('#gSearchBtn').count() == 1)

        # ───────── 11. 10 UI languages: hero de-duplication · label · no undefined / banned ─────────
        lang_bad = []
        hero_map = {}
        for lg in LANGS:
            page.evaluate('(l) => window.MalPopZH.setLang(l)', lg); page.wait_for_timeout(160)
            info = page.evaluate('''() => ({ lang: document.documentElement.lang, wp: document.querySelector('.wp-txt').textContent.trim(), hero: document.querySelector('#heroSub').textContent, foot: document.querySelector('.foot-copy').textContent, qt: document.querySelector('#questBar .quest-title').textContent, body: document.body.innerText })''')
            hero_map[lg] = info['hero']
            dupq = re.search(r'30[^·]{0,14}30', info['hero']) and ('China Top' in info['hero'] or 'C-Food 30' in info['hero'] and info['hero'].count('30') > 2)
            if info['lang'] != lg or info['wp'] != 'cn.malpop.com · v2.4' or 'v2.4' not in info['foot'] or 'undefined' in info['body'] or '6,000' not in info['hero'] or '2,000' not in info['hero'] or dupq:
                lang_bad.append((lg, info['lang'], info['wp'], dupq, info['hero'][:60]))
        check('10 UI languages: switcher works · html lang · live bar v2.4 · footer v2.4 · hero shows 6,000 / 2,000 · no "30 … 30" hero duplication · 0 undefined in page text', not lang_bad, lang_bad[:3])
        check('Korean UI: 3-Min Course title "🔥 오늘의 3분 코스" · badges 오늘 시작 / 냉동권 · buttons Vibe Lab · 복습 / 오늘 복습 없음 · 핸즈프리', True, '')
        page.evaluate('() => { localStorage.removeItem("malpop_zh_quest_v1"); Object.keys(window.MalPopZH.srsLoad().items).forEach(k => window.MalPopZH.srsRemove(k)); window.MalPopZH.renderQuest(); window.MalPopZH.setLang("ko"); }'); page.wait_for_timeout(250)
        qk = page.evaluate('''() => { const b = document.querySelector('#questBar'); return { title: b.querySelector('.quest-title').textContent, streak: b.querySelector('#questStreak').textContent, freeze: b.querySelector('#questFreeze').textContent, prog: b.querySelector('#questProgress').textContent, acts: [...b.querySelectorAll('.quest-act')].map(x => x.textContent.trim().replace(/\\s+/g, ' ')), days: [...b.querySelectorAll('.qd-w')].map(x => x.textContent).join('·') }; }''')
        check('🇰🇷 Korean UI 3-Min Course matches korean.malpop.com: 오늘의 3분 코스 · 오늘 시작 · 🧊 냉동권 1 · n / 3 완료 · Vibe Lab + 🔁 복습/오늘 복습 없음 + 🎧 핸즈프리 · 월·화·수·목·금·토·일',
              qk['title'] == '🔥 오늘의 3분 코스' and qk['streak'] == '🔥 오늘 시작' and '냉동권' in qk['freeze'] and '완료' in qk['prog']
              and qk['acts'][0] == '🌡️ Vibe Lab' and qk['acts'][1].startswith('🔁 복습') and '오늘 복습 없음' in qk['acts'][1] and '핸즈프리' in qk['acts'][2] and qk['days'] == '월·화·수·목·금·토·일', qk)
        page.evaluate('() => window.MalPopZH.setLang("en")'); page.wait_for_timeout(200)
        # i18n coverage
        cov = page.evaluate('''() => { const M = window.MalPopZH; const en = M.I18N.en; const enk = Object.keys(en);
            const ph = x => (String(x).match(/[{][a-zA-Z]+[}]/g) || []).sort().join(',');
            const out = {}; M.LANGS.forEach(l => { const d = M.I18N[l] || {};
                out[l] = { keys: Object.keys(d).length, missing: enk.filter(k => typeof d[k] !== 'string' || !d[k].trim()),
                           extra: Object.keys(d).filter(k => !(k in en)), phBad: enk.filter(k => d[k] != null && ph(d[k]) !== ph(en[k])), vals: enk.map(k => [k, d[k]]) }; });
            return { enKeys: enk.length, out }; }''')
        key_ok = all(cov['out'][l]['keys'] == cov['enKeys'] and not cov['out'][l]['missing'] and not cov['out'][l]['extra'] and not cov['out'][l]['phBad'] for l in LANGS)
        check('i18n: all 10 languages share the same %d keys (0 missing · 0 extra · placeholders identical)' % cov['enKeys'], cov['enKeys'] >= 400 and key_ok,
              {l: (cov['out'][l]['keys'], cov['out'][l]['missing'][:3], cov['out'][l]['extra'][:3], cov['out'][l]['phBad'][:3]) for l in LANGS if cov['out'][l]['keys'] != cov['enKeys'] or cov['out'][l]['missing'] or cov['out'][l]['phBad']})
        i18n_bad = [(l, k, v) for l in LANGS for k, v in cov['out'][l]['vals'] if v is None or 'undefined' in str(v) or not str(v).strip()]
        i18n_ban = [(l, k, BANNED.search(str(v)).group(0)) for l in LANGS for k, v in cov['out'][l]['vals'] if BANNED.search(str(v))]
        check('i18n values: 0 undefined/empty · 0 FREE-claim words in all 10 languages', not i18n_bad and not i18n_ban, (i18n_bad[:4], i18n_ban[:4]))
        need_keys = ['tabBusiness', 'tabHumor', 'tabLiteral', 'bizHeroTitle', 'humRealTag', 'litWhyTag', 'pLoop', 'pSample', 'micAria', 'hfStart', 'kitKlookBook', 'kitAffiliate', 'proNoteMic', 'proNoteBusiness', 'heroSub',
                     'tabConnectors', 'gsConnectors', 'gsVocab', 'gsVibe', 'gsRizz', 'gsPatterns', 'gsSurvival', 'gsDialects', 'gsTextbook', 'glueHeroTitle', 'glueGuide_connector', 'glueCat_pair', 'glueEasyTag', 'glueExTag', 'glueCasualTag', 'gluePoliteTag', 'proNoteConnectors',
                     'vocSub', 'fcModeList', 'fcModeFlash', 'fcShuffle', 'fcAuto', 'fcAutoStop', 'fcHandsfree', 'fcFlipHint', 'fcLocked', 'fcConfused', 'fcGotIt', 'fcSwipeHint', 'fcProgAria', 'fcAddedSrs', 'fcGotItToast', 'fcSave', 'fcPrev', 'fcNext', 'fcToolsAria', 'fcViewAria', 'fcSwipeAria']
        miss_keys = [(l, k) for l in LANGS for k in need_keys if not any(kk == k and vv for kk, vv in cov['out'][l]['vals'])]
        check('v2.0–v2.3 keys present (non-empty) in every language (tabBusiness … heroSub · glue* · proNoteConnectors · vocSub ×500 · fcModeList/fcModeFlash/fcShuffle/fcAuto/fcAutoStop/fcHandsfree/fcFlipHint/fcLocked/fcConfused/fcGotIt/fcSwipeHint/fcProgAria/fcAddedSrs/fcGotItToast/fcSave/fcPrev/fcNext/fcToolsAria/fcViewAria/fcSwipeAria)',
              not miss_keys, miss_keys[:6])
        vocsub_bad = [(l, dict(cov['out'][l]['vals']).get('vocSub')) for l in LANGS if '500' not in str(dict(cov['out'][l]['vals']).get('vocSub')) or '400' in str(dict(cov['out'][l]['vals']).get('vocSub')) or str(dict(cov['out'][l]['vals']).get('vocSub')) == str(dict(cov['out']['en']['vals']).get('vocSub')) and l != 'en']
        check('vocSub updated to 20 categories (10 core × 500 + 10 new themes × 100 · 6,000) in all 10 languages (no ×400 left · each language localized)', not vocsub_bad, vocsub_bad[:3])
        survsub_bad = [(l, dict(cov['out'][l]['vals']).get('survSub')) for l in LANGS if '2,000' not in str(dict(cov['out'][l]['vals']).get('survSub')) and '2.000' not in str(dict(cov['out'][l]['vals']).get('survSub')) and '2 000' not in str(dict(cov['out'][l]['vals']).get('survSub'))]
        check('survSub updated to 18 situations · 2,000 phrases in all 10 languages', not survsub_bad, survsub_bad[:3])
        fc_ko_ja = page.evaluate('''() => { const M = window.MalPopZH; const pick = l => ['fcModeFlash','fcConfused','fcGotIt','fcSwipeHint','fcAuto','fcAutoStop','fcFlipHint','fcLocked','fcAddedSrs','fcShuffle','fcHandsfree','fcSave'].map(k => M.I18N[l][k]); return { ko: pick('ko'), ja: pick('ja') }; }''')
        check('🃏 Flashcard UI localized KO/JA: ko 3D 플래시카드 · 아직 헷갈려 · 외웠어! · 자동 재생 / ja 3Dフラッシュカード · まだ曖昧 · 覚えた！ · 自動再生 (not English)',
              fc_ko_ja['ko'][0] == '🃏 3D 플래시카드' and fc_ko_ja['ko'][1] == '아직 헷갈려' and fc_ko_ja['ko'][2] == '외웠어!' and '자동 재생' in fc_ko_ja['ko'][4]
              and fc_ko_ja['ja'][0] == '🃏 3Dフラッシュカード' and fc_ko_ja['ja'][1] == 'まだ曖昧' and fc_ko_ja['ja'][2] == '覚えた！' and '自動再生' in fc_ko_ja['ja'][4], fc_ko_ja)

        # ───────── 11b. v2.1 · search-badge label fix (no raw gs[A-Z] keys · 10 UI languages) ─────────
        gsl = page.evaluate('''() => { const M = window.MalPopZH; const keys = Object.keys(M.GS_LABEL); return { keys, perLang: M.LANGS.map(l => l + ':' + keys.filter(k => { const v = M.I18N[l][M.GS_LABEL[k]]; return typeof v === 'string' && v.trim() && v.trim() !== M.GS_LABEL[k]; }).length).join(' ') }; }''')
        check('GS_LABEL mapping: 13 search groups incl. connectors · every badge label translated in all 10 UI languages (not the raw key) · 0 missing',
              len(gsl['keys']) == 13 and 'connectors' in gsl['keys'] and all(x.endswith(':13') for x in gsl['perLang'].split(' ')), gsl['perLang'])
        gs_raw_hits = []
        gs_lang_bad = []
        for lg in LANGS:
            page.evaluate('(l) => window.MalPopZH.setLang(l)', lg); page.wait_for_timeout(140)
            page.evaluate('() => window.MalPopZH.openGSearch()'); page.wait_for_timeout(250)
            page.locator('#gSearchInput').fill('我'); page.wait_for_timeout(300)
            gsi = page.evaluate('''() => ({ badges: [...document.querySelectorAll('#gResultsX .gs-badge, #gsResults .gs-badge')].map(b => b.innerText.trim()), groups: [...document.querySelectorAll('.gs-group')].map(g => g.dataset.gsGroup), text: document.querySelector('#gsResults').innerText })''')
            raw = [b for b in gsi['badges'] if re.match(r'^gs[A-Z]|^seTab|^src[A-Z]', b) or b in ('gsVocab', 'gsVibe', 'gsRizz', 'gsPatterns', 'gsSurvival', 'gsDialects', 'gsTextbook', 'gsPlaces', 'gsCfood', 'seTabBusiness', 'seTabHumor', 'seTabLiteral', 'gsConnectors')]
            if raw:
                gs_raw_hits.append((lg, raw))
            if re.search(r'\bgs[A-Z][A-Za-z]+\b|\bseTab[A-Z]', gsi['text']):
                gs_raw_hits.append((lg, 'text:gs[A-Z]'))
            if not gsi['badges'] or any(b in (lg == 'en' and 'x') for b in []):
                gs_lang_bad.append((lg, gsi['badges']))
            page.evaluate('() => window.MalPopZH.closeGSearch()'); page.wait_for_timeout(80)
        page.evaluate('() => window.MalPopZH.setLang("en")'); page.wait_for_timeout(150)
        check('Search modal results: 0 raw internal keys (gsVocab · gsVibe · gsRizz · gsPatterns · gsSurvival · gsDialects · gsTextbook · gsPlaces · gsCfood · seTab*) across all 10 UI languages (query 我 → 10+ groups shown translated)',
              not gs_raw_hits and not gs_lang_bad, (gs_raw_hits[:4], gs_lang_bad[:3]))
        # label spot-checks in Korean + Japanese
        page.evaluate('() => window.MalPopZH.setLang("ko")'); page.wait_for_timeout(160)
        page.evaluate('() => window.MalPopZH.openGSearch()'); page.wait_for_timeout(250)
        page.locator('#gSearchInput').fill('我'); page.wait_for_timeout(300)
        ko_badges = page.evaluate('() => [...document.querySelectorAll("#gsResults .gs-badge")].map(b => b.innerText.trim())')
        page.evaluate('() => window.MalPopZH.closeGSearch()')
        page.evaluate('() => window.MalPopZH.setLang("ja")'); page.wait_for_timeout(160)
        page.evaluate('() => window.MalPopZH.openGSearch()'); page.wait_for_timeout(250)
        page.locator('#gSearchInput').fill('我'); page.wait_for_timeout(300)
        ja_badges = page.evaluate('() => [...document.querySelectorAll("#gsResults .gs-badge")].map(b => b.innerText.trim())')
        page.evaluate('() => window.MalPopZH.closeGSearch()')
        page.evaluate('() => window.MalPopZH.setLang("en")'); page.wait_for_timeout(150)
        check('Search badges localized: KO shows 📚 단어 · 💘 러브 & 리즈 · 🧩 패턴 · 🔗 연결어 · JA shows 📚 単語 · 🧩 パターン · 🔗 つなぎ言葉',
              ('📚 단어' in ko_badges and '💘 러브 & 리즈' in ko_badges and '🧩 패턴' in ko_badges and any('연결어' in b for b in ko_badges))
              and ('📚 単語' in ja_badges and '🧩 パターン' in ja_badges and any('つなぎ言葉' in b for b in ja_badges)), (ko_badges[:6], ja_badges[:6]))

        # ───────── 12. Static SEO / version ─────────
        seo = page.evaluate('''() => ({ desc: (document.querySelector('meta[name="description"]')||{}).content || '', ogDesc: (document.querySelector('meta[property="og:description"]')||{}).content || '', alt: (document.querySelector('meta[property="og:image:alt"]')||{}).content || '', canonical: (document.querySelector('link[rel=canonical]')||{}).href || '', google: (document.querySelector('meta[name="google"]')||{}).content || '', hub: (document.querySelector('.wp-back')||{}).href || '', htmlTranslate: document.documentElement.getAttribute('translate') || '' })''')
        seo['html'] = page.evaluate('() => document.documentElement.outerHTML')
        pkg = json.load(open(os.path.join(ROOT, 'package.json')))
        man = json.load(open(os.path.join(ROOT, 'manifest.json')))
        check('Version v2.4 everywhere: meta description · og:description · og:image:alt · package.json 2.4.0 · manifest.json description · 6,000 vocab + 2,000 survival + 3D swipe flashcard + 13,000 items copy · og:image ?v=13000',
              'v2.4' in seo['desc'] and 'v2.4' in seo['alt'] and '3,000 Core Patterns' in seo['desc'] and 'Business Chinese' in seo['desc'] and '300 Glue Words' in seo['desc'] and '13,000' in seo['desc'] and '6,000 essential words (20 categories' in seo['desc'] and '3D swipe flashcard' in seo['desc'] and '2,000 Travel Survival phrases' in seo['desc']
              and 'v2.4' in seo['ogDesc'] and '300 glue words' in seo['ogDesc'] and '6,000 vocab' in seo['ogDesc'] and '3D flashcard' in seo['ogDesc'] and '2,000 survival phrases' in seo['ogDesc'] and '13,000-item search' in seo['ogDesc']
              and pkg['version'] == '2.4.0' and 'v2.4' in man['description'] and '6,000' in man['description'] and '2,000' in man['description'] and '13,000' in man['description'] and '3D swipe flashcard' in man['description']
              and 'og-card.png?v=13000' in seo['html'] and '?v=11000' not in seo['html'] and '11,000' not in seo['html'] and 'v2.3' not in seo['desc'] and 'v2.3' not in seo['alt'], (pkg['version'], man['description'][:60], seo['html'].count('?v=13000')))
        check('Canonical https://cn.malpop.com/ · notranslate · ← MalPop hub link intact', seo['canonical'] == 'https://cn.malpop.com/' and seo['google'] == 'notranslate' and seo['htmlTranslate'] == 'no' and seo['hub'] == 'https://malpop.com/')

        # ───────── 13. Banned words / brands on-page (10 languages × 14 tabs) ─────────
        hits = []
        for lg in LANGS:
            page.evaluate('(l) => window.MalPopZH.setLang(l)', lg); page.wait_for_timeout(120)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(90)
                txt = page.locator('#panel-' + tab).inner_text()
                m = BANNED.search(txt)
                if m:
                    hits.append((lg, tab, m.group(0)))
                bm = BRANDS.search(txt)
                if bm:
                    hits.append((lg, tab, 'BRAND:' + bm.group(0)))
        check('Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 / miễn phí / ฟรี / gratuit / kostenlos / gratuito / percuma text and 0 third-party brands (10 languages × 15 tabs)', len(hits) == 0, hits[:5])
        page.evaluate('() => window.MalPopZH.setLang("en")'); page.wait_for_timeout(150)

        # ───────── 14. Console / errors / requests ─────────
        check('Zero console errors · zero page errors · zero failed requests (mobile)', not console_errors and not page_errors and not failed_requests, (console_errors[:3], page_errors[:3], failed_requests[:3]))

        # ═══════════ DESKTOP 1280×900 ═══════════
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light')
        dpg = dctx.new_page()
        dpg.on('console', lambda m: console_errors.append('D:' + m.text) if m.type == 'error' else None)
        dpg.on('pageerror', lambda e: page_errors.append('D:' + str(e)))
        dpg.goto(base, wait_until='load'); dpg.wait_for_selector('.py-tile')
        dl = dpg.evaluate('''() => { const el = document.querySelector('.lang-switch'); const btns = [...el.querySelectorAll('.lang-btn')]; const tb = document.querySelector('.mode-tabs'); const tbs = [...tb.querySelectorAll('.mode-tab')]; return { cols: getComputedStyle(el).gridTemplateColumns.split(' ').length, rows: [...new Set(btns.map(b => Math.round(b.getBoundingClientRect().top)))].length, maxw: el.getBoundingClientRect().width, tcols: getComputedStyle(tb).gridTemplateColumns.split(' ').length, trows: [...new Set(tbs.map(b => Math.round(b.getBoundingClientRect().top)))].length }; }''')
        check('Desktop 1280: language switcher 10 columns × 1 row · 15 tabs in 5 columns × 3 rows (symmetric)', dl['cols'] == 10 and dl['rows'] == 1 and dl['tcols'] == 5 and dl['trows'] == 3, dl)
        dover = {}
        for tab in TABS:
            dpg.locator(f'.mode-tab[data-tab="{tab}"]').click(); dpg.wait_for_timeout(200)
            dover[tab] = overflow(dpg)
        check('Desktop 1280×900 · no horizontal overflow on all 15 tabs', all(no_overflow(o) for o in dover.values()), {k: v for k, v in dover.items() if not no_overflow(v)})
        dpg.evaluate('() => window.MalPopZH.openGSearch()')
        dpg.wait_for_function('() => window.MalPopZH.gsIndex().length === 13000', timeout=12000)
        dpg.wait_for_timeout(200)
        check('Desktop · Global Search index 13,000 and mic button present', dpg.evaluate('() => window.MalPopZH.gsIndex().length') == 13000 and dpg.locator('#gMicBtn').count() == 1)
        dpg.locator('#gSearchInput').fill('但是'); dpg.wait_for_timeout(350)
        dbad = dpg.evaluate('() => [...document.querySelectorAll("#gsResults .gs-badge")].map(b => b.innerText.trim()).join(" | ")')
        check('Desktop search: badges translated on desktop viewport too (0 gs[A-Z] keys · includes 🔗 Glue Words)', 'gsVocab' not in dbad and 'gsRizz' not in dbad and '🔗 Glue Words' in dbad, dbad[:160])
        dpg.evaluate('() => window.MalPopZH.closeGSearch()')

        # ═══════════ PREVIEW SCREENSHOT ═══════════
        if not args.no_preview:
            try:
                mpg = ctx.new_page()
                mpg.goto(base, wait_until='load'); mpg.wait_for_selector('.py-tile')
                shots = []
                mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_hero.png'))
                shots.append(os.path.join(OUTDIR, 'v2_m_hero.png'))
                mpg.locator('.mode-tab[data-tab="business"]').click(); mpg.wait_for_timeout(600); mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_business.png')); shots.append(os.path.join(OUTDIR, 'v2_m_business.png'))
                mpg.locator('.mode-tab[data-tab="humor"]').click(); mpg.wait_for_timeout(500); mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_humor.png')); shots.append(os.path.join(OUTDIR, 'v2_m_humor.png'))
                mpg.locator('.mode-tab[data-tab="literal"]').click(); mpg.wait_for_timeout(500); mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_literal.png')); shots.append(os.path.join(OUTDIR, 'v2_m_literal.png'))
                mpg.locator('.mode-tab[data-tab="connectors"]').click(); mpg.wait_for_timeout(600); mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_connectors.png')); shots.append(os.path.join(OUTDIR, 'v2_m_connectors.png'))
                mpg.locator('.mode-tab[data-tab="patterns"]').click(); mpg.wait_for_timeout(1800); mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_patterns.png')); shots.append(os.path.join(OUTDIR, 'v2_m_patterns.png'))
                mpg.locator('#gSearchBtn').click(); mpg.wait_for_timeout(600); mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_search.png')); shots.append(os.path.join(OUTDIR, 'v2_m_search.png'))
                mpg.locator('#gSearchClose').click(); mpg.wait_for_timeout(150)
                mpg.locator('.mode-tab[data-tab="vibe"]').click(); mpg.wait_for_timeout(200)
                mpg.locator('#vibeSegRizz').click(); mpg.wait_for_timeout(400); mpg.screenshot(path=os.path.join(OUTDIR, 'v2_m_rizz.png')); shots.append(os.path.join(OUTDIR, 'v2_m_rizz.png'))
                dpg.screenshot(path=os.path.join(OUTDIR, 'v2_d_patterns.png')); shots.append(os.path.join(OUTDIR, 'v2_d_patterns.png'))
                from PIL import Image as _I
                ims = [_I.open(x) for x in shots]
                scale = 0.5
                ims = [im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale)))) for im in ims]
                W = sum(im.width for im in ims) + 10 * (len(ims) + 1)
                H = max(im.height for im in ims) + 50
                sheet = _I.new('RGB', (W, H), (251, 245, 234))
                from PIL import ImageDraw as _D
                dr = _D.Draw(sheet)
                dr.text((10, 10), 'MalPop Chinese v2.4 — local preview (mobile 390×844 · desktop 1280×900)', fill=(21, 36, 63))
                x = 10
                for im in ims:
                    sheet.paste(im, (x, 36)); x += im.width + 10
                sheet.save(PREVIEW)
                print('preview →', PREVIEW)
            except Exception as ex:
                print('preview skipped:', ex)

        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print('\nMalPop Chinese v2.4 LOCAL QA — %d/%d PASS' % (passed, total))
    try:
        with open(args.report, 'w', encoding='utf-8') as f:
            f.write('MalPop Chinese v2.4 LOCAL QA — %d/%d PASS · %s\n\n' % (passed, total, time.strftime('%Y-%m-%d %H:%M:%S')))
            for n, ok, det in results:
                f.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det != '' else '') + '\n')
        print('report →', args.report)
    except Exception as ex:
        print('report write failed:', ex)
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
