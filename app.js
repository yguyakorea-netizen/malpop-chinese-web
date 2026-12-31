/* MalPop Chinese v2.5 — app logic
   Pure vanilla JS. No external requests, no CDN.
   Data files: data-pinyin.js · data-patterns.js + pack2..pack5 (1,000) · data-places-cn.js (30) · data-cfood.js (30) ·
   data-survival.js + pack2 + pack3 (400) · data-dialects.js (160, 6 regions) · data-textbook.js (100)
               · data-vocab.js + pack2 + pack3 + pack4 (3,000 words) · data-vibe.js (50) + data-vibe-pack2.js (+50 → 100 politeness trios) · data-rizz.js (30 flirting/compliment lines)
   v2.1: 🔗 Glue Words 100 (connectors · adverbs · particles · fillers · casual↔polite pairs · data-connectors-100.js lazy · 15 SAMPLE / 85 PRO) · global search 7,700 → 7,800 · 15 tabs · search badge labels fixed (GS_LABEL · 10 UI languages)
   v2.2: 10,000-item club — 📚 Vocab 3,000 → 4,000 (+1,000 lazily loaded data-vocab-pack5.js · vc-<cat>-301..400 · 50 SAMPLE) · 🧳 Survival 400 → 1,000 (+600 lazily loaded data-survival-pack4.js · 8 categories × 125) ·
         🌏 Regional 200 → 400 (+200 data-dialects-pack3.js eager) · 📚 Textbook vs Real 100 → 300 (+200 data-textbook-pack2.js eager) · 🔗 Glue Words 100 → 300 (+200 data-connectors-pack2.js lazy after data-connectors-100.js) ·
         global search 7,800 → 10,000 · fallback totals for the two lazy core packs (VOC_PACK5_TOTAL · SURV_PACK4_TOTAL) so every count reads 4,000 / 1,000 before the chunks arrive
   v2.3: 📚 Vocab 4,000 → 5,000 (+1,000 lazily loaded data-vocab-ext1k.js · vc-<cat>-401..500 · 50 SAMPLE · 0 dup) · 🃏 3D swipe flashcard (3D flip · ← Still confused → Review Notebook · → Got it! · touch/mouse swipe + ←/→/Space · shuffle · auto-play · N / M progress · category filter) · global search 10,000 → +1,000 · 10-language i18n v2.3 (I18N_V23)
   v2.4: vocab 6,000 + survival 2,000 (superseded by v2.5 16,000) — 📚 Vocab 5,000 → 6,000 (+1,000 lazily loaded data-vocab-ext2k.js · 10 NEW categories × 100 · vc2-<cat>-1..100 · 50 SAMPLE) · 🧳 Survival 1,000 → 2,000 (+1,000 lazily loaded data-survival-pack5.js · 10 NEW categories × 100 · sv5-<cat>-01..100 · 50 SAMPLE) ·
         10-language i18n v2.4 (I18N_V24 · superseded by v2.5 16,000) · fallback totals VOC_EXT2_TOTAL / SURV_PACK5_TOTAL
   v2.5: 16,000-item club — 📚 Vocab 6,000 → 7,000 (+1,000 lazily loaded data-vocab-ext3k.js · 10 NEW categories × 100 · vc3-<cat>-1..100 · 50 SAMPLE) ·
         🧳 Survival 2,000 → 3,000 (+1,000 lazily loaded data-survival-pack6.js · 10 NEW categories × 100 · sv6-<cat>-01..100 · 50 SAMPLE) ·
         🧩 Patterns 3,000 → 4,000 (+1,000 lazily loaded data-patterns-ext3k.js · 10 NEW categories × 100 · pt-y-1001..2000) ·
         global search → 16,000 · 10-language i18n v2.5 (I18N_V25 · vocSub / survSub / ttsNoVoice) · fallback totals VOC_EXT3_TOTAL / SURV_PACK6_TOTAL / PAT_EXT3_TOTAL ·
         smart TTS voice picker (zh-CN exact locale 1000 · Natural / Neural / Premium / Enhanced / Wavenet / Siri / Google / Online +40 · eSpeak / compact / novelty −80 · voiceschanged safe binding · once-per-session ttsNoVoice toast in 10 UI languages) · MP3-first 363 clips (163 v2.4 + 200 core-200 2026-12-30 · Survival 100 · Patterns 100).
   B2 batch 1 (2026-12-30): ☁️ +500 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP · Survival 250 + Patterns 250 · zh-CN-XiaoxiaoNeural) · playback: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 2 (2026-12-30): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 500 → 1,500 · Survival 500 + Patterns 500 · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 3 (2026-12-30): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 1,570 → 2,570 · Survival 500 + Patterns 500 · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 4 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 2,570 → 3,570 · Survival 500 + Patterns 500 · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 5 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 3,570 → 4,570 · Survival 500 + Patterns 500 · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 6 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 4,570 → 5,570 · Survival 500 + Patterns 500 · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 7 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 5,570 → 6,570 · Survival 65 (PRO 100%) + Patterns 935 · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 8 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 6,570 → 7,570 · Patterns 1,000 (single-example PRO · 3 waves of patterns left 1,024 → 24 remain) · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 9 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 7,570 → 8,570 · Patterns 46 → Patterns PRO 100% + Rizz 116 + Vibe 240 + Glue 240 + Business 119 + Humor 239 · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 10 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 8,570 → 9,570 · Vibe 23 + Glue 30 + Humor 29 + Literal 165 + Textbook 346 + Vocab 346 + Places 30 + C-food 31 · 6 pools complete · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → zh-CN smart TTS.
   B2 batch 11 (2026-12-31): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 9,570 → 10,570 · Textbook 165 → Textbook PRO 100% + Dialects 628 → Dialects PRO 100% (zh-CN 423 · zh-TW 144 · zh-HK 61) + Vocab 207 · 10,933 site total) · voices zh-CN-XiaoxiaoNeural (zh-CN) · zh-TW-HsiaoChenNeural (zh-TW) · zh-HK-HiuMaanNeural (zh-HK Cantonese) · playback unchanged: local audio/sample first → B2 stream → smart TTS.
   B2 batch 12 (2027-01-01): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 10,570 → 11,570 · Vocab 500 complete items = 1,000 clips · vc-home-27 … vc-work-61-ex · pairs not split · 11,933 site total · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → smart TTS.
   B2 batch 13 (2027-01-01): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 11,570 → 12,570 · Vocab 500 complete items = 1,000 clips · vc-work-62 … vc-time-117-ex · pairs not split · 12,933 site total · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → smart TTS.
   B2 batch 14 (2027-01-01): ☁️ +1,000 PRO clips on Backblaze B2 → chinese/audio/b2/<id>.mp3 (B2_AUDIO_MAP 12,570 → 13,570 · Vocab 500 complete items = 1,000 clips · vc-time-118 … vc-food-258-ex · pairs not split · 13,933 site total · zh-CN-XiaoxiaoNeural) · playback unchanged: local audio/sample first → B2 stream → smart TTS. */
(function () {
  'use strict';

  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_zh_lang_v1', phon: 'malpop_zh_phon_v1', pro: 'malpop_zh_pro_v1',
    streak: 'malpop_zh_streak_v1', saved: 'malpop_zh_saved_v1', quiz: 'malpop_zh_quiz_v1',
    quest: 'malpop_zh_quest_v1', vocSaved: 'malpop_zh_vocab_saved_v1', vibeSaved: 'malpop_zh_vibe_saved_v1',
    srs: 'malpop_zh_srs_v1',
    bm: 'malpop_zh_bookmarks_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'ja', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt'];
  var state = {
    lang: 'en', tab: 'pinyin', phon: true,
    pyFilter: 'all', pySel: 'tone-1',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {}, vocMode: 'list',
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    saved: {},
    gsQuery: '',
    review: { active: false, queue: [], idx: 0, revealed: false, done: false },
    lab: { active: false, qs: [], idx: 0, answered: false, chosen: -1, score: 0, done: false },
    quest: { date: '', listen: 0, save: 0, quiz: 0, done: false },
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  /* v2.3 · 🃏 3D swipe flashcard state */
  var vocFlashIdx = 0, vocFlashShuffle = false, vocFlashShuffleSeed = 0, vocFlashOrder = null;
  var vocFlashAuto = false, vocFlashAutoToken = 0, vocFlashAutoTimer = null;
  var vocFlipped = false, vocSwipe = null, vocSwipeBusy = false, vocLastSwipeAt = 0;
  var VOC_SWIPE_THRESHOLD = 56, VOC_FLASH_AUTO_GAP = 1400;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n (10 learner UI languages: EN · KO · JA · ES · VI · TH · FR · DE · ID · PT) ═══════════════ */
  var I18N = {
    en: {
      wpText: 'cn.malpop.com · v2.0',
      langAria: 'Learner language',
      streakOne: '🔥 Day 1 streak', streakMany: '🔥 {n}-day streak',
      heroTitle: 'Speak real Chinese,<br>one pop at a time.',
      heroSub: '5 tones + 40 syllables · {voc} vocab · {pat} patterns · {vb} vibe · {rz} rizz · {surv} survival · {dial} regional · {tb} textbook vs real · {pl} China Top 30 · {cf} C-Food 30 · 🔁 SRS',
      phonTitle: 'Pinyin', phonSample: '“nǐ hǎo” style',
      tabPinyin: '🔤 Pinyin & Tones', tabPatterns: '🧩 Patterns ({pat})', tabSurvival: '🧳 Survival ({surv})', tabDialects: '🌏 Regional ({dial})', tabTextbook: '📚 Textbook vs Real ({tb})', tabQuiz: '🎮 Quiz · 5 LV',
      tabAria: 'Modes',
      pyTitle: 'Pinyin & Tones — 5 tones + 40 syllables',
      pySub: 'Tap a tone curve or a syllable tile to hear it. Five tones with sample words and tips, plus 40 essential syllables of Mandarin.',
      pyPillAll: 'All · 45', pyPillTones: 'Tones · 5', pyPillSyl: 'Syllables · 40',
      pyToneSecTitle: 'The 5 tones', pySylSecTitle: '40 essential syllables',
      pyToneLabel: 'Tone {n}', pyToneNeutral: 'Neutral tone', pyPitch: 'Pitch {p}',
      pySound: 'Pinyin', pySample: 'Sample word', pyTip: 'Pronunciation tip',
      pyListen: 'Listen', pySlow: 'Slow 0.8x', pyWord: 'Hear word',
      pyFoot: 'Tip: Chinese is a tone language — the same syllable “ma” can mean mom, numb, horse or scold depending on the tone. Learn the 4 tones first, then the syllables come alive.',
      patTitle: 'Core Patterns — {pat} formulas',
      patSub: 'Beginner {patB} · Travel/Daily {patT} · Polite/Natural {patD}. Swap the slots and speak — every pattern comes with two plug-and-play examples.',
      patPillAll: 'All · {n}', patSearch: 'Search patterns, pinyin or English…',
      patCount: '{n} patterns', patCountOne: '1 pattern',
      patSlotTag: 'SLOT', patNuanceTag: 'NUANCE',
      patAllDesc: 'All three levels in one list — filter by level or search Chinese, pinyin or your language.',
      patEmptySearch: 'No patterns match your search. Try another word.',
      proNotePatterns: 'PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.',
      survTitle: 'Travel Survival — {surv} phrases',
      survSub: '8 real-life situations × 125 phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later.',
      survAll: 'All · {n}', survSaved: '⭐ Saved · {n}', survSearch: 'Search Chinese, pinyin or English…', survClear: 'Clear search',
      survCount: '{n} phrases', survCountOne: '1 phrase',
      metaHint: '{s} SAMPLE · {p} PRO · tap 🔊 to hear it',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTE', vibeTag: 'VIBE',
      listen: 'Listen 1.0x', slow: 'Slow 0.8x',
      survLock: '🔒 Unlock with MalPop Pro',
      survSavedOn: 'Saved to your list ⭐', survSavedOff: 'Removed from saved',
      survEmptySearch: 'No phrases match your search. Try another word.',
      survEmptySaved: 'No saved phrases yet — tap ⭐ on any phrase to keep it here.',
      survEmptyCat: 'No phrases in this category yet.',
      survMore: 'Show more · {n} left',
      starAria: 'Save phrase', starAriaOn: 'Remove from saved',
      catAllDesc: 'Every category in one list — filter by situation or search in your language.',
      catSavedDesc: 'Your starred phrases stay on this device (localStorage).',
      dialTitle: 'Mainland vs Taiwan & Regional — {dial} comparisons',
      dialSub: 'Mainland vs Taiwan · Cantonese · Shanghainese · Beijing · Sichuanese · Dongbei. Same meaning, different vibe.',
      dialAll: 'All · {n}', dialMeaning: 'Meaning',
      dialEmpty: 'No comparisons in this region yet.',
      textbookTitle: 'Textbook vs Real Chinese — {tb} cards',
      textbookSub: 'What the textbook teaches… and what Chinese people actually say. Original lines only.',
      textbookTextbook: 'Textbook', textbookReal: 'Real life',
      quizTitle: '5-Level Survival Quiz',
      quizSub: 'Five levels, eight questions each: Tones & Pinyin → Ordering & Payments → Travel & Directions → Mainland vs Taiwan → Textbook vs Real. Instant feedback and a shareable result card.',
      quizLvBadge: 'LV {n}',
      quizLv1Name: 'Tones & Pinyin', quizLv2Name: 'Ordering & Payments', quizLv3Name: 'Travel & Directions', quizLv4Name: 'Mainland vs Taiwan', quizLv5Name: 'Textbook vs Real',
      quizLv1Desc: '8 questions · tones and Pinyin syllables', quizLv2Desc: '8 questions · order food, pay by QR', quizLv3Desc: '8 questions · taxi, metro and hotel', quizLv4Desc: '8 questions · what does that Taiwan word mean?', quizLv5Desc: '8 questions · what would a real speaker say?',
      quizStart: 'Start', quizBest: 'Best {s}/{n}', quizNoBest: 'Not played yet',
      quizBack: 'Back to levels', quizQof: '{i} / {n}', quizScore: 'Score {s}',
      quizPromptTone: 'Which tone is this?', quizPromptPinyin: 'What does this syllable mean?', quizPromptMeaning: 'What does this phrase mean?', quizPromptPhrase: 'Which phrase do you use here?', quizPromptTw: 'What does this Taiwan phrase mean?', quizPromptTextbook: 'What would a real Chinese speaker say?',
      tone1: '1st tone', tone2: '2nd tone', tone3: '3rd tone', tone4: '4th tone',
      quizCorrect: 'Correct! 🎉', quizWrong: 'Not quite — the answer is highlighted.',
      quizNext: 'Next →', quizSeeResult: 'See result →',
      quizResultTitle: 'Level complete!', quizResultScore: '{s} / {n} correct',
      quizResultPerfect: 'Flawless! You speak like a local.', quizResultGreat: 'Excellent — you really know your Chinese.', quizResultGood: 'Nice work — review the SAMPLE cards and try again.', quizResultTry: 'Good start — browse the tab and come back stronger.',
      quizShare: 'Share result', quizShareCopied: 'Copied to clipboard!', quizPlayAgain: 'Play again', quizNextLevel: 'Next level →', quizAllLevels: '← All levels',
      quizShareTitle: 'MalPop Chinese — Survival Quiz', quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Perfect Score', quizRankGreat: 'Almost Perfect', quizRankGood: 'Travel Ready', quizRankLow: 'Rookie Explorer',
      proTitle: 'MalPop Pro', proSub: 'Unlock every PRO word, phrase, pattern, regional card, textbook-vs-real card, vibe set and rizz line.',
      priceMonthly: 'Monthly', priceMonthlySub: 'Cancel anytime', priceYearly: 'Yearly', priceYearlySub: '7-day trial at launch · $4.17/mo', saveBadge: 'SAVE 40%', priceLifetime: 'Launch Lifetime', priceLifetimeSub: 'Launch price · keep forever',
      perMo: '/mo', perYr: '/yr', once: 'once',
      proCta: 'Pro opens at Google Play launch', proFine: 'This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.',
      proNoteGeneric: 'PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.',
      proNoteSurvival: 'PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 6 in every category — are open now.',
      proNoteDialects: 'PRO regional cards ({dialP} of {dial}) unlock with MalPop Pro. {dialS} SAMPLE cards — 10 Mainland vs Taiwan and 5 in every other region — are open now.',
      proNoteTextbook: 'PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. {tbS} SAMPLE cards are open now.',
      qaUnlock: 'QA preview: unlock everything on this device', qaLock: 'QA preview: lock again',
      proUnlockedToast: 'Pro preview is on — every PRO item is unlocked.', proLockedToast: 'Pro preview off — SAMPLE limits restored.',
      soonToast: 'Pro opens at launch — enjoy the SAMPLE items for now.',
      close: 'Close',
      footTerms: 'Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.',
      footPrivacy: 'Privacy Policy', footContact: 'Contact', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0',
      ttsUnsupported: 'Speech is not available on this browser — read the pinyin aloud instead.',
      questTitle: '🔥 Daily 3-Min Quest', questAria: 'Daily 3-minute quest', questProgress: '{n} / 3 done',
      questListen: 'Listen 3 times', questSave: 'Save 1 bookmark', questQuiz: 'Finish 1 quiz',
      questDone: 'Quest complete! 🎉 Come back tomorrow.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})',
      vocTitle: 'Vocab — {voc} essential words', vocSub: '10 categories × 400 high-frequency words. Tap 🔊 to hear the word, then the example phrase at 1.0x or 0.8x. ⭐ saves for later.',
      vocSearch: 'Search Chinese, pinyin or your language…', vocAll: 'All · {n}', vocSaved: '⭐ Saved · {n}',
      vocCount: '{n} words', vocCountOne: '1 word', vocExLabel: 'EXAMPLE',
      vocEmptySearch: 'No words match your search. Try another word.', vocEmptySaved: 'No saved words yet — tap ⭐ on any word to keep it here.', vocEmptyCat: 'No words in this category yet.',
      proNoteVocab: 'PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.',
      vibeTitle: 'Vibe Slider — {vb} politeness trios', vibeSub: 'One situation at three social temperatures: casual → polite → formal. Drag the slider and hear the difference.',
      vibeSegAria: 'Vibe section', vibeSegSlider: '🌡️ Slider · {vb}', vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} situations', vibeCountOne: '1 situation', vibeEmpty: 'No situations in this category yet.',
      vibeLvCasual: 'Lv 1 · Casual', vibeLvPolite: 'Lv 2 · Polite', vibeLvFormal: 'Lv 3 · Formal',
      vibeLvCasualSub: 'friends · spoken', vibeLvPoliteSub: 'polite · travel', vibeLvFormalSub: 'formal · business',
      vibeSliderAria: 'Politeness level: casual, polite or formal',
      proNoteVibe: 'PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.',
      rizzTitle: '💘 Flirting & Compliments — {rz} lines', rizzSub: 'Tasteful, PG-rated compliments and playful openers in 3 vibes: Cute / Casual · Smooth / Polite · C-Drama Style. Each card tells you when to use it — and when not to.',
      rizzAll: 'All · {n}', rizzSaved: '⭐ Saved · {n}', rizzCount: '{n} lines', rizzCountOne: '1 line', rizzTip: 'WHEN TO USE', rizzEmpty: 'No lines in this vibe yet.',
      proNoteRizz: 'PRO rizz lines ({rzP} of {rz}) unlock with MalPop Pro. {rzS} SAMPLE lines — 2 per vibe — are open now.',
      loop3: '🔁 3x', loop3Aria: 'Play 3 times: 1.0x, 0.8x, 1.0x', loopStopAria: 'Stop repeat',
      gsearchBtn: 'Search', gsearchAria: 'Search all tabs',
      gsearchTitle: '🔍 Search everything', gsearchPh: 'Search Hanzi, pinyin or your language…',
      gsearchHint: '{n} matches across all tabs', gsearchEmpty: 'No matches — try another word.', gsearchStart: 'Type a word in Chinese, pinyin or your language to search all tabs at once.',
      gsearchGo: 'Open tab',
            tabPlaces: '🏯 China Top 30', tabCfood: '🥟 C-Food 30', tabReview: '🔁 Review', tabReviewN: '🔁 Review ({n})',
      placesTitle: 'China Top 30 — must-see places', placesSub: '30 iconic places across the mainland, Hong Kong, Macau and Taiwan. 4-language summaries, transport and ticket tips, and a local phrase to say on the spot.',
      placesCount: '{n} places', placesCountOne: '1 place', placesPhraseTag: 'SAY THIS', placesTipTag: 'TIP',
      cfoodTitle: 'C-Food 30 — what to order and how to ask', cfoodSub: '30 dishes and drinks with a 4-language intro, an order phrase, a spice-level meter and cilantro / peanut allergy check sentences.',
      cfoodCount: '{n} foods', cfoodCountOne: '1 food', cfoodOrderTag: 'ORDER', cfoodCheckTag: 'CHECK', cfoodTipTag: 'TOPPING', cfoodSpice: 'Spice',
      spice0: 'Not spicy', spice1: 'Mild', spice2: 'Spicy', spice3: 'Very spicy',
      revTitle: '🔁 Review Notebook — spaced repetition', revSub: 'Anything you miss in the Quiz or the Vibe Lab is saved here automatically, or tap 🔁 on any card. Review at 1 · 3 · 7 · 14 days: get it right to move up a box; miss it and it resets to 1 day.',
      revToday: 'Due today: {n}', revToday0: 'Nothing due today — nice work! 🎉',
      revEmpty: 'Your review notebook is empty. Miss a quiz question or tap 🔁 on any card to start.',
      revAdd: '🔁 Review', revAdded: 'Added to your review notebook 🔁', revRemoved: 'Removed from review',
      revReveal: 'Show meaning', revKnew: '✅ Got it', revForgot: '❌ Forgot', revNext: 'Next card →', revDone: 'Round complete! 🎉',
      revBox: 'Box {n}/4 · next in {d} day(s)', revAllDone: 'All due cards reviewed. Come back tomorrow!', revStart: 'Start review',
      vibeSegLab: '🌡️ Lab Quiz', labTitle: '🌡️ Vibe Lab Quiz — pick the right temperature', labSub: 'Read the scene, then choose the sentence with the right social temperature: casual · polite · formal. Wrong answers explain why and go straight to your Review Notebook.',
      labPrompt: 'Say it at this temperature: {lv}', labQof: 'Question {i} / {n}', labCorrect: 'Correct! 🎉', labWrong: 'Not quite — the right answer is highlighted.',
      labWhy: 'Why: {note}', labResultTitle: 'Lab Quiz complete!', labScore: '{s} / {n} correct', labAgain: 'Play again', labNext: 'Next →', labSeeResult: 'See result →', labStart: 'Start Lab Quiz', labNeed: 'Correct answer: {zh}',
      gsPlaces: '🏯 Places', gsCfood: '🥟 C-Food',
    },
    ko: {
      wpText: 'cn.malpop.com · v2.0',
      langAria: '학습 언어',
      streakOne: '🔥 1일 연속', streakMany: '🔥 {n}일 연속',
      heroTitle: '진짜 중국어를,<br>한 음씩.',
      heroSub: '성조 5개 + 음절 40 · 단어 {voc}개 · 패턴 {pat}개 · 말투 {vb} · 리즈 {rz} · 생존 회화 {surv}문장 · 지역 비교 {dial} · 교과서 vs 현실 {tb} · 중국 명소 {pl} · 중화 음식 {cf} · 🔁 SRS',
      phonTitle: '병음', phonSample: '‘nǐ hǎo’ 표기',
      tabPinyin: '🔤 성조·병음', tabPatterns: '🧩 패턴 ({pat})', tabSurvival: '🧳 생존 회화 ({surv})', tabDialects: '🌏 지역 비교 ({dial})', tabTextbook: '📚 교과서 vs 현실 ({tb})', tabQuiz: '🎮 퀴즈 · 5단계',
      tabAria: '모드',
      pyTitle: '성조·병음 — 성조 5개 + 음절 40',
      pySub: '성조 곡선이나 음절 타일을 탭하면 발음이 들려요. 예시 단어와 발음 요령이 담긴 5개 성조 + 필수 음절 40개.',
      pyPillAll: '전체 · 45', pyPillTones: '성조 · 5', pyPillSyl: '음절 · 40',
      pyToneSecTitle: '5개 성조', pySylSecTitle: '필수 음절 40',
      pyToneLabel: '{n}성', pyToneNeutral: '경성', pyPitch: '음높이 {p}',
      pySound: '병음', pySample: '예시 단어', pyTip: '발음 요령',
      pyListen: '듣기', pySlow: '느리게 0.8x', pyWord: '단어 듣기',
      pyFoot: '요령: 중국어는 성조 언어예요 — 같은 음절 ma도 성조에 따라 엄마·마비·말·꾸짖다가 돼요. 먼저 4개 성조를 익히면 음절이 살아나요.',
      patTitle: '핵심 패턴 — {pat}개 공식',
      patSub: '입문 {patB} · 여행·일상 {patT} · 공손·자연 {patD}. 빈칸만 바꿔 말해 보세요 — 패턴마다 바로 쓰는 예문 두 개가 함께 있어요.',
      patPillAll: '전체 · {n}', patSearch: '패턴·병음·한국어로 검색…',
      patCount: '{n}개 패턴', patCountOne: '1개 패턴',
      patSlotTag: '빈칸', patNuanceTag: '뉘앙스',
      patAllDesc: '세 레벨을 한 목록에 — 레벨로 거르거나 중국어·병음·내 언어로 검색하세요.',
      patEmptySearch: '검색 결과가 없어요. 다른 단어로 찾아보세요.',
      proNotePatterns: 'PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열려요. SAMPLE {patS}개는 지금 열려 있어요.',
      survTitle: '여행 생존 회화 — {surv}문장',
      survSub: '실생활 8가지 상황 × 125문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서.',
      survAll: '전체 · {n}', survSaved: '⭐ 저장 · {n}', survSearch: '중국어·병음·한국어로 검색…', survClear: '검색 지우기',
      survCount: '{n}문장', survCountOne: '1문장',
      metaHint: 'SAMPLE {s} · PRO {p} · 🔊를 누르면 들려요',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTE', vibeTag: 'VIBE',
      listen: '듣기 1.0x', slow: '느리게 0.8x',
      survLock: '🔒 MalPop Pro로 잠금 해제',
      survSavedOn: '저장했어요 ⭐', survSavedOff: '저장을 취소했어요',
      survEmptySearch: '검색 결과가 없어요. 다른 단어로 찾아보세요.',
      survEmptySaved: '저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기에 모여요.',
      survEmptyCat: '이 카테고리에는 아직 문장이 없어요.',
      survMore: '더 보기 · {n}개 남음',
      starAria: '문장 저장', starAriaOn: '저장 취소',
      catAllDesc: '모든 카테고리를 한 목록에 — 상황별 필터나 내 언어로 검색해 보세요.',
      catSavedDesc: '⭐ 저장한 문장은 이 기기에만 보관돼요(localStorage).',
      dialTitle: '본토 vs 대만 · 지역 비교 — {dial}가지',
      dialSub: '본토 vs 대만 · 광둥어 · 상하이어 · 베이징 말 · 쓰촨어 · 둥베이 말. 같은 뜻, 완전히 다른 분위기.',
      dialAll: '전체 · {n}', dialMeaning: '뜻',
      dialEmpty: '이 지역의 비교가 아직 없어요.',
      textbookTitle: '교과서 vs 현실 중국어 — {tb}장',
      textbookSub: '교과서가 가르치는 말… 그리고 중국인이 실제로 하는 말. 모든 문장은 오리지널이에요.',
      textbookTextbook: '교과서', textbookReal: '현실',
      quizTitle: '5단계 생존 퀴즈',
      quizSub: '5개 레벨, 각 8문제: 성조·병음 → 주문·결제 → 택시·호텔 → 본토 vs 대만 → 교과서 vs 현실. 바로 채점하고 결과 카드를 공유해요.',
      quizLvBadge: 'LV {n}',
      quizLv1Name: '성조·병음', quizLv2Name: '주문·결제', quizLv3Name: '교통·호텔', quizLv4Name: '본토 vs 대만', quizLv5Name: '교과서 vs 현실',
      quizLv1Desc: '8문제 · 성조와 병음 음절 맞히기', quizLv2Desc: '8문제 · 음식 주문과 QR 결제', quizLv3Desc: '8문제 · 택시·지하철·호텔', quizLv4Desc: '8문제 · 대만 표현의 뜻은?', quizLv5Desc: '8문제 · 현실에서 뭐라고 말할까?',
      quizStart: '시작', quizBest: '최고 {s}/{n}', quizNoBest: '아직 안 풀었어요',
      quizBack: '레벨 목록으로', quizQof: '{i} / {n}', quizScore: '점수 {s}',
      quizPromptTone: '이 음절은 몇 성일까요?', quizPromptPinyin: '이 음절은 무슨 뜻일까요?', quizPromptMeaning: '이 표현은 무슨 뜻일까요?', quizPromptPhrase: '이 상황에서 쓰는 표현은?', quizPromptTw: '이 대만 표현의 뜻은?', quizPromptTextbook: '중국인은 현실에서 뭐라고 할까요?',
      tone1: '1성', tone2: '2성', tone3: '3성', tone4: '4성',
      quizCorrect: '정답! 🎉', quizWrong: '아쉬워요 — 정답을 표시했어요.',
      quizNext: '다음 →', quizSeeResult: '결과 보기 →',
      quizResultTitle: '레벨 완료!', quizResultScore: '정답 {s} / {n}',
      quizResultPerfect: '완벽해요! 현지인처럼 말하네요.', quizResultGreat: '훌륭해요 — 중국어 실력이 정말 좋아요.', quizResultGood: '잘했어요 — SAMPLE 카드를 복습하고 다시 도전해 봐요.', quizResultTry: '좋은 시작이에요 — 탭을 둘러보고 다시 도전해요.',
      quizShare: '결과 공유', quizShareCopied: '클립보드에 복사했어요!', quizPlayAgain: '다시 풀기', quizNextLevel: '다음 레벨 →', quizAllLevels: '← 전체 레벨',
      quizShareTitle: 'MalPop Chinese — 생존 퀴즈', quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: '만점 달인', quizRankGreat: '거의 만점', quizRankGood: '여행 준비 완료', quizRankLow: '새내기 탐험가',
      proTitle: 'MalPop Pro', proSub: '모든 PRO 단어, 문장, 패턴, 지역 카드, 교과서 vs 현실 카드, 말투 세트, 리즈 멘트를 열어요.',
      priceMonthly: '월간', priceMonthlySub: '언제든 해지', priceYearly: '연간', priceYearlySub: '출시 시 7일 체험 · 월 $4.17', saveBadge: '40% 할인', priceLifetime: '출시 평생권', priceLifetimeSub: '출시가 · 영구 소장',
      perMo: '/월', perYr: '/년', once: '1회',
      proCta: 'Pro는 Google Play 출시와 함께 열려요', proFine: '이 웹 미리보기는 자유롭게 둘러볼 수 있어요. 앱 출시 시 Google Play 결제로 Pro가 열립니다.',
      proNoteGeneric: 'PRO 항목은 출시 시 MalPop Pro로 열려요. SAMPLE 표시된 내용은 지금 바로 볼 수 있어요.',
      proNoteSurvival: 'PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열려요. SAMPLE {survS}개(카테고리마다 6개)는 지금 열려 있어요.',
      proNoteDialects: 'PRO 지역 카드({dial}개 중 {dialP}개)는 MalPop Pro로 열려요. SAMPLE {dialS}개(본토 vs 대만 10개, 다른 지역 각 5개)는 지금 열려 있어요.',
      proNoteTextbook: 'PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열려요. {tbS}개 SAMPLE 카드는 지금 열려 있어요.',
      qaUnlock: 'QA 미리보기: 이 기기에서 전부 잠금 해제', qaLock: 'QA 미리보기: 다시 잠금',
      proUnlockedToast: 'Pro 미리보기가 켜졌어요 — 모든 PRO 항목이 열렸어요.', proLockedToast: 'Pro 미리보기를 껐어요 — SAMPLE 제한이 돌아왔어요.',
      soonToast: 'Pro는 출시와 함께 열려요 — 지금은 SAMPLE 항목을 즐겨 주세요.',
      close: '닫기',
      footTerms: '약관: 교육용 미리보기입니다. SAMPLE 항목은 누구나 볼 수 있고 PRO 항목은 MalPop Pro로 열려요. 모든 문장은 직접 만든 오리지널 콘텐츠이며 교재·방송·출판사의 글을 복제하지 않았어요.',
      footPrivacy: '개인정보처리방침', footContact: '문의', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0',
      ttsUnsupported: '이 브라우저에서는 음성 재생이 안 돼요 — 병음을 소리 내어 읽어 보세요.',
      questTitle: '🔥 오늘의 3분 퀘스트', questAria: '오늘의 3분 퀘스트', questProgress: '{n} / 3 완료',
      questListen: '3번 듣기', questSave: '북마크 1개 저장', questQuiz: '퀴즈 1개 완료',
      questDone: '퀘스트 완료! 🎉 내일 또 만나요.',
      tabVocab: '📚 단어 ({voc})', tabVibe: '🌡️ 말투 ({vb})',
      vocTitle: '단어장 — 필수 중국어 {voc}개', vocSub: '10개 카테고리 × 400개 고빈도 단어. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐는 저장.',
      vocSearch: '중국어·병음·내 언어로 검색…', vocAll: '전체 · {n}', vocSaved: '⭐ 저장 · {n}',
      vocCount: '{n}개 단어', vocCountOne: '1개 단어', vocExLabel: '예문',
      vocEmptySearch: '검색 결과가 없어요. 다른 단어로 찾아보세요.', vocEmptySaved: '저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기에 모여요.', vocEmptyCat: '이 카테고리에는 아직 단어가 없어요.',
      proNoteVocab: 'PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열려요. SAMPLE {vocS}개는 지금 열려 있어요.',
      vibeTitle: '말투 슬라이더 — {vb}개 3단계 세트', vibeSub: '한 상황을 세 가지 온도로: 구어 → 정중 → 격식. 슬라이더를 움직이며 차이를 들어 보세요.',
      vibeSegAria: '말투 섹션', vibeSegSlider: '🌡️ 슬라이더 · {vb}', vibeSegRizz: '💘 리즈 · {rz}',
      vibeCount: '{n}개 상황', vibeCountOne: '1개 상황', vibeEmpty: '이 카테고리에는 아직 상황이 없어요.',
      vibeLvCasual: 'Lv 1 · 구어', vibeLvPolite: 'Lv 2 · 정중', vibeLvFormal: 'Lv 3 · 격식',
      vibeLvCasualSub: '친구·구어', vibeLvPoliteSub: '정중·여행', vibeLvFormalSub: '격식·비즈니스',
      vibeSliderAria: '말투 온도: 구어, 정중, 격식',
      proNoteVibe: 'PRO 말투 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열려요. SAMPLE {vbS}개(카테고리마다 첫 상황)는 지금 열려 있어요.',
      rizzTitle: '💘 작업·호감 멘트 — {rz}개', rizzSub: '건전하고 세련된 칭찬과 가벼운 첫 멘트, 3가지 분위기: 귀엽고 캐주얼 · 세련된 정중함 · 중드 감성. 언제 쓰고 언제 피할지도 알려 줘요.',
      rizzAll: '전체 · {n}', rizzSaved: '⭐ 저장 · {n}', rizzCount: '{n}개 멘트', rizzCountOne: '1개 멘트', rizzTip: '사용 팁', rizzEmpty: '이 분위기에는 아직 멘트가 없어요.',
      proNoteRizz: 'PRO 멘트({rz}개 중 {rzP}개)는 MalPop Pro로 열려요. SAMPLE {rzS}개(분위기마다 2개)는 지금 열려 있어요.',
      loop3: '🔁 3회', loop3Aria: '3번 연속 듣기: 1.0x, 0.8x, 1.0x', loopStopAria: '반복 정지',
      gsearchBtn: '단어 찾기', gsearchAria: '전체 검색',
      gsearchTitle: '🔍 전체 검색', gsearchPh: '한자·병음·내 언어로 검색…',
      gsearchHint: '전체 탭에서 {n}개 찾음', gsearchEmpty: '검색 결과가 없어요 — 다른 단어로 찾아보세요.', gsearchStart: '중국어·병음·내 언어로 단어를 치면 모든 탭을 한 번에 찾아요.',
      gsearchGo: '탭 열기',
            tabPlaces: '🏯 중국 명소 30', tabCfood: '🥟 중화 음식 30', tabReview: '🔁 복습', tabReviewN: '🔁 복습 ({n})',
      placesTitle: '중국 명소 30 — 꼭 가 볼 곳', placesSub: '본토·홍콩·마카오·대만의 대표 명소 30곳. 4개 언어 소개와 교통·입장권 팁, 현지에서 바로 쓰는 한마디.',
      placesCount: '{n}곳', placesCountOne: '1곳', placesPhraseTag: '현지 한마디', placesTipTag: 'TIP',
      cfoodTitle: '중화 음식 30 — 주문하고 확인하는 법', cfoodSub: '음식·음료 30종의 4개 언어 소개, 주문 문장, 매운맛 단계, 고수·땅콩 알레르기 확인 문장.',
      cfoodCount: '{n}가지', cfoodCountOne: '1가지', cfoodOrderTag: '주문', cfoodCheckTag: '확인', cfoodTipTag: 'TOPPING', cfoodSpice: '매운맛',
      spice0: '안 매움', spice1: '순함', spice2: '매움', spice3: '아주 매움',
      revTitle: '🔁 오답 복습 노트 — 간격 반복', revSub: '퀴즈나 말투 랩 퀴즈에서 틀린 항목이 자동으로 모여요. 카드의 🔁를 눌러 직접 담을 수도 있어요. 1·3·7·14일 간격으로 복습: 맞히면 다음 단계, 틀리면 1일로 리셋.',
      revToday: '오늘 복습할 {n}개', revToday0: '오늘 복습할 항목이 없어요 — 잘하고 있어요! 🎉',
      revEmpty: '복습 노트가 비어 있어요. 퀴즈에서 틀리거나 카드의 🔁를 누르면 여기에 쌓여요.',
      revAdd: '🔁 복습', revAdded: '복습 노트에 담았어요 🔁', revRemoved: '복습에서 뺐어요',
      revReveal: '뜻 보기', revKnew: '✅ 기억남', revForgot: '❌ 헷갈려요', revNext: '다음 카드 →', revDone: '한 바퀴 끝! 🎉',
      revBox: '단계 {n}/4 · {d}일 뒤 다시', revAllDone: '오늘 복습은 다 했어요. 내일 다시 오세요!', revStart: '복습 시작',
      vibeSegLab: '🌡️ 랩 퀴즈', labTitle: '🌡️ 말투 랩 퀴즈 — 온도 고르기', labSub: '상황을 읽고 알맞은 말투 온도(친근·반말 / 정중 / 격식)의 문장을 고르세요. 틀리면 이유를 설명하고 복습 노트에 자동으로 담겨요.',
      labPrompt: '말투 온도: {lv}', labQof: '문제 {i} / {n}', labCorrect: '정답! 🎉', labWrong: '아쉬워요 — 정답을 표시했어요.',
      labWhy: '이유: {note}', labResultTitle: '랩 퀴즈 완료!', labScore: '{n}개 중 {s}개 정답', labAgain: '다시 하기', labNext: '다음 →', labSeeResult: '결과 보기 →', labStart: '랩 퀴즈 시작', labNeed: '정답: {zh}',
      gsPlaces: '🏯 명소', gsCfood: '🥟 음식',
    },
    es: {
      wpText: 'cn.malpop.com · v2.0',
      langAria: 'Idioma de estudio',
      streakOne: '🔥 Racha de 1 día', streakMany: '🔥 Racha de {n} días',
      heroTitle: 'Habla chino de verdad,<br>pop a pop.',
      heroSub: '5 tonos + 40 sílabas · {voc} vocab · {pat} patrones · {vb} vibe · {rz} rizz · {surv} supervivencia · {dial} regional · {tb} libro vs realidad · {pl} China Top 30 · {cf} C-Food 30 · 🔁 SRS',
      phonTitle: 'Pinyin', phonSample: 'estilo «nǐ hǎo»',
      tabPinyin: '🔤 Pinyin y tonos', tabPatterns: '🧩 Patrones ({pat})', tabSurvival: '🧳 Supervivencia ({surv})', tabDialects: '🌏 Regional ({dial})', tabTextbook: '📚 Libro vs real ({tb})', tabQuiz: '🎮 Quiz · 5 NV',
      tabAria: 'Modos',
      pyTitle: 'Pinyin y tonos — 5 tonos + 40 sílabas',
      pySub: 'Toca una curva de tono o una sílaba para oírla. Cinco tonos con palabras de ejemplo y consejos, más 40 sílabas esenciales del mandarín.',
      pyPillAll: 'Todo · 45', pyPillTones: 'Tonos · 5', pyPillSyl: 'Sílabas · 40',
      pyToneSecTitle: 'Los 5 tonos', pySylSecTitle: '40 sílabas esenciales',
      pyToneLabel: 'Tono {n}', pyToneNeutral: 'Tono neutro', pyPitch: 'Altura {p}',
      pySound: 'Pinyin', pySample: 'Palabra de ejemplo', pyTip: 'Consejo de pronunciación',
      pyListen: 'Escuchar', pySlow: 'Lento 0.8x', pyWord: 'Oír palabra',
      pyFoot: 'Consejo: el chino es una lengua tonal — la misma sílaba «ma» puede significar mamá, entumecido, caballo o regañar según el tono. Aprende primero los 4 tonos y las sílabas cobran vida.',
      patTitle: 'Patrones clave — {pat} fórmulas',
      patSub: 'Principiante {patB} · Viaje/día a día {patT} · Cortés/natural {patD}. Cambia los huecos y habla: cada patrón trae dos ejemplos listos para usar.',
      patPillAll: 'Todos · {n}', patSearch: 'Busca patrones, pinyin o español…',
      patCount: '{n} patrones', patCountOne: '1 patrón',
      patSlotTag: 'HUECO', patNuanceTag: 'MATIZ',
      patAllDesc: 'Los tres niveles en una lista: filtra por nivel o busca en chino, pinyin o tu idioma.',
      patEmptySearch: 'Ningún patrón coincide con tu búsqueda. Prueba otra palabra.',
      proNotePatterns: 'Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} SAMPLE ya están abiertos.',
      survTitle: 'Supervivencia viajera — {surv} frases', survSub: '8 situaciones reales × 125 frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar.',
      survAll: 'Todas · {n}', survSaved: '⭐ Guardadas · {n}', survSearch: 'Busca en chino, pinyin o español…', survClear: 'Borrar búsqueda',
      survCount: '{n} frases', survCountOne: '1 frase',
      metaHint: '{s} SAMPLE · {p} PRO · toca 🔊 para oírlo',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTA', vibeTag: 'VIBRA',
      listen: 'Escuchar 1.0x', slow: 'Lento 0.8x',
      survLock: '🔒 Desbloquear con MalPop Pro',
      survSavedOn: 'Guardada en tu lista ⭐', survSavedOff: 'Quitada de guardadas',
      survEmptySearch: 'Ninguna frase coincide con tu búsqueda. Prueba otra palabra.',
      survEmptySaved: 'Aún no tienes frases guardadas: toca ⭐ en cualquier frase.',
      survEmptyCat: 'Todavía no hay frases en esta categoría.',
      survMore: 'Ver más · quedan {n}',
      starAria: 'Guardar frase', starAriaOn: 'Quitar de guardadas',
      catAllDesc: 'Todas las categorías en una lista: filtra por situación o busca en tu idioma.',
      catSavedDesc: 'Tus frases marcadas se quedan en este dispositivo (localStorage).',
      dialTitle: 'China continental vs Taiwán y regional — {dial} comparaciones',
      dialSub: 'China continental vs Taiwán · cantonés · shanghainés · Pekín · sichuanés · dongbei. Mismo significado, otra vibra.',
      dialAll: 'Todos · {n}', dialMeaning: 'Significado',
      dialEmpty: 'Aún no hay comparaciones en esta región.',
      textbookTitle: 'Libro vs chino real — {tb} tarjetas',
      textbookSub: 'Lo que enseña el libro… y lo que dicen de verdad los chinos. Frases originales.',
      textbookTextbook: 'Libro', textbookReal: 'Vida real',
      quizTitle: 'Quiz de supervivencia en 5 niveles',
      quizSub: 'Cinco niveles, ocho preguntas cada uno: Tonos y pinyin → Pedir y pagar → Transporte y hotel → China continental vs Taiwán → Libro vs realidad. Corrección al instante y tarjeta de resultado para compartir.',
      quizLvBadge: 'NV {n}',
      quizLv1Name: 'Tonos y pinyin', quizLv2Name: 'Pedir y pagar', quizLv3Name: 'Transporte y hotel', quizLv4Name: 'China continental vs Taiwán', quizLv5Name: 'Libro vs realidad',
      quizLv1Desc: '8 preguntas · tonos y sílabas de pinyin', quizLv2Desc: '8 preguntas · pedir comida y pagar con QR', quizLv3Desc: '8 preguntas · taxi, metro y hotel', quizLv4Desc: '8 preguntas · ¿qué significa esa palabra de Taiwán?', quizLv5Desc: '8 preguntas · ¿qué diría una persona real?',
      quizStart: 'Empezar', quizBest: 'Mejor {s}/{n}', quizNoBest: 'Sin jugar aún',
      quizBack: 'Volver a niveles', quizQof: '{i} / {n}', quizScore: 'Puntos {s}',
      quizPromptTone: '¿Qué tono es este?', quizPromptPinyin: '¿Qué significa esta sílaba?', quizPromptMeaning: '¿Qué significa esta frase?', quizPromptPhrase: '¿Qué frase usas aquí?', quizPromptTw: '¿Qué significa esta frase de Taiwán?', quizPromptTextbook: '¿Qué diría una persona china de verdad?',
      tone1: '1.er tono', tone2: '2.º tono', tone3: '3.er tono', tone4: '4.º tono',
      quizCorrect: '¡Correcto! 🎉', quizWrong: 'Casi — te marcamos la respuesta correcta.',
      quizNext: 'Siguiente →', quizSeeResult: 'Ver resultado →',
      quizResultTitle: '¡Nivel completado!', quizResultScore: '{s} / {n} correctas',
      quizResultPerfect: '¡Perfecto! Hablas como un local.', quizResultGreat: 'Excelente, dominas tu chino.', quizResultGood: 'Buen trabajo: repasa las tarjetas SAMPLE y vuelve a intentarlo.', quizResultTry: 'Buen inicio: explora la pestaña y vuelve con más fuerza.',
      quizShare: 'Compartir resultado', quizShareCopied: '¡Copiado al portapapeles!', quizPlayAgain: 'Jugar otra vez', quizNextLevel: 'Siguiente nivel →', quizAllLevels: '← Todos los niveles',
      quizShareTitle: 'MalPop Chinese — Quiz de supervivencia', quizShareLine: '{lv} {name}: {s}/{n}',
      quizRankPerfect: 'Puntuación perfecta', quizRankGreat: 'Casi perfecto', quizRankGood: 'Listo para viajar', quizRankLow: 'Explorador novato',
      proTitle: 'MalPop Pro', proSub: 'Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, trío de vibe y frase de rizz PRO.',
      priceMonthly: 'Mensual', priceMonthlySub: 'Cancela cuando quieras', priceYearly: 'Anual', priceYearlySub: 'Prueba de 7 días al lanzarse · $4.17/mes', saveBadge: 'AHORRA 40%', priceLifetime: 'Vitalicio de lanzamiento', priceLifetimeSub: 'Precio de lanzamiento · para siempre',
      perMo: '/mes', perYr: '/año', once: 'único',
      proCta: 'Pro abre con el lanzamiento en Google Play', proFine: 'Esta vista previa web es libre de explorar. Pro se desbloquea con la facturación de Google Play cuando salga la app.',
      proNoteGeneric: 'Los elementos PRO se desbloquean con MalPop Pro al lanzarse. Todo lo marcado como SAMPLE ya es tuyo.',
      proNoteSurvival: 'Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 6 por categoría — ya están abiertas.',
      proNoteDialects: 'Las tarjetas regionales PRO ({dialP} de {dial}) se desbloquean con MalPop Pro. {dialS} SAMPLE — 10 de China continental vs Taiwán y 5 en cada otra región — ya están abiertas.',
      proNoteTextbook: 'Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} SAMPLE ya están abiertas.',
      qaUnlock: 'Vista previa QA: desbloquear todo en este dispositivo', qaLock: 'Vista previa QA: bloquear de nuevo',
      proUnlockedToast: 'Vista previa Pro activada: todo el contenido PRO está abierto.', proLockedToast: 'Vista previa Pro desactivada: vuelven los límites SAMPLE.',
      soonToast: 'Pro abre en el lanzamiento: disfruta por ahora de los elementos SAMPLE.',
      close: 'Cerrar',
      footTerms: 'Términos: vista previa educativa. Los elementos SAMPLE son de acceso libre; los PRO se desbloquean con MalPop Pro. Todas las frases son contenido original, no copiado de libros, programas ni editoriales.',
      footPrivacy: 'Política de privacidad', footContact: 'Contacto', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0',
      ttsUnsupported: 'La voz no está disponible en este navegador: lee el pinyin en voz alta.',
      questTitle: '🔥 Misión diaria de 3 min', questAria: 'Misión diaria de 3 minutos', questProgress: '{n} / 3 hechas',
      questListen: 'Escuchar 3 veces', questSave: 'Guardar 1 favorito', questQuiz: 'Completar 1 quiz',
      questDone: '¡Misión completada! 🎉 Vuelve mañana.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})',
      vocTitle: 'Vocab — {voc} palabras esenciales', vocSub: '10 categorías × 400 palabras frecuentes. Toca 🔊 para oír la palabra y la frase de ejemplo a 1.0x o 0.8x. ⭐ guarda para después.',
      vocSearch: 'Busca en chino, pinyin o tu idioma…', vocAll: 'Todas · {n}', vocSaved: '⭐ Guardadas · {n}',
      vocCount: '{n} palabras', vocCountOne: '1 palabra', vocExLabel: 'EJEMPLO',
      vocEmptySearch: 'Ninguna palabra coincide con tu búsqueda. Prueba otra.', vocEmptySaved: 'Aún no tienes palabras guardadas: toca ⭐ en cualquier palabra.', vocEmptyCat: 'Todavía no hay palabras en esta categoría.',
      proNoteVocab: 'Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE ya están abiertas.',
      vibeTitle: 'Vibe Slider — {vb} tríos de cortesía', vibeSub: 'Una situación en tres temperaturas sociales: informal → cortés → formal. Desliza y escucha la diferencia.',
      vibeSegAria: 'Sección vibe', vibeSegSlider: '🌡️ Deslizador · {vb}', vibeSegRizz: '💘 Rizz · {rz}',
      vibeCount: '{n} situaciones', vibeCountOne: '1 situación', vibeEmpty: 'Aún no hay situaciones en esta categoría.',
      vibeLvCasual: 'Nv 1 · Informal', vibeLvPolite: 'Nv 2 · Cortés', vibeLvFormal: 'Nv 3 · Formal',
      vibeLvCasualSub: 'amigos · hablado', vibeLvPoliteSub: 'cortés · viaje', vibeLvFormalSub: 'formal · negocios',
      vibeSliderAria: 'Nivel de cortesía: informal, cortés o formal',
      proNoteVibe: 'Los tríos PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} SAMPLE — el primero de cada categoría — ya están abiertos.',
      rizzTitle: '💘 Coqueteo y cumplidos — {rz} frases', rizzSub: 'Cumplidos y aperturas juguetonas, aptas para todo público, en 3 vibraciones: Tierno / Casual · Elegante / Cortés · Estilo C-drama. Cada tarjeta dice cuándo usarla… y cuándo no.',
      rizzAll: 'Todas · {n}', rizzSaved: '⭐ Guardadas · {n}', rizzCount: '{n} frases', rizzCountOne: '1 frase', rizzTip: 'CUÁNDO USARLO', rizzEmpty: 'Aún no hay frases en esta vibra.',
      proNoteRizz: 'Las frases PRO ({rzP} de {rz}) se desbloquean con MalPop Pro. {rzS} SAMPLE — 2 por vibra — ya están abiertas.',
      loop3: '🔁 3x', loop3Aria: 'Reproducir 3 veces: 1.0x, 0.8x, 1.0x', loopStopAria: 'Detener repetición',
      gsearchBtn: 'Buscar', gsearchAria: 'Buscar en todas las pestañas',
      gsearchTitle: '🔍 Buscar en todo', gsearchPh: 'Busca hanzi, pinyin o tu idioma…',
      gsearchHint: '{n} resultados en todas las pestañas', gsearchEmpty: 'Sin resultados: prueba otra palabra.', gsearchStart: 'Escribe una palabra en chino, pinyin o tu idioma para buscar en todas las pestañas a la vez.',
      gsearchGo: 'Abrir pestaña',
            tabPlaces: '🏯 China Top 30', tabCfood: '🥟 C-Food 30', tabReview: '🔁 Repaso', tabReviewN: '🔁 Repaso ({n})',
      placesTitle: 'China Top 30 — lugares imprescindibles', placesSub: '30 lugares icónicos del continente, Hong Kong, Macao y Taiwán. Resúmenes en 4 idiomas, consejos de transporte y entradas, y una frase local.',
      placesCount: '{n} lugares', placesCountOne: '1 lugar', placesPhraseTag: 'DI ESTO', placesTipTag: 'CONSEJO',
      cfoodTitle: 'C-Food 30 — qué pedir y cómo comprobar', cfoodSub: '30 platos y bebidas con introducción en 4 idiomas, frase para pedir, medidor de picante y frases para comprobar cilantro o cacahuetes.',
      cfoodCount: '{n} platos', cfoodCountOne: '1 plato', cfoodOrderTag: 'PEDIR', cfoodCheckTag: 'COMPROBAR', cfoodTipTag: 'TOPPING', cfoodSpice: 'Picante',
      spice0: 'No pica', spice1: 'Suave', spice2: 'Picante', spice3: 'Muy picante',
      revTitle: '🔁 Cuaderno de repaso — repetición espaciada', revSub: 'Lo que falles en el Quiz o en el Vibe Lab se guarda aquí automáticamente, o pulsa 🔁 en cualquier tarjeta. Repasa a 1 · 3 · 7 · 14 días: si aciertas subes de caja; si fallas, vuelve a 1 día.',
      revToday: 'Para repasar hoy: {n}', revToday0: 'Hoy no hay nada que repasar — ¡bien hecho! 🎉',
      revEmpty: 'Tu cuaderno está vacío. Falla una pregunta o pulsa 🔁 en una tarjeta para empezar.',
      revAdd: '🔁 Repaso', revAdded: 'Añadido a tu cuaderno de repaso 🔁', revRemoved: 'Quitado del repaso',
      revReveal: 'Ver significado', revKnew: '✅ Lo sabía', revForgot: '❌ Lo olvidé', revNext: 'Siguiente tarjeta →', revDone: '¡Ronda completa! 🎉',
      revBox: 'Caja {n}/4 · en {d} día(s)', revAllDone: 'Repaso terminado por hoy. ¡Vuelve mañana!', revStart: 'Empezar repaso',
      vibeSegLab: '🌡️ Lab Quiz', labTitle: '🌡️ Vibe Lab Quiz — elige la temperatura', labSub: 'Lee la escena y elige la frase con la temperatura social correcta: informal · educado · formal. Si fallas, verás por qué y se guardará en tu cuaderno de repaso.',
      labPrompt: 'Dilo a esta temperatura: {lv}', labQof: 'Pregunta {i} / {n}', labCorrect: '¡Correcto! 🎉', labWrong: 'Casi — la respuesta correcta está marcada.',
      labWhy: 'Por qué: {note}', labResultTitle: '¡Lab Quiz completado!', labScore: '{s} / {n} correctas', labAgain: 'Jugar otra vez', labNext: 'Siguiente →', labSeeResult: 'Ver resultado →', labStart: 'Empezar Lab Quiz', labNeed: 'Respuesta correcta: {zh}',
      gsPlaces: '🏯 Lugares', gsCfood: '🥟 Comida',
    },
    ja: {
      wpText: 'cn.malpop.com · v2.0',
      langAria: '学習言語',
      streakOne: '🔥 連続 1 日', streakMany: '🔥 連続 {n} 日',
      heroTitle: '本物の中国語を、<br>ひと口ずつ。',
      heroSub: '声調5＋音節40 · 単語{voc} · パターン{pat} · 語気{vb} · リズ{rz} · サバイバル{surv} · 地域比較{dial} · 教科書 vs リアル{tb} · 中国名所{pl} · 中華グルメ{cf} · 🔁 SRS',
      phonTitle: 'ピンイン', phonSample: '「nǐ hǎo」表記',
      tabPinyin: '🔤 声調・ピンイン', tabPatterns: '🧩 パターン ({pat})', tabSurvival: '🧳 サバイバル ({surv})', tabDialects: '🌏 地域比較 ({dial})', tabTextbook: '📚 教科書 vs リアル ({tb})', tabQuiz: '🎮 クイズ · 5 LV',
      tabAria: 'モード',
      pyTitle: '声調・ピンイン — 声調5＋音節40',
      pySub: '声調のカーブか音節タイルをタップすると発音が聞こえます。例語とコツ付きの5声調＋必須音節40。',
      pyPillAll: 'すべて · 45', pyPillTones: '声調 · 5', pyPillSyl: '音節 · 40',
      pyToneSecTitle: '5つの声調', pySylSecTitle: '必須音節40',
      pyToneLabel: '第{n}声', pyToneNeutral: '軽声', pyPitch: '高さ {p}',
      pySound: 'ピンイン', pySample: '例語', pyTip: '発音のコツ',
      pyListen: '聞く', pySlow: 'ゆっくり 0.8x', pyWord: '例語を聞く',
      pyFoot: 'コツ：中国語は声調言語 — 同じ音節「ma」でも声調しだいで「お母さん・しびれる・馬・叱る」になります。まず4声調を覚えると音節が生きてきます。',
      patTitle: 'コアパターン — {pat}の公式',
      patSub: '入門{patB} · 旅行・日常{patT} · 丁寧・自然{patD}。空欄を入れ替えるだけ — 各パターンにすぐ使える例文が2つ付いています。',
      patPillAll: 'すべて · {n}', patSearch: 'パターン・ピンイン・日本語で検索…',
      patCount: '{n} パターン', patCountOne: '1 パターン',
      patSlotTag: '空欄', patNuanceTag: 'ニュアンス',
      patAllDesc: '3レベルを1つのリストに — レベルで絞り込み、中国語・ピンイン・日本語で検索できます。',
      patEmptySearch: '検索に合うパターンがありません。別の言葉で試してください。',
      proNotePatterns: 'PRO パターン（{pat}中{patP}）は MalPop Pro で開放。SAMPLE {patS} は今すぐ見られます。',
      survTitle: '旅行サバイバル — {surv}フレーズ', survSub: '8つの実場面 × 125フレーズ。🔊で聞く、🐢でゆっくり、⭐で保存。',
      survAll: 'すべて · {n}', survSaved: '⭐ 保存 · {n}', survSearch: '中国語・ピンイン・日本語で検索…', survClear: '検索をクリア',
      survCount: '{n} フレーズ', survCountOne: '1 フレーズ',
      metaHint: 'SAMPLE {s} · PRO {p} · 🔊で聞けます',
      sample: 'SAMPLE', pro: 'PRO',
      tipTag: 'TIP', noteTag: 'NOTE', vibeTag: 'ニュアンス',
      listen: '聞く 1.0x', slow: 'ゆっくり 0.8x',
      survLock: '🔒 MalPop Pro で解禁',
      survSavedOn: 'リストに保存しました ⭐', survSavedOff: '保存を解除しました',
      survEmptySearch: '検索に合うフレーズがありません。別の言葉で試してください。',
      survEmptySaved: '保存したフレーズはまだありません — ⭐を押すとここに集まります。',
      survEmptyCat: 'このカテゴリにはまだフレーズがありません。',
      survMore: 'もっと見る · 残り {n}',
      starAria: 'フレーズを保存', starAriaOn: '保存を解除',
      catAllDesc: '全カテゴリを1つのリストに — 場面で絞り込み、あなたの言語で検索できます。',
      catSavedDesc: '⭐ 保存したフレーズはこの端末だけに残ります（localStorage）。',
      dialTitle: '中国本土 vs 台湾・地域比較 — {dial}組',
      dialSub: '中国本土 vs 台湾 · 広東語 · 上海語 · 北京弁 · 四川語 · 東北弁。同じ意味、まったく違うニュアンス。',
      dialAll: 'すべて · {n}', dialMeaning: '意味',
      dialEmpty: 'この地域の比較はまだありません。',
      textbookTitle: '教科書 vs リアル中国語 — {tb}カード',
      textbookSub: '教科書が教える言い方…そして中国人が実際に言う言葉。すべてオリジナルです。',
      textbookTextbook: '教科書', textbookReal: 'リアル',
      quizTitle: '5級サバイバルクイズ',
      quizSub: '5レベル、各8問：声調・ピンイン → 注文と支払い → 交通とホテル → 中国本土 vs 台湾 → 教科書 vs リアル。即時採点と共有できる結果カード付き。',
      quizLvBadge: 'LV {n}',
      quizLv1Name: '声調・ピンイン', quizLv2Name: '注文と支払い', quizLv3Name: '交通とホテル', quizLv4Name: '中国本土 vs 台湾', quizLv5Name: '教科書 vs リアル',
      quizLv1Desc: '8問 · 声調とピンイン音節', quizLv2Desc: '8問 · 料理の注文とQR決済', quizLv3Desc: '8問 · タクシー・地下鉄・ホテル', quizLv4Desc: '8問 · この台湾の言葉の意味は？', quizLv5Desc: '8問 · リアルでは何と言う？',
      quizStart: 'スタート', quizBest: '最高 {s}/{n}', quizNoBest: 'まだ未挑戦',
      quizBack: 'レベル一覧へ', quizQof: '{i} / {n}', quizScore: '得点 {s}',
      quizPromptTone: 'この音節は何声ですか？', quizPromptPinyin: 'この音節は何という意味？', quizPromptMeaning: 'このフレーズはどういう意味？', quizPromptPhrase: 'この場面で使うフレーズは？', quizPromptTw: 'この台湾の言い方はどういう意味？', quizPromptTextbook: 'リアルな中国人は何と言う？',
      tone1: '第1声', tone2: '第2声', tone3: '第3声', tone4: '第4声',
      quizCorrect: '正解！🎉', quizWrong: '惜しい — 正解を表示しました。',
      quizNext: '次へ →', quizSeeResult: '結果を見る →',
      quizResultTitle: 'レベルクリア！', quizResultScore: '{s} / {n} 正解',
      quizResultPerfect: '完璧！現地の人みたいです。', quizResultGreat: 'すばらしい — 中国語がしっかり身についています。', quizResultGood: 'いい調子 — SAMPLEカードを見直して再挑戦。', quizResultTry: 'いいスタート — タブを見てからまた挑戦しましょう。',
      quizShare: '結果を共有', quizShareCopied: 'クリップボードにコピーしました！', quizPlayAgain: 'もう一度', quizNextLevel: '次のレベル →', quizAllLevels: '← 全レベル',
      quizShareTitle: 'MalPop Chinese — サバイバルクイズ', quizShareLine: '{lv} {name}：{s}/{n}',
      quizRankPerfect: '満点マスター', quizRankGreat: 'ほぼ完璧', quizRankGood: '旅行準備OK', quizRankLow: '見習い冒険家',
      proTitle: 'MalPop Pro', proSub: 'すべてのPRO単語、フレーズ、パターン、地域カード、教科書vsリアルカード、語気セット、リズを解禁。',
      priceMonthly: '月額', priceMonthlySub: 'いつでも解約可', priceYearly: '年額', priceYearlySub: 'リリース時7日間トライアル · 月$4.17', saveBadge: '40% オフ', priceLifetime: 'リリース版 生涯プラン', priceLifetimeSub: 'リリース価格 · ずっと使える',
      perMo: '/月', perYr: '/年', once: '一回',
      proCta: 'Pro は Google Play リリース時に開放', proFine: 'このウェブプレビューは自由に閲覧できます。アプリのリリース時に Google Play 課金で Pro が開放されます。',
      proNoteGeneric: 'PRO 項目はリリース時に MalPop Pro で開放されます。SAMPLE 表示の内容は今すぐ見られます。',
      proNoteSurvival: 'PRO フレーズ（{surv}中{survP}）は MalPop Pro で開放。SAMPLE {survS}（各カテゴリ6つ）は今すぐ見られます。',
      proNoteDialects: 'PRO 地域カード（{dial}中{dialP}）は MalPop Pro で開放。SAMPLE {dialS}（本土 vs 台湾10、他の地域各5）は今すぐ見られます。',
      proNoteTextbook: 'PRO 教科書vsリアルカード（{tb}中{tbP}）は MalPop Pro で開放。{tbS}枚の SAMPLE は今すぐ見られます。',
      qaUnlock: 'QA プレビュー：この端末で全部解禁', qaLock: 'QA プレビュー：再びロック',
      proUnlockedToast: 'Pro プレビューがオン — すべての PRO 項目が解禁されました。', proLockedToast: 'Pro プレビューをオフ — SAMPLE 制限に戻りました。',
      soonToast: 'Pro はリリース時に開放 — 今は SAMPLE 項目をお楽しみください。',
      close: '閉じる',
      footTerms: '規約：教育用プレビュー。SAMPLE 項目は自由に閲覧でき、PRO 項目は MalPop Pro で開放されます。すべてのフレーズはオリジナルで、教科書・番組・出版社の文章を複製していません。',
      footPrivacy: 'プライバシーポリシー', footContact: 'お問い合わせ', footCopy: '© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0',
      ttsUnsupported: 'このブラウザでは音声再生ができません — ピンインを声に出して読んでみましょう。',
      questTitle: '🔥 今日の3分クエスト', questAria: '今日の3分クエスト', questProgress: '{n} / 3 完了',
      questListen: '3回聞く', questSave: 'ブックマーク1件保存', questQuiz: 'クイズ1回完了',
      questDone: 'クエスト完了！🎉 また明日。',
      tabVocab: '📚 単語 ({voc})', tabVibe: '🌡️ 語気 ({vb})',
      vocTitle: '単語帳 — 必須中国語 {voc}語', vocSub: '10カテゴリ × 400個の頻出単語。🔊で単語を聞き、例文を1.0x・0.8xで。⭐で保存。',
      vocSearch: '中国語・ピンイン・日本語で検索…', vocAll: 'すべて · {n}', vocSaved: '⭐ 保存 · {n}',
      vocCount: '{n} 単語', vocCountOne: '1 単語', vocExLabel: '例文',
      vocEmptySearch: '検索に合う単語がありません。別の言葉で試してください。', vocEmptySaved: '保存した単語はまだありません — ⭐を押すとここに集まります。', vocEmptyCat: 'このカテゴリにはまだ単語がありません。',
      proNoteVocab: 'PRO 単語（{voc}中{vocP}）は MalPop Pro で開放。SAMPLE {vocS} は今すぐ見られます。',
      vibeTitle: '語気スライダー — {vb}組の丁寧度', vibeSub: '同じ場面を3つの温度で：口語 → 丁寧 → フォーマル。スライダーを動かして違いを聞いてみましょう。',
      vibeSegAria: '語気セクション', vibeSegSlider: '🌡️ スライダー · {vb}', vibeSegRizz: '💘 リズ · {rz}',
      vibeCount: '{n} シーン', vibeCountOne: '1 シーン', vibeEmpty: 'このカテゴリにはまだシーンがありません。',
      vibeLvCasual: 'Lv 1 · 口語', vibeLvPolite: 'Lv 2 · 丁寧', vibeLvFormal: 'Lv 3 · フォーマル',
      vibeLvCasualSub: '友人・話し言葉', vibeLvPoliteSub: '丁寧・旅行', vibeLvFormalSub: '正式・ビジネス',
      vibeSliderAria: '丁寧度：口語、丁寧、フォーマル',
      proNoteVibe: 'PRO 語気セット（{vb}中{vbP}）は MalPop Pro で開放。SAMPLE {vbS}（各カテゴリの最初）は今すぐ見られます。',
      rizzTitle: '💘 口説き・ほめ言葉 — {rz}句', rizzSub: '健全で上品なほめ言葉と気の利いた一言、3つの雰囲気：かわいくカジュアル · スマートで礼儀正しく · Cドラマ風。いつ使うか、いつ控えるかも教えてくれます。',
      rizzAll: 'すべて · {n}', rizzSaved: '⭐ 保存 · {n}', rizzCount: '{n} 句', rizzCountOne: '1 句', rizzTip: '使うとき', rizzEmpty: 'この雰囲気にはまだフレーズがありません。',
      proNoteRizz: 'PRO リズ（{rz}中{rzP}）は MalPop Pro で開放。SAMPLE {rzS}（各雰囲気2つ）は今すぐ見られます。',
      loop3: '🔁 3回', loop3Aria: '3回連続で再生：1.0x、0.8x、1.0x', loopStopAria: 'リピート停止',
      gsearchBtn: '検索', gsearchAria: '全体検索',
      gsearchTitle: '🔍 全体検索', gsearchPh: '漢字・ピンイン・日本語で検索…',
      gsearchHint: '全タブから {n} 件', gsearchEmpty: '見つかりません — 別の言葉で試してください。', gsearchStart: '中国語・ピンイン・日本語で入力すると、全タブをまとめて検索します。',
      gsearchGo: 'タブを開く',
            tabPlaces: '🏯 中国名所30', tabCfood: '🥟 中華グルメ30', tabReview: '🔁 復習', tabReviewN: '🔁 復習 ({n})',
      placesTitle: '中国名所30 — 必見スポット', placesSub: '本土・香港・マカオ・台湾の代表的な30か所。4言語の紹介と交通・チケットのヒント、現地でそのまま使える一言。',
      placesCount: '{n}か所', placesCountOne: '1か所', placesPhraseTag: 'ひとこと', placesTipTag: 'ヒント',
      cfoodTitle: '中華グルメ30 — 注文と確認のしかた', cfoodSub: '料理・飲み物30種の4言語紹介、注文フレーズ、辛さレベル、パクチー・ピーナッツのアレルギー確認文。',
      cfoodCount: '{n}品', cfoodCountOne: '1品', cfoodOrderTag: '注文', cfoodCheckTag: '確認', cfoodTipTag: 'トッピング', cfoodSpice: '辛さ',
      spice0: '辛くない', spice1: 'マイルド', spice2: '辛い', spice3: 'とても辛い',
      revTitle: '🔁 復習ノート — 間隔反復', revSub: 'クイズや Vibe Lab で間違えた項目が自動でたまります。カードの 🔁 からも追加できます。1・3・7・14日の間隔で復習：正解で次の段階へ、間違えると1日にリセット。',
      revToday: '今日の復習：{n}件', revToday0: '今日の復習はありません — お見事！🎉',
      revEmpty: '復習ノートは空です。クイズで間違えるか、カードの 🔁 を押すとたまります。',
      revAdd: '🔁 復習', revAdded: '復習ノートに追加しました 🔁', revRemoved: '復習から外しました',
      revReveal: '意味を見る', revKnew: '✅ 覚えた', revForgot: '❌ あやふや', revNext: '次のカード →', revDone: '一周完了！🎉',
      revBox: 'ステップ {n}/4 · {d}日後に再挑戦', revAllDone: '今日の復習は終わりました。また明日！', revStart: '復習を始める',
      vibeSegLab: '🌡️ ラボクイズ', labTitle: '🌡️ 語気ラボクイズ — 温度を選ぶ', labSub: '場面を読んで、正しい話し方の温度（くだけた・丁寧・フォーマル）の文を選びます。間違えると理由が出て、復習ノートに自動登録。',
      labPrompt: '話す温度：{lv}', labQof: '第 {i} / {n} 問', labCorrect: '正解！🎉', labWrong: '残念 — 正解をハイライトしました。',
      labWhy: '理由：{note}', labResultTitle: 'ラボクイズ完了！', labScore: '{n}問中 {s}問正解', labAgain: 'もう一度', labNext: '次へ →', labSeeResult: '結果を見る →', labStart: 'ラボクイズ開始', labNeed: '正解：{zh}',
      gsPlaces: '🏯 名所', gsCfood: '🥟 グルメ',
    }
  };

  /* ═══════════════ i18n · 6 new learner UI languages (VI · TH · FR · DE · ID · PT) — full 270-key dictionaries ═══════════════ */
  var I18N_EXTRA = {
    vi: {
      "wpText": "cn.malpop.com · v2.0",
      "langAria": "Ngôn ngữ học",
      "streakOne": "🔥 Chuỗi 1 ngày",
      "streakMany": "🔥 Chuỗi {n} ngày",
      "heroTitle": "Nói tiếng Trung thật,<br>từng nhịp một.",
      "heroSub": "5 thanh điệu + 40 âm tiết · {voc} từ vựng · {pat} mẫu câu · {vb} sắc thái · {rz} rizz · {surv} sinh tồn · {dial} vùng miền · {tb} sách vs thực tế · {pl} 30 danh thắng · {cf} C-Food 30 · 🔁 SRS",
      "phonTitle": "Bính âm",
      "phonSample": "kiểu “nǐ hǎo”",
      "tabPinyin": "🔤 Bính âm & Thanh điệu",
      "tabPatterns": "🧩 Mẫu câu ({pat})",
      "tabSurvival": "🧳 Sinh tồn ({surv})",
      "tabDialects": "🌏 Vùng miền ({dial})",
      "tabTextbook": "📚 Sách vs Thực tế ({tb})",
      "tabQuiz": "🎮 Trắc nghiệm · 5 cấp",
      "tabAria": "Chế độ",
      "pyTitle": "Bính âm & Thanh điệu — 5 thanh + 40 âm tiết",
      "pySub": "Chạm vào đường cong thanh điệu hoặc ô âm tiết để nghe. Năm thanh điệu kèm từ mẫu và mẹo phát âm, cùng 40 âm tiết thiết yếu của tiếng Phổ thông.",
      "pyPillAll": "Tất cả · 45",
      "pyPillTones": "Thanh điệu · 5",
      "pyPillSyl": "Âm tiết · 40",
      "pyToneSecTitle": "5 thanh điệu",
      "pySylSecTitle": "40 âm tiết thiết yếu",
      "pyToneLabel": "Thanh {n}",
      "pyToneNeutral": "Thanh nhẹ",
      "pyPitch": "Cao độ {p}",
      "pySound": "Bính âm",
      "pySample": "Từ mẫu",
      "pyTip": "Mẹo phát âm",
      "pyListen": "Nghe",
      "pySlow": "Chậm 0.8x",
      "pyWord": "Nghe từ",
      "pyFoot": "Mẹo: tiếng Trung là ngôn ngữ thanh điệu — cùng âm tiết “ma” có thể nghĩa là mẹ, tê, ngựa hay mắng tùy thanh điệu. Học 4 thanh trước, rồi các âm tiết sẽ sống động hẳn.",
      "patTitle": "Mẫu câu cốt lõi — {pat} công thức",
      "patSub": "Nhập môn {patB} · Du lịch/Hằng ngày {patT} · Lịch sự/Tự nhiên {patD}. Thay phần khung rồi nói — mỗi mẫu câu đều có hai ví dụ dùng được ngay.",
      "patPillAll": "Tất cả · {n}",
      "patSearch": "Tìm mẫu câu, bính âm hoặc tiếng Việt…",
      "patCount": "{n} mẫu câu",
      "patCountOne": "1 mẫu câu",
      "patSlotTag": "KHUNG",
      "patNuanceTag": "SẮC THÁI",
      "patAllDesc": "Cả ba cấp độ trong một danh sách — lọc theo cấp độ hoặc tìm bằng chữ Hán, bính âm hay ngôn ngữ của bạn.",
      "patEmptySearch": "Không có mẫu câu nào khớp tìm kiếm. Hãy thử từ khác.",
      "proNotePatterns": "Mẫu câu PRO ({patP}/{pat}) mở khóa với MalPop Pro. {patS} mẫu câu SAMPLE đang mở ngay.",
      "survTitle": "Sinh tồn du lịch — {surv} câu",
      "survSub": "8 tình huống đời thực × 125 câu. Chạm 🔊 để nghe, 🐢 để nghe chậm, ⭐ để lưu lại.",
      "survAll": "Tất cả · {n}",
      "survSaved": "⭐ Đã lưu · {n}",
      "survSearch": "Tìm chữ Hán, bính âm hoặc tiếng Việt…",
      "survClear": "Xóa tìm kiếm",
      "survCount": "{n} câu",
      "survCountOne": "1 câu",
      "metaHint": "{s} SAMPLE · {p} PRO · chạm 🔊 để nghe",
      "sample": "SAMPLE",
      "pro": "PRO",
      "tipTag": "MẸO",
      "noteTag": "GHI CHÚ",
      "vibeTag": "SẮC THÁI",
      "listen": "Nghe 1.0x",
      "slow": "Chậm 0.8x",
      "survLock": "🔒 Mở khóa với MalPop Pro",
      "survSavedOn": "Đã lưu vào danh sách ⭐",
      "survSavedOff": "Đã xóa khỏi danh sách lưu",
      "survEmptySearch": "Không có câu nào khớp tìm kiếm. Hãy thử từ khác.",
      "survEmptySaved": "Chưa có câu nào được lưu — chạm ⭐ vào câu bất kỳ để giữ lại đây.",
      "survEmptyCat": "Chưa có câu nào trong mục này.",
      "survMore": "Xem thêm · còn {n}",
      "starAria": "Lưu câu",
      "starAriaOn": "Xóa khỏi đã lưu",
      "catAllDesc": "Mọi mục trong một danh sách — lọc theo tình huống hoặc tìm bằng ngôn ngữ của bạn.",
      "catSavedDesc": "Các câu đã gắn sao nằm lại trên thiết bị này (localStorage).",
      "dialTitle": "Đại lục vs Đài Loan & Vùng miền — {dial} so sánh",
      "dialSub": "Đại lục vs Đài Loan · Quảng Đông · Thượng Hải · Bắc Kinh · Tứ Xuyên · Đông Bắc. Cùng nghĩa, khác sắc thái.",
      "dialAll": "Tất cả · {n}",
      "dialMeaning": "Nghĩa",
      "dialEmpty": "Chưa có so sánh nào ở vùng này.",
      "textbookTitle": "Sách giáo khoa vs tiếng Trung thực tế — {tb} thẻ",
      "textbookSub": "Sách dạy thế này… còn người Trung Quốc nói thật thế kia. Toàn câu gốc.",
      "textbookTextbook": "Sách giáo khoa",
      "textbookReal": "Đời thực",
      "quizTitle": "Trắc nghiệm sinh tồn 5 cấp",
      "quizSub": "Năm cấp, mỗi cấp tám câu: Thanh điệu & Bính âm → Gọi món & Thanh toán → Du lịch & Chỉ đường → Đại lục vs Đài Loan → Sách vs Thực tế. Phản hồi tức thì và thẻ kết quả chia sẻ được.",
      "quizLvBadge": "CẤP {n}",
      "quizLv1Name": "Thanh điệu & Bính âm",
      "quizLv2Name": "Gọi món & Thanh toán",
      "quizLv3Name": "Du lịch & Chỉ đường",
      "quizLv4Name": "Đại lục vs Đài Loan",
      "quizLv5Name": "Sách vs Thực tế",
      "quizLv1Desc": "8 câu · thanh điệu và âm tiết bính âm",
      "quizLv2Desc": "8 câu · gọi món, trả tiền bằng QR",
      "quizLv3Desc": "8 câu · taxi, tàu điện ngầm và khách sạn",
      "quizLv4Desc": "8 câu · từ Đài Loan đó nghĩa là gì?",
      "quizLv5Desc": "8 câu · người bản xứ sẽ nói thế nào?",
      "quizStart": "Bắt đầu",
      "quizBest": "Tốt nhất {s}/{n}",
      "quizNoBest": "Chưa chơi",
      "quizBack": "Về danh sách cấp",
      "quizQof": "{i} / {n}",
      "quizScore": "Điểm {s}",
      "quizPromptTone": "Đây là thanh nào?",
      "quizPromptPinyin": "Âm tiết này nghĩa là gì?",
      "quizPromptMeaning": "Cụm từ này nghĩa là gì?",
      "quizPromptPhrase": "Bạn dùng câu nào ở đây?",
      "quizPromptTw": "Cụm từ Đài Loan này nghĩa là gì?",
      "quizPromptTextbook": "Người Trung Quốc thật sẽ nói thế nào?",
      "tone1": "Thanh 1",
      "tone2": "Thanh 2",
      "tone3": "Thanh 3",
      "tone4": "Thanh 4",
      "quizCorrect": "Chính xác! 🎉",
      "quizWrong": "Chưa đúng — đáp án đúng đã được đánh dấu.",
      "quizNext": "Tiếp →",
      "quizSeeResult": "Xem kết quả →",
      "quizResultTitle": "Hoàn thành cấp độ!",
      "quizResultScore": "Đúng {s} / {n}",
      "quizResultPerfect": "Không sai câu nào! Bạn nói như người bản xứ.",
      "quizResultGreat": "Xuất sắc — bạn thật sự giỏi tiếng Trung.",
      "quizResultGood": "Làm tốt lắm — xem lại các thẻ SAMPLE rồi thử lại nhé.",
      "quizResultTry": "Khởi đầu tốt — xem qua tab rồi quay lại mạnh hơn nhé.",
      "quizShare": "Chia sẻ kết quả",
      "quizShareCopied": "Đã sao chép vào bộ nhớ tạm!",
      "quizPlayAgain": "Chơi lại",
      "quizNextLevel": "Cấp tiếp theo →",
      "quizAllLevels": "← Tất cả cấp độ",
      "quizShareTitle": "MalPop Chinese — Trắc nghiệm sinh tồn",
      "quizShareLine": "{lv} {name}: {s}/{n}",
      "quizRankPerfect": "Điểm tuyệt đối",
      "quizRankGreat": "Gần như hoàn hảo",
      "quizRankGood": "Sẵn sàng du lịch",
      "quizRankLow": "Nhà thám hiểm mới",
      "proTitle": "MalPop Pro",
      "proSub": "Mở khóa toàn bộ từ, câu, mẫu câu, thẻ vùng miền, thẻ sách-vs-thực-tế, bộ sắc thái và câu rizz PRO.",
      "priceMonthly": "Hàng tháng",
      "priceMonthlySub": "Hủy bất cứ lúc nào",
      "priceYearly": "Hàng năm",
      "priceYearlySub": "Dùng thử 7 ngày khi ra mắt · $4.17/tháng",
      "saveBadge": "TIẾT KIỆM 40%",
      "priceLifetime": "Trọn đời khi ra mắt",
      "priceLifetimeSub": "Giá ra mắt · sở hữu mãi mãi",
      "perMo": "/tháng",
      "perYr": "/năm",
      "once": "một lần",
      "proCta": "Pro mở khi ra mắt trên Google Play",
      "proFine": "Bản xem trước web này mở để khám phá. Pro mở khóa bằng thanh toán Google Play khi ứng dụng ra mắt.",
      "proNoteGeneric": "Mục PRO mở khóa với MalPop Pro khi ra mắt. Mọi thứ có nhãn SAMPLE đều có thể xem ngay bây giờ.",
      "proNoteSurvival": "Câu PRO ({survP}/{surv}) mở khóa với MalPop Pro. {survS} câu SAMPLE — 6 câu mỗi mục — đang mở ngay.",
      "proNoteDialects": "Thẻ vùng miền PRO ({dialP}/{dial}) mở khóa với MalPop Pro. {dialS} thẻ SAMPLE — 10 thẻ Đại lục vs Đài Loan và 5 thẻ mỗi vùng khác — đang mở ngay.",
      "proNoteTextbook": "Thẻ sách-vs-thực-tế PRO ({tbP}/{tb}) mở khóa với MalPop Pro. {tbS} thẻ SAMPLE đang mở ngay.",
      "qaUnlock": "Xem trước QA: mở khóa mọi thứ trên thiết bị này",
      "qaLock": "Xem trước QA: khóa lại",
      "proUnlockedToast": "Đang bật xem trước Pro — mọi mục PRO đã mở khóa.",
      "proLockedToast": "Đã tắt xem trước Pro — khôi phục giới hạn SAMPLE.",
      "soonToast": "Pro mở khi ra mắt — hãy tận hưởng các mục SAMPLE trước nhé.",
      "close": "Đóng",
      "footTerms": "Điều khoản: bản xem trước giáo dục. Mục SAMPLE mở để xem; mục PRO mở khóa với MalPop Pro. Mọi câu đều là nội dung gốc, không sao chép từ sách giáo khoa, chương trình hay nhà xuất bản nào.",
      "footPrivacy": "Chính sách quyền riêng tư",
      "footContact": "Liên hệ",
      "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0",
      "ttsUnsupported": "Trình duyệt này không hỗ trợ đọc to — hãy đọc to bính âm thay thế.",
      "questTitle": "🔥 Nhiệm vụ 3 phút mỗi ngày",
      "questAria": "Nhiệm vụ 3 phút mỗi ngày",
      "questProgress": "Đã xong {n} / 3",
      "questListen": "Nghe 3 lần",
      "questSave": "Lưu 1 mục đánh dấu",
      "questQuiz": "Hoàn thành 1 bài trắc nghiệm",
      "questDone": "Hoàn thành nhiệm vụ! 🎉 Mai quay lại nhé.",
      "tabVocab": "📚 Từ vựng ({voc})",
      "tabVibe": "🌡️ Sắc thái ({vb})",
      "vocTitle": "Từ vựng — {voc} từ thiết yếu",
      "vocSub": "10 chủ đề × 400 từ thông dụng. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở tốc độ 1.0x hoặc 0.8x. ⭐ để lưu lại.",
      "vocSearch": "Tìm chữ Hán, bính âm hoặc tiếng Việt…",
      "vocAll": "Tất cả · {n}",
      "vocSaved": "⭐ Đã lưu · {n}",
      "vocCount": "{n} từ",
      "vocCountOne": "1 từ",
      "vocExLabel": "VÍ DỤ",
      "vocEmptySearch": "Không có từ nào khớp tìm kiếm. Hãy thử từ khác.",
      "vocEmptySaved": "Chưa có từ nào được lưu — chạm ⭐ vào từ bất kỳ để giữ lại đây.",
      "vocEmptyCat": "Chưa có từ nào trong mục này.",
      "proNoteVocab": "Từ PRO ({vocP}/{voc}) mở khóa với MalPop Pro. {vocS} từ SAMPLE đang mở ngay.",
      "vibeTitle": "Thanh trượt sắc thái — {vb} bộ ba lịch sự",
      "vibeSub": "Một tình huống ở ba nhiệt độ giao tiếp: thân mật → lịch sự → trang trọng. Kéo thanh trượt và nghe sự khác biệt.",
      "vibeSegAria": "Mục sắc thái",
      "vibeSegSlider": "🌡️ Thanh trượt · {vb}",
      "vibeSegRizz": "💘 Rizz · {rz}",
      "vibeCount": "{n} tình huống",
      "vibeCountOne": "1 tình huống",
      "vibeEmpty": "Chưa có tình huống nào trong mục này.",
      "vibeLvCasual": "Cấp 1 · Thân mật",
      "vibeLvPolite": "Cấp 2 · Lịch sự",
      "vibeLvFormal": "Cấp 3 · Trang trọng",
      "vibeLvCasualSub": "bạn bè · khẩu ngữ",
      "vibeLvPoliteSub": "lịch sự · du lịch",
      "vibeLvFormalSub": "trang trọng · công việc",
      "vibeSliderAria": "Mức lịch sự: thân mật, lịch sự hoặc trang trọng",
      "proNoteVibe": "Bộ sắc thái PRO ({vbP}/{vb}) mở khóa với MalPop Pro. {vbS} bộ SAMPLE — bộ đầu tiên của mỗi mục — đang mở ngay.",
      "rizzTitle": "💘 Thả thính & Lời khen — {rz} câu",
      "rizzSub": "Lời khen tinh tế, lành mạnh và câu mở lời tinh nghịch theo 3 sắc thái: Dễ thương / Thân mật · Ngọt ngào / Lịch sự · Phong cách phim Hoa ngữ. Mỗi thẻ cho biết khi nào nên dùng — và khi nào không.",
      "rizzAll": "Tất cả · {n}",
      "rizzSaved": "⭐ Đã lưu · {n}",
      "rizzCount": "{n} câu",
      "rizzCountOne": "1 câu",
      "rizzTip": "KHI NÀO DÙNG",
      "rizzEmpty": "Chưa có câu nào trong sắc thái này.",
      "proNoteRizz": "Câu rizz PRO ({rzP}/{rz}) mở khóa với MalPop Pro. {rzS} câu SAMPLE — 2 câu mỗi sắc thái — đang mở ngay.",
      "loop3": "🔁 3x",
      "loop3Aria": "Phát 3 lần: 1.0x, 0.8x, 1.0x",
      "loopStopAria": "Dừng lặp",
      "gsearchBtn": "Tìm kiếm",
      "gsearchAria": "Tìm trong mọi tab",
      "gsearchTitle": "🔍 Tìm mọi thứ",
      "gsearchPh": "Tìm chữ Hán, bính âm hoặc ngôn ngữ của bạn…",
      "gsearchHint": "{n} kết quả trên mọi tab",
      "gsearchEmpty": "Không có kết quả — hãy thử từ khác.",
      "gsearchStart": "Nhập một từ bằng tiếng Trung, bính âm hoặc ngôn ngữ của bạn để tìm trên mọi tab cùng lúc.",
      "gsearchGo": "Mở tab",
      "tabPlaces": "🏯 30 danh thắng Trung Quốc",
      "tabCfood": "🥟 Ẩm thực Trung Hoa 30",
      "tabReview": "🔁 Ôn tập",
      "tabReviewN": "🔁 Ôn tập ({n})",
      "placesTitle": "30 danh thắng Trung Quốc — nơi nhất định phải đến",
      "placesSub": "30 địa danh biểu tượng khắp đại lục, Hồng Kông, Ma Cao và Đài Loan. Tóm tắt 4 ngôn ngữ, mẹo di chuyển và vé, cùng một câu tiếng địa phương dùng ngay tại chỗ.",
      "placesCount": "{n} địa điểm",
      "placesCountOne": "1 địa điểm",
      "placesPhraseTag": "NÓI CÂU NÀY",
      "placesTipTag": "MẸO",
      "cfoodTitle": "Ẩm thực Trung Hoa 30 — gọi gì và hỏi thế nào",
      "cfoodSub": "30 món và đồ uống kèm giới thiệu 4 ngôn ngữ, câu gọi món, thang độ cay và câu hỏi kiểm tra dị ứng ngò / đậu phộng.",
      "cfoodCount": "{n} món",
      "cfoodCountOne": "1 món",
      "cfoodOrderTag": "GỌI MÓN",
      "cfoodCheckTag": "KIỂM TRA",
      "cfoodTipTag": "TOPPING",
      "cfoodSpice": "Độ cay",
      "spice0": "Không cay",
      "spice1": "Hơi cay",
      "spice2": "Cay",
      "spice3": "Rất cay",
      "revTitle": "🔁 Sổ ôn tập — lặp lại ngắt quãng",
      "revSub": "Bất cứ câu nào bạn sai trong Trắc nghiệm hoặc Lab sắc thái sẽ tự động lưu vào đây, hoặc chạm 🔁 trên thẻ bất kỳ. Ôn lại sau 1 · 3 · 7 · 14 ngày: trả lời đúng để lên hộp; sai thì quay về 1 ngày.",
      "revToday": "Đến hạn hôm nay: {n}",
      "revToday0": "Hôm nay không có gì đến hạn — làm tốt lắm! 🎉",
      "revEmpty": "Sổ ôn tập của bạn đang trống. Sai một câu trắc nghiệm hoặc chạm 🔁 trên thẻ bất kỳ để bắt đầu.",
      "revAdd": "🔁 Ôn tập",
      "revAdded": "Đã thêm vào sổ ôn tập 🔁",
      "revRemoved": "Đã xóa khỏi phần ôn tập",
      "revReveal": "Xem nghĩa",
      "revKnew": "✅ Nhớ rồi",
      "revForgot": "❌ Quên rồi",
      "revNext": "Thẻ tiếp →",
      "revDone": "Xong vòng! 🎉",
      "revBox": "Hộp {n}/4 · lần sau sau {d} ngày",
      "revAllDone": "Đã ôn hết thẻ đến hạn. Mai quay lại nhé!",
      "revStart": "Bắt đầu ôn",
      "vibeSegLab": "🌡️ Trắc nghiệm sắc thái",
      "labTitle": "🌡️ Trắc nghiệm sắc thái — chọn đúng nhiệt độ",
      "labSub": "Đọc tình huống rồi chọn câu có đúng nhiệt độ giao tiếp: thân mật · lịch sự · trang trọng. Câu sai sẽ giải thích vì sao và được thêm thẳng vào Sổ ôn tập.",
      "labPrompt": "Nói ở nhiệt độ này: {lv}",
      "labQof": "Câu hỏi {i} / {n}",
      "labCorrect": "Chính xác! 🎉",
      "labWrong": "Chưa đúng — đáp án đúng đã được đánh dấu.",
      "labWhy": "Vì sao: {note}",
      "labResultTitle": "Hoàn thành trắc nghiệm sắc thái!",
      "labScore": "Đúng {s} / {n}",
      "labAgain": "Chơi lại",
      "labNext": "Tiếp →",
      "labSeeResult": "Xem kết quả →",
      "labStart": "Bắt đầu trắc nghiệm",
      "labNeed": "Đáp án đúng: {zh}",
      "gsPlaces": "🏯 Danh thắng",
      "gsCfood": "🥟 Ẩm thực"
    },
    th: {
      "wpText": "cn.malpop.com · v2.0",
      "langAria": "ภาษาที่เรียน",
      "streakOne": "🔥 ต่อเนื่อง 1 วัน",
      "streakMany": "🔥 ต่อเนื่อง {n} วัน",
      "heroTitle": "พูดจีนได้จริง<br>ทีละคำ",
      "heroSub": "5 วรรณยุกต์ + 40 พยางค์ · {voc} คำศัพท์ · {pat} สำนวน · {vb} น้ำเสียง · {rz} ริซซ์ · {surv} เอาตัวรอด · {dial} ภูมิภาค · {tb} ตำรา vs ของจริง · {pl} 30 ที่เที่ยวจีน · {cf} 30 เมนูจีน · 🔁 SRS",
      "phonTitle": "พินอิน",
      "phonSample": "แบบ “nǐ hǎo”",
      "tabPinyin": "🔤 พินอิน & วรรณยุกต์",
      "tabPatterns": "🧩 สำนวน ({pat})",
      "tabSurvival": "🧳 เอาตัวรอด ({surv})",
      "tabDialects": "🌏 ภูมิภาค ({dial})",
      "tabTextbook": "📚 ตำรา vs ของจริง ({tb})",
      "tabQuiz": "🎮 ควิซ · 5 ระดับ",
      "tabAria": "โหมด",
      "pyTitle": "พินอิน & วรรณยุกต์ — 5 เสียง + 40 พยางค์",
      "pySub": "แตะเส้นวรรณยุกต์หรือช่องพยางค์เพื่อฟัง เสียงทั้ง 5 พร้อมคำตัวอย่างและเคล็ดลับการออกเสียง บวก 40 พยางค์สำคัญของภาษาจีนกลาง",
      "pyPillAll": "ทั้งหมด · 45",
      "pyPillTones": "วรรณยุกต์ · 5",
      "pyPillSyl": "พยางค์ · 40",
      "pyToneSecTitle": "5 เสียง",
      "pySylSecTitle": "40 พยางค์สำคัญ",
      "pyToneLabel": "เสียงที่ {n}",
      "pyToneNeutral": "เสียงเบา",
      "pyPitch": "ระดับเสียง {p}",
      "pySound": "พินอิน",
      "pySample": "คำตัวอย่าง",
      "pyTip": "เคล็ดลับการออกเสียง",
      "pyListen": "ฟัง",
      "pySlow": "ช้า 0.8x",
      "pyWord": "ฟังคำ",
      "pyFoot": "เคล็ดลับ: จีนเป็นภาษาที่มีวรรณยุกต์ — พยางค์ “ma” เดียวกันอาจหมายถึงแม่ ชา ม้า หรือด่า ขึ้นกับวรรณยุกต์ เรียน 4 เสียงหลักก่อน แล้วพยางค์จะมีชีวิตขึ้นมา",
      "patTitle": "สำนวนหลัก — {pat} สูตร",
      "patSub": "เริ่มต้น {patB} · ท่องเที่ยว/ชีวิตประจำวัน {patT} · สุภาพ/ธรรมชาติ {patD} เปลี่ยนช่องแล้วพูดได้เลย — ทุกสำนวนมีสองตัวอย่างพร้อมใช้",
      "patPillAll": "ทั้งหมด · {n}",
      "patSearch": "ค้นหาสำนวน พินอิน หรือภาษาไทย…",
      "patCount": "{n} สำนวน",
      "patCountOne": "1 สำนวน",
      "patSlotTag": "ช่อง",
      "patNuanceTag": "น้ำเสียง",
      "patAllDesc": "ทั้งสามระดับในลิสต์เดียว — กรองตามระดับ หรือค้นหาด้วยอักษรจีน พินอิน หรือภาษาของคุณ",
      "patEmptySearch": "ไม่พบสำนวนที่ตรงกับการค้นหา ลองคำอื่นดู",
      "proNotePatterns": "สำนวน PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิดให้ดู {patS} สำนวน SAMPLE",
      "survTitle": "เอาตัวรอดตอนเที่ยว — {surv} ประโยค",
      "survSub": "8 สถานการณ์จริง × 125 ประโยค แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึกไว้ดูทีหลัง",
      "survAll": "ทั้งหมด · {n}",
      "survSaved": "⭐ บันทึกแล้ว · {n}",
      "survSearch": "ค้นหาอักษรจีน พินอิน หรือภาษาไทย…",
      "survClear": "ล้างการค้นหา",
      "survCount": "{n} ประโยค",
      "survCountOne": "1 ประโยค",
      "metaHint": "SAMPLE {s} · PRO {p} · แตะ 🔊 เพื่อฟัง",
      "sample": "SAMPLE",
      "pro": "PRO",
      "tipTag": "เคล็ดลับ",
      "noteTag": "หมายเหตุ",
      "vibeTag": "น้ำเสียง",
      "listen": "ฟัง 1.0x",
      "slow": "ช้า 0.8x",
      "survLock": "🔒 ปลดล็อกด้วย MalPop Pro",
      "survSavedOn": "บันทึกในรายการแล้ว ⭐",
      "survSavedOff": "นำออกจากที่บันทึกแล้ว",
      "survEmptySearch": "ไม่พบประโยคที่ตรงกับการค้นหา ลองคำอื่นดู",
      "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้เพื่อเก็บไว้ที่นี่",
      "survEmptyCat": "ยังไม่มีประโยคในหมวดนี้",
      "survMore": "ดูเพิ่มเติม · เหลือ {n}",
      "starAria": "บันทึกประโยค",
      "starAriaOn": "นำออกจากที่บันทึก",
      "catAllDesc": "ทุกหมวดในลิสต์เดียว — กรองตามสถานการณ์หรือค้นหาในภาษาของคุณ",
      "catSavedDesc": "ประโยคที่ติดดาวจะอยู่ในเครื่องนี้ (localStorage)",
      "dialTitle": "จีนแผ่นดินใหญ่ vs ไต้หวัน & ภูมิภาค — {dial} คู่เปรียบเทียบ",
      "dialSub": "จีนแผ่นดินใหญ่ vs ไต้หวัน · กวางตุ้ง · ซ่างไห่ · ปักกิ่ง · เสฉวน · ตงเป่ย ความหมายเดียวกัน คนละน้ำเสียง",
      "dialAll": "ทั้งหมด · {n}",
      "dialMeaning": "ความหมาย",
      "dialEmpty": "ยังไม่มีการเปรียบเทียบในภูมิภาคนี้",
      "textbookTitle": "ตำรา vs จีนจริง ๆ — {tb} การ์ด",
      "textbookSub": "ที่ตำราสอนไว้… กับที่คนจีนพูดจริง ๆ ประโยคต้นฉบับทั้งหมด",
      "textbookTextbook": "ตำรา",
      "textbookReal": "ชีวิตจริง",
      "quizTitle": "ควิซเอาตัวรอด 5 ระดับ",
      "quizSub": "ห้าระดับ ระดับละแปดข้อ: วรรณยุกต์ & พินอิน → สั่งอาหาร & จ่ายเงิน → เที่ยว & ถามทาง → จีนแผ่นดินใหญ่ vs ไต้หวัน → ตำรา vs ของจริง ตอบแล้วรู้ผลทันที พร้อมการ์ดผลลัพธ์แชร์ได้",
      "quizLvBadge": "ระดับ {n}",
      "quizLv1Name": "วรรณยุกต์ & พินอิน",
      "quizLv2Name": "สั่งอาหาร & จ่ายเงิน",
      "quizLv3Name": "เที่ยว & ถามทาง",
      "quizLv4Name": "จีนแผ่นดินใหญ่ vs ไต้หวัน",
      "quizLv5Name": "ตำรา vs ของจริง",
      "quizLv1Desc": "8 ข้อ · วรรณยุกต์และพยางค์พินอิน",
      "quizLv2Desc": "8 ข้อ · สั่งอาหาร จ่ายด้วย QR",
      "quizLv3Desc": "8 ข้อ · แท็กซี่ รถไฟใต้ดิน และโรงแรม",
      "quizLv4Desc": "8 ข้อ · คำไต้หวันนั้นหมายถึงอะไร?",
      "quizLv5Desc": "8 ข้อ · เจ้าของภาษาจะพูดว่าอย่างไร?",
      "quizStart": "เริ่ม",
      "quizBest": "ดีที่สุด {s}/{n}",
      "quizNoBest": "ยังไม่เคยเล่น",
      "quizBack": "กลับไปหน้าระดับ",
      "quizQof": "{i} / {n}",
      "quizScore": "คะแนน {s}",
      "quizPromptTone": "นี่คือเสียงวรรณยุกต์ใด?",
      "quizPromptPinyin": "พยางค์นี้หมายถึงอะไร?",
      "quizPromptMeaning": "วลีนี้หมายถึงอะไร?",
      "quizPromptPhrase": "ที่ตรงนี้คุณใช้ประโยคไหน?",
      "quizPromptTw": "คำไต้หวันนี้หมายถึงอะไร?",
      "quizPromptTextbook": "คนจีนจริง ๆ จะพูดว่าอย่างไร?",
      "tone1": "เสียงที่ 1",
      "tone2": "เสียงที่ 2",
      "tone3": "เสียงที่ 3",
      "tone4": "เสียงที่ 4",
      "quizCorrect": "ถูกต้อง! 🎉",
      "quizWrong": "ยังไม่ใช่ — คำตอบที่ถูกไฮไลต์ไว้แล้ว",
      "quizNext": "ถัดไป →",
      "quizSeeResult": "ดูผลลัพธ์ →",
      "quizResultTitle": "ผ่านระดับแล้ว!",
      "quizResultScore": "ถูก {s} / {n}",
      "quizResultPerfect": "ไม่มีพลาด! คุณพูดเหมือนคนท้องถิ่น",
      "quizResultGreat": "เยี่ยมมาก — คุณรู้ภาษาจีนจริง ๆ",
      "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองใหม่",
      "quizResultTry": "เริ่มได้ดี — ดูแท็บนี้แล้วกลับมาใหม่ให้แกร่งขึ้น",
      "quizShare": "แชร์ผลลัพธ์",
      "quizShareCopied": "คัดลอกไปยังคลิปบอร์ดแล้ว!",
      "quizPlayAgain": "เล่นอีกครั้ง",
      "quizNextLevel": "ระดับถัดไป →",
      "quizAllLevels": "← ทุกระดับ",
      "quizShareTitle": "MalPop Chinese — ควิซเอาตัวรอด",
      "quizShareLine": "{lv} {name}: {s}/{n}",
      "quizRankPerfect": "คะแนนเต็ม",
      "quizRankGreat": "เกือบสมบูรณ์แบบ",
      "quizRankGood": "พร้อมเที่ยว",
      "quizRankLow": "นักสำรวจมือใหม่",
      "proTitle": "MalPop Pro",
      "proSub": "ปลดล็อกทุกคำ ประโยค สำนวน การ์ดภูมิภาค การ์ดตำรา-vs-ของจริง ชุดน้ำเสียง และประโยคริซซ์แบบ PRO",
      "priceMonthly": "รายเดือน",
      "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ",
      "priceYearly": "รายปี",
      "priceYearlySub": "ทดลองใช้ 7 วันเมื่อเปิดตัว · $4.17/เดือน",
      "saveBadge": "ประหยัด 40%",
      "priceLifetime": "ตลอดชีพเมื่อเปิดตัว",
      "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ได้ตลอด",
      "perMo": "/เดือน",
      "perYr": "/ปี",
      "once": "ครั้งเดียว",
      "proCta": "Pro เปิดพร้อมการเปิดตัวบน Google Play",
      "proFine": "เว็บพรีวิวนี้เปิดให้สำรวจ Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว",
      "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE เปิดให้ดูได้เลยตอนนี้",
      "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิด {survS} ประโยค SAMPLE — 6 ประโยคในทุกหมวด",
      "proNoteDialects": "การ์ดภูมิภาค PRO ({dialP} จาก {dial}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิด {dialS} การ์ด SAMPLE — 10 การ์ดจีนแผ่นดินใหญ่ vs ไต้หวัน และ 5 การ์ดในทุกภูมิภาคอื่น",
      "proNoteTextbook": "การ์ดตำรา-vs-ของจริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิด {tbS} การ์ด SAMPLE",
      "qaUnlock": "พรีวิว QA: ปลดล็อกทุกอย่างในเครื่องนี้",
      "qaLock": "พรีวิว QA: ล็อกอีกครั้ง",
      "proUnlockedToast": "เปิดพรีวิว Pro แล้ว — ทุกรายการ PRO ปลดล็อกหมด",
      "proLockedToast": "ปิดพรีวิว Pro แล้ว — คืนข้อจำกัด SAMPLE",
      "soonToast": "Pro เปิดตอนวางจำหน่าย — ระหว่างนี้สนุกกับรายการ SAMPLE ก่อนนะ",
      "close": "ปิด",
      "footTerms": "เงื่อนไข: พรีวิวเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู ส่วนรายการ PRO ปลดล็อกด้วย MalPop Pro ประโยคทั้งหมดเป็นเนื้อหาต้นฉบับ ไม่ได้คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด",
      "footPrivacy": "นโยบายความเป็นส่วนตัว",
      "footContact": "ติดต่อ",
      "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0",
      "ttsUnsupported": "เบราว์เซอร์นี้อ่านออกเสียงไม่ได้ — ลองอ่านพินอินออกเสียงเองแทน",
      "questTitle": "🔥 ภารกิจ 3 นาทีประจำวัน",
      "questAria": "ภารกิจ 3 นาทีประจำวัน",
      "questProgress": "เสร็จ {n} / 3",
      "questListen": "ฟัง 3 ครั้ง",
      "questSave": "บันทึก 1 รายการ",
      "questQuiz": "ทำควิซให้เสร็จ 1 ชุด",
      "questDone": "ภารกิจสำเร็จ! 🎉 กลับมาอีกครั้งพรุ่งนี้",
      "tabVocab": "📚 คำศัพท์ ({voc})",
      "tabVibe": "🌡️ น้ำเสียง ({vb})",
      "vocTitle": "คำศัพท์ — {voc} คำสำคัญ",
      "vocSub": "10 หมวด × 400 คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังวลีตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ดูทีหลัง",
      "vocSearch": "ค้นหาอักษรจีน พินอิน หรือภาษาไทย…",
      "vocAll": "ทั้งหมด · {n}",
      "vocSaved": "⭐ บันทึกแล้ว · {n}",
      "vocCount": "{n} คำ",
      "vocCountOne": "1 คำ",
      "vocExLabel": "ตัวอย่าง",
      "vocEmptySearch": "ไม่พบคำที่ตรงกับการค้นหา ลองคำอื่นดู",
      "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้เพื่อเก็บไว้ที่นี่",
      "vocEmptyCat": "ยังไม่มีคำในหมวดนี้",
      "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิด {vocS} คำ SAMPLE",
      "vibeTitle": "สไลเดอร์น้ำเสียง — {vb} ชุดสามระดับความสุภาพ",
      "vibeSub": "หนึ่งสถานการณ์ในสามอุณหภูมิทางสังคม: สนิท → สุภาพ → ทางการ เลื่อนสไลเดอร์แล้วฟังความต่าง",
      "vibeSegAria": "ส่วนน้ำเสียง",
      "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}",
      "vibeSegRizz": "💘 Rizz · {rz}",
      "vibeCount": "{n} สถานการณ์",
      "vibeCountOne": "1 สถานการณ์",
      "vibeEmpty": "ยังไม่มีสถานการณ์ในหมวดนี้",
      "vibeLvCasual": "ระดับ 1 · สนิท",
      "vibeLvPolite": "ระดับ 2 · สุภาพ",
      "vibeLvFormal": "ระดับ 3 · ทางการ",
      "vibeLvCasualSub": "เพื่อน · พูดคุย",
      "vibeLvPoliteSub": "สุภาพ · เที่ยว",
      "vibeLvFormalSub": "ทางการ · ธุรกิจ",
      "vibeSliderAria": "ระดับความสุภาพ: สนิท สุภาพ หรือทางการ",
      "proNoteVibe": "ชุดน้ำเสียง PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิด {vbS} ชุด SAMPLE — ชุดแรกของทุกหมวด",
      "rizzTitle": "💘 มุจีบ & คำชม — {rz} ประโยค",
      "rizzSub": "คำชมและประโยคเปิดบทสนทนาที่สุภาพ เหมาะกับทุกวัย ใน 3 น้ำเสียง: น่ารัก / สนิท · ละมุน / สุภาพ · สไตล์ซีรีส์จีน ทุกการ์ดบอกว่าควรใช้เมื่อไหร่ — และเมื่อไหร่ไม่ควร",
      "rizzAll": "ทั้งหมด · {n}",
      "rizzSaved": "⭐ บันทึกแล้ว · {n}",
      "rizzCount": "{n} ประโยค",
      "rizzCountOne": "1 ประโยค",
      "rizzTip": "ควรใช้เมื่อไหร่",
      "rizzEmpty": "ยังไม่มีประโยคในน้ำเสียงนี้",
      "proNoteRizz": "ประโยคริซซ์ PRO ({rzP} จาก {rz}) ปลดล็อกด้วย MalPop Pro ตอนนี้เปิด {rzS} ประโยค SAMPLE — 2 ประโยคต่อน้ำเสียง",
      "loop3": "🔁 3x",
      "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x",
      "loopStopAria": "หยุดเล่นซ้ำ",
      "gsearchBtn": "ค้นหา",
      "gsearchAria": "ค้นหาทุกแท็บ",
      "gsearchTitle": "🔍 ค้นหาทุกอย่าง",
      "gsearchPh": "ค้นหาอักษรจีน พินอิน หรือภาษาของคุณ…",
      "gsearchHint": "{n} ผลลัพธ์ในทุกแท็บ",
      "gsearchEmpty": "ไม่พบผลลัพธ์ — ลองคำอื่นดู",
      "gsearchStart": "พิมพ์คำเป็นภาษาจีน พินอิน หรือภาษาของคุณเพื่อค้นหาทุกแท็บพร้อมกัน",
      "gsearchGo": "เปิดแท็บ",
      "tabPlaces": "🏯 30 ที่เที่ยวจีน",
      "tabCfood": "🥟 30 เมนูจีน",
      "tabReview": "🔁 ทบทวน",
      "tabReviewN": "🔁 ทบทวน ({n})",
      "placesTitle": "30 ที่เที่ยวจีน — สถานที่ห้ามพลาด",
      "placesSub": "30 สถานที่ไอคอนิกทั่วจีนแผ่นดินใหญ่ ฮ่องกง มาเก๊า และไต้หวัน สรุป 4 ภาษา เคล็ดลับการเดินทางและตั๋ว พร้อมประโยคท้องถิ่นที่พูดได้ทันที",
      "placesCount": "{n} สถานที่",
      "placesCountOne": "1 สถานที่",
      "placesPhraseTag": "พูดประโยคนี้",
      "placesTipTag": "เคล็ดลับ",
      "cfoodTitle": "30 เมนูจีน — สั่งอะไรและถามอย่างไร",
      "cfoodSub": "30 เมนูและเครื่องดื่ม พร้อมแนะนำ 4 ภาษา ประโยคสั่งอาหาร มาตรวัดความเผ็ด และประโยคตรวจสอบภูมิแพ้ผักชี / ถั่วลิสง",
      "cfoodCount": "{n} เมนู",
      "cfoodCountOne": "1 เมนู",
      "cfoodOrderTag": "สั่ง",
      "cfoodCheckTag": "ตรวจสอบ",
      "cfoodTipTag": "ท็อปปิง",
      "cfoodSpice": "ความเผ็ด",
      "spice0": "ไม่เผ็ด",
      "spice1": "เผ็ดน้อย",
      "spice2": "เผ็ด",
      "spice3": "เผ็ดมาก",
      "revTitle": "🔁 สมุดทบทวน — การทวนซ้ำแบบเว้นช่วง",
      "revSub": "ทุกข้อที่คุณพลาดในควิซหรือแล็บน้ำเสียงจะถูกบันทึกที่นี่อัตโนมัติ หรือแตะ 🔁 บนการ์ดใดก็ได้ ทบทวนที่ 1 · 3 · 7 · 14 วัน: ตอบถูกล็อกขึ้นกล่อง; ตอบผิดกลับไปเริ่มที่ 1 วัน",
      "revToday": "ครบกำหนดวันนี้: {n}",
      "revToday0": "วันนี้ไม่มีอะไรครบกำหนด — เยี่ยมมาก! 🎉",
      "revEmpty": "สมุดทบทวนของคุณว่างอยู่ พลาดข้อควิซหรือแตะ 🔁 บนการ์ดใดก็ได้เพื่อเริ่ม",
      "revAdd": "🔁 ทบทวน",
      "revAdded": "เพิ่มลงสมุดทบทวนแล้ว 🔁",
      "revRemoved": "นำออกจากการทบทวนแล้ว",
      "revReveal": "ดูความหมาย",
      "revKnew": "✅ จำได้",
      "revForgot": "❌ ลืม",
      "revNext": "การ์ดถัดไป →",
      "revDone": "จบรอบ! 🎉",
      "revBox": "กล่อง {n}/4 · ครั้งถัดไปใน {d} วัน",
      "revAllDone": "ทบทวนการ์ดครบกำหนดหมดแล้ว กลับมาพรุ่งนี้!",
      "revStart": "เริ่มทบทวน",
      "vibeSegLab": "🌡️ แล็บควิซ",
      "labTitle": "🌡️ แล็บควิซน้ำเสียง — เลือกอุณหภูมิให้ถูก",
      "labSub": "อ่านสถานการณ์ แล้วเลือกประโยคที่มีอุณหภูมิทางสังคมถูกต้อง: สนิท · สุภาพ · ทางการ ข้อที่ผิดจะอธิบายว่าทำไม และถูกเพิ่มลงสมุดทบทวนทันที",
      "labPrompt": "พูดที่อุณหภูมินี้: {lv}",
      "labQof": "ข้อ {i} / {n}",
      "labCorrect": "ถูกต้อง! 🎉",
      "labWrong": "ยังไม่ใช่ — คำตอบที่ถูกไฮไลต์ไว้แล้ว",
      "labWhy": "ทำไม: {note}",
      "labResultTitle": "แล็บควิซเสร็จแล้ว!",
      "labScore": "ถูก {s} / {n}",
      "labAgain": "เล่นอีกครั้ง",
      "labNext": "ถัดไป →",
      "labSeeResult": "ดูผลลัพธ์ →",
      "labStart": "เริ่มแล็บควิซ",
      "labNeed": "คำตอบที่ถูก: {zh}",
      "gsPlaces": "🏯 สถานที่",
      "gsCfood": "🥟 อาหาร"
    },
    fr: {
      "wpText": "cn.malpop.com · v2.0",
      "langAria": "Langue d’apprentissage",
      "streakOne": "🔥 Série de 1 jour",
      "streakMany": "🔥 Série de {n} jours",
      "heroTitle": "Parlez un vrai chinois,<br>une bouchée à la fois.",
      "heroSub": "5 tons + 40 syllabes · {voc} mots · {pat} structures · {vb} registre · {rz} rizz · {surv} survie · {dial} régional · {tb} manuel vs réel · {pl} Top 30 Chine · {cf} C-Food 30 · 🔁 SRS",
      "phonTitle": "Pinyin",
      "phonSample": "style « nǐ hǎo »",
      "tabPinyin": "🔤 Pinyin & tons",
      "tabPatterns": "🧩 Structures ({pat})",
      "tabSurvival": "🧳 Survie ({surv})",
      "tabDialects": "🌏 Régional ({dial})",
      "tabTextbook": "📚 Manuel vs réel ({tb})",
      "tabQuiz": "🎮 Quiz · 5 niv.",
      "tabAria": "Modes",
      "pyTitle": "Pinyin & tons — 5 tons + 40 syllabes",
      "pySub": "Touchez une courbe de ton ou une tuile de syllabe pour l’entendre. Cinq tons avec mots d’exemple et astuces, plus 40 syllabes essentielles du mandarin.",
      "pyPillAll": "Tout · 45",
      "pyPillTones": "Tons · 5",
      "pyPillSyl": "Syllabes · 40",
      "pyToneSecTitle": "Les 5 tons",
      "pySylSecTitle": "40 syllabes essentielles",
      "pyToneLabel": "Ton {n}",
      "pyToneNeutral": "Ton neutre",
      "pyPitch": "Hauteur {p}",
      "pySound": "Pinyin",
      "pySample": "Mot d’exemple",
      "pyTip": "Astuce de prononciation",
      "pyListen": "Écouter",
      "pySlow": "Lent 0.8x",
      "pyWord": "Entendre le mot",
      "pyFoot": "Astuce : le chinois est une langue à tons — la même syllabe « ma » peut signifier maman, engourdi, cheval ou gronder selon le ton. Apprenez d’abord les 4 tons, puis les syllabes prennent vie.",
      "patTitle": "Structures clés — {pat} formules",
      "patSub": "Débutant {patB} · Voyage/Quotidien {patT} · Poli/Naturel {patD}. Remplacez les créneaux et parlez — chaque structure vient avec deux exemples prêts à l’emploi.",
      "patPillAll": "Tout · {n}",
      "patSearch": "Rechercher structures, pinyin ou français…",
      "patCount": "{n} structures",
      "patCountOne": "1 structure",
      "patSlotTag": "CRÉNEAU",
      "patNuanceTag": "NUANCE",
      "patAllDesc": "Les trois niveaux dans une seule liste — filtrez par niveau ou cherchez en chinois, pinyin ou dans votre langue.",
      "patEmptySearch": "Aucune structure ne correspond à votre recherche. Essayez un autre mot.",
      "proNotePatterns": "Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont ouvertes dès maintenant.",
      "survTitle": "Survie en voyage — {surv} phrases",
      "survSub": "8 situations réelles × 125 phrases. Touchez 🔊 pour écouter, 🐢 pour ralentir, ⭐ pour garder pour plus tard.",
      "survAll": "Tout · {n}",
      "survSaved": "⭐ Enregistrés · {n}",
      "survSearch": "Rechercher chinois, pinyin ou français…",
      "survClear": "Effacer la recherche",
      "survCount": "{n} phrases",
      "survCountOne": "1 phrase",
      "metaHint": "{s} SAMPLE · {p} PRO · touchez 🔊 pour entendre",
      "sample": "SAMPLE",
      "pro": "PRO",
      "tipTag": "ASTUCE",
      "noteTag": "NOTE",
      "vibeTag": "REGISTRE",
      "listen": "Écouter 1.0x",
      "slow": "Lent 0.8x",
      "survLock": "🔒 Débloquer avec MalPop Pro",
      "survSavedOn": "Ajouté à votre liste ⭐",
      "survSavedOff": "Retiré des enregistrés",
      "survEmptySearch": "Aucune phrase ne correspond à votre recherche. Essayez un autre mot.",
      "survEmptySaved": "Aucune phrase enregistrée — touchez ⭐ sur une phrase pour la garder ici.",
      "survEmptyCat": "Aucune phrase dans cette catégorie pour l’instant.",
      "survMore": "Afficher plus · {n} restantes",
      "starAria": "Enregistrer la phrase",
      "starAriaOn": "Retirer des enregistrés",
      "catAllDesc": "Toutes les catégories dans une seule liste — filtrez par situation ou cherchez dans votre langue.",
      "catSavedDesc": "Vos phrases étoilées restent sur cet appareil (localStorage).",
      "dialTitle": "Continent vs Taïwan & régional — {dial} comparaisons",
      "dialSub": "Continent vs Taïwan · cantonais · shanghaïen · pékin · sichuanais · dongbei. Même sens, autre registre.",
      "dialAll": "Tout · {n}",
      "dialMeaning": "Sens",
      "dialEmpty": "Aucune comparaison dans cette région pour l’instant.",
      "textbookTitle": "Manuel vs vrai chinois — {tb} cartes",
      "textbookSub": "Ce que le manuel enseigne… et ce que les Chinois disent vraiment. Lignes originales uniquement.",
      "textbookTextbook": "Manuel",
      "textbookReal": "Vie réelle",
      "quizTitle": "Quiz de survie en 5 niveaux",
      "quizSub": "Cinq niveaux, huit questions chacun : Tons & Pinyin → Commander & Payer → Voyage & Directions → Continent vs Taïwan → Manuel vs Réel. Retour instantané et carte de résultat partageable.",
      "quizLvBadge": "NIV. {n}",
      "quizLv1Name": "Tons & Pinyin",
      "quizLv2Name": "Commander & Payer",
      "quizLv3Name": "Voyage & Directions",
      "quizLv4Name": "Continent vs Taïwan",
      "quizLv5Name": "Manuel vs Réel",
      "quizLv1Desc": "8 questions · tons et syllabes pinyin",
      "quizLv2Desc": "8 questions · commander, payer par QR",
      "quizLv3Desc": "8 questions · taxi, métro et hôtel",
      "quizLv4Desc": "8 questions · que veut dire ce mot taïwanais ?",
      "quizLv5Desc": "8 questions · que dirait un vrai locuteur ?",
      "quizStart": "Commencer",
      "quizBest": "Meilleur {s}/{n}",
      "quizNoBest": "Pas encore joué",
      "quizBack": "Retour aux niveaux",
      "quizQof": "{i} / {n}",
      "quizScore": "Score {s}",
      "quizPromptTone": "Quel est ce ton ?",
      "quizPromptPinyin": "Que signifie cette syllabe ?",
      "quizPromptMeaning": "Que signifie cette phrase ?",
      "quizPromptPhrase": "Quelle phrase utilisez-vous ici ?",
      "quizPromptTw": "Que signifie cette phrase taïwanaise ?",
      "quizPromptTextbook": "Que dirait un vrai Chinois ?",
      "tone1": "1er ton",
      "tone2": "2e ton",
      "tone3": "3e ton",
      "tone4": "4e ton",
      "quizCorrect": "Correct ! 🎉",
      "quizWrong": "Pas tout à fait — la bonne réponse est surlignée.",
      "quizNext": "Suivant →",
      "quizSeeResult": "Voir le résultat →",
      "quizResultTitle": "Niveau terminé !",
      "quizResultScore": "{s} / {n} correctes",
      "quizResultPerfect": "Sans faute ! Vous parlez comme un local.",
      "quizResultGreat": "Excellent — vous connaissez vraiment votre chinois.",
      "quizResultGood": "Bien joué — revoyez les cartes SAMPLE et réessayez.",
      "quizResultTry": "Bon début — parcourez l’onglet et revenez plus fort.",
      "quizShare": "Partager le résultat",
      "quizShareCopied": "Copié dans le presse-papiers !",
      "quizPlayAgain": "Rejouer",
      "quizNextLevel": "Niveau suivant →",
      "quizAllLevels": "← Tous les niveaux",
      "quizShareTitle": "MalPop Chinese — Quiz de survie",
      "quizShareLine": "{lv} {name} : {s}/{n}",
      "quizRankPerfect": "Score parfait",
      "quizRankGreat": "Presque parfait",
      "quizRankGood": "Prêt pour le voyage",
      "quizRankLow": "Explorateur débutant",
      "proTitle": "MalPop Pro",
      "proSub": "Débloquez chaque mot, phrase, structure, carte régionale, carte manuel-vs-réel, série de registre et phrase rizz PRO.",
      "priceMonthly": "Mensuel",
      "priceMonthlySub": "Annulable à tout moment",
      "priceYearly": "Annuel",
      "priceYearlySub": "Essai de 7 jours au lancement · 4,17 $/mois",
      "saveBadge": "ÉCONOMISEZ 40 %",
      "priceLifetime": "À vie (lancement)",
      "priceLifetimeSub": "Prix de lancement · à garder pour toujours",
      "perMo": "/mois",
      "perYr": "/an",
      "once": "une fois",
      "proCta": "Pro ouvre au lancement sur Google Play",
      "proFine": "Cet aperçu web est ouvert pour explorer. Pro se débloque avec la facturation Google Play au lancement de l’app.",
      "proNoteGeneric": "Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui porte SAMPLE est à vous dès maintenant.",
      "proNoteSurvival": "Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 6 par catégorie — sont ouvertes.",
      "proNoteDialects": "Les cartes régionales PRO ({dialP} sur {dial}) se débloquent avec MalPop Pro. {dialS} cartes SAMPLE — 10 Continent vs Taïwan et 5 dans chaque autre région — sont ouvertes.",
      "proNoteTextbook": "Les cartes manuel-vs-réel PRO ({tbP} sur {tb}) se débloquent avec MalPop Pro. {tbS} cartes SAMPLE sont ouvertes.",
      "qaUnlock": "Aperçu QA : tout débloquer sur cet appareil",
      "qaLock": "Aperçu QA : verrouiller à nouveau",
      "proUnlockedToast": "Aperçu Pro activé — chaque élément PRO est débloqué.",
      "proLockedToast": "Aperçu Pro désactivé — limites SAMPLE rétablies.",
      "soonToast": "Pro ouvre au lancement — profitez des éléments SAMPLE en attendant.",
      "close": "Fermer",
      "footTerms": "Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts ; les éléments PRO se débloquent avec MalPop Pro. Toutes les phrases sont du contenu original, non copié de manuels, d’émissions ou d’éditeurs.",
      "footPrivacy": "Politique de confidentialité",
      "footContact": "Contact",
      "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0",
      "ttsUnsupported": "La synthèse vocale n’est pas disponible dans ce navigateur — lisez le pinyin à voix haute.",
      "questTitle": "🔥 Quête quotidienne de 3 min",
      "questAria": "Quête quotidienne de 3 minutes",
      "questProgress": "{n} / 3 faits",
      "questListen": "Écouter 3 fois",
      "questSave": "Enregistrer 1 favori",
      "questQuiz": "Terminer 1 quiz",
      "questDone": "Quête terminée ! 🎉 Revenez demain.",
      "tabVocab": "📚 Vocabulaire ({voc})",
      "tabVibe": "🌡️ Registre ({vb})",
      "vocTitle": "Vocabulaire — {voc} mots essentiels",
      "vocSub": "10 catégories × 400 mots fréquents. Touchez 🔊 pour entendre le mot, puis la phrase d’exemple à 1.0x ou 0.8x. ⭐ garde pour plus tard.",
      "vocSearch": "Rechercher chinois, pinyin ou français…",
      "vocAll": "Tout · {n}",
      "vocSaved": "⭐ Enregistrés · {n}",
      "vocCount": "{n} mots",
      "vocCountOne": "1 mot",
      "vocExLabel": "EXEMPLE",
      "vocEmptySearch": "Aucun mot ne correspond à votre recherche. Essayez un autre mot.",
      "vocEmptySaved": "Aucun mot enregistré — touchez ⭐ sur un mot pour le garder ici.",
      "vocEmptyCat": "Aucun mot dans cette catégorie pour l’instant.",
      "proNoteVocab": "Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont ouverts.",
      "vibeTitle": "Curseur de registre — {vb} trios de politesse",
      "vibeSub": "Une situation à trois températures sociales : familier → poli → formel. Faites glisser le curseur et entendez la différence.",
      "vibeSegAria": "Section registre",
      "vibeSegSlider": "🌡️ Curseur · {vb}",
      "vibeSegRizz": "💘 Rizz · {rz}",
      "vibeCount": "{n} situations",
      "vibeCountOne": "1 situation",
      "vibeEmpty": "Aucune situation dans cette catégorie pour l’instant.",
      "vibeLvCasual": "Niv. 1 · Familier",
      "vibeLvPolite": "Niv. 2 · Poli",
      "vibeLvFormal": "Niv. 3 · Formel",
      "vibeLvCasualSub": "amis · parlé",
      "vibeLvPoliteSub": "poli · voyage",
      "vibeLvFormalSub": "formel · affaires",
      "vibeSliderAria": "Niveau de politesse : familier, poli ou formel",
      "proNoteVibe": "Les séries de registre PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} séries SAMPLE — la première de chaque catégorie — sont ouvertes.",
      "rizzTitle": "💘 Drague & Compliments — {rz} phrases",
      "rizzSub": "Des compliments et ouvertures de conversation élégants et tout public, en 3 styles : Mignon / Familier · Doux / Poli · Style drama chinois. Chaque carte dit quand l’utiliser — et quand l’éviter.",
      "rizzAll": "Tout · {n}",
      "rizzSaved": "⭐ Enregistrés · {n}",
      "rizzCount": "{n} phrases",
      "rizzCountOne": "1 phrase",
      "rizzTip": "QUAND L’UTILISER",
      "rizzEmpty": "Aucune phrase dans ce style pour l’instant.",
      "proNoteRizz": "Les phrases rizz PRO ({rzP} sur {rz}) se débloquent avec MalPop Pro. {rzS} phrases SAMPLE — 2 par style — sont ouvertes.",
      "loop3": "🔁 3x",
      "loop3Aria": "Lire 3 fois : 1.0x, 0.8x, 1.0x",
      "loopStopAria": "Arrêter la répétition",
      "gsearchBtn": "Rechercher",
      "gsearchAria": "Rechercher dans tous les onglets",
      "gsearchTitle": "🔍 Tout rechercher",
      "gsearchPh": "Rechercher hanzi, pinyin ou votre langue…",
      "gsearchHint": "{n} résultats dans tous les onglets",
      "gsearchEmpty": "Aucun résultat — essayez un autre mot.",
      "gsearchStart": "Tapez un mot en chinois, pinyin ou dans votre langue pour chercher dans tous les onglets à la fois.",
      "gsearchGo": "Ouvrir l’onglet",
      "tabPlaces": "🏯 Top 30 Chine",
      "tabCfood": "🥟 C-Food 30",
      "tabReview": "🔁 Révision",
      "tabReviewN": "🔁 Révision ({n})",
      "placesTitle": "Top 30 Chine — lieux incontournables",
      "placesSub": "30 lieux emblématiques en Chine continentale, à Hong Kong, Macao et Taïwan. Résumés en 4 langues, astuces transport et billets, et une phrase locale à dire sur place.",
      "placesCount": "{n} lieux",
      "placesCountOne": "1 lieu",
      "placesPhraseTag": "DITES CECI",
      "placesTipTag": "ASTUCE",
      "cfoodTitle": "C-Food 30 — quoi commander et comment demander",
      "cfoodSub": "30 plats et boissons avec intro en 4 langues, phrase pour commander, jauge de piment et phrases pour vérifier les allergies coriandre / cacahuète.",
      "cfoodCount": "{n} plats",
      "cfoodCountOne": "1 plat",
      "cfoodOrderTag": "COMMANDER",
      "cfoodCheckTag": "VÉRIFIER",
      "cfoodTipTag": "GARNITURE",
      "cfoodSpice": "Piment",
      "spice0": "Pas épicé",
      "spice1": "Légèrement épicé",
      "spice2": "Épicé",
      "spice3": "Très épicé",
      "revTitle": "🔁 Carnet de révision — répétition espacée",
      "revSub": "Tout ce que vous ratez au Quiz ou au Lab de registre est enregistré ici automatiquement, ou touchez 🔁 sur une carte. Révisez à 1 · 3 · 7 · 14 jours : une bonne réponse fait monter d’une boîte ; une erreur remet à 1 jour.",
      "revToday": "À réviser aujourd’hui : {n}",
      "revToday0": "Rien à réviser aujourd’hui — beau travail ! 🎉",
      "revEmpty": "Votre carnet de révision est vide. Ratez une question de quiz ou touchez 🔁 sur une carte pour commencer.",
      "revAdd": "🔁 Révision",
      "revAdded": "Ajouté à votre carnet de révision 🔁",
      "revRemoved": "Retiré de la révision",
      "revReveal": "Voir le sens",
      "revKnew": "✅ Su",
      "revForgot": "❌ Oublié",
      "revNext": "Carte suivante →",
      "revDone": "Tour terminé ! 🎉",
      "revBox": "Boîte {n}/4 · prochain dans {d} jour(s)",
      "revAllDone": "Toutes les cartes dues sont révisées. Revenez demain !",
      "revStart": "Commencer la révision",
      "vibeSegLab": "🌡️ Lab Quiz",
      "labTitle": "🌡️ Lab Quiz de registre — choisissez la bonne température",
      "labSub": "Lisez la scène, puis choisissez la phrase au bon registre social : familier · poli · formel. Les mauvaises réponses expliquent pourquoi et partent directement dans votre carnet de révision.",
      "labPrompt": "Dites-le à cette température : {lv}",
      "labQof": "Question {i} / {n}",
      "labCorrect": "Correct ! 🎉",
      "labWrong": "Pas tout à fait — la bonne réponse est surlignée.",
      "labWhy": "Pourquoi : {note}",
      "labResultTitle": "Lab Quiz terminé !",
      "labScore": "{s} / {n} correctes",
      "labAgain": "Rejouer",
      "labNext": "Suivant →",
      "labSeeResult": "Voir le résultat →",
      "labStart": "Commencer le Lab Quiz",
      "labNeed": "Bonne réponse : {zh}",
      "gsPlaces": "🏯 Lieux",
      "gsCfood": "🥟 Cuisine"
    },
    de: {
      "wpText": "cn.malpop.com · v2.0",
      "langAria": "Lernsprache",
      "streakOne": "🔥 1 Tag in Folge",
      "streakMany": "🔥 {n} Tage in Folge",
      "heroTitle": "Sprich echtes Chinesisch,<br>Schluck für Schluck.",
      "heroSub": "5 Töne + 40 Silben · {voc} Wortschatz · {pat} Muster · {vb} Tonfall · {rz} Rizz · {surv} Überleben · {dial} regional · {tb} Lehrbuch vs. Realität · {pl} China Top 30 · {cf} C-Food 30 · 🔁 SRS",
      "phonTitle": "Pinyin",
      "phonSample": "Stil „nǐ hǎo“",
      "tabPinyin": "🔤 Pinyin & Töne",
      "tabPatterns": "🧩 Muster ({pat})",
      "tabSurvival": "🧳 Überleben ({surv})",
      "tabDialects": "🌏 Regional ({dial})",
      "tabTextbook": "📚 Lehrbuch vs. Realität ({tb})",
      "tabQuiz": "🎮 Quiz · 5 Stufen",
      "tabAria": "Modi",
      "pyTitle": "Pinyin & Töne — 5 Töne + 40 Silben",
      "pySub": "Tippe auf eine Tonkurve oder eine Silbenkachel, um sie zu hören. Fünf Töne mit Beispielwörtern und Tipps sowie 40 essenzielle Silben des Mandarin.",
      "pyPillAll": "Alle · 45",
      "pyPillTones": "Töne · 5",
      "pyPillSyl": "Silben · 40",
      "pyToneSecTitle": "Die 5 Töne",
      "pySylSecTitle": "40 essenzielle Silben",
      "pyToneLabel": "Ton {n}",
      "pyToneNeutral": "Neutraler Ton",
      "pyPitch": "Tonhöhe {p}",
      "pySound": "Pinyin",
      "pySample": "Beispielwort",
      "pyTip": "Aussprache-Tipp",
      "pyListen": "Hören",
      "pySlow": "Langsam 0.8x",
      "pyWord": "Wort hören",
      "pyFoot": "Tipp: Chinesisch ist eine Tonsprache — dieselbe Silbe „ma“ kann je nach Ton Mama, taub, Pferd oder schimpfen bedeuten. Lerne zuerst die 4 Töne, dann werden die Silben lebendig.",
      "patTitle": "Kernmuster — {pat} Formeln",
      "patSub": "Anfänger {patB} · Reise/Alltag {patT} · Höflich/Natürlich {patD}. Tausche die Bausteine und sprich — jedes Muster kommt mit zwei sofort nutzbaren Beispielen.",
      "patPillAll": "Alle · {n}",
      "patSearch": "Muster, Pinyin oder Deutsch suchen…",
      "patCount": "{n} Muster",
      "patCountOne": "1 Muster",
      "patSlotTag": "BAUSTEIN",
      "patNuanceTag": "NUANCE",
      "patAllDesc": "Alle drei Stufen in einer Liste — filtere nach Stufe oder suche auf Chinesisch, Pinyin oder in deiner Sprache.",
      "patEmptySearch": "Keine Muster passen zu deiner Suche. Versuche ein anderes Wort.",
      "proNotePatterns": "PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind jetzt offen.",
      "survTitle": "Reise-Überleben — {surv} Sätze",
      "survSub": "8 Alltagssituationen × 125 Sätze. Tippe auf 🔊 zum Hören, 🐢 für langsam, ⭐ zum Speichern.",
      "survAll": "Alle · {n}",
      "survSaved": "⭐ Gespeichert · {n}",
      "survSearch": "Chinesisch, Pinyin oder Deutsch suchen…",
      "survClear": "Suche löschen",
      "survCount": "{n} Sätze",
      "survCountOne": "1 Satz",
      "metaHint": "{s} SAMPLE · {p} PRO · tippe auf 🔊 zum Hören",
      "sample": "SAMPLE",
      "pro": "PRO",
      "tipTag": "TIPP",
      "noteTag": "HINWEIS",
      "vibeTag": "TONFALL",
      "listen": "Hören 1.0x",
      "slow": "Langsam 0.8x",
      "survLock": "🔒 Mit MalPop Pro freischalten",
      "survSavedOn": "Zu deiner Liste gespeichert ⭐",
      "survSavedOff": "Aus Gespeichertem entfernt",
      "survEmptySearch": "Keine Sätze passen zu deiner Suche. Versuche ein anderes Wort.",
      "survEmptySaved": "Noch keine gespeicherten Sätze — tippe auf ⭐ bei einem Satz, um ihn hier zu behalten.",
      "survEmptyCat": "Noch keine Sätze in dieser Kategorie.",
      "survMore": "Mehr anzeigen · {n} übrig",
      "starAria": "Satz speichern",
      "starAriaOn": "Aus Gespeichertem entfernen",
      "catAllDesc": "Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.",
      "catSavedDesc": "Deine markierten Sätze bleiben auf diesem Gerät (localStorage).",
      "dialTitle": "Festland vs. Taiwan & regional — {dial} Vergleiche",
      "dialSub": "Festland vs. Taiwan · Kantonesisch · Shanghaierisch · Peking · Sichuan · Dongbei. Gleiche Bedeutung, anderer Tonfall.",
      "dialAll": "Alle · {n}",
      "dialMeaning": "Bedeutung",
      "dialEmpty": "Noch keine Vergleiche in dieser Region.",
      "textbookTitle": "Lehrbuch vs. echtes Chinesisch — {tb} Karten",
      "textbookSub": "Was das Lehrbuch lehrt … und was Chinesen wirklich sagen. Nur eigene Formulierungen.",
      "textbookTextbook": "Lehrbuch",
      "textbookReal": "Echtes Leben",
      "quizTitle": "5-Stufen-Überlebensquiz",
      "quizSub": "Fünf Stufen, je acht Fragen: Töne & Pinyin → Bestellen & Bezahlen → Reisen & Wegbeschreibungen → Festland vs. Taiwan → Lehrbuch vs. Realität. Sofortiges Feedback und eine teilbare Ergebniskarte.",
      "quizLvBadge": "STUFE {n}",
      "quizLv1Name": "Töne & Pinyin",
      "quizLv2Name": "Bestellen & Bezahlen",
      "quizLv3Name": "Reisen & Wegbeschreibungen",
      "quizLv4Name": "Festland vs. Taiwan",
      "quizLv5Name": "Lehrbuch vs. Realität",
      "quizLv1Desc": "8 Fragen · Töne und Pinyin-Silben",
      "quizLv2Desc": "8 Fragen · Essen bestellen, per QR bezahlen",
      "quizLv3Desc": "8 Fragen · Taxi, Metro und Hotel",
      "quizLv4Desc": "8 Fragen · Was bedeutet dieses Taiwan-Wort?",
      "quizLv5Desc": "8 Fragen · Was würde ein Muttersprachler sagen?",
      "quizStart": "Start",
      "quizBest": "Bestwert {s}/{n}",
      "quizNoBest": "Noch nicht gespielt",
      "quizBack": "Zurück zu den Stufen",
      "quizQof": "{i} / {n}",
      "quizScore": "Punkte {s}",
      "quizPromptTone": "Welcher Ton ist das?",
      "quizPromptPinyin": "Was bedeutet diese Silbe?",
      "quizPromptMeaning": "Was bedeutet diese Wendung?",
      "quizPromptPhrase": "Welchen Satz verwendest du hier?",
      "quizPromptTw": "Was bedeutet diese Taiwan-Wendung?",
      "quizPromptTextbook": "Was würde ein echter Chinese sagen?",
      "tone1": "1. Ton",
      "tone2": "2. Ton",
      "tone3": "3. Ton",
      "tone4": "4. Ton",
      "quizCorrect": "Richtig! 🎉",
      "quizWrong": "Nicht ganz — die richtige Antwort ist markiert.",
      "quizNext": "Weiter →",
      "quizSeeResult": "Ergebnis ansehen →",
      "quizResultTitle": "Stufe abgeschlossen!",
      "quizResultScore": "{s} / {n} richtig",
      "quizResultPerfect": "Fehlerlos! Du sprichst wie ein Einheimischer.",
      "quizResultGreat": "Ausgezeichnet — du kennst dein Chinesisch wirklich.",
      "quizResultGood": "Gut gemacht — sieh dir die SAMPLE-Karten an und versuche es noch einmal.",
      "quizResultTry": "Guter Anfang — schau dich im Tab um und komm stärker zurück.",
      "quizShare": "Ergebnis teilen",
      "quizShareCopied": "In die Zwischenablage kopiert!",
      "quizPlayAgain": "Nochmal spielen",
      "quizNextLevel": "Nächste Stufe →",
      "quizAllLevels": "← Alle Stufen",
      "quizShareTitle": "MalPop Chinese — Überlebensquiz",
      "quizShareLine": "{lv} {name}: {s}/{n}",
      "quizRankPerfect": "Perfekte Punktzahl",
      "quizRankGreat": "Fast perfekt",
      "quizRankGood": "Reisebereit",
      "quizRankLow": "Frischer Entdecker",
      "proTitle": "MalPop Pro",
      "proSub": "Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Regionalkarte, jede Lehrbuch-vs.-Realität-Karte, jedes Tonfall-Set und jede Rizz-Zeile frei.",
      "priceMonthly": "Monatlich",
      "priceMonthlySub": "Jederzeit kündbar",
      "priceYearly": "Jährlich",
      "priceYearlySub": "7 Tage Test beim Start · 4,17 $/Monat",
      "saveBadge": "40 % SPAREN",
      "priceLifetime": "Lifetime zum Start",
      "priceLifetimeSub": "Startpreis · für immer behalten",
      "perMo": "/Monat",
      "perYr": "/Jahr",
      "once": "einmalig",
      "proCta": "Pro öffnet mit dem Google-Play-Start",
      "proFine": "Diese Web-Vorschau ist offen zum Stöbern. Pro wird beim App-Start über Google Play abgerechnet.",
      "proNoteGeneric": "PRO-Elemente werden beim Start mit MalPop Pro freigeschaltet. Alles mit SAMPLE kannst du jetzt erkunden.",
      "proNoteSurvival": "PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 6 pro Kategorie — sind jetzt offen.",
      "proNoteDialects": "PRO-Regionalkarten ({dialP} von {dial}) werden mit MalPop Pro freigeschaltet. {dialS} SAMPLE-Karten — 10 Festland vs. Taiwan und 5 pro anderer Region — sind jetzt offen.",
      "proNoteTextbook": "PRO-Lehrbuch-vs.-Realität-Karten ({tbP} von {tb}) werden mit MalPop Pro freigeschaltet. {tbS} SAMPLE-Karten sind jetzt offen.",
      "qaUnlock": "QA-Vorschau: alles auf diesem Gerät freischalten",
      "qaLock": "QA-Vorschau: wieder sperren",
      "proUnlockedToast": "Pro-Vorschau ist an — jedes PRO-Element ist freigeschaltet.",
      "proLockedToast": "Pro-Vorschau aus — SAMPLE-Grenzen wiederhergestellt.",
      "soonToast": "Pro öffnet beim Start — genieße bis dahin die SAMPLE-Elemente.",
      "close": "Schließen",
      "footTerms": "Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind offen; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Sendungen oder von Verlagen kopiert.",
      "footPrivacy": "Datenschutzerklärung",
      "footContact": "Kontakt",
      "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0",
      "ttsUnsupported": "Sprachausgabe ist in diesem Browser nicht verfügbar — lies das Pinyin stattdessen laut vor.",
      "questTitle": "🔥 Tägliche 3-Minuten-Quest",
      "questAria": "Tägliche 3-Minuten-Quest",
      "questProgress": "{n} / 3 erledigt",
      "questListen": "3-mal hören",
      "questSave": "1 Lesezeichen speichern",
      "questQuiz": "1 Quiz abschließen",
      "questDone": "Quest geschafft! 🎉 Komm morgen wieder.",
      "tabVocab": "📚 Wortschatz ({voc})",
      "tabVibe": "🌡️ Tonfall ({vb})",
      "vocTitle": "Wortschatz — {voc} wichtige Wörter",
      "vocSub": "10 Kategorien × 400 häufig verwendete Wörter. Tippe auf 🔊 für das Wort und dann den Beispielsatz mit 1.0x oder 0.8x. ⭐ speichert für später.",
      "vocSearch": "Chinesisch, Pinyin oder Deutsch suchen…",
      "vocAll": "Alle · {n}",
      "vocSaved": "⭐ Gespeichert · {n}",
      "vocCount": "{n} Wörter",
      "vocCountOne": "1 Wort",
      "vocExLabel": "BEISPIEL",
      "vocEmptySearch": "Keine Wörter passen zu deiner Suche. Versuche ein anderes Wort.",
      "vocEmptySaved": "Noch keine gespeicherten Wörter — tippe auf ⭐ bei einem Wort, um es hier zu behalten.",
      "vocEmptyCat": "Noch keine Wörter in dieser Kategorie.",
      "proNoteVocab": "PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind jetzt offen.",
      "vibeTitle": "Tonfall-Slider — {vb} Höflichkeits-Trios",
      "vibeSub": "Eine Situation bei drei sozialen Temperaturen: locker → höflich → formell. Ziehe den Regler und höre den Unterschied.",
      "vibeSegAria": "Tonfall-Bereich",
      "vibeSegSlider": "🌡️ Slider · {vb}",
      "vibeSegRizz": "💘 Rizz · {rz}",
      "vibeCount": "{n} Situationen",
      "vibeCountOne": "1 Situation",
      "vibeEmpty": "Noch keine Situationen in dieser Kategorie.",
      "vibeLvCasual": "Stufe 1 · Locker",
      "vibeLvPolite": "Stufe 2 · Höflich",
      "vibeLvFormal": "Stufe 3 · Formell",
      "vibeLvCasualSub": "Freunde · gesprochen",
      "vibeLvPoliteSub": "höflich · Reise",
      "vibeLvFormalSub": "formell · Business",
      "vibeSliderAria": "Höflichkeitsstufe: locker, höflich oder formell",
      "proNoteVibe": "PRO-Tonfall-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste jeder Kategorie — sind jetzt offen.",
      "rizzTitle": "💘 Flirten & Komplimente — {rz} Zeilen",
      "rizzSub": "Geschmackvolle, jugendfreie Komplimente und spielerische Anmacher in 3 Tonfällen: Süß / Locker · Charmant / Höflich · C-Drama-Stil. Jede Karte sagt, wann du sie nutzt — und wann nicht.",
      "rizzAll": "Alle · {n}",
      "rizzSaved": "⭐ Gespeichert · {n}",
      "rizzCount": "{n} Zeilen",
      "rizzCountOne": "1 Zeile",
      "rizzTip": "WANN NUTZEN",
      "rizzEmpty": "Noch keine Zeilen in diesem Tonfall.",
      "proNoteRizz": "PRO-Rizz-Zeilen ({rzP} von {rz}) werden mit MalPop Pro freigeschaltet. {rzS} SAMPLE-Zeilen — 2 pro Tonfall — sind jetzt offen.",
      "loop3": "🔁 3x",
      "loop3Aria": "3-mal abspielen: 1.0x, 0.8x, 1.0x",
      "loopStopAria": "Wiederholung stoppen",
      "gsearchBtn": "Suchen",
      "gsearchAria": "Alle Tabs durchsuchen",
      "gsearchTitle": "🔍 Alles durchsuchen",
      "gsearchPh": "Hanzi, Pinyin oder deine Sprache suchen…",
      "gsearchHint": "{n} Treffer in allen Tabs",
      "gsearchEmpty": "Keine Treffer — versuche ein anderes Wort.",
      "gsearchStart": "Gib ein Wort auf Chinesisch, Pinyin oder in deiner Sprache ein, um alle Tabs gleichzeitig zu durchsuchen.",
      "gsearchGo": "Tab öffnen",
      "tabPlaces": "🏯 China Top 30",
      "tabCfood": "🥟 C-Food 30",
      "tabReview": "🔁 Wiederholung",
      "tabReviewN": "🔁 Wiederholung ({n})",
      "placesTitle": "China Top 30 — sehenswerte Orte",
      "placesSub": "30 ikonische Orte auf dem Festland, in Hongkong, Macau und Taiwan. Zusammenfassungen in 4 Sprachen, Verkehrs- und Ticket-Tipps und ein lokaler Satz für vor Ort.",
      "placesCount": "{n} Orte",
      "placesCountOne": "1 Ort",
      "placesPhraseTag": "SAG DAS",
      "placesTipTag": "TIPP",
      "cfoodTitle": "C-Food 30 — was bestellen und wie fragen",
      "cfoodSub": "30 Gerichte und Getränke mit Einführung in 4 Sprachen, Bestellsatz, Schärfe-Skala und Sätzen zur Allergiekontrolle (Koriander / Erdnuss).",
      "cfoodCount": "{n} Gerichte",
      "cfoodCountOne": "1 Gericht",
      "cfoodOrderTag": "BESTELLEN",
      "cfoodCheckTag": "PRÜFEN",
      "cfoodTipTag": "BELAG",
      "cfoodSpice": "Schärfe",
      "spice0": "Nicht scharf",
      "spice1": "Leicht scharf",
      "spice2": "Scharf",
      "spice3": "Sehr scharf",
      "revTitle": "🔁 Wiederholungsheft — verteiltes Wiederholen",
      "revSub": "Alles, was du im Quiz oder im Tonfall-Labor verpasst, wird hier automatisch gespeichert — oder tippe auf 🔁 an einer Karte. Wiederhole nach 1 · 3 · 7 · 14 Tagen: richtig heißt eine Box weiter; falsch setzt auf 1 Tag zurück.",
      "revToday": "Heute fällig: {n}",
      "revToday0": "Heute nichts fällig — gut gemacht! 🎉",
      "revEmpty": "Dein Wiederholungsheft ist leer. Verpasse eine Quizfrage oder tippe auf 🔁 an einer Karte, um zu starten.",
      "revAdd": "🔁 Wiederholen",
      "revAdded": "Zum Wiederholungsheft hinzugefügt 🔁",
      "revRemoved": "Aus der Wiederholung entfernt",
      "revReveal": "Bedeutung zeigen",
      "revKnew": "✅ Gewusst",
      "revForgot": "❌ Vergessen",
      "revNext": "Nächste Karte →",
      "revDone": "Runde geschafft! 🎉",
      "revBox": "Box {n}/4 · nächstes Mal in {d} Tag(en)",
      "revAllDone": "Alle fälligen Karten wiederholt. Komm morgen wieder!",
      "revStart": "Wiederholung starten",
      "vibeSegLab": "🌡️ Laborquiz",
      "labTitle": "🌡️ Tonfall-Laborquiz — wähle die richtige Temperatur",
      "labSub": "Lies die Szene und wähle den Satz mit der richtigen sozialen Temperatur: locker · höflich · formell. Falsche Antworten erklären warum und landen direkt in deinem Wiederholungsheft.",
      "labPrompt": "Sag es bei dieser Temperatur: {lv}",
      "labQof": "Frage {i} / {n}",
      "labCorrect": "Richtig! 🎉",
      "labWrong": "Nicht ganz — die richtige Antwort ist markiert.",
      "labWhy": "Warum: {note}",
      "labResultTitle": "Laborquiz abgeschlossen!",
      "labScore": "{s} / {n} richtig",
      "labAgain": "Nochmal spielen",
      "labNext": "Weiter →",
      "labSeeResult": "Ergebnis ansehen →",
      "labStart": "Laborquiz starten",
      "labNeed": "Richtige Antwort: {zh}",
      "gsPlaces": "🏯 Orte",
      "gsCfood": "🥟 C-Food"
    },
    id: {
      "wpText": "cn.malpop.com · v2.0",
      "langAria": "Bahasa belajar",
      "streakOne": "🔥 Streak 1 hari",
      "streakMany": "🔥 Streak {n} hari",
      "heroTitle": "Bicara bahasa Mandarin asli,<br>sedikit demi sedikit.",
      "heroSub": "5 nada + 40 suku kata · {voc} kosakata · {pat} pola · {vb} gaya bicara · {rz} rizz · {surv} bertahan hidup · {dial} regional · {tb} buku vs nyata · {pl} 30 Wisata China · {cf} 30 C-Food · 🔁 SRS",
      "phonTitle": "Pinyin",
      "phonSample": "gaya “nǐ hǎo”",
      "tabPinyin": "🔤 Pinyin & Nada",
      "tabPatterns": "🧩 Pola ({pat})",
      "tabSurvival": "🧳 Bertahan Hidup ({surv})",
      "tabDialects": "🌏 Regional ({dial})",
      "tabTextbook": "📚 Buku vs Nyata ({tb})",
      "tabQuiz": "🎮 Kuis · 5 Level",
      "tabAria": "Mode",
      "pyTitle": "Pinyin & Nada — 5 nada + 40 suku kata",
      "pySub": "Ketuk kurva nada atau ubin suku kata untuk mendengarnya. Lima nada dengan contoh kata dan tips, plus 40 suku kata penting bahasa Mandarin.",
      "pyPillAll": "Semua · 45",
      "pyPillTones": "Nada · 5",
      "pyPillSyl": "Suku kata · 40",
      "pyToneSecTitle": "5 nada",
      "pySylSecTitle": "40 suku kata penting",
      "pyToneLabel": "Nada {n}",
      "pyToneNeutral": "Nada netral",
      "pyPitch": "Tinggi nada {p}",
      "pySound": "Pinyin",
      "pySample": "Contoh kata",
      "pyTip": "Tips pelafalan",
      "pyListen": "Dengar",
      "pySlow": "Pelan 0.8x",
      "pyWord": "Dengar kata",
      "pyFoot": "Tips: bahasa Mandarin adalah bahasa bernada — suku kata “ma” yang sama bisa berarti ibu, kebas, kuda, atau memarahi tergantung nadanya. Pelajari 4 nada dulu, lalu suku katanya jadi hidup.",
      "patTitle": "Pola inti — {pat} rumus",
      "patSub": "Pemula {patB} · Perjalanan/Harian {patT} · Sopan/Alami {patD}. Ganti isiannya lalu bicara — tiap pola punya dua contoh siap pakai.",
      "patPillAll": "Semua · {n}",
      "patSearch": "Cari pola, pinyin, atau bahasa Indonesia…",
      "patCount": "{n} pola",
      "patCountOne": "1 pola",
      "patSlotTag": "ISIAN",
      "patNuanceTag": "NUANSA",
      "patAllDesc": "Ketiga level dalam satu daftar — filter menurut level atau cari dalam bahasa Mandarin, pinyin, atau bahasa Anda.",
      "patEmptySearch": "Tidak ada pola yang cocok dengan pencarian. Coba kata lain.",
      "proNotePatterns": "Pola PRO ({patP} dari {pat}) terbuka dengan MalPop Pro. {patS} pola SAMPLE sekarang terbuka.",
      "survTitle": "Bertahan Hidup Saat Jalan-jalan — {surv} frasa",
      "survSub": "8 situasi nyata × 125 frasa. Ketuk 🔊 untuk mendengar, 🐢 untuk pelan, ⭐ untuk disimpan.",
      "survAll": "Semua · {n}",
      "survSaved": "⭐ Tersimpan · {n}",
      "survSearch": "Cari Mandarin, pinyin, atau bahasa Indonesia…",
      "survClear": "Hapus pencarian",
      "survCount": "{n} frasa",
      "survCountOne": "1 frasa",
      "metaHint": "{s} SAMPLE · {p} PRO · ketuk 🔊 untuk mendengar",
      "sample": "SAMPLE",
      "pro": "PRO",
      "tipTag": "TIPS",
      "noteTag": "CATATAN",
      "vibeTag": "GAYA BICARA",
      "listen": "Dengar 1.0x",
      "slow": "Pelan 0.8x",
      "survLock": "🔒 Buka dengan MalPop Pro",
      "survSavedOn": "Disimpan ke daftar Anda ⭐",
      "survSavedOff": "Dihapus dari tersimpan",
      "survEmptySearch": "Tidak ada frasa yang cocok dengan pencarian. Coba kata lain.",
      "survEmptySaved": "Belum ada frasa tersimpan — ketuk ⭐ pada frasa mana pun untuk menyimpannya di sini.",
      "survEmptyCat": "Belum ada frasa di kategori ini.",
      "survMore": "Tampilkan lagi · sisa {n}",
      "starAria": "Simpan frasa",
      "starAriaOn": "Hapus dari tersimpan",
      "catAllDesc": "Semua kategori dalam satu daftar — filter menurut situasi atau cari dalam bahasa Anda.",
      "catSavedDesc": "Frasa bertanda bintang tetap di perangkat ini (localStorage).",
      "dialTitle": "Daratan vs Taiwan & Regional — {dial} perbandingan",
      "dialSub": "Daratan vs Taiwan · Kanton · Shanghai · Beijing · Sichuan · Dongbei. Makna sama, gaya berbeda.",
      "dialAll": "Semua · {n}",
      "dialMeaning": "Arti",
      "dialEmpty": "Belum ada perbandingan di wilayah ini.",
      "textbookTitle": "Buku vs Mandarin nyata — {tb} kartu",
      "textbookSub": "Apa yang diajarkan buku… dan apa yang benar-benar diucapkan orang Tionghoa. Semua kalimat asli.",
      "textbookTextbook": "Buku",
      "textbookReal": "Dunia nyata",
      "quizTitle": "Kuis Bertahan Hidup 5 Level",
      "quizSub": "Lima level, masing-masing delapan soal: Nada & Pinyin → Memesan & Bayar → Jalan-jalan & Arah → Daratan vs Taiwan → Buku vs Nyata. Umpan balik instan dan kartu hasil yang bisa dibagikan.",
      "quizLvBadge": "LV {n}",
      "quizLv1Name": "Nada & Pinyin",
      "quizLv2Name": "Memesan & Bayar",
      "quizLv3Name": "Jalan-jalan & Arah",
      "quizLv4Name": "Daratan vs Taiwan",
      "quizLv5Name": "Buku vs Nyata",
      "quizLv1Desc": "8 soal · nada dan suku kata pinyin",
      "quizLv2Desc": "8 soal · pesan makanan, bayar pakai QR",
      "quizLv3Desc": "8 soal · taksi, MRT, dan hotel",
      "quizLv4Desc": "8 soal · apa arti kata Taiwan itu?",
      "quizLv5Desc": "8 soal · apa yang akan diucapkan penutur asli?",
      "quizStart": "Mulai",
      "quizBest": "Terbaik {s}/{n}",
      "quizNoBest": "Belum dimainkan",
      "quizBack": "Kembali ke level",
      "quizQof": "{i} / {n}",
      "quizScore": "Skor {s}",
      "quizPromptTone": "Ini nada apa?",
      "quizPromptPinyin": "Apa arti suku kata ini?",
      "quizPromptMeaning": "Apa arti frasa ini?",
      "quizPromptPhrase": "Frasa mana yang Anda pakai di sini?",
      "quizPromptTw": "Apa arti frasa Taiwan ini?",
      "quizPromptTextbook": "Apa yang akan diucapkan orang Tionghoa asli?",
      "tone1": "Nada 1",
      "tone2": "Nada 2",
      "tone3": "Nada 3",
      "tone4": "Nada 4",
      "quizCorrect": "Benar! 🎉",
      "quizWrong": "Belum tepat — jawaban benar disorot.",
      "quizNext": "Lanjut →",
      "quizSeeResult": "Lihat hasil →",
      "quizResultTitle": "Level selesai!",
      "quizResultScore": "{s} / {n} benar",
      "quizResultPerfect": "Sempurna! Anda berbicara seperti orang lokal.",
      "quizResultGreat": "Luar biasa — Anda benar-benar menguasai Mandarin.",
      "quizResultGood": "Bagus — tinjau kartu SAMPLE lalu coba lagi.",
      "quizResultTry": "Awal yang bagus — jelajahi tab ini lalu kembali lebih siap.",
      "quizShare": "Bagikan hasil",
      "quizShareCopied": "Disalin ke clipboard!",
      "quizPlayAgain": "Main lagi",
      "quizNextLevel": "Level berikutnya →",
      "quizAllLevels": "← Semua level",
      "quizShareTitle": "MalPop Chinese — Kuis Bertahan Hidup",
      "quizShareLine": "{lv} {name}: {s}/{n}",
      "quizRankPerfect": "Skor Sempurna",
      "quizRankGreat": "Hampir Sempurna",
      "quizRankGood": "Siap Jalan",
      "quizRankLow": "Penjelajah Pemula",
      "proTitle": "MalPop Pro",
      "proSub": "Buka semua kata, frasa, pola, kartu regional, kartu buku-vs-nyata, set gaya bicara, dan kalimat rizz PRO.",
      "priceMonthly": "Bulanan",
      "priceMonthlySub": "Batalkan kapan saja",
      "priceYearly": "Tahunan",
      "priceYearlySub": "Uji coba 7 hari saat rilis · $4.17/bln",
      "saveBadge": "HEMAT 40%",
      "priceLifetime": "Seumur Hidup Saat Rilis",
      "priceLifetimeSub": "Harga rilis · miliki selamanya",
      "perMo": "/bln",
      "perYr": "/thn",
      "once": "sekali",
      "proCta": "Pro terbuka saat rilis di Google Play",
      "proFine": "Pratinjau web ini terbuka untuk dijelajahi. Pro terbuka lewat penagihan Google Play saat aplikasi dirilis.",
      "proNoteGeneric": "Item PRO terbuka dengan MalPop Pro saat rilis. Semua yang bertanda SAMPLE bisa Anda jelajahi sekarang.",
      "proNoteSurvival": "Frasa PRO ({survP} dari {surv}) terbuka dengan MalPop Pro. {survS} frasa SAMPLE — 6 di tiap kategori — sekarang terbuka.",
      "proNoteDialects": "Kartu regional PRO ({dialP} dari {dial}) terbuka dengan MalPop Pro. {dialS} kartu SAMPLE — 10 Daratan vs Taiwan dan 5 di setiap wilayah lain — sekarang terbuka.",
      "proNoteTextbook": "Kartu buku-vs-nyata PRO ({tbP} dari {tb}) terbuka dengan MalPop Pro. {tbS} kartu SAMPLE sekarang terbuka.",
      "qaUnlock": "Pratinjau QA: buka semua di perangkat ini",
      "qaLock": "Pratinjau QA: kunci lagi",
      "proUnlockedToast": "Pratinjau Pro aktif — semua item PRO terbuka.",
      "proLockedToast": "Pratinjau Pro nonaktif — batas SAMPLE dipulihkan.",
      "soonToast": "Pro terbuka saat rilis — nikmati item SAMPLE dulu.",
      "close": "Tutup",
      "footTerms": "Ketentuan: pratinjau edukatif. Item SAMPLE terbuka untuk dilihat; item PRO terbuka dengan MalPop Pro. Semua frasa adalah konten orisinal, bukan salinan buku teks, acara, atau penerbit mana pun.",
      "footPrivacy": "Kebijakan Privasi",
      "footContact": "Kontak",
      "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0",
      "ttsUnsupported": "Ucapan tidak tersedia di browser ini — baca pinyin dengan lantang sebagai gantinya.",
      "questTitle": "🔥 Misi 3 Menit Harian",
      "questAria": "Misi 3 menit harian",
      "questProgress": "{n} / 3 selesai",
      "questListen": "Dengar 3 kali",
      "questSave": "Simpan 1 penanda",
      "questQuiz": "Selesaikan 1 kuis",
      "questDone": "Misi selesai! 🎉 Kembali lagi besok.",
      "tabVocab": "📚 Kosakata ({voc})",
      "tabVibe": "🌡️ Gaya bicara ({vb})",
      "vocTitle": "Kosakata — {voc} kata penting",
      "vocSub": "10 kategori × 400 kata yang sering dipakai. Ketuk 🔊 untuk mendengar kata, lalu frasa contohnya di 1.0x atau 0.8x. ⭐ menyimpan untuk nanti.",
      "vocSearch": "Cari Mandarin, pinyin, atau bahasa Indonesia…",
      "vocAll": "Semua · {n}",
      "vocSaved": "⭐ Tersimpan · {n}",
      "vocCount": "{n} kata",
      "vocCountOne": "1 kata",
      "vocExLabel": "CONTOH",
      "vocEmptySearch": "Tidak ada kata yang cocok dengan pencarian. Coba kata lain.",
      "vocEmptySaved": "Belum ada kata tersimpan — ketuk ⭐ pada kata mana pun untuk menyimpannya di sini.",
      "vocEmptyCat": "Belum ada kata di kategori ini.",
      "proNoteVocab": "Kata PRO ({vocP} dari {voc}) terbuka dengan MalPop Pro. {vocS} kata SAMPLE sekarang terbuka.",
      "vibeTitle": "Slider Gaya Bicara — {vb} trio kesopanan",
      "vibeSub": "Satu situasi dalam tiga suhu sosial: santai → sopan → formal. Geser slider dan dengar bedanya.",
      "vibeSegAria": "Bagian gaya bicara",
      "vibeSegSlider": "🌡️ Slider · {vb}",
      "vibeSegRizz": "💘 Rizz · {rz}",
      "vibeCount": "{n} situasi",
      "vibeCountOne": "1 situasi",
      "vibeEmpty": "Belum ada situasi di kategori ini.",
      "vibeLvCasual": "Lv 1 · Santai",
      "vibeLvPolite": "Lv 2 · Sopan",
      "vibeLvFormal": "Lv 3 · Formal",
      "vibeLvCasualSub": "teman · lisan",
      "vibeLvPoliteSub": "sopan · jalan-jalan",
      "vibeLvFormalSub": "formal · bisnis",
      "vibeSliderAria": "Tingkat kesopanan: santai, sopan, atau formal",
      "proNoteVibe": "Set gaya bicara PRO ({vbP} dari {vb}) terbuka dengan MalPop Pro. {vbS} set SAMPLE — yang pertama di tiap kategori — sekarang terbuka.",
      "rizzTitle": "💘 Gombal & Pujian — {rz} kalimat",
      "rizzSub": "Pujian dan pembuka obrolan yang sopan, ramah segala usia, dalam 3 gaya: Manis / Santai · Halus / Sopan · Gaya Drakor Tiongkok. Tiap kartu memberi tahu kapan dipakai — dan kapan jangan.",
      "rizzAll": "Semua · {n}",
      "rizzSaved": "⭐ Tersimpan · {n}",
      "rizzCount": "{n} kalimat",
      "rizzCountOne": "1 kalimat",
      "rizzTip": "KAPAN DIPAKAI",
      "rizzEmpty": "Belum ada kalimat di gaya ini.",
      "proNoteRizz": "Kalimat rizz PRO ({rzP} dari {rz}) terbuka dengan MalPop Pro. {rzS} kalimat SAMPLE — 2 per gaya — sekarang terbuka.",
      "loop3": "🔁 3x",
      "loop3Aria": "Putar 3 kali: 1.0x, 0.8x, 1.0x",
      "loopStopAria": "Hentikan ulangan",
      "gsearchBtn": "Cari",
      "gsearchAria": "Cari di semua tab",
      "gsearchTitle": "🔍 Cari semuanya",
      "gsearchPh": "Cari Hanzi, pinyin, atau bahasa Anda…",
      "gsearchHint": "{n} hasil di semua tab",
      "gsearchEmpty": "Tidak ada hasil — coba kata lain.",
      "gsearchStart": "Ketik kata dalam bahasa Mandarin, pinyin, atau bahasa Anda untuk mencari di semua tab sekaligus.",
      "gsearchGo": "Buka tab",
      "tabPlaces": "🏯 30 Wisata China",
      "tabCfood": "🥟 30 C-Food",
      "tabReview": "🔁 Ulasan",
      "tabReviewN": "🔁 Ulasan ({n})",
      "placesTitle": "30 Wisata China — tempat wajib dikunjungi",
      "placesSub": "30 tempat ikonis di daratan Tiongkok, Hong Kong, Makau, dan Taiwan. Ringkasan 4 bahasa, tips transportasi dan tiket, serta frasa lokal untuk diucapkan di tempat.",
      "placesCount": "{n} tempat",
      "placesCountOne": "1 tempat",
      "placesPhraseTag": "UCAPKAN INI",
      "placesTipTag": "TIPS",
      "cfoodTitle": "C-Food 30 — apa yang dipesan dan cara bertanya",
      "cfoodSub": "30 makanan dan minuman dengan pengantar 4 bahasa, frasa pesanan, meter kepedasan, dan kalimat cek alergi ketumbar / kacang.",
      "cfoodCount": "{n} makanan",
      "cfoodCountOne": "1 makanan",
      "cfoodOrderTag": "PESAN",
      "cfoodCheckTag": "CEK",
      "cfoodTipTag": "TOPPING",
      "cfoodSpice": "Pedas",
      "spice0": "Tidak pedas",
      "spice1": "Agak pedas",
      "spice2": "Pedas",
      "spice3": "Sangat pedas",
      "revTitle": "🔁 Buku Ulasan — repetisi berjarak",
      "revSub": "Apa pun yang Anda lewatkan di Kuis atau Lab Gaya Bicara otomatis tersimpan di sini, atau ketuk 🔁 di kartu mana pun. Ulas pada 1 · 3 · 7 · 14 hari: benar naik satu kotak; salah kembali ke 1 hari.",
      "revToday": "Jatuh tempo hari ini: {n}",
      "revToday0": "Tidak ada yang jatuh tempo hari ini — kerja bagus! 🎉",
      "revEmpty": "Buku ulasan Anda kosong. Lewatkan satu soal kuis atau ketuk 🔁 di kartu mana pun untuk mulai.",
      "revAdd": "🔁 Ulas",
      "revAdded": "Ditambahkan ke buku ulasan 🔁",
      "revRemoved": "Dihapus dari ulasan",
      "revReveal": "Lihat arti",
      "revKnew": "✅ Ingat",
      "revForgot": "❌ Lupa",
      "revNext": "Kartu berikutnya →",
      "revDone": "Ronde selesai! 🎉",
      "revBox": "Kotak {n}/4 · berikutnya dalam {d} hari",
      "revAllDone": "Semua kartu jatuh tempo sudah diulas. Kembali lagi besok!",
      "revStart": "Mulai ulasan",
      "vibeSegLab": "🌡️ Kuis Lab",
      "labTitle": "🌡️ Kuis Lab Gaya Bicara — pilih suhu yang tepat",
      "labSub": "Baca situasinya, lalu pilih kalimat dengan suhu sosial yang tepat: santai · sopan · formal. Jawaban salah menjelaskan alasannya dan langsung masuk ke Buku Ulasan Anda.",
      "labPrompt": "Ucapkan pada suhu ini: {lv}",
      "labQof": "Soal {i} / {n}",
      "labCorrect": "Benar! 🎉",
      "labWrong": "Belum tepat — jawaban benar disorot.",
      "labWhy": "Alasan: {note}",
      "labResultTitle": "Kuis Lab selesai!",
      "labScore": "{s} / {n} benar",
      "labAgain": "Main lagi",
      "labNext": "Lanjut →",
      "labSeeResult": "Lihat hasil →",
      "labStart": "Mulai Kuis Lab",
      "labNeed": "Jawaban benar: {zh}",
      "gsPlaces": "🏯 Tempat",
      "gsCfood": "🥟 Kuliner"
    },
    pt: {
      "wpText": "cn.malpop.com · v2.0",
      "langAria": "Idioma de estudo",
      "streakOne": "🔥 Sequência de 1 dia",
      "streakMany": "🔥 Sequência de {n} dias",
      "heroTitle": "Fale chinês de verdade,<br>um pop de cada vez.",
      "heroSub": "5 tons + 40 sílabas · {voc} vocabulário · {pat} padrões · {vb} registro · {rz} rizz · {surv} sobrevivência · {dial} regional · {tb} livro vs real · {pl} China Top 30 · {cf} C-Food 30 · 🔁 SRS",
      "phonTitle": "Pinyin",
      "phonSample": "estilo “nǐ hǎo”",
      "tabPinyin": "🔤 Pinyin & Tons",
      "tabPatterns": "🧩 Padrões ({pat})",
      "tabSurvival": "🧳 Sobrevivência ({surv})",
      "tabDialects": "🌏 Regional ({dial})",
      "tabTextbook": "📚 Livro vs Real ({tb})",
      "tabQuiz": "🎮 Quiz · 5 níveis",
      "tabAria": "Modos",
      "pyTitle": "Pinyin & Tons — 5 tons + 40 sílabas",
      "pySub": "Toque em uma curva de tom ou em um bloco de sílaba para ouvir. Cinco tons com palavras de exemplo e dicas, mais 40 sílabas essenciais do mandarim.",
      "pyPillAll": "Todos · 45",
      "pyPillTones": "Tons · 5",
      "pyPillSyl": "Sílabas · 40",
      "pyToneSecTitle": "Os 5 tons",
      "pySylSecTitle": "40 sílabas essenciais",
      "pyToneLabel": "Tom {n}",
      "pyToneNeutral": "Tom neutro",
      "pyPitch": "Altura {p}",
      "pySound": "Pinyin",
      "pySample": "Palavra de exemplo",
      "pyTip": "Dica de pronúncia",
      "pyListen": "Ouvir",
      "pySlow": "Lento 0.8x",
      "pyWord": "Ouvir palavra",
      "pyFoot": "Dica: o chinês é uma língua tonal — a mesma sílaba “ma” pode significar mãe, dormente, cavalo ou brigar conforme o tom. Aprenda primeiro os 4 tons e as sílabas ganham vida.",
      "patTitle": "Padrões essenciais — {pat} fórmulas",
      "patSub": "Iniciante {patB} · Viagem/Dia a dia {patT} · Educado/Natural {patD}. Troque os espaços e fale — cada padrão vem com dois exemplos prontos para usar.",
      "patPillAll": "Todos · {n}",
      "patSearch": "Buscar padrões, pinyin ou português…",
      "patCount": "{n} padrões",
      "patCountOne": "1 padrão",
      "patSlotTag": "ESPAÇO",
      "patNuanceTag": "NUANCE",
      "patAllDesc": "Os três níveis em uma lista — filtre por nível ou busque em chinês, pinyin ou no seu idioma.",
      "patEmptySearch": "Nenhum padrão corresponde à busca. Tente outra palavra.",
      "proNotePatterns": "Padrões PRO ({patP} de {pat}) são liberados com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.",
      "survTitle": "Sobrevivência em viagem — {surv} frases",
      "survSub": "8 situações reais × 125 frases. Toque em 🔊 para ouvir, 🐢 para lento, ⭐ para salvar.",
      "survAll": "Todos · {n}",
      "survSaved": "⭐ Salvos · {n}",
      "survSearch": "Buscar chinês, pinyin ou português…",
      "survClear": "Limpar busca",
      "survCount": "{n} frases",
      "survCountOne": "1 frase",
      "metaHint": "{s} SAMPLE · {p} PRO · toque em 🔊 para ouvir",
      "sample": "SAMPLE",
      "pro": "PRO",
      "tipTag": "DICA",
      "noteTag": "NOTA",
      "vibeTag": "REGISTRO",
      "listen": "Ouvir 1.0x",
      "slow": "Lento 0.8x",
      "survLock": "🔒 Desbloqueie com o MalPop Pro",
      "survSavedOn": "Salvo na sua lista ⭐",
      "survSavedOff": "Removido dos salvos",
      "survEmptySearch": "Nenhuma frase corresponde à busca. Tente outra palavra.",
      "survEmptySaved": "Nenhuma frase salva ainda — toque em ⭐ em qualquer frase para guardá-la aqui.",
      "survEmptyCat": "Nenhuma frase nesta categoria ainda.",
      "survMore": "Mostrar mais · {n} restantes",
      "starAria": "Salvar frase",
      "starAriaOn": "Remover dos salvos",
      "catAllDesc": "Todas as categorias em uma lista — filtre por situação ou busque no seu idioma.",
      "catSavedDesc": "Suas frases marcadas ficam neste aparelho (localStorage).",
      "dialTitle": "Continente vs Taiwan & Regional — {dial} comparações",
      "dialSub": "Continente vs Taiwan · cantonês · xangainês · Pequim · sichuanês · dongbei. Mesmo sentido, outro registro.",
      "dialAll": "Todos · {n}",
      "dialMeaning": "Significado",
      "dialEmpty": "Nenhuma comparação nesta região ainda.",
      "textbookTitle": "Livro vs chinês real — {tb} cartões",
      "textbookSub": "O que o livro ensina… e o que os chineses realmente dizem. Só falas originais.",
      "textbookTextbook": "Livro",
      "textbookReal": "Vida real",
      "quizTitle": "Quiz de Sobrevivência em 5 níveis",
      "quizSub": "Cinco níveis, oito perguntas cada: Tons & Pinyin → Pedir & Pagar → Viagem & Direções → Continente vs Taiwan → Livro vs Real. Feedback instantâneo e cartão de resultado para compartilhar.",
      "quizLvBadge": "NÍVEL {n}",
      "quizLv1Name": "Tons & Pinyin",
      "quizLv2Name": "Pedir & Pagar",
      "quizLv3Name": "Viagem & Direções",
      "quizLv4Name": "Continente vs Taiwan",
      "quizLv5Name": "Livro vs Real",
      "quizLv1Desc": "8 perguntas · tons e sílabas de pinyin",
      "quizLv2Desc": "8 perguntas · pedir comida, pagar por QR",
      "quizLv3Desc": "8 perguntas · táxi, metrô e hotel",
      "quizLv4Desc": "8 perguntas · o que significa essa palavra de Taiwan?",
      "quizLv5Desc": "8 perguntas · o que um falante nativo diria?",
      "quizStart": "Começar",
      "quizBest": "Melhor {s}/{n}",
      "quizNoBest": "Ainda não jogado",
      "quizBack": "Voltar aos níveis",
      "quizQof": "{i} / {n}",
      "quizScore": "Pontuação {s}",
      "quizPromptTone": "Qual é este tom?",
      "quizPromptPinyin": "O que significa esta sílaba?",
      "quizPromptMeaning": "O que significa esta frase?",
      "quizPromptPhrase": "Qual frase você usa aqui?",
      "quizPromptTw": "O que significa esta frase de Taiwan?",
      "quizPromptTextbook": "O que um chinês nativo diria?",
      "tone1": "1º tom",
      "tone2": "2º tom",
      "tone3": "3º tom",
      "tone4": "4º tom",
      "quizCorrect": "Correto! 🎉",
      "quizWrong": "Quase — a resposta certa está destacada.",
      "quizNext": "Próxima →",
      "quizSeeResult": "Ver resultado →",
      "quizResultTitle": "Nível concluído!",
      "quizResultScore": "{s} / {n} certas",
      "quizResultPerfect": "Impecável! Você fala como um nativo.",
      "quizResultGreat": "Excelente — você conhece mesmo o seu chinês.",
      "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.",
      "quizResultTry": "Bom começo — explore a aba e volte mais forte.",
      "quizShare": "Compartilhar resultado",
      "quizShareCopied": "Copiado para a área de transferência!",
      "quizPlayAgain": "Jogar de novo",
      "quizNextLevel": "Próximo nível →",
      "quizAllLevels": "← Todos os níveis",
      "quizShareTitle": "MalPop Chinese — Quiz de Sobrevivência",
      "quizShareLine": "{lv} {name}: {s}/{n}",
      "quizRankPerfect": "Pontuação perfeita",
      "quizRankGreat": "Quase perfeito",
      "quizRankGood": "Pronto para viajar",
      "quizRankLow": "Explorador iniciante",
      "proTitle": "MalPop Pro",
      "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, conjunto de registro e frase rizz PRO.",
      "priceMonthly": "Mensal",
      "priceMonthlySub": "Cancele quando quiser",
      "priceYearly": "Anual",
      "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês",
      "saveBadge": "ECONOMIZE 40%",
      "priceLifetime": "Vitalício no lançamento",
      "priceLifetimeSub": "Preço de lançamento · seu para sempre",
      "perMo": "/mês",
      "perYr": "/ano",
      "once": "uma vez",
      "proCta": "O Pro abre no lançamento na Google Play",
      "proFine": "Esta prévia web está aberta para explorar. O Pro é desbloqueado com o faturamento do Google Play quando o app for lançado.",
      "proNoteGeneric": "Itens PRO são liberados com o MalPop Pro no lançamento. Tudo marcado como SAMPLE é seu para explorar agora.",
      "proNoteSurvival": "Frases PRO ({survP} de {surv}) são liberadas com o MalPop Pro. {survS} frases SAMPLE — 6 em cada categoria — estão abertas agora.",
      "proNoteDialects": "Cartões regionais PRO ({dialP} de {dial}) são liberados com o MalPop Pro. {dialS} cartões SAMPLE — 10 Continente vs Taiwan e 5 em cada outra região — estão abertos agora.",
      "proNoteTextbook": "Cartões livro-vs-real PRO ({tbP} de {tb}) são liberados com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.",
      "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho",
      "qaLock": "Prévia QA: bloquear de novo",
      "proUnlockedToast": "Prévia Pro ativada — todo item PRO está liberado.",
      "proLockedToast": "Prévia Pro desativada — limites SAMPLE restaurados.",
      "soonToast": "O Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.",
      "close": "Fechar",
      "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos para navegar; itens PRO são liberados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros didáticos, programas ou editoras.",
      "footPrivacy": "Política de Privacidade",
      "footContact": "Contato",
      "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.0",
      "ttsUnsupported": "A fala não está disponível neste navegador — leia o pinyin em voz alta.",
      "questTitle": "🔥 Missão diária de 3 min",
      "questAria": "Missão diária de 3 minutos",
      "questProgress": "{n} / 3 feitos",
      "questListen": "Ouvir 3 vezes",
      "questSave": "Salvar 1 marcador",
      "questQuiz": "Concluir 1 quiz",
      "questDone": "Missão cumprida! 🎉 Volte amanhã.",
      "tabVocab": "📚 Vocabulário ({voc})",
      "tabVibe": "🌡️ Registro ({vb})",
      "vocTitle": "Vocabulário — {voc} palavras essenciais",
      "vocSub": "10 categorias × 400 palavras frequentes. Toque em 🔊 para ouvir a palavra e depois a frase de exemplo a 1.0x ou 0.8x. ⭐ salva para depois.",
      "vocSearch": "Buscar chinês, pinyin ou português…",
      "vocAll": "Todos · {n}",
      "vocSaved": "⭐ Salvos · {n}",
      "vocCount": "{n} palavras",
      "vocCountOne": "1 palavra",
      "vocExLabel": "EXEMPLO",
      "vocEmptySearch": "Nenhuma palavra corresponde à busca. Tente outra palavra.",
      "vocEmptySaved": "Nenhuma palavra salva ainda — toque em ⭐ em qualquer palavra para guardá-la aqui.",
      "vocEmptyCat": "Nenhuma palavra nesta categoria ainda.",
      "proNoteVocab": "Palavras PRO ({vocP} de {voc}) são liberadas com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.",
      "vibeTitle": "Controle de registro — {vb} trios de cortesia",
      "vibeSub": "Uma situação em três temperaturas sociais: informal → educado → formal. Arraste o controle e ouça a diferença.",
      "vibeSegAria": "Seção de registro",
      "vibeSegSlider": "🌡️ Controle · {vb}",
      "vibeSegRizz": "💘 Rizz · {rz}",
      "vibeCount": "{n} situações",
      "vibeCountOne": "1 situação",
      "vibeEmpty": "Nenhuma situação nesta categoria ainda.",
      "vibeLvCasual": "Nv 1 · Informal",
      "vibeLvPolite": "Nv 2 · Educado",
      "vibeLvFormal": "Nv 3 · Formal",
      "vibeLvCasualSub": "amigos · falado",
      "vibeLvPoliteSub": "educado · viagem",
      "vibeLvFormalSub": "formal · negócios",
      "vibeSliderAria": "Nível de cortesia: informal, educado ou formal",
      "proNoteVibe": "Conjuntos de registro PRO ({vbP} de {vb}) são liberados com o MalPop Pro. {vbS} conjuntos SAMPLE — o primeiro de cada categoria — estão abertos agora.",
      "rizzTitle": "💘 Cantadas & Elogios — {rz} frases",
      "rizzSub": "Elogios e aberturas de conversa de bom gosto, para todas as idades, em 3 estilos: Fofo / Informal · Suave / Educado · Estilo drama chinês. Cada cartão diz quando usar — e quando não.",
      "rizzAll": "Todos · {n}",
      "rizzSaved": "⭐ Salvos · {n}",
      "rizzCount": "{n} frases",
      "rizzCountOne": "1 frase",
      "rizzTip": "QUANDO USAR",
      "rizzEmpty": "Nenhuma frase neste estilo ainda.",
      "proNoteRizz": "Frases rizz PRO ({rzP} de {rz}) são liberadas com o MalPop Pro. {rzS} frases SAMPLE — 2 por estilo — estão abertas agora.",
      "loop3": "🔁 3x",
      "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x",
      "loopStopAria": "Parar repetição",
      "gsearchBtn": "Buscar",
      "gsearchAria": "Buscar em todas as abas",
      "gsearchTitle": "🔍 Buscar tudo",
      "gsearchPh": "Buscar hanzi, pinyin ou o seu idioma…",
      "gsearchHint": "{n} resultados em todas as abas",
      "gsearchEmpty": "Nenhum resultado — tente outra palavra.",
      "gsearchStart": "Digite uma palavra em chinês, pinyin ou no seu idioma para buscar em todas as abas de uma vez.",
      "gsearchGo": "Abrir aba",
      "tabPlaces": "🏯 China Top 30",
      "tabCfood": "🥟 C-Food 30",
      "tabReview": "🔁 Revisão",
      "tabReviewN": "🔁 Revisão ({n})",
      "placesTitle": "China Top 30 — lugares imperdíveis",
      "placesSub": "30 lugares icônicos no continente, em Hong Kong, Macau e Taiwan. Resumos em 4 idiomas, dicas de transporte e ingressos, e uma frase local para dizer na hora.",
      "placesCount": "{n} lugares",
      "placesCountOne": "1 lugar",
      "placesPhraseTag": "DIGA ISTO",
      "placesTipTag": "DICA",
      "cfoodTitle": "C-Food 30 — o que pedir e como perguntar",
      "cfoodSub": "30 pratos e bebidas com introdução em 4 idiomas, frase para pedir, medidor de pimenta e frases para checar alergia a coentro / amendoim.",
      "cfoodCount": "{n} pratos",
      "cfoodCountOne": "1 prato",
      "cfoodOrderTag": "PEDIR",
      "cfoodCheckTag": "CHECAR",
      "cfoodTipTag": "COBERTURA",
      "cfoodSpice": "Pimenta",
      "spice0": "Não picante",
      "spice1": "Levemente picante",
      "spice2": "Picante",
      "spice3": "Muito picante",
      "revTitle": "🔁 Caderno de revisão — repetição espaçada",
      "revSub": "Tudo o que você errar no Quiz ou no Lab de registro é salvo aqui automaticamente, ou toque em 🔁 em qualquer cartão. Revise em 1 · 3 · 7 · 14 dias: acertar avança uma caixa; errar volta para 1 dia.",
      "revToday": "Para revisar hoje: {n}",
      "revToday0": "Nada para revisar hoje — bom trabalho! 🎉",
      "revEmpty": "Seu caderno de revisão está vazio. Erre uma pergunta do quiz ou toque em 🔁 em qualquer cartão para começar.",
      "revAdd": "🔁 Revisar",
      "revAdded": "Adicionado ao seu caderno de revisão 🔁",
      "revRemoved": "Removido da revisão",
      "revReveal": "Ver significado",
      "revKnew": "✅ Lembrei",
      "revForgot": "❌ Esqueci",
      "revNext": "Próximo cartão →",
      "revDone": "Rodada concluída! 🎉",
      "revBox": "Caixa {n}/4 · próxima em {d} dia(s)",
      "revAllDone": "Todos os cartões em dia foram revisados. Volte amanhã!",
      "revStart": "Começar revisão",
      "vibeSegLab": "🌡️ Quiz de Lab",
      "labTitle": "🌡️ Quiz de Lab de registro — escolha a temperatura certa",
      "labSub": "Leia a cena e escolha a frase com a temperatura social certa: informal · educado · formal. Respostas erradas explicam o porquê e vão direto para o seu Caderno de revisão.",
      "labPrompt": "Diga nesta temperatura: {lv}",
      "labQof": "Pergunta {i} / {n}",
      "labCorrect": "Correto! 🎉",
      "labWrong": "Quase — a resposta certa está destacada.",
      "labWhy": "Por quê: {note}",
      "labResultTitle": "Quiz de Lab concluído!",
      "labScore": "{s} / {n} certas",
      "labAgain": "Jogar de novo",
      "labNext": "Próxima →",
      "labSeeResult": "Ver resultado →",
      "labStart": "Começar Quiz de Lab",
      "labNeed": "Resposta certa: {zh}",
      "gsPlaces": "🏯 Lugares",
      "gsCfood": "🥟 Culinária"
    }
  };
  Object.keys(I18N_EXTRA).forEach(function (code) { I18N[code] = I18N_EXTRA[code]; });

  /* ═══════════════ i18n · 🚨 China emergency numbers + 🖼️ 9:16 travel wallpaper (all 10 UI languages) ═══════════════ */
  var EMERG_WALL_I18N = {
    en: {
      "emergAria": "China emergency numbers — tap to call",
      "emergTitle": "🚨 China Emergency Numbers",
      "emergHint": "Official numbers · tap to call",
      "emergPolice": "Police",
      "emergAmbulance": "Ambulance",
      "emergFire": "Fire",
      "emergTraffic": "Traffic Accident",
      "wallTitle": "🖼️ Travel Emergency Wallpaper · 9:16",
      "wallHint": "Lock-screen PNG · 1080×1920 · generated on your device",
      "wallOptsLabel": "Put on your lock screen",
      "wallOptsAria": "Dietary & allergy phrases to include",
      "wallOptPeanut": "🥜 No peanuts",
      "wallOptPork": "🐷 No pork",
      "wallOptSeafood": "🦐 No seafood",
      "wallOptCilantro": "🌿 No cilantro",
      "wallOptMild": "🌶️ Not spicy",
      "wallAddrPh": "Hotel / stay address (optional)",
      "wallAddrAria": "Hotel or stay address",
      "wallDownload": "⬇️ Download PNG",
      "wallShare": "📤 Share",
      "wallPreviewAria": "Travel emergency wallpaper preview (9:16)",
      "wallReady": "Preview ready · 1080×1920 PNG",
      "wallSavedToast": "Wallpaper saved — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "Shared!",
      "wallShareFallback": "Sharing is not supported here — PNG saved instead."
    },
    ko: {
      "emergAria": "중국 긴급 전화번호 — 눌러서 바로 전화",
      "emergTitle": "🚨 중국 긴급 전화번호",
      "emergHint": "공식 번호 · 누르면 바로 전화 연결",
      "emergPolice": "경찰",
      "emergAmbulance": "구급차",
      "emergFire": "소방",
      "emergTraffic": "교통사고",
      "wallTitle": "🖼️ 여행 비상 배경화면 · 9:16",
      "wallHint": "잠금화면용 PNG · 1080×1920 · 내 기기에서 바로 생성",
      "wallOptsLabel": "잠금화면에 넣을 문구",
      "wallOptsAria": "알레르기·식단 문구 선택",
      "wallOptPeanut": "🥜 땅콩 빼주세요",
      "wallOptPork": "🐷 돼지고기 빼주세요",
      "wallOptSeafood": "🦐 해산물 빼주세요",
      "wallOptCilantro": "🌿 고수 빼주세요",
      "wallOptMild": "🌶️ 안 맵게",
      "wallAddrPh": "숙소/호텔 주소 (선택)",
      "wallAddrAria": "숙소 또는 호텔 주소",
      "wallDownload": "⬇️ PNG 다운로드",
      "wallShare": "📤 공유",
      "wallPreviewAria": "여행 비상 배경화면 미리보기 (9:16)",
      "wallReady": "미리보기 준비 완료 · 1080×1920 PNG",
      "wallSavedToast": "배경화면 저장 완료 — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "공유했습니다!",
      "wallShareFallback": "이 환경은 공유를 지원하지 않아 PNG로 저장했어요."
    },
    ja: {
      "emergAria": "中国の緊急電話番号 — タップで発信",
      "emergTitle": "🚨 中国の緊急電話番号",
      "emergHint": "公式番号 · タップですぐ発信",
      "emergPolice": "警察",
      "emergAmbulance": "救急車",
      "emergFire": "消防",
      "emergTraffic": "交通事故",
      "wallTitle": "🖼️ 旅の緊急壁紙 · 9:16",
      "wallHint": "ロック画面用PNG · 1080×1920 · 端末内で生成",
      "wallOptsLabel": "ロック画面に入れるフレーズ",
      "wallOptsAria": "入れるアレルギー・食事フレーズを選択",
      "wallOptPeanut": "🥜 ピーナッツ抜きで",
      "wallOptPork": "🐷 豚肉抜きで",
      "wallOptSeafood": "🦐 シーフード抜きで",
      "wallOptCilantro": "🌿 パクチー抜きで",
      "wallOptMild": "🌶️ 辛くしないで",
      "wallAddrPh": "ホテル・宿泊先の住所（任意）",
      "wallAddrAria": "ホテルまたは宿泊先の住所",
      "wallDownload": "⬇️ PNGダウンロード",
      "wallShare": "📤 共有",
      "wallPreviewAria": "旅の緊急壁紙プレビュー（9:16）",
      "wallReady": "プレビュー準備完了 · 1080×1920 PNG",
      "wallSavedToast": "壁紙を保存しました — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "共有しました！",
      "wallShareFallback": "ここでは共有できないため、PNGで保存しました。"
    },
    es: {
      "emergAria": "Números de emergencia en China — toca para llamar",
      "emergTitle": "🚨 Números de emergencia en China",
      "emergHint": "Números oficiales · toca para llamar",
      "emergPolice": "Policía",
      "emergAmbulance": "Ambulancia",
      "emergFire": "Bomberos",
      "emergTraffic": "Accidente de tráfico",
      "wallTitle": "🖼️ Fondo de emergencia para viajeros · 9:16",
      "wallHint": "PNG para pantalla de bloqueo · 1080×1920 · generado en tu dispositivo",
      "wallOptsLabel": "Qué poner en tu pantalla de bloqueo",
      "wallOptsAria": "Frases de alergia y dieta que incluir",
      "wallOptPeanut": "🥜 Sin cacahuetes",
      "wallOptPork": "🐷 Sin cerdo",
      "wallOptSeafood": "🦐 Sin marisco",
      "wallOptCilantro": "🌿 Sin cilantro",
      "wallOptMild": "🌶️ No picante",
      "wallAddrPh": "Dirección del hotel / alojamiento (opcional)",
      "wallAddrAria": "Dirección del hotel o alojamiento",
      "wallDownload": "⬇️ Descargar PNG",
      "wallShare": "📤 Compartir",
      "wallPreviewAria": "Vista previa del fondo de emergencia (9:16)",
      "wallReady": "Vista previa lista · PNG 1080×1920",
      "wallSavedToast": "Fondo guardado — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "¡Compartido!",
      "wallShareFallback": "Compartir no está disponible aquí — se guardó el PNG."
    },
    vi: {
      "emergAria": "Số điện thoại khẩn cấp tại Trung Quốc — chạm để gọi",
      "emergTitle": "🚨 Số khẩn cấp tại Trung Quốc",
      "emergHint": "Số chính thức · chạm để gọi ngay",
      "emergPolice": "Cảnh sát",
      "emergAmbulance": "Xe cấp cứu",
      "emergFire": "Cứu hỏa",
      "emergTraffic": "Tai nạn giao thông",
      "wallTitle": "🖼️ Hình nền khẩn cấp khi du lịch · 9:16",
      "wallHint": "PNG cho màn hình khóa · 1080×1920 · tạo ngay trên thiết bị",
      "wallOptsLabel": "Đưa lên màn hình khóa",
      "wallOptsAria": "Chọn câu dị ứng & ăn kiêng để đưa vào",
      "wallOptPeanut": "🥜 Không đậu phộng",
      "wallOptPork": "🐷 Không thịt lợn",
      "wallOptSeafood": "🦐 Không hải sản",
      "wallOptCilantro": "🌿 Không ngò",
      "wallOptMild": "🌶️ Không cay",
      "wallAddrPh": "Địa chỉ khách sạn / chỗ ở (không bắt buộc)",
      "wallAddrAria": "Địa chỉ khách sạn hoặc chỗ ở",
      "wallDownload": "⬇️ Tải PNG",
      "wallShare": "📤 Chia sẻ",
      "wallPreviewAria": "Xem trước hình nền khẩn cấp (9:16)",
      "wallReady": "Sẵn sàng xem trước · PNG 1080×1920",
      "wallSavedToast": "Đã lưu hình nền — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "Đã chia sẻ!",
      "wallShareFallback": "Nơi này không hỗ trợ chia sẻ — đã lưu PNG thay thế."
    },
    th: {
      "emergAria": "เบอร์โทรฉุกเฉินในจีน — แตะเพื่อโทร",
      "emergTitle": "🚨 เบอร์ฉุกเฉินในจีน",
      "emergHint": "เบอร์ทางการ · แตะเพื่อโทรออกทันที",
      "emergPolice": "ตำรวจ",
      "emergAmbulance": "รถพยาบาล",
      "emergFire": "ดับเพลิง",
      "emergTraffic": "อุบัติเหตุจราจร",
      "wallTitle": "🖼️ วอลเปเปอร์ฉุกเฉินสำหรับนักเดินทาง · 9:16",
      "wallHint": "PNG สำหรับหน้าจอล็อก · 1080×1920 · สร้างในเครื่องคุณ",
      "wallOptsLabel": "ใส่บนหน้าจอล็อก",
      "wallOptsAria": "เลือกวลีภูมิแพ้และอาหารที่จะใส่",
      "wallOptPeanut": "🥜 ไม่ใส่ถั่วลิสง",
      "wallOptPork": "🐷 ไม่กินหมู",
      "wallOptSeafood": "🦐 ไม่ทานอาหารทะเล",
      "wallOptCilantro": "🌿 ไม่ใส่ผักชี",
      "wallOptMild": "🌶️ ไม่เผ็ด",
      "wallAddrPh": "ที่อยู่โรงแรม / ที่พัก (ไม่บังคับ)",
      "wallAddrAria": "ที่อยู่โรงแรมหรือที่พัก",
      "wallDownload": "⬇️ ดาวน์โหลด PNG",
      "wallShare": "📤 แชร์",
      "wallPreviewAria": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน (9:16)",
      "wallReady": "พร้อมดูตัวอย่าง · PNG 1080×1920",
      "wallSavedToast": "บันทึกวอลเปเปอร์แล้ว — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "แชร์แล้ว!",
      "wallShareFallback": "ที่นี่แชร์ไม่ได้ — บันทึกเป็น PNG แทนแล้ว"
    },
    fr: {
      "emergAria": "Numéros d’urgence en Chine — touchez pour appeler",
      "emergTitle": "🚨 Numéros d’urgence en Chine",
      "emergHint": "Numéros officiels · touchez pour appeler",
      "emergPolice": "Police",
      "emergAmbulance": "Ambulance",
      "emergFire": "Pompiers",
      "emergTraffic": "Accident de la route",
      "wallTitle": "🖼️ Fond d’écran d’urgence voyage · 9:16",
      "wallHint": "PNG pour écran verrouillé · 1080×1920 · généré sur votre appareil",
      "wallOptsLabel": "À afficher sur votre écran verrouillé",
      "wallOptsAria": "Phrases allergies et régime à inclure",
      "wallOptPeanut": "🥜 Sans arachides",
      "wallOptPork": "🐷 Sans porc",
      "wallOptSeafood": "🦐 Sans fruits de mer",
      "wallOptCilantro": "🌿 Sans coriandre",
      "wallOptMild": "🌶️ Pas épicé",
      "wallAddrPh": "Adresse de l’hôtel / hébergement (facultatif)",
      "wallAddrAria": "Adresse de l’hôtel ou de l’hébergement",
      "wallDownload": "⬇️ Télécharger le PNG",
      "wallShare": "📤 Partager",
      "wallPreviewAria": "Aperçu du fond d’écran d’urgence (9:16)",
      "wallReady": "Aperçu prêt · PNG 1080×1920",
      "wallSavedToast": "Fond d’écran enregistré — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "Partagé !",
      "wallShareFallback": "Le partage n’est pas disponible ici — PNG enregistré à la place."
    },
    de: {
      "emergAria": "Notrufnummern in China — zum Anrufen tippen",
      "emergTitle": "🚨 Notrufnummern in China",
      "emergHint": "Offizielle Nummern · zum Anrufen tippen",
      "emergPolice": "Polizei",
      "emergAmbulance": "Krankenwagen",
      "emergFire": "Feuerwehr",
      "emergTraffic": "Verkehrsunfall",
      "wallTitle": "🖼️ Reise-Notfall-Hintergrund · 9:16",
      "wallHint": "Sperrbildschirm-PNG · 1080×1920 · direkt auf deinem Gerät erstellt",
      "wallOptsLabel": "Für deinen Sperrbildschirm",
      "wallOptsAria": "Allergie- und Ernährungsphrasen auswählen",
      "wallOptPeanut": "🥜 Ohne Erdnüsse",
      "wallOptPork": "🐷 Ohne Schweinefleisch",
      "wallOptSeafood": "🦐 Ohne Meeresfrüchte",
      "wallOptCilantro": "🌿 Ohne Koriander",
      "wallOptMild": "🌶️ Nicht scharf",
      "wallAddrPh": "Hotel-/Unterkunftsadresse (optional)",
      "wallAddrAria": "Hotel- oder Unterkunftsadresse",
      "wallDownload": "⬇️ PNG herunterladen",
      "wallShare": "📤 Teilen",
      "wallPreviewAria": "Vorschau des Reise-Notfall-Hintergrunds (9:16)",
      "wallReady": "Vorschau bereit · PNG 1080×1920",
      "wallSavedToast": "Hintergrund gespeichert — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "Geteilt!",
      "wallShareFallback": "Teilen wird hier nicht unterstützt — PNG wurde stattdessen gespeichert."
    },
    id: {
      "emergAria": "Nomor darurat di Tiongkok — ketuk untuk menelepon",
      "emergTitle": "🚨 Nomor Darurat di Tiongkok",
      "emergHint": "Nomor resmi · ketuk untuk menelepon",
      "emergPolice": "Polisi",
      "emergAmbulance": "Ambulans",
      "emergFire": "Pemadam Kebakaran",
      "emergTraffic": "Kecelakaan Lalu Lintas",
      "wallTitle": "🖼️ Wallpaper Darurat Perjalanan · 9:16",
      "wallHint": "PNG layar kunci · 1080×1920 · dibuat di perangkat Anda",
      "wallOptsLabel": "Taruh di layar kunci Anda",
      "wallOptsAria": "Pilih frasa alergi & diet yang disertakan",
      "wallOptPeanut": "🥜 Tanpa kacang",
      "wallOptPork": "🐷 Tanpa daging babi",
      "wallOptSeafood": "🦐 Tanpa makanan laut",
      "wallOptCilantro": "🌿 Tanpa ketumbar",
      "wallOptMild": "🌶️ Tidak pedas",
      "wallAddrPh": "Alamat hotel / penginapan (opsional)",
      "wallAddrAria": "Alamat hotel atau penginapan",
      "wallDownload": "⬇️ Unduh PNG",
      "wallShare": "📤 Bagikan",
      "wallPreviewAria": "Pratinjau wallpaper darurat perjalanan (9:16)",
      "wallReady": "Pratinjau siap · PNG 1080×1920",
      "wallSavedToast": "Wallpaper tersimpan — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "Dibagikan!",
      "wallShareFallback": "Berbagi tidak didukung di sini — PNG disimpan sebagai gantinya."
    },
    pt: {
      "emergAria": "Números de emergência na China — toque para ligar",
      "emergTitle": "🚨 Números de emergência na China",
      "emergHint": "Números oficiais · toque para ligar",
      "emergPolice": "Polícia",
      "emergAmbulance": "Ambulância",
      "emergFire": "Bombeiros",
      "emergTraffic": "Acidente de trânsito",
      "wallTitle": "🖼️ Papel de parede de emergência para viagem · 9:16",
      "wallHint": "PNG para tela de bloqueio · 1080×1920 · gerado no seu aparelho",
      "wallOptsLabel": "Coloque na sua tela de bloqueio",
      "wallOptsAria": "Frases de alergia e dieta para incluir",
      "wallOptPeanut": "🥜 Sem amendoim",
      "wallOptPork": "🐷 Sem carne de porco",
      "wallOptSeafood": "🦐 Sem frutos do mar",
      "wallOptCilantro": "🌿 Sem coentro",
      "wallOptMild": "🌶️ Não picante",
      "wallAddrPh": "Endereço do hotel / hospedagem (opcional)",
      "wallAddrAria": "Endereço do hotel ou hospedagem",
      "wallDownload": "⬇️ Baixar PNG",
      "wallShare": "📤 Compartilhar",
      "wallPreviewAria": "Prévia do papel de parede de emergência (9:16)",
      "wallReady": "Prévia pronta · PNG 1080×1920",
      "wallSavedToast": "Papel de parede salvo — malpop-china-emergency-wallpaper.png",
      "wallSharedToast": "Compartilhado!",
      "wallShareFallback": "Compartilhar não é suportado aqui — o PNG foi salvo."
    }
  };
  Object.keys(EMERG_WALL_I18N).forEach(function (code) {
    if (!I18N[code]) I18N[code] = {};
    extend(I18N[code], EMERG_WALL_I18N[code]);
  });

  /* ═══════════════ i18n · v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🎙️ Voice search · 🎧 Hands-free · 🎟️ Klook · heroSub (10 learner UI languages) ═══════════════ */
  var I18N_V2 = {"en":{"tabBusiness":"💼 Business (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Literal→Natural (200)","srcBusiness":"Business","srcHumor":"Humor","srcLiteral":"Natural","seTabBusiness":"Business","seTabHumor":"Humor","seTabLiteral":"Natural","bizHeroKicker":"💼 BUSINESS CHINESE · 140 LINES","bizHeroTitle":"Business Chinese that sounds right at work","bizHeroSub":"140 workplace lines — emails & WeChat, meetings & reports, schedules & refusals, negotiation & requests, titles & business etiquette.","bizHeroStats":"140 lines · 5 categories · 20 sample lines","bizCountTpl":"{n} lines","bizMetaHint":"20 sample lines open to try · 120 more with Pro","bizMetaPro":"All 140 lines unlocked with Pro","bizDataNote":"Usage tips are shown in English.","bizProNoteT":"Unlock the other 120 lines with Pro","bizProNoteS":"20 sample lines are open to try — 120 more across 5 workplace categories.","bizLockAria":"Unlock this line and 119 more with MalPop Pro","bizTipTag":"💡 How to use it","bizEmpty":"No lines match that filter.","bizCat_email":"Email & WeChat","bizCat_meeting":"Meetings & Reports","bizCat_schedule":"Schedules & Refusals","bizCat_negotiation":"Negotiation & Requests","bizCat_titles":"Titles & Etiquette","humHeroKicker":"😂 HUMOR & HIDDEN MEANING · 300 LINES","humHeroTitle":"What Chinese people really mean","humHeroSub":"300 lines of reading the room, irony, banter and soft refusals — the surface meaning and the real one, side by side.","humHeroStats":"300 lines · 6 categories · 30 sample lines","humCountTpl":"{n} lines","humMetaHint":"30 sample lines open to try · 270 more with Pro","humMetaPro":"All 300 lines unlocked with Pro","humDataNote":"Surface meanings, hidden meanings and reading-the-room notes are shown in English.","humProNoteT":"Unlock the other 270 lines with Pro","humProNoteS":"30 sample lines are open to try — 270 more across 6 categories.","humLockAria":"Unlock this line and 269 more with MalPop Pro","humSurfaceTag":"👀 Surface meaning","humRealTag":"💡 What they really mean","humNunchiTag":"👃 Reading-the-room point","humEmpty":"No lines match that filter.","humCat_softno":"Soft refusal","humCat_irony":"Irony","humCat_banter":"Banter & teasing","humCat_kuuki":"Reading the room","humCat_idiom":"Idioms & sayings","humCat_social":"Dinners & social life","litHeroKicker":"🔄 LITERAL vs NATURAL · 200 PAIRS","litHeroTitle":"Don't translate word for word","litHeroSub":"200 pairs — the awkward literal Chinese and the natural Chinese, with one line on why.","litHeroStats":"200 pairs · 5 categories · 20 sample pairs","litCountTpl":"{n} pairs","litMetaHint":"20 sample pairs open to try · 180 more with Pro","litMetaPro":"All 200 pairs unlocked with Pro","litDataNote":"Explanations are shown in English.","litProNoteT":"Unlock the other 180 pairs with Pro","litProNoteS":"20 sample pairs are open to try — 180 more across 5 categories.","litLockAria":"Unlock this pair and 179 more with MalPop Pro","litWrongTag":"❌ Literal (sounds off)","litRightTag":"✅ Natural Chinese","litWhyTag":"💡 Why","litEmpty":"No pairs match that filter.","litCat_grammar":"Grammar & Particles","litCat_honorific":"Politeness & Honorifics","litCat_wordorder":"Word Order & Omission","litCat_vocab":"Word Choice","litCat_idiom":"Natural Phrasing","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× Loop","pLoopAria":"Play 3 times in a row","pBmAdd":"🔖 Bookmark","pBmOn":"🔖 Bookmarked","pBmAria":"Bookmark this line","pBmToast":"Bookmarked — saved in this browser.","pBmToastOff":"Bookmark removed.","pSample":"SAMPLE","proNoteBusiness":"PRO business lines ({bizP} of {biz}) unlock with MalPop Pro. {bizS} SAMPLE lines — 4 in every category — are open now.","proNoteHumor":"PRO humor lines ({humP} of {hum}) unlock with MalPop Pro. {humS} SAMPLE lines — 5 in every category — are open now.","proNoteLiteral":"PRO natural pairs ({litP} of {lit}) unlock with MalPop Pro. {litS} SAMPLE pairs — 4 in every category — are open now.","proNoteMic":"🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.","proNoteHandsfree":"🎧 Hands-free continuous listening is a MalPop Pro feature. The first 3 sentences are a preview.","micAria":"Voice search","micListening":"Listening…","micUnsupported":"Voice search is not supported on this browser — type your search instead.","micDenied":"Microphone access was blocked — allow the mic or type your search.","micError":"Couldn't hear that — please try again or type your search.","micDone":"Voice captured — showing matches.","hfStart":"🎧 Hands-free","hfStartAria":"Hands-free continuous listening: Chinese, meaning, then slow Chinese","hfPrev":"Previous sentence","hfPlay":"Play","hfPause":"Pause","hfNext":"Next sentence","hfSpeed":"Speed","hfClose":"Close player","hfLabel":"Hands-free","hfUnsupported":"This browser can't read text aloud — try Chrome, Edge or Safari.","hfEmpty":"Nothing to play in this list.","hfTrialEnd":"That's the 3-sentence preview — unlock unlimited Hands-free with MalPop Pro.","hfProNote":"🎧 Hands-free: the first 3 sentences are a preview — Pro plays the whole list without limits.","hfStepZh":"Chinese","hfStepMeaning":"Meaning","hfStepSlow":"Slow","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"Book on Klook","kitAffiliate":"Affiliate link: we may earn a small commission at no extra cost to you.","klookBannerTitle":"🎟️ Travel tickets & tours · Klook","klookBannerSub":"Airport trains, attraction tickets and day tours — book ahead on Klook.","klookBannerBtn":"Book on Klook ↗","rizzTitle":"💘 Love & Rizz — {rz} lines","rizzSub":"PG-rated love lines in 5 vibes: Cute compliments · Crush & flutter · Flirting · Confession & sincerity · Date & couple. Each card tells you when to use it — and when to skip it.","heroSub":"5 tones + 40 syllables · {voc} vocab · {pat} patterns · {vb} vibe · {rz} rizz · {surv} survival · {dial} regional · {tb} textbook vs real · {pl} places · {cf} C-Food · 🔁 SRS"},"ko":{"tabBusiness":"💼 비즈니스 (140)","tabHumor":"😂 유머 (300)","tabLiteral":"🔄 직역→자연 (200)","srcBusiness":"비즈니스","srcHumor":"유머","srcLiteral":"직역→자연","seTabBusiness":"비즈니스","seTabHumor":"유머","seTabLiteral":"자연적인","bizHeroKicker":"💼 비즈니스 중국어 · 140라인","bizHeroTitle":"직장에서 들리는 비즈니스 중국어","bizHeroSub":"140개 직장 라인 — 이메일 및 WeChat, 회의 및 보고서, 일정 및 거부, 협상 및 요청, 직위 및 비즈니스 에티켓.","bizHeroStats":"140개 라인 · 5개 카테고리 · 20개 샘플 라인","bizCountTpl":"{n}줄","bizMetaHint":"시험해 볼 수 있는 20개 샘플 라인 · Pro의 경우 120개 이상","bizMetaPro":"Pro로 140개 라인 모두 잠금 해제","bizDataNote":"사용 팁은 영어로 표시됩니다.","bizProNoteT":"Pro로 나머지 120개 라인 잠금 해제","bizProNoteS":"20개의 샘플 라인이 열려 있으며 5개 작업장 카테고리에 걸쳐 120개가 더 있습니다.","bizLockAria":"MalPop Pro로 이 라인과 119개 이상의 라인을 잠금 해제하세요","bizTipTag":"💡 사용 방법","bizEmpty":"해당 필터와 일치하는 라인이 없습니다.","bizCat_email":"이메일 및 위챗","bizCat_meeting":"회의 및 보고서","bizCat_schedule":"일정 및 거부","bizCat_negotiation":"협상 및 요청","bizCat_titles":"직위 및 에티켓","humHeroKicker":"😂 유머와 숨겨진 의미 · 300줄","humHeroTitle":"중국 사람들이 실제로 의미하는 바는 무엇입니까?","humHeroSub":"300줄의 방 읽기, 아이러니, 농담, 부드러운 거절 — 표면의 의미와 실제의 의미가 나란히 있습니다.","humHeroStats":"300개 라인 · 6개 카테고리 · 30개 샘플 라인","humCountTpl":"{n}줄","humMetaHint":"시험해 볼 수 있는 30개 샘플 라인 · Pro의 경우 270개 이상","humMetaPro":"Pro로 300개 라인 모두 잠금 해제","humDataNote":"표면적인 의미와 숨은 의미, 독서실 메모는 영어로 표시됩니다.","humProNoteT":"Pro로 나머지 270개 라인 잠금 해제","humProNoteS":"30개의 샘플 라인이 열려 있으며, 6개 카테고리에 걸쳐 270개가 더 있습니다.","humLockAria":"MalPop Pro로 이 라인과 269개 이상의 라인을 잠금 해제하세요","humSurfaceTag":"🙌 표면적 의미","humRealTag":"💡 실제로 의미하는 것","humNunchiTag":"👃 열람실 포인트","humEmpty":"해당 필터와 일치하는 라인이 없습니다.","humCat_softno":"부드러운 거절","humCat_irony":"아이러니","humCat_banter":"농담과 놀림","humCat_kuuki":"방을 읽고","humCat_idiom":"숙어 및 속담","humCat_social":"저녁 식사 및 사회 생활","litHeroKicker":"🔄 LITERAL 대 NATURAL · 200쌍","litHeroTitle":"단어 그대로 번역하지 마세요","litHeroSub":"200쌍 - 어색한 문자 그대로의 중국어와 자연스러운 중국어, 그 이유를 한 줄로 설명합니다.","litHeroStats":"200개 쌍 · 5개 범주 · 20개 샘플 쌍","litCountTpl":"{n} 쌍","litMetaHint":"시험해 볼 수 있는 20개 샘플 쌍 · Pro의 경우 180개 이상","litMetaPro":"Pro로 200쌍 모두 잠금 해제","litDataNote":"설명은 영어로 표시됩니다.","litProNoteT":"Pro로 나머지 180쌍 잠금 해제","litProNoteS":"20개의 샘플 쌍이 열려 있으며, 5개 카테고리에 걸쳐 180개가 더 있습니다.","litLockAria":"MalPop Pro로 이 쌍과 179개 이상의 쌍을 잠금 해제하세요","litWrongTag":"❌ 리터럴(소리가 나지 않음)","litRightTag":"✅ 자연스러운 중국어","litWhyTag":"💡 왜","litEmpty":"해당 필터와 일치하는 쌍이 없습니다.","litCat_grammar":"문법 및 입자","litCat_honorific":"공손함과 존경심","litCat_wordorder":"어순 및 생략","litCat_vocab":"단어 선택","litCat_idiom":"자연스러운 표현","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× 루프","pLoopAria":"연속 3번 플레이","pBmAdd":"🔖 북마크","pBmOn":"🔖 북마크됨","pBmAria":"이 줄을 북마크에 추가하세요","pBmToast":"북마크됨 — 이 브라우저에 저장되었습니다.","pBmToastOff":"북마크가 삭제되었습니다.","pSample":"SAMPLE","proNoteBusiness":"PRO 비즈니스 라인({biz}의 {bizP})은 MalPop Pro로 잠금 해제됩니다. 현재 모든 카테고리에 4개의 {bizS} 샘플 라인이 열려 있습니다.","proNoteHumor":"PRO 유머 대사({humP}/{hum})는 MalPop Pro로 잠금 해제됩니다. {humS} 샘플 라인(각 카테고리마다 5개)이 현재 열려 있습니다.","proNoteLiteral":"PRO 자연 쌍({litP} of {lit})은 MalPop Pro로 잠금 해제됩니다. 현재 모든 카테고리에 4개의 {litS} 샘플 쌍이 열려 있습니다.","proNoteMic":"🎙️ 음성 검색은 MalPop Pro 기능입니다. 출시 시 MalPop Pro로 잠금을 해제하세요.","proNoteHandsfree":"🎧 핸즈프리 연속 청취는 MalPop Pro 기능입니다. 처음 3문장은 미리보기입니다.","micAria":"음성 검색","micListening":"듣는 중…","micUnsupported":"이 브라우저에서는 음성 검색이 지원되지 않습니다. 대신 검색어를 입력하세요.","micDenied":"마이크 액세스가 차단되었습니다. 마이크를 허용하거나 검색어를 입력하세요.","micError":"들을 수 없습니다. 다시 시도하거나 검색어를 입력해 주세요.","micDone":"음성 캡처 - 일치 항목 표시.","hfStart":"🎧 핸즈프리","hfStartAria":"핸즈프리 연속 듣기: 중국어, 의미, 그 다음 느린 중국어","hfPrev":"이전 문장","hfPlay":"플레이","hfPause":"일시중지","hfNext":"다음 문장","hfSpeed":"속도","hfClose":"플레이어 닫기","hfLabel":"핸즈프리","hfUnsupported":"이 브라우저는 텍스트를 소리내어 읽을 수 없습니다. Chrome, Edge 또는 Safari를 사용해 보세요.","hfEmpty":"이 목록에는 재생할 항목이 없습니다.","hfTrialEnd":"3문장 미리보기입니다. MalPop Pro로 무제한 핸즈프리를 잠금 해제하세요.","hfProNote":"🎧 핸즈프리: 처음 3개 문장은 미리보기입니다. Pro는 전체 목록을 제한 없이 재생합니다.","hfStepZh":"중국어","hfStepMeaning":"의미","hfStepSlow":"느림","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"클룩에서 예약하세요","kitAffiliate":"제휴 링크: 추가 비용 없이 소액의 커미션을 받을 수 있습니다.","klookBannerTitle":"🎟️ 여행 티켓 & 투어 · Klook","klookBannerSub":"공항 열차, 명소 티켓, 일일 투어를 클룩에서 미리 예약하세요.","klookBannerBtn":"클룩에서 예약하세요 ↗","rizzTitle":"😘 사랑 & 리즈 — {rz} 라인","rizzSub":"PG 등급 5가지 느낌의 러브라인: 귀여운 칭찬 · 설렘 & 설레임 · 유혹 · 고백 & 진심 · 데이트 & 커플. 각 카드는 언제 사용해야 하는지, 언제 건너뛰어야 하는지 알려줍니다.","heroSub":"성조 5개 + 음절 40 · 단어 {voc}개 · 패턴 {pat}개 · 말투 {vb} · 리즈 {rz} · 생존 회화 {surv}문장 · 지역 비교 {dial} · 교과서 vs 현실 {tb} · 명소 {pl}곳 · 중화 음식 {cf}가지 · 🔁 SRS"},"ja":{"tabBusiness":"💼 ビジネス (140)","tabHumor":"😂 ユーモア (300)","tabLiteral":"🔄 直訳→自然 (200)","srcBusiness":"ビジネス","srcHumor":"ユーモア","srcLiteral":"ナチュラル","seTabBusiness":"ビジネス","seTabHumor":"ユーモア","seTabLiteral":"ナチュラル","bizHeroKicker":"💼 ビジネス中国語 · 140 行","bizHeroTitle":"職場で使えるビジネス中国語","bizHeroSub":"職場の 140 のライン - 電子メールと WeChat、会議と報告書、スケジュールと断り、交渉と要求、肩書とビジネス マナー。","bizHeroStats":"140 ライン · 5 カテゴリ · 20 サンプルライン","bizCountTpl":"{n} 行","bizMetaHint":"20 のサンプル ラインを試してみてください · Pro ではさらに 120 のサンプル ラインを試すことができます","bizMetaPro":"Pro で 140 行すべてのロックが解除されました","bizDataNote":"使い方のヒントは英語で表示されます。","bizProNoteT":"Pro で残りの 120 行のロックを解除します","bizProNoteS":"20 のサンプル ラインが試用可能で、5 つの職場カテゴリにわたってさらに 120 ラインが試用可能です。","bizLockAria":"MalPop Pro でこのラインとその他 119 行のロックを解除します","bizTipTag":"💡使用方法","bizEmpty":"そのフィルターに一致する行はありません。","bizCat_email":"電子メールとWeChat","bizCat_meeting":"会議と報告書","bizCat_schedule":"スケジュールと拒否","bizCat_negotiation":"交渉と要望","bizCat_titles":"称号とエチケット","humHeroKicker":"😂 ユーモアと隠された意味 · 300 行","humHeroTitle":"中国人の本当の意味","humHeroSub":"300 行の朗読、皮肉、冗談、やんわりとした拒否、表面的な意味と本当の意味を並べて読みます。","humHeroStats":"300 ライン · 6 カテゴリ · 30 サンプルライン","humCountTpl":"{n} 行","humMetaHint":"30 のサンプルラインが試用可能 · Pro ではさらに 270 ライン","humMetaPro":"Pro で 300 行すべてのロックが解除されました","humDataNote":"表面的な意味、隠れた意味、読書メモが英語で表示されます。","humProNoteT":"Pro で残りの 270 行のロックを解除します","humProNoteS":"30 のサンプル ラインが試用可能で、6 つのカテゴリにわたってさらに 270 ラインが試用可能です。","humLockAria":"MalPop Pro でこのラインとその他 269 行のロックを解除します","humSurfaceTag":"👀 表面の意味","humRealTag":"💡 本当の意味は","humNunchiTag":"👃 部屋を読むポイント","humEmpty":"そのフィルターに一致する行はありません。","humCat_softno":"ソフトな拒否","humCat_irony":"皮肉","humCat_banter":"冗談とからかい","humCat_kuuki":"部屋を読む","humCat_idiom":"慣用句とことわざ","humCat_social":"ディナーと社交生活","litHeroKicker":"🔄 リテラル vs ナチュラル · 200 ペア","litHeroTitle":"一語一語翻訳しないでください","litHeroSub":"200 組 - ぎこちない文字通りの中国語と自然な中国語、その理由が 1 行で表示されます。","litHeroStats":"200ペア・5カテゴリ・20サンプルペア","litCountTpl":"{n} ペア","litMetaHint":"20 のサンプルペアを試してみてください · Pro ではさらに 180 ペア","litMetaPro":"200 ペアすべてが Pro でロック解除されました","litDataNote":"説明は英語で表示されます。","litProNoteT":"Pro で残りの 180 ペアのロックを解除する","litProNoteS":"20 のサンプル ペアが試用可能です。5 つのカテゴリにわたってさらに 180 ペアが試用できます。","litLockAria":"MalPop Pro でこのペアとその他 179 のロックを解除します","litWrongTag":"❌ リテラル (消音)","litRightTag":"✅ ナチュラルチャイニーズ","litWhyTag":"💡なぜ","litEmpty":"そのフィルターに一致するペアはありません。","litCat_grammar":"文法と助詞","litCat_honorific":"礼儀と敬語","litCat_wordorder":"語順と省略","litCat_vocab":"言葉の選択","litCat_idiom":"自然なフレージング","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× ループ","pLoopAria":"3回連続でプレイする","pBmAdd":"🔖ブックマーク","pBmOn":"🔖ブックマークしました","pBmAria":"この行をブックマークする","pBmToast":"ブックマーク済み — このブラウザに保存されました。","pBmToastOff":"ブックマークが削除されました。","pSample":"SAMPLE","proNoteBusiness":"PRO ビジネス ライン ({biz} の {bizP}) は、MalPop Pro でロックを解除します。 {bizS} のサンプル ライン (各カテゴリーに 4 つ) が現在オープンしています。","proNoteHumor":"PRO ユーモア ライン ({hum} の {humP}) は MalPop Pro でロック解除されます。 {humS} サンプル ライン — 各カテゴリ 5 ライン — 現在オープン中です。","proNoteLiteral":"PRO ナチュラル ペア ({litP}/{lit}) は MalPop Pro でロックを解除します。 {litS} 個のサンプル ペア (各カテゴリで 4 個) が現在オープン中です。","proNoteMic":"🎙️ 音声検索は MalPop Pro の機能です。起動時に MalPop Pro でロックを解除します。","proNoteHandsfree":"🎧 ハンズフリーの連続リスニングは MalPop Pro の機能です。最初の 3 文はプレビューです。","micAria":"音声検索","micListening":"聞いています…","micUnsupported":"このブラウザでは音声検索がサポートされていません。代わりに検索内容を入力してください。","micDenied":"マイクへのアクセスがブロックされました — マイクを許可するか、検索を入力してください。","micError":"聞き取れませんでした。もう一度試すか、検索内容を入力してください。","micDone":"音声がキャプチャされました - 試合を表示しています。","hfStart":"🎧 ハンズフリー","hfStartAria":"ハンズフリーで連続リスニング: 中国語、意味、その後ゆっくりとした中国語","hfPrev":"前の文","hfPlay":"遊ぶ","hfPause":"一時停止","hfNext":"次の文","hfSpeed":"速度","hfClose":"プレーヤーを閉じる","hfLabel":"ハンズフリー","hfUnsupported":"このブラウザではテキストを読み上げることができません。Chrome、Edge、または Safari をお試しください。","hfEmpty":"このリストには再生できるものがありません。","hfTrialEnd":"これが 3 文のプレビューです。MalPop Pro で無制限のハンズフリーのロックを解除します。","hfProNote":"🎧 ハンズフリー: 最初の 3 文はプレビューです — Pro はリスト全体を制限なく再生します。","hfStepZh":"中国語","hfStepMeaning":"意味","hfStepSlow":"遅い","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"KLOOKで予約する","kitAffiliate":"アフィリエイトリンク: 追加費用なしで少額のコミッションを得る場合があります。","klookBannerTitle":"🎟️ 旅行チケット＆ツアー · KLOOK (クルック)","klookBannerSub":"空港列車、観光スポットのチケット、日帰りツアー - KLOOK で事前予約。","klookBannerBtn":"KLOOKで予約 ↗","rizzTitle":"💘 ラブ＆リズ — {rz} 行","rizzSub":"PG 指定の 5 つの雰囲気のラブ ライン: かわいい褒め言葉、ときめき、イチャイチャ、告白と誠実、デートとカップル。各カードは、それをいつ使用するか、いつスキップするかを示します。","heroSub":"声調5＋音節40 · 単語{voc} · パターン{pat} · 語気{vb} · リズ{rz} · サバイバル{surv} · 地域比較{dial} · 教科書 vs リアル{tb} · 中国名所{pl}か所 · 中華グルメ{cf}品 · 🔁 SRS"},"es":{"tabBusiness":"💼 Negocios (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Literal→Natural (200)","srcBusiness":"Negocios","srcHumor":"Humor","srcLiteral":"naturales","seTabBusiness":"Negocios","seTabHumor":"Humor","seTabLiteral":"naturales","bizHeroKicker":"💼 CHINO DE NEGOCIOS · 140 LÍNEAS","bizHeroTitle":"Chino de negocios que suena bien en el trabajo","bizHeroSub":"140 líneas en el lugar de trabajo: correos electrónicos y WeChat, reuniones e informes, horarios y rechazos, negociaciones y solicitudes, títulos y etiqueta comercial.","bizHeroStats":"140 líneas · 5 categorías · 20 líneas de muestra","bizCountTpl":"{n} líneas","bizMetaHint":"20 líneas de muestra abiertas para probar · 120 más con Pro","bizMetaPro":"Las 140 líneas desbloqueadas con Pro","bizDataNote":"Los consejos de uso se muestran en inglés.","bizProNoteT":"Desbloquea las otras 120 líneas con Pro","bizProNoteS":"Se pueden probar 20 líneas de muestra: 120 más en 5 categorías de lugares de trabajo.","bizLockAria":"Desbloquea esta línea y 119 más con MalPop Pro","bizTipTag":"💡 Cómo usarlo","bizEmpty":"Ninguna línea coincide con ese filtro.","bizCat_email":"Correo electrónico y WeChat","bizCat_meeting":"Reuniones e informes","bizCat_schedule":"Horarios y rechazos","bizCat_negotiation":"Negociación y Solicitudes","bizCat_titles":"Títulos y etiqueta","humHeroKicker":"😂 HUMOR Y SIGNIFICADO OCULTO · 300 LÍNEAS","humHeroTitle":"Lo que realmente quieren decir los chinos","humHeroSub":"300 líneas de lectura en la sala, ironía, bromas y suaves rechazos: el significado superficial y el real, uno al lado del otro.","humHeroStats":"300 líneas · 6 categorías · 30 líneas de muestra","humCountTpl":"{n} líneas","humMetaHint":"30 líneas de muestra abiertas para probar · 270 más con Pro","humMetaPro":"Las 300 líneas desbloqueadas con Pro","humDataNote":"Los significados superficiales, los significados ocultos y las notas de lectura en la sala se muestran en inglés.","humProNoteT":"Desbloquea las otras 270 líneas con Pro","humProNoteS":"Se pueden probar 30 líneas de muestra: 270 más en 6 categorías.","humLockAria":"Desbloquea esta línea y 269 más con MalPop Pro","humSurfaceTag":"👀 Significado de la superficie","humRealTag":"💡 Lo que realmente significan","humNunchiTag":"👃 Punto de lectura de la sala","humEmpty":"Ninguna línea coincide con ese filtro.","humCat_softno":"Rechazo suave","humCat_irony":"ironía","humCat_banter":"Bromas y burlas","humCat_kuuki":"leyendo la habitación","humCat_idiom":"Modismos y refranes","humCat_social":"Cenas y vida social","litHeroKicker":"🔄 LITERAL vs NATURAL · 200 PARES","litHeroTitle":"No traduzcas palabra por palabra","litHeroSub":"200 pares: el incómodo chino literal y el chino natural, con una línea que explica por qué.","litHeroStats":"200 pares · 5 categorías · 20 pares de muestra","litCountTpl":"{n} pares","litMetaHint":"20 pares de muestra abiertos para probar · 180 más con Pro","litMetaPro":"Los 200 pares desbloqueados con Pro","litDataNote":"Las explicaciones se muestran en inglés.","litProNoteT":"Desbloquea los otros 180 pares con Pro","litProNoteS":"Se pueden probar 20 pares de muestra: 180 más en 5 categorías.","litLockAria":"Desbloquea este par y 179 más con MalPop Pro","litWrongTag":"❌ Literal (suena apagado)","litRightTag":"✅ Chino natural","litWhyTag":"💡 Por qué","litEmpty":"Ningún par coincide con ese filtro.","litCat_grammar":"Gramática y partículas","litCat_honorific":"Cortesía y honoríficos","litCat_wordorder":"Orden y omisión de las palabras","litCat_vocab":"Elección de palabras","litCat_idiom":"Fraseo natural","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 Bucle 3 ×","pLoopAria":"Juega 3 veces seguidas","pBmAdd":"🔖 Marcador","pBmOn":"🔖 Marcado como favorito","pBmAria":"Marcar esta línea","pBmToast":"Marcado: guardado en este navegador.","pBmToastOff":"Marcador eliminado.","pSample":"SAMPLE","proNoteBusiness":"Las líneas de negocio PRO ({bizP} de {biz}) se desbloquean con MalPop Pro. {bizS} líneas de MUESTRA (4 en cada categoría) ya están abiertas.","proNoteHumor":"Las líneas de humor PRO ({humP} de {hum}) se desbloquean con MalPop Pro. {humS} Líneas de MUESTRA (5 en cada categoría) ya están abiertas.","proNoteLiteral":"Los pares naturales PRO ({litP} de {lit}) se desbloquean con MalPop Pro. {litS} pares de MUESTRAS (4 en cada categoría) ya están abiertos.","proNoteMic":"🎙️ La búsqueda por voz es una función de MalPop Pro. Desbloquéalo con MalPop Pro en el lanzamiento.","proNoteHandsfree":"🎧 La escucha continua con manos libres es una función de MalPop Pro. Las primeras 3 frases son un adelanto.","micAria":"Búsqueda por voz","micListening":"Escuchando…","micUnsupported":"La búsqueda por voz no es compatible con este navegador; en su lugar, escriba su búsqueda.","micDenied":"Se bloqueó el acceso al micrófono: permite el micrófono o escribe tu búsqueda.","micError":"No pude escuchar eso. Inténtalo de nuevo o escribe tu búsqueda.","micDone":"Voz capturada: muestra coincidencias.","hfStart":"🎧 Manos libres","hfStartAria":"Escucha continua con manos libres: chino, es decir, luego chino lento","hfPrev":"frase anterior","hfPlay":"Jugar","hfPause":"Pausa","hfNext":"siguiente frase","hfSpeed":"Velocidad","hfClose":"Cerrar jugador","hfLabel":"manos libres","hfUnsupported":"Este navegador no puede leer texto en voz alta; prueba Chrome, Edge o Safari.","hfEmpty":"No hay nada que jugar en esta lista.","hfTrialEnd":"Esa es la vista previa de 3 oraciones: desbloquea manos libres ilimitadas con MalPop Pro.","hfProNote":"🎧 Manos libres: las primeras 3 frases son una vista previa: Pro reproduce la lista completa sin límites.","hfStepZh":"chino","hfStepMeaning":"Significado","hfStepSlow":"Lento","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"Reserva en Klook","kitAffiliate":"Enlace de afiliado: podemos ganar una pequeña comisión sin costo adicional para usted.","klookBannerTitle":"🎟️ Boletos de viaje y tours · Klook","klookBannerSub":"Trenes al aeropuerto, entradas para atracciones y excursiones de un día: reserve con antelación en Klook.","klookBannerBtn":"Reserva en Klook ↗","rizzTitle":"💘 Love & Rizz — {rz} líneas","rizzSub":"Líneas de amor con clasificación PG en 5 vibraciones: lindos cumplidos · Enamoramiento y aleteo · Coqueteo · Confesión y sinceridad · Cita y pareja. Cada tarjeta le indica cuándo usarla y cuándo omitirla.","heroSub":"5 tonos + 40 sílabas · {voc} vocab · {pat} patrones · {vb} vibe · {rz} rizz · {surv} supervivencia · {dial} regional · {tb} libro vs realidad · {pl} lugares · {cf} C-Food · 🔁 SRS"},"vi":{"tabBusiness":"💼 Kinh doanh (140)","tabHumor":"😂 Hài hước (300)","tabLiteral":"🔄 Dịch thô→Tự nhiên (200)","srcBusiness":"Kinh doanh","srcHumor":"hài hước","srcLiteral":"tự nhiên","seTabBusiness":"Kinh doanh","seTabHumor":"hài hước","seTabLiteral":"tự nhiên","bizHeroKicker":"💼 KINH DOANH TRUNG QUỐC · 140 LINE","bizHeroTitle":"Tiếng Trung thương mại nghe có vẻ phù hợp ở nơi làm việc","bizHeroSub":"140 đường dây nơi làm việc - email & WeChat, cuộc họp và báo cáo, lịch trình và từ chối, đàm phán và yêu cầu, chức danh & nghi thức kinh doanh.","bizHeroStats":"140 dòng · 5 loại · 20 dòng mẫu","bizCountTpl":"{n} dòng","bizMetaHint":"20 dòng mẫu được mở để thử · 120 dòng khác với Pro","bizMetaPro":"Tất cả 140 dòng được mở khóa bằng Pro","bizDataNote":"Lời khuyên sử dụng được hiển thị bằng tiếng Anh.","bizProNoteT":"Mở khóa 120 dòng còn lại bằng Pro","bizProNoteS":"20 dòng mẫu được mở để thử — thêm 120 dòng nữa trên 5 danh mục nơi làm việc.","bizLockAria":"Mở khóa dòng này và 119 dòng khác với MalPop Pro","bizTipTag":"💡 Cách sử dụng","bizEmpty":"Không có dòng nào khớp với bộ lọc đó.","bizCat_email":"Email & WeChat","bizCat_meeting":"Cuộc họp & Báo cáo","bizCat_schedule":"Lịch trình & Từ chối","bizCat_negotiation":"Đàm phán & Yêu cầu","bizCat_titles":"Tiêu đề & Nghi thức","humHeroKicker":"😂 HÀI HƯỚC & Ý NGHĨA ẨN · 300 DÒNG","humHeroTitle":"Người Trung Quốc thực sự muốn nói gì","humHeroSub":"300 dòng đọc căn phòng, sự mỉa mai, đùa cợt và những lời từ chối nhẹ nhàng - ý nghĩa bề ngoài và ý nghĩa thực sự, cạnh nhau.","humHeroStats":"300 dòng · 6 loại · 30 dòng mẫu","humCountTpl":"{n} dòng","humMetaHint":"30 dòng mẫu được mở để dùng thử · 270 dòng khác với Pro","humMetaPro":"Tất cả 300 dòng được mở khóa bằng Pro","humDataNote":"Ý nghĩa bề ngoài, ý nghĩa ẩn giấu và ghi chú đọc sách trong phòng đều được thể hiện bằng tiếng Anh.","humProNoteT":"Mở khóa 270 dòng còn lại bằng Pro","humProNoteS":"30 dòng mẫu được mở để thử — thêm 270 dòng nữa trên 6 danh mục.","humLockAria":"Mở khóa dòng này và 269 dòng khác với MalPop Pro","humSurfaceTag":"👀 Ý nghĩa bề mặt","humRealTag":"💡 Ý nghĩa thực sự của chúng là gì","humNunchiTag":"👃 Điểm đọc sách trong phòng","humEmpty":"Không có dòng nào khớp với bộ lọc đó.","humCat_softno":"Từ chối nhẹ nhàng","humCat_irony":"Trớ trêu","humCat_banter":"Nói đùa và trêu chọc","humCat_kuuki":"Đọc phòng","humCat_idiom":"Thành ngữ và câu nói","humCat_social":"Bữa tối và đời sống xã hội","litHeroKicker":"🔄 NGỌT vs TỰ NHIÊN · 200 CẶP","litHeroTitle":"Đừng dịch từng chữ","litHeroSub":"200 cặp - tiếng Trung theo nghĩa đen vụng về và tiếng Trung tự nhiên, với một dòng giải thích tại sao.","litHeroStats":"200 cặp · 5 loại · 20 cặp mẫu","litCountTpl":"{n} cặp","litMetaHint":"20 cặp mẫu được mở để dùng thử · Thêm 180 cặp với Pro","litMetaPro":"Tất cả 200 cặp được mở khóa bằng Pro","litDataNote":"Giải thích được hiển thị bằng tiếng Anh.","litProNoteT":"Mở khóa 180 cặp còn lại bằng Pro","litProNoteS":"20 cặp mẫu được mở để thử — thêm 180 cặp nữa trên 5 danh mục.","litLockAria":"Mở khóa cặp này và 179 cặp khác với MalPop Pro","litWrongTag":"❌ Nghĩa đen (tắt âm thanh)","litRightTag":"✅ Tiếng Trung tự nhiên","litWhyTag":"💡 Tại sao","litEmpty":"Không có cặp nào khớp với bộ lọc đó.","litCat_grammar":"Ngữ pháp & Phân từ","litCat_honorific":"Lịch sự và kính trọng","litCat_wordorder":"Trật tự từ & Thiếu sót","litCat_vocab":"Lựa chọn từ","litCat_idiom":"cách diễn đạt tự nhiên","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 Vòng lặp 3×","pLoopAria":"Chơi 3 lần liên tiếp","pBmAdd":"🔖 Đánh dấu","pBmOn":"🔖 Đã đánh dấu","pBmAria":"Đánh dấu dòng này","pBmToast":"Đã đánh dấu - được lưu trong trình duyệt này.","pBmToastOff":"Đã xóa dấu trang.","pSample":"SAMPLE","proNoteBusiness":"Mở khóa các ngành nghề kinh doanh PRO ({bizP} của {biz}) bằng MalPop Pro. {bizS} Các dòng MẪU — 4 dòng trong mỗi danh mục — hiện đang mở.","proNoteHumor":"Dòng hài hước PRO ({humP} của {hum}) mở khóa bằng MalPop Pro. {humS} Dòng MẪU — 5 dòng trong mỗi danh mục — hiện đang mở.","proNoteLiteral":"Mở khóa các cặp PRO tự nhiên ({litP} của {lit}) bằng MalPop Pro. {litS} cặp MẪU — 4 cặp trong mỗi danh mục — hiện đang mở.","proNoteMic":"🎙️ Tìm kiếm bằng giọng nói là một tính năng của MalPop Pro. Mở khóa nó bằng MalPop Pro khi ra mắt.","proNoteHandsfree":"🎧 Nghe liên tục rảnh tay là một tính năng của MalPop Pro. 3 câu đầu tiên là một bản xem trước.","micAria":"Tìm kiếm bằng giọng nói","micListening":"Đang nghe…","micUnsupported":"Tìm kiếm bằng giọng nói không được hỗ trợ trên trình duyệt này — thay vào đó hãy nhập tìm kiếm của bạn.","micDenied":"Quyền truy cập micrô đã bị chặn — cho phép micrô hoặc nhập tìm kiếm của bạn.","micError":"Không thể nghe thấy — vui lòng thử lại hoặc nhập tìm kiếm của bạn.","micDone":"Đã ghi lại giọng nói - hiển thị các kết quả trùng khớp.","hfStart":"🎧 Rảnh tay","hfStartAria":"Nghe rảnh tay liên tục: Tiếng Trung, nghĩa, rồi tiếng Trung chậm","hfPrev":"Câu trước","hfPlay":"Chơi","hfPause":"Tạm dừng","hfNext":"Câu tiếp theo","hfSpeed":"Tốc độ","hfClose":"Đóng trình phát","hfLabel":"Rảnh tay","hfUnsupported":"Trình duyệt này không thể đọc to văn bản — hãy thử Chrome, Edge hoặc Safari.","hfEmpty":"Không có gì để chơi trong danh sách này.","hfTrialEnd":"Đó là bản xem trước 3 câu — mở khóa rảnh tay không giới hạn với MalPop Pro.","hfProNote":"🎧 Rảnh tay: 3 câu đầu là bản xem trước — Pro phát toàn bộ danh sách không giới hạn.","hfStepZh":"Tiếng Trung","hfStepMeaning":"Ý nghĩa","hfStepSlow":"Chậm","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"Đặt chỗ trên Klook","kitAffiliate":"Liên kết liên kết: chúng tôi có thể kiếm được một khoản hoa hồng nhỏ mà bạn không phải trả thêm phí.","klookBannerTitle":"🎟️ Vé du lịch & tour du lịch · Klook","klookBannerSub":"Tàu sân bay, vé tham quan và các chuyến tham quan trong ngày — đặt trước trên Klook.","klookBannerBtn":"Đặt trên Klook ↗","rizzTitle":"💘 Love & Rizz — {rz} dòng","rizzSub":"Đường tình duyên được xếp hạng PG theo 5 rung cảm: Lời khen dễ thương · Crush & rung động · Tán tỉnh · Tỏ tình & chân thành · Hẹn hò & cặp đôi. Mỗi thẻ sẽ cho bạn biết khi nào nên sử dụng thẻ đó — và khi nào nên bỏ qua thẻ đó.","heroSub":"5 thanh điệu + 40 âm tiết · {voc} từ vựng · {pat} mẫu câu · {vb} sắc thái · {rz} rizz · {surv} sinh tồn · {dial} vùng miền · {tb} sách vs thực tế · {pl} danh thắng · {cf} C-Food · 🔁 SRS"},"th":{"tabBusiness":"💼 ธุรกิจ (140)","tabHumor":"😂 อารมณ์ขัน (300)","tabLiteral":"🔄 แปลตรง→เป็นธรรมชาติ (200)","srcBusiness":"ธุรกิจ","srcHumor":"อารมณ์ขัน","srcLiteral":"เป็นธรรมชาติ","seTabBusiness":"ธุรกิจ","seTabHumor":"อารมณ์ขัน","seTabLiteral":"เป็นธรรมชาติ","bizHeroKicker":"💼 ธุรกิจจีน · 140 เส้น","bizHeroTitle":"ภาษาจีนธุรกิจที่ฟังดูถูกต้องในที่ทำงาน","bizHeroSub":"140 บรรทัดในที่ทำงาน — อีเมลและ WeChat การประชุมและรายงาน กำหนดการและการปฏิเสธ การเจรจาและการร้องขอ ตำแหน่ง และมารยาททางธุรกิจ","bizHeroStats":"140 บรรทัด · 5 หมวดหมู่ · 20 บรรทัดตัวอย่าง","bizCountTpl":"{n} บรรทัด","bizMetaHint":"เปิดให้ลองตัวอย่าง 20 บรรทัด · อีก 120 รายการด้วย Pro","bizMetaPro":"ปลดล็อคทั้งหมด 140 บรรทัดด้วย Pro","bizDataNote":"คำแนะนำการใช้งานจะแสดงเป็นภาษาอังกฤษ","bizProNoteT":"ปลดล็อคอีก 120 เส้นด้วย Pro","bizProNoteS":"เปิดให้ลองใช้ตัวอย่าง 20 บรรทัด — อีก 120 รายการจาก 5 หมวดหมู่สถานที่ทำงาน","bizLockAria":"ปลดล็อกบรรทัดนี้และอีก 119 รายการด้วย MalPop Pro","bizTipTag":"💡 วิธีใช้งาน","bizEmpty":"ไม่มีบรรทัดที่ตรงกับตัวกรองนั้น","bizCat_email":"อีเมลและ WeChat","bizCat_meeting":"การประชุมและรายงาน","bizCat_schedule":"กำหนดการและการปฏิเสธ","bizCat_negotiation":"การเจรจาต่อรองและการร้องขอ","bizCat_titles":"ชื่อเรื่องและมารยาท","humHeroKicker":"😂 อารมณ์ขันและความหมายที่ซ่อนอยู่ · 300 บรรทัด","humHeroTitle":"คนจีนหมายถึงอะไรจริงๆ","humHeroSub":"การอ่าน 300 บรรทัดในห้อง การประชด การล้อเล่น และการปฏิเสธอย่างนุ่มนวล - ความหมายพื้นผิวและความหมายที่แท้จริง เคียงข้างกัน","humHeroStats":"300 บรรทัด · 6 หมวดหมู่ · 30 บรรทัดตัวอย่าง","humCountTpl":"{n} บรรทัด","humMetaHint":"30 บรรทัดตัวอย่างที่เปิดให้ลอง · อีก 270 รายการด้วย Pro","humMetaPro":"ปลดล็อคทั้งหมด 300 เส้นด้วย Pro","humDataNote":"ความหมายพื้นผิว ความหมายที่ซ่อนอยู่ และบันทึกการอ่านในห้องแสดงเป็นภาษาอังกฤษ","humProNoteT":"ปลดล็อคอีก 270 เส้นด้วย Pro","humProNoteS":"เปิดให้ลองใช้ตัวอย่าง 30 บรรทัด — มากกว่า 270 รายการใน 6 หมวดหมู่","humLockAria":"ปลดล็อกบรรทัดนี้และอีก 269 รายการด้วย MalPop Pro","humSurfaceTag":"👀 ความหมายพื้นผิว","humRealTag":"💡 สิ่งที่พวกเขาหมายถึงจริงๆ","humNunchiTag":"👃 จุดอ่านหนังสือในห้อง","humEmpty":"ไม่มีบรรทัดที่ตรงกับตัวกรองนั้น","humCat_softno":"การปฏิเสธที่นุ่มนวล","humCat_irony":"ประชด","humCat_banter":"ล้อเล่นและล้อเล่น","humCat_kuuki":"กำลังอ่านหนังสืออยู่ห้อง.","humCat_idiom":"สำนวนและคำพูด","humCat_social":"อาหารเย็นและชีวิตทางสังคม","litHeroKicker":"🔄 ตัวอักษรเทียบกับธรรมชาติ · 200 คู่","litHeroTitle":"อย่าแปลคำต่อคำ","litHeroSub":"200 คู่ – ภาษาจีนตามตัวอักษรที่น่าอึดอัดใจและภาษาจีนโดยธรรมชาติ โดยมีบรรทัดเดียวว่าทำไม","litHeroStats":"200 คู่ · 5 หมวดหมู่ · คู่ตัวอย่าง 20 คู่","litCountTpl":"{n} คู่","litMetaHint":"คู่ตัวอย่าง 20 คู่เปิดให้ทดลองใช้ · อีก 180 คู่ด้วย Pro","litMetaPro":"ปลดล็อคทั้งหมด 200 คู่ด้วย Pro","litDataNote":"คำอธิบายแสดงเป็นภาษาอังกฤษ","litProNoteT":"ปลดล็อคอีก 180 คู่ด้วย Pro","litProNoteS":"คู่ตัวอย่าง 20 คู่เปิดให้ทดลองใช้ — อีก 180 คู่จาก 5 หมวดหมู่","litLockAria":"ปลดล็อคคู่นี้และอีก 179 รายการด้วย MalPop Pro","litWrongTag":"❌ ตัวอักษร (ปิดเสียง)","litRightTag":"✅จีนธรรมชาติ","litWhyTag":"💡 ทำไม","litEmpty":"ไม่มีคู่ที่ตรงกับตัวกรองนั้น","litCat_grammar":"ไวยากรณ์และอนุภาค","litCat_honorific":"ความสุภาพและให้เกียรติ","litCat_wordorder":"ลำดับคำและการละเว้น","litCat_vocab":"การเลือกคำ","litCat_idiom":"การใช้ถ้อยคำที่เป็นธรรมชาติ","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× ห่วง","pLoopAria":"เล่น 3 ครั้งติดต่อกัน","pBmAdd":"🔖 บุ๊คมาร์ค","pBmOn":"🔖 บุ๊คมาร์คไว้","pBmAria":"คั่นบรรทัดนี้","pBmToast":"บุ๊คมาร์ค — บันทึกไว้ในเบราว์เซอร์นี้","pBmToastOff":"ลบบุ๊กมาร์กแล้ว","pSample":"SAMPLE","proNoteBusiness":"สายธุรกิจ PRO ({bizP} จาก {biz}) ปลดล็อคด้วย MalPop Pro {bizS} ตัวอย่างบรรทัด — 4 ในทุกหมวดหมู่ — เปิดอยู่ในขณะนี้","proNoteHumor":"ปลดล็อกบรรทัดอารมณ์ขัน PRO ({humP} จาก {hum}) ด้วย MalPop Pro {humS} ตัวอย่างบรรทัด — 5 ในทุกหมวดหมู่ — เปิดอยู่ในขณะนี้","proNoteLiteral":"คู่ธรรมชาติ PRO ({litP} จาก {lit}) ปลดล็อคด้วย MalPop Pro {litS} คู่ตัวอย่าง — 4 คู่ในทุกหมวดหมู่ — เปิดอยู่ในขณะนี้","proNoteMic":"🎙️ การค้นหาด้วยเสียงเป็นฟีเจอร์ MalPop Pro ปลดล็อคด้วย MalPop Pro เมื่อเปิดตัว","proNoteHandsfree":"🎧 การฟังต่อเนื่องแบบมือว่างเป็นคุณสมบัติของ MalPop Pro 3 ประโยคแรกเป็นตัวอย่าง","micAria":"ค้นหาด้วยเสียง","micListening":"กำลังฟัง...","micUnsupported":"เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง — พิมพ์การค้นหาของคุณแทน","micDenied":"การเข้าถึงไมโครโฟนถูกบล็อก — อนุญาตให้ใช้ไมโครโฟนหรือพิมพ์การค้นหาของคุณ","micError":"ไม่ได้ยิน — โปรดลองอีกครั้งหรือพิมพ์คำค้นหาของคุณ","micDone":"บันทึกเสียง — กำลังแสดงการแข่งขัน","hfStart":"🎧 มือว่าง","hfStartAria":"การฟังต่อเนื่องแบบมือว่าง: ภาษาจีน ความหมาย จากนั้นภาษาจีนช้าๆ","hfPrev":"ประโยคก่อนหน้า","hfPlay":"เล่น","hfPause":"หยุดชั่วคราว","hfNext":"ประโยคถัดไป","hfSpeed":"ความเร็ว","hfClose":"ปิดผู้เล่น","hfLabel":"มือว่าง","hfUnsupported":"เบราว์เซอร์นี้ไม่สามารถอ่านออกเสียงข้อความได้ ลองใช้ Chrome, Edge หรือ Safari","hfEmpty":"ไม่มีอะไรให้เล่นในรายการนี้","hfTrialEnd":"นั่นคือตัวอย่าง 3 ประโยค - ปลดล็อกมือว่างไม่จำกัดด้วย MalPop Pro","hfProNote":"🎧 มือว่าง: 3 ประโยคแรกเป็นเพียงตัวอย่าง — Pro เล่นรายการทั้งหมดได้ไม่จำกัด","hfStepZh":"จีน","hfStepMeaning":"ความหมาย","hfStepSlow":"ช้า","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"จองผ่าน Klook","kitAffiliate":"ลิงค์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ","klookBannerTitle":"🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook","klookBannerSub":"รถไฟสนามบิน ตั๋วสถานที่ท่องเที่ยว และทัวร์แบบไปเช้าเย็นกลับ — จองล่วงหน้ากับ Klook","klookBannerBtn":"จองผ่าน Klook ↗","rizzTitle":"💘 Love & Rizz — {rz} บรรทัด","rizzSub":"รักเรท PG ใน 5 ความรู้สึก ได้แก่ คำชมน่ารักๆ · ตกหลุมรักและพลิ้วไหว · เจ้าชู้ · คำสารภาพและความจริงใจ · เดทและคู่รัก การ์ดแต่ละใบจะบอกคุณว่าควรใช้เมื่อใด และควรข้ามเมื่อใด","heroSub":"5 วรรณยุกต์ + 40 พยางค์ · {voc} คำศัพท์ · {pat} สำนวน · {vb} น้ำเสียง · {rz} ริซซ์ · {surv} เอาตัวรอด · {dial} ภูมิภาค · {tb} ตำรา vs ของจริง · {pl} ที่เที่ยวจีน · {cf} เมนูจีน · 🔁 SRS"},"fr":{"tabBusiness":"💼 Affaires (140)","tabHumor":"😂 Humour (300)","tabLiteral":"🔄 Littéral→Naturel (200)","srcBusiness":"Affaires","srcHumor":"Humour","srcLiteral":"Naturel","seTabBusiness":"Affaires","seTabHumor":"Humour","seTabLiteral":"Naturel","bizHeroKicker":"💼 CHINOIS DES AFFAIRES · 140 LIGNES","bizHeroTitle":"Un chinois des affaires qui sonne bien au travail","bizHeroSub":"140 lignes sur le lieu de travail : e-mails et WeChat, réunions et rapports, horaires et refus, négociations et demandes, titres et étiquette professionnelle.","bizHeroStats":"140 lignes · 5 catégories · 20 lignes d'échantillonnage","bizCountTpl":"{n} lignes","bizMetaHint":"20 lignes d'échantillonnage ouvertes à essayer · 120 de plus avec Pro","bizMetaPro":"Les 140 lignes débloquées avec Pro","bizDataNote":"Les conseils d'utilisation sont affichés en anglais.","bizProNoteT":"Débloquez les 120 autres lignes avec Pro","bizProNoteS":"20 lignes d'échantillonnage sont ouvertes à l'essai, soit 120 de plus dans 5 catégories de lieux de travail.","bizLockAria":"Débloquez cette ligne et 119 autres avec MalPop Pro","bizTipTag":"💡 Comment l'utiliser","bizEmpty":"Aucune ligne ne correspond à ce filtre.","bizCat_email":"Courriel et WeChat","bizCat_meeting":"Réunions et rapports","bizCat_schedule":"Horaires et refus","bizCat_negotiation":"Négociation et demandes","bizCat_titles":"Titres et étiquette","humHeroKicker":"😂 HUMOUR & SENS CACHÉ · 300 LIGNES","humHeroTitle":"Ce que pensent vraiment les Chinois","humHeroSub":"300 lignes de lecture de la pièce, ironie, plaisanterie et refus doux — le sens superficiel et le sens réel, côte à côte.","humHeroStats":"300 lignes · 6 catégories · 30 lignes d'échantillonnage","humCountTpl":"{n} lignes","humMetaHint":"30 lignes d'échantillonnage ouvertes pour essayer · 270 de plus avec Pro","humMetaPro":"Les 300 lignes débloquées avec Pro","humDataNote":"Les significations superficielles, les significations cachées et les notes de lecture dans la pièce sont affichées en anglais.","humProNoteT":"Débloquez les 270 autres lignes avec Pro","humProNoteS":"30 lignes d'échantillonnage sont ouvertes à l'essai, soit 270 de plus dans 6 catégories.","humLockAria":"Débloquez cette ligne et 269 autres avec MalPop Pro","humSurfaceTag":"👀 Signification de la surface","humRealTag":"💡 Ce qu'ils veulent vraiment dire","humNunchiTag":"👃 Point lecture de la salle","humEmpty":"Aucune ligne ne correspond à ce filtre.","humCat_softno":"Refus doux","humCat_irony":"Ironie","humCat_banter":"Plaisanteries et taquineries","humCat_kuuki":"Lire la pièce","humCat_idiom":"Expressions idiomatiques et dictons","humCat_social":"Dîners et vie sociale","litHeroKicker":"🔄 LITTÉRAL vs NATUREL · 200 PAIRES","litHeroTitle":"Ne traduisez pas mot à mot","litHeroSub":"200 paires – le chinois littéral maladroit et le chinois naturel, avec une seule ligne expliquant pourquoi.","litHeroStats":"200 paires · 5 catégories · 20 paires d'échantillons","litCountTpl":"{n} paires","litMetaHint":"20 paires d'échantillons ouvertes pour essayer · 180 de plus avec Pro","litMetaPro":"Les 200 paires débloquées avec Pro","litDataNote":"Les explications sont présentées en anglais.","litProNoteT":"Débloquez les 180 autres paires avec Pro","litProNoteS":"20 paires d’échantillons sont ouvertes à l’essai – 180 de plus dans 5 catégories.","litLockAria":"Débloquez cette paire et 179 autres avec MalPop Pro","litWrongTag":"❌ Littéral (ça sonne faux)","litRightTag":"✅ Chinois naturel","litWhyTag":"💡Pourquoi","litEmpty":"Aucune paire ne correspond à ce filtre.","litCat_grammar":"Grammaire et particules","litCat_honorific":"Politesse et distinctions honorifiques","litCat_wordorder":"Ordre des mots et omission","litCat_vocab":"Choix de mots","litCat_idiom":"Phrase naturelle","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× Boucle","pLoopAria":"Jouez 3 fois de suite","pBmAdd":"🔖 Signet","pBmOn":"🔖 Mis en signet","pBmAria":"Ajouter cette ligne à vos favoris","pBmToast":"Mis en signet : enregistré dans ce navigateur.","pBmToastOff":"Signet supprimé.","pSample":"SAMPLE","proNoteBusiness":"Les secteurs d'activité PRO ({bizP} sur {biz}) sont débloqués avec MalPop Pro. {bizS} ÉCHANTILLONS de lignes – 4 dans chaque catégorie – sont maintenant ouvertes.","proNoteHumor":"Les lignes d'humour PRO ({humP} de {hum}) se débloquent avec MalPop Pro. {humS} Lignes d'échantillons – 5 dans chaque catégorie – sont maintenant ouvertes.","proNoteLiteral":"Les paires naturelles PRO ({litP} de {lit}) se débloquent avec MalPop Pro. {litS} LES paires d'ÉCHANTILLONS – 4 dans chaque catégorie – sont ouvertes dès maintenant.","proNoteMic":"🎙️ La recherche vocale est une fonctionnalité MalPop Pro. Débloquez-le avec MalPop Pro au lancement.","proNoteHandsfree":"🎧 L'écoute continue mains libres est une fonctionnalité MalPop Pro. Les 3 premières phrases sont un aperçu.","micAria":"Recherche vocale","micListening":"A l'écoute…","micUnsupported":"La recherche vocale n'est pas prise en charge sur ce navigateur : saisissez plutôt votre recherche.","micDenied":"L'accès au microphone a été bloqué : activez le micro ou saisissez votre recherche.","micError":"Je n'ai pas entendu cela. Veuillez réessayer ou saisir votre recherche.","micDone":"Voix capturée – montrant les correspondances.","hfStart":"🎧 Mains libres","hfStartAria":"Écoute continue mains libres : chinois, sens, puis chinois lent","hfPrev":"Phrase précédente","hfPlay":"Jouer","hfPause":"Pause","hfNext":"Phrase suivante","hfSpeed":"Vitesse","hfClose":"Fermer le joueur","hfLabel":"Mains libres","hfUnsupported":"Ce navigateur ne peut pas lire le texte à haute voix : essayez Chrome, Edge ou Safari.","hfEmpty":"Rien à jouer dans cette liste.","hfTrialEnd":"C'est l'aperçu en 3 phrases : débloquez le mode mains libres illimité avec MalPop Pro.","hfProNote":"🎧 Mains libres : les 3 premières phrases sont un aperçu — Pro lit toute la liste sans limites.","hfStepZh":"Chinois","hfStepMeaning":"Signification","hfStepSlow":"Lent","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"Réserver sur Klook","kitAffiliate":"Lien d'affiliation : nous pouvons gagner une petite commission sans frais supplémentaires pour vous.","klookBannerTitle":"🎟️ Billets de voyage et circuits · Klook","klookBannerSub":"Trains d'aéroport, billets d'attractions et excursions d'une journée : réservez à l'avance sur Klook.","klookBannerBtn":"Réservez sur Klook ↗","rizzTitle":"💘 Love & Rizz — lignes {rz}","rizzSub":"Lignes d'amour classées PG en 5 ambiances : compliments mignons · Écrasement et battement de cœur · Flirt · Confession et sincérité · Rendez-vous et couple. Chaque carte vous indique quand l'utiliser et quand l'ignorer.","heroSub":"5 tons + 40 syllabes · {voc} mots · {pat} structures · {vb} registre · {rz} rizz · {surv} survie · {dial} régional · {tb} manuel vs réel · {pl} sites · {cf} C-Food · 🔁 SRS"},"de":{"tabBusiness":"💼 Geschäft (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Wörtlich→Natürlich (200)","srcBusiness":"Geschäft","srcHumor":"Humor","srcLiteral":"Natürlich","seTabBusiness":"Geschäft","seTabHumor":"Humor","seTabLiteral":"Natürlich","bizHeroKicker":"💼 BUSINESS-CHINESISCH · 140 ZEILEN","bizHeroTitle":"Business-Chinesisch, das sich bei der Arbeit gut anhört","bizHeroSub":"140 Rufnummern am Arbeitsplatz – E-Mails und WeChat, Besprechungen und Berichte, Zeitpläne und Ablehnungen, Verhandlungen und Anfragen, Titel und Geschäftsetikette.","bizHeroStats":"140 Zeilen · 5 Kategorien · 20 Musterzeilen","bizCountTpl":"{n} Zeilen","bizMetaHint":"20 Beispiellinien zum Ausprobieren · 120 weitere mit Pro","bizMetaPro":"Alle 140 Leitungen sind mit Pro freigeschaltet","bizDataNote":"Anwendungstipps werden auf Englisch angezeigt.","bizProNoteT":"Schalten Sie die anderen 120 Leitungen mit Pro frei","bizProNoteS":"20 Musterlinien stehen zum Ausprobieren bereit – 120 weitere in 5 Arbeitsplatzkategorien.","bizLockAria":"Schalten Sie diese und 119 weitere Zeilen mit MalPop Pro frei","bizTipTag":"💡 So verwenden Sie es","bizEmpty":"Keine Zeile entspricht diesem Filter.","bizCat_email":"E-Mail und WeChat","bizCat_meeting":"Besprechungen und Berichte","bizCat_schedule":"Zeitpläne und Absagen","bizCat_negotiation":"Verhandlung & Anfragen","bizCat_titles":"Titel und Etikette","humHeroKicker":"😂 HUMOR & VERSTECKTE BEDEUTUNG · 300 ZEILEN","humHeroTitle":"Was Chinesen wirklich meinen","humHeroSub":"300 Zeilen lesen den Raum, Ironie, Scherz und sanfte Ablehnung – die oberflächliche Bedeutung und die wahre Bedeutung, Seite an Seite.","humHeroStats":"300 Zeilen · 6 Kategorien · 30 Musterzeilen","humCountTpl":"{n} Zeilen","humMetaHint":"30 Musterlinien zum Ausprobieren · 270 weitere mit Pro","humMetaPro":"Alle 300 Leitungen sind mit Pro freigeschaltet","humDataNote":"Oberflächenbedeutungen, verborgene Bedeutungen und Lesenotizen werden auf Englisch angezeigt.","humProNoteT":"Schalten Sie die anderen 270 Leitungen mit Pro frei","humProNoteS":"30 Musterlinien stehen zum Ausprobieren offen – 270 weitere in 6 Kategorien.","humLockAria":"Schalten Sie diese und 269 weitere Zeilen mit MalPop Pro frei","humSurfaceTag":"👀 Oberflächenbedeutung","humRealTag":"💡 Was sie wirklich bedeuten","humNunchiTag":"👃 Lese-Raum-Punkt","humEmpty":"Keine Zeile entspricht diesem Filter.","humCat_softno":"Sanfte Ablehnung","humCat_irony":"Ironie","humCat_banter":"Scherze und Neckereien","humCat_kuuki":"Den Raum lesen","humCat_idiom":"Redewendungen und Sprüche","humCat_social":"Abendessen und geselliges Leben","litHeroKicker":"🔄 Wörtlich vs. NATÜRLICH · 200 PAARE","litHeroTitle":"Übersetzen Sie nicht Wort für Wort","litHeroSub":"200 Paare – das unbeholfene wörtliche Chinesisch und das natürliche Chinesisch, mit einer Zeile zum Warum.","litHeroStats":"200 Paare · 5 Kategorien · 20 Musterpaare","litCountTpl":"{n} Paare","litMetaHint":"20 Musterpaare zum Ausprobieren geöffnet · 180 weitere mit Pro","litMetaPro":"Alle 200 Paare sind mit Pro freigeschaltet","litDataNote":"Erläuterungen werden auf Englisch angezeigt.","litProNoteT":"Schalten Sie die anderen 180 Paare mit Pro frei","litProNoteS":"20 Musterpaare stehen zum Ausprobieren bereit – 180 weitere in 5 Kategorien.","litLockAria":"Schalten Sie dieses und 179 weitere Paar mit MalPop Pro frei","litWrongTag":"❌ Wörtlich (klingt aus)","litRightTag":"✅ Natürliches Chinesisch","litWhyTag":"💡 Warum","litEmpty":"Mit diesem Filter stimmen keine Paare überein.","litCat_grammar":"Grammatik und Partikel","litCat_honorific":"Höflichkeit und Ehrungen","litCat_wordorder":"Wortreihenfolge und Auslassung","litCat_vocab":"Wortwahl","litCat_idiom":"Natürliche Phrasierung","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× Schleife","pLoopAria":"Spielen Sie dreimal hintereinander","pBmAdd":"🔖 Lesezeichen","pBmOn":"🔖 Mit Lesezeichen versehen","pBmAria":"Setzen Sie ein Lesezeichen für diese Zeile","pBmToast":"Mit Lesezeichen versehen – in diesem Browser gespeichert.","pBmToastOff":"Lesezeichen entfernt.","pSample":"SAMPLE","proNoteBusiness":"PRO-Geschäftslinien ({bizP} von {biz}) werden mit MalPop Pro freigeschaltet. {bizS} SAMPLE-Linien – 4 in jeder Kategorie – sind jetzt geöffnet.","proNoteHumor":"PRO-Humorzeilen ({humP} von {hum}) werden mit MalPop Pro freigeschaltet. {humS} SAMPLE-Zeilen – 5 in jeder Kategorie – sind jetzt geöffnet.","proNoteLiteral":"PRO natürliche Paare ({litP} von {lit}) werden mit MalPop Pro freigeschaltet. {litS} SAMPLE-Paare – 4 in jeder Kategorie – sind jetzt geöffnet.","proNoteMic":"🎙️ Die Sprachsuche ist eine Funktion von MalPop Pro. Schalten Sie es beim Start mit MalPop Pro frei.","proNoteHandsfree":"🎧 Freihändiges, kontinuierliches Hören ist eine Funktion von MalPop Pro. Die ersten 3 Sätze sind eine Vorschau.","micAria":"Sprachsuche","micListening":"Zuhören…","micUnsupported":"Die Sprachsuche wird in diesem Browser nicht unterstützt. Geben Sie stattdessen Ihre Suche ein.","micDenied":"Der Zugriff auf das Mikrofon wurde blockiert. Lassen Sie das Mikrofon zu oder geben Sie Ihren Suchbegriff ein.","micError":"Konnte das nicht hören – versuchen Sie es bitte erneut oder geben Sie Ihren Suchbegriff ein.","micDone":"Sprachaufnahme – Übereinstimmungen werden angezeigt.","hfStart":"🎧 Freihändig","hfStartAria":"Freihändiges kontinuierliches Zuhören: Chinesisch, Bedeutung, dann langsames Chinesisch","hfPrev":"Vorheriger Satz","hfPlay":"Spielen","hfPause":"Pause","hfNext":"Nächster Satz","hfSpeed":"Geschwindigkeit","hfClose":"Spieler schließen","hfLabel":"Freihändig","hfUnsupported":"Dieser Browser kann Text nicht vorlesen. Versuchen Sie es mit Chrome, Edge oder Safari.","hfEmpty":"In dieser Liste gibt es nichts zu spielen.","hfTrialEnd":"Das ist die 3-Satz-Vorschau – schalten Sie mit MalPop Pro unbegrenzte Freisprechfunktionen frei.","hfProNote":"🎧 Freihändig: Die ersten 3 Sätze sind eine Vorschau – Pro spielt die gesamte Liste ohne Einschränkungen ab.","hfStepZh":"Chinesisch","hfStepMeaning":"Bedeutung","hfStepSlow":"Langsam","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"Buchen Sie auf Klook","kitAffiliate":"Affiliate-Link: Möglicherweise erhalten wir eine kleine Provision, ohne dass Ihnen zusätzliche Kosten entstehen.","klookBannerTitle":"🎟️ Reisetickets und Touren · Klook","klookBannerSub":"Flughafenzüge, Eintrittskarten für Sehenswürdigkeiten und Tagestouren – buchen Sie im Voraus auf Klook.","klookBannerBtn":"Buchen Sie auf Klook ↗","rizzTitle":"💘 Love & Rizz – {rz} Zeilen","rizzSub":"PG-bewertete Liebeszeilen in 5 Stimmungen: Süße Komplimente · Crush & Flatter · Flirten · Geständnis & Aufrichtigkeit · Date & Paar. Auf jeder Karte erfahren Sie, wann Sie sie verwenden sollten – und wann Sie sie überspringen sollten.","heroSub":"5 Töne + 40 Silben · {voc} Wortschatz · {pat} Muster · {vb} Tonfall · {rz} Rizz · {surv} Überleben · {dial} regional · {tb} Lehrbuch vs. Realität · {pl} Orte · {cf} C-Food · 🔁 SRS"},"id":{"tabBusiness":"💼 Bisnis (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Harfiah→Alami (200)","srcBusiness":"Bisnis","srcHumor":"humor","srcLiteral":"Alami","seTabBusiness":"Bisnis","seTabHumor":"humor","seTabLiteral":"Alami","bizHeroKicker":"💼 BISNIS CINA · 140 GARIS","bizHeroTitle":"Bisnis Cina yang terdengar tepat di tempat kerja","bizHeroSub":"140 jalur kerja — email & WeChat, rapat & laporan, jadwal & penolakan, negosiasi & permintaan, jabatan & etiket bisnis.","bizHeroStats":"140 baris · 5 kategori · 20 baris sampel","bizCountTpl":"{n} baris","bizMetaHint":"20 baris sampel terbuka untuk dicoba · 120 baris lagi dengan Pro","bizMetaPro":"Semua 140 baris dibuka dengan Pro","bizDataNote":"Tip penggunaan ditampilkan dalam bahasa Inggris.","bizProNoteT":"Buka kunci 120 baris lainnya dengan Pro","bizProNoteS":"20 jalur sampel terbuka untuk dicoba — 120 jalur lagi di 5 kategori tempat kerja.","bizLockAria":"Buka kunci jalur ini dan 119 jalur lainnya dengan MalPop Pro","bizTipTag":"💡 Cara menggunakannya","bizEmpty":"Tidak ada garis yang cocok dengan filter itu.","bizCat_email":"Email & WeChat","bizCat_meeting":"Rapat & Laporan","bizCat_schedule":"Jadwal & Penolakan","bizCat_negotiation":"Negosiasi & Permintaan","bizCat_titles":"Judul & Etiket","humHeroKicker":"😂 HUMOR & MAKNA TERSEMBUNYI · 300 GARIS","humHeroTitle":"Apa yang sebenarnya dimaksud oleh orang Tionghoa","humHeroSub":"300 baris ruang baca, ironi, olok-olok, dan penolakan lembut — makna permukaan dan makna nyata, berdampingan.","humHeroStats":"300 baris · 6 kategori · 30 baris sampel","humCountTpl":"{n} baris","humMetaHint":"30 baris sampel terbuka untuk dicoba · 270 baris lagi dengan Pro","humMetaPro":"Semua 300 baris dibuka dengan Pro","humDataNote":"Makna permukaan, makna tersembunyi, dan catatan membaca di ruangan ditampilkan dalam bahasa Inggris.","humProNoteT":"Buka kunci 270 baris lainnya dengan Pro","humProNoteS":"30 baris sampel terbuka untuk dicoba — 270 baris lainnya dalam 6 kategori.","humLockAria":"Buka kunci jalur ini dan 269 jalur lainnya dengan MalPop Pro","humSurfaceTag":"👀 Arti permukaan","humRealTag":"💡 Apa maksud sebenarnya","humNunchiTag":"👃 Titik membaca di ruangan","humEmpty":"Tidak ada garis yang cocok dengan filter itu.","humCat_softno":"Penolakan lembut","humCat_irony":"Ironi","humCat_banter":"Berolok-olok & menggoda","humCat_kuuki":"Membaca ruangan","humCat_idiom":"Idiom & ucapan","humCat_social":"Makan malam & kehidupan sosial","litHeroKicker":"🔄 LITERAL vs ALAMI · 200 PASANG","litHeroTitle":"Jangan menerjemahkan kata demi kata","litHeroSub":"200 pasang — bahasa Mandarin literal yang canggung dan bahasa Mandarin alami, dengan satu baris penjelasan alasannya.","litHeroStats":"200 pasang · 5 kategori · 20 pasang sampel","litCountTpl":"{n} berpasangan","litMetaHint":"20 pasangan sampel terbuka untuk dicoba · 180 lagi dengan Pro","litMetaPro":"Semua 200 pasang dibuka dengan Pro","litDataNote":"Penjelasan ditampilkan dalam bahasa Inggris.","litProNoteT":"Buka kunci 180 pasangan lainnya dengan Pro","litProNoteS":"20 pasangan sampel terbuka untuk dicoba — 180 lagi dalam 5 kategori.","litLockAria":"Buka kunci pasangan ini dan 179 lainnya dengan MalPop Pro","litWrongTag":"❌ Harfiah (kedengarannya tidak terdengar)","litRightTag":"✅ Cina Alami","litWhyTag":"💡 Mengapa","litEmpty":"Tidak ada pasangan yang cocok dengan filter itu.","litCat_grammar":"Tata Bahasa & Partikel","litCat_honorific":"Kesopanan & Kehormatan","litCat_wordorder":"Urutan & Penghilangan Kata","litCat_vocab":"Pilihan Kata","litCat_idiom":"Ungkapan Alami","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× Lingkaran","pLoopAria":"Mainkan 3 kali berturut-turut","pBmAdd":"🔖 Penanda buku","pBmOn":"🔖 Ditandai","pBmAria":"Tandai baris ini","pBmToast":"Ditandai — disimpan di browser ini.","pBmToastOff":"Penanda dihapus.","pSample":"SAMPLE","proNoteBusiness":"Lini bisnis PRO ({bizP} dari {biz}) terbuka dengan MalPop Pro. {bizS} SAMPEL baris — 4 di setiap kategori — kini dibuka.","proNoteHumor":"Baris humor PRO ({humP} dari {hum}) terbuka dengan MalPop Pro. {humS} SAMPEL baris — 5 di setiap kategori — kini dibuka.","proNoteLiteral":"Pasangan natural PRO ({litP} dari {lit}) dibuka dengan MalPop Pro. {litS} SAMPEL pasangan — 4 di setiap kategori — sudah dibuka sekarang.","proNoteMic":"🎙️ Pencarian suara adalah fitur MalPop Pro. Buka kuncinya dengan MalPop Pro saat peluncuran.","proNoteHandsfree":"🎧 Mendengarkan terus menerus secara handsfree adalah fitur MalPop Pro. 3 kalimat pertama adalah preview.","micAria":"Pencarian suara","micListening":"Mendengarkan…","micUnsupported":"Penelusuran suara tidak didukung di browser ini — ketik penelusuran Anda saja.","micDenied":"Akses mikrofon diblokir — izinkan mikrofon atau ketik pencarian Anda.","micError":"Tidak dapat mendengarnya — coba lagi atau ketik penelusuran Anda.","micDone":"Suara ditangkap — menampilkan kecocokan.","hfStart":"🎧 Bebas genggam","hfStartAria":"Mendengarkan terus-menerus tanpa menggunakan tangan: bahasa Mandarin, artinya, lalu bahasa Mandarin lambat","hfPrev":"Kalimat sebelumnya","hfPlay":"Mainkan","hfPause":"Jeda","hfNext":"Kalimat selanjutnya","hfSpeed":"Kecepatan","hfClose":"Tutup pemain","hfLabel":"Bebas genggam","hfUnsupported":"Browser ini tidak dapat membaca teks dengan lantang — coba Chrome, Edge, atau Safari.","hfEmpty":"Tidak ada yang bisa dimainkan dalam daftar ini.","hfTrialEnd":"Itulah pratinjau 3 kalimat — buka Handsfree tanpa batas dengan MalPop Pro.","hfProNote":"🎧 Bebas genggam: 3 kalimat pertama adalah pratinjau — Pro memutar seluruh daftar tanpa batas.","hfStepZh":"Cina","hfStepMeaning":"Artinya","hfStepSlow":"Lambat","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"Pesan di Klook","kitAffiliate":"Tautan afiliasi: kami mungkin mendapat komisi kecil tanpa biaya tambahan untuk Anda.","klookBannerTitle":"🎟️ Tiket perjalanan & tur · Klook","klookBannerSub":"Kereta bandara, tiket atraksi, dan wisata sehari — pesan terlebih dahulu di Klook.","klookBannerBtn":"Pesan di Klook ↗","rizzTitle":"💘 Cinta & Rizz — baris {rz}","rizzSub":"Garis cinta berperingkat PG dalam 5 getaran: Pujian lucu · Hancur & bergetar · Menggoda · Pengakuan & ketulusan · Kencan & pasangan. Setiap kartu memberi tahu Anda kapan harus menggunakannya — dan kapan harus melewatkannya.","heroSub":"5 nada + 40 suku kata · {voc} kosakata · {pat} pola · {vb} gaya bicara · {rz} rizz · {surv} bertahan hidup · {dial} regional · {tb} buku vs nyata · {pl} wisata · {cf} C-Food · 🔁 SRS"},"pt":{"tabBusiness":"💼 Negócios (140)","tabHumor":"😂 Humor (300)","tabLiteral":"🔄 Literal→Natural (200)","srcBusiness":"Negócios","srcHumor":"Humor","srcLiteral":"Naturais","seTabBusiness":"Negócios","seTabHumor":"Humor","seTabLiteral":"Naturais","bizHeroKicker":"💼 NEGÓCIOS CHINÊS · 140 LINHAS","bizHeroTitle":"Chinês empresarial que soa bem no trabalho","bizHeroSub":"140 linhas no local de trabalho – e-mails e WeChat, reuniões e relatórios, agendamentos e recusas, negociações e solicitações, títulos e etiqueta comercial.","bizHeroStats":"140 linhas · 5 categorias · 20 linhas de amostra","bizCountTpl":"{n} linhas","bizMetaHint":"20 linhas de amostra disponíveis para teste · Mais 120 com Pro","bizMetaPro":"Todas as 140 linhas desbloqueadas com Pro","bizDataNote":"As dicas de uso são mostradas em inglês.","bizProNoteT":"Desbloqueie as outras 120 linhas com Pro","bizProNoteS":"20 sample lines are open to try — 120 more across 5 workplace categories.","bizLockAria":"Desbloqueie esta linha e mais 119 com MalPop Pro","bizTipTag":"💡 Como usar","bizEmpty":"Nenhuma linha corresponde a esse filtro.","bizCat_email":"E-mail e WeChat","bizCat_meeting":"Reuniões e Relatórios","bizCat_schedule":"Cronogramas e recusas","bizCat_negotiation":"Negociação e Solicitações","bizCat_titles":"Títulos e etiqueta","humHeroKicker":"😂 HUMOR E SIGNIFICADO OCULTO · 300 LINHAS","humHeroTitle":"O que o povo chinês realmente quer dizer","humHeroSub":"300 linhas de leitura da sala, ironia, brincadeiras e recusas suaves - o significado superficial e o real, lado a lado.","humHeroStats":"300 linhas · 6 categorias · 30 linhas de amostra","humCountTpl":"{n} linhas","humMetaHint":"30 linhas de amostra disponíveis para teste · Mais 270 com Pro","humMetaPro":"Todas as 300 linhas desbloqueadas com Pro","humDataNote":"Significados superficiais, significados ocultos e notas de leitura da sala são mostrados em inglês.","humProNoteT":"Desbloqueie as outras 270 linhas com Pro","humProNoteS":"30 linhas de amostra estão abertas para teste – mais 270 em 6 categorias.","humLockAria":"Desbloqueie esta linha e mais 269 com MalPop Pro","humSurfaceTag":"👀 Significado superficial","humRealTag":"💡 O que eles realmente significam","humNunchiTag":"👃 Ponto de leitura da sala","humEmpty":"Nenhuma linha corresponde a esse filtro.","humCat_softno":"Recusa suave","humCat_irony":"Ironia","humCat_banter":"Brincadeiras e provocações","humCat_kuuki":"Lendo a sala","humCat_idiom":"Expressões idiomáticas e provérbios","humCat_social":"Jantares e vida social","litHeroKicker":"🔄 LITERAL x NATURAL · 200 PARES","litHeroTitle":"Não traduza palavra por palavra","litHeroSub":"200 pares – o estranho chinês literal e o chinês natural, com uma linha explicando o porquê.","litHeroStats":"200 pares · 5 categorias · 20 pares de amostra","litCountTpl":"{n} pares","litMetaHint":"20 pares de amostras disponíveis para teste · Mais 180 com o Pro","litMetaPro":"Todos os 200 pares desbloqueados com Pro","litDataNote":"As explicações são mostradas em inglês.","litProNoteT":"Desbloqueie os outros 180 pares com Pro","litProNoteS":"20 pares de amostras estão abertos para teste – mais 180 em 5 categorias.","litLockAria":"Desbloqueie este par e mais 179 com MalPop Pro","litWrongTag":"❌ Literal (soa estranho)","litRightTag":"✅ Chinês Natural","litWhyTag":"💡 Por que","litEmpty":"Nenhum par corresponde a esse filtro.","litCat_grammar":"Gramática e partículas","litCat_honorific":"Polidez e Honoríficos","litCat_wordorder":"Ordem e omissão de palavras","litCat_vocab":"Escolha de palavras","litCat_idiom":"Frases Naturais","pListen":"🔊 1.0x","pSlow":"🐢 0.8x","pLoop":"🔁 3× Ciclo","pLoopAria":"Jogue 3 vezes seguidas","pBmAdd":"🔖 Marcador","pBmOn":"🔖 Marcado como favorito","pBmAria":"Marque esta linha","pBmToast":"Marcado – salvo neste navegador.","pBmToastOff":"Marcador removido.","pSample":"SAMPLE","proNoteBusiness":"Linhas de negócios PRO ({bizP} de {biz}) são desbloqueadas com MalPop Pro. {bizS} Linhas de AMOSTRA — 4 em cada categoria — estão abertas agora.","proNoteHumor":"Linhas de humor PRO ({humP} de {hum}) são desbloqueadas com MalPop Pro. {humS} Linhas de EXEMPLO - 5 em cada categoria - estão abertas agora.","proNoteLiteral":"Pares naturais PRO ({litP} de {lit}) são desbloqueados com MalPop Pro. {litS} Pares SAMPLE — 4 em cada categoria — já estão abertos.","proNoteMic":"🎙️ A pesquisa por voz é um recurso do MalPop Pro. Desbloqueie-o com o MalPop Pro no lançamento.","proNoteHandsfree":"🎧 A escuta contínua com viva-voz é um recurso do MalPop Pro. As primeiras 3 frases são uma prévia.","micAria":"Pesquisa por voz","micListening":"Ouvindo…","micUnsupported":"A pesquisa por voz não é compatível com este navegador. Em vez disso, digite sua pesquisa.","micDenied":"O acesso ao microfone foi bloqueado – permita o microfone ou digite sua pesquisa.","micError":"Não foi possível ouvir. Tente novamente ou digite sua pesquisa.","micDone":"Voz capturada — mostrando correspondências.","hfStart":"🎧 Viva-voz","hfStartAria":"Escuta contínua com viva-voz: chinês, ou seja, chinês lento","hfPrev":"Frase anterior","hfPlay":"Jogar","hfPause":"Pausa","hfNext":"Próxima frase","hfSpeed":"Velocidade","hfClose":"Fechar jogador","hfLabel":"Viva-voz","hfUnsupported":"Este navegador não consegue ler texto em voz alta. Experimente o Chrome, Edge ou Safari.","hfEmpty":"Nada para jogar nesta lista.","hfTrialEnd":"Essa é a prévia de 3 frases – desbloqueie o viva-voz ilimitado com o MalPop Pro.","hfProNote":"🎧 Viva-voz: as três primeiras frases são uma prévia — o Pro reproduz a lista inteira sem limites.","hfStepZh":"Chinês","hfStepMeaning":"Significado","hfStepSlow":"Lento","hfCount":"{i} / {n}","hfProBadge":"👑 PRO","kitKlookBook":"Reserve no Klook","kitAffiliate":"Link de afiliado: podemos ganhar uma pequena comissão sem nenhum custo extra para você.","klookBannerTitle":"🎟️ Bilhetes de viagem e passeios · Klook","klookBannerSub":"Trens do aeroporto, ingressos para atrações e passeios diurnos – reserve com antecedência no Klook.","klookBannerBtn":"Reserve no Klook ↗","rizzTitle":"💘 Love & Rizz — linhas {rz}","rizzSub":"Linhas de amor com classificação PG em 5 vibrações: Elogios fofos · Paixão e vibração · Paquera · Confissão e sinceridade · Encontro e casal. Cada cartão informa quando usá-lo – e quando ignorá-lo.","heroSub":"5 tons + 40 sílabas · {voc} vocabulário · {pat} padrões · {vb} registro · {rz} rizz · {surv} sobrevivência · {dial} regional · {tb} livro vs real · {pl} lugares · {cf} C-Food · 🔁 SRS"}};
  Object.keys(I18N_V2).forEach(function (code) {
    if (!I18N[code]) I18N[code] = {};
    extend(I18N[code], I18N_V2[code]);
  });

  /* ═══════════════ i18n · v2.0b — 🔥 Today's 3-Min Course + Flame Calendar (unified with en.malpop.com · korean.malpop.com) + Hands-free quest button + patSub / vibeSegRizz overrides ═══════════════ */
  var I18N_V3 = {"en":{"questTitle":"🔥 Today's 3-Min Course","questAria":"Daily 3-Min Quest","questProgress":"{n} / 3 done","questListen":"Listen 3×","questSave":"Bookmark or review 1","questQuiz":"Finish 1 quiz","questDoneMsg":"🎉 Malpopi: today's 3-min course complete! See you tomorrow.","questStreak":"🔥 {n}-day streak","questStreakZero":"🔥 Start today","questFreezeTitle":"Weekly streak freeze — refills every Monday, used automatically if you miss a day","questWeekAria":"This week's flame calendar","questDays":"M,T,W,T,F,S,S","questSrsBtn":"🔁 Review","questSrsDue":"Today's review: {n}","questNoDue":"No reviews due","hfBtn":"Hands-Free","hfBtnSub":"Tap to listen · 3-line preview","hfBtnPro":"Endless listening","hfAria":"Hands-Free Radio — listen to this tab with your eyes closed","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 Freeze {n}","patSub":"Beginner {patB} · Travel/Daily {patT} · Polite/Natural {patD}. Swap the slots and speak — every pattern comes with a ready-to-use example.","vibeSegRizz":"💘 Love & Rizz · {rz}","rizzChip":"💘 Love & Rizz · {rz}"},"ko":{"questTitle":"🔥 오늘의 3분 코스","questAria":"오늘의 3분 코스","questProgress":"{n} / 3 완료","questListen":"3번 듣기","questSave":"북마크·복습 1회","questQuiz":"퀴즈 1개 완료","questDoneMsg":"🎉 오늘의 3분 코스 완료! 내일 또 만나요.","questStreak":"🔥 {n}일 연속","questStreakZero":"🔥 오늘 시작","questFreezeTitle":"주간 연속 냉동권 — 매주 월요일 충전, 하루 빠지면 자동으로 사용돼요","questWeekAria":"이번 주 불꽃 달력","questDays":"월,화,수,목,금,토,일","questSrsBtn":"🔁 복습","questSrsDue":"오늘 복습 {n}개","questNoDue":"오늘 복습 없음","hfBtn":"핸즈프리","hfBtnSub":"눌러서 듣기 · 3문장 미리듣기","hfBtnPro":"무한 연속 듣기","hfAria":"핸즈프리 라디오 — 눈 감고 이 탭을 이어서 들어보세요","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 냉동권 {n}","patSub":"초보자 {patB} · 여행/일상 {patT} · 공손함/자연스러움 {patD}. 슬롯을 교환하고 말해보세요. 모든 패턴에는 바로 사용할 수 있는 예시가 함께 제공됩니다.","vibeSegRizz":"💘 사랑과 리즈 · {rz}","rizzChip":"💘 사랑과 리즈 · {rz}"},"ja":{"questTitle":"🔥 今日の3分コース","questAria":"毎日3分コース","questProgress":"{n} / 3 完了","questListen":"3回聞く","questSave":"ブックマーク・復習 1回","questQuiz":"クイズ1回","questDoneMsg":"🎉 マルポピ：今日の3分コース完了！また明日。","questStreak":"🔥 {n}日連続","questStreakZero":"🔥 今日からスタート","questFreezeTitle":"週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます","questWeekAria":"今週のフレームカレンダー","questDays":"月,火,水,木,金,土,日","questSrsBtn":"🔁 復習","questSrsDue":"今日の復習：{n}枚","questNoDue":"今日の復習なし","hfBtn":"ハンズフリー","hfBtnSub":"タップで再生 · お試し3文","hfBtnPro":"エンドレス連続再生","hfAria":"ハンズフリー・ラジオ — 目を閉じてこのタブを連続再生","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 フリーズ {n}","patSub":"初心者 {patB} · 旅行/日常 {patT} · 丁寧/自然 {patD}。スロットを交換して話してください。すべてのパターンにすぐに使用できる例が付属しています。","vibeSegRizz":"💘 ラブ＆リズ · {rz}","rizzChip":"💘 ラブ＆リズ · {rz}"},"es":{"questTitle":"🔥 Curso de 3 minutos de hoy","questAria":"Curso diario de 3 minutos","questProgress":"{n} / 3 hechas","questListen":"Escuchar 3 veces","questSave":"Guardar o repasar 1","questQuiz":"Completar 1 quiz","questDoneMsg":"🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.","questStreak":"🔥 Racha de {n} días","questStreakZero":"🔥 Empieza hoy","questFreezeTitle":"Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día","questWeekAria":"Calendario de llamas de esta semana","questDays":"L,M,X,J,V,S,D","questSrsBtn":"🔁 Repaso","questSrsDue":"Repaso de hoy: {n}","questNoDue":"Sin repasos pendientes","hfBtn":"Manos libres","hfBtnSub":"Toca para escuchar · 3 frases de vista previa","hfBtnPro":"Escucha sin fin","hfAria":"Radio manos libres: escucha esta pestaña con los ojos cerrados","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 Congelación {n}","patSub":"Principiante {patB} · Viajes/Diario {patT} · Educado/Natural {patD}. Cambie las ranuras y hable: cada patrón viene con un ejemplo listo para usar.","vibeSegRizz":"💘 Amor y Rizz · {rz}","rizzChip":"💘 Amor y Rizz · {rz}"},"vi":{"questTitle":"🔥 Khóa 3 phút hôm nay","questAria":"Khóa học 3 phút hằng ngày","questProgress":"{n} / 3 xong","questListen":"Nghe 3 lần","questSave":"Lưu hoặc ôn 1 lần","questQuiz":"Xong 1 bài quiz","questDoneMsg":"🎉 Malpopi: khóa 3 phút hôm nay hoàn thành! Hẹn gặp lại ngày mai.","questStreak":"🔥 Chuỗi {n} ngày","questStreakZero":"🔥 Bắt đầu hôm nay","questFreezeTitle":"Đóng băng chuỗi hằng tuần — nạp lại mỗi thứ Hai, tự dùng khi bạn nghỉ một ngày","questWeekAria":"Lịch ngọn lửa tuần này","questDays":"T2,T3,T4,T5,T6,T7,CN","questSrsBtn":"🔁 Ôn tập","questSrsDue":"Ôn hôm nay: {n}","questNoDue":"Không có bài ôn","hfBtn":"Rảnh tay","hfBtnSub":"Chạm để nghe · xem trước 3 câu","hfBtnPro":"Nghe liên tục","hfAria":"Đài rảnh tay — nghe liên tục tab này mà không cần nhìn","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 Đóng băng {n}","patSub":"Người mới bắt đầu {patB} · Du lịch/Hàng ngày {patT} · Lịch sự/Tự nhiên {patD}. Hoán đổi các vị trí và nói - mọi mẫu đều có một ví dụ sẵn sàng để sử dụng.","vibeSegRizz":"💘 Love & Rizz · {rz}","rizzChip":"💘 Love & Rizz · {rz}"},"th":{"questTitle":"🔥 คอร์ส 3 นาทีวันนี้","questAria":"คอร์สวันละ 3 นาที","questProgress":"{n} / 3 เสร็จแล้ว","questListen":"ฟัง 3 ครั้ง","questSave":"บุ๊กมาร์กหรือทบทวน 1","questQuiz":"ทำควิซ 1 ชุด","questDoneMsg":"🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้","questStreak":"🔥 ต่อเนื่อง {n} วัน","questStreakZero":"🔥 เริ่มวันนี้","questFreezeTitle":"ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน","questWeekAria":"ปฏิทินเปลวไฟสัปดาห์นี้","questDays":"จ,อ,พ,พฤ,ศ,ส,อา","questSrsBtn":"🔁 ทบทวน","questSrsDue":"ทบทวนวันนี้: {n}","questNoDue":"ไม่มีทบทวนวันนี้","hfBtn":"มือว่าง","hfBtnSub":"แตะเพื่อฟัง · ตัวอย่าง 3 ประโยค","hfBtnPro":"ฟังต่อเนื่องไม่จบ","hfAria":"วิทยุมือว่าง — ฟังแท็บนี้ต่อเนื่องโดยไม่ต้องมองจอ","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 ตั๋วแช่แข็ง {n}","patSub":"ระดับเริ่มต้น {patB} · การเดินทาง/รายวัน {patT} · สุภาพ/เป็นธรรมชาติ {patD} สลับช่องและพูด — ทุกรูปแบบมาพร้อมกับตัวอย่างที่พร้อมใช้งาน","vibeSegRizz":"💘 Love & Rizz · {rz}","rizzChip":"💘 Love & Rizz · {rz}"},"fr":{"questTitle":"🔥 Cours de 3 minutes du jour","questAria":"Cours quotidien de 3 minutes","questProgress":"{n} / 3 terminés","questListen":"Écouter 3×","questSave":"Favori ou révision 1","questQuiz":"Terminer 1 quiz","questDoneMsg":"🎉 Malpopi : cours de 3 minutes terminé ! À demain.","questStreak":"🔥 Série de {n} jours","questStreakZero":"🔥 Commence aujourd'hui","questFreezeTitle":"Gel hebdomadaire de série — rechargé chaque lundi, utilisé automatiquement si tu manques un jour","questWeekAria":"Calendrier des flammes de la semaine","questDays":"L,M,M,J,V,S,D","questSrsBtn":"🔁 Révision","questSrsDue":"Révision du jour : {n}","questNoDue":"Rien à réviser","hfBtn":"Mains libres","hfBtnSub":"Appuie pour écouter · aperçu de 3 phrases","hfBtnPro":"Écoute sans fin","hfAria":"Radio mains libres — écoute cet onglet les yeux fermés","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 Gel {n}","patSub":"Débutant {patB} · Voyage/Quotidien {patT} · Poli/Naturel {patD}. Échangez les emplacements et parlez : chaque modèle est accompagné d'un exemple prêt à l'emploi.","vibeSegRizz":"💘 Amour & Rizz · {rz}","rizzChip":"💘 Amour & Rizz · {rz}"},"de":{"questTitle":"🔥 Heutiger 3-Minuten-Kurs","questAria":"Täglicher 3-Minuten-Kurs","questProgress":"{n} / 3 erledigt","questListen":"3× hören","questSave":"Lesezeichen oder Wiederholung 1","questQuiz":"1 Quiz abschließen","questDoneMsg":"🎉 Malpopi: Heutiger 3-Minuten-Kurs geschafft! Bis morgen.","questStreak":"🔥 {n} Tage in Folge","questStreakZero":"🔥 Heute starten","questFreezeTitle":"Wöchentlicher Serien-Frost — wird jeden Montag aufgefüllt und greift automatisch, wenn du einen Tag auslässt","questWeekAria":"Flammenkalender dieser Woche","questDays":"M,D,M,D,F,S,S","questSrsBtn":"🔁 Wiederholung","questSrsDue":"Heute zu wiederholen: {n}","questNoDue":"Nichts zu wiederholen","hfBtn":"Freisprechen","hfBtnSub":"Tippen zum Hören · 3 Sätze Vorschau","hfBtnPro":"Endlos zuhören","hfAria":"Freisprech-Radio — hör dir diesen Tab mit geschlossenen Augen an","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 Frost {n}","patSub":"Anfänger {patB} · Reisen/Alltag {patT} · Höflich/natürlich {patD}. Tauschen Sie die Slots und sprechen Sie – zu jedem Muster gibt es ein gebrauchsfertiges Beispiel.","vibeSegRizz":"💘 Love & Rizz · {rz}","rizzChip":"💘 Love & Rizz · {rz}"},"id":{"questTitle":"🔥 Kursus 3 Menit Hari Ini","questAria":"Kursus Harian 3 Menit","questProgress":"{n} / 3 selesai","questListen":"Dengar 3×","questSave":"Simpan atau ulas 1","questQuiz":"Selesaikan 1 kuis","questDoneMsg":"🎉 Malpopi: kursus 3 menit hari ini selesai! Sampai jumpa besok.","questStreak":"🔥 Runtun {n} hari","questStreakZero":"🔥 Mulai hari ini","questFreezeTitle":"Pembekuan runtun mingguan — diisi ulang tiap Senin, dipakai otomatis kalau kamu absen sehari","questWeekAria":"Kalender api minggu ini","questDays":"S,S,R,K,J,S,M","questSrsBtn":"🔁 Ulasan","questSrsDue":"Ulasan hari ini: {n}","questNoDue":"Tidak ada ulasan","hfBtn":"Bebas tangan","hfBtnSub":"Ketuk untuk dengar · pratinjau 3 kalimat","hfBtnPro":"Dengar tanpa henti","hfAria":"Radio bebas tangan — dengarkan tab ini dengan mata terpejam","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 Beku {n}","patSub":"Pemula {patB} · Perjalanan/Harian {patT} · Sopan/Alami {patD}. Tukar slot dan bicaralah — setiap pola dilengkapi dengan contoh yang siap digunakan.","vibeSegRizz":"💘 Cinta & Rizz · {rz}","rizzChip":"💘 Cinta & Rizz · {rz}"},"pt":{"questTitle":"🔥 Curso de 3 minutos de hoje","questAria":"Curso diário de 3 minutos","questProgress":"{n} / 3 feitos","questListen":"Ouvir 3×","questSave":"Salvar ou revisar 1","questQuiz":"Completar 1 quiz","questDoneMsg":"🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.","questStreak":"🔥 Sequência de {n} dias","questStreakZero":"🔥 Comece hoje","questFreezeTitle":"Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia","questWeekAria":"Calendário de chamas desta semana","questDays":"S,T,Q,Q,S,S,D","questSrsBtn":"🔁 Revisão","questSrsDue":"Revisão de hoje: {n}","questNoDue":"Nada para revisar","hfBtn":"Mãos livres","hfBtnSub":"Toque para ouvir · prévia de 3 frases","hfBtnPro":"Escuta sem fim","hfAria":"Rádio mãos livres — ouça esta aba com os olhos fechados","questToneBtn":"🌡️ Vibe Lab","questFreezeShort":"🧊 Congelamento {n}","patSub":"Iniciante {patB} · Viagem/Diário {patT} · Educado/Natural {patD}. Troque os slots e fale – cada padrão vem com um exemplo pronto para usar.","vibeSegRizz":"💘 Amor e Rizz · {rz}","rizzChip":"💘 Amor e Rizz · {rz}"}};
  Object.keys(I18N_V3).forEach(function (code) {
    if (!I18N[code]) I18N[code] = {};
    extend(I18N[code], I18N_V3[code]);
  });

  /* ═══════════════ i18n · v2.1 — 🔗 Glue Words 100 (connectors · adverbs · particles · fillers · casual↔polite pairs · 10 UI languages) + search-badge labels (gsVocab · gsVibe · gsRizz · gsPatterns · gsSurvival · gsDialects · gsTextbook · gsConnectors) ═══════════════ */
  var I18N_V21 = {"en":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 Glue Words (100)","gsConnectors":"🔗 Glue Words","gsVocab":"📚 Vocab","gsVibe":"🌡️ Vibe","gsRizz":"💘 Love & Rizz","gsPatterns":"🧩 Patterns","gsSurvival":"🧳 Survival","gsDialects":"🌏 Regional","gsTextbook":"📚 Textbook vs Real","glueHeroKicker":"🔗 GLUE WORDS · 100 CONNECTORS, ADVERBS & PARTICLES","glueHeroTitle":"The little words that glue a sentence together","glueHeroSub":"100 glue words — connectors, adverbs, particles, fillers and casual ↔ polite pairs. Each card gives a one-line plain meaning and a real example.","glueHeroStats":"100 glue words · 5 categories · 15 sample words","glueCountTpl":"{n} words","glueMetaHint":"15 sample words open to try · 85 more with Pro","glueMetaPro":"All 100 glue words unlocked with Pro","glueDataNote":"One-line meanings and examples are shown in English.","glueProNoteT":"Unlock the other 85 glue words with Pro","glueProNoteS":"15 sample words are open to try — 85 more across 5 categories.","glueLockAria":"Unlock this word and 84 more with MalPop Pro","glueGuideTitle":"What is it? — plain and simple","glueCat_connector":"Connectors","glueCat_adverb":"Adverbs","glueCat_particle":"Particles","glueCat_filler":"Fillers","glueCat_pair":"Casual ↔ Polite","glueGuide_connector":"Sentence glue — words like 但是 and 所以 that stick two sentences together, like glue.","glueGuide_adverb":"A light touch that lightly decorates an action or feeling — like 有点 or 特别.","glueGuide_particle":"A role tag stuck after a word — like 的 (of) or 吗 (question).","glueGuide_filler":"A natural cushion word while you get your words out — like 那个 or 怎么说呢.","glueGuide_pair":"The same word as casual and polite side by side — 啥 ↔ 什么.","glueEasyTag":"💡 In plain words","glueExTag":"🗣️ Example","glueCasualTag":"😎 Casual","gluePoliteTag":"🙇 Polite","glueEmpty":"No glue words match that filter."},"ko":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 연결어 (100)","gsConnectors":"🔗 연결어","gsVocab":"📚 단어","gsVibe":"🌡️ 말투","gsRizz":"💘 러브 & 리즈","gsPatterns":"🧩 패턴","gsSurvival":"🧳 생존 회화","gsDialects":"🌏 지역 비교","gsTextbook":"📚 교과서 vs 현실","glueHeroKicker":"🔗 연결어 100 · 접속사·부사·조사·추임새·편한 말↔정중한 말","glueHeroTitle":"문장을 이어 주는 작은 말들","glueHeroSub":"연결어 100개 — 접속사·부사·조사·추임새, 편한 말 ↔ 정중한 말 짝까지. 카드마다 한 줄 쉬운 뜻풀이와 실전 예문이 있어요.","glueHeroStats":"연결어 100개 · 5개 분류 · 샘플 15개","glueCountTpl":"{n}개","glueMetaHint":"샘플 15개는 지금 열려 있어요 · 85개는 Pro로","glueMetaPro":"Pro로 100개 연결어 모두 열림","glueDataNote":"한 줄 뜻풀이와 예문은 영어로 표시됩니다.","glueProNoteT":"Pro로 나머지 85개 연결어 잠금 해제","glueProNoteS":"샘플 15개가 열려 있어요 — 5개 분류에 85개가 더 있어요.","glueLockAria":"MalPop Pro로 이 단어와 나머지 84개를 잠금 해제하세요","glueGuideTitle":"이게 뭐예요? — 딱딱한 용어 없이 쉽게","glueCat_connector":"접속사","glueCat_adverb":"부사","glueCat_particle":"조사·어기조사","glueCat_filler":"추임새","glueCat_pair":"편한 말 ↔ 정중한 말","glueGuide_connector":"문장 사이를 이어 주는 '풀(접착제) 같은 말' — 但是·所以","glueGuide_adverb":"동작·느낌을 '살짝 꾸며 주는 말' — 有点·特别","glueGuide_particle":"단어 뒤에 붙는 '역할·느낌 꼬리표' — 的·吗","glueGuide_filler":"말 꺼낼 때 숨 돌리는 '자연스러운 쿠션 말' — 那个·怎么说呢","glueGuide_pair":"같은 말을 편한 말과 정중한 말로 나란히 — 啥 ↔ 什么","glueEasyTag":"💡 쉬운 뜻풀이","glueExTag":"🗣️ 실전 예문","glueCasualTag":"😎 편한 말","gluePoliteTag":"🙇 정중한 말","glueEmpty":"이 분류에는 연결어가 없어요."},"ja":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 つなぎ言葉 (100)","gsConnectors":"🔗 つなぎ言葉","gsVocab":"📚 単語","gsVibe":"🌡️ ニュアンス","gsRizz":"💘 ラブ＆リズ","gsPatterns":"🧩 パターン","gsSurvival":"🧳 サバイバル","gsDialects":"🌏 地域比較","gsTextbook":"📚 教科書 vs 現実","glueHeroKicker":"🔗 つなぎ言葉 100 · 接続詞・副詞・助詞・つなぎ表現・くだけた↔丁寧","glueHeroTitle":"文と文をつなぐ小さな言葉","glueHeroSub":"つなぎ言葉 100 個 — 接続詞・副詞・助詞・つなぎ表現、くだけた言い方 ↔ 丁寧な言い方のペアまで。各カードに一行のやさしい意味と実例つき。","glueHeroStats":"つなぎ言葉 100 個 · 5 カテゴリ · サンプル 15 個","glueCountTpl":"{n} 個","glueMetaHint":"サンプル 15 個は試せます · 残り 85 個は Pro で","glueMetaPro":"Pro で 100 個すべてのつなぎ言葉が解放","glueDataNote":"一行の意味と例文は英語で表示されます。","glueProNoteT":"Pro で残り 85 個のつなぎ言葉を解放","glueProNoteS":"サンプル 15 個が試せます — 5 カテゴリにもう 85 個あります。","glueLockAria":"MalPop Pro でこの言葉と残り 84 個を解放","glueGuideTitle":"これは何？——かんたんに説明","glueCat_connector":"接続詞","glueCat_adverb":"副詞","glueCat_particle":"助詞・語気助詞","glueCat_filler":"つなぎ表現","glueCat_pair":"くだけた言い方 ↔ 丁寧な言い方","glueGuide_connector":"文と文をつなぐ「のり」のような言葉——但是・所以 など。","glueGuide_adverb":"動きや気持ちをそっと飾る「ちょっとした修飾語」——有点・特别 など。","glueGuide_particle":"言葉の後ろに貼る「役割・気持ちのラベル」——的・吗 など。","glueGuide_filler":"話し始めるときのクッションになる「自然なつなぎ言葉」——那个・怎么说呢 など。","glueGuide_pair":"同じ言葉のくだけた言い方と丁寧な言い方を並べて——啥 ↔ 什么。","glueEasyTag":"💡 やさしい意味","glueExTag":"🗣️ 実例","glueCasualTag":"😎 くだけた","gluePoliteTag":"🙇 丁寧","glueEmpty":"この分類にはつなぎ言葉がありません。"},"es":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 Conectores (100)","gsConnectors":"🔗 Conectores","gsVocab":"📚 Vocabulario","gsVibe":"🌡️ Tono","gsRizz":"💘 Amor & Rizz","gsPatterns":"🧩 Patrones","gsSurvival":"🧳 Supervivencia","gsDialects":"🌏 Regional","gsTextbook":"📚 Libro vs Real","glueHeroKicker":"🔗 CONECTORES · 100 CONECTORES, ADVERBIOS Y PARTÍCULAS","glueHeroTitle":"Las palabritas que unen la frase","glueHeroSub":"100 palabras de enlace: conectores, adverbios, partículas, muletillas y pares informal ↔ formal. Cada tarjeta trae una explicación sencilla en una línea y un ejemplo real.","glueHeroStats":"100 palabras de enlace · 5 categorías · 15 de muestra","glueCountTpl":"{n} palabras","glueMetaHint":"15 palabras de muestra abiertas para probar · 85 más con Pro","glueMetaPro":"Las 100 palabras de enlace desbloqueadas con Pro","glueDataNote":"Las explicaciones y los ejemplos se muestran en inglés.","glueProNoteT":"Desbloquea las otras 85 palabras de enlace con Pro","glueProNoteS":"15 palabras de muestra abiertas para probar — 85 más en 5 categorías.","glueLockAria":"Desbloquea esta palabra y 84 más con MalPop Pro","glueGuideTitle":"¿Qué es? — en palabras sencillas","glueCat_connector":"Conectores","glueCat_adverb":"Adverbios","glueCat_particle":"Partículas","glueCat_filler":"Muletillas","glueCat_pair":"Informal ↔ Formal","glueGuide_connector":"El pegamento de la frase: palabras como 但是 y 所以 que unen dos frases, como cola.","glueGuide_adverb":"Un toque ligero que decora una acción o un sentimiento: como 有点 o 特别.","glueGuide_particle":"Una etiqueta de papel pegada tras una palabra: como 的 (de) o 吗 (pregunta).","glueGuide_filler":"Una palabra cojín natural mientras empiezas a hablar: como 那个 o 怎么说呢.","glueGuide_pair":"La misma palabra en informal y formal, lado a lado: 啥 ↔ 什么.","glueEasyTag":"💡 En palabras sencillas","glueExTag":"🗣️ Ejemplo","glueCasualTag":"😎 Informal","gluePoliteTag":"🙇 Formal","glueEmpty":"Ninguna palabra coincide con ese filtro."},"vi":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 Từ nối (100)","gsConnectors":"🔗 Từ nối","gsVocab":"📚 Từ vựng","gsVibe":"🌡️ Sắc thái","gsRizz":"💘 Tình yêu & Rizz","gsPatterns":"🧩 Mẫu câu","gsSurvival":"🧳 Sinh tồn","gsDialects":"🌏 Vùng miền","gsTextbook":"📚 Sách vs Thực tế","glueHeroKicker":"🔗 TỪ NỐI · 100 TỪ NỐI, TRẠNG TỪ & TRỢ TỪ","glueHeroTitle":"Những từ nhỏ nối câu lại với nhau","glueHeroSub":"100 từ nối — từ nối, trạng từ, trợ từ, từ đệm và các cặp thân mật ↔ lịch sự. Mỗi thẻ có một dòng nghĩa bình thường và một ví dụ thực tế.","glueHeroStats":"100 từ nối · 5 nhóm · 15 từ xem thử","glueCountTpl":"{n} từ","glueMetaHint":"15 từ xem thử · 85 từ nữa với Pro","glueMetaPro":"Đã mở khóa cả 100 từ nối với Pro","glueDataNote":"Nghĩa một dòng và ví dụ được hiển thị bằng tiếng Anh.","glueProNoteT":"Mở khóa 85 từ nối còn lại với Pro","glueProNoteS":"15 từ xem thử đang mở — 85 từ nữa thuộc 5 nhóm.","glueLockAria":"Mở khóa từ này và 84 từ nữa với MalPop Pro","glueGuideTitle":"Đây là gì? — nói thật đơn giản","glueCat_connector":"Từ nối","glueCat_adverb":"Trạng từ","glueCat_particle":"Trợ từ","glueCat_filler":"Từ đệm","glueCat_pair":"Thân mật ↔ Lịch sự","glueGuide_connector":"Keo dính của câu — những từ như 但是, 所以 nối hai câu lại với nhau.","glueGuide_adverb":"Một nét nhẹ tô điểm cho hành động hay cảm xúc — như 有点, 特别.","glueGuide_particle":"Nhãn vai trò dán sau một từ — như 的 (của) hay 吗 (câu hỏi).","glueGuide_filler":"Từ đệm tự nhiên khi bạn bắt đầu nói — như 那个, 怎么说呢.","glueGuide_pair":"Cùng một từ ở dạng thân mật và lịch sự đặt cạnh nhau — 啥 ↔ 什么.","glueEasyTag":"💡 Nghĩa đơn giản","glueExTag":"🗣️ Ví dụ","glueCasualTag":"😎 Thân mật","gluePoliteTag":"🙇 Lịch sự","glueEmpty":"Không có từ nối nào khớp bộ lọc đó."},"th":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 คำเชื่อม (100)","gsConnectors":"🔗 คำเชื่อม","gsVocab":"📚 คำศัพท์","gsVibe":"🌡️ โทน","gsRizz":"💘 ความรัก & Rizz","gsPatterns":"🧩 แพตเทิร์น","gsSurvival":"🧳 เอาชีวิตรอด","gsDialects":"🌏 ภูมิภาค","gsTextbook":"📚 ตำรา vs จริง","glueHeroKicker":"🔗 คำเชื่อม · 100 คำเชื่อม คำวิเศษณ์ และคำช่วย","glueHeroTitle":"คำเล็ก ๆ ที่คอยเชื่อมประโยคเข้าด้วยกัน","glueHeroSub":"100 คำเชื่อม — คำเชื่อม คำวิเศษณ์ คำช่วย คำเติม และคู่กันเอง ↔ สุภาพ แต่ละการ์ดมีคำอธิบายสั้น ๆ หนึ่งบรรทัดและตัวอย่างจริง","glueHeroStats":"100 คำเชื่อม · 5 หมวด · 15 ตัวอย่าง","glueCountTpl":"{n} คำ","glueMetaHint":"15 คำตัวอย่างเปิดให้ลอง · อีก 85 ด้วย Pro","glueMetaPro":"ปลดล็อกครบทั้ง 100 คำเชื่อมด้วย Pro","glueDataNote":"คำอธิบายและตัวอย่างแสดงเป็นภาษาอังกฤษ","glueProNoteT":"ปลดล็อกอีก 85 คำเชื่อมด้วย Pro","glueProNoteS":"15 คำตัวอย่างเปิดให้ลอง — อีก 85 อยู่ใน 5 หมวด","glueLockAria":"ปลดล็อกคำนี้และอีก 84 ด้วย MalPop Pro","glueGuideTitle":"นี่คืออะไร? — อธิบายแบบง่าย ๆ","glueCat_connector":"คำเชื่อม","glueCat_adverb":"คำวิเศษณ์","glueCat_particle":"คำช่วย","glueCat_filler":"คำเติม","glueCat_pair":"กันเอง ↔ สุภาพ","glueGuide_connector":"กาวเชื่อมประโยค — คำอย่าง 但是 หรือ 所以 ที่เชื่อมสองประโยคเข้าด้วยกัน","glueGuide_adverb":"คำที่คอยแต่งการกระทำหรือความรู้สึกเบา ๆ — อย่าง 有点 หรือ 特别","glueGuide_particle":"ป้ายบอกบทบาทที่ต่อท้ายคำ — อย่าง 的 (ของ) หรือ 吗 (คำถาม)","glueGuide_filler":"คำถ่วงเวลาธรรมชาติตอนเริ่มพูด — อย่าง 那个 หรือ 怎么说呢","glueGuide_pair":"คำเดียวกันในแบบกันเองและสุภาพวางเคียงกัน — 啥 ↔ 什么","glueEasyTag":"💡 ความหมายแบบง่าย","glueExTag":"🗣️ ตัวอย่าง","glueCasualTag":"😎 กันเอง","gluePoliteTag":"🙇 สุภาพ","glueEmpty":"ไม่มีคำเชื่อมที่ตรงกับตัวกรองนี้"},"fr":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 Mots-liens (100)","gsConnectors":"🔗 Mots-liens","gsVocab":"📚 Vocabulaire","gsVibe":"🌡️ Tonalité","gsRizz":"💘 Amour & Rizz","gsPatterns":"🧩 Modèles","gsSurvival":"🧳 Survie","gsDialects":"🌏 Régional","gsTextbook":"📚 Manuel vs Réel","glueHeroKicker":"🔗 MOTS-LIENS · 100 CONNECTEURS, ADVERBES ET PARTICULES","glueHeroTitle":"Les petits mots qui collent la phrase","glueHeroSub":"100 mots-liens — connecteurs, adverbes, particules, tics de langage et paires familier ↔ poli. Chaque carte donne une explication simple en une ligne et un exemple réel.","glueHeroStats":"100 mots-liens · 5 catégories · 15 aperçus","glueCountTpl":"{n} mots","glueMetaHint":"15 mots d'aperçu à essayer · 85 de plus avec Pro","glueMetaPro":"Les 100 mots-liens débloqués avec Pro","glueDataNote":"Les explications et les exemples sont affichés en anglais.","glueProNoteT":"Débloquez les 85 autres mots-liens avec Pro","glueProNoteS":"15 mots d'aperçu ouverts à l'essai — 85 de plus dans 5 catégories.","glueLockAria":"Débloquez ce mot et 84 autres avec MalPop Pro","glueGuideTitle":"C'est quoi ? — en mots simples","glueCat_connector":"Connecteurs","glueCat_adverb":"Adverbes","glueCat_particle":"Particules","glueCat_filler":"Tics de langage","glueCat_pair":"Familier ↔ Poli","glueGuide_connector":"La colle de la phrase — des mots comme 但是 ou 所以 qui relient deux phrases, comme de la colle.","glueGuide_adverb":"Une touche légère qui décore une action ou un sentiment — comme 有点 ou 特别.","glueGuide_particle":"Une étiquette de rôle collée après un mot — comme 的 (de) ou 吗 (question).","glueGuide_filler":"Un mot coussin naturel quand on commence à parler — comme 那个 ou 怎么说呢.","glueGuide_pair":"Le même mot en familier et en poli côte à côte — 啥 ↔ 什么.","glueEasyTag":"💡 En mots simples","glueExTag":"🗣️ Exemple","glueCasualTag":"😎 Familier","gluePoliteTag":"🙇 Poli","glueEmpty":"Aucun mot ne correspond à ce filtre."},"de":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 Bindewörter (100)","gsConnectors":"🔗 Bindewörter","gsVocab":"📚 Vokabeln","gsVibe":"🌡️ Ton","gsRizz":"💘 Liebe & Rizz","gsPatterns":"🧩 Muster","gsSurvival":"🧳 Überleben","gsDialects":"🌏 Regional","gsTextbook":"📚 Lehrbuch vs Real","glueHeroKicker":"🔗 BINDEWÖRTER · 100 KONNEKTOREN, ADVERBIEN & PARTIKELN","glueHeroTitle":"Die kleinen Wörter, die einen Satz zusammenkleben","glueHeroSub":"100 Bindewörter — Konnektoren, Adverbien, Partikeln, Füllwörter und Paare lässig ↔ höflich. Jede Karte gibt eine einfache Erklärung in einer Zeile und ein echtes Beispiel.","glueHeroStats":"100 Bindewörter · 5 Kategorien · 15 Proben","glueCountTpl":"{n} Wörter","glueMetaHint":"15 Probenwörter zum Ausprobieren · 85 weitere mit Pro","glueMetaPro":"Alle 100 Bindewörter mit Pro freigeschaltet","glueDataNote":"Erklärungen und Beispiele werden auf Englisch angezeigt.","glueProNoteT":"Die anderen 85 Bindewörter mit Pro freischalten","glueProNoteS":"15 Probenwörter sind offen zum Ausprobieren — 85 weitere in 5 Kategorien.","glueLockAria":"Dieses Wort und 84 weitere mit MalPop Pro freischalten","glueGuideTitle":"Was ist das? — ganz einfach erklärt","glueCat_connector":"Konnektoren","glueCat_adverb":"Adverbien","glueCat_particle":"Partikeln","glueCat_filler":"Füllwörter","glueCat_pair":"Lässig ↔ Höflich","glueGuide_connector":"Der Satz-Kleber — Wörter wie 但是 und 所以, die zwei Sätze wie Kleber verbinden.","glueGuide_adverb":"Ein leichter Pinselstrich, der eine Handlung oder ein Gefühl schmückt — wie 有点 oder 特别.","glueGuide_particle":"Ein Rollen-Etikett hinter einem Wort — wie 的 (von) oder 吗 (Frage).","glueGuide_filler":"Ein natürliches Polsterwort, wenn du anfängst zu sprechen — wie 那个 oder 怎么说呢.","glueGuide_pair":"Dasselbe Wort lässig und höflich nebeneinander — 啥 ↔ 什么.","glueEasyTag":"💡 Einfach erklärt","glueExTag":"🗣️ Beispiel","glueCasualTag":"😎 Lässig","gluePoliteTag":"🙇 Höflich","glueEmpty":"Keine Wörter passen zu diesem Filter."},"id":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 Kata Sambung (100)","gsConnectors":"🔗 Kata Sambung","gsVocab":"📚 Kosakata","gsVibe":"🌡️ Nada","gsRizz":"💘 Cinta & Rizz","gsPatterns":"🧩 Pola","gsSurvival":"🧳 Bertahan","gsDialects":"🌏 Daerah","gsTextbook":"📚 Buku vs Nyata","glueHeroKicker":"🔗 KATA SAMBUNG · 100 KATA SAMBUNG, KATA KETERANGAN & PARTIKEL","glueHeroTitle":"Kata-kata kecil yang menyambung kalimat","glueHeroSub":"100 kata sambung — kata sambung, kata keterangan, partikel, kata pengisi, dan pasangan santai ↔ sopan. Tiap kartu memberi penjelasan singkat satu baris dan contoh nyata.","glueHeroStats":"100 kata sambung · 5 kategori · 15 contoh","glueCountTpl":"{n} kata","glueMetaHint":"15 kata contoh bisa dicoba · 85 lagi dengan Pro","glueMetaPro":"Semua 100 kata sambung terbuka dengan Pro","glueDataNote":"Penjelasan dan contoh ditampilkan dalam bahasa Inggris.","glueProNoteT":"Buka 85 kata sambung lainnya dengan Pro","glueProNoteS":"15 kata contoh terbuka untuk dicoba — 85 lagi di 5 kategori.","glueLockAria":"Buka kata ini dan 84 lainnya dengan MalPop Pro","glueGuideTitle":"Apa ini? — dijelaskan dengan sederhana","glueCat_connector":"Kata Sambung","glueCat_adverb":"Kata Keterangan","glueCat_particle":"Partikel","glueCat_filler":"Kata Pengisi","glueCat_pair":"Santai ↔ Sopan","glueGuide_connector":"Perekat kalimat — kata seperti 但是 dan 所以 yang menyambung dua kalimat, seperti lem.","glueGuide_adverb":"Sentuhan ringan yang menghiasi tindakan atau perasaan — seperti 有点 atau 特别.","glueGuide_particle":"Label peran yang menempel setelah kata — seperti 的 (milik) atau 吗 (pertanyaan).","glueGuide_filler":"Kata bantalan alami saat mulai berbicara — seperti 那个 atau 怎么说呢.","glueGuide_pair":"Kata yang sama dalam bentuk santai dan sopan berdampingan — 啥 ↔ 什么.","glueEasyTag":"💡 Arti sederhana","glueExTag":"🗣️ Contoh","glueCasualTag":"😎 Santai","gluePoliteTag":"🙇 Sopan","glueEmpty":"Tidak ada kata sambung yang cocok dengan filter itu."},"pt":{"wpText":"cn.malpop.com · v2.1","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.1","tabConnectors":"🔗 Conectivos (100)","gsConnectors":"🔗 Conectivos","gsVocab":"📚 Vocabulário","gsVibe":"🌡️ Tom","gsRizz":"💘 Amor & Rizz","gsPatterns":"🧩 Padrões","gsSurvival":"🧳 Sobrevivência","gsDialects":"🌏 Regional","gsTextbook":"📚 Livro vs Real","glueHeroKicker":"🔗 CONECTIVOS · 100 CONECTIVOS, ADVÉRBIOS E PARTÍCULAS","glueHeroTitle":"As palavrinhas que colam a frase","glueHeroSub":"100 conectivos — conectivos, advérbios, partículas, muletas e pares informal ↔ formal. Cada carta traz uma explicação simples em uma linha e um exemplo real.","glueHeroStats":"100 conectivos · 5 categorias · 15 amostras","glueCountTpl":"{n} palavras","glueMetaHint":"15 palavras de amostra abertas para testar · 85 mais com Pro","glueMetaPro":"As 100 palavras liberadas com Pro","glueDataNote":"As explicações e os exemplos são exibidos em inglês.","glueProNoteT":"Libere os outros 85 conectivos com Pro","glueProNoteS":"15 palavras de amostra abertas para testar — 85 mais em 5 categorias.","glueLockAria":"Libere esta palavra e mais 84 com MalPop Pro","glueGuideTitle":"O que é? — em palavras simples","glueCat_connector":"Conectivos","glueCat_adverb":"Advérbios","glueCat_particle":"Partículas","glueCat_filler":"Muletas","glueCat_pair":"Informal ↔ Formal","glueGuide_connector":"A cola da frase — palavras como 但是 e 所以 que ligam duas frases, como cola.","glueGuide_adverb":"Um toque leve que enfeita uma ação ou um sentimento — como 有点 ou 特别.","glueGuide_particle":"Uma etiqueta de papel colada depois de uma palavra — como 的 (de) ou 吗 (pergunta).","glueGuide_filler":"Uma palavra-coxim natural quando você começa a falar — como 那个 ou 怎么说呢.","glueGuide_pair":"A mesma palavra no informal e no formal lado a lado — 啥 ↔ 什么.","glueEasyTag":"💡 Em palavras simples","glueExTag":"🗣️ Exemplo","glueCasualTag":"😎 Informal","gluePoliteTag":"🙇 Formal","glueEmpty":"Nenhuma palavra corresponde a esse filtro."}};
  LANGS.forEach(function (l) {
    if (!I18N_V21[l]) return;
    extend(I18N[l], I18N_V21[l]);
    I18N[l].proNoteConnectors = (I18N[l].glueProNoteT || '') + ' ' + (I18N[l].glueProNoteS || '');
  });
  /* ═══════════════ i18n · v2.2 — 10,000-item club numbers (Glue Words 100 → 300 · Vocab × 400 · Survival × 125 · v2.2 live bar) ═══════════════ */
  var I18N_V22 = {"en": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 Glue Words (300)", "glueHeroKicker": "🔗 GLUE WORDS · 300 CONNECTORS, ADVERBS & PARTICLES", "glueHeroSub": "300 glue words — connectors, adverbs, particles, fillers and casual ↔ polite pairs. Each card gives a one-line plain meaning and a real example.", "glueHeroStats": "300 glue words · 5 categories · 15 sample words", "glueMetaHint": "15 sample words open to try · 285 more with Pro", "glueMetaPro": "All 300 glue words unlocked with Pro", "glueProNoteT": "Unlock the other 285 glue words with Pro", "glueProNoteS": "15 sample words are open to try — 285 more across 5 categories.", "glueLockAria": "Unlock this word and 284 more with MalPop Pro"}, "ko": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 연결어 (300)", "glueHeroKicker": "🔗 연결어 300 · 접속사·부사·조사·추임새·편한 말↔정중한 말", "glueHeroSub": "연결어 300개 — 접속사·부사·조사·추임새, 편한 말 ↔ 정중한 말 짝까지. 카드마다 한 줄 쉬운 뜻풀이와 실전 예문이 있어요.", "glueHeroStats": "연결어 300개 · 5개 분류 · 샘플 15개", "glueMetaHint": "샘플 15개는 지금 열려 있어요 · 285개는 Pro로", "glueMetaPro": "Pro로 300개 연결어 모두 열림", "glueProNoteT": "Pro로 나머지 285개 연결어 잠금 해제", "glueProNoteS": "샘플 15개가 열려 있어요 — 5개 분류에 285개가 더 있어요.", "glueLockAria": "MalPop Pro로 이 단어와 나머지 284개를 잠금 해제하세요"}, "ja": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 つなぎ言葉 (300)", "glueHeroKicker": "🔗 つなぎ言葉 300 · 接続詞・副詞・助詞・つなぎ表現・くだけた↔丁寧", "glueHeroSub": "つなぎ言葉 300 個 — 接続詞・副詞・助詞・つなぎ表現、くだけた言い方 ↔ 丁寧な言い方のペアまで。各カードに一行のやさしい意味と実例つき。", "glueHeroStats": "つなぎ言葉 300 個 · 5 カテゴリ · サンプル 15 個", "glueMetaHint": "サンプル 15 個は試せます · 残り 285 個は Pro で", "glueMetaPro": "Pro で 300 個すべてのつなぎ言葉が解放", "glueProNoteT": "Pro で残り 285 個のつなぎ言葉を解放", "glueProNoteS": "サンプル 15 個が試せます — 5 カテゴリにもう 285 個あります。", "glueLockAria": "MalPop Pro でこの言葉と残り 284 個を解放"}, "es": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 Conectores (300)", "glueHeroKicker": "🔗 CONECTORES · 300 CONECTORES, ADVERBIOS Y PARTÍCULAS", "glueHeroSub": "300 palabras de enlace: conectores, adverbios, partículas, muletillas y pares informal ↔ formal. Cada tarjeta trae una explicación sencilla en una línea y un ejemplo real.", "glueHeroStats": "300 palabras de enlace · 5 categorías · 15 de muestra", "glueMetaHint": "15 palabras de muestra abiertas para probar · 285 más con Pro", "glueMetaPro": "Las 300 palabras de enlace desbloqueadas con Pro", "glueProNoteT": "Desbloquea las otras 285 palabras de enlace con Pro", "glueProNoteS": "15 palabras de muestra abiertas para probar — 285 más en 5 categorías.", "glueLockAria": "Desbloquea esta palabra y 284 más con MalPop Pro"}, "vi": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 Từ nối (300)", "glueHeroKicker": "🔗 TỪ NỐI · 300 TỪ NỐI, TRẠNG TỪ & TRỢ TỪ", "glueHeroSub": "300 từ nối — từ nối, trạng từ, trợ từ, từ đệm và các cặp thân mật ↔ lịch sự. Mỗi thẻ có một dòng nghĩa bình thường và một ví dụ thực tế.", "glueHeroStats": "300 từ nối · 5 nhóm · 15 từ xem thử", "glueMetaHint": "15 từ xem thử · 285 từ nữa với Pro", "glueMetaPro": "Đã mở khóa cả 300 từ nối với Pro", "glueProNoteT": "Mở khóa 285 từ nối còn lại với Pro", "glueProNoteS": "15 từ xem thử đang mở — 285 từ nữa thuộc 5 nhóm.", "glueLockAria": "Mở khóa từ này và 284 từ nữa với MalPop Pro"}, "th": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 คำเชื่อม (300)", "glueHeroKicker": "🔗 คำเชื่อม · 300 คำเชื่อม คำวิเศษณ์ และคำช่วย", "glueHeroSub": "300 คำเชื่อม — คำเชื่อม คำวิเศษณ์ คำช่วย คำเติม และคู่กันเอง ↔ สุภาพ แต่ละการ์ดมีคำอธิบายสั้น ๆ หนึ่งบรรทัดและตัวอย่างจริง", "glueHeroStats": "300 คำเชื่อม · 5 หมวด · 15 ตัวอย่าง", "glueMetaHint": "15 คำตัวอย่างเปิดให้ลอง · อีก 285 ด้วย Pro", "glueMetaPro": "ปลดล็อกครบทั้ง 300 คำเชื่อมด้วย Pro", "glueProNoteT": "ปลดล็อกอีก 285 คำเชื่อมด้วย Pro", "glueProNoteS": "15 คำตัวอย่างเปิดให้ลอง — อีก 285 อยู่ใน 5 หมวด", "glueLockAria": "ปลดล็อกคำนี้และอีก 284 ด้วย MalPop Pro"}, "fr": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 Mots-liens (300)", "glueHeroKicker": "🔗 MOTS-LIENS · 300 CONNECTEURS, ADVERBES ET PARTICULES", "glueHeroSub": "300 mots-liens — connecteurs, adverbes, particules, tics de langage et paires familier ↔ poli. Chaque carte donne une explication simple en une ligne et un exemple réel.", "glueHeroStats": "300 mots-liens · 5 catégories · 15 aperçus", "glueMetaHint": "15 mots d'aperçu à essayer · 285 de plus avec Pro", "glueMetaPro": "Les 300 mots-liens débloqués avec Pro", "glueProNoteT": "Débloquez les 285 autres mots-liens avec Pro", "glueProNoteS": "15 mots d'aperçu ouverts à l'essai — 285 de plus dans 5 catégories.", "glueLockAria": "Débloquez ce mot et 284 autres avec MalPop Pro"}, "de": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 Bindewörter (300)", "glueHeroKicker": "🔗 BINDEWÖRTER · 300 KONNEKTOREN, ADVERBIEN & PARTIKELN", "glueHeroSub": "300 Bindewörter — Konnektoren, Adverbien, Partikeln, Füllwörter und Paare lässig ↔ höflich. Jede Karte gibt eine einfache Erklärung in einer Zeile und ein echtes Beispiel.", "glueHeroStats": "300 Bindewörter · 5 Kategorien · 15 Proben", "glueMetaHint": "15 Probenwörter zum Ausprobieren · 285 weitere mit Pro", "glueMetaPro": "Alle 300 Bindewörter mit Pro freigeschaltet", "glueProNoteT": "Die anderen 285 Bindewörter mit Pro freischalten", "glueProNoteS": "15 Probenwörter sind offen zum Ausprobieren — 285 weitere in 5 Kategorien.", "glueLockAria": "Dieses Wort und 284 weitere mit MalPop Pro freischalten"}, "id": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 Kata Sambung (300)", "glueHeroKicker": "🔗 KATA SAMBUNG · 300 KATA SAMBUNG, KATA KETERANGAN & PARTIKEL", "glueHeroSub": "300 kata sambung — kata sambung, kata keterangan, partikel, kata pengisi, dan pasangan santai ↔ sopan. Tiap kartu memberi penjelasan singkat satu baris dan contoh nyata.", "glueHeroStats": "300 kata sambung · 5 kategori · 15 contoh", "glueMetaHint": "15 kata contoh bisa dicoba · 285 lagi dengan Pro", "glueMetaPro": "Semua 300 kata sambung terbuka dengan Pro", "glueProNoteT": "Buka 285 kata sambung lainnya dengan Pro", "glueProNoteS": "15 kata contoh terbuka untuk dicoba — 285 lagi di 5 kategori.", "glueLockAria": "Buka kata ini dan 284 lainnya dengan MalPop Pro"}, "pt": {"wpText": "cn.malpop.com · v2.2", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.2", "tabConnectors": "🔗 Conectivos (300)", "glueHeroKicker": "🔗 CONECTIVOS · 300 CONECTIVOS, ADVÉRBIOS E PARTÍCULAS", "glueHeroSub": "300 conectivos — conectivos, advérbios, partículas, muletas e pares informal ↔ formal. Cada carta traz uma explicação simples em uma linha e um exemplo real.", "glueHeroStats": "300 conectivos · 5 categorias · 15 amostras", "glueMetaHint": "15 palavras de amostra abertas para testar · 285 mais com Pro", "glueMetaPro": "As 300 palavras liberadas com Pro", "glueProNoteT": "Libere os outros 285 conectivos com Pro", "glueProNoteS": "15 palavras de amostra abertas para testar — 285 mais em 5 categorias.", "glueLockAria": "Libere esta palavra e mais 284 com MalPop Pro"}};
  LANGS.forEach(function (l) {
    if (!I18N_V22[l]) return;
    extend(I18N[l], I18N_V22[l]);
    I18N[l].proNoteConnectors = (I18N[l].glueProNoteT || '') + ' ' + (I18N[l].glueProNoteS || '');
  });

  /* ═══════════════ i18n · v2.3 — 📚 Vocab 4,000 → 5,000 (10 categories × 500) + 🃏 3D swipe flashcard UI (10 UI languages) ═══════════════ */
  var I18N_V23 = {"en": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 categories × 500 high-frequency words. Search, bookmark ⭐, or switch to 🃏 3D Flashcard — flip, swipe ←/→ and auto-play. Tap 🔊 for the word and example at 1.0x or 0.8x.", "fcModeList": "📇 Card list", "fcModeFlash": "🃏 3D Flashcard", "fcShuffle": "🔀 Shuffle", "fcAuto": "▶ Auto-play", "fcAutoStop": "⏸ Stop auto-play", "fcHandsfree": "🎧 Hands-Free", "fcFlipHint": "Tap the card to flip", "fcLocked": "Unlock with MalPop Pro", "fcConfused": "Still confused", "fcGotIt": "Got it!", "fcSwipeHint": "← Still confused · Got it! →", "fcProgAria": "Card progress", "fcAddedSrs": "Added to Review Notebook — see you again tomorrow.", "fcGotItToast": "Nice! Next card →", "fcSave": "Save", "fcPrev": "Previous card", "fcNext": "Next card", "fcToolsAria": "Flashcard tools", "fcViewAria": "Vocabulary view", "fcSwipeAria": "Swipe left for Still confused, right for Got it — or use the ← → keys"}, "ko": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10개 카테고리 × 500개 고빈도 단어. 검색·⭐ 저장하거나 🃏 3D 플래시카드로 뒤집기·좌우 스와이프·자동 재생. 🔊로 단어와 예문을 1.0x·0.8x로 들어 보세요.", "fcModeList": "📇 카드 목록", "fcModeFlash": "🃏 3D 플래시카드", "fcShuffle": "🔀 셔플", "fcAuto": "▶ 자동 재생", "fcAutoStop": "⏸ 자동 재생 정지", "fcHandsfree": "🎧 핸즈프리", "fcFlipHint": "카드를 탭하면 뒤집혀요", "fcLocked": "MalPop Pro로 잠금 해제", "fcConfused": "아직 헷갈려", "fcGotIt": "외웠어!", "fcSwipeHint": "← 아직 헷갈려 · 외웠어! →", "fcProgAria": "카드 진행률", "fcAddedSrs": "복습 노트에 담았어요 — 내일 다시 만나요.", "fcGotItToast": "좋아요! 다음 카드 →", "fcSave": "저장", "fcPrev": "이전 카드", "fcNext": "다음 카드", "fcToolsAria": "플래시카드 도구", "fcViewAria": "단어장 보기 방식", "fcSwipeAria": "왼쪽으로 스와이프하면 아직 헷갈려, 오른쪽은 외웠어 — ← → 키로도 돼요"}, "ja": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10カテゴリ × 500個の頻出単語。検索・⭐保存、または🃏 3Dフラッシュカードでめくり・左右スワイプ・自動再生。🔊で単語と例文を1.0x・0.8xで。", "fcModeList": "📇 カード一覧", "fcModeFlash": "🃏 3Dフラッシュカード", "fcShuffle": "🔀 シャッフル", "fcAuto": "▶ 自動再生", "fcAutoStop": "⏸ 自動再生を停止", "fcHandsfree": "🎧 ハンズフリー", "fcFlipHint": "カードをタップで裏返す", "fcLocked": "MalPop Proで解放", "fcConfused": "まだ曖昧", "fcGotIt": "覚えた！", "fcSwipeHint": "← まだ曖昧 · 覚えた！ →", "fcProgAria": "カードの進捗", "fcAddedSrs": "復習ノートに追加 — また明日。", "fcGotItToast": "いいね！次のカード →", "fcSave": "保存", "fcPrev": "前のカード", "fcNext": "次のカード", "fcToolsAria": "フラッシュカードツール", "fcViewAria": "単語帳の表示", "fcSwipeAria": "左スワイプで「まだ曖昧」、右で「覚えた！」— ← → キーも使えます"}, "es": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 categorías × 500 palabras frecuentes. Busca, guarda con ⭐ o cambia a 🃏 Flashcard 3D: gira, desliza ←/→ y reproduce automáticamente. Toca 🔊 para oír la palabra y el ejemplo a 1.0x / 0.8x.", "fcModeList": "📇 Lista de tarjetas", "fcModeFlash": "🃏 Flashcard 3D", "fcShuffle": "🔀 Mezclar", "fcAuto": "▶ Reproducción auto", "fcAutoStop": "⏸ Detener auto", "fcHandsfree": "🎧 Manos libres", "fcFlipHint": "Toca la tarjeta para girarla", "fcLocked": "Desbloquea con MalPop Pro", "fcConfused": "Aún dudo", "fcGotIt": "¡Lo sé!", "fcSwipeHint": "← Aún dudo · ¡Lo sé! →", "fcProgAria": "Progreso de tarjetas", "fcAddedSrs": "Añadida al cuaderno de repaso — hasta mañana.", "fcGotItToast": "¡Bien! Siguiente tarjeta →", "fcSave": "Guardar", "fcPrev": "Tarjeta anterior", "fcNext": "Tarjeta siguiente", "fcToolsAria": "Herramientas de tarjetas", "fcViewAria": "Vista del vocabulario", "fcSwipeAria": "Desliza a la izquierda para «Aún dudo» y a la derecha para «¡Lo sé!» — o usa las teclas ← →"}, "vi": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 chủ đề × 500 từ thông dụng. Tìm kiếm, lưu ⭐ hoặc chuyển sang 🃏 Thẻ lật 3D — lật, vuốt ←/→ và tự động phát. Chạm 🔊 để nghe từ và câu ví dụ ở 1.0x / 0.8x.", "fcModeList": "📇 Danh sách thẻ", "fcModeFlash": "🃏 Thẻ lật 3D", "fcShuffle": "🔀 Xáo trộn", "fcAuto": "▶ Tự động phát", "fcAutoStop": "⏸ Dừng tự động", "fcHandsfree": "🎧 Rảnh tay", "fcFlipHint": "Chạm thẻ để lật", "fcLocked": "Mở khóa với MalPop Pro", "fcConfused": "Còn phân vân", "fcGotIt": "Đã thuộc!", "fcSwipeHint": "← Còn phân vân · Đã thuộc! →", "fcProgAria": "Tiến độ thẻ", "fcAddedSrs": "Đã vào Sổ ôn tập — hẹn gặp lại ngày mai.", "fcGotItToast": "Tốt lắm! Thẻ tiếp theo →", "fcSave": "Lưu", "fcPrev": "Thẻ trước", "fcNext": "Thẻ tiếp theo", "fcToolsAria": "Công cụ thẻ lật", "fcViewAria": "Cách xem từ vựng", "fcSwipeAria": "Vuốt trái: Còn phân vân, vuốt phải: Đã thuộc — hoặc dùng phím ← →"}, "th": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 หมวด × 500 คำที่ใช้บ่อย ค้นหา บันทึก ⭐ หรือสลับเป็น 🃏 แฟลชการ์ด 3D — พลิก ปัด ←/→ และเล่นอัตโนมัติ แตะ 🔊 เพื่อฟังคำและตัวอย่างที่ 1.0x / 0.8x", "fcModeList": "📇 รายการการ์ด", "fcModeFlash": "🃏 แฟลชการ์ด 3D", "fcShuffle": "🔀 สุ่มลำดับ", "fcAuto": "▶ เล่นอัตโนมัติ", "fcAutoStop": "⏸ หยุดอัตโนมัติ", "fcHandsfree": "🎧 มือว่าง", "fcFlipHint": "แตะการ์ดเพื่อพลิก", "fcLocked": "ปลดล็อกด้วย MalPop Pro", "fcConfused": "ยังไม่แน่ใจ", "fcGotIt": "จำได้แล้ว!", "fcSwipeHint": "← ยังไม่แน่ใจ · จำได้แล้ว! →", "fcProgAria": "ความคืบหน้าการ์ด", "fcAddedSrs": "เพิ่มในสมุดทบทวนแล้ว — เจอกันพรุ่งนี้", "fcGotItToast": "เยี่ยม! การ์ดถัดไป →", "fcSave": "บันทึก", "fcPrev": "การ์ดก่อนหน้า", "fcNext": "การ์ดถัดไป", "fcToolsAria": "เครื่องมือแฟลชการ์ด", "fcViewAria": "มุมมองคำศัพท์", "fcSwipeAria": "ปัดซ้าย = ยังไม่แน่ใจ ปัดขวา = จำได้แล้ว — หรือใช้ปุ่ม ← →"}, "fr": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 catégories × 500 mots fréquents. Cherchez, gardez ⭐ ou passez aux 🃏 cartes 3D : retourner, glisser ←/→ et lecture auto. Touchez 🔊 pour le mot et l'exemple à 1.0x / 0.8x.", "fcModeList": "📇 Liste de cartes", "fcModeFlash": "🃏 Cartes 3D", "fcShuffle": "🔀 Mélanger", "fcAuto": "▶ Lecture auto", "fcAutoStop": "⏸ Arrêter l'auto", "fcHandsfree": "🎧 Mains libres", "fcFlipHint": "Touchez la carte pour la retourner", "fcLocked": "Débloquez avec MalPop Pro", "fcConfused": "Encore hésitant", "fcGotIt": "C'est acquis !", "fcSwipeHint": "← Encore hésitant · C'est acquis ! →", "fcProgAria": "Progression des cartes", "fcAddedSrs": "Ajouté au carnet de révision — à demain.", "fcGotItToast": "Bravo ! Carte suivante →", "fcSave": "Garder", "fcPrev": "Carte précédente", "fcNext": "Carte suivante", "fcToolsAria": "Outils de cartes", "fcViewAria": "Affichage du vocabulaire", "fcSwipeAria": "Glissez à gauche pour « Encore hésitant », à droite pour « C'est acquis ! » — ou utilisez les touches ← →"}, "de": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 Kategorien × 500 häufige Wörter. Suchen, mit ⭐ merken oder zu 🃏 3D-Lernkarten wechseln — umdrehen, ←/→ wischen und Autoplay. Tippe 🔊 für Wort und Beispiel bei 1.0x / 0.8x.", "fcModeList": "📇 Kartenliste", "fcModeFlash": "🃏 3D-Lernkarten", "fcShuffle": "🔀 Mischen", "fcAuto": "▶ Autoplay", "fcAutoStop": "⏸ Autoplay stoppen", "fcHandsfree": "🎧 Freihändig", "fcFlipHint": "Karte antippen zum Umdrehen", "fcLocked": "Mit MalPop Pro freischalten", "fcConfused": "Noch unsicher", "fcGotIt": "Gelernt!", "fcSwipeHint": "← Noch unsicher · Gelernt! →", "fcProgAria": "Kartenfortschritt", "fcAddedSrs": "Zum Wiederholungsheft hinzugefügt — bis morgen.", "fcGotItToast": "Super! Nächste Karte →", "fcSave": "Merken", "fcPrev": "Vorherige Karte", "fcNext": "Nächste Karte", "fcToolsAria": "Lernkarten-Werkzeuge", "fcViewAria": "Wortschatzansicht", "fcSwipeAria": "Links wischen für Noch unsicher, rechts für Gelernt — oder ← → Tasten nutzen"}, "id": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 kategori × 500 kata yang sering dipakai. Cari, simpan ⭐, atau beralih ke 🃏 Kartu 3D — balik, geser ←/→, dan putar otomatis. Ketuk 🔊 untuk kata dan contoh di 1.0x / 0.8x.", "fcModeList": "📇 Daftar kartu", "fcModeFlash": "🃏 Kartu 3D", "fcShuffle": "🔀 Acak", "fcAuto": "▶ Putar otomatis", "fcAutoStop": "⏸ Hentikan otomatis", "fcHandsfree": "🎧 Bebas tangan", "fcFlipHint": "Ketuk kartu untuk membalik", "fcLocked": "Buka dengan MalPop Pro", "fcConfused": "Masih bingung", "fcGotIt": "Sudah hafal!", "fcSwipeHint": "← Masih bingung · Sudah hafal! →", "fcProgAria": "Kemajuan kartu", "fcAddedSrs": "Masuk Buku Ulasan — sampai jumpa besok.", "fcGotItToast": "Bagus! Kartu berikutnya →", "fcSave": "Simpan", "fcPrev": "Kartu sebelumnya", "fcNext": "Kartu berikutnya", "fcToolsAria": "Alat kartu", "fcViewAria": "Tampilan kosakata", "fcSwipeAria": "Geser kiri untuk Masih bingung, kanan untuk Sudah hafal — atau pakai tombol ← →"}, "pt": {"wpText": "cn.malpop.com · v2.3", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.3", "vocSub": "10 categorias × 500 palavras frequentes. Pesquise, salve ⭐ ou mude para 🃏 Cartão 3D — vire, deslize ←/→ e reproduza automaticamente. Toque em 🔊 para ouvir a palavra e o exemplo a 1.0x / 0.8x.", "fcModeList": "📇 Lista de cartões", "fcModeFlash": "🃏 Cartão 3D", "fcShuffle": "🔀 Embaralhar", "fcAuto": "▶ Reprodução automática", "fcAutoStop": "⏸ Parar automático", "fcHandsfree": "🎧 Mãos livres", "fcFlipHint": "Toque no cartão para virar", "fcLocked": "Desbloqueie com MalPop Pro", "fcConfused": "Ainda confuso", "fcGotIt": "Decorei!", "fcSwipeHint": "← Ainda confuso · Decorei! →", "fcProgAria": "Progresso dos cartões", "fcAddedSrs": "Adicionado ao caderno de revisão — até amanhã.", "fcGotItToast": "Boa! Próximo cartão →", "fcSave": "Salvar", "fcPrev": "Cartão anterior", "fcNext": "Próximo cartão", "fcToolsAria": "Ferramentas do cartão", "fcViewAria": "Visualização do vocabulário", "fcSwipeAria": "Deslize para a esquerda para Ainda confuso, para a direita para Decorei — ou use as teclas ← →"}};
  LANGS.forEach(function (l) {
    if (!I18N_V23[l]) return;
    extend(I18N[l], I18N_V23[l]);
  });
  /* ═══════════════ i18n · v2.4 — 📚 Vocab 5,000 → 6,000 (20 categories) + 🧳 Survival 1,000 → 2,000 (18 situations) · voc 6,000 + surv 2,000 (10 UI languages) ═══════════════ */
  var I18N_V24 = {"en":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 categories — 10 core × 500 + 10 new themes × 100 · 6,000 high-frequency words. Search, bookmark ⭐, or switch to 🃏 3D Flashcard — flip, swipe ←/→ and auto-play. Tap 🔊 for the word and example at 1.0x or 0.8x.","survSub":"18 real-life situations — 8 core × 125 + 10 new × 100 · 2,000 phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later."},"ko":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20개 카테고리 — 핵심 10개 × 500 + 새 테마 10개 × 100 · 고빈도 단어 6,000개. 검색·⭐ 저장하거나 🃏 3D 플래시카드로 뒤집기·좌우 스와이프·자동 재생. 🔊로 단어와 예문을 1.0x·0.8x로 들어 보세요.","survSub":"실생활 18가지 상황 — 핵심 8개 × 125 + 신규 10개 × 100 · 2,000문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서."},"ja":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20カテゴリ — 基本10 × 500 + 新テーマ10 × 100・頻出単語 6,000語。検索・⭐保存、または🃏 3Dフラッシュカードでめくり・左右スワイプ・自動再生。🔊で単語と例文を1.0x・0.8xで。","survSub":"18の実場面 — 基本8 × 125 + 新10 × 100・2,000フレーズ。🔊で聞く、🐢でゆっくり、⭐で保存。"},"es":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 categorías — 10 básicas × 500 + 10 temas nuevos × 100 · 6.000 palabras frecuentes. Busca, guarda con ⭐ o cambia a 🃏 Flashcard 3D: gira, desliza ←/→ y reproduce. Toca 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x.","survSub":"18 situaciones reales — 8 básicas × 125 + 10 nuevas × 100 · 2.000 frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar."},"vi":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 chủ đề — 10 chủ đề chính × 500 + 10 chủ đề mới × 100 · 6.000 từ thông dụng. Tìm kiếm, lưu ⭐ hoặc chuyển sang 🃏 Thẻ lật 3D — lật, vuốt ←/→ và tự động phát. Chạm 🔊 để nghe từ và ví dụ ở tốc độ 1.0x hoặc 0.8x.","survSub":"18 tình huống đời thực — 8 tình huống chính × 125 + 10 tình huống mới × 100 · 2.000 câu. Chạm 🔊 để nghe, 🐢 để nghe chậm, ⭐ để lưu lại."},"th":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 หมวด — 10 หมวดหลัก × 500 + 10 หมวดใหม่ × 100 · 6,000 คำที่ใช้บ่อย ค้นหา บันทึก ⭐ หรือสลับเป็น 🃏 แฟลชการ์ด 3D — พลิก ปัด ←/→ และเล่นอัตโนมัติ แตะ 🔊 เพื่อฟังคำและตัวอย่างที่ 1.0x หรือ 0.8x","survSub":"18 สถานการณ์จริง — 8 หลัก × 125 + 10 ใหม่ × 100 · 2,000 ประโยค แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึกไว้ดูทีหลัง"},"fr":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 catégories — 10 essentielles × 500 + 10 nouveaux thèmes × 100 · 6 000 mots fréquents. Cherchez, gardez ⭐ ou passez aux 🃏 cartes 3D : retournez, glissez ←/→ et lecture auto. Touchez 🔊 pour entendre le mot et l’exemple à 1.0x ou 0.8x.","survSub":"18 situations réelles — 8 principales × 125 + 10 nouvelles × 100 · 2 000 phrases. Touchez 🔊 pour écouter, 🐢 pour ralentir, ⭐ pour garder."},"de":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 Kategorien — 10 Kernkategorien × 500 + 10 neue Themen × 100 · 6.000 häufige Wörter. Suchen, mit ⭐ merken oder zu 🃏 3D-Lernkarten wechseln — umdrehen, wischen ←/→ und automatisch abspielen. Tippe auf 🔊 für das Wort und den Beispielsatz mit 1.0x oder 0.8x.","survSub":"18 Alltagssituationen — 8 Kern × 125 + 10 neue × 100 · 2.000 Sätze. Tippe auf 🔊 zum Hören, 🐢 für langsam, ⭐ zum Speichern."},"id":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 kategori — 10 inti × 500 + 10 tema baru × 100 · 6.000 kata yang sering dipakai. Cari, simpan ⭐, atau beralih ke 🃏 Kartu 3D — balik, geser ←/→ dan putar otomatis. Ketuk 🔊 untuk mendengar kata dan contohnya di 1.0x atau 0.8x.","survSub":"18 situasi nyata — 8 inti × 125 + 10 baru × 100 · 2.000 frasa. Ketuk 🔊 untuk mendengar, 🐢 untuk pelan, ⭐ untuk disimpan."},"pt":{"wpText":"cn.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.4","vocSub":"20 categorias — 10 principais × 500 + 10 temas novos × 100 · 6.000 palavras frequentes. Pesquise, salve ⭐ ou mude para 🃏 Cartão 3D — vire, deslize ←/→ e reproduza automaticamente. Toque em 🔊 para ouvir a palavra e o exemplo a 1.0x ou 0.8x.","survSub":"18 situações reais — 8 principais × 125 + 10 novas × 100 · 2.000 frases. Toque em 🔊 para ouvir, 🐢 para lento, ⭐ para salvar."}};
  LANGS.forEach(function (l) {
    if (!I18N_V24[l]) return;
    extend(I18N[l], I18N_V24[l]);
  });
  /* ═══════════════ i18n · v2.5 — 📚 Vocab 6,000 → 7,000 (30 categories) + 🧳 Survival 2,000 → 3,000 (28 situations) + 🧩 Patterns 3,000 → 4,000 · 16,000-item club · smart voice no-voice toast (10 UI languages) ═══════════════ */
  var I18N_V25 = {"en":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 categories — 10 core × 500 + 20 new themes × 100 · 7,000 high-frequency words. Search, bookmark ⭐, or switch to 🃏 3D Flashcard — flip, swipe ←/→ and auto-play. Tap 🔊 for the word and example at 1.0x or 0.8x.","survSub":"28 real-life situations — 8 core × 125 + 20 new × 100 · 3,000 phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later.","ttsNoVoice":"🔈 No Chinese voice is installed on this device yet — playing with the default voice. You can add voices in your device's text-to-speech settings."},"ko":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30개 카테고리 — 핵심 10개 × 500 + 새 테마 20개 × 100 · 고빈도 단어 7,000개. 검색·⭐ 저장하거나 🃏 3D 플래시카드로 뒤집기·좌우 스와이프·자동 재생. 🔊로 단어와 예문을 1.0x·0.8x로 들어 보세요.","survSub":"실생활 28가지 상황 — 핵심 8개 × 125 + 신규 20개 × 100 · 3,000문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서.","ttsNoVoice":"🔈 이 기기에 중국어 음성이 아직 없어요 — 기본 음성으로 재생해요. 기기 설정의 텍스트 읽어주기에서 음성을 추가할 수 있어요."},"ja":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30カテゴリ — 基本10 × 500 + 新テーマ20 × 100・頻出単語 7,000語。検索・⭐保存、または🃏 3Dフラッシュカードでめくり・左右スワイプ・自動再生。🔊で単語と例文を1.0x・0.8xで。","survSub":"28の実場面 — 基本8 × 125 + 新20 × 100・3,000フレーズ。🔊で聞く、🐢でゆっくり、⭐で保存。","ttsNoVoice":"🔈 この端末には中国語の音声がまだありません — 既定の音声で再生します。端末の読み上げ設定から音声を追加できます。"},"es":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 categorías — 10 básicas × 500 + 20 temas nuevos × 100 · 7.000 palabras frecuentes. Busca, guarda con ⭐ o cambia a 🃏 Flashcard 3D: gira, desliza ←/→ y reproduce. Toca 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x.","survSub":"28 situaciones reales — 8 básicas × 125 + 20 nuevas × 100 · 3.000 frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar.","ttsNoVoice":"🔈 Este dispositivo aún no tiene voz en chino — se usará la voz predeterminada. Puedes añadir voces en los ajustes de texto a voz del dispositivo."},"vi":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 chủ đề — 10 chủ đề chính × 500 + 20 chủ đề mới × 100 · 7.000 từ thông dụng. Tìm kiếm, lưu ⭐ hoặc chuyển sang 🃏 Thẻ lật 3D — lật, vuốt ←/→ và tự động phát. Chạm 🔊 để nghe từ và ví dụ ở tốc độ 1.0x hoặc 0.8x.","survSub":"28 tình huống đời thực — 8 tình huống chính × 125 + 20 tình huống mới × 100 · 3.000 câu. Chạm 🔊 để nghe, 🐢 để nghe chậm, ⭐ để lưu lại.","ttsNoVoice":"🔈 Thiết bị này chưa có giọng tiếng Trung — đang dùng giọng mặc định. Bạn có thể thêm giọng trong cài đặt chuyển văn bản thành giọng nói của thiết bị."},"th":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 หมวด — 10 หมวดหลัก × 500 + 20 หมวดใหม่ × 100 · 7,000 คำที่ใช้บ่อย ค้นหา บันทึก ⭐ หรือสลับเป็น 🃏 แฟลชการ์ด 3D — พลิก ปัด ←/→ และเล่นอัตโนมัติ แตะ 🔊 เพื่อฟังคำและตัวอย่างที่ 1.0x หรือ 0.8x","survSub":"28 สถานการณ์จริง — 8 หลัก × 125 + 20 ใหม่ × 100 · 3,000 ประโยค แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึกไว้ดูทีหลัง","ttsNoVoice":"🔈 อุปกรณ์นี้ยังไม่มีเสียงภาษาจีน — กำลังใช้เสียงเริ่มต้น คุณเพิ่มเสียงได้ในการตั้งค่าการอ่านออกเสียงของอุปกรณ์"},"fr":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 catégories — 10 essentielles × 500 + 20 nouveaux thèmes × 100 · 7 000 mots fréquents. Cherchez, gardez ⭐ ou passez aux 🃏 cartes 3D : retournez, glissez ←/→ et lecture auto. Touchez 🔊 pour entendre le mot et l’exemple à 1.0x ou 0.8x.","survSub":"28 situations réelles — 8 principales × 125 + 20 nouvelles × 100 · 3 000 phrases. Touchez 🔊 pour écouter, 🐢 pour ralentir, ⭐ pour garder.","ttsNoVoice":"🔈 Aucune voix chinoise n’est encore disponible sur cet appareil — lecture avec la voix par défaut. Ajoutez des voix dans les réglages de synthèse vocale de l’appareil."},"de":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 Kategorien — 10 Kernkategorien × 500 + 20 neue Themen × 100 · 7.000 häufige Wörter. Suchen, mit ⭐ merken oder zu 🃏 3D-Lernkarten wechseln — umdrehen, wischen ←/→ und automatisch abspielen. Tippe auf 🔊, um Wort und Beispielsatz mit 1.0x oder 0.8x zu hören.","survSub":"28 Alltagssituationen — 8 Kern × 125 + 20 neue × 100 · 3.000 Sätze. Tippe auf 🔊 zum Hören, 🐢 für langsam, ⭐ zum Speichern.","ttsNoVoice":"🔈 Auf diesem Gerät ist noch keine chinesische Stimme verfügbar — es wird die Standardstimme verwendet. Stimmen kannst du in den Text-to-Speech-Einstellungen hinzufügen."},"id":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 kategori — 10 inti × 500 + 20 tema baru × 100 · 7.000 kata yang sering dipakai. Cari, simpan ⭐, atau beralih ke 🃏 Kartu 3D — balik, geser ←/→ dan putar otomatis. Ketuk 🔊 untuk mendengar kata dan contohnya di 1.0x atau 0.8x.","survSub":"28 situasi nyata — 8 inti × 125 + 20 baru × 100 · 3.000 frasa. Ketuk 🔊 untuk mendengar, 🐢 untuk pelan, ⭐ untuk disimpan.","ttsNoVoice":"🔈 Perangkat ini belum memiliki suara bahasa Mandarin — memakai suara bawaan. Kamu bisa menambahkan suara di pengaturan text-to-speech perangkat."},"pt":{"wpText":"cn.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop Chinese v2.5","vocSub":"30 categorias — 10 principais × 500 + 20 temas novos × 100 · 7.000 palavras frequentes. Pesquise, salve ⭐ ou mude para 🃏 Cartão 3D — vire, deslize ←/→ e reproduza automaticamente. Toque em 🔊 para ouvir a palavra e o exemplo a 1.0x ou 0.8x.","survSub":"28 situações reais — 8 principais × 125 + 20 novas × 100 · 3.000 frases. Toque em 🔊 para ouvir, 🐢 para lento, ⭐ para salvar.","ttsNoVoice":"🔈 Este aparelho ainda não tem voz em chinês — usando a voz padrão. Você pode adicionar vozes nas configurações de texto para fala do aparelho."}};
  LANGS.forEach(function (l) {
    if (!I18N_V25[l]) return;
    extend(I18N[l], I18N_V25[l]);
  });
  function t(key) {
    var d = I18N[state.lang] || I18N.en;
    var v = d[key] != null ? d[key] : (I18N.en[key] != null ? I18N.en[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.en : ''); }

  /* ═══════════════ Data access ═══════════════ */
  function pinyinData() { return window.MALPOP_ZH_PINYIN || { tones: [], syllables: [] }; }
  function toneById(id) { var r = null; pinyinData().tones.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function sylById(id) { var r = null; pinyinData().syllables.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function toneNumData(n) { return pinyinData().tones[(n >= 1 && n <= 4) ? (n - 1) : 4]; }

  var survCache = null;
  function survival() {
    if (survCache) return survCache;
    var base = window.MALPOP_ZH_SURVIVAL || { categories: [], items: [] };
    var cats = (base.categories || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_ZH_SURVIVAL_PACKS || []).forEach(function (p) {
      (p.categories || []).forEach(function (c) {
        var found = false; cats.forEach(function (x) { if (x.id === c.id) found = true; });
        if (!found) cats.push(c);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    survCache = { cats: cats, items: items };
    return survCache;
  }
  function survCat(id) { var r = null; survival().cats.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var dialCache = null;
  function dialectData() {
    if (dialCache) return dialCache;
    var base = window.MALPOP_ZH_DIALECTS || { regions: [], items: [] };
    var items = (base.items || []).slice();
    /* v2.0 · Regional & Dialects 160 → 200: +40 pack (data-dialects-pack2.js, loaded eagerly before app.js) */
    var pk = window.MALPOP_ZH_DIALECTS_PACK;
    if (pk && pk.items) pk.items.forEach(function (it) { items.push(it); });
    /* v2.2 · Regional & Dialects 200 → 400: +200 pack (data-dialects-pack3.js, loaded eagerly before app.js) */
    var pk3 = window.MALPOP_ZH_DIALECTS_PACK3;
    if (pk3 && pk3.items) pk3.items.forEach(function (it) { items.push(it); });
    dialCache = { regions: base.regions || [], items: items };
    return dialCache;
  }
  function dialectRegion(id) { var r = null; dialectData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  var tbCache = null;
  function textbookData() {
    if (tbCache) return tbCache;
    var base = window.MALPOP_ZH_TEXTBOOK || { items: [] };
    var items = (base.items || []).slice();
    /* v2.2 · Textbook vs Real 100 → 300: +200 pack (data-textbook-pack2.js, loaded eagerly before app.js) */
    var pk2 = window.MALPOP_ZH_TEXTBOOK_PACK2;
    if (pk2 && pk2.items) pk2.items.forEach(function (it) { items.push(it); });
    tbCache = { items: items };
    return tbCache;
  }
  function placesData() { return window.MALPOP_ZH_PLACES || { items: [] }; }
  function cfoodData() { return window.MALPOP_ZH_CFOOD || { items: [] }; }

  var vocCache = null;
  function vocabData() {
    if (vocCache) return vocCache;
    var base = window.MALPOP_ZH_VOCAB || { categories: [], items: [] };
    var cats = (base.categories || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_ZH_VOCAB_PACKS || []).forEach(function (p) {
      (p.categories || []).forEach(function (c) {
        var found = false; cats.forEach(function (x) { if (x.id === c.id) found = true; });
        if (!found) cats.push(c);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    vocCache = { cats: cats, items: items };
    return vocCache;
  }
  function vocCat(id) { var r = null; vocabData().cats.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var vbCache = null;
  function vibeData() {
    if (vbCache) return vbCache;
    var base = window.MALPOP_ZH_VIBE || { categories: [], items: [] };
    var cats = (base.categories || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_ZH_VIBE_PACKS || []).forEach(function (p) {
      (p.categories || []).forEach(function (c) {
        var found = false; cats.forEach(function (x) { if (x.id === c.id) found = true; });
        if (!found) cats.push(c);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    vbCache = { cats: cats, items: items };
    return vbCache;
  }
  function vibeCat(id) { var r = null; vibeData().cats.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  var rzCache = null;
  function rizzData() {
    if (rzCache) return rzCache;
    var base = window.MALPOP_ZH_RIZZ || { groups: [], items: [] };
    var groups = [];
    var items = [];
    /* v2.0 · Love & Rizz 30 → 200: the legacy 3 groups fold into the new 5-group layout
       (cute → compliment · smooth → compliment · drama → crush); the 170 new lines come from data-rizz-200.js */
    var RIZZ_REMAP = { cute: 'compliment', smooth: 'compliment', drama: 'crush' };
    (base.items || []).forEach(function (it) {
      var g = RIZZ_REMAP[it.group] || it.group;
      items.push(g === it.group ? it : extend(extend({}, it), { group: g }));
    });
    (window.MALPOP_ZH_RIZZ_PACKS || []).forEach(function (p) {
      (p.groups || []).forEach(function (g) {
        var found = false; groups.forEach(function (x, i) { if (x.id === g.id) { groups[i] = g; found = true; } });
        if (!found) groups.push(g);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    (base.groups || []).forEach(function (g) {
      var id = RIZZ_REMAP[g.id] || g.id;
      var has = false; groups.forEach(function (x) { if (x.id === id) has = true; });
      if (!has) groups.push(g);
    });
    rzCache = { groups: groups, items: items };
    return rzCache;
  }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }

  var patCache = null;
  function patternsData() {
    if (patCache) return patCache;
    var base = window.MALPOP_ZH_PATTERNS || { levels: [], items: [] };
    var levels = (base.levels || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_ZH_PATTERNS_PACKS || []).forEach(function (p) {
      (p.levels || []).forEach(function (l) {
        var found = false; levels.forEach(function (x) { if (x.id === l.id) found = true; });
        if (!found) levels.push(l);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
    });
    /* v2.0 · Core Patterns 1,000 → 3,000: +2,000 lazy extension (data-patterns-ext2k.js · ensurePatExt) */
    var ext = window.MALPOP_ZH_PATTERNS_EXT;
    if (ext && ext.items) ext.items.forEach(function (it) { items.push(it); });
    /* v2.5 · Core Patterns 3,000 → 4,000: +1,000 lazy extension 3 (data-patterns-ext3k.js · ensurePatExt → ensurePatExt3) */
    var ext3 = window.MALPOP_ZH_PATTERNS_EXT3;
    if (ext3 && ext3.items) ext3.items.forEach(function (it) { items.push(it); });
    patCache = { levels: levels, items: items };
    return patCache;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var py = pinyinData(), sv = survival().items, pt = patternsData().items, dl = dialectData().items, tb = textbookData().items;
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var pl = placesData().items, cf = cfoodData().items;
    var lv = { beginner: 0, travel: 0, daily: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var patAll = pt.length + ((window.MALPOP_ZH_PATTERNS_EXT && window.MALPOP_ZH_PATTERNS_EXT.items) ? 0 : PAT_EXT_TOTAL) + ((window.MALPOP_ZH_PATTERNS_EXT3 && window.MALPOP_ZH_PATTERNS_EXT3.items) ? 0 : PAT_EXT3_TOTAL);
    /* v2.2 · lazy core packs (Vocab pack 5 +1,000 · Survival pack 4 +600): counts already show the full totals */
    var v5 = vocabPack5Loaded() ? 0 : VOC_PACK5_TOTAL, v5s = vocabPack5Loaded() ? 0 : VOC_PACK5_SAMPLE;
    /* v2.3 · lazy vocab extension (+1,000 → 5,000): counts already show the full total before the chunk arrives */
    var v6 = vocabExt1Loaded() ? 0 : VOC_EXT1_TOTAL, v6s = vocabExt1Loaded() ? 0 : VOC_EXT1_SAMPLE;
    /* v2.4 · lazy vocab ext2 (+1,000 → 6,000) + survival pack 5 (+1,000 → 2,000) */
    var v7 = vocabExt2Loaded() ? 0 : VOC_EXT2_TOTAL, v7s = vocabExt2Loaded() ? 0 : VOC_EXT2_SAMPLE;
    /* v2.5 · lazy vocab ext3 (+1,000 → 7,000) + survival pack 6 (+1,000 → 3,000) */
    var v8 = vocabExt3Loaded() ? 0 : VOC_EXT3_TOTAL, v8s = vocabExt3Loaded() ? 0 : VOC_EXT3_SAMPLE;
    var s4 = survPack4Loaded() ? 0 : SURV_PACK4_TOTAL, s4s = survPack4Loaded() ? 0 : SURV_PACK4_SAMPLE;
    var s5 = survPack5Loaded() ? 0 : SURV_PACK5_TOTAL, s5s = survPack5Loaded() ? 0 : SURV_PACK5_SAMPLE;
    var s6 = survPack6Loaded() ? 0 : SURV_PACK6_TOTAL, s6s = survPack6Loaded() ? 0 : SURV_PACK6_SAMPLE;
    var vocAll = v.length + v5 + v6 + v7 + v8, vocSAll = tierCount(v) + v5s + v6s + v7s + v8s;
    var survAll = sv.length + s4 + s5 + s6, survSAll = tierCount(sv) + s4s + s5s + s6s;
    return {
      tones: (py.tones || []).length, syl: (py.syllables || []).length,
      pat: patAll, patS: tierCount(pt), patP: patAll - tierCount(pt),
      patB: lv.beginner, patT: lv.travel, patD: lv.daily,
      surv: survAll, survS: survSAll, survP: survAll - survSAll,
      dial: dl.length, dialS: tierCount(dl), dialP: dl.length - tierCount(dl),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: vocAll, vocS: vocSAll, vocP: vocAll - vocSAll,
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      pl: pl.length, cf: cf.length
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(tones|syl|patB|patT|patD|patS|patP|pat|survS|survP|surv|dialS|dialP|dial|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|pl|cf)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ 🔊 Free-sample native MP3 map (audio/sample/*.mp3 · 363 clips · Sulafat 24 kHz mono 48 kbps −16 LUFS)
     v2.4 163 (Sounds · Vocab · Survival 18 · Patterns 6 · Vibe · Rizz · Regional · Textbook · Glue) +
     core-200 2026-12-30 200 (Survival +100: 28 situations × 3–4 SAMPLE front lines · Patterns +100: 51 SAMPLE formulas × 2 examples)
     First-exposure SAMPLE cards — Sounds 5 tones + 40 pinyin syllable tiles · Vocab 20 categories × (word + example) ·
     Survival 18 situations × 1 · Patterns 3 levels × first 2 × 2 examples · Vibe first 4 sets × 3 temperatures ·
     Rizz 6 groups × 1 · Regional 6 regions × (standard + regional) · Textbook first 4 × (textbook + real) ·
     Glue Words 15 SAMPLE example sentences.
     + core-200 (2026-12-30): Survival 28 situations — free SAMPLE lines without a clip (per-category round-robin: 4 for 16 situations · 3 for 12) ·
     Patterns 3 levels — SAMPLE formulas #3→104 in order (17 per level) × 2 examples (texts already voiced are skipped).
     Exact Chinese text → audio/sample/<id>.mp3. Mapped text ALWAYS plays <audio> first (1.0x / 0.8x / 0.75x through
     playbackRate · 🔁 3x loop); unmapped text, a missing or broken file falls back to speechSynthesis. ═══════════════ */
  var SAMPLE_AUDIO_DIR = 'audio/sample/';
  var SAMPLE_AUDIO_MAP = {
    "妈": "py-tone-1",
    "麻": "py-tone-2",
    "骂": "py-tone-4",
    "吗": "py-tone-0",
    "八": "py-01",
    "爬": "py-02",
    "马": "py-03",
    "发": "py-04",
    "大": "py-05",
    "他": "py-06",
    "你": "py-07",
    "老": "py-08",
    "哥": "py-09",
    "看": "py-10",
    "好": "py-11",
    "家": "py-12",
    "去": "py-13",
    "谢": "py-14",
    "中": "py-15",
    "吃": "py-16",
    "是": "py-17",
    "人": "py-18",
    "字": "py-19",
    "菜": "py-20",
    "三": "py-21",
    "一": "py-22",
    "我": "py-23",
    "没": "py-24",
    "喝": "py-25",
    "茶": "py-26",
    "水": "py-27",
    "酒": "py-28",
    "牛": "py-29",
    "奶": "py-30",
    "甜": "py-31",
    "酸": "py-32",
    "辣": "py-33",
    "热": "py-34",
    "冷": "py-35",
    "多": "py-36",
    "少": "py-37",
    "钱": "py-38",
    "贵": "py-39",
    "便": "py-40",
    "饭": "vc-food-01",
    "吃饭了吗？": "vc-food-01-ex",
    "付钱": "vc-shop-01-ex",
    "火车站": "vc-place-01",
    "去火车站": "vc-place-01-ex",
    "吃饭": "vc-verb-01-ex",
    "很好": "vc-adj-01-ex",
    "今天": "vc-time-01",
    "今天很忙": "vc-time-01-ex",
    "酒店": "vc-home-01",
    "订酒店": "vc-home-01-ex",
    "医生": "vc-health-01",
    "看医生": "vc-health-01-ex",
    "很多人": "vc-people-01-ex",
    "公司": "vc-work-01",
    "在公司": "vc-work-01-ex",
    "歌曲": "vc2-music-1",
    "这首歌最近很火。": "vc2-music-1-ex",
    "宠物": "vc2-pets-1",
    "我家养了两只宠物。": "vc2-pets-1-ex",
    "足球": "vc2-sports-1",
    "周末我们去看足球比赛。": "vc2-sports-1-ex",
    "轿车": "vc2-drive-1",
    "门口停着一辆黑色轿车。": "vc2-drive-1-ex",
    "树林": "vc2-nature-1",
    "我们沿着小路走进了树林。": "vc2-nature-1-ex",
    "晴": "vc2-weather-1",
    "雨停了，天也转晴了。": "vc2-weather-1-ex",
    "教室": "vc2-school-1",
    "我们班的教室在三楼。": "vc2-school-1-ex",
    "团圆饭": "vc2-festival-1",
    "除夕夜全家人一起吃团圆饭。": "vc2-festival-1-ex",
    "象棋": "vc2-game-1",
    "爷爷每天下午都在楼下下象棋。": "vc2-game-1-ex",
    "画笔": "vc2-art-1",
    "他换了一支新的画笔。": "vc2-art-1-ex",
    "请给我菜单。": "sv-food-01",
    "师傅，去这个地址。": "sv-taxi-01",
    "这个多少钱？": "sv-shop-01",
    "我有预订。": "sv-hotel-01",
    "一杯奶茶，谢谢。": "sv-cafe-01",
    "你好！": "sv-emg-01",
    "请问值机柜台在哪儿？": "sv3-airport-01",
    "请问挂号处在哪儿？": "sv3-hospital-01",
    "请问附近有银行吗？": "sv5-bank-01",
    "我的钱包被偷了。": "sv5-police-01",
    "请问售票处在哪里？": "sv5-ticket-01",
    "我想办一张电话卡。": "sv5-mobile-01",
    "请问邮局在哪里？": "sv5-post-01",
    "我想剪头发。": "sv5-salon-01",
    "请问洗衣店在哪里？": "sv5-laundry-01",
    "请问火车站怎么走？": "sv5-train-01",
    "请问附近有酒吧吗？": "sv5-night-01",
    "我想租一间房子。": "sv5-rent-01",
    "我是学生。": "pt-b-01-ex1",
    "他是我的老师。": "pt-b-01-ex2",
    "我有两个哥哥。": "pt-b-02-ex1",
    "这儿有洗手间吗？": "pt-b-02-ex2",
    "请问，地铁站怎么走？": "pt-t-01-ex1",
    "从这儿去机场怎么走？": "pt-t-01-ex2",
    "火车站怎么去？": "pt-t-02-ex1",
    "市中心怎么去比较快？": "pt-t-02-ex2",
    "我吃不了辣的。": "pt-d-01-ex1",
    "明天来得了吗？": "pt-d-01-ex2",
    "你说得很好。": "pt-d-02-ex1",
    "他跑得很快。": "pt-d-02-ex2",
    "好久不见！最近怎么样？": "vb-001-lv0",
    "好久不见，您最近好吗？": "vb-001-lv1",
    "久疏问候，您近来一切可好？": "vb-001-lv2",
    "来杯冰美式。": "vb-006-lv0",
    "你好，我要一杯冰美式，谢谢。": "vb-006-lv1",
    "您好，麻烦给我一杯冰美式，谢谢。": "vb-006-lv2",
    "这个怎么卖？": "vb-011-lv0",
    "请问这个怎么卖？": "vb-011-lv1",
    "您好，请问这个怎么卖？": "vb-011-lv2",
    "地铁站往哪走？": "vb-016-lv0",
    "不好意思，请问地铁站怎么走？": "vb-016-lv1",
    "不好意思打扰一下，请问去地铁站该怎么走？": "vb-016-lv2",
    "跟你聊天好开心。": "rz-01",
    "认识你很高兴。": "rz-11",
    "遇见你，是我今天最开心的事。": "rz-21",
    "你要不要加个微信？": "rz2-051",
    "有件事想认真告诉你：我喜欢你。": "rz2-091",
    "周末我们去看电影吧？": "rz2-131",
    "出租车": "dl-tw-01-a",
    "計程車": "dl-tw-01-b",
    "谢谢": "dl-cantonese-01-a",
    "唔該": "dl-cantonese-01-b",
    "你好": "dl-shanghai-01-a",
    "侬好": "dl-shanghai-01-b",
    "这里": "dl-beijing-01-a",
    "这儿": "dl-beijing-01-b",
    "什么": "dl-sichuan-01-a",
    "啥子": "dl-sichuan-01-b",
    "怎么办": "dl-dongbei-01-a",
    "咋整": "dl-dongbei-01-b",
    "你好吗？我很好，谢谢。": "tb-01-tb",
    "最近怎么样？—— 还行，你呢？": "tb-01-real",
    "请问，你叫什么名字？": "tb-02-tb",
    "怎么称呼你？": "tb-02-real",
    "谢谢你的帮助。": "tb-03-tb",
    "谢啦！多亏你。": "tb-03-real",
    "对不起，我不知道。": "tb-04-tb",
    "不好意思，我不太清楚。": "tb-04-real",
    "我想去，但是今天太忙了。": "cg-001-ex",
    "这家店有点贵，不过很好吃。": "cg-002-ex",
    "下雨了，所以我带了伞。": "cg-003-ex",
    "我特别喜欢中国菜。": "cg-021-ex",
    "今天有点冷。": "cg-022-ex",
    "这家面挺好吃的。": "cg-023-ex",
    "这是我的书包。": "cg-041-ex",
    "他说得很好。": "cg-042-ex",
    "他轻轻地关上了门。": "cg-043-ex",
    "那个，我能不能问你一个问题？": "cg-061-ex",
    "就是，我觉得这个价格有点高。": "cg-062-ex",
    "怎么说呢，他人不坏，就是有点慢。": "cg-063-ex",
    "可是我不太确定。": "cg-081-ex",
    "因为天气不好，所以没去。": "cg-082-ex",
    "你说啥？": "cg-083-ex",
    "你们这儿有什么好吃的？": "sv-food-02",
    "到火车站多少钱？": "sv-taxi-02",
    "可以用支付宝吗？": "sv-shop-02",
    "我想办理入住。": "sv-hotel-02",
    "我要珍珠奶茶。": "sv-cafe-02",
    "谢谢！": "sv-emg-02",
    "我要办理登机手续。": "sv3-airport-02",
    "我要挂内科。": "sv3-hospital-02",
    "请问取款机在哪里？": "sv5-bank-02",
    "我的手机不见了。": "sv5-police-02",
    "我想买两张门票。": "sv5-ticket-02",
    "这里能买流量卡吗？": "sv5-mobile-02",
    "我要寄一个包裹。": "sv5-post-02",
    "现在能剪吗？": "sv5-salon-02",
    "我想洗衣服。": "sv5-laundry-02",
    "请问高铁站在哪里？": "sv5-train-02",
    "请问夜市怎么走？": "sv5-night-02",
    "我想看看这间房。": "sv5-rent-02",
    "请问最近的海滩怎么走？": "sv6-beach-01",
    "我想点一份外卖。": "sv6-delivery-01",
    "请问会议室在哪里？": "sv6-office-01",
    "你的微信号是多少？": "sv6-social-01",
    "请问这里可以带宠物吗？": "sv6-pet-01",
    "这里可以露营吗？": "sv6-camp-01",
    "请问电影院在哪儿？": "sv6-cinema-01",
    "这儿可以做按摩吗？": "sv6-spa-01",
    "请问有儿童票吗？": "sv6-family-01",
    "请问健身房在哪？": "sv6-gym-01",
    "我要这个。": "sv-food-03",
    "请打表。": "sv-taxi-03",
    "可以用微信支付吗？": "sv-shop-03",
    "可以提前入住吗？": "sv-hotel-03",
    "半糖，少冰。": "sv-cafe-03",
    "对不起。": "sv-emg-03",
    "这是我的护照和机票。": "sv3-airport-03",
    "我可以看急诊吗？": "sv3-hospital-03",
    "我想换点人民币。": "sv5-bank-03",
    "请帮我报案。": "sv5-police-03",
    "成人票多少钱？": "sv5-ticket-03",
    "请问营业厅在哪里？": "sv5-mobile-03",
    "寄到美国多少钱？": "sv5-post-03",
    "要提前预约吗？": "sv5-salon-03",
    "这附近有自助洗衣房吗？": "sv5-laundry-03",
    "我要买一张去北京的高铁票。": "sv5-train-03",
    "这里几点开始热闹？": "sv5-night-03",
    "可以看房吗？": "sv5-rent-03",
    "这里可以租遮阳伞和沙滩椅吗？": "sv6-beach-02",
    "这里可以送外卖吗？": "sv6-delivery-02",
    "会议几点开始？": "sv6-office-02",
    "我们加个微信吧。": "sv6-social-02",
    "这家酒店可以带狗入住吗？": "sv6-pet-02",
    "露营基地怎么走？": "sv6-camp-02",
    "今晚有什么电影？": "sv6-cinema-02",
    "请问几点关门？": "sv6-spa-02",
    "几岁以下不用买票？": "sv6-family-02",
    "我想办一张健身卡。": "sv6-gym-02",
    "不要辣。": "sv-food-04",
    "地铁站在哪儿？": "sv-taxi-04",
    "可以刷卡吗？": "sv-shop-04",
    "可以寄存行李吗？": "sv-hotel-04",
    "去冰。": "sv-cafe-04",
    "没关系。": "sv-emg-04",
    "可以给我靠窗的座位吗？": "sv3-airport-04",
    "我的喉咙很痛。": "sv3-hospital-04",
    "今天的汇率是多少？": "sv5-bank-04",
    "请问警察局在哪里？": "sv5-police-04",
    "儿童票有优惠吗？": "sv5-ticket-04",
    "我要买一张新卡。": "sv5-mobile-04",
    "寄到上海几天能到？": "sv5-post-04",
    "请问多少钱？": "sv5-salon-04",
    "洗衣房怎么走？": "sv5-laundry-04",
    "去上海的车几点开？": "sv5-train-04",
    "夜市几点收摊？": "sv5-night-04",
    "什么时候方便看房？": "sv5-rent-04",
    "沙滩椅一天多少钱？": "sv6-beach-03",
    "请问起送价是多少？": "sv6-delivery-03",
    "我可能会迟到十分钟。": "sv6-office-03",
    "我扫一下你的二维码。": "sv6-social-03",
    "这里有宠物房吗？": "sv6-pet-03",
    "今晚还有营位吗？": "sv6-camp-03",
    "几点的场次？": "sv6-cinema-03",
    "按摩需要提前预约吗？": "sv6-spa-03",
    "这里有婴儿车可以借吗？": "sv6-family-03",
    "月卡多少钱？": "sv6-gym-03",
    "我们要鸳鸯锅。": "sv2-food-01",
    "我用滴滴叫车。": "sv2-taxi-01",
    "我的支付宝连了外国卡。": "sv2-shop-01",
    "入住要交押金吗？": "sv2-hotel-01",
    "无糖。": "sv2-cafe-01",
    "附近有药店吗？": "sv2-emg-01",
    "可以给我靠走道的座位吗？": "sv3-airport-05",
    "我头疼了两天了。": "sv3-hospital-05",
    "美元换人民币什么价？": "sv5-bank-05",
    "请帮我叫警察。": "sv5-police-05",
    "学生证可以打折吗？": "sv5-ticket-05",
    "办卡需要护照吗？": "sv5-mobile-05",
    "这个能寄吗？": "sv5-post-05",
    "剪头发多少钱？": "sv5-salon-05",
    "这台洗衣机怎么用？": "sv5-laundry-05",
    "有早上的车次吗？": "sv5-train-05",
    "我没有时间。": "pt-b-03-ex1",
    "这儿没有地铁。": "pt-b-03-ex2",
    "到机场多少钱？": "pt-t-03-ex1",
    "到我的酒店多少钱？": "pt-t-03-ex2",
    "我去过上海。": "pt-d-03-ex1",
    "你吃过小笼包吗？": "pt-d-03-ex2",
    "我要一杯水。": "pt-b-04-ex1",
    "一张去人民广场的票。": "pt-t-04-ex1",
    "有两张去北京的高铁票吗？": "pt-t-04-ex2",
    "我吃完了。": "pt-d-04-ex1",
    "作业写完了吗？": "pt-d-04-ex2",
    "我想去中国。": "pt-b-05-ex1",
    "我想休息一下。": "pt-b-05-ex2",
    "有没有勺子？": "pt-t-05-ex1",
    "有没有大一号的？": "pt-t-05-ex2",
    "我找到工作了。": "pt-d-05-ex1",
    "买到票了吗？": "pt-d-05-ex2",
    "我喜欢吃饺子。": "pt-b-06-ex1",
    "你喜欢什么运动？": "pt-b-06-ex2",
    "有小一点的吗？": "pt-t-06-ex1",
    "有便宜一点的吗？": "pt-t-06-ex2",
    "饭做好了。": "pt-d-06-ex1",
    "准备好了吗？": "pt-d-06-ex2",
    "我明天去北京。": "pt-b-41-ex1",
    "我们下午三点见面。": "pt-b-41-ex2",
    "请问洗手间在哪儿？": "pt-t-41-ex1",
    "不好意思，请问一下。": "pt-d-41-ex1",
    "不好意思，我来晚了。": "pt-d-41-ex2",
    "我去超市买东西。": "pt-b-42-ex1",
    "我们去饭馆吃饭吧。": "pt-b-42-ex2",
    "麻烦你帮我拍张照。": "pt-t-42-ex1",
    "麻烦你再说一遍。": "pt-t-42-ex2",
    "你现在方便说话吗？": "pt-d-42-ex1",
    "方便发给我吗？": "pt-d-42-ex2",
    "我从韩国来。": "pt-b-43-ex1",
    "他是从上海来的。": "pt-b-43-ex2",
    "离这儿地铁站远吗？": "pt-t-43-ex1",
    "离这儿机场远吗？": "pt-t-43-ex2",
    "不知道能不能帮我一下？": "pt-d-43-ex1",
    "不知道能不能便宜一点？": "pt-d-43-ex2",
    "这本书很好看。": "pt-b-61-ex1",
    "那件衣服多少钱？": "pt-b-61-ex2",
    "这附近有地铁站吗？": "pt-t-61-ex1",
    "这附近有超市吗？": "pt-t-61-ex2",
    "不但好吃，而且便宜。": "pt-d-61-ex1",
    "不但会说中文，而且写得很漂亮。": "pt-d-61-ex2",
    "一个一个来，别着急。": "pt-b-62-ex1",
    "一件一件看清楚。": "pt-b-62-ex2",
    "附近有没有药店？": "pt-t-62-ex1",
    "附近有没有卖水果的？": "pt-t-62-ex2",
    "既便宜又好吃。": "pt-d-62-ex1",
    "既方便又安静。": "pt-d-62-ex2",
    "我不是老师。": "pt-b-63-ex1",
    "这不是我的手机。": "pt-b-63-ex2",
    "怎么去机场最快？": "pt-t-63-ex1",
    "怎么去火车站最快？": "pt-t-63-ex2",
    "可好吃了。": "pt-d-63-ex1",
    "今天可热了。": "pt-d-63-ex2",
    "他不在学校。": "pt-b-64-ex1",
    "老师不在办公室。": "pt-b-64-ex2",
    "到火车站坐几路车？": "pt-t-64-ex1",
    "到博物馆坐几路车？": "pt-t-64-ex2",
    "再好不过了。": "pt-d-64-ex1",
    "这样安排再好不过了。": "pt-d-64-ex2",
    "不是茶，是咖啡。": "pt-b-65-ex1",
    "不是明天，是后天。": "pt-b-65-ex2",
    "这是去机场的车吗？": "pt-t-65-ex1",
    "这是去市中心的吗？": "pt-t-65-ex2",
    "再不走就晚了。": "pt-d-65-ex1",
    "再等就来不及了。": "pt-d-65-ex2",
    "这是谁的书？": "pt-b-66-ex1",
    "那是谁的包？": "pt-b-66-ex2",
    "要坐几站？": "pt-t-66-ex1",
    "到那儿要坐五站。": "pt-t-66-ex2",
    "一个都没有。": "pt-d-66-ex1",
    "一口都没吃。": "pt-d-66-ex2",
    "这家店挺好吃的。": "pt-b-101-ex1",
    "今天挺暖和的。": "pt-b-101-ex2",
    "Wi-Fi的密码是多少？": "pt-t-101-ex1",
    "门锁的密码是多少？": "pt-t-101-ex2",
    "初次见面，请多关照。": "pt-d-101-ex1",
    "以后也请多关照。": "pt-d-101-ex2",
    "上海没有北京大。": "pt-b-102-ex1",
    "今天没有昨天冷。": "pt-b-102-ex2",
    "怎么连无线网？": "pt-t-102-ex1",
    "怎么连蓝牙？": "pt-t-102-ex2",
    "这件事麻烦您了。": "pt-d-102-ex1",
    "麻烦您了，谢谢！": "pt-d-102-ex2",
    "这个更便宜。": "pt-b-103-ex1",
    "他跑得更快。": "pt-b-103-ex2",
    "能写下来吗？": "pt-t-103-ex1",
    "请写在这里。": "pt-t-103-ex2",
    "不好意思，打扰一下，请问几点下班？": "pt-d-103-ex1",
    "不好意思，打扰一下，能帮个忙吗？": "pt-d-103-ex2",
    "好像要下雨了。": "pt-b-104-ex1",
    "他好像是韩国人。": "pt-b-104-ex2",
    "能在地图上指给我看吗？": "pt-t-104-ex1",
    "就在这个附近。": "pt-t-104-ex2",
    "有机会的话一起吃饭。": "pt-d-104-ex1",
    "有机会的话来我们家玩。": "pt-d-104-ex2"
  };
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (chinese/audio/b2/<id>.mp3 · 13,570 clips · 2027-01-01 · zh-CN-XiaoxiaoNeural · zh-TW-HsiaoChenNeural · zh-HK-HiuMaanNeural · edge-tts)
     1st wave 500: Survival 250 (PRO front: sv-food-05 … sv3-emg-04 · food·taxi·shop·hotel·cafe·emg)
       + Patterns 250 (125 PRO patterns × both examples: beginner pt-b-07 … pt-b-54 · travel pt-t-07 … pt-t-53 · daily pt-d-07 … pt-d-50).
     2nd wave 1,000: Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-1 cursors:
       beginner pt-b-55 … pt-b-150 · travel pt-t-54 … pt-t-154 · daily pt-d-51 … pt-d-145; pt-t-57 · pt-t-77 · pt-t-79 · pt-t-81 · pt-t-114 · pt-t-141 skipped)
       + Survival 500 (PRO phrases in list order: sv3-emg-05 … sv4-taxi-35 · airport 118 · hotel 75 · cafe 75 · food 74 · shop 73 · hospital 44 · taxi 35 · emg 6).
     3rd wave 1,000 (2026-12-30): Patterns 500 (250 complete PRO patterns × both examples, round-robin continuing the wave-2 cursors:
       beginner pt-b-151 … pt-b-248 · travel pt-t-155 … pt-t-258 · daily pt-d-146 … pt-d-242; pt-t-159 · pt-t-160 · pt-t-183 · pt-t-199 · pt-t-221 · pt-t-227 · pt-t-257 skipped)
       + Survival 500 (PRO phrases in list order: sv4-taxi-36 … sv5-mobile-40 · police 95 · ticket 93 · bank 92 · hospital 74 · emg 73 · taxi 38 · mobile 35).
     4th wave 1,000 (2026-12-31): Patterns 500 (261 PRO patterns, round-robin continuing the wave-3 cursors — the last 239 complete 2-example PRO patterns
       × both examples + 22 single-example PRO patterns pt-x-1601 … pt-x-1624: beginner pt-b-249 … pt-b-336 · travel pt-t-259 … pt-x-1624 · daily pt-d-243 … pt-d-329;
       pt-t-269 · pt-t-277 · pt-t-283 · pt-t-305 · pt-t-309 · pt-t-310 · pt-t-330 · pt-x-1602 · pt-x-1615 · pt-b-320 skipped)
       + Survival 500 (PRO phrases in list order: sv5-mobile-41 … sv5-night-69 · post 95 · salon 95 · laundry 95 · train 94 · night 61 · mobile 60).
     5th wave 1,000 (2026-12-31): Patterns 500 (495 PRO patterns, round-robin continuing the wave-4 cursors — 5 complete 2-example PRO patterns
       × both examples (beginner pt-b-337 … pt-b-340 · daily pt-d-330) + 490 single-example PRO patterns: beginner pt-b-337 … pt-x-1161 · travel pt-x-1625 … pt-x-1791 · daily pt-d-330 … pt-x-2366;
       pt-x-1647 · pt-x-1692 · pt-x-2283 · pt-x-2323 skipped)
       + Survival 500 (PRO phrases in list order: sv5-night-71 … sv6-pet-07 · office 95 · rent 94 · delivery 94 · social 94 · beach 92 · night 29 · pet 2 · sv6-beach-37 shares a pattern clip text).
     6th wave 1,000 (2026-12-31): Patterns 500 (500 single-example PRO patterns, round-robin continuing the wave-5 cursors:
       beginner pt-x-1162 … pt-x-1328 · travel pt-x-1792 … pt-x-1961 · daily pt-x-2367 … pt-x-2534;
       pt-x-1887 · pt-x-1894 · pt-x-1955 · pt-x-2385 · pt-x-2489 skipped)
       + Survival 500 (PRO phrases in list order: sv6-pet-08 … sv6-gym-35 · pet 93 · camp 93 · cinema 94 · spa 95 · family 95 · gym 30).
     7th wave 1,000 (2026-12-31): Patterns 935 (935 single-example PRO patterns, round-robin continuing the wave-6 cursors:
       beginner pt-x-1329 … pt-y-1143 · travel pt-x-1962 … pt-y-1284 · daily pt-x-2535 … pt-x-2846;
       pt-x-1462 · pt-x-1477 · pt-x-1499 · pt-x-1979 · pt-x-2006 · pt-x-2027 · pt-x-2032 · pt-x-2034 · pt-x-2041 · pt-x-2042 · pt-x-2050 · pt-x-2060 · pt-x-2132 · pt-x-2156 · pt-x-2699 skipped)
       + Survival 65 (the last PRO cards in list order: sv6-gym-36 … sv6-gym-100 · gym → Survival PRO 100% complete).
     8th wave 1,000 (2026-12-31): Patterns 1,000 (1,000 single-example PRO patterns, round-robin continuing the wave-7 cursors:
       beginner pt-y-1144 … pt-y-1500 · travel pt-y-1285 … pt-y-1900 · daily pt-x-2847 … pt-y-1976;
       pt-x-2958 · pt-y-1416 · pt-y-1645 skipped — example already mapped; Survival 0 — Survival PRO 100% was completed in wave 7;
       24 daily patterns pt-y-1977 … pt-y-2000 remain for wave 9).
     9th wave 1,000 (2026-12-31): Patterns PRO leftovers 46 → Patterns PRO 100% (24 daily single-example pt-y-1977 … pt-y-2000
       + 22 second/first examples of earlier 2-example PRO patterns: beginner pt-b-10 ex2 · pt-b-20 ex1 · pt-b-22 ex2 · pt-b-320 ex1 ·
       travel pt-t-16 ex1 … pt-t-330 ex2; Survival 0 — already 100% since wave 7)
       + next unmapped PRO pools, round-robin: Rizz 116 (rz-03 … rz2-170 · Rizz pool complete) ·
       Vibe 240 (vb-002-lv0 … vb-092-lv2) · Glue words 240 (cg-004-ex … cg-269-ex) · Business 119 (cb-005 … cb-140 · complete) ·
       Humor 239 (ch-006 … ch-271); remaining after wave 9: Vibe 23 · Glue 30 · Humor 29.
     10th wave 1,000 (2026-12-31): next unmapped PRO pools, round-robin (Survival 0 · Patterns 0 — both 100% since wave 9):
       Vibe 23 (vb-093-lv0 … vb-100-lv2 · Vibe pool complete) · Glue words 30 (cg-270-ex … cg-300-ex · complete) ·
       Humor 29 (ch-272 … ch-300 · complete) · Literal vs Natural 165 (cl-005 … cl-200 · complete) ·
       Textbook vs real 346 (tb-09-real … tb-214-tb · 176 real + 170 textbook) · Vocab 346 (vc-food-06 … vc-verb-47-ex · 173 words + 173 examples) ·
       Places 30 (pl-01-phrase … pl-30-phrase · complete) · C-food 31 (cf-01-order … cf-30-order · 27 order + 4 check · complete);
       remaining after wave 10: Textbook 165 · Vocab 12,772 · Dialects 628 keys / 686 rows (deferred — 61 zh-HK Cantonese rows need their own voice) · Places/C-food names 55 (global search only: Places 30 · C-food 25).
     11th wave 1,000 (2026-12-31): Textbook PRO complete + Dialects PRO complete + Vocab 207 (Survival 0 · Patterns 0 — 100% since wave 7/9):
       Textbook vs real 165 (tb-215-tb … tb-300-real · 81 textbook + 84 real · Textbook PRO 100% complete) ·
       Dialects (Regional & Dialects 400) 628 keys (dl-tw-06-a … dl-dongbei-39-b · tw 281 · cantonese 95 · beijing 80 · shanghai 68 · sichuan 52 · dongbei 52 · Dialects PRO 100% complete):
         zh-CN 423 → zh-CN-XiaoxiaoNeural · zh-TW 144 → zh-TW-HsiaoChenNeural · zh-HK 61 → zh-HK-HiuMaanNeural (Cantonese — native voice, never Mandarin) ·
       Vocab 207 (vc-verb-48 … vc-home-26 · words + examples · 95 words + 112 examples; 141 more Vocab keys already covered by Dialects texts) ·
       remaining after wave 11: Vocab 12,421 (vc-home-26-ex … vc3-tech-100-ex) · Places/C-food names 55 (global search only: Places 30 · C-food 25).
     12th wave 1,000 (2027-01-01): Vocab 500 complete items = word + example (pairs not split · vc-home-27 … vc-work-61-ex ·
       500 words + 500 examples · home 58 · health 84 · people 74 · work 38 · food 40 · shop 41 · place 42 · verb 40 · adj 43 · time 40) ·
       every other PRO pool is 100% since wave 11 (Textbook · Dialects · Survival · Patterns · Vibe · Glue · Humor · Literal · Business · Rizz · Places · C-food) ·
       zh-CN-XiaoxiaoNeural × 1,000 · an item enters only when BOTH its word and its example clip are new (70 partial items inside the range stay for a later wave) ·
       remaining after wave 12: Vocab 5,615 complete pairs = 11,230 clips (vc-work-62 … vc3-tech-100) + 191 partial items (191 single clips · first vc-home-26-ex) = 11,421 clips ·
       Places/C-food names 55 (global search only: Places 30 · C-food 25) · 11,933 site total (363 local + 11,570 B2).
     13th wave 1,000 (2027-01-01): Vocab 500 complete items = word + example (pairs not split · vc-work-62 … vc-time-117-ex ·
       500 words + 500 examples · work 34 · food 89 · shop 90 · place 94 · verb 87 · adj 95 · time 11) ·
       every other PRO pool is 100% since wave 11 (Textbook · Dialects · Survival · Patterns · Vibe · Glue · Humor · Literal · Business · Rizz · Places · C-food) ·
       zh-CN-XiaoxiaoNeural × 1,000 · an item enters only when BOTH its word and its example clip are new (25 partial items inside the range stay for a later wave) ·
       remaining after wave 13: Vocab 5,115 complete pairs = 10,230 clips (vc-time-118 … vc3-tech-100) + 191 partial items (191 single clips · first vc-home-26-ex) = 10,421 clips ·
       Places/C-food names 55 (global search only: Places 30 · C-food 25) · 12,933 site total (363 local + 12,570 B2).
     14th wave 1,000 (2027-01-01): Vocab 500 complete items = word + example (pairs not split · vc-time-118 … vc-food-258-ex ·
       500 words + 500 examples · time 83 · home 90 · health 92 · people 92 · work 90 · food 53) ·
       every other PRO pool is 100% since wave 11 (Textbook · Dialects · Survival · Patterns · Vibe · Glue · Humor · Literal · Business · Rizz · Places · C-food) ·
       zh-CN-XiaoxiaoNeural × 1,000 · an item enters only when BOTH its word and its example clip are new (16 partial items inside the range stay for a later wave) ·
       remaining after wave 14: Vocab 4,615 complete pairs = 9,230 clips (vc-food-259 … vc3-tech-100) + 191 partial items (191 single clips · first vc-home-26-ex) = 9,421 clips ·
       Places/C-food names 55 (global search only: Places 30 · C-food 25) · 13,933 site total (363 local + 13,570 B2).
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/chinese/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 363 clips) FIRST → B2 stream (this map · 13,570 clips)
     → smart zh-CN TTS (voice picker unchanged). Mirror of audio/b2_map.json (13,570 keys). ═══════════════
     +70 Rizz extension clips (2026-12-30 · rz-cute-11 … rz2-146 · same site voice · edge-tts · B2 malpop-audio/<prefix>audio/b2/). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/chinese/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "我叫大卫。": "pt-b-07-ex1",
    "这个叫什么？": "pt-b-07-ex2",
    "我要一个汉堡。": "pt-t-07-ex1",
    "我要一个袋子。": "pt-t-07-ex2",
    "看起来很好吃。": "pt-d-07-ex1",
    "这个主意听起来不错。": "pt-d-07-ex2",
    "我是韩国人。": "pt-b-08-ex1",
    "你是哪里人？": "pt-b-08-ex2",
    "来两杯奶茶。": "pt-t-08-ex1",
    "来一碗牛肉面。": "pt-t-08-ex2",
    "天气越来越热了。": "pt-d-08-ex1",
    "他中文说得越来越好。": "pt-d-08-ex2",
    "这是我的手机。": "pt-b-09-ex1",
    "那是你的包吗？": "pt-b-09-ex2",
    "可以拍照吗？": "pt-t-10-ex1",
    "可以打包吗？": "pt-t-10-ex2",
    "越吃越想吃。": "pt-d-09-ex1",
    "越早越好。": "pt-d-09-ex2",
    "那是老师的书。": "pt-b-11-ex1",
    "我的房间在二楼。": "pt-b-11-ex2",
    "坐这儿可以吗？": "pt-t-11-ex1",
    "用这个付可以吗？": "pt-t-11-ex2",
    "我一到就给你打电话。": "pt-d-10-ex1",
    "他一看就懂了。": "pt-d-10-ex2",
    "他是谁？": "pt-b-12-ex1",
    "你去哪儿？": "pt-b-12-ex2",
    "不要冰。": "pt-t-12-ex1",
    "不要葱，谢谢。": "pt-t-12-ex2",
    "我一边吃饭一边看电视。": "pt-d-11-ex1",
    "一边走一边聊吧。": "pt-d-11-ex2",
    "我在学校。": "pt-b-13-ex1",
    "他不在家。": "pt-b-13-ex2",
    "少放点盐。": "pt-t-13-ex1",
    "多放点辣。": "pt-t-13-ex2",
    "我吃饭的时候不看手机。": "pt-d-12-ex1",
    "小的时候我住在北京。": "pt-d-12-ex2",
    "你是第一次来中国吗？": "pt-b-14-ex1",
    "这是你的吗？": "pt-b-14-ex2",
    "这是什么？": "pt-t-14-ex1",
    "这个菜是什么？": "pt-t-14-ex2",
    "吃饭以前要洗手。": "pt-d-13-ex1",
    "下课以后我们去吧。": "pt-d-13-ex2",
    "这个菜很辣。": "pt-b-15-ex1",
    "今天很热。": "pt-b-15-ex2",
    "这个菜叫什么？": "pt-t-15-ex1",
    "这个水果叫什么？": "pt-t-15-ex2",
    "先洗手，然后吃饭。": "pt-d-14-ex1",
    "我先看看，然后决定。": "pt-d-14-ex2",
    "太贵了！": "pt-b-16-ex1",
    "今天太冷了。": "pt-b-16-ex2",
    "能便宜点儿吗？": "pt-t-17-ex1",
    "再便宜点儿吧。": "pt-t-17-ex2",
    "如果下雨，我们就不去。": "pt-d-15-ex1",
    "如果你不确定，就问我。": "pt-d-15-ex2",
    "我不饿。": "pt-b-17-ex1",
    "他不喝咖啡。": "pt-b-17-ex2",
    "可以试穿吗？": "pt-t-18-ex1",
    "可以试吃吗？": "pt-t-18-ex2",
    "虽然有点贵，但是很好吃。": "pt-d-16-ex1",
    "虽然很累，但是很开心。": "pt-d-16-ex2",
    "我会说一点中文。": "pt-b-18-ex1",
    "你会游泳吗？": "pt-b-18-ex2",
    "帮我拍张照，好吗？": "pt-t-19-ex1",
    "帮我叫一辆车。": "pt-t-19-ex2",
    "除了中文，我还学英语。": "pt-d-17-ex1",
    "除了周末，每天都上班。": "pt-d-17-ex2",
    "我能帮你。": "pt-b-19-ex1",
    "这里不能刷卡。": "pt-b-19-ex2",
    "我想换钱。": "pt-t-20-ex1",
    "我想预订一个房间。": "pt-t-20-ex2",
    "他就是我要找的人。": "pt-d-18-ex1",
    "我最喜欢的水果就是芒果。": "pt-d-18-ex2",
    "请坐。": "pt-b-21-ex1",
    "请等一下。": "pt-b-21-ex2",
    "餐厅在几楼？": "pt-t-21-ex1",
    "洗手间在几楼？": "pt-t-21-ex2",
    "我们走吧。": "pt-d-19-ex1",
    "你问问老师吧。": "pt-d-19-ex2",
    "我要一杯咖啡。": "pt-b-23-ex1",
    "给我两杯水。": "pt-b-23-ex2",
    "从这儿到酒店多远？": "pt-t-22-ex1",
    "从这儿到车站远不远？": "pt-t-22-ex2",
    "别说了。": "pt-d-20-ex1",
    "别担心了。": "pt-d-20-ex2",
    "现在几点？": "pt-b-24-ex1",
    "你有几个孩子？": "pt-b-24-ex2",
    "坐地铁2号线到人民广场。": "pt-t-23-ex1",
    "坐这趟车到火车站吗？": "pt-t-23-ex2",
    "快要下雨了。": "pt-d-21-ex1",
    "火车快要到了。": "pt-d-21-ex2",
    "你什么时候来？": "pt-b-25-ex1",
    "我们什么时候出发？": "pt-b-25-ex2",
    "在下一站换三号线。": "pt-t-24-ex1",
    "在哪儿换乘？": "pt-t-24-ex2",
    "他昨天才到。": "pt-d-22-ex1",
    "我才知道。": "pt-d-22-ex2",
    "这个怎么用？": "pt-b-26-ex1",
    "这个字怎么说？": "pt-b-26-ex2",
    "多久能到？": "pt-t-25-ex1",
    "走路到那儿多久？": "pt-t-25-ex2",
    "我已经吃过了。": "pt-d-23-ex1",
    "天已经黑了。": "pt-d-23-ex2",
    "你为什么学中文？": "pt-b-27-ex1",
    "为什么这么贵？": "pt-b-27-ex2",
    "几点开门？": "pt-t-26-ex1",
    "几点退房？": "pt-t-26-ex2",
    "我还没决定呢。": "pt-d-24-ex1",
    "他还没回来呢。": "pt-d-24-ex2",
    "因为下雨，所以我们不去了。": "pt-b-28-ex1",
    "因为我饿了，所以想吃饭。": "pt-b-28-ex2",
    "还有十分钟。": "pt-t-27-ex1",
    "还有两站就到了。": "pt-t-27-ex2",
    "我正在吃饭呢。": "pt-d-25-ex1",
    "他正在打电话。": "pt-d-25-ex2",
    "我和朋友去吃饭。": "pt-b-29-ex1",
    "我要咖啡和面包。": "pt-b-29-ex2",
    "需要半个小时。": "pt-t-28-ex1",
    "从这里到机场需要多久？": "pt-t-28-ex2",
    "门开着呢。": "pt-d-26-ex1",
    "他穿着一件红衬衫。": "pt-d-26-ex2",
    "我也是学生。": "pt-b-30-ex1",
    "我也想去。": "pt-b-30-ex2",
    "能帮我一下吗？": "pt-t-29-ex1",
    "能再给我一张纸吗？": "pt-t-29-ex2",
    "把门关上。": "pt-d-27-ex1",
    "把盐给我。": "pt-d-27-ex2",
    "我们都要水。": "pt-b-31-ex1",
    "这两个都很好吃。": "pt-b-31-ex2",
    "这个可以用吗？": "pt-t-30-ex1",
    "交通卡可以用吗？": "pt-t-30-ex2",
    "我的手机被偷了。": "pt-d-28-ex1",
    "杯子被他打破了。": "pt-d-28-ex2",
    "我还要一杯。": "pt-b-32-ex1",
    "他还在睡觉。": "pt-b-32-ex2",
    "用支付宝吧。": "pt-t-31-ex1",
    "我可以用现金。": "pt-t-31-ex2",
    "请把书递给我。": "pt-d-29-ex1",
    "这个还给你。": "pt-d-29-ex2",
    "我只要这个。": "pt-b-33-ex1",
    "我只待两天。": "pt-b-33-ex2",
    "请用中文说。": "pt-t-32-ex1",
    "这个用英文怎么说？": "pt-t-32-ex2",
    "让我看看。": "pt-d-30-ex1",
    "他让我等他。": "pt-d-30-ex2",
    "我有一点累。": "pt-b-34-ex1",
    "这个有点辣。": "pt-b-34-ex2",
    "附近有便利店吗？": "pt-t-33-ex1",
    "酒店有健身房吗？": "pt-t-33-ex2",
    "他对我说谢谢。": "pt-d-31-ex1",
    "别对别人说。": "pt-d-31-ex2",
    "等一下。": "pt-b-35-ex1",
    "我看一下。": "pt-b-35-ex2",
    "最近的药店在哪儿？": "pt-t-34-ex1",
    "最近的银行怎么走？": "pt-t-34-ex2",
    "我跟朋友一起去。": "pt-d-32-ex1",
    "我想跟你学中文。": "pt-d-32-ex2",
    "洗手间在哪儿？": "pt-b-36-ex1",
    "最近的地铁站在哪儿？": "pt-b-36-ex2",
    "到了叫我。": "pt-t-35-ex1",
    "到酒店叫我。": "pt-t-35-ex2",
    "我一会儿给你打电话。": "pt-d-33-ex1",
    "你给酒店打电话吧。": "pt-d-33-ex2",
    "对，是我。": "pt-b-37-ex1",
    "不是，他不是老师。": "pt-b-37-ex2",
    "我想去外滩。": "pt-t-36-ex1",
    "我想去这附近的地铁站。": "pt-t-36-ex2",
    "我对中国历史很感兴趣。": "pt-d-34-ex1",
    "你对什么感兴趣？": "pt-d-34-ex2",
    "我们明天见，好吗？": "pt-b-38-ex1",
    "一起去，好不好？": "pt-b-38-ex2",
    "我想买一张地图。": "pt-t-37-ex1",
    "我想买点感冒药。": "pt-t-37-ex2",
    "我觉得有点贵。": "pt-d-35-ex1",
    "你觉得怎么样？": "pt-d-35-ex2",
    "从这儿到机场多久？": "pt-b-39-ex1",
    "我从早上到晚上都在忙。": "pt-b-39-ex2",
    "我订了一个房间。": "pt-t-38-ex1",
    "我订了一张票。": "pt-t-38-ex2",
    "你是不是累了？": "pt-d-36-ex1",
    "这个是不是很贵？": "pt-d-36-ex2",
    "你去不去？": "pt-b-40-ex1",
    "这个好不好？": "pt-b-40-ex2",
    "这是我的护照。": "pt-t-39-ex1",
    "这是我的预订。": "pt-t-39-ex2",
    "要不要喝点什么？": "pt-d-37-ex1",
    "要不要一起去？": "pt-d-37-ex2",
    "我今年二十五岁。": "pt-b-44-ex1",
    "我儿子今年八岁。": "pt-b-44-ex2",
    "谢谢，不用了。": "pt-t-40-ex1",
    "袋子不用了，谢谢。": "pt-t-40-ex2",
    "你有没有去过成都？": "pt-d-38-ex1",
    "有没有吃过这个菜？": "pt-d-38-ex2",
    "你多大了？": "pt-b-45-ex1",
    "那个孩子多大了？": "pt-b-45-ex2",
    "到火车站还有几站？": "pt-t-44-ex1",
    "到人民广场还有几站？": "pt-t-44-ex2",
    "要是不行，就算了。": "pt-d-39-ex1",
    "要是你有空，就来我家吧。": "pt-d-39-ex2",
    "我买了两杯奶茶。": "pt-b-46-ex1",
    "他吃了一碗面。": "pt-b-46-ex2",
    "坐地铁要多久？": "pt-t-45-ex1",
    "坐高铁到北京要多久？": "pt-t-45-ex2",
    "都这么晚了。": "pt-d-40-ex1",
    "饭都吃完了。": "pt-d-40-ex2",
    "给我一杯水。": "pt-b-47-ex1",
    "他给了我一本书。": "pt-b-47-ex2",
    "请送我到这个地址。": "pt-t-46-ex1",
    "请送我到机场。": "pt-t-46-ex2",
    "如果不麻烦的话，请帮我订个车。": "pt-d-44-ex1",
    "如果不麻烦的话，能不能换一下？": "pt-d-44-ex2",
    "我很好，你呢？": "pt-b-48-ex1",
    "这个太贵了，那个呢？": "pt-b-48-ex2",
    "请帮我叫一辆车。": "pt-t-47-ex1",
    "请帮我换一下毛巾。": "pt-t-47-ex2",
    "要不要我帮你拿？": "pt-d-45-ex1",
    "要不要我陪你去？": "pt-d-45-ex2",
    "这个最好吃。": "pt-b-49-ex1",
    "我最喜欢中国的火锅。": "pt-b-49-ex2",
    "能不能便宜一点？": "pt-t-48-ex1",
    "能不能换一个房间？": "pt-t-48-ex2",
    "我帮你拿吧。": "pt-d-46-ex1",
    "我帮你拍照吧。": "pt-d-46-ex2",
    "这个比较贵。": "pt-b-50-ex1",
    "这家店比较安静。": "pt-b-50-ex2",
    "这里可以拍照吗？": "pt-t-49-ex1",
    "这里可以用现金吗？": "pt-t-49-ex2",
    "那就吃这个吧。": "pt-d-47-ex1",
    "那就明天去吧。": "pt-d-47-ex2",
    "这个比那个便宜。": "pt-b-51-ex1",
    "北京比上海冷。": "pt-b-51-ex2",
    "要买票吗？": "pt-t-50-ex1",
    "要换车吗？": "pt-t-50-ex2",
    "其实我不太饿。": "pt-d-48-ex1",
    "其实这个更便宜。": "pt-d-48-ex2",
    "这个包跟那个包一样。": "pt-b-52-ex1",
    "他跟我一样高。": "pt-b-52-ex2",
    "需要护照吗？": "pt-t-51-ex1",
    "需要预约吗？": "pt-t-51-ex2",
    "说实话，我觉得有点贵。": "pt-d-49-ex1",
    "说实话，我不太喜欢这个味道。": "pt-d-49-ex2",
    "我每天都喝咖啡。": "pt-b-53-ex1",
    "这里的每个人都很友好。": "pt-b-53-ex2",
    "还有房间吗？": "pt-t-52-ex1",
    "还有票吗？": "pt-t-52-ex2",
    "说不定明天会下雨。": "pt-d-50-ex1",
    "说不定他会来。": "pt-d-50-ex2",
    "有些菜很辣，有些不太辣。": "pt-b-54-ex1",
    "有些人喜欢早起，有些人不喜欢。": "pt-b-54-ex2",
    "这家店营业到几点？": "pt-t-53-ex1",
    "超市营业到几点？": "pt-t-53-ex2",
    "微辣。": "sv-food-05",
    "我吃素。": "sv-food-06",
    "有牛肉吗？": "sv-food-07",
    "我对花生过敏。": "sv-food-08",
    "请给我两碗米饭。": "sv-food-09",
    "买单。": "sv-food-11",
    "服务员！": "sv-food-12",
    "太咸了。": "sv-food-13",
    "这是猪肉吗？": "sv-food-14",
    "请给我筷子。": "sv-food-15",
    "再来一瓶水。": "sv-food-17",
    "这个怎么吃？": "sv-food-18",
    "请少放点盐。": "sv-food-19",
    "很好吃，谢谢！": "sv-food-20",
    "我要用交通卡。": "sv-taxi-06",
    "请问几号线？": "sv-taxi-07",
    "要在哪里换乘？": "sv-taxi-08",
    "我坐反方向了。": "sv-taxi-09",
    "这个出口出去吗？": "sv-taxi-10",
    "请在这里停车。": "sv-taxi-11",
    "请开慢一点。": "sv-taxi-12",
    "堵车吗？": "sv-taxi-14",
    "到机场大概多久？": "sv-taxi-15",
    "请帮我开一下后备箱。": "sv-taxi-16",
    "我在这里等车。": "sv-taxi-17",
    "这是去火车站的车吗？": "sv-taxi-18",
    "请问怎么叫出租车？": "sv-taxi-19",
    "我到了，谢谢。": "sv-taxi-20",
    "可以便宜一点吗？": "sv-shop-05",
    "有没有小一号的？": "sv-shop-07",
    "我可以试穿吗？": "sv-shop-08",
    "试衣间在哪儿？": "sv-shop-09",
    "这个有别的颜色吗？": "sv-shop-10",
    "我只要看看。": "sv-shop-11",
    "我要两个。": "sv-shop-12",
    "这个我不喜欢，谢谢。": "sv-shop-13",
    "可以退税吗？": "sv-shop-14",
    "请给我收据。": "sv-shop-15",
    "这个是真货吗？": "sv-shop-16",
    "可以退货吗？": "sv-shop-17",
    "有袋子吗？": "sv-shop-18",
    "能用现金吗？": "sv-shop-19",
    "请扫这个码。": "sv-shop-20",
    "有无线网吗？": "sv-hotel-06",
    "密码是多少？": "sv-hotel-07",
    "房间太吵了。": "sv-hotel-09",
    "空调不工作。": "sv-hotel-10",
    "可以换一个房间吗？": "sv-hotel-11",
    "可以加一张床吗？": "sv-hotel-12",
    "我叫一辆出租车。": "sv-hotel-13",
    "押金是多少？": "sv-hotel-14",
    "请给我房卡。": "sv-hotel-15",
    "早餐几点开始？": "sv-hotel-16",
    "可以延迟退房吗？": "sv-hotel-17",
    "这是几楼？": "sv-hotel-18",
    "电梯在哪儿？": "sv-hotel-19",
    "谢谢你们的帮助。": "sv-hotel-20",
    "我要热的。": "sv-cafe-05",
    "一杯美式咖啡。": "sv-cafe-06",
    "一杯拿铁。": "sv-cafe-07",
    "可以少糖吗？": "sv-cafe-08",
    "加珍珠。": "sv-cafe-09",
    "大杯，谢谢。": "sv-cafe-10",
    "有热的吗？": "sv-cafe-11",
    "可以在这里喝吗？": "sv-cafe-12",
    "带走。": "sv-cafe-13",
    "多少钱一杯？": "sv-cafe-14",
    "可以扫码点单吗？": "sv-cafe-15",
    "不要太甜。": "sv-cafe-16",
    "珍珠要软一点。": "sv-cafe-17",
    "请给我吸管。": "sv-cafe-18",
    "可以加冰块吗？": "sv-cafe-19",
    "谢谢，很好喝！": "sv-cafe-20",
    "我不太会说中文。": "sv-emg-05",
    "请说慢一点。": "sv-emg-06",
    "你能再说一遍吗？": "sv-emg-07",
    "我明白了。": "sv-emg-08",
    "请帮我一下。": "sv-emg-09",
    "救命！": "sv-emg-11",
    "请叫医生。": "sv-emg-12",
    "请叫警察。": "sv-emg-13",
    "我生病了。": "sv-emg-14",
    "我迷路了。": "sv-emg-15",
    "我的手机丢了。": "sv-emg-16",
    "我的护照不见了。": "sv-emg-17",
    "医院在哪儿？": "sv-emg-18",
    "我要打紧急电话。": "sv-emg-19",
    "再见，一路平安！": "sv-emg-20",
    "不要香菜。": "sv2-food-03",
    "我对海鲜过敏。": "sv2-food-04",
    "我对芝麻过敏。": "sv2-food-05",
    "有清汤吗？": "sv2-food-06",
    "我不吃葱。": "sv2-food-07",
    "有素食的锅底吗？": "sv2-food-08",
    "少放点油。": "sv2-food-09",
    "不要放味精。": "sv2-food-10",
    "我忌口，不吃牛肉。": "sv2-food-11",
    "这个是什么肉？": "sv2-food-12",
    "有没有不辣的？": "sv2-food-13",
    "请给我围裙。": "sv2-food-14",
    "请给我一个小碗。": "sv2-food-15",
    "这是蘸料吗？": "sv2-food-16",
    "有儿童座椅吗？": "sv2-food-17",
    "我们等位要多久？": "sv2-food-18",
    "可以用手机点菜吗？": "sv2-food-19",
    "请把这些涮一下。": "sv2-food-20",
    "师傅，我在这个门口。": "sv2-taxi-03",
    "尾号是多少？": "sv2-taxi-04",
    "我要去高铁站。": "sv2-taxi-05",
    "我的高铁几点开？": "sv2-taxi-06",
    "这趟车是去北京的吗？": "sv2-taxi-07",
    "我在哪个检票口？": "sv2-taxi-08",
    "请帮我取票。": "sv2-taxi-09",
    "用护照可以进站吗？": "sv2-taxi-10",
    "我的座位靠窗。": "sv2-taxi-11",
    "请问这是几号车厢？": "sv2-taxi-12",
    "我要中转，怎么走？": "sv2-taxi-13",
    "可以帮我叫辆车吗？": "sv2-taxi-14",
    "请用导航。": "sv2-taxi-15",
    "是按表收费吗？": "sv2-taxi-16",
    "请给我发票。": "sv2-taxi-17",
    "我要改一下下车地点。": "sv2-taxi-18",
    "可以扫码进地铁吗？": "sv2-taxi-19",
    "请问末班车是几点？": "sv2-taxi-20",
    "我扫你还是你扫我？": "sv2-shop-03",
    "收款码在哪里？": "sv2-shop-04",
    "可以找零钱吗？": "sv2-shop-05",
    "我只带了现金。": "sv2-shop-06",
    "老板，便宜点吧！": "sv2-shop-07",
    "三件多少钱？": "sv2-shop-08",
    "有快递柜吗？": "sv2-shop-09",
    "我来取快递。": "sv2-shop-10",
    "取件码是多少？": "sv2-shop-11",
    "这是我在淘宝买的。": "sv2-shop-12",
    "我想退这个包裹。": "sv2-shop-13",
    "可以检查一下吗？": "sv2-shop-14",
    "袋子多少钱？": "sv2-shop-15",
    "可以分开付款吗？": "sv2-shop-16",
    "红包可以用吗？": "sv2-shop-17",
    "这个小程序有优惠吗？": "sv2-shop-18",
    "优惠券在哪里领？": "sv2-shop-19",
    "请帮我开发票。": "sv2-shop-20",
    "可以免押吗？": "sv2-hotel-03",
    "我想延迟到两点退房。": "sv2-hotel-04",
    "延迟退房要加钱吗？": "sv2-hotel-05",
    "我想续住一晚。": "sv2-hotel-06",
    "我的房间可以帮忙打扫吗？": "sv2-hotel-07",
    "可以帮我寄存行李到下午吗？": "sv2-hotel-08",
    "寄存行李要收费吗？": "sv2-hotel-09",
    "有叫醒服务吗？": "sv2-hotel-10",
    "可以叫个外卖吗？": "sv2-hotel-11",
    "我的房卡消磁了。": "sv2-hotel-12",
    "房间没有热水。": "sv2-hotel-13",
    "有无烟房吗？": "sv2-hotel-14",
    "可以加枕头吗？": "sv2-hotel-15",
    "可以换到安静一点的房间吗？": "sv2-hotel-16",
    "我要提前退房。": "sv2-hotel-17",
    "请帮我搬一下行李。": "sv2-hotel-18",
    "酒店可以代收快递吗？": "sv2-hotel-19",
    "前台在几楼？": "sv2-hotel-20",
    "常温。": "sv2-cafe-03",
    "冰块分开放。": "sv2-cafe-04",
    "加椰果。": "sv2-cafe-05",
    "加燕麦。": "sv2-cafe-06",
    "换成燕麦奶。": "sv2-cafe-07",
    "加一份浓缩。": "sv2-cafe-08",
    "我要中杯。": "sv2-cafe-09",
    "给我一个杯套，谢谢。": "sv2-cafe-10",
    "可以分开装吗？": "sv2-cafe-11",
    "我是12号。": "sv2-cafe-12",
    "请给我纸巾。": "sv2-cafe-13",
    "有插座吗？": "sv2-cafe-14",
    "这里可以坐吗？": "sv2-cafe-15",
    "我要在这里喝。": "sv2-cafe-16",
    "有咖啡豆卖吗？": "sv2-cafe-17",
    "帮忙加一点奶。": "sv2-cafe-18",
    "这个太苦了。": "sv2-cafe-19",
    "今天有什么推荐？": "sv2-cafe-20",
    "我发烧了。": "sv2-emg-03",
    "有退烧药吗？": "sv2-emg-04",
    "有止痛药吗？": "sv2-emg-05",
    "我拉肚子了。": "sv2-emg-06",
    "我过敏了。": "sv2-emg-07",
    "需要处方吗？": "sv2-emg-08",
    "一天吃几次？": "sv2-emg-09",
    "一次吃几粒？": "sv2-emg-10",
    "这个药会让人困吗？": "sv2-emg-11",
    "急诊在哪儿？": "sv2-emg-12",
    "我需要挂号。": "sv2-emg-13",
    "我是外国人，没有医保。": "sv2-emg-14",
    "附近有医院吗？": "sv2-emg-15",
    "我对青霉素过敏。": "sv2-emg-16",
    "我的钱包丢了。": "sv2-emg-17",
    "我要报案。": "sv2-emg-18",
    "我需要翻译。": "sv2-emg-19",
    "请给我创可贴。": "sv2-emg-20",
    "我在美团上点餐。": "sv3-food-01",
    "可以送到酒店前台吗？": "sv3-food-02",
    "我的外卖到哪儿了？": "sv3-food-03",
    "请放门口，谢谢。": "sv3-food-04",
    "我要加一份米饭。": "sv3-food-05",
    "这个可以做成微辣吗？": "sv3-food-06",
    "请给我两双一次性筷子。": "sv3-food-07",
    "有冰镇饮料吗？": "sv3-food-08",
    "我要半份。": "sv3-food-09",
    "麻烦帮我热一下。": "sv3-food-10",
    "我在滴滴上叫了车。": "sv3-taxi-01",
    "司机还有几分钟到？": "sv3-taxi-02",
    "我穿白色外套，在门口等您。": "sv3-taxi-03",
    "您的车牌号是多少？": "sv3-taxi-04",
    "可以在前面路口掉头吗？": "sv3-taxi-05",
    "请走最快的那条路。": "sv3-taxi-06",
    "在这边停就可以了。": "sv3-taxi-07",
    "我忘了拿行李。": "sv3-taxi-08",
    "可以开一下空调吗？": "sv3-taxi-09",
    "谢谢，路上小心。": "sv3-taxi-10",
    "我的微信钱包里没钱了。": "sv3-shop-01",
    "可以用外国信用卡绑定吗？": "sv3-shop-02",
    "付款失败了，能再试一次吗？": "sv3-shop-03",
    "请扫我的付款码。": "sv3-shop-04",
    "这个码可以扫吗？": "sv3-shop-05",
    "有现金折扣吗？": "sv3-shop-06",
    "我付了两次。": "sv3-shop-07",
    "可以开发票吗？": "sv3-shop-08",
    "这个可以讲价吗？": "sv3-shop-09",
    "我可以用人民币现金吗？": "sv3-shop-10",
    "我的房间还没有打扫。": "sv3-hotel-01",
    "可以再加一瓶水吗？": "sv3-hotel-02",
    "早餐在哪里吃？": "sv3-hotel-03",
    "我的房卡打不开门。": "sv3-hotel-04",
    "可以帮我叫一辆车去机场吗？": "sv3-hotel-05",
    "可以帮我保管一下护照吗？": "sv3-hotel-06",
    "请问有转换插头吗？": "sv3-hotel-07",
    "退房后可以寄存行李吗？": "sv3-hotel-08",
    "空调声音太大。": "sv3-hotel-09",
    "早餐包含在内吗？": "sv3-hotel-10",
    "我要一杯手冲咖啡。": "sv3-cafe-01",
    "哪个位置有插座？": "sv3-cafe-02",
    "可以少放点冰块吗？": "sv3-cafe-03",
    "我要热的，不要冰的。": "sv3-cafe-04",
    "可以帮忙加热牛奶吗？": "sv3-cafe-05",
    "这里的招牌是什么？": "sv3-cafe-06",
    "可以改成燕麦奶吗？": "sv3-cafe-07",
    "我要大杯，少糖。": "sv3-cafe-08",
    "可以帮我装袋吗？": "sv3-cafe-09",
    "可以续杯吗？": "sv3-cafe-10",
    "我的孩子走丢了。": "sv3-emg-01",
    "我被人骗了。": "sv3-emg-02",
    "请帮我叫救护车。": "sv3-emg-03",
    "我的朋友突然晕倒了。": "sv3-emg-04",
    "真好吃啊！": "pt-b-55-ex1",
    "这里的风景真美啊！": "pt-b-55-ex2",
    "先取票，再安检。": "pt-t-54-ex1",
    "先吃饭，再逛街吧。": "pt-t-54-ex2",
    "千万别忘了带护照。": "pt-d-51-ex1",
    "千万别走错了。": "pt-d-51-ex2",
    "这首歌很好听。": "pt-b-56-ex1",
    "这个电影很好看。": "pt-b-56-ex2",
    "在哪里取票？": "pt-t-55-ex1",
    "在哪里买地铁票？": "pt-t-55-ex2",
    "最好提前预约。": "pt-d-52-ex1",
    "最好早点去。": "pt-d-52-ex2",
    "从这儿到机场多远？": "pt-b-57-ex1",
    "你学中文多久了？": "pt-b-57-ex2",
    "这张卡怎么用？": "pt-t-56-ex1",
    "这个洗衣机怎么用？": "pt-t-56-ex2",
    "只要有时间，我就去。": "pt-d-53-ex1",
    "只要不太贵，就可以。": "pt-d-53-ex2",
    "我昨天睡了八个小时。": "pt-b-58-ex1",
    "我在这儿住三天。": "pt-b-58-ex2",
    "我是来旅游的。": "pt-t-58-ex1",
    "我是来出差的。": "pt-t-58-ex2",
    "既然来了，就好好玩吧。": "pt-d-54-ex1",
    "既然下雨了，就不去了。": "pt-d-54-ex2",
    "今天十二月二十八号。": "pt-b-59-ex1",
    "我的生日是十月四号。": "pt-b-59-ex2",
    "我忘了带护照。": "pt-t-59-ex1",
    "他忘了带钱包。": "pt-t-59-ex2",
    "不管多贵，我都买。": "pt-d-55-ex1",
    "不管几点，我都等你。": "pt-d-55-ex2",
    "这家店又便宜又好吃。": "pt-b-60-ex1",
    "外面又冷又下雨。": "pt-b-60-ex2",
    "我的票丢了。": "pt-t-60-ex1",
    "我的伞丢了。": "pt-t-60-ex2",
    "为了吃火锅，我们去了成都。": "pt-d-56-ex1",
    "为了方便，我买了一辆车。": "pt-d-56-ex2",
    "今天星期几？": "pt-b-67-ex1",
    "明天星期五。": "pt-b-67-ex2",
    "请停在这里。": "pt-t-67-ex1",
    "请停在路口。": "pt-t-67-ex2",
    "我是在网上买的。": "pt-d-57-ex1",
    "他是昨天来的。": "pt-d-57-ex2",
    "今天几月几号？": "pt-b-68-ex1",
    "十月四号。": "pt-b-68-ex2",
    "请带我去这家酒店。": "pt-t-68-ex1",
    "请带我去这个地址。": "pt-t-68-ex2",
    "这个看起来不错。": "pt-d-58-ex1",
    "这个吃起来很香。": "pt-d-58-ex2",
    "来了二十多个人。": "pt-b-69-ex1",
    "我买了三斤多苹果。": "pt-b-69-ex2",
    "请帮我叫辆出租车。": "pt-t-69-ex1",
    "请帮我叫个医生。": "pt-t-69-ex2",
    "说起来，我还真有点饿。": "pt-d-59-ex1",
    "说起来，我认识那个人。": "pt-d-59-ex2",
    "昨天的票还有吗？": "pt-b-70-ex1",
    "明天的会议改到下午了。": "pt-b-70-ex2",
    "我要靠窗的座位。": "pt-t-70-ex1",
    "我要靠过道的座位。": "pt-t-70-ex2",
    "这件事拜托你了。": "pt-d-60-ex1",
    "拜托你了，帮帮我吧。": "pt-d-60-ex2",
    "我们十点左右到。": "pt-b-71-ex1",
    "三点左右人最多。": "pt-b-71-ex2",
    "这班车几点开？": "pt-t-71-ex1",
    "下一班高铁几点开？": "pt-t-71-ex2",
    "听说这家店很好吃。": "pt-d-67-ex1",
    "听说他辞职了。": "pt-d-67-ex2",
    "从明天开始。": "pt-b-72-ex1",
    "商店从九点开始营业。": "pt-b-72-ex2",
    "在哪儿取票？": "pt-t-72-ex1",
    "高铁票在哪儿取？": "pt-t-72-ex2",
    "看来要下雨了。": "pt-d-68-ex1",
    "看来他不来了。": "pt-d-68-ex2",
    "三点以后我有空。": "pt-b-73-ex1",
    "十点以前必须到。": "pt-b-73-ex2",
    "怎么退票？": "pt-t-73-ex1",
    "退票要手续费吗？": "pt-t-73-ex2",
    "怪不得你迟到了。": "pt-d-69-ex1",
    "怪不得这么便宜。": "pt-d-69-ex2",
    "我们在饭店吃饭。": "pt-b-74-ex1",
    "他在图书馆学习。": "pt-b-74-ex2",
    "飞机晚点了吗？": "pt-t-74-ex1",
    "火车晚点了一个小时。": "pt-t-74-ex2",
    "反正我不去。": "pt-d-70-ex1",
    "反正明天再说吧。": "pt-d-70-ex2",
    "我和朋友一起吃饭。": "pt-b-75-ex1",
    "和同事一起加班。": "pt-b-75-ex2",
    "我要一间双人房。": "pt-t-75-ex1",
    "我要一间单人间。": "pt-t-75-ex2",
    "总之，谢谢你。": "pt-d-71-ex1",
    "总之，先吃饭再说。": "pt-d-71-ex2",
    "请老师看一下。": "pt-b-76-ex1",
    "请服务员帮个忙。": "pt-b-76-ex2",
    "有空房间吗？": "pt-t-76-ex1",
    "今晚有空房间吗？": "pt-t-76-ex2",
    "比如这个就很好。": "pt-d-72-ex1",
    "比如咖啡、茶都可以。": "pt-d-72-ex2",
    "叫他来一下。": "pt-b-77-ex1",
    "叫我起床。": "pt-b-77-ex2",
    "可以换一间房吗？": "pt-t-78-ex1",
    "可以换一间安静的吗？": "pt-t-78-ex2",
    "差不多到了。": "pt-d-73-ex1",
    "味道差不多。": "pt-d-73-ex2",
    "他什么都吃。": "pt-b-78-ex1",
    "我什么都不知道。": "pt-b-78-ex2",
    "请给我两份菜单。": "pt-t-80-ex1",
    "请给我三份饺子。": "pt-t-80-ex2",
    "差一点迟到。": "pt-d-74-ex1",
    "差一点摔倒。": "pt-d-74-ex2",
    "谁都知道这件事。": "pt-b-79-ex1",
    "谁都可以参加。": "pt-b-79-ex2",
    "可以少放点盐吗？": "pt-t-82-ex1",
    "可以少放点辣椒吗？": "pt-t-82-ex2",
    "非去不可。": "pt-d-75-ex1",
    "非做完不可。": "pt-d-75-ex2",
    "我哪儿都想去。": "pt-b-80-ex1",
    "周末哪儿也不去。": "pt-b-80-ex2",
    "在这儿吃。": "pt-t-83-ex1",
    "打包带走，谢谢。": "pt-t-83-ex2",
    "只好打车了。": "pt-d-76-ex1",
    "只好等明天了。": "pt-d-76-ex2",
    "买一点儿水果。": "pt-b-81-ex1",
    "加一点儿糖。": "pt-b-81-ex2",
    "可以扫码吗？": "pt-t-84-ex1",
    "可以扫码点菜吗？": "pt-t-84-ex2",
    "我不得不去。": "pt-d-77-ex1",
    "不得不加班。": "pt-d-77-ex2",
    "再说一遍。": "pt-b-82-ex1",
    "再等五分钟。": "pt-b-82-ex2",
    "微信还是支付宝？": "pt-t-85-ex1",
    "我微信付。": "pt-t-85-ex2",
    "忍不住笑了。": "pt-d-78-ex1",
    "忍不住哭了。": "pt-d-78-ex2",
    "又下雨了。": "pt-b-83-ex1",
    "你又迟到了。": "pt-b-83-ex2",
    "可以借个充电宝吗？": "pt-t-86-ex1",
    "可以借把伞吗？": "pt-t-86-ex2",
    "幸亏带伞了。": "pt-d-79-ex1",
    "幸亏你提醒我。": "pt-d-79-ex2",
    "我还要一杯水。": "pt-b-84-ex1",
    "还要别的吗？": "pt-b-84-ex2",
    "有大一号的吗？": "pt-t-87-ex1",
    "有小号的吗？": "pt-t-87-ex2",
    "多亏你帮忙。": "pt-d-80-ex1",
    "多亏大家支持。": "pt-d-80-ex2",
    "不用谢。": "pt-b-85-ex1",
    "不用找了。": "pt-b-85-ex2",
    "这件太小，有大一点的吗？": "pt-t-88-ex1",
    "这件太大，有小一点的吗？": "pt-t-88-ex2",
    "顺便买点水果。": "pt-d-81-ex1",
    "顺便问一下。": "pt-d-81-ex2",
    "别客气。": "pt-b-86-ex1",
    "别担心。": "pt-b-86-ex2",
    "买两个能便宜吗？": "pt-t-89-ex1",
    "买五个能便宜吗？": "pt-t-89-ex2",
    "特意来看你。": "pt-d-82-ex1",
    "特意给你买的。": "pt-d-82-ex2",
    "多喝水。": "pt-b-87-ex1",
    "少吃辣。": "pt-b-87-ex2",
    "可以帮我拍张照吗？": "pt-t-90-ex1",
    "可以帮我订个房间吗？": "pt-t-90-ex2",
    "居然下雨了。": "pt-d-83-ex1",
    "他居然不知道。": "pt-d-83-ex2",
    "快走吧。": "pt-b-88-ex1",
    "快吃吧，要凉了。": "pt-b-88-ex2",
    "麻烦您再说一遍。": "pt-t-91-ex1",
    "麻烦您快点。": "pt-t-91-ex2",
    "你到底去不去？": "pt-d-84-ex1",
    "到底怎么回事？": "pt-d-84-ex2",
    "好吃极了。": "pt-b-89-ex1",
    "今天热极了。": "pt-b-89-ex2",
    "请稍等，我查一下。": "pt-t-92-ex1",
    "请稍等，我问问。": "pt-t-92-ex2",
    "难道你不去吗？": "pt-d-85-ex1",
    "难道你不知道？": "pt-d-85-ex2",
    "累死了。": "pt-b-90-ex1",
    "饿死了，快吃吧。": "pt-b-90-ex2",
    "不好意思，我坐过站了。": "pt-t-93-ex1",
    "我坐过站了，怎么办？": "pt-t-93-ex2",
    "干脆打车吧。": "pt-d-86-ex1",
    "干脆明天去吧。": "pt-d-86-ex2",
    "真的好吃。": "pt-b-91-ex1",
    "我真的不知道。": "pt-b-91-ex2",
    "下车要刷卡吗？": "pt-t-94-ex1",
    "下车要付钱吗？": "pt-t-94-ex2",
    "与其打车，不如坐地铁。": "pt-d-87-ex1",
    "与其等，不如先去看看。": "pt-d-87-ex2",
    "一定要来。": "pt-b-92-ex1",
    "一定按时吃药。": "pt-b-92-ex2",
    "我住在附近。": "pt-t-95-ex1",
    "我住在这家酒店。": "pt-t-95-ex2",
    "宁可走路也不坐车。": "pt-d-88-ex1",
    "宁可少赚也不骗人。": "pt-d-88-ex2",
    "他可能不来了。": "pt-b-93-ex1",
    "可能要下雨。": "pt-b-93-ex2",
    "我想打车去机场。": "pt-t-96-ex1",
    "我想打车去酒店。": "pt-t-96-ex2",
    "哪怕下雨也去。": "pt-d-89-ex1",
    "哪怕再累也要做完。": "pt-d-89-ex2",
    "大概三点。": "pt-b-94-ex1",
    "大概要一个小时。": "pt-b-94-ex2",
    "明天几点出发？": "pt-t-97-ex1",
    "早上八点出发。": "pt-t-97-ex2",
    "即使忙也要吃饭。": "pt-d-90-ex1",
    "即使错了也没关系。": "pt-d-90-ex2",
    "下雨了，所以我不去了。": "pt-b-95-ex1",
    "太贵了，所以我没买。": "pt-b-95-ex2",
    "车上能刷卡吗？": "pt-t-98-ex1",
    "车上能吃东西吗？": "pt-t-98-ex2",
    "只有周末才有空。": "pt-d-91-ex1",
    "只有努力才能成功。": "pt-d-91-ex2",
    "很好吃，但是有点贵。": "pt-b-96-ex1",
    "我想去，但是没时间。": "pt-b-96-ex2",
    "我要投诉，房间太吵了。": "pt-t-99-ex1",
    "我要投诉，这个不能用。": "pt-t-99-ex2",
    "这并不是问题。": "pt-d-92-ex1",
    "并不是这样。": "pt-d-92-ex2",
    "便宜，而且很好吃。": "pt-b-97-ex1",
    "我会说中文，而且也会写。": "pt-b-97-ex2",
    "可以给我一张收据吗？": "pt-t-100-ex1",
    "可以给我一双筷子吗？": "pt-t-100-ex2",
    "我并没有生气。": "pt-d-93-ex1",
    "并没有下雨。": "pt-d-93-ex2",
    "茶或者咖啡都行。": "pt-b-98-ex1",
    "明天或者后天去。": "pt-b-98-ex2",
    "我听不懂。": "pt-t-107-ex1",
    "这个字我看不懂。": "pt-t-107-ex2",
    "只是说说而已。": "pt-d-94-ex1",
    "只是开个玩笑而已。": "pt-d-94-ex2",
    "你喝茶还是咖啡？": "pt-b-99-ex1",
    "今天去还是明天去？": "pt-b-99-ex2",
    "这是什么意思？": "pt-t-108-ex1",
    "抱歉，我也说不好。": "pt-t-108-ex2",
    "算了，下次吧。": "pt-d-95-ex1",
    "算了，我自己来。": "pt-d-95-ex2",
    "这个不太贵。": "pt-b-100-ex1",
    "我中文不太流利。": "pt-b-100-ex2",
    "这个用中文怎么说？": "pt-t-109-ex1",
    "这个用英语怎么说？": "pt-t-109-ex2",
    "老实说，我不太喜欢。": "pt-d-96-ex1",
    "老实说，有点贵。": "pt-d-96-ex2",
    "请到第三个路口拐弯。": "pt-b-107-ex1",
    "这是第二本书。": "pt-b-107-ex2",
    "我在找这个地址。": "pt-t-110-ex1",
    "我在找地铁站。": "pt-t-110-ex2",
    "不瞒你说，我忘了。": "pt-d-97-ex1",
    "不瞒你说，我有点紧张。": "pt-d-97-ex2",
    "我住五楼。": "pt-b-108-ex1",
    "洗手间在三楼。": "pt-b-108-ex2",
    "请去这个地址。": "pt-t-111-ex1",
    "请去人民广场。": "pt-t-111-ex2",
    "放心，我说到做到。": "pt-d-98-ex1",
    "他向来说到做到。": "pt-d-98-ex2",
    "今天几号？": "pt-b-109-ex1",
    "我住十二号。": "pt-b-109-ex2",
    "能等一下吗？": "pt-t-112-ex1",
    "我马上回来。": "pt-t-112-ex2",
    "一言为定，明天见！": "pt-d-99-ex1",
    "一言为定，不许反悔。": "pt-d-99-ex2",
    "半杯就够了。": "pt-b-110-ex1",
    "等了半个小时。": "pt-b-110-ex2",
    "剩下的不用找了。": "pt-t-113-ex1",
    "谢谢师傅。": "pt-t-113-ex2",
    "没问题，包在我身上。": "pt-d-100-ex1",
    "这事包在我身上。": "pt-d-100-ex2",
    "我要去超市。": "pt-b-111-ex1",
    "你要吃什么？": "pt-b-111-ex2",
    "我的卡用不了。": "pt-t-115-ex1",
    "这个密码用不了。": "pt-t-115-ex2",
    "关于合同的事，我们再谈谈。": "pt-d-107-ex1",
    "关于明天的事，我晚点回复你。": "pt-d-107-ex2",
    "我喜欢吃辣。": "pt-b-112-ex1",
    "她喜欢看电影。": "pt-b-112-ex2",
    "空调坏了。": "pt-t-116-ex1",
    "这个电梯坏了。": "pt-t-116-ex2",
    "收到您的邮件了。": "pt-d-108-ex1",
    "收到您的消息了，谢谢。": "pt-d-108-ex2",
    "我爱吃甜食。": "pt-b-113-ex1",
    "弟弟爱玩游戏。": "pt-b-113-ex2",
    "这个免税吗？": "pt-t-117-ex1",
    "可以办退税吗？": "pt-t-117-ex2",
    "请查收附件。": "pt-d-109-ex1",
    "请查收合同，谢谢。": "pt-d-109-ex2",
    "我不怕辣。": "pt-b-114-ex1",
    "他怕一个人在家。": "pt-b-114-ex2",
    "这个太贵了。": "pt-t-118-ex1",
    "酒店太远了。": "pt-t-118-ex2",
    "请尽快回复。": "pt-d-110-ex1",
    "请尽快处理。": "pt-d-110-ex2",
    "我知道他住哪儿。": "pt-b-115-ex1",
    "你知道附近有超市吗？": "pt-b-115-ex2",
    "我要了。": "pt-t-119-ex1",
    "好的，给您包起来。": "pt-t-119-ex2",
    "如有问题，请告诉我。": "pt-d-111-ex1",
    "如有问题，请随时联系我。": "pt-d-111-ex2",
    "我忘了带伞。": "pt-b-116-ex1",
    "他忘了关门。": "pt-b-116-ex2",
    "不要这个，要那个。": "pt-t-120-ex1",
    "不要红色的，要蓝色的。": "pt-t-120-ex2",
    "感谢您的支持。": "pt-d-112-ex1",
    "感谢您的耐心等待。": "pt-d-112-ex2",
    "开始下雨了。": "pt-b-117-ex1",
    "我们九点开始工作。": "pt-b-117-ex2",
    "包子要三个。": "pt-t-121-ex1",
    "矿泉水要两瓶。": "pt-t-121-ex2",
    "非常抱歉，给您带来不便。": "pt-d-113-ex1",
    "非常抱歉，我迟到了。": "pt-d-113-ex2",
    "我打算明天去上海。": "pt-b-118-ex1",
    "你打算学什么？": "pt-b-118-ex2",
    "这件衣服能退吗？": "pt-t-122-ex1",
    "门票能退吗？": "pt-t-122-ex2",
    "给您添麻烦了，真不好意思。": "pt-d-114-ex1",
    "一路麻烦您了，谢谢。": "pt-d-114-ex2",
    "我准备出发了。": "pt-b-119-ex1",
    "她准备做蛋糕。": "pt-b-119-ex2",
    "我有会员卡。": "pt-t-123-ex1",
    "我有学生证。": "pt-t-123-ex2",
    "我这边已经确认好了。": "pt-d-115-ex1",
    "我这边没问题。": "pt-d-115-ex2",
    "老师教我们中文。": "pt-b-120-ex1",
    "你教我怎么做。": "pt-b-120-ex2",
    "我在网上订的。": "pt-t-124-ex1",
    "在携程上订的。": "pt-t-124-ex2",
    "我们这边会尽快处理。": "pt-d-116-ex1",
    "我们这边再确认一下。": "pt-d-116-ex2",
    "我问一下服务员。": "pt-b-121-ex1",
    "我想问你一个问题。": "pt-b-121-ex2",
    "行李能放这儿吗？": "pt-t-125-ex1",
    "这个能带上飞机吗？": "pt-t-125-ex2",
    "按照计划进行。": "pt-d-117-ex1",
    "按照合同执行。": "pt-d-117-ex2",
    "请告诉我地址。": "pt-b-122-ex1",
    "我告诉你一个好消息。": "pt-b-122-ex2",
    "早餐是几点？": "pt-t-126-ex1",
    "退房是几点？": "pt-t-126-ex2",
    "关于价格，我们再商量一下。": "pt-d-118-ex1",
    "关于这个问题，我们会认真处理。": "pt-d-118-ex2",
    "我给妈妈买了围巾。": "pt-b-123-ex1",
    "他给孩子买了一个书包。": "pt-b-123-ex2",
    "可以打扫一下房间吗？": "pt-t-127-ex1",
    "可以打扫一下桌子吗？": "pt-t-127-ex2",
    "在这之前，请先填表。": "pt-d-119-ex1",
    "在这之前，我们需要确认一下。": "pt-d-119-ex2",
    "请帮我提一下行李。": "pt-b-124-ex1",
    "他帮我修了自行车。": "pt-b-124-ex2",
    "行李能存到下午吗？": "pt-t-128-ex1",
    "箱子能存到六点吗？": "pt-t-128-ex2",
    "到时候联系你。": "pt-d-120-ex1",
    "到时候叫我。": "pt-d-120-ex2",
    "他送了她一束花。": "pt-b-125-ex1",
    "我送你一件小礼物。": "pt-b-125-ex2",
    "能帮我们拍张照吗？": "pt-t-129-ex1",
    "能帮我们叫辆车吗？": "pt-t-129-ex2",
    "如果明天可以的话，我们就定下来。": "pt-d-121-ex1",
    "如果可以的话，请帮我留一份。": "pt-d-121-ex2",
    "借我一支笔好吗？": "pt-b-126-ex1",
    "他借了我一本书。": "pt-b-126-ex2",
    "出口往哪边走？": "pt-t-130-ex1",
    "检票口往哪边走？": "pt-t-130-ex2",
    "您看这样安排怎么样？": "pt-d-122-ex1",
    "您看周五可以吗？": "pt-d-122-ex2",
    "我花一百块买了这个。": "pt-b-127-ex1",
    "他花了很多钱买手机。": "pt-b-127-ex2",
    "火车站离这儿有多远？": "pt-t-131-ex1",
    "长城离这儿有多远？": "pt-t-131-ex2",
    "您觉得这个价格怎么样？": "pt-d-123-ex1",
    "您觉得这个方案怎么样？": "pt-d-123-ex2",
    "我从网上买的。": "pt-b-128-ex1",
    "他从那家店买了水果。": "pt-b-128-ex2",
    "这是去上海的高铁站台吗？": "pt-t-132-ex1",
    "这是几号站台？": "pt-t-132-ex2",
    "我想请教一下这个问题。": "pt-d-124-ex1",
    "我想请教一下您的意见。": "pt-d-124-ex2",
    "周末在家休息。": "pt-b-129-ex1",
    "今天我们就在家吃吧。": "pt-b-129-ex2",
    "走哪个出口换乘？": "pt-t-133-ex1",
    "走哪个出口打车？": "pt-t-133-ex2",
    "请问您贵姓？": "pt-d-125-ex1",
    "我姓王。": "pt-d-125-ex2",
    "这里很热闹。": "pt-b-130-ex1",
    "这家店很干净。": "pt-b-130-ex2",
    "走路能到吗？": "pt-t-134-ex1",
    "走路要多久？": "pt-t-134-ex2",
    "我姓李。": "pt-d-126-ex1",
    "我姓金，叫金明。": "pt-d-126-ex2",
    "家里没有牛奶了。": "pt-b-131-ex1",
    "已经没有位子了。": "pt-b-131-ex2",
    "我五分钟到。": "pt-t-135-ex1",
    "我十点到。": "pt-t-135-ex2",
    "怎么称呼您？": "pt-d-127-ex1",
    "叫我小王就行。": "pt-d-127-ex2",
    "学校有三个食堂。": "pt-b-132-ex1",
    "公园里有很多人。": "pt-b-132-ex2",
    "能来接我吗？": "pt-t-136-ex1",
    "我在出口等你。": "pt-t-136-ex2",
    "我是星河科技的小李。": "pt-d-128-ex1",
    "我是市场部的小王。": "pt-d-128-ex2",
    "你孩子几岁了？": "pt-b-133-ex1",
    "小狗几岁了？": "pt-b-133-ex2",
    "洗手间在左手边。": "pt-t-137-ex1",
    "银行在右手边。": "pt-t-137-ex2",
    "这是我的名片，请多关照。": "pt-d-129-ex1",
    "谢谢，这是我的名片。": "pt-d-129-ex2",
    "现在几点了？": "pt-b-134-ex1",
    "你几点起床？": "pt-b-134-ex2",
    "地铁站在那家银行旁边。": "pt-t-138-ex1",
    "酒店在公园旁边。": "pt-t-138-ex2",
    "我代表公司欢迎您。": "pt-d-130-ex1",
    "我代表团队感谢您。": "pt-d-130-ex2",
    "你几月去北京？": "pt-b-135-ex1",
    "现在几月？": "pt-b-135-ex2",
    "这家店几点开门？": "pt-t-139-ex1",
    "博物馆几点开门？": "pt-t-139-ex2",
    "非常感谢您的支持，期待长期合作。": "pt-d-131-ex1",
    "非常感谢您的支持与理解。": "pt-d-131-ex2",
    "从早上就开始下雨。": "pt-b-136-ex1",
    "他从昨天就没吃东西。": "pt-b-136-ex2",
    "有英文菜单吗？": "pt-t-140-ex1",
    "有中文地图吗？": "pt-t-140-ex2",
    "期待您的回复。": "pt-d-132-ex1",
    "期待与您合作。": "pt-d-132-ex2",
    "我刚到家。": "pt-b-137-ex1",
    "他刚走。": "pt-b-137-ex2",
    "我不吃牛肉。": "pt-t-142-ex1",
    "我不吃猪肉。": "pt-t-142-ex2",
    "希望您满意。": "pt-d-133-ex1",
    "希望我们的合作顺利。": "pt-d-133-ex2",
    "刚才有人找你。": "pt-b-138-ex1",
    "我刚才没看见你。": "pt-b-138-ex2",
    "能做成不辣的吗？": "pt-t-143-ex1",
    "能做成少盐的吗？": "pt-t-143-ex2",
    "打扰一下，这里有人吗？": "pt-d-134-ex1",
    "打扰一下，请借过。": "pt-d-134-ex2",
    "我正好有空。": "pt-b-139-ex1",
    "这件衣服正好合适。": "pt-b-139-ex2",
    "咖啡不加糖。": "pt-t-144-ex1",
    "不加冰，谢谢。": "pt-t-144-ex2",
    "可以占用您几分钟吗？": "pt-d-135-ex1",
    "当然，请说。": "pt-d-135-ex2",
    "当然可以！": "pt-b-140-ex1",
    "我当然愿意去。": "pt-b-140-ex2",
    "这个菜是素的吗？": "pt-t-145-ex1",
    "汤是素的吗？": "pt-t-145-ex2",
    "您现在方便吗？": "pt-d-136-ex1",
    "不太方便，我晚点回您。": "pt-d-136-ex2",
    "这里确实很漂亮。": "pt-b-141-ex1",
    "他确实说对了。": "pt-b-141-ex2",
    "这个汤里面有猪肉吗？": "pt-t-146-ex1",
    "里面里面有花生吗？": "pt-t-146-ex2",
    "我先失陪一下。": "pt-d-137-ex1",
    "您请便。": "pt-d-137-ex2",
    "我喜欢水果，特别是西瓜。": "pt-b-142-ex1",
    "这里很挤，特别是晚上。": "pt-b-142-ex2",
    "你推荐什么？": "pt-t-147-ex1",
    "有什么推荐的菜吗？": "pt-t-147-ex2",
    "不好意思，我接个电话。": "pt-d-138-ex1",
    "没关系，您忙。": "pt-d-138-ex2",
    "今天像春天一样暖和。": "pt-b-143-ex1",
    "他像孩子一样开心。": "pt-b-143-ex2",
    "今天有什么特价？": "pt-t-148-ex1",
    "今天有什么推荐的？": "pt-t-148-ex2",
    "时间到了，我们开始吧。": "pt-d-139-ex1",
    "人齐了，我们开始吧。": "pt-d-139-ex2",
    "这个跟那个不一样。": "pt-b-144-ex1",
    "我的想法跟你不一样。": "pt-b-144-ex2",
    "我在等人。": "pt-t-149-ex1",
    "我在找钱包。": "pt-t-149-ex2",
    "接下来我们看第二页。": "pt-d-140-ex1",
    "接下来介绍一下我们的产品。": "pt-d-140-ex2",
    "今天比昨天热多了。": "pt-b-145-ex1",
    "飞机比火车快得多。": "pt-b-145-ex2",
    "我们两个人。": "pt-t-150-ex1",
    "我们四个人。": "pt-t-150-ex2",
    "关于这个问题，我说明一下。": "pt-d-141-ex1",
    "关于这个问题，我们还需要讨论。": "pt-d-141-ex2",
    "这棵树有五米高。": "pt-b-146-ex1",
    "这个西瓜有十斤重。": "pt-b-146-ex2",
    "这里有人吗？": "pt-t-151-ex1",
    "旁边有人吗？": "pt-t-151-ex2",
    "您的意思是要改时间吗？": "pt-d-142-ex1",
    "您的意思是价格还可以谈吗？": "pt-d-142-ex2",
    "往前走五分钟。": "pt-b-147-ex1",
    "往左走就到了。": "pt-b-147-ex2",
    "可以坐外面吗？": "pt-t-152-ex1",
    "可以坐靠窗的吗？": "pt-t-152-ex2",
    "我理解您的意思，不过我们也有难处。": "pt-d-143-ex1",
    "我理解您的意思，谢谢您的说明。": "pt-d-143-ex2",
    "到路口往右拐。": "pt-b-148-ex1",
    "往左拐，就在前面。": "pt-b-148-ex2",
    "我们分开付吧。": "pt-t-153-ex1",
    "我们分开算。": "pt-t-153-ex2",
    "我再确认一下，明天几点开始？": "pt-d-144-ex1",
    "我再确认一下再回复您。": "pt-d-144-ex2",
    "到了，到了！": "pt-b-149-ex1",
    "酒店到了。": "pt-b-149-ex2",
    "这个价格不对。": "pt-t-154-ex1",
    "找零不对。": "pt-t-154-ex2",
    "合同内容我这边没有问题。": "pt-d-145-ex1",
    "这个方案我这边没有问题。": "pt-d-145-ex2",
    "手机在包里。": "pt-b-150-ex1",
    "猫在床下。": "pt-b-150-ex2",
    "我们的护照都在钱包里。": "sv3-emg-05",
    "不好意思，请问您可以帮我翻译吗？": "sv3-emg-06",
    "这是我们的紧急联系电话。": "sv3-emg-07",
    "我不记得酒店的名字了。": "sv3-emg-08",
    "这里是哪儿？": "sv3-emg-09",
    "需要填表吗？": "sv3-emg-10",
    "行李超重了吗？": "sv3-airport-07",
    "可以带这个上飞机吗？": "sv3-airport-08",
    "我的航班是几点起飞？": "sv3-airport-09",
    "登机口在哪里？": "sv3-airport-10",
    "登机口改了吗？": "sv3-airport-11",
    "什么时候开始登机？": "sv3-airport-12",
    "我错过了航班。": "sv3-airport-13",
    "可以改签下一班吗？": "sv3-airport-14",
    "可以退票吗？": "sv3-airport-15",
    "航班延误了多久？": "sv3-airport-16",
    "行李提取处在哪儿？": "sv3-airport-17",
    "我的行李没到。": "sv3-airport-18",
    "我的行李丢了。": "sv3-airport-19",
    "在哪里拿行李？": "sv3-airport-20",
    "请问这里有行李推车吗？": "sv3-airport-21",
    "在哪里换登机牌？": "sv3-airport-22",
    "我买的是一张往返票。": "sv3-airport-23",
    "我带着小孩，可以优先登机吗？": "sv3-airport-24",
    "请问登机口几点关门？": "sv3-airport-25",
    "我的座位号是多少？": "sv3-airport-26",
    "请问婴儿车可以带上飞机吗？": "sv3-airport-27",
    "我要加一件托运行李。": "sv3-airport-28",
    "这件可以当手提行李吗？": "sv3-airport-29",
    "请问免税店在哪儿？": "sv3-airport-30",
    "我要在免税店买酒。": "sv3-airport-31",
    "哪里可以办退税？": "sv3-airport-32",
    "矿泉水可以带进去吗？": "sv3-airport-33",
    "安检要脱鞋吗？": "sv3-airport-34",
    "充电宝要拿出来吗？": "sv3-airport-35",
    "这是几号航站楼？": "sv3-airport-36",
    "从这儿到航站楼要走多久？": "sv3-airport-37",
    "请问机场大巴在哪里坐？": "sv3-airport-38",
    "请问到哪里买机场快线的票？": "sv3-airport-39",
    "请问哪里可以寄存行李？": "sv3-airport-40",
    "行李寄存怎么收费？": "sv3-airport-41",
    "可以提前多久值机？": "sv3-airport-42",
    "请问哪里有热水？": "sv3-airport-43",
    "这里有吸烟室吗？": "sv3-airport-44",
    "请问有没有充电的地方？": "sv3-airport-45",
    "我的飞机几点到？": "sv3-airport-46",
    "请问接机口在哪儿？": "sv3-airport-47",
    "我在出口等你们。": "sv3-airport-48",
    "飞机上可以要热水吗？": "sv3-airport-49",
    "请问登机口怎么走？": "sv3-airport-50",
    "我发烧三十八度。": "sv3-hospital-07",
    "我感到恶心。": "sv3-hospital-08",
    "我胸口疼。": "sv3-hospital-09",
    "我对阿司匹林过敏。": "sv3-hospital-10",
    "我有高血压。": "sv3-hospital-11",
    "我正在吃这个药。": "sv3-hospital-12",
    "这个药怎么吃？": "sv3-hospital-13",
    "饭后吃吗？": "sv3-hospital-14",
    "我要开点感冒药。": "sv3-hospital-15",
    "我咳嗽，睡不着觉。": "sv3-hospital-16",
    "这个药吃了能开车吗？": "sv3-hospital-17",
    "需要打针吗？": "sv3-hospital-18",
    "我需要打点滴吗？": "sv3-hospital-19",
    "要住院吗？": "sv3-hospital-20",
    "住院要先交押金吗？": "sv3-hospital-21",
    "可以刷医保卡吗？": "sv3-hospital-22",
    "可以用信用卡付吗？": "sv3-hospital-23",
    "医药费可以报销吗？": "sv3-hospital-24",
    "我要一份病历。": "sv3-hospital-25",
    "医生，我哪里有问题？": "sv3-hospital-26",
    "严重吗？": "sv3-hospital-27",
    "要多久能好？": "sv3-hospital-28",
    "需要休息几天吗？": "sv3-hospital-29",
    "可以给我开病假条吗？": "sv3-hospital-30",
    "我明天来复诊。": "sv3-hospital-31",
    "在哪里拍片？": "sv3-hospital-32",
    "在哪里抽血？": "sv3-hospital-33",
    "要空腹吗？": "sv3-hospital-34",
    "化验结果什么时候出来？": "sv3-hospital-35",
    "我到哪里拿报告？": "sv3-hospital-36",
    "药房在哪儿？": "sv3-hospital-37",
    "我是在这里取药吗？": "sv3-hospital-38",
    "这个药有副作用吗？": "sv3-hospital-39",
    "可以换一种药吗？": "sv3-hospital-40",
    "这个药有便宜一点的吗？": "sv3-hospital-41",
    "请帮我量一下体温。": "sv3-hospital-42",
    "我血压有点高。": "sv3-hospital-43",
    "我想做个检查。": "sv3-hospital-44",
    "我没有力气。": "sv3-hospital-45",
    "我晕倒了。": "sv3-hospital-46",
    "请给我一杯水吃药。": "sv3-hospital-47",
    "我忘了带药。": "sv3-hospital-48",
    "药店几点关门？": "sv3-hospital-49",
    "请问附近有24小时药店吗？": "sv3-hospital-50",
    "请问入境卡在哪里填？": "sv4-airport-01",
    "我住在这个酒店。": "sv4-airport-03",
    "我会待一个星期。": "sv4-airport-04",
    "我坐的是直飞航班。": "sv4-airport-05",
    "请问转机要重新安检吗？": "sv4-airport-06",
    "我的转机时间只有一小时。": "sv4-airport-07",
    "转机柜台在哪里？": "sv4-airport-08",
    "请问哪里入境？": "sv4-airport-09",
    "我的护照丢了怎么办？": "sv4-airport-10",
    "我的护照快过期了。": "sv4-airport-11",
    "我可以带这个入境吗？": "sv4-airport-12",
    "需要申报吗？": "sv4-airport-13",
    "这是给朋友的礼物。": "sv4-airport-14",
    "我没有需要申报的东西。": "sv4-airport-15",
    "这个机场有WiFi吗？": "sv4-airport-16",
    "怎么连机场WiFi？": "sv4-airport-17",
    "请问行李转盘是几号？": "sv4-airport-18",
    "我的行李被打开了。": "sv4-airport-19",
    "我的行李里面少了东西。": "sv4-airport-20",
    "我要报失行李。": "sv4-airport-21",
    "这是我的行李标签。": "sv4-airport-22",
    "航空公司柜台在哪儿？": "sv4-airport-23",
    "我要找南方航空的柜台。": "sv4-airport-24",
    "请问几点开始值机？": "sv4-airport-25",
    "值机截止到几点？": "sv4-airport-26",
    "我可以换到前面的座位吗？": "sv4-airport-27",
    "我们是一家人，可以坐一起吗？": "sv4-airport-28",
    "可以给我安全出口旁的座位吗？": "sv4-airport-29",
    "请问飞机有餐食吗？": "sv4-airport-30",
    "我要素食餐。": "sv4-airport-31",
    "我对坚果过敏，能备注吗？": "sv4-airport-32",
    "飞机的行李额是多少？": "sv4-airport-33",
    "手提行李限重多少？": "sv4-airport-34",
    "超重费多少钱？": "sv4-airport-35",
    "在哪里交超重费？": "sv4-airport-36",
    "我要把行李直挂到上海。": "sv4-airport-37",
    "这是联程票。": "sv4-airport-38",
    "登机口在几楼？": "sv4-airport-39",
    "登机口附近有洗手间吗？": "sv4-airport-40",
    "可以帮我打印登机牌吗？": "sv4-airport-41",
    "我在网上值过机了。": "sv4-airport-42",
    "手机上的登机牌可以吗？": "sv4-airport-43",
    "飞机晚点了。": "sv4-airport-44",
    "航班取消了怎么办？": "sv4-airport-45",
    "可以帮我改到明天的航班吗？": "sv4-airport-46",
    "有直飞的航班吗？": "sv4-airport-47",
    "下一班是几点？": "sv4-airport-48",
    "请问中转需要取行李吗？": "sv4-airport-49",
    "入境要排多久？": "sv4-airport-50",
    "海关在哪里？": "sv4-airport-51",
    "我走错航站楼了。": "sv4-airport-52",
    "从1号航站楼到2号怎么走？": "sv4-airport-53",
    "机场到市区有地铁吗？": "sv4-airport-54",
    "机场大巴多久一班？": "sv4-airport-55",
    "机场大巴多少钱？": "sv4-airport-56",
    "出租车乘车点在哪里？": "sv4-airport-57",
    "我的航班在A区出发吗？": "sv4-airport-58",
    "我要办过境签证吗？": "sv4-airport-59",
    "请问出口在哪里？": "sv4-airport-60",
    "接机的人在哪里等我？": "sv4-airport-61",
    "机场有寄存柜吗？": "sv4-airport-62",
    "我要取回寄存的行李。": "sv4-airport-63",
    "请问哪里可以买到当地电话卡？": "sv4-airport-64",
    "机场可以换钱吗？": "sv4-airport-65",
    "汇率怎么样？": "sv4-airport-66",
    "请问贵宾室在哪儿？": "sv4-airport-67",
    "我可以晚点登机吗？": "sv4-airport-68",
    "退税单怎么填？": "sv4-airport-69",
    "请给我一张退税单。": "sv4-airport-70",
    "这个可以退税吗？": "sv4-airport-71",
    "我的行李超重了。": "sv4-airport-72",
    "请出示护照。": "sv4-airport-73",
    "请把手机和电脑拿出来。": "sv4-airport-74",
    "请问转机要重新办登机牌吗？": "sv4-airport-75",
    "我订的是双人床房。": "sv4-hotel-01",
    "我订了两晚。": "sv4-hotel-02",
    "可以给我一个高层的房间吗？": "sv4-hotel-03",
    "我想要不临街的房间。": "sv4-hotel-04",
    "房间只能看到墙。": "sv4-hotel-05",
    "房间有异味。": "sv4-hotel-06",
    "卫生间有漏水。": "sv4-hotel-07",
    "下水道堵了。": "sv4-hotel-08",
    "马桶堵了。": "sv4-hotel-09",
    "花洒水很小。": "sv4-hotel-10",
    "空调太冷了。": "sv4-hotel-11",
    "房间的灯坏了。": "sv4-hotel-12",
    "电视打不开。": "sv4-hotel-13",
    "保险箱打不开。": "sv4-hotel-14",
    "窗帘拉不上。": "sv4-hotel-15",
    "门锁坏了。": "sv4-hotel-16",
    "我把自己锁在门外了。": "sv4-hotel-17",
    "房间外面太吵了。": "sv4-hotel-18",
    "可以换到无烟楼层吗？": "sv4-hotel-19",
    "可以要一床被子吗？": "sv4-hotel-20",
    "请再给我两个衣架。": "sv4-hotel-21",
    "请给我一双拖鞋。": "sv4-hotel-22",
    "有牙刷和牙膏吗？": "sv4-hotel-23",
    "可以再要一卷卫生纸吗？": "sv4-hotel-24",
    "有吹风机吗？": "sv4-hotel-25",
    "可以借一个熨斗吗？": "sv4-hotel-26",
    "可以借一把伞吗？": "sv4-hotel-27",
    "请问洗衣机在哪儿？": "sv4-hotel-28",
    "洗衣机怎么用？": "sv4-hotel-29",
    "烘干机要投币吗？": "sv4-hotel-30",
    "有健身房吗？": "sv4-hotel-31",
    "游泳池几点开？": "sv4-hotel-32",
    "健身房要另外收费吗？": "sv4-hotel-33",
    "请问餐厅在几楼？": "sv4-hotel-34",
    "早餐是自助餐吗？": "sv4-hotel-35",
    "早餐几点结束？": "sv4-hotel-36",
    "早餐有中餐吗？": "sv4-hotel-37",
    "可以打包早餐吗？": "sv4-hotel-38",
    "我对牛奶过敏，早餐有别的吗？": "sv4-hotel-39",
    "可以送一瓶水上来吗？": "sv4-hotel-40",
    "可以帮我送餐到房间吗？": "sv4-hotel-41",
    "我想叫客房服务。": "sv4-hotel-42",
    "我想多住两晚。": "sv4-hotel-43",
    "续住的价格一样吗？": "sv4-hotel-44",
    "可以按同样的价格续住吗？": "sv4-hotel-45",
    "我要开发票。": "sv4-hotel-46",
    "发票抬头写公司。": "sv4-hotel-47",
    "可以开住宿证明吗？": "sv4-hotel-48",
    "退房时可以帮我叫车吗？": "sv4-hotel-49",
    "我想把行李寄到下一个城市。": "sv4-hotel-50",
    "早上可以帮我叫醒吗？": "sv4-hotel-51",
    "我明天早上七点退房。": "sv4-hotel-52",
    "最晚几点退房？": "sv4-hotel-53",
    "押金可以退到现金吗？": "sv4-hotel-54",
    "押金可以退到微信吗？": "sv4-hotel-55",
    "我的押金还没退。": "sv4-hotel-56",
    "我忘了一个东西在房间。": "sv4-hotel-57",
    "我的充电器落在房间了。": "sv4-hotel-58",
    "可以帮我找一下吗？": "sv4-hotel-59",
    "找到请给我打电话。": "sv4-hotel-60",
    "可以帮我寄回中国吗？": "sv4-hotel-61",
    "请问附近有便利店吗？": "sv4-hotel-62",
    "附近有地铁站吗？": "sv4-hotel-63",
    "酒店可以换钱吗？": "sv4-hotel-64",
    "酒店有行李称吗？": "sv4-hotel-65",
    "可以帮我把行李存到晚上吗？": "sv4-hotel-66",
    "我朋友晚点到，可以先入住吗？": "sv4-hotel-67",
    "我们不是一起订的。": "sv4-hotel-68",
    "可以加一个杯子吗？": "sv4-hotel-69",
    "床单可以换一下吗？": "sv4-hotel-70",
    "房间可以下午打扫吗？": "sv4-hotel-71",
    "我不用打扫房间。": "sv4-hotel-72",
    "请不要进我的房间。": "sv4-hotel-73",
    "热水器不会用。": "sv4-hotel-74",
    "请问怎么连WiFi？": "sv4-hotel-75",
    "请给我们一个靠窗的位子。": "sv4-food-01",
    "我们有四个人。": "sv4-food-02",
    "要等多久才有位子？": "sv4-food-03",
    "可以拼桌吗？": "sv4-food-04",
    "请问有包间吗？": "sv4-food-05",
    "这里可以抽烟吗？": "sv4-food-06",
    "请给我一份有图片的菜单。": "sv4-food-07",
    "怎么扫码点餐？": "sv4-food-08",
    "这份是什么辣的？": "sv4-food-09",
    "我朋友不吃香菜。": "sv4-food-10",
    "我要少辣的。": "sv4-food-11",
    "我要一份不辣的。": "sv4-food-12",
    "不要放花椒。": "sv4-food-13",
    "我不吃内脏。": "sv4-food-14",
    "这是牛肉还是猪肉？": "sv4-food-15",
    "这个里面有虾吗？": "sv4-food-16",
    "这个怎么做的？": "sv4-food-17",
    "有推荐的小吃吗？": "sv4-food-18",
    "你们的招牌菜是什么？": "sv4-food-19",
    "来一份小份的。": "sv4-food-20",
    "来两瓶冰啤酒。": "sv4-food-21",
    "有热水吗？": "sv4-food-22",
    "可以说不要冰吗？": "sv4-food-23",
    "再拿一个碗。": "sv4-food-24",
    "再拿一个杯子。": "sv4-food-25",
    "筷子掉了，麻烦再给一双。": "sv4-food-26",
    "有辣椒油吗？": "sv4-food-27",
    "有醋吗？": "sv4-food-28",
    "有米饭吗？": "sv4-food-29",
    "来一份炒饭。": "sv4-food-30",
    "来一碗面。": "sv4-food-31",
    "不要葱和蒜。": "sv4-food-32",
    "多放点辣椒。": "sv4-food-33",
    "请不要太咸。": "sv4-food-34",
    "这个太辣了，我吃不下了。": "sv4-food-35",
    "这个菜上错了。": "sv4-food-36",
    "我们还没上这个菜。": "sv4-food-37",
    "可以帮我们催一下菜吗？": "sv4-food-38",
    "甜点有什么？": "sv4-food-39",
    "有什么饮料？": "sv4-food-40",
    "来一壶茶。": "sv4-food-41",
    "剩下的帮我打包。": "sv4-food-42",
    "打包盒要钱吗？": "sv4-food-43",
    "买单，可以扫码吗？": "sv4-food-44",
    "可以分开付吗？": "sv4-food-45",
    "开发票吗？": "sv4-food-46",
    "我吃完了，谢谢。": "sv4-food-47",
    "这家店几点关门？": "sv4-food-48",
    "几点开始人多？": "sv4-food-49",
    "请问有外卖吗？": "sv4-food-50",
    "请问你们的营业时间是几点到几点？": "sv4-food-51",
    "这是自助餐还是点菜？": "sv4-food-52",
    "辣椒放一边。": "sv4-food-53",
    "酱料在哪里拿？": "sv4-food-54",
    "来一笼包子。": "sv4-food-55",
    "来一份煎饺。": "sv4-food-56",
    "来一碗酸辣粉。": "sv4-food-58",
    "来一份麻辣烫。": "sv4-food-59",
    "来一份臭豆腐。": "sv4-food-60",
    "这个羊肉串辣吗？": "sv4-food-61",
    "来一份凉皮。": "sv4-food-62",
    "来一份煎饼果子。": "sv4-food-63",
    "来一份肉夹馍。": "sv4-food-64",
    "来一份锅包肉。": "sv4-food-65",
    "来一份炒面。": "sv4-food-66",
    "来一笼小笼包。": "sv4-food-67",
    "来两串糖葫芦。": "sv4-food-68",
    "来一杯豆浆。": "sv4-food-69",
    "来一根油条。": "sv4-food-70",
    "来一碗粥。": "sv4-food-71",
    "来一份水饺。": "sv4-food-72",
    "来一份蛋炒饭。": "sv4-food-73",
    "来一份红烧肉。": "sv4-food-74",
    "请给我们两副碗筷。": "sv4-food-75",
    "一斤多少钱？": "sv4-shop-02",
    "给我来半斤。": "sv4-shop-03",
    "可以称一下吗？": "sv4-shop-04",
    "这个新鲜吗？": "sv4-shop-05",
    "有试吃的吗？": "sv4-shop-06",
    "就要这个。": "sv4-shop-07",
    "这里可以扫码支付吗？": "sv4-shop-08",
    "可以刷Visa吗？": "sv4-shop-09",
    "可以刷银联吗？": "sv4-shop-10",
    "支付宝的付款码怎么打开？": "sv4-shop-11",
    "我的付款码刷不了。": "sv4-shop-12",
    "请再试一次。": "sv4-shop-13",
    "我不小心付错了。": "sv4-shop-14",
    "钱什么时候退回来？": "sv4-shop-15",
    "退款要几天？": "sv4-shop-16",
    "可以把钱退到支付宝吗？": "sv4-shop-17",
    "我付了现金，找零呢？": "sv4-shop-18",
    "零钱不够。": "sv4-shop-20",
    "可以微信转账给你吗？": "sv4-shop-21",
    "我扫你。": "sv4-shop-22",
    "你扫我吧。": "sv4-shop-23",
    "我微信里没有钱了。": "sv4-shop-24",
    "我需要充值。": "sv4-shop-25",
    "这个红包怎么用？": "sv4-shop-26",
    "优惠券怎么用？": "sv4-shop-27",
    "有满减吗？": "sv4-shop-28",
    "可以刷卡分期吗？": "sv4-shop-29",
    "有会员价吗？": "sv4-shop-30",
    "积分可以当钱用吗？": "sv4-shop-31",
    "有电子发票吗？": "sv4-shop-32",
    "发票发到邮箱吗？": "sv4-shop-33",
    "这个有保修吗？": "sv4-shop-34",
    "保修多久？": "sv4-shop-35",
    "可以打几折？": "sv4-shop-36",
    "还有别的款式吗？": "sv4-shop-37",
    "有没有新的？": "sv4-shop-38",
    "有没有便宜一点的？": "sv4-shop-39",
    "这个质量怎么样？": "sv4-shop-40",
    "这是纯棉的吗？": "sv4-shop-41",
    "可以机洗吗？": "sv4-shop-42",
    "这个会缩水吗？": "sv4-shop-43",
    "这件是正品吗？": "sv4-shop-44",
    "这是几码的？": "sv4-shop-45",
    "我穿L码。": "sv4-shop-46",
    "有L码吗？": "sv4-shop-47",
    "试试别的颜色。": "sv4-shop-48",
    "我要黑色的。": "sv4-shop-49",
    "这个颜色太亮了。": "sv4-shop-50",
    "可以帮我量一下吗？": "sv4-shop-51",
    "可以寄到国外吗？": "sv4-shop-52",
    "到韩国运费多少？": "sv4-shop-53",
    "这个可以直邮吗？": "sv4-shop-54",
    "我需要清关吗？": "sv4-shop-55",
    "我在淘宝上下了单。": "sv4-shop-56",
    "怎么用淘宝退款？": "sv4-shop-57",
    "卖家不回复怎么办？": "sv4-shop-58",
    "可以申请客服介入吗？": "sv4-shop-59",
    "我的快递单号是多少？": "sv4-shop-60",
    "快递几天能到？": "sv4-shop-61",
    "快递现在到哪里了？": "sv4-shop-62",
    "可以改地址吗？": "sv4-shop-63",
    "可以寄到酒店吗？": "sv4-shop-64",
    "请放在前台。": "sv4-shop-65",
    "我没有收到快递。": "sv4-shop-66",
    "取件码发错了。": "sv4-shop-67",
    "快递员说放在门口了。": "sv4-shop-68",
    "我要寄快递。": "sv4-shop-69",
    "寄到上海多少钱？": "sv4-shop-70",
    "这个可以寄吗？": "sv4-shop-71",
    "可以保价吗？": "sv4-shop-72",
    "请给我一张快递单。": "sv4-shop-73",
    "我要退换货。": "sv4-shop-74",
    "退货需要什么证明？": "sv4-shop-75",
    "我要七分糖。": "sv4-cafe-01",
    "我要三分糖。": "sv4-cafe-02",
    "我要冰的。": "sv4-cafe-03",
    "多冰。": "sv4-cafe-04",
    "可以做成热的吗？": "sv4-cafe-05",
    "我要一杯生椰拿铁。": "sv4-cafe-06",
    "来一杯美式，不加糖。": "sv4-cafe-07",
    "来一杯摩卡。": "sv4-cafe-08",
    "有抹茶拿铁吗？": "sv4-cafe-09",
    "有黑糖珍珠吗？": "sv4-cafe-10",
    "有芋圆吗？": "sv4-cafe-11",
    "加一份仙草。": "sv4-cafe-12",
    "加一份布丁。": "sv4-cafe-13",
    "加红豆。": "sv4-cafe-14",
    "不要珍珠。": "sv4-cafe-15",
    "少珍珠。": "sv4-cafe-16",
    "换成鲜奶。": "sv4-cafe-17",
    "我要低因咖啡。": "sv4-cafe-18",
    "有豆浆拿铁吗？": "sv4-cafe-19",
    "有热巧克力吗？": "sv4-cafe-20",
    "来一杯柠檬茶。": "sv4-cafe-21",
    "来一杯水果茶，少冰。": "sv4-cafe-22",
    "冰沙多少钱？": "sv4-cafe-23",
    "有蛋糕吗？": "sv4-cafe-24",
    "有什么甜点？": "sv4-cafe-25",
    "这个甜点含坚果吗？": "sv4-cafe-26",
    "我对乳糖不耐。": "sv4-cafe-27",
    "有小杯吗？": "sv4-cafe-28",
    "超大杯多少钱？": "sv4-cafe-29",
    "我要打包带走。": "sv4-cafe-30",
    "请给我一个袋子。": "sv4-cafe-31",
    "请给我一根吸管。": "sv4-cafe-32",
    "请给我一把勺子。": "sv4-cafe-33",
    "有杯盖吗？": "sv4-cafe-34",
    "杯子上可以写名字吗？": "sv4-cafe-35",
    "我的号码是38号。": "sv4-cafe-36",
    "我叫到号了吗？": "sv4-cafe-37",
    "这个做好了没有？": "sv4-cafe-38",
    "我的饮料做错了吗？": "sv4-cafe-39",
    "我要的少糖，这个太甜了。": "sv4-cafe-40",
    "可以再帮我做一杯吗？": "sv4-cafe-41",
    "我要的冰的，给我的是热的。": "sv4-cafe-42",
    "这里有WiFi吗？": "sv4-cafe-43",
    "WiFi密码是多少？": "sv4-cafe-44",
    "可以充电吗？": "sv4-cafe-45",
    "有其他插座吗？": "sv4-cafe-46",
    "这里有洗手间吗？": "sv4-cafe-47",
    "几点关门？": "sv4-cafe-48",
    "有外带杯吗？": "sv4-cafe-49",
    "有果汁吗？": "sv4-cafe-50",
    "有矿泉水吗？": "sv4-cafe-51",
    "有酸奶吗？": "sv4-cafe-52",
    "有早餐吗？": "sv4-cafe-53",
    "早餐几点到几点？": "sv4-cafe-54",
    "有套餐吗？": "sv4-cafe-55",
    "套餐加多少钱？": "sv4-cafe-56",
    "我要一杯冰美式。": "sv4-cafe-57",
    "给我少放点奶。": "sv4-cafe-58",
    "多加一份奶。": "sv4-cafe-59",
    "咖啡豆怎么卖？": "sv4-cafe-60",
    "咖啡豆可以磨粉吗？": "sv4-cafe-61",
    "这是什么豆子？": "sv4-cafe-62",
    "有咖啡粉吗？": "sv4-cafe-63",
    "可以帮我试喝吗？": "sv4-cafe-64",
    "请给我热水。": "sv4-cafe-65",
    "有纸巾吗？": "sv4-cafe-66",
    "这里只收现金吗？": "sv4-cafe-67",
    "我马上来取。": "sv4-cafe-68",
    "帮我留一杯。": "sv4-cafe-69",
    "可以退杯吗？": "sv4-cafe-70",
    "这个杯子可以加热吗？": "sv4-cafe-71",
    "自带杯可以吗？": "sv4-cafe-72",
    "这杯是别人的。": "sv4-cafe-73",
    "不好意思，我插队了。": "sv4-cafe-74",
    "谢谢，下次再来！": "sv4-cafe-75",
    "请送我去这个酒店。": "sv4-taxi-01",
    "到市中心多少钱？": "sv4-taxi-02",
    "差不多二十分钟。": "sv4-taxi-03",
    "前面路口左转。": "sv4-taxi-04",
    "前面路口右转。": "sv4-taxi-05",
    "在这里靠边停。": "sv4-taxi-06",
    "我赶时间，请走快速路。": "sv4-taxi-07",
    "前面堵车，换条路吧。": "sv4-taxi-08",
    "可以走三环吗？": "sv4-taxi-09",
    "这是单行道吗？": "sv4-taxi-10",
    "能快点吗？": "sv4-taxi-11",
    "我好像晕车。": "sv4-taxi-12",
    "可以开一下窗吗？": "sv4-taxi-13",
    "请把空调关小一点。": "sv4-taxi-14",
    "打车多少钱？": "sv4-taxi-15",
    "可以微信付吗？": "sv4-taxi-16",
    "请给我一张发票。": "sv4-taxi-17",
    "可以在这里等我吗？": "sv4-taxi-18",
    "等我两分钟。": "sv4-taxi-19",
    "我先下车，朋友还在车上。": "sv4-taxi-20",
    "我忘了东西在后座。": "sv4-taxi-21",
    "我是用滴滴叫的车。": "sv4-taxi-22",
    "司机取消了我的订单。": "sv4-taxi-23",
    "我找不到司机。": "sv4-taxi-24",
    "司机停在对面了。": "sv4-taxi-25",
    "可以给司机打电话吗？": "sv4-taxi-26",
    "我在路口等您。": "sv4-taxi-27",
    "我的定位准吗？": "sv4-taxi-28",
    "请发一下你的位置。": "sv4-taxi-29",
    "可以拼车吗？": "sv4-taxi-30",
    "顺风车怎么叫？": "sv4-taxi-31",
    "我要坐地铁。": "sv4-taxi-32",
    "最近的地铁口在哪？": "sv4-taxi-33",
    "地铁几号线？": "sv4-taxi-34",
    "我要买地铁票。": "sv4-taxi-35",
    "你今天穿得真精神。": "rz2-001",
    "你的发型真好看。": "rz2-002",
    "这个颜色特别适合你。": "rz2-003",
    "你眼睛真亮。": "rz2-004",
    "你笑起来真可爱。": "rz2-005",
    "你个子真高。": "rz2-006",
    "你皮肤真好。": "rz2-007",
    "你今天的妆真好看。": "rz2-008",
    "这条围巾很适合你。": "rz2-009",
    "你看起来真年轻。": "rz2-010",
    "你真会搭配衣服。": "rz2-011",
    "你气质真好。": "rz2-012",
    "你的手真巧。": "rz2-013",
    "你拍的照片真好看。": "rz2-014",
    "一见到你，心里就暖暖的。": "rz2-021",
    "和你在一起，时间过得特别快。": "rz2-022",
    "每次收到你的消息，我都会笑。": "rz2-023",
    "你说话的时候，我总想多听一会儿。": "rz2-024",
    "今天没见到你，总觉得少了点什么。": "rz2-025",
    "你的消息我一看到就回了。": "rz2-026",
    "和你聊天总感觉聊不够。": "rz2-027",
    "我发现我越来越想见你了。": "rz2-028",
    "你在我心里有点特别。": "rz2-029",
    "你让我觉得每天都有期待。": "rz2-030",
    "我好像有点喜欢你了。": "rz2-031",
    "你和其他人不太一样。": "rz2-032",
    "你在的时候，我会有点紧张。": "rz2-033",
    "你笑起来的时候，我总是忍不住看你。": "rz2-034",
    "你一个人来的吗？": "rz2-053",
    "你朋友还没到吗？": "rz2-054",
    "你是做什么工作的？": "rz2-055",
    "你平时周末喜欢做什么？": "rz2-056",
    "你是不是经常来这儿？": "rz2-057",
    "你喜欢喝什么？我请你。": "rz2-058",
    "可以坐这儿吗？": "rz2-059",
    "你的微信头像真好看。": "rz2-060",
    "你的朋友圈我都看了一遍。": "rz2-061",
    "你今天的穿搭真有个性。": "rz2-062",
    "你看起来像是很会照顾人的人。": "rz2-063",
    "你笑起来真好看，可以多笑笑。": "rz2-064",
    "我请你喝奶茶吧？": "rz2-065",
    "你声音真好听，像播音员。": "rz2-066",
    "我真心喜欢你，不是开玩笑的。": "rz2-093",
    "你愿意和我在一起吗？": "rz2-094",
    "我想和你一起走下去。": "rz2-095",
    "我没有什么华丽的词，只想说我喜欢你。": "rz2-096",
    "你就是我一直在等的人。": "rz2-097",
    "从第一次见到你，我就记住了你。": "rz2-098",
    "我想对你好，一辈子那种。": "rz2-099",
    "我不太会表达，但我真的很喜欢你。": "rz2-100",
    "你让我想成为一个更好的人。": "rz2-101",
    "我想成为那个能一直陪着你的人。": "rz2-102",
    "我认真想过了，我想和你在一起。": "rz2-103",
    "不管你信不信，我的心意是真的。": "rz2-104",
    "我不着急，你可以慢慢想。": "rz2-105",
    "你愿意给我一个机会吗？": "rz2-106",
    "今天想和你一起去吃好吃的。": "rz2-133",
    "这是我们第一次一起吃火锅。": "rz2-134",
    "你选电影，我买票。": "rz2-135",
    "我订好位子了，晚上七点。": "rz2-136",
    "今天我来接你，别迟到哦。": "rz2-137",
    "走路的时候你走里边。": "rz2-138",
    "你手冷吗？来，我捂捂。": "rz2-139",
    "我帮你拿包。": "rz2-140",
    "你今天想吃什么，我做给你。": "rz2-141",
    "晚上一起吃饭吗？我做饭。": "rz2-142",
    "你喜欢的我都记着。": "rz2-143",
    "你喜欢的那家店，我订好了。": "rz2-144",
    "以后每天我都想和你一起吃早饭。": "rz2-145",
    "我们一起去超市买东西吧。": "rz2-146",
    "银行在邮局前面。": "pt-b-151-ex1",
    "停车场在大楼后面。": "pt-b-151-ex2",
    "这不是我点的。": "pt-t-155-ex1",
    "这不是我的行李。": "pt-t-155-ex2",
    "那就这么定了，周五见。": "pt-d-146-ex1",
    "好，那就这么定了。": "pt-d-146-ex2",
    "咖啡店在书店旁边。": "pt-b-152-ex1",
    "超市在马路对面。": "pt-b-152-ex2",
    "我要退票。": "pt-t-156-ex1",
    "我要投诉。": "pt-t-156-ex2",
    "干杯，祝我们合作愉快！": "pt-d-147-ex1",
    "合作愉快，期待下次见面。": "pt-d-147-ex2",
    "各国的人都在这里。": "pt-b-153-ex1",
    "各个学生都有一本书。": "pt-b-153-ex2",
    "我的相机被偷了。": "pt-t-157-ex1",
    "我的包被偷了。": "pt-t-157-ex2",
    "有什么需要帮忙的吗？": "pt-d-148-ex1",
    "有什么需要买的吗？": "pt-d-148-ex2",
    "所有的人都到了。": "pt-b-154-ex1",
    "我花完了所有的钱。": "pt-b-154-ex2",
    "我需要一个医生。": "pt-t-158-ex1",
    "我需要充电。": "pt-t-158-ex2",
    "有需要的话随时告诉我。": "pt-d-149-ex1",
    "有需要的话随时联系我。": "pt-d-149-ex2",
    "全家都很开心。": "pt-b-155-ex1",
    "全班同学都来了。": "pt-b-155-ex2",
    "一天吃三次。": "pt-t-161-ex1",
    "一天两次，饭后吃。": "pt-t-161-ex2",
    "有事随时联系我。": "pt-d-150-ex1",
    "好的，随时联系。": "pt-d-150-ex2",
    "这是我自己做的。": "pt-b-156-ex1",
    "他自己会洗衣服。": "pt-b-156-ex2",
    "饭后吃药。": "pt-t-162-ex1",
    "饭前喝一杯水。": "pt-t-162-ex2",
    "我尽快回复您。": "pt-d-151-ex1",
    "我尽快给您发过去。": "pt-d-151-ex2",
    "大家都来了。": "pt-b-157-ex1",
    "大家一起吃吧。": "pt-b-157-ex2",
    "挂号费多少钱？": "pt-t-163-ex1",
    "门票多少钱？": "pt-t-163-ex2",
    "我们会尽快处理。": "pt-d-152-ex1",
    "好的，麻烦你们了。": "pt-d-152-ex2",
    "我们应该互相帮助。": "pt-b-158-ex1",
    "朋友要互相理解。": "pt-b-158-ex2",
    "有没有会说英语的医生？": "pt-t-164-ex1",
    "有没有会说英语的工作人员？": "pt-t-164-ex2",
    "已经安排好了，请放心。": "pt-d-153-ex1",
    "酒店已经安排好了。": "pt-d-153-ex2",
    "该走了。": "pt-b-159-ex1",
    "该吃药了。": "pt-b-159-ex2",
    "我想预约明天上午。": "pt-t-165-ex1",
    "我想预约下午三点。": "pt-t-165-ex2",
    "我发您地址。": "pt-d-154-ex1",
    "我发您一份菜单。": "pt-d-154-ex2",
    "饭好了，可以吃了。": "pt-b-160-ex1",
    "现在可以进去了。": "pt-b-160-ex2",
    "今天能看吗？": "pt-t-166-ex1",
    "下午能办吗？": "pt-t-166-ex2",
    "等一下，我查一下。": "pt-d-155-ex1",
    "好的，不着急。": "pt-d-155-ex2",
    "我吃饱了，不吃了。": "pt-b-161-ex1",
    "今天不去了。": "pt-b-161-ex2",
    "我孩子生病了。": "pt-t-167-ex1",
    "他生病了。": "pt-t-167-ex2",
    "让我想想……大概三千块。": "pt-d-156-ex1",
    "让我想想再回复你。": "pt-d-156-ex2",
    "先别走，等一下。": "pt-b-162-ex1",
    "先别点菜。": "pt-b-162-ex2",
    "我要联系大使馆。": "pt-t-168-ex1",
    "我要联系航空公司。": "pt-t-168-ex2",
    "价格我再考虑一下。": "pt-d-157-ex1",
    "我考虑一下，明天答复您。": "pt-d-157-ex2",
    "我昨天没去上班。": "pt-b-163-ex1",
    "他没吃早饭。": "pt-b-163-ex2",
    "在哪儿可以换钱？": "pt-t-169-ex1",
    "在哪儿可以充电？": "pt-t-169-ex2",
    "这件事我们再商量一下。": "pt-d-158-ex1",
    "好的，你们商量好告诉我。": "pt-d-158-ex2",
    "我没吃过火锅。": "pt-b-164-ex1",
    "他没去过北京。": "pt-b-164-ex2",
    "水不热。": "pt-t-170-ex1",
    "房间不干净。": "pt-t-170-ex2",
    "原则上可以。": "pt-d-159-ex1",
    "原则上我们同意。": "pt-d-159-ex2",
    "他还没到。": "pt-b-165-ex1",
    "我还没吃饭。": "pt-b-165-ex2",
    "再要两瓶水。": "pt-t-171-ex1",
    "再要一条毛巾。": "pt-t-171-ex2",
    "一般来说，周末人很多。": "pt-d-160-ex1",
    "一般来说，三天能到。": "pt-d-160-ex2",
    "我就来！": "pt-b-166-ex1",
    "他吃了饭就走。": "pt-b-166-ex2",
    "能换一下毛巾吗？": "pt-t-172-ex1",
    "能换一下床单吗？": "pt-t-172-ex2",
    "按照规定，需要身份证。": "pt-d-161-ex1",
    "按照规定，不能退换。": "pt-d-161-ex2",
    "我马上到。": "pt-b-167-ex1",
    "马上就好。": "pt-b-167-ex2",
    "这个房间有问题。": "pt-t-173-ex1",
    "我的订单有问题。": "pt-t-173-ex2",
    "对我来说，价格很重要。": "pt-d-162-ex1",
    "对游客来说，这里有点贵。": "pt-d-162-ex2",
    "我先看一下菜单。": "pt-b-168-ex1",
    "先休息一下再说。": "pt-b-168-ex2",
    "空调不凉，能来看一下吗？": "pt-t-174-ex1",
    "水龙头漏水，能来看一下吗？": "pt-t-174-ex2",
    "从价格来看，这个更合适。": "pt-d-163-ex1",
    "从质量来看，还是这个好。": "pt-d-163-ex2",
    "好啊，谢谢啊！": "pt-b-169-ex1",
    "快走啊！": "pt-b-169-ex2",
    "请修一下空调。": "pt-t-175-ex1",
    "请修一下门锁。": "pt-t-175-ex2",
    "我们以线上销售为主。": "pt-d-164-ex1",
    "早餐以中式为主。": "pt-d-164-ex2",
    "别着急嘛。": "pt-b-170-ex1",
    "一起去嘛！": "pt-b-170-ex2",
    "这是机场的大巴吗？": "pt-t-176-ex1",
    "这是去长城的队吗？": "pt-t-176-ex2",
    "我跟经理确认一下。": "pt-d-165-ex1",
    "请跟老板确认一下。": "pt-d-165-ex2",
    "对，就是这样。": "pt-b-171-ex1",
    "对，我也这么想。": "pt-b-171-ex2",
    "我在南门等你。": "pt-t-177-ex1",
    "我在酒店门口等你。": "pt-t-177-ex2",
    "这个项目由小王负责。": "pt-d-166-ex1",
    "接待由我负责。": "pt-d-166-ex2",
    "不是吧？这么贵！": "pt-b-172-ex1",
    "不是吧，他明天就走？": "pt-b-172-ex2",
    "到机场要四十分钟。": "pt-t-178-ex1",
    "到医院要十分钟。": "pt-t-178-ex2",
    "这件事交给小李处理吧。": "pt-d-167-ex1",
    "这个问题交给技术部处理。": "pt-d-167-ex2",
    "他连早饭都没吃。": "pt-b-173-ex1",
    "连小孩都知道。": "pt-b-173-ex2",
    "还要等多久？": "pt-t-179-ex1",
    "还要开多久？": "pt-t-179-ex2",
    "麻烦转告经理，我晚点到。": "pt-d-168-ex1",
    "麻烦转告他给我回个电话。": "pt-d-168-ex2",
    "光机票就三千块。": "pt-b-174-ex1",
    "光等车就等了一小时。": "pt-b-174-ex2",
    "饭好了吗？": "pt-t-180-ex1",
    "票买好了吗？": "pt-t-180-ex2",
    "请帮我转接经理。": "pt-d-169-ex1",
    "请帮我转接前台。": "pt-d-169-ex2",
    "街上到处都是人。": "pt-b-175-ex1",
    "房间到处都是书。": "pt-b-175-ex2",
    "咖啡要热的。": "pt-t-181-ex1",
    "奶茶要少糖的。": "pt-t-181-ex2",
    "我想找王经理。": "pt-d-170-ex1",
    "请稍等，我帮您转接。": "pt-d-170-ex2",
    "人太多了。": "pt-b-176-ex1",
    "辣的菜太多了。": "pt-b-176-ex2",
    "四个人的位子。": "pt-t-182-ex1",
    "两个人的位子有吗？": "pt-t-182-ex2",
    "您好，请问您是哪位？": "pt-d-171-ex1",
    "我是小李，找王经理。": "pt-d-171-ex2",
    "时间不够了。": "pt-b-177-ex1",
    "盐不够。": "pt-b-177-ex2",
    "我的行李还没到。": "pt-t-184-ex1",
    "我的外卖还没到。": "pt-t-184-ex2",
    "我是小李，请问您几点下班？": "pt-d-172-ex1",
    "我是小王，请问王经理在吗？": "pt-d-172-ex2",
    "停车场满了。": "pt-b-178-ex1",
    "杯子满了。": "pt-b-178-ex2",
    "行李在哪儿取？": "pt-t-185-ex1",
    "票在哪儿取？": "pt-t-185-ex2",
    "现在不方便接电话，我晚点回你。": "pt-d-173-ex1",
    "我在开会，现在不方便接电话。": "pt-d-173-ex2",
    "再来一瓶啤酒。": "pt-b-179-ex1",
    "再来两个包子。": "pt-b-179-ex2",
    "需要等多久？": "pt-t-186-ex1",
    "需要办理多久？": "pt-t-186-ex2",
    "我晚点回您电话。": "pt-d-174-ex1",
    "我晚点发您地址。": "pt-d-174-ex2",
    "咖啡加糖吗？": "pt-b-180-ex1",
    "加一点冰。": "pt-b-180-ex2",
    "可以寄存在前台吗？": "pt-t-187-ex1",
    "可以寄存在酒店吗？": "pt-t-187-ex2",
    "不好意思，您打错了。": "pt-d-175-ex1",
    "抱歉，我打错了。": "pt-d-175-ex2",
    "行李放哪儿？": "pt-b-181-ex1",
    "书放桌子上吧。": "pt-b-181-ex2",
    "下一班车是几点？": "pt-t-188-ex1",
    "下一班地铁是几点？": "pt-t-188-ex2",
    "信号不好，我听不清。": "pt-d-176-ex1",
    "我这边信号不好，等一下。": "pt-d-176-ex2",
    "我的车是白色的。": "pt-b-182-ex1",
    "这个包是黑色的。": "pt-b-182-ex2",
    "末班车是几点？": "pt-t-189-ex1",
    "末班地铁是几点？": "pt-t-189-ex2",
    "请再说一遍。": "pt-d-177-ex1",
    "请再念一遍。": "pt-d-177-ex2",
    "你喜欢哪个颜色？": "pt-b-183-ex1",
    "哪个站下车？": "pt-b-183-ex2",
    "最早一班高铁是几点？": "pt-t-190-ex1",
    "最早一班飞机是几点？": "pt-t-190-ex2",
    "现在不太方便，我们换个时间再聊。": "pt-d-178-ex1",
    "好的，我们换个时间再聊。": "pt-d-178-ex2",
    "你要哪本书？": "pt-b-184-ex1",
    "你要哪杯？": "pt-b-184-ex2",
    "可以用微信付吗？": "pt-t-191-ex1",
    "可以用现金付吗？": "pt-t-191-ex2",
    "会议改到下午三点。": "pt-d-179-ex1",
    "会议改到明天上午。": "pt-d-179-ex2",
    "我买了一些水果。": "pt-b-185-ex1",
    "有一些问题想问你。": "pt-b-185-ex2",
    "这里收微信吗？": "pt-t-192-ex1",
    "这家店收信用卡吗？": "pt-t-192-ex2",
    "时间定在周三下午两点。": "pt-d-180-ex1",
    "时间定在这个周五。": "pt-d-180-ex2",
    "我要两杯茶。": "pt-b-186-ex1",
    "他买了两个苹果。": "pt-b-186-ex2",
    "用现金可以吗？": "pt-t-193-ex1",
    "不好意思，只能扫码。": "pt-t-193-ex2",
    "地点定在公司会议室。": "pt-d-181-ex1",
    "地点定在酒店大堂。": "pt-d-181-ex2",
    "街上好多人。": "pt-b-187-ex1",
    "我买了好多东西。": "pt-b-187-ex2",
    "小费要给吗？": "pt-t-194-ex1",
    "不用，已经包含在账单里了。": "pt-t-194-ex2",
    "确认一下会议的时间。": "pt-d-182-ex1",
    "确认一下预约的时间。": "pt-d-182-ex2",
    "这里有不少好吃的。": "pt-b-188-ex1",
    "来了不少人。": "pt-b-188-ex2",
    "包括早餐吗？": "pt-t-195-ex1",
    "包括服务费吗？": "pt-t-195-ex2",
    "我明天下午有空。": "pt-d-183-ex1",
    "我周三有空。": "pt-d-183-ex2",
    "时间的一半过去了。": "pt-b-189-ex1",
    "我只要水果的一半。": "pt-b-189-ex2",
    "房间带阳台吗？": "pt-t-196-ex1",
    "房间带早餐吗？": "pt-t-196-ex2",
    "我周末没空。": "pt-d-184-ex1",
    "我今天没空。": "pt-d-184-ex2",
    "现在差五分八点。": "pt-b-190-ex1",
    "差十分九点。": "pt-b-190-ex2",
    "哪家好吃？": "pt-t-197-ex1",
    "哪家便宜？": "pt-t-197-ex2",
    "您什么时候方便？": "pt-d-185-ex1",
    "我都可以，您定吧。": "pt-d-185-ex2",
    "我上班从九点到六点。": "pt-b-191-ex1",
    "考试从两点到四点。": "pt-b-191-ex2",
    "这个好吃吗？": "pt-t-198-ex1",
    "小笼包好吃吗？": "pt-t-198-ex2",
    "下周三可以吗？": "pt-d-186-ex1",
    "可以，下周三见。": "pt-d-186-ex2",
    "下午三点见。": "pt-b-192-ex1",
    "上午十点开会。": "pt-b-192-ex2",
    "给我一双筷子就行。": "pt-t-200-ex1",
    "给我一个袋子就行。": "pt-t-200-ex2",
    "我可能会到得晚一点。": "pt-d-187-ex1",
    "我可能会回复得晚一点。": "pt-d-187-ex2",
    "要坐两个小时。": "pt-b-193-ex1",
    "等了三个小时。": "pt-b-193-ex2",
    "地铁站是哪一个方向？": "pt-t-215-ex1",
    "出口是哪一个方向？": "pt-t-215-ex2",
    "不好意思，我要接一下电话。": "pt-d-188-ex1",
    "不好意思，我要离开一下。": "pt-d-188-ex2",
    "三天后见。": "pt-b-194-ex1",
    "两天前我到了。": "pt-b-194-ex2",
    "地铁几号线到机场？": "pt-t-216-ex1",
    "地铁几号线到火车站？": "pt-t-216-ex2",
    "给您带来不便，感谢您的理解。": "pt-d-189-ex1",
    "感谢您的理解和支持。": "pt-d-189-ex2",
    "这是买书的钱。": "pt-b-195-ex1",
    "我带了打车的钱。": "pt-b-195-ex2",
    "出站以后怎么走？": "pt-t-217-ex1",
    "出站以后往哪边走？": "pt-t-217-ex2",
    "辛苦了，早点休息。": "pt-d-190-ex1",
    "大家辛苦了！": "pt-d-190-ex2",
    "这个地图很有用。": "pt-b-196-ex1",
    "很有用的一本书。": "pt-b-196-ex2",
    "我找地铁站的入口。": "pt-t-218-ex1",
    "我找博物馆的入口。": "pt-t-218-ex2",
    "这次辛苦您了。": "pt-d-191-ex1",
    "一路辛苦您了。": "pt-d-191-ex2",
    "他对我很好。": "pt-b-197-ex1",
    "老师对我们很好。": "pt-b-197-ex2",
    "出租车在哪儿打？": "pt-t-219-ex1",
    "这附近出租车在哪儿打？": "pt-t-219-ex2",
    "这次就拜托你了。": "pt-d-192-ex1",
    "拜托王先生了。": "pt-d-192-ex2",
    "我想跟你说话。": "pt-b-198-ex1",
    "他在跟朋友说话。": "pt-b-198-ex2",
    "可以停在前面吗？": "pt-t-220-ex1",
    "可以停在酒店门口吗？": "pt-t-220-ex2",
    "哎呀，您太客气了！": "pt-d-193-ex1",
    "一点小意思，不成敬意。": "pt-d-193-ex2",
    "给你发个消息。": "pt-b-199-ex1",
    "我给妈妈发了照片。": "pt-b-199-ex2",
    "现在是高峰期，这里堵车吗？": "pt-t-222-ex1",
    "前面堵车吗？": "pt-t-222-ex2",
    "您做得太好了！——哪里哪里。": "pt-d-194-ex1",
    "哪里哪里，还差得远呢。": "pt-d-194-ex2",
    "我已经三十岁了。": "pt-b-200-ex1",
    "妹妹今年十八岁了。": "pt-b-200-ex2",
    "师傅，走高速还是走地面？": "pt-t-223-ex1",
    "堵车了，走高速还是走地面？": "pt-t-223-ex2",
    "谢谢您帮忙！——应该的。": "pt-d-195-ex1",
    "这是我应该做的。": "pt-d-195-ex2",
    "我和朋友都喜欢吃辣。": "pt-b-215-ex1",
    "哥哥和弟弟都上学了。": "pt-b-215-ex2",
    "我有点晕车，请开慢一点。": "pt-t-224-ex1",
    "孩子在车上，请开慢一点。": "pt-t-224-ex2",
    "我建议先确认一下预算。": "pt-d-196-ex1",
    "我建议选第二个方案。": "pt-d-196-ex2",
    "我最喜欢春天。": "pt-b-216-ex1",
    "孩子最喜欢巧克力。": "pt-b-216-ex2",
    "我有一个箱子要托运。": "pt-t-225-ex1",
    "我有两个包要托运。": "pt-t-225-ex2",
    "要不要考虑换一家？": "pt-d-197-ex1",
    "要不要考虑一下这个方案？": "pt-d-197-ex2",
    "火锅是我的最爱。": "pt-b-217-ex1",
    "这首歌是我的最爱。": "pt-b-217-ex2",
    "这个可以带上飞机吗？": "pt-t-226-ex1",
    "这瓶酒可以带上飞机吗？": "pt-t-226-ex2",
    "这样安排比较好。": "pt-d-198-ex1",
    "这样写比较好。": "pt-d-198-ex2",
    "孩子们对恐龙有兴趣。": "pt-b-218-ex1",
    "他对历史很有兴趣。": "pt-b-218-ex2",
    "这个航班几点开始检票？": "pt-t-228-ex1",
    "高铁几点开始检票？": "pt-t-228-ex2",
    "如果是我，我会先问一下。": "pt-d-199-ex1",
    "如果是我，我会再等一下。": "pt-d-199-ex2",
    "她很会做饭。": "pt-b-219-ex1",
    "我弟弟很会画画。": "pt-b-219-ex2",
    "这个航班延误了多久？": "pt-t-229-ex1",
    "航班延误了三个小时。": "pt-t-229-ex2",
    "打扰您了，谢谢。": "pt-d-200-ex1",
    "不客气，有问题再联系。": "pt-d-200-ex2",
    "我不太会跳舞。": "pt-b-220-ex1",
    "爷爷不太会用手机。": "pt-b-220-ex2",
    "请问行李转盘在哪儿？": "pt-t-230-ex1",
    "我的行李转盘是几号？": "pt-t-230-ex2",
    "好在离得很近。": "pt-d-215-ex1",
    "好在有朋友帮忙。": "pt-d-215-ex2",
    "他中文说得很好。": "pt-b-221-ex1",
    "这道菜做得很好。": "pt-b-221-ex2",
    "我找不到出口了。": "pt-t-231-ex1",
    "我找不到我的行李了。": "pt-t-231-ex2",
    "可惜今天下雨了。": "pt-d-216-ex1",
    "可惜票已经卖完了。": "pt-d-216-ex2",
    "从学校去火车站要二十分钟。": "pt-b-222-ex1",
    "从我家去机场很近。": "pt-b-222-ex2",
    "可以帮我看一下地图吗？": "pt-t-232-ex1",
    "可以帮我在手机上看看地图吗？": "pt-t-232-ex2",
    "很遗憾这次不能去。": "pt-d-217-ex1",
    "遗憾没能见到你。": "pt-d-217-ex2",
    "我去超市买水果。": "pt-b-223-ex1",
    "周末去商场买衣服。": "pt-b-223-ex2",
    "这是地铁站吗？": "pt-t-233-ex1",
    "这是去机场的大巴吗？": "pt-t-233-ex2",
    "何必这么麻烦呢？": "pt-d-218-ex1",
    "何必生气呢？": "pt-d-218-ex2",
    "我们在食堂吃午饭。": "pt-b-224-ex1",
    "在路边吃烧烤很热闹。": "pt-b-224-ex2",
    "麻烦你开一下门。": "pt-t-234-ex1",
    "师傅，麻烦你开一下前门。": "pt-t-234-ex2",
    "这么点小事，何必呢？": "pt-d-219-ex1",
    "都已经这样了，何必呢？": "pt-d-219-ex2",
    "我跟朋友学做饺子。": "pt-b-225-ex1",
    "孩子跟爷爷学下棋。": "pt-b-225-ex2",
    "您下站下车吗？": "pt-t-235-ex1",
    "前面一站下车吗？": "pt-t-235-ex2",
    "不如我们打车吧。": "pt-d-220-ex1",
    "不如换个时间再聊。": "pt-d-220-ex2",
    "十月一日是国庆节。": "pt-b-226-ex1",
    "我的生日是五月十二日。": "pt-b-226-ex2",
    "我坐过站了怎么办？": "pt-t-236-ex1",
    "我好像坐过站了，怎么办？": "pt-t-236-ex2",
    "这么贵，还不如自己做饭。": "pt-d-221-ex1",
    "等这么久，还不如坐地铁。": "pt-d-221-ex2",
    "我属龙的。": "pt-b-227-ex1",
    "她属兔的。": "pt-b-227-ex2",
    "我坐过站了，可以补票吗？": "pt-t-237-ex1",
    "车票丢了，可以补票吗？": "pt-t-237-ex2",
    "不妨试试这个方法。": "pt-d-222-ex1",
    "不妨打电话问问。": "pt-d-222-ex2",
    "屋里比外面暖和。": "pt-b-228-ex1",
    "包里面有一本书。": "pt-b-228-ex2",
    "没有座位，站票也行。": "pt-t-238-ex1",
    "站票也行，只要今天能走。": "pt-t-238-ex2",
    "毕竟是第一次，紧张很正常。": "pt-d-223-ex1",
    "毕竟是孩子，别太严格。": "pt-d-223-ex2",
    "请走进来，别站在门口。": "pt-b-229-ex1",
    "他从包里拿出一本书来。": "pt-b-229-ex2",
    "要一张去北京的高铁票。": "pt-t-239-ex1",
    "要一张往返票。": "pt-t-239-ex2",
    "这究竟是怎么回事？": "pt-d-224-ex1",
    "你究竟想去哪儿？": "pt-d-224-ex2",
    "快上车吧，要开了。": "pt-b-230-ex1",
    "我们上地铁吧。": "pt-b-230-ex2",
    "儿童票多少钱？": "pt-t-240-ex1",
    "一米二的儿童票多少钱？": "pt-t-240-ex2",
    "事情终究会解决的。": "pt-d-225-ex1",
    "他终究还是来了。": "pt-d-225-ex2",
    "下一站下车。": "pt-b-231-ex1",
    "我们在这儿下车吧。": "pt-b-231-ex2",
    "学生证有优惠吗？": "pt-t-241-ex1",
    "门票用学生证有优惠吗？": "pt-t-241-ex2",
    "我本来想去的，后来有事。": "pt-d-226-ex1",
    "本来今天应该休息的。": "pt-d-226-ex2",
    "他坐上了去上海的高铁。": "pt-b-232-ex1",
    "我们坐上了最后一班公交。": "pt-b-232-ex2",
    "这张票包含早餐吗？": "pt-t-242-ex1",
    "这张票包含导游吗？": "pt-t-242-ex2",
    "这里原本是一片农田。": "pt-d-227-ex1",
    "我原本打算坐火车去。": "pt-d-227-ex2",
    "超市在银行的左边。": "pt-b-233-ex1",
    "我家在地铁站的南边。": "pt-b-233-ex2",
    "改签要手续费吗？": "pt-t-243-ex1",
    "退这张票要手续费吗？": "pt-t-243-ex2",
    "按说现在应该到了。": "pt-d-228-ex1",
    "按说不应该这么贵。": "pt-d-228-ex2",
    "酒店离机场很近。": "pt-b-234-ex1",
    "学校离超市很近。": "pt-b-234-ex2",
    "我去上海的车在几号站台？": "pt-t-244-ex1",
    "我去北京的站台在哪边？": "pt-t-244-ex2",
    "按理说应该先通知一声。": "pt-d-229-ex1",
    "按理说他不会这么做的。": "pt-d-229-ex2",
    "火车站离市中心很远。": "pt-b-235-ex1",
    "我家离公司很远。": "pt-b-235-ex2",
    "车到了吗？": "pt-t-245-ex1",
    "去机场的车到了吗？": "pt-t-245-ex2",
    "看样子要下雨了。": "pt-d-230-ex1",
    "看样子他不太高兴。": "pt-d-230-ex2",
    "最好吃的是烤鸭。": "pt-b-236-ex1",
    "最便宜的那家是这家。": "pt-b-236-ex2",
    "下一趟是几点？": "pt-t-246-ex1",
    "下一趟大巴是几点？": "pt-t-246-ex2",
    "听你说这家店不错，我们去试试吧。": "pt-d-231-ex1",
    "听你说得很简单，其实很难。": "pt-d-231-ex2",
    "哥哥比我大三岁。": "pt-b-237-ex1",
    "她比弟弟大五岁。": "pt-b-237-ex2",
    "我赶不上这班车了。": "pt-t-247-ex1",
    "我赶不上飞机了。": "pt-t-247-ex2",
    "这么说，你同意喽？": "pt-d-232-ex1",
    "这么说，今天不用去了？": "pt-d-232-ex2",
    "哥哥比弟弟高。": "pt-b-238-ex1",
    "这座楼比那座高。": "pt-b-238-ex2",
    "能快点吗？我赶时间。": "pt-t-248-ex1",
    "师傅能快点吗？我赶时间。": "pt-t-248-ex2",
    "换句话说，就是太贵了。": "pt-d-233-ex1",
    "换句话说，明天再来。": "pt-d-233-ex2",
    "她比我瘦。": "pt-b-239-ex1",
    "小狗比小猫胖。": "pt-b-239-ex2",
    "到了西湖请告诉我。": "pt-t-249-ex1",
    "到了酒店请告诉我。": "pt-t-249-ex2",
    "简单地说，就是价格太高。": "pt-d-234-ex1",
    "简单地说，这个方案不行。": "pt-d-234-ex2",
    "她长得很像妈妈。": "pt-b-240-ex1",
    "弟弟长得像爸爸。": "pt-b-240-ex2",
    "车费一共多少？": "pt-t-250-ex1",
    "两位车费一共多少？": "pt-t-250-ex2",
    "首先，我要说声谢谢。": "pt-d-235-ex1",
    "首先，我们要确定时间。": "pt-d-235-ex2",
    "她穿了一件红色的毛衣。": "pt-b-241-ex1",
    "他穿着蓝色的外套。": "pt-b-241-ex2",
    "我想住两晚。": "pt-t-251-ex1",
    "我想住三晚，有房间吗？": "pt-t-251-ex2",
    "其次，要考虑成本。": "pt-d-236-ex1",
    "其次，要注意安全。": "pt-d-236-ex2",
    "他戴着一副眼镜。": "pt-b-242-ex1",
    "她戴了一顶帽子。": "pt-b-242-ex2",
    "有没有安静的房间？": "pt-t-252-ex1",
    "有没有大一点的房间？": "pt-t-252-ex2",
    "最后，祝大家玩得开心。": "pt-d-237-ex1",
    "最后，请确认一下名单。": "pt-d-237-ex2",
    "我很好，谢谢。你呢？": "pt-b-243-ex1",
    "我要咖啡，你呢？": "pt-b-243-ex2",
    "我可以看一下房间吗？": "pt-t-253-ex1",
    "可以先看一下房间再订吗？": "pt-t-253-ex2",
    "总的来说，这次很成功。": "pt-d-238-ex1",
    "总的来说，价格还可以。": "pt-d-238-ex2",
    "我弟弟跑得很快。": "pt-b-244-ex1",
    "她唱得很好听。": "pt-b-244-ex2",
    "房间可以加床吗？": "pt-t-254-ex1",
    "房间可以吸烟吗？": "pt-t-254-ex2",
    "举个例子，就像这家店。": "pt-d-239-ex1",
    "举个例子，上周就发生过。": "pt-d-239-ex2",
    "别生气了，我们好好说。": "pt-b-245-ex1",
    "别着急了，还有时间。": "pt-b-245-ex2",
    "可以两点退房吗？": "pt-t-255-ex1",
    "可以下午退房吗？": "pt-t-255-ex2",
    "也就是说，你不去了？": "pt-d-240-ex1",
    "也就是说，明天要加班。": "pt-d-240-ex2",
    "太好吃了吧！": "pt-b-246-ex1",
    "这里太漂亮了吧！": "pt-b-246-ex2",
    "退房在几点以前？": "pt-t-256-ex1",
    "明天退房在几点以前？": "pt-t-256-ex2",
    "由此看来，他是不同意的。": "pt-d-241-ex1",
    "由此看来，计划要改。": "pt-d-241-ex2",
    "钱够多吗？": "pt-b-247-ex1",
    "这件衣服够大吗？": "pt-b-247-ex2",
    "请帮我送一条毛巾到房间。": "pt-t-258-ex1",
    "请帮我送两份早餐到房间。": "pt-t-258-ex2",
    "这样一来，大家都方便。": "pt-d-242-ex1",
    "这样一来，时间就够了。": "pt-d-242-ex2",
    "有甜一点的水果吗？": "pt-b-248-ex1",
    "有便宜一点的水果吗？": "pt-b-248-ex2",
    "用手机可以进站吗？": "sv4-taxi-36",
    "地铁怎么扫码？": "sv4-taxi-37",
    "地铁几站？": "sv4-taxi-38",
    "这趟地铁到火车站吗？": "sv4-taxi-39",
    "这是往市区方向吗？": "sv4-taxi-40",
    "我坐过站了。": "sv4-taxi-41",
    "请问怎么换乘？": "sv4-taxi-43",
    "换乘要走多久？": "sv4-taxi-44",
    "地铁站有电梯吗？": "sv4-taxi-45",
    "地铁末班车几点？": "sv4-taxi-46",
    "这附近有公交站吗？": "sv4-taxi-47",
    "几路公交车去机场？": "sv4-taxi-48",
    "公交多久一班？": "sv4-taxi-49",
    "我要坐高铁去杭州。": "sv4-taxi-50",
    "高铁票在网上买吗？": "sv4-taxi-51",
    "高铁提前多久检票？": "sv4-taxi-52",
    "这是高铁还是普通火车？": "sv4-taxi-53",
    "我的座位是几车几号？": "sv4-taxi-54",
    "几号检票口？": "sv4-taxi-55",
    "检票口在这边吗？": "sv4-taxi-56",
    "可以改签吗？": "sv4-taxi-57",
    "退票怎么退？": "sv4-taxi-59",
    "我的车晚点了。": "sv4-taxi-60",
    "车站有寄存行李的吗？": "sv4-taxi-61",
    "候车室在哪边？": "sv4-taxi-62",
    "出租车在哪排队？": "sv4-taxi-63",
    "我要坐夜班车。": "sv4-taxi-64",
    "可以包车吗？": "sv4-taxi-65",
    "包一天多少钱？": "sv4-taxi-66",
    "可以带我去看日出吗？": "sv4-taxi-67",
    "请等我拍个照。": "sv4-taxi-68",
    "我们到了吗？": "sv4-taxi-69",
    "就在这里停吧。": "sv4-taxi-70",
    "谢谢师傅，辛苦了。": "sv4-taxi-71",
    "这是小费。": "sv4-taxi-72",
    "我付现金。": "sv4-taxi-73",
    "路上要多久？": "sv4-taxi-74",
    "这个时段堵吗？": "sv4-taxi-75",
    "我头疼得厉害。": "sv4-hospital-01",
    "我头晕。": "sv4-hospital-02",
    "我发烧了，很难受。": "sv4-hospital-03",
    "我嗓子疼。": "sv4-hospital-04",
    "我咳嗽。": "sv4-hospital-05",
    "我肚子疼。": "sv4-hospital-06",
    "我牙疼。": "sv4-hospital-07",
    "我眼睛不舒服。": "sv4-hospital-08",
    "我皮肤痒。": "sv4-hospital-09",
    "我浑身没劲。": "sv4-hospital-10",
    "我睡不着觉。": "sv4-hospital-11",
    "我吃坏肚子了。": "sv4-hospital-12",
    "我吐了。": "sv4-hospital-13",
    "我喘不上气。": "sv4-hospital-14",
    "我心跳得很快。": "sv4-hospital-15",
    "我受伤了。": "sv4-hospital-16",
    "我摔倒了。": "sv4-hospital-17",
    "我烫伤了手。": "sv4-hospital-18",
    "我扭到脚了。": "sv4-hospital-19",
    "这里流血了。": "sv4-hospital-20",
    "需要缝针吗？": "sv4-hospital-21",
    "要打破伤风针吗？": "sv4-hospital-22",
    "要拍片吗？": "sv4-hospital-23",
    "要抽血吗？": "sv4-hospital-24",
    "药要空腹吃吗？": "sv4-hospital-25",
    "这药要饭前吃吗？": "sv4-hospital-26",
    "一天三次吗？": "sv4-hospital-27",
    "这个药苦吗？": "sv4-hospital-28",
    "有儿童用的吗？": "sv4-hospital-29",
    "我怀孕了。": "sv4-hospital-30",
    "我对头孢过敏。": "sv4-hospital-31",
    "我对花粉过敏。": "sv4-hospital-32",
    "我的疫苗记录在这里。": "sv4-hospital-33",
    "我需要复查吗？": "sv4-hospital-34",
    "我什么时候再来？": "sv4-hospital-35",
    "要休息几天？": "sv4-hospital-36",
    "我可以上班吗？": "sv4-hospital-37",
    "我可以吃辣吗？": "sv4-hospital-38",
    "我需要注意饮食吗？": "sv4-hospital-39",
    "可以喝酒吗？": "sv4-hospital-40",
    "这个病会传染吗？": "sv4-hospital-41",
    "我是不是肺炎？": "sv4-hospital-42",
    "要不要做胃镜？": "sv4-hospital-43",
    "要不要做核酸检测？": "sv4-hospital-44",
    "这里可以打点滴吗？": "sv4-hospital-45",
    "打点滴要多久？": "sv4-hospital-46",
    "我药吃完了。": "sv4-hospital-47",
    "有止咳药吗？": "sv4-hospital-49",
    "有肠胃药吗？": "sv4-hospital-50",
    "有晕车药吗？": "sv4-hospital-51",
    "有创可贴吗？": "sv4-hospital-52",
    "有眼药水吗？": "sv4-hospital-53",
    "有口罩吗？": "sv4-hospital-54",
    "我要买体温计。": "sv4-hospital-55",
    "体温计怎么用？": "sv4-hospital-56",
    "请问药店几点开门？": "sv4-hospital-57",
    "可以送药上门吗？": "sv4-hospital-58",
    "可以用医保吗？": "sv4-hospital-59",
    "我需要收据。": "sv4-hospital-60",
    "请问怎么去急诊？": "sv4-hospital-61",
    "急诊要等多久？": "sv4-hospital-62",
    "我的保险可以报销吗？": "sv4-hospital-63",
    "请给我一份诊断证明。": "sv4-hospital-64",
    "我女儿发烧了。": "sv4-hospital-65",
    "我儿子咳嗽。": "sv4-hospital-66",
    "孩子可以看儿科吗？": "sv4-hospital-67",
    "我父亲胸口疼。": "sv4-hospital-68",
    "我母亲高血压。": "sv4-hospital-69",
    "她怀孕三个月了。": "sv4-hospital-70",
    "请帮我叫一个翻译。": "sv4-hospital-71",
    "医生说什么？": "sv4-hospital-72",
    "检查结果出来了吗？": "sv4-hospital-73",
    "请给我打印化验单。": "sv4-hospital-74",
    "下次预约怎么挂？": "sv4-hospital-75",
    "请帮帮我！": "sv4-emg-01",
    "我遇到了麻烦。": "sv4-emg-02",
    "有人抢我的手机。": "sv4-emg-04",
    "我的钱被偷了。": "sv4-emg-05",
    "我的身份证丢了。": "sv4-emg-06",
    "我的行李不见了。": "sv4-emg-07",
    "我的钥匙丢了。": "sv4-emg-08",
    "我的孩子不见了。": "sv4-emg-09",
    "请帮我找我的孩子。": "sv4-emg-10",
    "他在哪儿？": "sv4-emg-11",
    "她穿红色衣服。": "sv4-emg-12",
    "他今年五岁。": "sv4-emg-13",
    "这是他的照片。": "sv4-emg-14",
    "请通知我家人。": "sv4-emg-15",
    "这是我朋友的电话。": "sv4-emg-16",
    "请打这个电话。": "sv4-emg-17",
    "我可以借用你的电话吗？": "sv4-emg-18",
    "请问这里有人会说英语吗？": "sv4-emg-19",
    "有人会说韩语吗？": "sv4-emg-20",
    "请写下来。": "sv4-emg-21",
    "可以指给我看吗？": "sv4-emg-22",
    "我被人打了。": "sv4-emg-23",
    "有人跟踪我。": "sv4-emg-24",
    "我遇到骗子了。": "sv4-emg-25",
    "他骗了我的钱。": "sv4-emg-26",
    "有警察吗？": "sv4-emg-27",
    "我要报警。": "sv4-emg-28",
    "警察局怎么走？": "sv4-emg-29",
    "我要做笔录。": "sv4-emg-30",
    "这是我的证件。": "sv4-emg-31",
    "我可以走了吗？": "sv4-emg-32",
    "这是事故现场。": "sv4-emg-33",
    "请写一份事故证明。": "sv4-emg-34",
    "他撞了我的车。": "sv4-emg-35",
    "有人受伤了。": "sv4-emg-36",
    "请快叫救护车！": "sv4-emg-37",
    "我的电话号码是……": "sv4-emg-38",
    "我住在……酒店。": "sv4-emg-39",
    "酒店地址在这里。": "sv4-emg-40",
    "我是一个人来旅游的。": "sv4-emg-41",
    "请带我去大使馆。": "sv4-emg-42",
    "大使馆电话是多少？": "sv4-emg-43",
    "我需要办临时护照。": "sv4-emg-45",
    "火警电话是多少？": "sv4-emg-46",
    "119是火警吗？": "sv4-emg-47",
    "120是急救电话吗？": "sv4-emg-48",
    "这里着火了！": "sv4-emg-49",
    "请走楼梯，不要坐电梯。": "sv4-emg-50",
    "地震了！": "sv4-emg-51",
    "请到空地上。": "sv4-emg-52",
    "我需要水。": "sv4-emg-53",
    "我中暑了。": "sv4-emg-54",
    "他晕倒了。": "sv4-emg-55",
    "他没有呼吸了。": "sv4-emg-56",
    "有人会急救吗？": "sv4-emg-57",
    "请帮我把包拿回来。": "sv4-emg-58",
    "这不是我的包。": "sv4-emg-59",
    "这是我的座位。": "sv4-emg-60",
    "有人坐了我的位子。": "sv4-emg-61",
    "请让一下。": "sv4-emg-62",
    "请让开！": "sv4-emg-63",
    "别碰我！": "sv4-emg-64",
    "我不认识他。": "sv4-emg-65",
    "别跟着我。": "sv4-emg-66",
    "我找不到酒店。": "sv4-emg-67",
    "我找不到回酒店的路。": "sv4-emg-68",
    "请送我到安全的地方。": "sv4-emg-69",
    "我一个人害怕。": "sv4-emg-70",
    "可以陪我一会儿吗？": "sv4-emg-71",
    "我今天刚到中国。": "sv4-emg-72",
    "这是我的第一次中国旅行。": "sv4-emg-73",
    "太感谢了！": "sv4-emg-74",
    "你们真好。": "sv4-emg-75",
    "手续费怎么收？": "sv5-bank-06",
    "请给我换一百块零钱。": "sv5-bank-07",
    "麻烦帮我换点零钱。": "sv5-bank-08",
    "我想开个账户。": "sv5-bank-09",
    "开户需要什么证件？": "sv5-bank-10",
    "我可以用护照开户吗？": "sv5-bank-11",
    "请出示您的身份证件。": "sv5-bank-12",
    "我要存钱。": "sv5-bank-14",
    "我要取钱。": "sv5-bank-15",
    "请问这里能取现吗？": "sv5-bank-16",
    "我想转一笔钱。": "sv5-bank-17",
    "转到哪个账户？": "sv5-bank-18",
    "跨行转账要几天？": "sv5-bank-19",
    "我需要填什么表格？": "sv5-bank-20",
    "请在这里签字。": "sv5-bank-21",
    "请在这里按手印。": "sv5-bank-22",
    "密码是多少位？": "sv5-bank-23",
    "密码错了三次被锁了。": "sv5-bank-24",
    "卡片被吞了。": "sv5-bank-25",
    "这台取款机可以用吗？": "sv5-bank-26",
    "取款限额是多少？": "sv5-bank-27",
    "我取五百块。": "sv5-bank-28",
    "请给我打印凭条。": "sv5-bank-29",
    "我想查一下余额。": "sv5-bank-30",
    "我的卡消磁了。": "sv5-bank-31",
    "这张卡挂失了。": "sv5-bank-32",
    "我想办一张银行卡。": "sv5-bank-33",
    "办卡要收年费吗？": "sv5-bank-34",
    "请问汇率牌价在哪里看？": "sv5-bank-35",
    "我只换五百。": "sv5-bank-36",
    "取号机在门口。": "sv5-bank-38",
    "请取号排队。": "sv5-bank-39",
    "前面还有几位？": "sv5-bank-40",
    "请问几号窗口？": "sv5-bank-41",
    "请到三号窗口办理。": "sv5-bank-42",
    "我汇一笔钱到国外。": "sv5-bank-43",
    "汇款要多少手续费？": "sv5-bank-44",
    "收款人的名字怎么写？": "sv5-bank-45",
    "这边的银行几点关门？": "sv5-bank-46",
    "银行中午休息吗？": "sv5-bank-47",
    "周末银行开门吗？": "sv5-bank-48",
    "我需要现金。": "sv5-bank-49",
    "这张卡能在这里用吗？": "sv5-bank-50",
    "大额取款要提前预约。": "sv5-bank-51",
    "我的工资打到这张卡上。": "sv5-bank-52",
    "我想绑定手机号。": "sv5-bank-53",
    "手机号换了怎么改？": "sv5-bank-54",
    "取款机跨行收费吗？": "sv5-bank-55",
    "这里能换零钱吗？": "sv5-bank-56",
    "能给我换几张十块的？": "sv5-bank-57",
    "麻烦给我一些硬币。": "sv5-bank-58",
    "我要存支票。": "sv5-bank-59",
    "这张支票什么时候到账？": "sv5-bank-60",
    "转账成功了。": "sv5-bank-61",
    "麻烦帮我看一下。": "sv5-bank-62",
    "我没有收到钱。": "sv5-bank-63",
    "系统显示已经转出。": "sv5-bank-64",
    "请打印一份交易记录。": "sv5-bank-65",
    "我要开一张存款证明。": "sv5-bank-66",
    "请问这里可以办信用卡吗？": "sv5-bank-67",
    "我的信用卡额度是多少？": "sv5-bank-68",
    "我想提高额度。": "sv5-bank-69",
    "还款日是几号？": "sv5-bank-70",
    "逾期会有什么影响？": "sv5-bank-71",
    "我想办个定期存款。": "sv5-bank-72",
    "活期利息是多少？": "sv5-bank-73",
    "利率又降了。": "sv5-bank-74",
    "汇率今天涨了。": "sv5-bank-75",
    "人民币比美元划算。": "sv5-bank-76",
    "我想换点日元。": "sv5-bank-77",
    "请帮我把这些钱换成人民币。": "sv5-bank-78",
    "换汇要填单子吗？": "sv5-bank-79",
    "请把身份证给我看一下。": "sv5-bank-80",
    "我要销户。": "sv5-bank-81",
    "这是我的签名。": "sv5-bank-82",
    "我明天再来。": "sv5-bank-84",
    "请问这里的汇率是最新的吗？": "sv5-bank-85",
    "能帮我把钱存在这个账户吗？": "sv5-bank-86",
    "这个账户是公司的。": "sv5-bank-87",
    "请查一下这笔有没有到账。": "sv5-bank-88",
    "我的卡过期了。": "sv5-bank-89",
    "能补办一张新卡吗？": "sv5-bank-90",
    "补卡需要多久？": "sv5-bank-91",
    "请把收据给我。": "sv5-bank-92",
    "我想取两万块现金。": "sv5-bank-93",
    "超过五万要登记。": "sv5-bank-94",
    "请填写资金来源。": "sv5-bank-95",
    "请在这里写上电话号码。": "sv5-bank-96",
    "请问可以扫码转账吗？": "sv5-bank-97",
    "收款码给我看一下。": "sv5-bank-98",
    "我扫你了。": "sv5-bank-99",
    "已经付过去了。": "sv5-bank-100",
    "派出所怎么走？": "sv5-police-06",
    "我丢了一个包。": "sv5-police-07",
    "我的护照丢了。": "sv5-police-08",
    "我的护照被偷了。": "sv5-police-09",
    "我的包里有护照和现金。": "sv5-police-10",
    "什么时候丢的？": "sv5-police-11",
    "在哪里丢的？": "sv5-police-12",
    "我也记不清了。": "sv5-police-13",
    "应该是在地铁上丢的。": "sv5-police-14",
    "可能落在出租车上了。": "sv5-police-15",
    "里面有重要的东西。": "sv5-police-16",
    "请帮我做个笔录。": "sv5-police-17",
    "我需要一份报案证明。": "sv5-police-18",
    "这份证明能给我吗？": "sv5-police-19",
    "我要挂失。": "sv5-police-20",
    "我要补办护照。": "sv5-police-21",
    "请给大使馆打电话。": "sv5-police-22",
    "大使馆的电话是多少？": "sv5-police-23",
    "我的银行卡丢了。": "sv5-police-24",
    "我要冻结银行卡。": "sv5-police-25",
    "有人捡到了我的东西。": "sv5-police-26",
    "失物招领处在哪儿？": "sv5-police-27",
    "我来取回我的包。": "sv5-police-28",
    "这是我的身份证明。": "sv5-police-29",
    "我住在和平饭店。": "sv5-police-30",
    "我们是外国游客。": "sv5-police-31",
    "我没有带身份证。": "sv5-police-32",
    "我的行李找不到了。": "sv5-police-33",
    "行李箱被偷了。": "sv5-police-34",
    "里面有我的衣服和电脑。": "sv5-police-35",
    "监控能看一下吗？": "sv5-police-36",
    "附近的摄像头拍到了吗？": "sv5-police-37",
    "有人抢了我的手机。": "sv5-police-38",
    "我的包被人划了。": "sv5-police-39",
    "我的手机被抢了。": "sv5-police-40",
    "那个小偷往哪个方向跑了？": "sv5-police-41",
    "他穿黑色衣服。": "sv5-police-42",
    "他大概三十岁。": "sv5-police-43",
    "我记得他的样子。": "sv5-police-44",
    "请问去哪里报案？": "sv5-police-45",
    "需要带什么材料？": "sv5-police-46",
    "我需要一名翻译。": "sv5-police-47",
    "有人会说英语吗？": "sv5-police-48",
    "请说慢一点，我不太懂。": "sv5-police-49",
    "我不明白。": "sv5-police-50",
    "我在哪个派出所？": "sv5-police-51",
    "这个案子怎么查？": "sv5-police-52",
    "要多久能查到？": "sv5-police-53",
    "请给我案件编号。": "sv5-police-54",
    "有消息请打这个电话。": "sv5-police-55",
    "这是我的电话。": "sv5-police-56",
    "我住在这里附近。": "sv5-police-57",
    "我找不到我的孩子了。": "sv5-police-58",
    "我的孩子找不到了。": "sv5-police-59",
    "请帮我广播一下。": "sv5-police-60",
    "我的车被撞了。": "sv5-police-61",
    "对方跑了。": "sv5-police-62",
    "我记下了他的车牌号。": "sv5-police-63",
    "我要报交通事故。": "sv5-police-64",
    "我受伤了，需要去医院。": "sv5-police-65",
    "有人受伤，请帮帮忙。": "sv5-police-66",
    "我叫救护车。": "sv5-police-67",
    "请不要动现场。": "sv5-police-68",
    "我拍了照片。": "sv5-police-69",
    "这是发生的时间和地点。": "sv5-police-70",
    "我怀疑他是骗子。": "sv5-police-71",
    "他把我的钱骗走了。": "sv5-police-72",
    "这是诈骗电话。": "sv5-police-73",
    "不要转账给他。": "sv5-police-74",
    "我的账户被盗了。": "sv5-police-75",
    "有人在网上冒充我。": "sv5-police-76",
    "我要查一下证件。": "sv5-police-77",
    "我的签证过期了。": "sv5-police-78",
    "怎么办延期？": "sv5-police-79",
    "请问出入境管理局在哪儿？": "sv5-police-80",
    "我被困在电梯里了。": "sv5-police-81",
    "请快来救人。": "sv5-police-82",
    "这里有人晕倒了。": "sv5-police-83",
    "我的东西落在大巴上了。": "sv5-police-84",
    "请问怎么联系司机？": "sv5-police-85",
    "公交车公司电话是多少？": "sv5-police-86",
    "我坐的出租车是蓝色的。": "sv5-police-87",
    "我记得司机的名字。": "sv5-police-88",
    "请帮我查一下失物。": "sv5-police-89",
    "我的东西找到了。": "sv5-police-90",
    "太感谢你们了。": "sv5-police-91",
    "可以给我一份回执吗？": "sv5-police-92",
    "请在笔录上签字。": "sv5-police-93",
    "我确认内容没错。": "sv5-police-94",
    "这不是我的东西。": "sv5-police-95",
    "这是别人的包。": "sv5-police-96",
    "请问有监控室吗？": "sv5-police-97",
    "请帮我看看这个监控。": "sv5-police-98",
    "我不想追究了。": "sv5-police-99",
    "谢谢警察同志。": "sv5-police-100",
    "老人有优惠吗？": "sv5-ticket-06",
    "今天还有票吗？": "sv5-ticket-07",
    "明天的票还有吗？": "sv5-ticket-08",
    "请给我两张靠前的座位。": "sv5-ticket-09",
    "我要两张连座的。": "sv5-ticket-10",
    "几点开始售票？": "sv5-ticket-11",
    "可以网上预订吗？": "sv5-ticket-12",
    "需要提前预约吗？": "sv5-ticket-13",
    "我想预约今天下午的。": "sv5-ticket-14",
    "请扫这个二维码。": "sv5-ticket-15",
    "门票在哪个入口进？": "sv5-ticket-16",
    "入口在哪里？": "sv5-ticket-17",
    "出口在那边。": "sv5-ticket-18",
    "请问检票口在哪里？": "sv5-ticket-19",
    "请问这里要排队吗？": "sv5-ticket-20",
    "排队的人好多啊。": "sv5-ticket-21",
    "这个队是买票的吗？": "sv5-ticket-22",
    "请问要等多久？": "sv5-ticket-23",
    "大概还要一个小时。": "sv5-ticket-24",
    "请出示您的门票。": "sv5-ticket-25",
    "请把票拿好。": "sv5-ticket-26",
    "这张票今天有效吗？": "sv5-ticket-27",
    "门票可以退吗？": "sv5-ticket-28",
    "可以改日期吗？": "sv5-ticket-29",
    "可以带水进去吗？": "sv5-ticket-30",
    "不能用三脚架。": "sv5-ticket-32",
    "不能用闪光灯。": "sv5-ticket-33",
    "请勿触摸展品。": "sv5-ticket-34",
    "请勿大声喧哗。": "sv5-ticket-35",
    "这附近有洗手间吗？": "sv5-ticket-36",
    "寄存处在哪里？": "sv5-ticket-37",
    "小件寄存要收费吗？": "sv5-ticket-38",
    "讲解器在哪里租？": "sv5-ticket-39",
    "有英文讲解吗？": "sv5-ticket-40",
    "有中文导览吗？": "sv5-ticket-41",
    "导游几点出发？": "sv5-ticket-42",
    "这个景点值得去吗？": "sv5-ticket-43",
    "这里的景色太美了。": "sv5-ticket-44",
    "帮我拍张照好吗？": "sv5-ticket-45",
    "请问最佳拍照点在哪里？": "sv5-ticket-46",
    "请问观景台怎么走？": "sv5-ticket-47",
    "请问缆车在哪里坐？": "sv5-ticket-48",
    "缆车多少钱一位？": "sv5-ticket-49",
    "上山的巴士在哪里坐？": "sv5-ticket-50",
    "请问往山上走是这条路吗？": "sv5-ticket-51",
    "走上去要多久？": "sv5-ticket-52",
    "大概四十分钟。": "sv5-ticket-53",
    "有讲解的耳机吗？": "sv5-ticket-54",
    "可以租轮椅吗？": "sv5-ticket-55",
    "有婴儿车吗？": "sv5-ticket-56",
    "儿童需要买票吗？": "sv5-ticket-57",
    "一米二以下的孩子要买票吗？": "sv5-ticket-58",
    "请问团体票怎么买？": "sv5-ticket-59",
    "我们一共有十个人。": "sv5-ticket-60",
    "我想退一张票。": "sv5-ticket-61",
    "我的票丢了怎么办？": "sv5-ticket-62",
    "网上买的票怎么取？": "sv5-ticket-63",
    "取票机在哪里？": "sv5-ticket-64",
    "需要身份证吗？": "sv5-ticket-65",
    "请刷身份证进去。": "sv5-ticket-66",
    "可以微信支付吗？": "sv5-ticket-67",
    "只收现金。": "sv5-ticket-68",
    "请问可以开发票吗？": "sv5-ticket-69",
    "请给我一张地图。": "sv5-ticket-70",
    "这里有语音导览吗？": "sv5-ticket-71",
    "这个景点几点关门？": "sv5-ticket-72",
    "最后入场是几点？": "sv5-ticket-73",
    "周一闭馆吗？": "sv5-ticket-74",
    "今天开放吗？": "sv5-ticket-75",
    "门票包含导游吗？": "sv5-ticket-76",
    "里面可以吃饭吗？": "sv5-ticket-77",
    "里面有没有纪念品店？": "sv5-ticket-78",
    "纪念品多少钱？": "sv5-ticket-79",
    "我想买这个明信片。": "sv5-ticket-80",
    "可以盖纪念章吗？": "sv5-ticket-81",
    "请问盖章的地方在哪里？": "sv5-ticket-82",
    "这个展馆要预约吗？": "sv5-ticket-83",
    "请问哪个馆最值得看？": "sv5-ticket-84",
    "这个项目要另外收费吗？": "sv5-ticket-85",
    "我想玩这个项目。": "sv5-ticket-86",
    "要等多久才能玩？": "sv5-ticket-87",
    "最早一场是几点？": "sv5-ticket-88",
    "最晚一场是几点？": "sv5-ticket-89",
    "演出时长多久？": "sv5-ticket-90",
    "座位是自由入座吗？": "sv5-ticket-91",
    "请问我的座位在哪里？": "sv5-ticket-92",
    "请问怎么去博物馆？": "sv5-ticket-93",
    "这个景点需要提前预约。": "sv5-ticket-94",
    "我把门票弄丢了。": "sv5-ticket-95",
    "请再给我一张票。": "sv5-ticket-96",
    "这张票可以多次进入吗？": "sv5-ticket-97",
    "麻烦你了，谢谢。": "sv5-ticket-99",
    "今天真开心。": "sv5-ticket-100",
    "要实名登记吗？": "sv5-mobile-06",
    "一天多少钱？": "sv5-mobile-07",
    "一个月的套餐多少钱？": "sv5-mobile-08",
    "流量有多少？": "sv5-mobile-09",
    "通话时间有多少？": "sv5-mobile-10",
    "能打国际电话吗？": "sv5-mobile-11",
    "这张卡能上网吗？": "sv5-mobile-12",
    "帮我开一下数据。": "sv5-mobile-13",
    "我的手机没信号。": "sv5-mobile-14",
    "这里信号不太好。": "sv5-mobile-15",
    "这里有无线网吗？": "sv5-mobile-16",
    "无线网的密码是多少？": "sv5-mobile-17",
    "请问怎么连网？": "sv5-mobile-18",
    "我连不上。": "sv5-mobile-19",
    "帮我重新开机一下。": "sv5-mobile-20",
    "手机没电了。": "sv5-mobile-21",
    "请问有充电宝吗？": "sv5-mobile-22",
    "可以借一下充电器吗？": "sv5-mobile-23",
    "有充电线吗？": "sv5-mobile-24",
    "能帮我充值吗？": "sv5-mobile-25",
    "我想充五十块话费。": "sv5-mobile-26",
    "话费快没了。": "sv5-mobile-27",
    "余额还有多少？": "sv5-mobile-28",
    "怎么查话费？": "sv5-mobile-29",
    "请帮我查一下。": "sv5-mobile-30",
    "我收到一条短信。": "sv5-mobile-31",
    "验证码是多少？": "sv5-mobile-32",
    "我没收到验证码。": "sv5-mobile-33",
    "请重新发送一遍。": "sv5-mobile-34",
    "这个号码能过户吗？": "sv5-mobile-35",
    "我想注销这张卡。": "sv5-mobile-36",
    "请问怎么解绑？": "sv5-mobile-37",
    "帮我换一张卡。": "sv5-mobile-38",
    "手机卡太小了。": "sv5-mobile-39",
    "有小卡吗？": "sv5-mobile-40",
    "他走得很快，我跟不上。": "pt-b-249-ex1",
    "请说得慢一点。": "pt-b-249-ex2",
    "房间里没有热水。": "pt-t-259-ex1",
    "房间里没有毛巾。": "pt-t-259-ex2",
    "快点走吧，不然要迟到了。": "pt-d-243-ex1",
    "多穿点，不然会冷。": "pt-d-243-ex2",
    "现在是三点二十分。": "pt-b-250-ex1",
    "会议七点四十五分开始。": "pt-b-250-ex2",
    "我不需要打扫了。": "pt-t-260-ex1",
    "我不需要加床了。": "pt-t-260-ex2",
    "请准时到，否则会错过。": "pt-d-244-ex1",
    "需要提前预约，否则没有位置。": "pt-d-244-ex2",
    "我想学游泳很久了。": "pt-b-251-ex1",
    "他想去中国很久了。": "pt-b-251-ex2",
    "再过十分钟，请来打扫。": "pt-t-261-ex1",
    "再过半小时，请来打扫。": "pt-t-261-ex2",
    "要不我们明天再去吧。": "pt-d-245-ex1",
    "要不先吃饭再走？": "pt-d-245-ex2",
    "他睡了十个小时了。": "pt-b-252-ex1",
    "我学了三年中文了。": "pt-b-252-ex2",
    "请给我两张纸巾。": "pt-t-262-ex1",
    "请给我三张票。": "pt-t-262-ex2",
    "今天太晚了，再说也来不及。": "pt-d-246-ex1",
    "再说，他也不一定同意。": "pt-d-246-ex2",
    "女儿快六岁了。": "pt-b-253-ex1",
    "爷爷快八十岁了。": "pt-b-253-ex2",
    "这个有没有红色的？": "pt-t-263-ex1",
    "这个有没有小一点的？": "pt-t-263-ex2",
    "现在下雨，况且路又远。": "pt-d-247-ex1",
    "他很有经验，况且又肯学。": "pt-d-247-ex2",
    "我们认识已经十年了。": "pt-b-254-ex1",
    "这家店已经开了二十年了。": "pt-b-254-ex2",
    "我可以试一下这双鞋吗？": "pt-t-264-ex1",
    "我可以试一下那辆车吗？": "pt-t-264-ex2",
    "大人都不行，何况孩子。": "pt-d-248-ex1",
    "这么贵的东西，何况买两个。": "pt-d-248-ex2",
    "从早上到晚上一直在下雨。": "pt-b-255-ex1",
    "从上周到今天我一直在加班。": "pt-b-255-ex2",
    "这件外套好看吗？": "pt-t-265-ex1",
    "这件裙子好看吗？": "pt-t-265-ex2",
    "他不仅会说中文，还会说日语。": "pt-d-249-ex1",
    "这家店不仅便宜，还好吃。": "pt-d-249-ex2",
    "菜太多了，少点两个吧。": "pt-b-256-ex1",
    "话太多了，少说点吧。": "pt-b-256-ex2",
    "这个尺码合身吗？": "pt-t-266-ex1",
    "这件衬衫合身吗？": "pt-t-266-ex2",
    "他既不喝酒，也不抽烟。": "pt-d-250-ex1",
    "这件衣服既不贵，也不难看。": "pt-d-250-ex2",
    "哪有这么贵的水果啊！": "pt-b-257-ex1",
    "哪有这种事啊！": "pt-b-257-ex2",
    "有没有别的颜色？": "pt-t-267-ex1",
    "有没有别的蓝色的？": "pt-t-267-ex2",
    "这个包太贵了，我买不起。": "pt-d-251-ex1",
    "这种餐厅我们吃得起。": "pt-d-251-ex2",
    "这双鞋太小了，有没有大一点的？": "pt-b-258-ex1",
    "这个包太小了，有没有大一点的？": "pt-b-258-ex2",
    "我穿中号。": "pt-t-268-ex1",
    "我穿三十八号。": "pt-t-268-ex2",
    "冰箱里放得下吗？": "pt-d-252-ex1",
    "这么多菜，桌子放不下。": "pt-d-252-ex2",
    "这碗面不够辣。": "pt-b-259-ex1",
    "房间不够干净。": "pt-b-259-ex2",
    "就这个吧，多少钱？": "pt-t-270-ex1",
    "颜色不错，就这个吧。": "pt-t-270-ex2",
    "这个箱子装得开吗？": "pt-d-253-ex1",
    "桌子太小，坐不开这么多人。": "pt-d-253-ex2",
    "太多了，我吃不了。": "pt-b-260-ex1",
    "这么远，今天去不了。": "pt-b-260-ex2",
    "我要两斤苹果。": "pt-t-271-ex1",
    "我要一斤牛肉。": "pt-t-271-ex2",
    "这件衣服很结实，穿得住。": "pt-d-254-ex1",
    "这么热的房间，我住不住。": "pt-d-254-ex2",
    "这么多菜，吃得完吗？": "pt-b-261-ex1",
    "作业太多，写不完。": "pt-b-261-ex2",
    "帮我分开装，谢谢。": "pt-t-272-ex1",
    "这三个苹果帮我分开装。": "pt-t-272-ex2",
    "这个箱子太重了，搬不动。": "pt-d-255-ex1",
    "两个人的话推得动。": "pt-d-255-ex2",
    "这道菜做起来很简单。": "pt-b-262-ex1",
    "这个包背起来很舒服。": "pt-b-262-ex2",
    "这个西瓜能帮我切一下吗？": "pt-t-273-ex1",
    "这只烤鸡能帮我切一下吗？": "pt-t-273-ex2",
    "你猜得出来吗？": "pt-d-256-ex1",
    "这个办法我想不出来。": "pt-d-256-ex2",
    "雨一直下，我们还是等下去吧。": "pt-b-263-ex1",
    "不要放弃，继续跑下去！": "pt-b-263-ex2",
    "这个怎么吃？要剥皮吗？": "pt-t-274-ex1",
    "这个怎么吃？要加热吗？": "pt-t-274-ex2",
    "我终于买到票了。": "pt-d-257-ex1",
    "我找到了你的钱包。": "pt-d-257-ex2",
    "我想出来了！": "pt-b-264-ex1",
    "这个字我写不出来。": "pt-b-264-ex2",
    "这里有什么推荐的吗？": "pt-t-275-ex1",
    "这里有什么好吃的推荐的吗？": "pt-t-275-ex2",
    "我把钥匙弄丢了。": "pt-d-258-ex1",
    "他把杯子打破了。": "pt-d-258-ex2",
    "他跑上山去了。": "pt-b-265-ex1",
    "请坐下来。": "pt-b-265-ex2",
    "我不吃辣，要不辣的。": "pt-t-276-ex1",
    "小朋友吃，要不辣的。": "pt-t-276-ex2",
    "车被开走了。": "pt-d-259-ex1",
    "门被关上了。": "pt-d-259-ex2",
    "桌子上有一本书。": "pt-b-266-ex1",
    "墙上有一幅画。": "pt-b-266-ex2",
    "请再来一份。": "pt-t-278-ex1",
    "请再要一份米饭。": "pt-t-278-ex2",
    "他给我打了个电话。": "pt-d-260-ex1",
    "我给妈妈买了礼物。": "pt-d-260-ex2",
    "学校门口有一家文具店。": "pt-b-267-ex1",
    "医院门口有很多出租车。": "pt-b-267-ex2",
    "可以换个位置吗？": "pt-t-279-ex1",
    "可以换个杯子吗？": "pt-t-279-ex2",
    "我去过两次北京。": "pt-d-261-ex1",
    "这个电影我看了三次。": "pt-d-261-ex2",
    "房间里有两张床。": "pt-b-268-ex1",
    "冰箱里有一些水果。": "pt-b-268-ex2",
    "菜上齐了吗？": "pt-t-280-ex1",
    "我们点的菜上齐了吗？": "pt-t-280-ex2",
    "我一次也没去过游泳池。": "pt-d-262-ex1",
    "这种菜我一次也没吃过。": "pt-d-262-ex2",
    "桌子中间有一盘花。": "pt-b-269-ex1",
    "两个房子中间有一棵树。": "pt-b-269-ex2",
    "我们还没上米饭。": "pt-t-281-ex1",
    "我们还没上汤。": "pt-t-281-ex2",
    "他从来没迟到过。": "pt-d-263-ex1",
    "我从来没吃过这么辣的菜。": "pt-d-263-ex2",
    "妹妹跟我一样高。": "pt-b-270-ex1",
    "他跟他爸爸一样忙。": "pt-b-270-ex2",
    "可以分开结账吗？": "pt-t-282-ex1",
    "我们想分开结账，可以吗？": "pt-t-282-ex2",
    "从明天起开始早起。": "pt-d-264-ex1",
    "从九月起我们换课了。": "pt-d-264-ex2",
    "今天比昨天还热。": "pt-b-271-ex1",
    "他比我想象的还能干。": "pt-b-271-ex2",
    "可以用信用卡吗？": "pt-t-284-ex1",
    "可以用礼品卡吗？": "pt-t-284-ex2",
    "报名到周五为止。": "pt-d-265-ex1",
    "到今天为止，已经下了三天雨。": "pt-d-265-ex2",
    "今天冷得不得了。": "pt-b-272-ex1",
    "他高兴得不得了。": "pt-b-272-ex2",
    "这里能刷卡吗？": "pt-t-285-ex1",
    "这里能刷银联卡吗？": "pt-t-285-ex2",
    "在八点之前到公司。": "pt-d-266-ex1",
    "在吃饭之后吃药。": "pt-d-266-ex2",
    "三个里面最好吃的。": "pt-b-273-ex1",
    "十个人里最高的。": "pt-b-273-ex2",
    "找零，谢谢。": "pt-t-286-ex1",
    "零钱不用找了。": "pt-t-286-ex2",
    "自从搬到上海，他就爱吃甜的了。": "pt-d-267-ex1",
    "自从买了车，他天天开车上班。": "pt-d-267-ex2",
    "每天我都喝咖啡。": "pt-b-274-ex1",
    "每周去一次超市。": "pt-b-274-ex2",
    "可以打包剩下的菜吗？": "pt-t-287-ex1",
    "可以打包一份牛肉面吗？": "pt-t-287-ex2",
    "他躺着看手机。": "pt-d-268-ex1",
    "她笑着跟我们打招呼。": "pt-d-268-ex2",
    "以前我不会开车。": "pt-b-275-ex1",
    "以前这里是一家书店。": "pt-b-275-ex2",
    "有没有袋子？": "pt-t-288-ex1",
    "有没有大一点的袋子？": "pt-t-288-ex2",
    "包里的手机响了。": "pt-d-269-ex1",
    "冰箱里的牛奶过期了。": "pt-d-269-ex2",
    "原来你也住在上海！": "pt-b-276-ex1",
    "原来他是我的老乡。": "pt-b-276-ex2",
    "可以送到酒店吗？": "pt-t-289-ex1",
    "可以送到房间里吗？": "pt-t-289-ex2",
    "我最喜欢的是成都的火锅。": "pt-d-270-ex1",
    "最担心的是天气。": "pt-d-270-ex2",
    "一开始我一个字都不认识。": "pt-b-277-ex1",
    "一开始有点紧张。": "pt-b-277-ex2",
    "外卖要二十分钟吗？": "pt-t-290-ex1",
    "外卖要多久？": "pt-t-290-ex2",
    "他在房间里走来走去。": "pt-d-271-ex1",
    "我想来想去，还是不去了。": "pt-d-271-ex2",
    "后来我慢慢习惯了。": "pt-b-278-ex1",
    "后来我们换了新的房子。": "pt-b-278-ex2",
    "我想退货，可以吗？": "pt-t-291-ex1",
    "这个不合身，我想退货。": "pt-t-291-ex2",
    "他在商场里东看看西看看。": "pt-d-272-ex1",
    "小狗东闻闻西闻闻。": "pt-d-272-ex2",
    "现在我能看懂菜单了。": "pt-b-279-ex1",
    "现在天气凉快了。": "pt-b-279-ex2",
    "这个坏了，能换吗？": "pt-t-292-ex1",
    "插头坏了，能换吗？": "pt-t-292-ex2",
    "这里的风景一个比一个美。": "pt-d-273-ex1",
    "这座城市一年比一年漂亮。": "pt-d-273-ex2",
    "这个西瓜是八块五毛。": "pt-b-280-ex1",
    "一杯奶茶是十二块五毛。": "pt-b-280-ex2",
    "我想找一个理发店。": "pt-t-293-ex1",
    "我想找一个能换钱的地方。": "pt-t-293-ex2",
    "天气越来越冷了。": "pt-d-274-ex1",
    "他越来越喜欢学中文了。": "pt-d-274-ex2",
    "一共三十块，谢谢。": "pt-b-281-ex1",
    "一共五个人，刚好。": "pt-b-281-ex2",
    "请问餐厅在哪一层？": "pt-t-294-ex1",
    "请问免税店在哪一层？": "pt-t-294-ex2",
    "他听着听着就睡着了。": "pt-d-275-ex1",
    "我们走着走着就迷路了。": "pt-d-275-ex2",
    "钱包里还剩五十块。": "pt-b-282-ex1",
    "只剩一百块了，得省着花。": "pt-b-282-ex2",
    "这里几点关门？": "pt-t-295-ex1",
    "商场几点关门？": "pt-t-295-ex2",
    "越想越生气。": "pt-d-276-ex1",
    "这本书越看越有意思。": "pt-d-276-ex2",
    "老板找我五块。": "pt-b-283-ex1",
    "收银员找错了钱。": "pt-b-283-ex2",
    "明天开门吗？": "pt-t-296-ex1",
    "明天上午开门吗？": "pt-t-296-ex2",
    "他越说越激动。": "pt-d-277-ex1",
    "雨越下越大。": "pt-d-277-ex2",
    "太贵了，便宜十块吧。": "pt-b-284-ex1",
    "太贵了，便宜五块吧。": "pt-b-284-ex2",
    "可以帮我拍照吗？": "pt-t-297-ex1",
    "可以帮我在这里拍一张吗？": "pt-t-297-ex2",
    "这个好吃是好吃，就是有点咸。": "pt-d-278-ex1",
    "这件漂亮是漂亮，就是有点贵。": "pt-d-278-ex2",
    "你就当没听见吧。": "pt-b-285-ex1",
    "就当是帮我一个忙吧。": "pt-b-285-ex2",
    "这个菜用中文怎么说？": "pt-t-298-ex1",
    "这个菜名用中文怎么说？": "pt-t-298-ex2",
    "东西便宜倒是便宜，可是质量一般。": "pt-d-279-ex1",
    "房间大倒是大，可是有点旧。": "pt-d-279-ex2",
    "请把菜单拿给我。": "pt-b-286-ex1",
    "他拿了一杯水给我。": "pt-b-286-ex2",
    "请帮我叫一辆出租车。": "pt-t-299-ex1",
    "请帮我叫一辆出租车到机场。": "pt-t-299-ex2",
    "票是有的，就是有点贵。": "pt-d-280-ex1",
    "位置是有的，就是有点远。": "pt-d-280-ex2",
    "我把书借给朋友了。": "pt-b-287-ex1",
    "能借给我一支笔吗？": "pt-b-287-ex2",
    "这个需要预约吗？": "pt-t-300-ex1",
    "这家餐厅需要预约吗？": "pt-t-300-ex2",
    "他说走就走。": "pt-d-281-ex1",
    "说买就买，他真买了一个。": "pt-d-281-ex2",
    "这个礼物送给你。": "pt-b-288-ex1",
    "他把花送给了妈妈。": "pt-b-288-ex2",
    "我咳嗽好几天了。": "pt-t-301-ex1",
    "我头疼好几天了。": "pt-t-301-ex2",
    "想吃就吃吧。": "pt-d-282-ex1",
    "想去就去吧，不用问我。": "pt-d-282-ex2",
    "我帮你拿包吧。": "pt-b-289-ex1",
    "他帮我拿了一个箱子。": "pt-b-289-ex2",
    "医生，需要打针吗？": "pt-t-302-ex1",
    "吃药就行，还是需要打针吗？": "pt-t-302-ex2",
    "爱吃就多吃点。": "pt-d-283-ex1",
    "爱信不信。": "pt-d-283-ex2",
    "请把钥匙给前台。": "pt-b-290-ex1",
    "把钱给司机就行。": "pt-b-290-ex2",
    "这个药怎么吃？饭前还是饭后？": "pt-t-303-ex1",
    "这个药怎么吃？一天几次？": "pt-t-303-ex2",
    "只要身份证就行。": "pt-d-284-ex1",
    "只要有网络就行。": "pt-d-284-ex2",
    "今天我请你吃火锅。": "pt-b-291-ex1",
    "他请我吃了一顿大餐。": "pt-b-291-ex2",
    "这个药一天吃几次？": "pt-t-304-ex1",
    "一天吃几次，一次几片？": "pt-t-304-ex2",
    "打个电话就行。": "pt-d-285-ex1",
    "填个表就行。": "pt-d-285-ex2",
    "这个我拍给你看。": "pt-b-292-ex1",
    "我把地址发给你看。": "pt-b-292-ex2",
    "可以去社区医院打针吗？": "pt-t-306-ex1",
    "可以去诊所打针吗？": "pt-t-306-ex2",
    "随便吃什么都行。": "pt-d-286-ex1",
    "随便坐哪个位置都行。": "pt-d-286-ex2",
    "不好意思，让你等了很久。": "pt-b-293-ex1",
    "别让客人等太久。": "pt-b-293-ex2",
    "我的保险在这里能用吗？": "pt-t-307-ex1",
    "旅游保险能报销吗？": "pt-t-307-ex2",
    "什么颜色都行。": "pt-d-287-ex1",
    "什么时间都行。": "pt-d-287-ex2",
    "我叫师傅来修一下。": "pt-b-294-ex1",
    "老板叫服务员来结账。": "pt-b-294-ex2",
    "可以开诊断证明吗？": "pt-t-308-ex1",
    "可以开一份生病证明吗？": "pt-t-308-ex2",
    "怎么做都行，你决定。": "pt-d-288-ex1",
    "怎么切都行。": "pt-d-288-ex2",
    "把作业写完再玩。": "pt-b-295-ex1",
    "把饭吃完，别浪费。": "pt-b-295-ex2",
    "我找不到我的护照了。": "pt-t-311-ex1",
    "我找不到回酒店的路了。": "pt-t-311-ex2",
    "去哪儿都行。": "pt-d-289-ex1",
    "坐哪儿都行。": "pt-d-289-ex2",
    "别忘了带伞。": "pt-b-296-ex1",
    "别忘了明天开会。": "pt-b-296-ex2",
    "可以帮我报警吗？": "pt-t-312-ex1",
    "我的包被偷了，可以帮我报警吗？": "pt-t-312-ex2",
    "什么时候都行，你定。": "pt-d-290-ex1",
    "你什么时候来都行。": "pt-d-290-ex2",
    "记得吃药。": "pt-b-297-ex1",
    "记得关灯。": "pt-b-297-ex2",
    "请帮我联系中国大使馆。": "pt-t-313-ex1",
    "请帮我联系我的酒店。": "pt-t-313-ex2",
    "东西太多，吃不完 了。": "pt-d-291-ex1",
    "工作太多，做不完了。": "pt-d-291-ex2",
    "没想到这么快就到了。": "pt-b-298-ex1",
    "没想到今天这么多人。": "pt-b-298-ex2",
    "这是紧急情况，请马上帮忙。": "pt-t-314-ex1",
    "这是紧急情况，请快点。": "pt-t-314-ex2",
    "太多人了，我们换个地方吧。": "pt-d-292-ex1",
    "太多话了，简单说。": "pt-d-292-ex2",
    "原来如此，我明白了。": "pt-b-299-ex1",
    "原来如此，怪不得你这么高兴。": "pt-b-299-ex2",
    "我迷路了，能帮帮我吗？": "pt-t-315-ex1",
    "不好意思，我迷路了。": "pt-t-315-ex2",
    "米饭少给我点。": "pt-d-293-ex1",
    "你少说两句吧。": "pt-d-293-ex2",
    "他就是我们的新同事啊。": "pt-b-300-ex1",
    "这就是我们要找的地方啊。": "pt-b-300-ex2",
    "可以借我手机用一下吗？": "pt-t-316-ex1",
    "可以借我充电器用一下吗？": "pt-t-316-ex2",
    "走快点，要迟到了。": "pt-d-294-ex1",
    "说快点，我没时间了。": "pt-d-294-ex2",
    "他写得不太整齐。": "pt-b-301-ex1",
    "你说得不清楚，再说一遍。": "pt-b-301-ex2",
    "我的电话没电了，能充电吗？": "pt-t-317-ex1",
    "不好意思，我的电话没电了。": "pt-t-317-ex2",
    "开车慢点，安全第一。": "pt-d-295-ex1",
    "吃药慢点，别噎着。": "pt-d-295-ex2",
    "这是你的手机吗？": "pt-b-302-ex1",
    "你是老师吗？": "pt-b-302-ex2",
    "这里有充电的地方吗？": "pt-t-318-ex1",
    "附近有充电的地方吗？": "pt-t-318-ex2",
    "别走那么快，我跟不上。": "pt-d-296-ex1",
    "别吃那么急，对胃不好。": "pt-d-296-ex2",
    "这里有咖啡还是茶？": "pt-b-303-ex1",
    "超市里有苹果还是香蕉？": "pt-b-303-ex2",
    "我把手机忘在出租车上了。": "pt-t-319-ex1",
    "我把伞忘在餐厅了。": "pt-t-319-ex2",
    "别吃太多，会不舒服。": "pt-d-297-ex1",
    "别熬夜太晚。": "pt-d-297-ex2",
    "吃饭的时候不要看手机。": "pt-b-304-ex1",
    "开车的时候要小心。": "pt-b-304-ex2",
    "请帮我打个电话给酒店。": "pt-t-320-ex1",
    "请帮我打个急救电话。": "pt-t-320-ex2",
    "他吃起来就停不下来。": "pt-d-298-ex1",
    "这个手机用起来很方便。": "pt-d-298-ex2",
    "出门以前要关窗。": "pt-b-305-ex1",
    "睡觉以前不要喝咖啡。": "pt-b-305-ex2",
    "需要多少钱押金？": "pt-t-321-ex1",
    "租车需要多少钱押金？": "pt-t-321-ex2",
    "工作归工作，生活归生活。": "pt-d-299-ex1",
    "你是你，他是他，别混在一起。": "pt-d-299-ex2",
    "弟弟才五岁。": "pt-b-306-ex1",
    "她才十八岁就一个人出国了。": "pt-b-306-ex2",
    "能开发票吗？": "pt-t-322-ex1",
    "住宿能开发票吗？": "pt-t-322-ex2",
    "这个成绩一半是努力，一半是运气。": "pt-d-300-ex1",
    "这道菜一半是甜，一半是辣。": "pt-d-300-ex2",
    "这座楼有二十层。": "pt-b-307-ex1",
    "我家住三楼。": "pt-b-307-ex2",
    "这个问题怎么解决？": "pt-t-323-ex1",
    "这个问题怎么解决好？": "pt-t-323-ex2",
    "这件事麻烦你了。": "pt-d-301-ex1",
    "帮我拿一下，麻烦你了。": "pt-d-301-ex2",
    "钥匙放在桌子上。": "pt-b-308-ex1",
    "手机放在包里。": "pt-b-308-ex2",
    "我要投诉这家酒店。": "pt-t-324-ex1",
    "我要投诉这个服务员。": "pt-t-324-ex2",
    "这么晚还来，辛苦你了。": "pt-d-302-ex1",
    "跑了一天，辛苦你了。": "pt-d-302-ex2",
    "衣服挂在衣柜里。": "pt-b-309-ex1",
    "画挂在墙上。": "pt-b-309-ex2",
    "可以调一下空调吗？": "pt-t-325-ex1",
    "可以调一下水温吗？": "pt-t-325-ex2",
    "你怎么还带礼物，太客气了吧。": "pt-d-303-ex1",
    "不用送我，太客气了吧。": "pt-d-303-ex2",
    "请在这里写上你的名字。": "pt-b-310-ex1",
    "信封上写上地址。": "pt-b-310-ex2",
    "请稍等一下，我查一下。": "pt-t-326-ex1",
    "请稍等一下，我打个电话。": "pt-t-326-ex2",
    "不用谢，小事一桩。": "pt-d-304-ex1",
    "不用谢，应该的。": "pt-d-304-ex2",
    "她穿着一条白色的裙子。": "pt-b-311-ex1",
    "他穿着运动鞋。": "pt-b-311-ex2",
    "有没有其他办法？": "pt-t-327-ex1",
    "今天来不及了，有没有其他办法？": "pt-t-327-ex2",
    "不客气，欢迎下次再来。": "pt-d-305-ex1",
    "举手之劳，不客气。": "pt-d-305-ex2",
    "她戴着一条围巾。": "pt-b-312-ex1",
    "他戴着手表。": "pt-b-312-ex2",
    "我先问一下我朋友。": "pt-t-328-ex1",
    "我先问一下导游。": "pt-t-328-ex2",
    "不好意思碰到你了。没事儿。": "pt-d-306-ex1",
    "让你担心了。没事儿。": "pt-d-306-ex2",
    "这个苹果吃起来很甜。": "pt-b-313-ex1",
    "烤鸭吃起来外酥里嫩。": "pt-b-313-ex2",
    "太麻烦你了，谢谢。": "pt-t-329-ex1",
    "太麻烦你了，真不好意思。": "pt-t-329-ex2",
    "迟到了没关系，别着急。": "pt-d-307-ex1",
    "弄脏了没关系，可以洗。": "pt-d-307-ex2",
    "这碗汤闻起来很香。": "pt-b-314-ex1",
    "花闻起来很香。": "pt-b-314-ex2",
    "请问地铁站在哪儿？走远吗？": "pt-x-1601-ex1",
    "不好意思，让你久等了。": "pt-d-308-ex1",
    "不好意思，我走错门了。": "pt-d-308-ex2",
    "这件毛衣摸起来很软。": "pt-b-315-ex1",
    "石头摸起来很凉。": "pt-b-315-ex2",
    "请问这个地方怎么走？": "pt-x-1603-ex1",
    "谢谢你帮我。": "pt-d-309-ex1",
    "谢谢你请我吃饭。": "pt-d-309-ex2",
    "这里太吵了，换个地方吧。": "pt-b-316-ex1",
    "这条街太挤了。": "pt-b-316-ex2",
    "我想去外滩，怎么走？": "pt-x-1604-ex1",
    "幸好有你帮忙，不然来不及。": "pt-d-310-ex1",
    "幸好有你在，我才不紧张。": "pt-d-310-ex2",
    "这个房间很大，很干净。": "pt-b-317-ex1",
    "那家店很便宜，很好吃。": "pt-b-317-ex2",
    "请问往哪个方向走？": "pt-x-1605-ex1",
    "让你等了这么久，真不好意思。": "pt-d-311-ex1",
    "这次帮不上忙，真不好意思。": "pt-d-311-ex2",
    "她是一个很温柔的姑娘。": "pt-b-318-ex1",
    "他是一位很认真的老师。": "pt-b-318-ex2",
    "一直往前走吗？到路口左转？": "pt-x-1606-ex1",
    "抱歉，我来晚了。": "pt-d-312-ex1",
    "抱歉，这里不能停车。": "pt-d-312-ex2",
    "他是一个很幽默的人。": "pt-b-319-ex1",
    "她是一个爱笑的孩子。": "pt-b-319-ex2",
    "前面路口左转，再走一百米。": "pt-x-1607-ex1",
    "请您稍等一下。": "pt-d-313-ex1",
    "请您在这里签字。": "pt-d-313-ex2",
    "你喜欢吃辣吗？": "pt-b-321-ex1",
    "孩子们喜欢画画吗？": "pt-b-321-ex2",
    "到前面右转就到了。": "pt-x-1608-ex1",
    "劳驾让一下。": "pt-d-314-ex1",
    "劳驾帮我拍张照。": "pt-d-314-ex2",
    "我想去云南旅游。": "pt-b-322-ex1",
    "他想去图书馆看书。": "pt-b-322-ex2",
    "过了这个红绿灯就是。": "pt-x-1609-ex1",
    "能不能麻烦你帮我带一下？": "pt-d-315-ex1",
    "能不能麻烦你早一点来？": "pt-d-315-ex2",
    "我想试一下这件衣服。": "pt-b-323-ex1",
    "我想问一下路。": "pt-b-323-ex2",
    "就在这个路口，你看见了吗？": "pt-x-1610-ex1",
    "明天下午你有空吗？": "pt-d-316-ex1",
    "周末你有空吗？一起吃饭。": "pt-d-316-ex2",
    "我觉得这家餐厅不错。": "pt-b-324-ex1",
    "我觉得这个主意不错。": "pt-b-324-ex2",
    "大概走五分钟就到了。": "pt-x-1611-ex1",
    "你今晚有时间吗？": "pt-d-317-ex1",
    "你有时间帮我看看吗？": "pt-d-317-ex2",
    "老师认为这个办法很好。": "pt-b-325-ex1",
    "我认为这样不太合适。": "pt-b-325-ex2",
    "走路十分钟左右。": "pt-x-1612-ex1",
    "改天一起吃饭吧。": "pt-d-318-ex1",
    "改天再聊。": "pt-d-318-ex2",
    "这道菜看起来很好吃。": "pt-b-326-ex1",
    "他看起来很累。": "pt-b-326-ex2",
    "走路有点远，坐车吧。": "pt-x-1613-ex1",
    "下次我请你。": "pt-d-319-ex1",
    "下次早点来。": "pt-d-319-ex2",
    "这家店好像关门了。": "pt-b-327-ex1",
    "外面好像在下雨。": "pt-b-327-ex2",
    "请问坐几路车？": "pt-x-1614-ex1",
    "有空来我家坐坐吧。": "pt-d-320-ex1",
    "有空一起去逛街吧。": "pt-d-320-ex2",
    "我们三个人一起去吧。": "pt-b-328-ex1",
    "五个人一起吃火锅。": "pt-b-328-ex2",
    "下一站是什么？": "pt-x-1616-ex1",
    "咱们走吧。": "pt-d-321-ex1",
    "咱们一起想办法。": "pt-d-321-ex2",
    "妈妈给我做饭。": "pt-b-329-ex1",
    "他给我打电话。": "pt-b-329-ex2",
    "我要在哪一站下车？": "pt-x-1617-ex1",
    "一起去看电影吧。": "pt-d-322-ex1",
    "一起拍张照吧。": "pt-d-322-ex2",
    "这件事让我很高兴。": "pt-b-330-ex1",
    "他的话让我很生气。": "pt-b-330-ex2",
    "到站了请告诉我，谢谢。": "pt-x-1618-ex1",
    "你说得对，我没想到。": "pt-d-323-ex1",
    "你说得对，我们早点出发。": "pt-d-323-ex2",
    "这朵花好漂亮啊！": "pt-b-331-ex1",
    "今天的风好大啊！": "pt-b-331-ex2",
    "糟了，我坐过站了，怎么办？": "pt-x-1619-ex1",
    "我说得对吗？你可以补充。": "pt-d-324-ex1",
    "我是这么理解的，我说得对吗？": "pt-d-324-ex2",
    "这个公园多大啊！": "pt-b-332-ex1",
    "这里的夜景多美啊！": "pt-b-332-ex2",
    "你坐过站了，下一站往回坐吧。": "pt-x-1620-ex1",
    "这些事你看着办吧。": "pt-d-325-ex1",
    "时间你看着办吧。": "pt-d-325-ex2",
    "请便宜一点儿。": "pt-b-333-ex1",
    "说得慢一点儿。": "pt-b-333-ex2",
    "这个方向对吗？": "pt-x-1621-ex1",
    "随你选吧。": "pt-d-326-ex1",
    "随你安排吧。": "pt-d-326-ex2",
    "我买一点儿水果。": "pt-b-334-ex1",
    "他说了一点儿意见。": "pt-b-334-ex2",
    "我是不是走反了？": "pt-x-1622-ex1",
    "好久不见，这顿我请客。": "pt-d-327-ex1",
    "今天谢谢你帮忙，这顿我请客。": "pt-d-327-ex2",
    "你吃得太多了。": "pt-b-335-ex1",
    "他走得太快了。": "pt-b-335-ex2",
    "我迷路了，能帮我看看吗？": "pt-x-1623-ex1",
    "这次的钱算我的。": "pt-d-328-ex1",
    "别争了，算我的。": "pt-d-328-ex2",
    "网上比店里便宜。": "pt-b-336-ex1",
    "这家超市的水果比别家便宜。": "pt-b-336-ex2",
    "能帮我看看地图吗？我应该怎么走？": "pt-x-1624-ex1",
    "别客气，多吃点。": "pt-d-329-ex1",
    "别客气，随便坐。": "pt-d-329-ex2",
    "帮我剪一下卡。": "sv5-mobile-41",
    "我的手机是双卡的。": "sv5-mobile-42",
    "我用的是本地的号码。": "sv5-mobile-43",
    "请问漫游开了吗？": "sv5-mobile-44",
    "我要开国际漫游。": "sv5-mobile-45",
    "这里只能用本地卡吗？": "sv5-mobile-46",
    "网速很慢。": "sv5-mobile-47",
    "我上不了网。": "sv5-mobile-48",
    "手机卡在网上怎么买？": "sv5-mobile-49",
    "请问取卡针在哪里？": "sv5-mobile-50",
    "帮我插一下卡。": "sv5-mobile-51",
    "手机没信号了。": "sv5-mobile-52",
    "拨不出去电话。": "sv5-mobile-53",
    "打不通。": "sv5-mobile-54",
    "我接不到电话。": "sv5-mobile-55",
    "号码是多少？": "sv5-mobile-56",
    "这个号码是空号。": "sv5-mobile-57",
    "你打错了。": "sv5-mobile-58",
    "请问区号是多少？": "sv5-mobile-59",
    "我要加拨什么号？": "sv5-mobile-60",
    "能扫码充值吗？": "sv5-mobile-61",
    "扫码支付。": "sv5-mobile-62",
    "手机卡插反了。": "sv5-mobile-63",
    "手机欠费了。": "sv5-mobile-64",
    "交一下话费。": "sv5-mobile-65",
    "这里能办宽带吗？": "sv5-mobile-66",
    "宽带一个月多少钱？": "sv5-mobile-67",
    "想装一个路由器。": "sv5-mobile-68",
    "路由器密码忘了。": "sv5-mobile-69",
    "重新设置一下。": "sv5-mobile-70",
    "手机死机了。": "sv5-mobile-71",
    "帮我重启一下。": "sv5-mobile-72",
    "我要换号。": "sv5-mobile-73",
    "可以保留原来的号码吗？": "sv5-mobile-74",
    "携号转网。": "sv5-mobile-75",
    "这张卡还有效吗？": "sv5-mobile-76",
    "卡过期了怎么办？": "sv5-mobile-77",
    "补一张新卡。": "sv5-mobile-78",
    "补卡多少钱？": "sv5-mobile-79",
    "营业厅几点关门？": "sv5-mobile-80",
    "需要排队吗？": "sv5-mobile-81",
    "请拿号。": "sv5-mobile-82",
    "请问取号机在哪里？": "sv5-mobile-83",
    "请下载这个应用。": "sv5-mobile-84",
    "请扫一下二维码下载。": "sv5-mobile-85",
    "扫码下载。": "sv5-mobile-86",
    "微信上加我一下。": "sv5-mobile-87",
    "我发你位置了。": "sv5-mobile-88",
    "定位准不准？": "sv5-mobile-89",
    "导航用不了。": "sv5-mobile-90",
    "蓝牙怎么打开？": "sv5-mobile-91",
    "帮我连一下热点。": "sv5-mobile-92",
    "手机流量用完了。": "sv5-mobile-93",
    "再买一个流量包。": "sv5-mobile-94",
    "这是本地卡还是国际卡？": "sv5-mobile-95",
    "能打回国吗？": "sv5-mobile-96",
    "国际漫游怎么收费？": "sv5-mobile-97",
    "我把手机静音了。": "sv5-mobile-98",
    "无线网叫什么名字？": "sv5-mobile-99",
    "谢谢，能用了。": "sv5-mobile-100",
    "里面不能有液体。": "sv5-post-06",
    "请打开让我检查一下。": "sv5-post-07",
    "请问有纸箱吗？": "sv5-post-08",
    "我要一个中号的箱子。": "sv5-post-09",
    "请帮我包好一点。": "sv5-post-10",
    "需要多少钱的邮票？": "sv5-post-11",
    "邮票贴在哪里？": "sv5-post-12",
    "我要寄一封挂号信。": "sv5-post-13",
    "寄平信要多久？": "sv5-post-14",
    "这是寄往国外的。": "sv5-post-15",
    "请写清楚地址和邮编。": "sv5-post-16",
    "收件人的名字写全名。": "sv5-post-17",
    "寄件人写谁？": "sv5-post-18",
    "写我的名字就行。": "sv5-post-19",
    "这个地址对不对？": "sv5-post-20",
    "请帮我填一下单子。": "sv5-post-21",
    "寄件需要身份证吗？": "sv5-post-22",
    "我要查一下快件。": "sv5-post-23",
    "我的快递到哪里了？": "sv5-post-24",
    "帮我查一下单号。": "sv5-post-25",
    "单号是多少？": "sv5-post-26",
    "包裹显示已签收。": "sv5-post-27",
    "但我没收到。": "sv5-post-28",
    "能帮我催一下吗？": "sv5-post-29",
    "快递员电话是多少？": "sv5-post-30",
    "请送到我的酒店。": "sv5-post-31",
    "请送到前台。": "sv5-post-32",
    "送到房间可以吗？": "sv5-post-33",
    "放代收点就行。": "sv5-post-34",
    "请问驿站几点关门？": "sv5-post-35",
    "取件码在哪里看？": "sv5-post-36",
    "我来拿快递。": "sv5-post-37",
    "我报一下手机号。": "sv5-post-38",
    "请核实一下名字。": "sv5-post-39",
    "这是我的取件码。": "sv5-post-40",
    "我要寄到国外。": "sv5-post-41",
    "这个可以寄国际快递吗？": "sv5-post-42",
    "寄国际件要填申报单。": "sv5-post-43",
    "里面是什么东西？": "sv5-post-44",
    "是衣服和礼物。": "sv5-post-45",
    "价值多少钱？": "sv5-post-46",
    "大概两百块。": "sv5-post-47",
    "这是自用的。": "sv5-post-48",
    "易碎品要贴标签。": "sv5-post-49",
    "请注明易碎。": "sv5-post-50",
    "重量是多少？": "sv5-post-51",
    "超重了要加钱吗？": "sv5-post-52",
    "可以寄到付吗？": "sv5-post-53",
    "我付现。": "sv5-post-54",
    "请给我一张寄件凭条。": "sv5-post-55",
    "寄过去多久能到？": "sv5-post-56",
    "可以加急吗？": "sv5-post-57",
    "有快一点的寄法吗？": "sv5-post-58",
    "特快专递多少钱？": "sv5-post-59",
    "我寄一份文件。": "sv5-post-60",
    "这是重要文件。": "sv5-post-61",
    "请帮我装个文件袋。": "sv5-post-62",
    "我要买一个信封。": "sv5-post-63",
    "信封多少钱？": "sv5-post-64",
    "请问邮筒在哪里？": "sv5-post-65",
    "这个邮筒几点收信？": "sv5-post-66",
    "我要寄一张明信片。": "sv5-post-67",
    "寄明信片要贴多少邮资？": "sv5-post-68",
    "我想寄个样品。": "sv5-post-69",
    "这是样品，不卖。": "sv5-post-70",
    "退货要寄回哪里？": "sv5-post-71",
    "我要寄退件。": "sv5-post-72",
    "请给我退货地址。": "sv5-post-73",
    "快递费谁出？": "sv5-post-74",
    "运费一共多少？": "sv5-post-75",
    "邮费能便宜一点吗？": "sv5-post-76",
    "请帮我打包。": "sv5-post-77",
    "胶带有吗？": "sv5-post-78",
    "请帮我封好。": "sv5-post-79",
    "寄出以后给我短信。": "sv5-post-80",
    "追踪号码发我手机上。": "sv5-post-81",
    "包裹被退回来了。": "sv5-post-82",
    "地址写错了。": "sv5-post-83",
    "我改一下地址。": "sv5-post-84",
    "能改投吗？": "sv5-post-85",
    "我要取国际包裹。": "sv5-post-86",
    "需要交关税吗？": "sv5-post-87",
    "关税多少钱？": "sv5-post-88",
    "我要申报。": "sv5-post-89",
    "请提供发票。": "sv5-post-90",
    "查件要多久？": "sv5-post-91",
    "丢了能赔吗？": "sv5-post-92",
    "请帮我申请赔偿。": "sv5-post-93",
    "你们几点下班？": "sv5-post-94",
    "中午休息吗？": "sv5-post-95",
    "周末营业吗？": "sv5-post-96",
    "这边能复印吗？": "sv5-post-97",
    "打印多少钱一张？": "sv5-post-98",
    "请帮我扫描一下。": "sv5-post-99",
    "好了，谢谢。": "sv5-post-100",
    "我只剪一下刘海。": "sv5-salon-06",
    "后面剪短一点。": "sv5-salon-07",
    "两边修一下。": "sv5-salon-08",
    "剪短一点，别太短。": "sv5-salon-09",
    "不要太短。": "sv5-salon-10",
    "这样就行。": "sv5-salon-11",
    "请照这张照片剪。": "sv5-salon-12",
    "我想要这个发型。": "sv5-salon-13",
    "适合我的脸型吗？": "sv5-salon-14",
    "先洗头吗？": "sv5-salon-15",
    "要洗一下头。": "sv5-salon-16",
    "水温怎么样？": "sv5-salon-17",
    "有点烫。": "sv5-salon-18",
    "有点凉。": "sv5-salon-19",
    "可以。": "sv5-salon-20",
    "请轻一点。": "sv5-salon-21",
    "头皮有点痒。": "sv5-salon-22",
    "用点护发素。": "sv5-salon-23",
    "要不要吹干？": "sv5-salon-24",
    "请帮我吹蓬松一点。": "sv5-salon-25",
    "吹直就行。": "sv5-salon-26",
    "我想烫头发。": "sv5-salon-27",
    "烫大卷还是小卷？": "sv5-salon-28",
    "我要烫大卷。": "sv5-salon-29",
    "我想染头发。": "sv5-salon-30",
    "染成棕色。": "sv5-salon-31",
    "有颜色卡吗？": "sv5-salon-32",
    "这个颜色好看吗？": "sv5-salon-33",
    "不要漂。": "sv5-salon-34",
    "会伤头发吗？": "sv5-salon-35",
    "染发多少钱？": "sv5-salon-36",
    "烫发多少钱？": "sv5-salon-37",
    "洗剪吹多少钱？": "sv5-salon-38",
    "我要洗个头。": "sv5-salon-39",
    "我要修一下胡子。": "sv5-salon-40",
    "刮一下脸。": "sv5-salon-41",
    "我剃个光头。": "sv5-salon-42",
    "给我理个平头。": "sv5-salon-43",
    "剪个短发。": "sv5-salon-44",
    "留长一点。": "sv5-salon-45",
    "修一下眉。": "sv5-salon-46",
    "眉毛别动。": "sv5-salon-47",
    "这里剪齐一点。": "sv5-salon-48",
    "这里有分叉。": "sv5-salon-49",
    "帮我修一下发尾。": "sv5-salon-50",
    "头发太长了。": "sv5-salon-51",
    "拉直多少钱？": "sv5-salon-52",
    "拉离子烫。": "sv5-salon-53",
    "护理多少钱？": "sv5-salon-54",
    "我要做个护理。": "sv5-salon-55",
    "头发很干。": "sv5-salon-56",
    "帮我按一下头。": "sv5-salon-57",
    "按一下肩膀。": "sv5-salon-58",
    "轻一点，疼。": "sv5-salon-59",
    "舒服。": "sv5-salon-60",
    "要办卡吗？": "sv5-salon-61",
    "会员有什么优惠？": "sv5-salon-62",
    "不用办卡。": "sv5-salon-63",
    "办一张多少钱？": "sv5-salon-64",
    "多少一次？": "sv5-salon-65",
    "能扫码吗？": "sv5-salon-66",
    "会员价便宜多少？": "sv5-salon-67",
    "今天能做完吗？": "sv5-salon-68",
    "大概要多久？": "sv5-salon-69",
    "剪头发要一个小时。": "sv5-salon-70",
    "请帮我围上围布。": "sv5-salon-71",
    "头发扎到眼睛了。": "sv5-salon-72",
    "好了吗？": "sv5-salon-73",
    "可以了，谢谢。": "sv5-salon-74",
    "请把碎发扫一下。": "sv5-salon-75",
    "请问镜子在哪里？": "sv5-salon-76",
    "帮我拿一下眼镜。": "sv5-salon-77",
    "我想要清爽一点的发型。": "sv5-salon-78",
    "帮我剪个学生头。": "sv5-salon-79",
    "我脸大，遮一下。": "sv5-salon-80",
    "我希望脸看起来瘦一点。": "sv5-salon-81",
    "这里太厚了。": "sv5-salon-82",
    "打薄一点。": "sv5-salon-83",
    "层次感强一点。": "sv5-salon-84",
    "我明天有活动。": "sv5-salon-85",
    "帮我弄好看点。": "sv5-salon-86",
    "照片里的颜色太亮了。": "sv5-salon-87",
    "这个药水味道大吗？": "sv5-salon-88",
    "过敏了怎么办？": "sv5-salon-89",
    "我头皮过敏。": "sv5-salon-90",
    "先做个小测试。": "sv5-salon-91",
    "洗头的水流大一点。": "sv5-salon-92",
    "帮我吹一下头发。": "sv5-salon-93",
    "吹风的温度低一点。": "sv5-salon-94",
    "帮我梳一下。": "sv5-salon-95",
    "给我一点发胶。": "sv5-salon-96",
    "喷一点定型喷雾。": "sv5-salon-97",
    "谢谢，很满意。": "sv5-salon-98",
    "下次还来。": "sv5-salon-99",
    "多少钱一共？": "sv5-salon-100",
    "洗衣机怎么启动？": "sv5-laundry-06",
    "这个按钮是干什么的？": "sv5-laundry-07",
    "投币口在哪里？": "sv5-laundry-08",
    "一次多少钱？": "sv5-laundry-09",
    "这里可以刷卡吗？": "sv5-laundry-10",
    "要放多少洗衣液？": "sv5-laundry-11",
    "洗衣液在哪里买？": "sv5-laundry-12",
    "有洗衣粉吗？": "sv5-laundry-13",
    "要放柔顺剂吗？": "sv5-laundry-14",
    "这个可以机洗吗？": "sv5-laundry-15",
    "这个要手洗。": "sv5-laundry-16",
    "这个不能机洗。": "sv5-laundry-17",
    "羊毛会缩水。": "sv5-laundry-18",
    "要用冷水洗。": "sv5-laundry-19",
    "水温太高会掉色。": "sv5-laundry-20",
    "深色和浅色要分开洗。": "sv5-laundry-21",
    "这件会染色吗？": "sv5-laundry-22",
    "请帮我分开洗。": "sv5-laundry-23",
    "这件要干洗。": "sv5-laundry-24",
    "干洗多少钱？": "sv5-laundry-25",
    "几天能取？": "sv5-laundry-26",
    "明天能好吗？": "sv5-laundry-27",
    "我急着穿。": "sv5-laundry-28",
    "能加急洗吗？": "sv5-laundry-29",
    "请给我一张单子。": "sv5-laundry-30",
    "这是取衣单。": "sv5-laundry-31",
    "凭单子取衣服。": "sv5-laundry-32",
    "我要取衣服。": "sv5-laundry-33",
    "这件不是我的。": "sv5-laundry-34",
    "这件染花了。": "sv5-laundry-35",
    "纽扣掉了。": "sv5-laundry-36",
    "帮我缝一下扣子。": "sv5-laundry-37",
    "这里开线了。": "sv5-laundry-38",
    "请帮我补一下。": "sv5-laundry-39",
    "拉链坏了。": "sv5-laundry-40",
    "换个拉链多少钱？": "sv5-laundry-41",
    "裤脚太长。": "sv5-laundry-42",
    "帮我改短一点。": "sv5-laundry-43",
    "改裤长多少钱？": "sv5-laundry-44",
    "改短五厘米。": "sv5-laundry-45",
    "袖口太宽。": "sv5-laundry-46",
    "帮我收一下腰。": "sv5-laundry-47",
    "这里太长。": "sv5-laundry-48",
    "能改小一点吗？": "sv5-laundry-49",
    "请量一下尺寸。": "sv5-laundry-50",
    "这件要改一下。": "sv5-laundry-51",
    "缝一下这里。": "sv5-laundry-52",
    "有个洞。": "sv5-laundry-53",
    "破了。": "sv5-laundry-54",
    "能补到看不出来吗？": "sv5-laundry-55",
    "鞋子能修吗？": "sv5-laundry-56",
    "鞋跟掉了。": "sv5-laundry-57",
    "换个鞋底多少钱？": "sv5-laundry-58",
    "开胶了。": "sv5-laundry-59",
    "帮我粘一下。": "sv5-laundry-60",
    "修包多少钱？": "sv5-laundry-61",
    "包带断了。": "sv5-laundry-62",
    "能修好吗？": "sv5-laundry-63",
    "修不好就算了。": "sv5-laundry-64",
    "修一下多少钱？": "sv5-laundry-65",
    "这把伞能修吗？": "sv5-laundry-66",
    "雨伞坏了。": "sv5-laundry-67",
    "伞骨断了。": "sv5-laundry-68",
    "手表能换电池吗？": "sv5-laundry-69",
    "换电池多少钱？": "sv5-laundry-70",
    "表带太长了。": "sv5-laundry-71",
    "帮我截一下表带。": "sv5-laundry-72",
    "配一把钥匙多少钱？": "sv5-laundry-73",
    "开锁多少钱？": "sv5-laundry-74",
    "我被锁在门外了。": "sv5-laundry-75",
    "钥匙找不到了。": "sv5-laundry-76",
    "请问附近有修鞋的吗？": "sv5-laundry-77",
    "请问附近有裁缝店吗？": "sv5-laundry-78",
    "这里可以改礼服吗？": "sv5-laundry-79",
    "改一下这件衬衫。": "sv5-laundry-80",
    "帮我熨一下。": "sv5-laundry-81",
    "需要熨烫吗？": "sv5-laundry-82",
    "这衣服要挂着晾。": "sv5-laundry-83",
    "这个能烘干吗？": "sv5-laundry-84",
    "别用烘干机。": "sv5-laundry-85",
    "会变小。": "sv5-laundry-86",
    "有污渍。": "sv5-laundry-87",
    "这个能洗掉吗？": "sv5-laundry-88",
    "咖啡洒上去了。": "sv5-laundry-89",
    "油渍很难洗。": "sv5-laundry-90",
    "我明天来取。": "sv5-laundry-91",
    "洗衣店几点关门？": "sv5-laundry-92",
    "周末开吗？": "sv5-laundry-93",
    "请给我开张发票。": "sv5-laundry-94",
    "一共多少钱？": "sv5-laundry-95",
    "可以便宜点吗？": "sv5-laundry-96",
    "谢谢，麻烦你了。": "sv5-laundry-97",
    "洗出来很干净。": "sv5-laundry-98",
    "下次还找你。": "sv5-laundry-99",
    "用这个袋子装。": "sv5-laundry-100",
    "有几点的？": "sv5-train-06",
    "最早的几点？": "sv5-train-07",
    "最晚的几点？": "sv5-train-08",
    "下一趟车几点？": "sv5-train-09",
    "二等座多少钱？": "sv5-train-10",
    "一等座还有票吗？": "sv5-train-11",
    "商务座多少钱？": "sv5-train-12",
    "有卧铺吗？": "sv5-train-13",
    "硬卧和软卧有什么区别？": "sv5-train-14",
    "要几张票？": "sv5-train-15",
    "我要一张靠窗的。": "sv5-train-16",
    "靠过道的也行。": "sv5-train-17",
    "请给我两张挨着的。": "sv5-train-18",
    "有直达车吗？": "sv5-train-19",
    "要换乘吗？": "sv5-train-20",
    "在哪里换乘？": "sv5-train-21",
    "换乘需要多久？": "sv5-train-22",
    "这趟车晚点了吗？": "sv5-train-23",
    "晚点多久？": "sv5-train-24",
    "请问在哪个站台上车？": "sv5-train-25",
    "几号站台？": "sv5-train-26",
    "这个车次的检票口在哪？": "sv5-train-27",
    "提前多久检票？": "sv5-train-28",
    "开车前几分钟停止检票？": "sv5-train-29",
    "请问候车室在哪里？": "sv5-train-30",
    "我的座位在几号车厢？": "sv5-train-31",
    "请问五号车厢在哪里？": "sv5-train-32",
    "请出示身份证。": "sv5-train-33",
    "请刷身份证进站。": "sv5-train-34",
    "没带身份证怎么办？": "sv5-train-35",
    "可以办临时身份证吗？": "sv5-train-36",
    "行李可以放哪里？": "sv5-train-37",
    "行李架在哪里？": "sv5-train-38",
    "这个箱子能放进去吗？": "sv5-train-39",
    "请帮我放一下行李。": "sv5-train-40",
    "我的位子被人占了。": "sv5-train-41",
    "这个座位是我的。": "sv5-train-42",
    "请问餐车在哪里？": "sv5-train-43",
    "车上有热水吗？": "sv5-train-44",
    "有充电口吗？": "sv5-train-45",
    "可以调到前面吗？": "sv5-train-46",
    "靠背怎么调？": "sv5-train-47",
    "厕所在哪里？": "sv5-train-48",
    "这站停多久？": "sv5-train-49",
    "下一站是哪里？": "sv5-train-50",
    "到北京还有几站？": "sv5-train-51",
    "到了吗？": "sv5-train-52",
    "到站请叫我。": "sv5-train-53",
    "请问几点到？": "sv5-train-54",
    "提前十分钟到。": "sv5-train-55",
    "请问出站口在哪里？": "sv5-train-56",
    "我要去汽车站。": "sv5-train-57",
    "请问长途汽车站在哪里？": "sv5-train-58",
    "去杭州的大巴几点发车？": "sv5-train-59",
    "一张票多少钱？": "sv5-train-61",
    "请问在哪里买票？": "sv5-train-62",
    "售票窗口在哪里？": "sv5-train-63",
    "请问自助售票机怎么用？": "sv5-train-64",
    "可以网上购票吗？": "sv5-train-65",
    "取票需要什么？": "sv5-train-66",
    "我不是这个车站的。": "sv5-train-67",
    "坐错车了怎么办？": "sv5-train-68",
    "车票可以改签吗？": "sv5-train-69",
    "改签收手续费吗？": "sv5-train-70",
    "车票可以退吗？": "sv5-train-71",
    "退票扣多少？": "sv5-train-72",
    "这趟车是快车吗？": "sv5-train-73",
    "请问普通车厢在哪边？": "sv5-train-74",
    "请问网约车在哪等？": "sv5-train-75",
    "出租车排队在哪里？": "sv5-train-76",
    "去市区的公交在哪里坐？": "sv5-train-77",
    "请问地铁怎么走？": "sv5-train-78",
    "请问换乘通道在哪里？": "sv5-train-79",
    "请问这里可以存行李吗？": "sv5-train-80",
    "寄存一天多少钱？": "sv5-train-81",
    "寄存处几点关门？": "sv5-train-82",
    "我要买站台票。": "sv5-train-83",
    "请问有卧铺车厢吗？": "sv5-train-84",
    "我要下铺。": "sv5-train-85",
    "上铺也行。": "sv5-train-86",
    "请问车上可以吃饭吗？": "sv5-train-87",
    "有泡面吗？": "sv5-train-88",
    "请给我一瓶水。": "sv5-train-89",
    "请问厕所怎么锁门？": "sv5-train-90",
    "请问这趟车到哪里？": "sv5-train-91",
    "是这趟车吗？": "sv5-train-92",
    "请问行李标签要写吗？": "sv5-train-93",
    "请问时间表在哪里？": "sv5-train-94",
    "请问抢票软件好用吗？": "sv5-train-95",
    "票卖完了。": "sv5-train-96",
    "只剩站票了。": "sv5-train-97",
    "站票多少钱？": "sv5-train-98",
    "一路平安。": "sv5-train-99",
    "谢谢，我坐上了。": "sv5-train-100",
    "这串怎么卖？": "sv5-night-06",
    "一串多少钱？": "sv5-night-07",
    "来两串烤串。": "sv5-night-08",
    "要辣的。": "sv5-night-09",
    "不要辣椒。": "sv5-night-10",
    "少放点辣。": "sv5-night-11",
    "多放点孜然。": "sv5-night-12",
    "这是什么肉做的？": "sv5-night-13",
    "是羊肉吗？": "sv5-night-14",
    "是牛肉吗？": "sv5-night-15",
    "是猪肉吗？": "sv5-night-16",
    "有素的吗？": "sv5-night-17",
    "我要一份臭豆腐。": "sv5-night-18",
    "一份小龙虾。": "sv5-night-19",
    "来一盘炒面。": "sv5-night-20",
    "要一碗酸辣粉。": "sv5-night-21",
    "外带还是这里吃？": "sv5-night-22",
    "打包带走。": "sv5-night-23",
    "在这里吃。": "sv5-night-24",
    "总共多少钱？": "sv5-night-25",
    "老板，再来一瓶啤酒。": "sv5-night-27",
    "有生啤吗？": "sv5-night-28",
    "一扎生啤。": "sv5-night-29",
    "冰的还是常温的？": "sv5-night-30",
    "要冰的。": "sv5-night-31",
    "有瓶装的吗？": "sv5-night-32",
    "来一瓶冰啤酒。": "sv5-night-33",
    "干杯！": "sv5-night-34",
    "我敬你一杯。": "sv5-night-35",
    "我不会喝酒。": "sv5-night-36",
    "我酒量不好。": "sv5-night-37",
    "来点果汁吧。": "sv5-night-38",
    "有饮料吗？": "sv5-night-39",
    "有可乐吗？": "sv5-night-40",
    "要一碗花生米。": "sv5-night-41",
    "来盘毛豆。": "sv5-night-42",
    "有烤鱼吗？": "sv5-night-43",
    "特色菜是什么？": "sv5-night-44",
    "你们这里什么最好吃？": "sv5-night-45",
    "太辣了。": "sv5-night-46",
    "不太熟。": "sv5-night-47",
    "帮我热一下。": "sv5-night-48",
    "再来两瓶水。": "sv5-night-49",
    "有什么小吃推荐吗？": "sv5-night-50",
    "这个甜吗？": "sv5-night-51",
    "有冰的吗？": "sv5-night-52",
    "请问有位置吗？": "sv5-night-53",
    "我们一共四个人。": "sv5-night-54",
    "要等位吗？": "sv5-night-55",
    "看一下菜单。": "sv5-night-56",
    "点什么好呢？": "sv5-night-58",
    "先上啤酒吧。": "sv5-night-59",
    "请快一点。": "sv5-night-60",
    "我们的菜好了吗？": "sv5-night-61",
    "帮我买单。": "sv5-night-62",
    "一起付。": "sv5-night-63",
    "我们各付各的吧。": "sv5-night-64",
    "我请客。": "sv5-night-65",
    "扫码付。": "sv5-night-67",
    "现金可以吗？": "sv5-night-68",
    "有发票吗？": "sv5-night-69",
    "这家的面比那家好吃。": "pt-b-337-ex1",
    "自己做的饭比外面的好吃。": "pt-b-337-ex2",
    "我手机没电了，怎么走？": "pt-x-1625-ex1",
    "慢慢吃，还有很多。": "pt-d-330-ex1",
    "慢慢走，注意安全。": "pt-d-330-ex2",
    "高铁比飞机快吗？": "pt-b-338-ex1",
    "网上买比去店里买快。": "pt-b-338-ex2",
    "能用一下导航吗？谢谢。": "pt-x-1626-ex1",
    "请帮我把门关上，谢谢。": "pt-x-2201-ex1",
    "你不是学生吗？": "pt-b-339-ex1",
    "这不是你的钥匙吗？": "pt-b-339-ex2",
    "打车要多久？": "pt-x-1627-ex1",
    "可以帮我关一下窗户吗？": "pt-x-2202-ex1",
    "你不去吗？": "pt-b-340-ex1",
    "你不喜欢吃甜的吗？": "pt-b-340-ex2",
    "打车大概多少钱？": "pt-x-1628-ex1",
    "能帮我开一下门吗？": "pt-x-2203-ex1",
    "早上好，今天天气真不错，出去走走吧。": "pt-x-1001-ex1",
    "这里能打到车吗？": "pt-x-1629-ex1",
    "麻烦帮我拿一下那个，谢谢。": "pt-x-2204-ex1",
    "早啊，今天来得挺早，是不是没睡好？": "pt-x-1002-ex1",
    "网约车在哪儿等？": "pt-x-1630-ex1",
    "请给我一杯水，谢谢。": "pt-x-2205-ex1",
    "你好，最近怎么样？忙不忙？": "pt-x-1003-ex1",
    "我叫了一辆车，马上到。": "pt-x-1631-ex1",
    "麻烦再给我一份。": "pt-x-2206-ex1",
    "好久不见，你一点都没变，还是那么年轻。": "pt-x-1004-ex1",
    "师傅，去这个地址，谢谢。": "pt-x-1632-ex1",
    "能给我一张纸吗？": "pt-x-2207-ex1",
    "真巧，在这儿碰见你！你也来买东西？": "pt-x-1005-ex1",
    "师傅，麻烦快一点，我赶时间。": "pt-x-1633-ex1",
    "可以借你的笔用一下吗？": "pt-x-2208-ex1",
    "你最近忙什么呢？好几天没见你了。": "pt-x-1006-ex1",
    "师傅，可以在这儿停吗？": "pt-x-1634-ex1",
    "麻烦借我一下手机，谢谢。": "pt-x-2209-ex1",
    "最近还好吗？一切都顺利吧？": "pt-x-1007-ex1",
    "麻烦在前面靠边停，谢谢。": "pt-x-1635-ex1",
    "我想请你帮个忙，可以吗？": "pt-x-2210-ex1",
    "好久没聊了，家里人都好吧？": "pt-x-1008-ex1",
    "到这儿就行了，谢谢。": "pt-x-1636-ex1",
    "你能不能帮我一下？": "pt-x-2211-ex1",
    "叔叔阿姨好，我是小王，是小林的同学。": "pt-x-1009-ex1",
    "多少钱？谢谢。": "pt-x-1637-ex1",
    "你可以帮我一下吗？": "pt-x-2212-ex1",
    "您好，您贵姓？我是新来的同事。": "pt-x-1010-ex1",
    "能开张发票吗？": "pt-x-1638-ex1",
    "能不能再便宜一点？": "pt-x-2213-ex1",
    "我姓李，叫我小李就行，以后多关照。": "pt-x-1011-ex1",
    "请打表，谢谢。": "pt-x-1639-ex1",
    "可以再给我一次机会吗？": "pt-x-2214-ex1",
    "久仰大名，今天终于见到您了，真是荣幸。": "pt-x-1012-ex1",
    "这辆是去火车站的吧？": "pt-x-1640-ex1",
    "请再等我五分钟。": "pt-x-2215-ex1",
    "很高兴认识你，希望以后常联系。": "pt-x-1013-ex1",
    "请问这班车到机场吗？": "pt-x-1641-ex1",
    "麻烦你把门开着。": "pt-x-2216-ex1",
    "认识你是我的荣幸，以后还请多指教。": "pt-x-1014-ex1",
    "我买一张去上海的车票。": "pt-x-1642-ex1",
    "请把灯打开。": "pt-x-2217-ex1",
    "欢迎欢迎，快请进，外面冷吧？": "pt-x-1015-ex1",
    "请问售票处在哪儿？": "pt-x-1643-ex1",
    "能不能小声一点？孩子在睡觉。": "pt-x-2218-ex1",
    "欢迎光临，随便看看，有需要叫我。": "pt-x-1016-ex1",
    "自动售票机在哪儿？": "pt-x-1644-ex1",
    "可以安静一下吗？": "pt-x-2219-ex1",
    "请坐，喝点茶，别客气。": "pt-x-1017-ex1",
    "可以用身份证买票吗？": "pt-x-1645-ex1",
    "请别说那么快。": "pt-x-2220-ex1",
    "一路上辛苦了，先坐下歇一会儿。": "pt-x-1018-ex1",
    "高铁票还有吗？": "pt-x-1646-ex1",
    "麻烦您说慢一点。": "pt-x-2221-ex1",
    "你来啦，我们等你半天了，快坐！": "pt-x-1019-ex1",
    "要等多久？": "pt-x-1648-ex1",
    "能请你再说一遍吗？我没听清。": "pt-x-2222-ex1",
    "今天精神不错啊，是不是有什么好事？": "pt-x-1020-ex1",
    "还要多久到？": "pt-x-1649-ex1",
    "可以帮我翻译一下吗？": "pt-x-2223-ex1",
    "好久没你的消息了，还好吗？大家都挺想你的。": "pt-x-1021-ex1",
    "从这里到机场要多久？": "pt-x-1650-ex1",
    "请帮我写一下这个词。": "pt-x-2224-ex1",
    "新年好，祝你万事如意，阖家幸福。": "pt-x-1022-ex1",
    "打车还是坐地铁？哪个快？": "pt-x-1651-ex1",
    "你能帮我打个电话吗？": "pt-x-2225-ex1",
    "圣诞快乐，新年快乐，明年见！": "pt-x-1023-ex1",
    "坐地铁快一点，不堵车。": "pt-x-1652-ex1",
    "请帮我叫一下服务员。": "pt-x-2226-ex1",
    "生日快乐，祝你天天开心，越来越漂亮。": "pt-x-1024-ex1",
    "这个时间堵车吗？": "pt-x-1653-ex1",
    "麻烦叫一下出租车。": "pt-x-2227-ex1",
    "周末愉快，好好休息，下周见。": "pt-x-1025-ex1",
    "现在堵得厉害，坐地铁吧。": "pt-x-1654-ex1",
    "请帮我把行李送到房间。": "pt-x-2228-ex1",
    "上午好，打扰一下，请问洗手间在哪儿？": "pt-x-1026-ex1",
    "坐地铁要换乘吗？": "pt-x-1655-ex1",
    "可以帮我们拍张照吗？": "pt-x-2229-ex1",
    "好久不见，你越来越漂亮了，真的！": "pt-x-1027-ex1",
    "在哪儿换乘？麻烦告诉我。": "pt-x-1656-ex1",
    "请等我一下，马上回来。": "pt-x-2230-ex1",
    "你可是稀客啊，快进来，今天得好好聊聊。": "pt-x-1028-ex1",
    "换几号线？": "pt-x-1657-ex1",
    "请您稍等片刻，我马上查。": "pt-x-2231-ex1",
    "正好碰上你，我正想找你帮个忙。": "pt-x-1029-ex1",
    "是坐2号线吗？": "pt-x-1658-ex1",
    "请进。": "pt-x-2232-ex1",
    "哟，好久不见，又见面了，最近在忙啥？": "pt-x-1030-ex1",
    "2号线往哪个方向坐？": "pt-x-1659-ex1",
    "请坐，别站着。": "pt-x-2233-ex1",
    "老师好，我能问您一个问题吗？这个词怎么用？": "pt-x-1031-ex1",
    "下一站是人民广场吗？": "pt-x-1660-ex1",
    "请喝茶。": "pt-x-2234-ex1",
    "各位好，我是今天的主持人，欢迎大家的到来。": "pt-x-1032-ex1",
    "这是几号线？": "pt-x-1661-ex1",
    "请随便坐。": "pt-x-2235-ex1",
    "大家好，很高兴见到大家，我是新来的同事。": "pt-x-1033-ex1",
    "出口在哪儿？": "pt-x-1662-ex1",
    "请慢慢看，不着急。": "pt-x-2236-ex1",
    "同学们好，上课了，请把书翻到第十页。": "pt-x-1034-ex1",
    "从哪个出口出去？": "pt-x-1663-ex1",
    "麻烦你帮我个忙。": "pt-x-2237-ex1",
    "各位来宾，大家好，感谢大家今天来参加。": "pt-x-1035-ex1",
    "A口还是B口？哪个离商场近？": "pt-x-1664-ex1",
    "可以帮我把这个搬过去吗？": "pt-x-2238-ex1",
    "初次见面，请多关照，以后工作上还请多多帮助。": "pt-x-1036-ex1",
    "坐电梯上去，出口在二楼。": "pt-x-1665-ex1",
    "请帮我把这个包起来。": "pt-x-2239-ex1",
    "咱们抬眼不见低头见，客气什么，有事说话。": "pt-x-1037-ex1",
    "从这儿走两分钟就到了。": "pt-x-1666-ex1",
    "能帮我分开装吗？": "pt-x-2240-ex1",
    "又见面了，真是有缘分，一起吃个饭吧？": "pt-x-1038-ex1",
    "就在马路对面，过个马路。": "pt-x-1667-ex1",
    "可以给我一个袋子吗？": "pt-x-2241-ex1",
    "你来了就好，快进屋吧，外面风大。": "pt-x-1039-ex1",
    "过了天桥就是。": "pt-x-1668-ex1",
    "能给我加点水吗？": "pt-x-2242-ex1",
    "大家都到齐了吗？我们开始吧。": "pt-x-1040-ex1",
    "往前走到第二个路口，再右转。": "pt-x-1669-ex1",
    "请给我菜单，我们三个人。": "pt-x-2243-ex1",
    "到这么早，吃早饭了吗？我这有包子。": "pt-x-1041-ex1",
    "在银行旁边，很好找。": "pt-x-1670-ex1",
    "可以换一个吗？": "pt-x-2244-ex1",
    "你好，找我有事吗？先坐下说吧。": "pt-x-1042-ex1",
    "就在那家便利店后面。": "pt-x-1671-ex1",
    "能换一下座位吗？": "pt-x-2245-ex1",
    "你今天穿得真好看，是新的衣服吗？": "pt-x-1043-ex1",
    "在楼上，坐电梯就行。": "pt-x-1672-ex1",
    "可以坐里面吗？": "pt-x-2246-ex1",
    "这么巧，你也下班了？一起走吧。": "pt-x-1044-ex1",
    "在三楼，出了电梯右转。": "pt-x-1673-ex1",
    "请把音乐关小一点。": "pt-x-2247-ex1",
    "您留步，别送了，今天麻烦您了。": "pt-x-1045-ex1",
    "就在前面，你看见那个牌子了吗？": "pt-x-1674-ex1",
    "能开一下空调吗？": "pt-x-2248-ex1",
    "您慢走，路上注意安全，到了给我发个消息。": "pt-x-1046-ex1",
    "不远，走过去就行。": "pt-x-1675-ex1",
    "可以帮我留个位子吗？": "pt-x-2249-ex1",
    "再见，有空再来玩，我家随时欢迎。": "pt-x-1047-ex1",
    "走路能到吗？还是得坐车？": "pt-x-1676-ex1",
    "麻烦帮我照看一下行李。": "pt-x-2250-ex1",
    "改天见，保持联系，微信随时聊。": "pt-x-1048-ex1",
    "要走多久？": "pt-x-1677-ex1",
    "请帮我看一下包。": "pt-x-2251-ex1",
    "祝你好运，一切顺利，面试加油！": "pt-x-1049-ex1",
    "这个地图我看不懂，能帮我指一下吗？": "pt-x-1678-ex1",
    "可以帮我叫一下医生吗？": "pt-x-2252-ex1",
    "祝你工作顺利，万事顺心，有事随时说。": "pt-x-1050-ex1",
    "请问这是什么路？": "pt-x-1679-ex1",
    "麻烦帮我叫辆车。": "pt-x-2253-ex1",
    "一路顺风，到了报个平安。": "pt-x-1051-ex1",
    "这条路是步行街吗？": "pt-x-1680-ex1",
    "请带我去这个地址，谢谢您。": "pt-x-2254-ex1",
    "注意身体，别太累了，早点休息。": "pt-x-1052-ex1",
    "这里可以打到车吗？": "pt-x-1681-ex1",
    "能告诉我怎么走吗？": "pt-x-2255-ex1",
    "好好学习，天天向上，听老师的话。": "pt-x-1053-ex1",
    "请问洗手间怎么走？": "pt-x-1682-ex1",
    "可以告诉我几点开始吗？": "pt-x-2256-ex1",
    "祝你新年快乐，阖家幸福，财源广进。": "pt-x-1054-ex1",
    "请问最近的超市在哪儿？": "pt-x-1683-ex1",
    "能帮我查一下吗？": "pt-x-2257-ex1",
    "祝你们百年好合，早生贵子，新婚快乐！": "pt-x-1055-ex1",
    "请问最近的医院在哪儿？": "pt-x-1684-ex1",
    "请您确认一下。": "pt-x-2258-ex1",
    "恭喜恭喜，听说你升职了，请客啊！": "pt-x-1056-ex1",
    "请问最近的药店在哪儿？": "pt-x-1685-ex1",
    "麻烦您签个字。": "pt-x-2259-ex1",
    "祝贺你考上了理想的大学，真为你高兴！": "pt-x-1057-ex1",
    "附近的银行在哪儿？": "pt-x-1686-ex1",
    "请在这里写名字。": "pt-x-2260-ex1",
    "辛苦了，今天早点休息吧，明天再说。": "pt-x-1058-ex1",
    "附近有便利店吗？我想买瓶水。": "pt-x-1687-ex1",
    "请在下面签名。": "pt-x-2261-ex1",
    "路上小心，到了告诉我，我等你消息。": "pt-x-1059-ex1",
    "请问火车站在哪个方向？": "pt-x-1688-ex1",
    "可以看一下你的护照吗？": "pt-x-2262-ex1",
    "回头见，明天见，我先进去了。": "pt-x-1060-ex1",
    "机场大巴在哪儿坐？": "pt-x-1689-ex1",
    "请出示证件。": "pt-x-2263-ex1",
    "那我先忙了，回头聊。": "pt-x-1061-ex1",
    "机场快线怎么坐？": "pt-x-1690-ex1",
    "请把票给我看一下。": "pt-x-2264-ex1",
    "先这样吧，有时间再聊，拜拜。": "pt-x-1062-ex1",
    "请问登机口在哪儿？我的航班快起飞了。": "pt-x-1691-ex1",
    "可以帮我打个收据吗？": "pt-x-2265-ex1",
    "拜拜，晚上见，别忘了带东西。": "pt-x-1063-ex1",
    "我的行李在哪儿取？": "pt-x-1693-ex1",
    "能帮我开张发票吗？": "pt-x-2266-ex1",
    "你们先聊，我去接个电话，一会儿回来。": "pt-x-1064-ex1",
    "请问哪个是出口？": "pt-x-1694-ex1",
    "请给我开一下门。": "pt-x-2267-ex1",
    "我打扰一下，请问哪位是小李？我是他朋友。": "pt-x-1065-ex1",
    "这是往地铁站的方向吗？": "pt-x-1695-ex1",
    "可以让我进去吗？": "pt-x-2268-ex1",
    "请问这里有人吗？我可以坐这儿吗？": "pt-x-1066-ex1",
    "我看看地图，别急。": "pt-x-1696-ex1",
    "能让我先过去吗？": "pt-x-2269-ex1",
    "你好，可以帮个忙吗？我提不动这个箱子。": "pt-x-1067-ex1",
    "我们好像走错了，回到刚才那个路口吧。": "pt-x-1697-ex1",
    "请让一让。": "pt-x-2270-ex1",
    "不好意思，借过一下，我要下车。": "pt-x-1068-ex1",
    "往回走一点，刚才那家店就是了。": "pt-x-1698-ex1",
    "麻烦借过一下。": "pt-x-2271-ex1",
    "你好，是张先生吗？我是快递公司的。": "pt-x-1069-ex1",
    "走错了，掉头吧。": "pt-x-1699-ex1",
    "可以帮我按一下电梯吗？": "pt-x-2272-ex1",
    "您好，我是您预约的司机，车在路边。": "pt-x-1070-ex1",
    "就在这附近，再找找。": "pt-x-1700-ex1",
    "请帮我按一下8楼。": "pt-x-2273-ex1",
    "老板好，今天生意不错啊，来碗面。": "pt-x-1071-ex1",
    "我不认识路，你带路吧。": "pt-x-1701-ex1",
    "麻烦等我一下。": "pt-x-2274-ex1",
    "师傅，辛苦了，麻烦到前面路口停一下。": "pt-x-1072-ex1",
    "跟我走吧，我知道路。": "pt-x-1702-ex1",
    "请等我一下，我去买水。": "pt-x-2275-ex1",
    "阿姨好，我找小明，他在家吗？": "pt-x-1073-ex1",
    "我带你过去吧，正好顺路。": "pt-x-1703-ex1",
    "能帮我保管一下吗？": "pt-x-2276-ex1",
    "爷爷，您身体还好吧？我给您带了些水果。": "pt-x-1074-ex1",
    "正好顺路，我送你一段。": "pt-x-1704-ex1",
    "请帮我寄一下这个。": "pt-x-2277-ex1",
    "奶奶，我回来了，今天做了您爱吃的菜。": "pt-x-1075-ex1",
    "坐几站就到了？": "pt-x-1705-ex1",
    "麻烦帮我把这个修一下。": "pt-x-2278-ex1",
    "爸、妈，我到了，一路很顺利，放心吧。": "pt-x-1076-ex1",
    "三站就到了，很快。": "pt-x-1706-ex1",
    "可以帮我缝一下吗？": "pt-x-2279-ex1",
    "怎么样，最近工作还顺利吗？别太拼了。": "pt-x-1077-ex1",
    "到终点站下车，向右走。": "pt-x-1707-ex1",
    "请帮我剪一下头发。": "pt-x-2280-ex1",
    "你气色真好，最近休息得不错吧？": "pt-x-1078-ex1",
    "这班车到不到？": "pt-x-1708-ex1",
    "我想剪短一点。": "pt-x-2281-ex1",
    "这么热的天，喝口水再走吧，别中暑了。": "pt-x-1079-ex1",
    "这趟车末班是几点？": "pt-x-1709-ex1",
    "能帮我洗一下吗？": "pt-x-2282-ex1",
    "天冷了，多穿点衣服，别感冒了。": "pt-x-1080-ex1",
    "末班车几点？": "pt-x-1710-ex1",
    "请帮我把这个打开。": "pt-x-2284-ex1",
    "下雨了，带伞了吗？没带我这有。": "pt-x-1081-ex1",
    "地铁几点停运？": "pt-x-1711-ex1",
    "可以帮我试试吗？": "pt-x-2285-ex1",
    "你最近瘦了不少啊，是不是在减肥？": "pt-x-1082-ex1",
    "现在还能赶上吗？": "pt-x-1712-ex1",
    "我想试试这个。": "pt-x-2286-ex1",
    "好久不见，你现在在哪儿工作？": "pt-x-1083-ex1",
    "赶得上吗？": "pt-x-1713-ex1",
    "能让我看一下吗？": "pt-x-2287-ex1",
    "你结婚了吗？有孩子了吗？你妈天天念叨。": "pt-x-1084-ex1",
    "来不及了，我们打车去吧。": "pt-x-1714-ex1",
    "可以给我看一下样品吗？": "pt-x-2288-ex1",
    "你这孩子，都长这么高了！上次见你还没我腰高。": "pt-x-1085-ex1",
    "还来得及，别急。": "pt-x-1715-ex1",
    "麻烦给我看一下菜单，谢谢。": "pt-x-2289-ex1",
    "时间过得真快啊，一转眼都十年了。": "pt-x-1086-ex1",
    "等下一班吧，三分钟一班。": "pt-x-1716-ex1",
    "麻烦给我一份英文的。": "pt-x-2290-ex1",
    "咱们多久没见了？得好好聊聊，今天不许走。": "pt-x-1087-ex1",
    "下一班马上到。": "pt-x-1717-ex1",
    "可以帮我们加点水吗？": "pt-x-2291-ex1",
    "快进来坐，别站在门口，外面冷。": "pt-x-1088-ex1",
    "请在黄线内等候，注意安全。": "pt-x-1718-ex1",
    "请给我一个勺子。": "pt-x-2292-ex1",
    "你这远道而来的，先歇歇，不着急。": "pt-x-1089-ex1",
    "请先下后上，不要挤。": "pt-x-1719-ex1",
    "可以给我双筷子吗？": "pt-x-2293-ex1",
    "请进，请进，不用换鞋，随便坐。": "pt-x-1090-ex1",
    "车门要关了，快上来！": "pt-x-1720-ex1",
    "麻烦给我个碗。": "pt-x-2294-ex1",
    "哎呀，你怎么还带东西来，太客气了！": "pt-x-1091-ex1",
    "人太多了，上不去，等下一班。": "pt-x-1721-ex1",
    "请帮我们清理一下桌子。": "pt-x-2295-ex1",
    "来就来吧，还带什么礼物，快放下坐。": "pt-x-1092-ex1",
    "这边有座位，过来坐。": "pt-x-1722-ex1",
    "可以帮我们打包吗？": "pt-x-2296-ex1",
    "得了得了，别客气了，都是一家人。": "pt-x-1093-ex1",
    "那边有个空位。": "pt-x-1723-ex1",
    "麻烦给我结一下账。": "pt-x-2297-ex1",
    "那我不客气了啊，这饺子我可要多吃几个。": "pt-x-1094-ex1",
    "你坐吧，我下一站就下。": "pt-x-1724-ex1",
    "可以分开结账吗？我们AA。": "pt-x-2298-ex1",
    "这可是你说的啊，那我真点最贵的了！": "pt-x-1095-ex1",
    "谢谢，你坐吧，我站着就行。": "pt-x-1725-ex1",
    "麻烦开一下发票。": "pt-x-2299-ex1",
    "好，一言为定，周末九点见。": "pt-x-1096-ex1",
    "这是往市中心的吗？": "pt-x-1726-ex1",
    "请帮我把行李拿下来。": "pt-x-2300-ex1",
    "说定了啊，不许反悔，我会准时到的。": "pt-x-1097-ex1",
    "往市中心怎么走？": "pt-x-1727-ex1",
    "可以帮我把被子换一下吗？": "pt-x-2301-ex1",
    "到时候可别放我鸽子，我提前订好位置了。": "pt-x-1098-ex1",
    "请问这条路是单行线吗？": "pt-x-1728-ex1",
    "麻烦给我多拿一条毛巾。": "pt-x-2302-ex1",
    "有空来家里坐坐，我做几个菜给你吃。": "pt-x-1099-ex1",
    "我走错方向了，得往回走。": "pt-x-1729-ex1",
    "能给我换个房间吗？": "pt-x-2303-ex1",
    "好嘞，没问题，交给我吧。": "pt-x-1100-ex1",
    "这里能停车吗？": "pt-x-1730-ex1",
    "可以帮我叫一下前台吗？": "pt-x-2304-ex1",
    "行，听你的，你说怎么办就怎么办。": "pt-x-1101-ex1",
    "停车场在哪儿？": "pt-x-1731-ex1",
    "请帮我安排一下。": "pt-x-2305-ex1",
    "没问题，包在我身上，一定给你办妥。": "pt-x-1102-ex1",
    "停车费怎么收？": "pt-x-1732-ex1",
    "麻烦您帮我说一下。": "pt-x-2306-ex1",
    "你说得对，我也有同感，这事确实得重视。": "pt-x-1103-ex1",
    "请问洗手间有吗？": "pt-x-1733-ex1",
    "能不能帮我跟他解释一下？": "pt-x-2307-ex1",
    "可不是嘛，这天气说变就变。": "pt-x-1104-ex1",
    "请问电梯在哪儿？": "pt-x-1734-ex1",
    "可以帮我问一下吗？": "pt-x-2308-ex1",
    "谁说不是呢，现在什么都在涨价。": "pt-x-1105-ex1",
    "请问这是几楼？": "pt-x-1735-ex1",
    "麻烦帮我联系一下他们。": "pt-x-2309-ex1",
    "对对对，是这么回事，我也遇到过。": "pt-x-1106-ex1",
    "请问打车在哪儿排队？": "pt-x-1736-ex1",
    "请给我一张名片。": "pt-x-2310-ex1",
    "真羡慕你啊，说走就走，想去哪儿去哪儿。": "pt-x-1107-ex1",
    "请问从这儿怎么去机场？": "pt-x-1737-ex1",
    "可以加您微信吗？": "pt-x-2311-ex1",
    "你运气真好！又抽中了！": "pt-x-1108-ex1",
    "能帮我们叫辆车吗？谢谢。": "pt-x-1738-ex1",
    "方便留个电话吗？": "pt-x-2312-ex1",
    "你被录用了？那真是太好了！恭喜你！": "pt-x-1109-ex1",
    "能帮我叫个出租车吗？": "pt-x-1739-ex1",
    "请问您贵姓啊？我该怎么称呼您？": "pt-x-2313-ex1",
    "真为你高兴，这么多年的努力终于有结果了。": "pt-x-1110-ex1",
    "我们打车过去吧，人多。": "pt-x-1740-ex1",
    "能告诉我您的名字吗？": "pt-x-2314-ex1",
    "加油，我看好你！这次一定能成。": "pt-x-1111-ex1",
    "我们坐地铁吧，路上不堵。": "pt-x-1741-ex1",
    "请等一下，我叫他出来。": "pt-x-2315-ex1",
    "别担心，肯定没问题的，我陪你一起去。": "pt-x-1112-ex1",
    "我们走过去吧，就十分钟。": "pt-x-1742-ex1",
    "麻烦稍等片刻。": "pt-x-2316-ex1",
    "有事随时找我，别一个人扛着。": "pt-x-1113-ex1",
    "远吗？": "pt-x-1743-ex1",
    "请耐心等待。": "pt-x-2317-ex1",
    "你说得对，学到了，原来还有这种说法。": "pt-x-1114-ex1",
    "不远，五分钟。": "pt-x-1744-ex1",
    "请您配合。": "pt-x-2318-ex1",
    "那我们保持联系吧，有消息我第一时间告诉你。": "pt-x-1115-ex1",
    "有点远，最好坐车。": "pt-x-1745-ex1",
    "请按规定排队。": "pt-x-2319-ex1",
    "很高兴能和你聊天，下次再约。": "pt-x-1116-ex1",
    "太远了，走不动了。": "pt-x-1746-ex1",
    "请不要插队。": "pt-x-2320-ex1",
    "时间不早了，我得走了，下次再聚。": "pt-x-1117-ex1",
    "我累了，想坐一会儿。": "pt-x-1747-ex1",
    "请不要在这里抽烟。": "pt-x-2321-ex1",
    "那我就不耽误你了，你忙你的。": "pt-x-1118-ex1",
    "找个地方歇一下吧。": "pt-x-1748-ex1",
    "请勿拍照。": "pt-x-2322-ex1",
    "你忙吧，我先走了，有空再聊。": "pt-x-1119-ex1",
    "前面有家咖啡店，进去坐坐吧。": "pt-x-1749-ex1",
    "请不要乱扔垃圾。": "pt-x-2324-ex1",
    "到家了记得说一声，别让我担心。": "pt-x-1120-ex1",
    "我们走这边还是那边？": "pt-x-1750-ex1",
    "麻烦您再说详细一点。": "pt-x-2325-ex1",
    "路上堵车了吧？辛苦了，快坐下。": "pt-x-1121-ex1",
    "走这边近一些，跟我来。": "pt-x-1751-ex1",
    "能举个例子吗？": "pt-x-2326-ex1",
    "你来了，我等你好久了，快坐快坐。": "pt-x-1122-ex1",
    "这条路对吗？": "pt-x-1752-ex1",
    "可以再解释一下吗？": "pt-x-2327-ex1",
    "初次见面，我是这家公司的销售经理，这是我的名片。": "pt-x-1123-ex1",
    "就沿着这条路走，五分钟后到。": "pt-x-1753-ex1",
    "我想请你吃个饭。": "pt-x-2328-ex1",
    "请多指教，以后还请多多帮助，我不会的地方多。": "pt-x-1124-ex1",
    "过了桥左转。": "pt-x-1754-ex1",
    "可以帮我推荐一个吗？": "pt-x-2329-ex1",
    "早上好，睡得好吗？昨晚还加班了吧？": "pt-x-1125-ex1",
    "在第二个红绿灯右转。": "pt-x-1755-ex1",
    "能不能给我推荐一下？": "pt-x-2330-ex1",
    "嘿，你终于来了，我们都点好菜了。": "pt-x-1126-ex1",
    "请在前面路口停车。": "pt-x-1756-ex1",
    "可以帮我做个决定吗？": "pt-x-2331-ex1",
    "哟，这不是老王吗？多少年没见了！": "pt-x-1127-ex1",
    "到了，就这儿停吧，谢谢。": "pt-x-1757-ex1",
    "这件事能拜托你吗？": "pt-x-2332-ex1",
    "真没想到能在这儿碰见你，太巧了。": "pt-x-1128-ex1",
    "我到了，谢谢您，辛苦了。": "pt-x-1758-ex1",
    "这件事就拜托你了。": "pt-x-2333-ex1",
    "您早，今天来得真早，工作还没开始呢。": "pt-x-1129-ex1",
    "您是去火车站吗？": "pt-x-1759-ex1",
    "一切拜托您了。": "pt-x-2334-ex1",
    "老师您来了，我们已经准备好了，随时可以开始。": "pt-x-1130-ex1",
    "火车站在前面，马上就看到了。": "pt-x-1760-ex1",
    "那真是太麻烦您了。": "pt-x-2335-ex1",
    "各位领导，大家好，今天由我来汇报工作。": "pt-x-1131-ex1",
    "这里离地铁站远吗？": "pt-x-1761-ex1",
    "真不好意思麻烦您。": "pt-x-2336-ex1",
    "来宾们，请这边走，会议室在二楼。": "pt-x-1132-ex1",
    "离这儿还有多远？": "pt-x-1762-ex1",
    "不好意思，能不能帮个忙？": "pt-x-2337-ex1",
    "欢迎各位莅临指导，我们感到非常荣幸。": "pt-x-1133-ex1",
    "还有两公里左右。": "pt-x-1763-ex1",
    "打扰一下，能问个问题吗？": "pt-x-2338-ex1",
    "您的光临是我们的荣幸，请到贵宾室休息。": "pt-x-1134-ex1",
    "大概还有十分钟，别急。": "pt-x-1764-ex1",
    "请问可以帮个忙吗？": "pt-x-2339-ex1",
    "请随意，就当在自己家，想吃什么自己拿。": "pt-x-1135-ex1",
    "马上就到了，就在前面。": "pt-x-1765-ex1",
    "能麻烦你一下吗？": "pt-x-2340-ex1",
    "别站着说话了，快坐下，喝口水。": "pt-x-1136-ex1",
    "请问这附近有地铁口吗？": "pt-x-1766-ex1",
    "不知道方不方便帮我一下？": "pt-x-2341-ex1",
    "你坐这儿吧，这里凉快，靠窗舒服。": "pt-x-1137-ex1",
    "走地铁几号口近？": "pt-x-1767-ex1",
    "如果不麻烦的话，能帮我一下吗？": "pt-x-2342-ex1",
    "来，我帮你拿东西，这么重你一个人不行吧。": "pt-x-1138-ex1",
    "请问这条路的尽头是什么？": "pt-x-1768-ex1",
    "要是方便的话，可以吗？": "pt-x-2343-ex1",
    "小心点，地上有点滑，扶着这边走。": "pt-x-1139-ex1",
    "这车到不到火车站？": "pt-x-1769-ex1",
    "可以的话，请帮我看一下。": "pt-x-2344-ex1",
    "你回来啦，累不累？饭给你留着呢。": "pt-x-1140-ex1",
    "我需要换车吗？": "pt-x-1770-ex1",
    "麻烦您抽空看一下。": "pt-x-2345-ex1",
    "回来就好，路上没事吧？这么晚才到。": "pt-x-1141-ex1",
    "请问在哪儿买票？": "pt-x-1771-ex1",
    "等您有空时再回复我就行。": "pt-x-2346-ex1",
    "早睡早起，身体好，年轻人别熬夜了。": "pt-x-1142-ex1",
    "票多少钱一张？": "pt-x-1772-ex1",
    "不用着急，您慢慢来。": "pt-x-2347-ex1",
    "你吃饭了吗？一起吃吧，我请客。": "pt-x-1143-ex1",
    "儿童票多少钱？孩子一米二。": "pt-x-1773-ex1",
    "请尽快回复我。": "pt-x-2348-ex1",
    "中午好，一起吃午饭吧，楼下有新开的面馆。": "pt-x-1144-ex1",
    "可以坐公交去吗？": "pt-x-1774-ex1",
    "希望您能考虑一下。": "pt-x-2349-ex1",
    "晚上好，今天累坏了吧？早点休息。": "pt-x-1145-ex1",
    "这附近有共享单车吗？": "pt-x-1775-ex1",
    "请您帮我看看这个。": "pt-x-2350-ex1",
    "晚安，做个好梦，明天见。": "pt-x-1146-ex1",
    "扫码就能骑吗？": "pt-x-1776-ex1",
    "能不能请你帮我带个东西？": "pt-x-2351-ex1",
    "做美梦，明天见，别玩手机太晚。": "pt-x-1147-ex1",
    "请问那儿能停车吗？": "pt-x-1777-ex1",
    "可以帮我带一份饭吗？": "pt-x-2352-ex1",
    "明天见，别迟到啊，九点整啊。": "pt-x-1148-ex1",
    "请问B口往哪边走？": "pt-x-1778-ex1",
    "帮我带杯咖啡吧。": "pt-x-2353-ex1",
    "好啦，明天见，路上慢点。": "pt-x-1149-ex1",
    "我们走错出口了，重新下去吧。": "pt-x-1779-ex1",
    "顺便帮我买点水果。": "pt-x-2354-ex1",
    "那后天见，到时候我提前给你发位置。": "pt-x-1150-ex1",
    "我在地铁口等你。": "pt-x-1780-ex1",
    "可以顺便帮我拿一下快递吗？": "pt-x-2355-ex1",
    "下次见，我先走了，你们慢慢聊。": "pt-x-1151-ex1",
    "你在几号口？": "pt-x-1781-ex1",
    "请帮我接一下电话。": "pt-x-2356-ex1",
    "再见啊，保重身体，有空给我打电话。": "pt-x-1152-ex1",
    "这里打车贵吗？": "pt-x-1782-ex1",
    "麻烦帮我回一下消息。": "pt-x-2357-ex1",
    "我走了啊，别送了，留步留步。": "pt-x-1153-ex1",
    "到机场多少钱？大概要多久？": "pt-x-1783-ex1",
    "能帮我看一下时间吗？": "pt-x-2358-ex1",
    "不远送了啊，慢走，一路顺风。": "pt-x-1154-ex1",
    "几个人一起拼车吧，便宜点。": "pt-x-1784-ex1",
    "请问现在几点了？": "pt-x-2359-ex1",
    "那我先回去了，你也早点回去，太晚了不安全。": "pt-x-1155-ex1",
    "这附近有长途汽车站吗？": "pt-x-1785-ex1",
    "可以帮我拍一下这边吗？": "pt-x-2360-ex1",
    "走，一起？正好顺路。": "pt-x-1156-ex1",
    "去机场的大巴在哪儿？": "pt-x-1786-ex1",
    "能再拍一张吗？": "pt-x-2361-ex1",
    "咱们走着回去吧，也不远，还能消消食。": "pt-x-1157-ex1",
    "请问这班船几点开？": "pt-x-1787-ex1",
    "可以帮我拿高一点吗？": "pt-x-2362-ex1",
    "辛苦啦，今天多亏你了，不然我肯定搞不定。": "pt-x-1158-ex1",
    "这辆出租车空车吗？": "pt-x-1788-ex1",
    "能帮我打开一下吗？": "pt-x-2363-ex1",
    "真是太感谢您了，帮了我这么大的忙。": "pt-x-1159-ex1",
    "麻烦开慢一点，谢谢。": "pt-x-1789-ex1",
    "麻烦帮我关一下门。": "pt-x-2364-ex1",
    "多亏你帮忙，谢谢，改天请你吃饭。": "pt-x-1160-ex1",
    "麻烦开快一点，我赶时间。": "pt-x-1790-ex1",
    "请把声音调小一点。": "pt-x-2365-ex1",
    "哪里哪里，应该的，不用客气。": "pt-x-1161-ex1",
    "我有点晕车，能开慢一点吗？": "pt-x-1791-ex1",
    "可以调大一点吗？": "pt-x-2366-ex1",
    "这里的音乐太吵了。": "sv5-night-71",
    "可以换一首歌吗？": "sv5-night-72",
    "我可以点一首歌吗？": "sv5-night-73",
    "歌声真好听！": "sv5-night-74",
    "我们去唱歌吧。": "sv5-night-75",
    "这附近有唱歌的地方吗？": "sv5-night-76",
    "包厢多少钱一小时？": "sv5-night-77",
    "有大一点的包间吗？": "sv5-night-78",
    "来一打啤酒。": "sv5-night-79",
    "骰子有吗？": "sv5-night-80",
    "玩个游戏吧。": "sv5-night-81",
    "我输了。": "sv5-night-82",
    "该你了。": "sv5-night-83",
    "来，喝一杯。": "sv5-night-84",
    "够了，我喝不下了。": "sv5-night-85",
    "明天还要上班。": "sv5-night-86",
    "我们早点回去吧。": "sv5-night-87",
    "叫个车吧。": "sv5-night-88",
    "我的包忘了拿。": "sv5-night-89",
    "我的手机落在桌上了。": "sv5-night-90",
    "这里是收现金的。": "sv5-night-91",
    "老板，结账。": "sv5-night-92",
    "这个怎么算钱？": "sv5-night-93",
    "能便宜点吗？": "sv5-night-94",
    "买三送一吗？": "sv5-night-95",
    "来一份这个。": "sv5-night-96",
    "好吃！": "sv5-night-98",
    "下次再来。": "sv5-night-99",
    "谢谢，今天很开心。": "sv5-night-100",
    "押金要多少？": "sv5-rent-06",
    "押一付三是什么意思？": "sv5-rent-07",
    "可以押一付一吗？": "sv5-rent-08",
    "包物业费吗？": "sv5-rent-09",
    "水电费怎么算？": "sv5-rent-10",
    "水电费自理吗？": "sv5-rent-11",
    "有网吗？": "sv5-rent-12",
    "宽带费谁出？": "sv5-rent-13",
    "有暖气吗？": "sv5-rent-14",
    "有空调吗？": "sv5-rent-15",
    "可以做饭吗？": "sv5-rent-16",
    "可以养宠物吗？": "sv5-rent-17",
    "是一室一厅吗？": "sv5-rent-18",
    "面积多大？": "sv5-rent-19",
    "几楼？": "sv5-rent-20",
    "有电梯吗？": "sv5-rent-21",
    "朝南吗？": "sv5-rent-22",
    "采光怎么样？": "sv5-rent-23",
    "采光不错。": "sv5-rent-24",
    "隔音好吗？": "sv5-rent-25",
    "离地铁站远吗？": "sv5-rent-26",
    "走几分钟到地铁？": "sv5-rent-27",
    "附近有超市吗？": "sv5-rent-28",
    "小区环境怎么样？": "sv5-rent-29",
    "可以短租吗？": "sv5-rent-30",
    "最短租多久？": "sv5-rent-31",
    "租期一年。": "sv5-rent-32",
    "合同怎么签？": "sv5-rent-33",
    "需要签合同吗？": "sv5-rent-34",
    "请给我看一下合同。": "sv5-rent-35",
    "押金什么时候退回来？": "sv5-rent-36",
    "提前退租会扣钱吗？": "sv5-rent-37",
    "可以转租吗？": "sv5-rent-38",
    "租金可以月付吗？": "sv5-rent-39",
    "每月几号交房租？": "sv5-rent-40",
    "怎么付款？": "sv5-rent-41",
    "可以扫码付吗？": "sv5-rent-42",
    "我需要发票。": "sv5-rent-43",
    "您是房东吗？": "sv5-rent-44",
    "您是中介吗？": "sv5-rent-45",
    "中介费多少？": "sv5-rent-46",
    "房租能便宜点吗？": "sv5-rent-47",
    "价格能商量吗？": "sv5-rent-48",
    "我考虑一下。": "sv5-rent-49",
    "我明天答复您。": "sv5-rent-50",
    "可以先定下来吗？": "sv5-rent-51",
    "我想再看几套。": "sv5-rent-52",
    "这套有点旧。": "sv5-rent-53",
    "有更新一点的吗？": "sv5-rent-54",
    "有离公司近一点的吗？": "sv5-rent-55",
    "有没有带家具的？": "sv5-rent-57",
    "家具齐全吗？": "sv5-rent-58",
    "有洗衣机吗？": "sv5-rent-59",
    "有冰箱吗？": "sv5-rent-60",
    "有热水器吗？": "sv5-rent-61",
    "床有多大？": "sv5-rent-62",
    "可以换一张床吗？": "sv5-rent-63",
    "墙可以钉钉子吗？": "sv5-rent-64",
    "可以换锁吗？": "sv5-rent-65",
    "钥匙有几把？": "sv5-rent-66",
    "门禁卡有几张？": "sv5-rent-67",
    "垃圾丢哪里？": "sv5-rent-68",
    "快递寄到哪里？": "sv5-rent-69",
    "水电怎么开户？": "sv5-rent-70",
    "煤气费怎么交？": "sv5-rent-71",
    "需要登记吗？": "sv5-rent-72",
    "要办居住证吗？": "sv5-rent-73",
    "房东身份证复印件要吗？": "sv5-rent-74",
    "我的护照复印件给您。": "sv5-rent-75",
    "这是押金收据。": "sv5-rent-76",
    "请写一张收条。": "sv5-rent-77",
    "什么时候可以入住？": "sv5-rent-78",
    "我可以提前搬进来吗？": "sv5-rent-79",
    "搬家要几天？": "sv5-rent-80",
    "有搬家公司推荐吗？": "sv5-rent-81",
    "需要买什么家具？": "sv5-rent-82",
    "楼下有超市吗？": "sv5-rent-83",
    "晚上安静吗？": "sv5-rent-84",
    "邻居吵吗？": "sv5-rent-85",
    "网络稳定吗？": "sv5-rent-86",
    "有停车位吗？": "sv5-rent-87",
    "车位一个月多少钱？": "sv5-rent-88",
    "可以看水电表吗？": "sv5-rent-89",
    "之前的水电费结清了吗？": "sv5-rent-90",
    "房间有点潮。": "sv5-rent-91",
    "有霉味吗？": "sv5-rent-92",
    "窗户朝哪边？": "sv5-rent-93",
    "阳台可以晾衣服吗？": "sv5-rent-94",
    "厨房能用吗？": "sv5-rent-95",
    "卫生间漏水吗？": "sv5-rent-96",
    "我签好了。": "sv5-rent-97",
    "这是第一个月的房租。": "sv5-rent-98",
    "谢谢，合作愉快。": "sv5-rent-99",
    "有问题随时联系我。": "sv5-rent-100",
    "这里的浪大不大？": "sv6-beach-06",
    "救生员在吗？": "sv6-beach-07",
    "沙滩上那面红旗是什么意思？": "sv6-beach-08",
    "插红旗的时候不能下水吗？": "sv6-beach-09",
    "这里水深不深？": "sv6-beach-10",
    "今天有暗流吗？": "sv6-beach-11",
    "我可以游到那个浮台吗？": "sv6-beach-12",
    "我的泳镜进水了。": "sv6-beach-13",
    "我忘了带泳衣，这里有卖的吗？": "sv6-beach-14",
    "请帮我涂一下后背的防晒霜。": "sv6-beach-15",
    "我好像晒伤了。": "sv6-beach-16",
    "我踩到什么东西了，脚很疼。": "sv6-beach-17",
    "我的手被贝壳划破了。": "sv6-beach-18",
    "这里可以浮潜吗？": "sv6-beach-19",
    "租一套浮潜面具有多少钱？": "sv6-beach-20",
    "有没有小一号的脚蹼？": "sv6-beach-21",
    "我想学冲浪，有教练吗？": "sv6-beach-22",
    "初学者的冲浪板怎么租？": "sv6-beach-23",
    "今天适合冲浪吗？": "sv6-beach-24",
    "是否有淋浴可以冲掉沙子？": "sv6-beach-25",
    "我的东西可以放在哪里？": "sv6-beach-26",
    "这里有储物柜吗？": "sv6-beach-27",
    "这里的洗手间远不远？": "sv6-beach-28",
    "可以给我一条沙滩巾吗？": "sv6-beach-29",
    "有水母吗？": "sv6-beach-30",
    "我被水母蜇了。": "sv6-beach-31",
    "海边有急救站吗？": "sv6-beach-32",
    "现在是涨潮还是退潮？": "sv6-beach-33",
    "海滩几点关门？": "sv6-beach-34",
    "这里可以带狗吗？": "sv6-beach-35",
    "哪边人少一点？": "sv6-beach-36",
    "这里可以打沙滩排球吗？": "sv6-beach-38",
    "请问这个位置有人吗？": "sv6-beach-39",
    "这里沙子很烫，要穿鞋吗？": "sv6-beach-40",
    "这附近有卖冰饮的吗？": "sv6-beach-41",
    "有没有卖冰淇淋的小车？": "sv6-beach-42",
    "这条木栈道通向哪里？": "sv6-beach-43",
    "海滩附近有停车场吗？": "sv6-beach-44",
    "这里刷卡可以吗？": "sv6-beach-45",
    "今天海滩干净吗？": "sv6-beach-46",
    "请把垃圾扔进垃圾桶。": "sv6-beach-47",
    "我想看日落，哪里最好？": "sv6-beach-48",
    "这里晚上安全吗？": "sv6-beach-49",
    "我们把毛巾铺在这里吧。": "sv6-beach-50",
    "我不会游泳。": "sv6-beach-52",
    "可以借我一个游泳圈吗？": "sv6-beach-53",
    "小心那块礁石很滑。": "sv6-beach-54",
    "涨潮了，我们该上去了。": "sv6-beach-55",
    "这里可以捡贝壳吗？": "sv6-beach-56",
    "这片海滩是收费的吗？": "sv6-beach-57",
    "门票多少钱一张？": "sv6-beach-58",
    "可以租一把躺椅吗？": "sv6-beach-59",
    "请问遮阳棚在哪里？": "sv6-beach-60",
    "我的手机好像掉进沙子里了。": "sv6-beach-61",
    "手机进水了怎么办？": "sv6-beach-62",
    "我朋友被浪冲走了。": "sv6-beach-63",
    "快叫救生员！": "sv6-beach-64",
    "有没有人溺水了？": "sv6-beach-65",
    "请帮我一下，我抽筋了。": "sv6-beach-66",
    "我们回酒店换衣服吧。": "sv6-beach-67",
    "这里的日落真美。": "sv6-beach-68",
    "你涂防晒了吗？": "sv6-beach-69",
    "防晒霜要每两小时补一次。": "sv6-beach-70",
    "有没有帽子可以借？": "sv6-beach-71",
    "风太大了，伞被吹走了。": "sv6-beach-72",
    "海滩上有卖椰子的吗？": "sv6-beach-73",
    "我口渴了，去买瓶水。": "sv6-beach-74",
    "附近有淋浴间吗？": "sv6-beach-76",
    "请问洗手间在哪里？": "sv6-beach-77",
    "这里的海水能喝吗？": "sv6-beach-78",
    "下海之前先热身一下。": "sv6-beach-79",
    "海里有水草，小心缠到脚。": "sv6-beach-80",
    "远处那个岛可以上去吗？": "sv6-beach-81",
    "我可以在沙滩上睡觉吗？": "sv6-beach-82",
    "这里允许烧烤吗？": "sv6-beach-83",
    "沙滩上的贝壳可以带走吗？": "sv6-beach-84",
    "今天浪太大，不能游泳。": "sv6-beach-85",
    "可以帮我看着孩子吗？": "sv6-beach-86",
    "小孩子不要离开大人。": "sv6-beach-87",
    "请问更衣室有热水吗？": "sv6-beach-88",
    "这里可以冲脚吗？": "sv6-beach-89",
    "沙滩椅有人用了。": "sv6-beach-90",
    "你的帽子戴好，风大。": "sv6-beach-91",
    "我们去那边人多的地方吧。": "sv6-beach-92",
    "我被晒黑了好多。": "sv6-beach-93",
    "这片海很平静。": "sv6-beach-94",
    "海水有点咸。": "sv6-beach-95",
    "你看，那边有海豚！": "sv6-beach-96",
    "晚上海滩有篝火晚会吗？": "sv6-beach-97",
    "我们今晚住海边吗？": "sv6-beach-98",
    "这附近有咖啡店吗？": "sv6-beach-99",
    "这里可以寄存行李吗？": "sv6-beach-100",
    "可以送到这个地址吗？": "sv6-delivery-06",
    "请放在门口就行。": "sv6-delivery-07",
    "送到楼下，我下来拿。": "sv6-delivery-08",
    "请帮我放到外卖柜里。": "sv6-delivery-09",
    "我的取餐码是多少？": "sv6-delivery-10",
    "骑手说找不到我家。": "sv6-delivery-11",
    "你可以放在前台吗？": "sv6-delivery-12",
    "不要按门铃，放在门口吧。": "sv6-delivery-13",
    "我的外卖洒了。": "sv6-delivery-14",
    "少了一份米饭。": "sv6-delivery-15",
    "送错了，这不是我点的。": "sv6-delivery-16",
    "我点的奶茶没有吸管。": "sv6-delivery-17",
    "请给我一双筷子。": "sv6-delivery-18",
    "可以多放点辣椒吗？": "sv6-delivery-19",
    "请不要放香菜。": "sv6-delivery-20",
    "请少放盐。": "sv6-delivery-21",
    "打包，谢谢。": "sv6-delivery-22",
    "我要在店里吃。": "sv6-delivery-23",
    "可以帮我打包吗？": "sv6-delivery-24",
    "有餐盒费吗？": "sv6-delivery-25",
    "我要几个打包盒。": "sv6-delivery-26",
    "汤的盖子一定要盖紧。": "sv6-delivery-27",
    "我把地址发到你手机上。": "sv6-delivery-28",
    "我在小区南门等你。": "sv6-delivery-29",
    "楼里有电梯，请坐电梯上来。": "sv6-delivery-30",
    "这栋楼没有电梯，请走楼梯。": "sv6-delivery-31",
    "我可以修改订单吗？": "sv6-delivery-32",
    "我要取消订单。": "sv6-delivery-33",
    "订单已经被接单了吗？": "sv6-delivery-34",
    "怎么还没有骑手接单？": "sv6-delivery-35",
    "我想催一下单。": "sv6-delivery-36",
    "这笔订单要超时了。": "sv6-delivery-37",
    "现在还能下单吗？": "sv6-delivery-38",
    "请把发票开给我。": "sv6-delivery-39",
    "你到了吗？": "sv6-delivery-40",
    "我在楼下等你。": "sv6-delivery-41",
    "请放在门卫那里。": "sv6-delivery-42",
    "大门有门禁，我下来接你。": "sv6-delivery-43",
    "这附近哪家外卖好吃？": "sv6-delivery-45",
    "这家店评分很高。": "sv6-delivery-46",
    "这家店有很多好评。": "sv6-delivery-47",
    "我要一份中辣。": "sv6-delivery-48",
    "不要辣，谢谢。": "sv6-delivery-49",
    "要加饭吗？": "sv6-delivery-50",
    "饮料要冰的还是常温的？": "sv6-delivery-51",
    "请给我冰的。": "sv6-delivery-52",
    "去冰行吗？": "sv6-delivery-53",
    "少冰，谢谢。": "sv6-delivery-54",
    "我点了套餐。": "sv6-delivery-55",
    "套餐里包含什么？": "sv6-delivery-56",
    "这个有优惠券吗？": "sv6-delivery-57",
    "新用户有优惠吗？": "sv6-delivery-58",
    "我用了红包，怎么没减？": "sv6-delivery-59",
    "我来取餐。": "sv6-delivery-60",
    "请问自取在哪个窗口？": "sv6-delivery-61",
    "我已经下单了，自取。": "sv6-delivery-62",
    "这是你的外卖吗？": "sv6-delivery-63",
    "不好意思，拿错了。": "sv6-delivery-64",
    "我的餐到哪儿了？": "sv6-delivery-65",
    "骑手说门牌号不清楚。": "sv6-delivery-66",
    "请确认一下地址有没有写错。": "sv6-delivery-67",
    "我在路边的便利店门口。": "sv6-delivery-68",
    "外卖到了，请下楼取。": "sv6-delivery-69",
    "我马上下来。": "sv6-delivery-70",
    "请问你是骑手吗？": "sv6-delivery-71",
    "我手机静音了，没听到电话。": "sv6-delivery-72",
    "请不要把餐放在地上。": "sv6-delivery-73",
    "汤洒了一点，可以补吗？": "sv6-delivery-74",
    "这顿饭有点凉了。": "sv6-delivery-75",
    "米饭冷了。": "sv6-delivery-76",
    "可以重新送一份吗？": "sv6-delivery-77",
    "麻烦帮我加热一下。": "sv6-delivery-78",
    "我不小心下错了单。": "sv6-delivery-79",
    "这个不是我要的口味。": "sv6-delivery-80",
    "我点了两杯，只送来一杯。": "sv6-delivery-81",
    "餐里少了一份小菜。": "sv6-delivery-82",
    "请给我一份收据。": "sv6-delivery-83",
    "可以用手机支付吗？": "sv6-delivery-84",
    "外卖送达时请给我打个电话。": "sv6-delivery-85",
    "我的餐放在门口被别人拿了。": "sv6-delivery-86",
    "麻烦你放在鞋柜上面。": "sv6-delivery-87",
    "门没锁，请直接推门。": "sv6-delivery-88",
    "我在三楼，三零三室。": "sv6-delivery-89",
    "请先放前台，我马上到。": "sv6-delivery-90",
    "这是送餐平台吗？": "sv6-delivery-91",
    "商家说东西卖完了。": "sv6-delivery-92",
    "我还要等多久？": "sv6-delivery-93",
    "厨房说再做一份。": "sv6-delivery-94",
    "这个订单能退款吗？": "sv6-delivery-95",
    "退款多久能到账？": "sv6-delivery-96",
    "我想给商家留言。": "sv6-delivery-97",
    "味道不错，下次还点。": "sv6-delivery-98",
    "请把餐放在门口柜子上。": "sv6-delivery-99",
    "送餐员很礼貌。": "sv6-delivery-100",
    "我先把文件打印出来。": "sv6-office-06",
    "投影仪怎么连电脑？": "sv6-office-07",
    "请把灯关一下。": "sv6-office-08",
    "大家能听清吗？": "sv6-office-09",
    "我们开始开会吧。": "sv6-office-10",
    "今天主要讨论三个问题。": "sv6-office-11",
    "请翻到下一页幻灯片。": "sv6-office-12",
    "这一点能再说明一下吗？": "sv6-office-13",
    "我有个问题想请教。": "sv6-office-14",
    "不好意思，打断一下。": "sv6-office-15",
    "我补充一点。": "sv6-office-16",
    "我同意你的看法。": "sv6-office-17",
    "我不太同意这个方案。": "sv6-office-18",
    "我们还有时间讨论这个吗？": "sv6-office-19",
    "这个项目的截止日期是哪天？": "sv6-office-20",
    "进度比计划慢了一点。": "sv6-office-21",
    "下周能交付吗？": "sv6-office-22",
    "我想确认一下合同条款。": "sv6-office-23",
    "请把合同发我邮箱。": "sv6-office-24",
    "我需要盖个公章。": "sv6-office-25",
    "请把这份报告改一下。": "sv6-office-26",
    "这个数据准确吗？": "sv6-office-27",
    "能把表格发我一份吗？": "sv6-office-28",
    "我下午三点有个电话会议。": "sv6-office-29",
    "会议改到明天上午吧。": "sv6-office-30",
    "这个议题下次再议。": "sv6-office-31",
    "我们来做一下会议记录。": "sv6-office-32",
    "谁负责这一项？": "sv6-office-33",
    "我跟进一下这个客户。": "sv6-office-34",
    "请尽快给我回复。": "sv6-office-35",
    "收到，谢谢。": "sv6-office-36",
    "我已阅，稍后处理。": "sv6-office-37",
    "邮件抄送给我。": "sv6-office-38",
    "附件我看到了。": "sv6-office-39",
    "文件打不开，麻烦重发。": "sv6-office-40",
    "我稍后给你回电话。": "sv6-office-41",
    "请问您现在方便说话吗？": "sv6-office-42",
    "你好，我是市场部的。": "sv6-office-43",
    "请问您是哪位？": "sv6-office-44",
    "请转接一下王经理。": "sv6-office-45",
    "他暂时不在办公室。": "sv6-office-46",
    "我帮你留言吧。": "sv6-office-47",
    "我们的报价是每件五十元。": "sv6-office-48",
    "能再便宜一点吗？": "sv6-office-49",
    "这个价格包括运费吗？": "sv6-office-50",
    "我们需要签一份合同。": "sv6-office-51",
    "合同什么时候能签字？": "sv6-office-52",
    "付款条件是怎样的？": "sv6-office-53",
    "请开一张发票给我们。": "sv6-office-54",
    "请问付款期限是多久？": "sv6-office-55",
    "我们下周安排一次汇报。": "sv6-office-56",
    "请准备一份简报。": "sv6-office-57",
    "这个方案需要领导批准。": "sv6-office-58",
    "老板，我想跟您汇报一下。": "sv6-office-59",
    "我请假一天，麻烦批准。": "sv6-office-60",
    "我明天出差，周五回来。": "sv6-office-61",
    "麻烦帮我订一张机票。": "sv6-office-62",
    "酒店订好了吗？": "sv6-office-63",
    "这次出差要带什么资料？": "sv6-office-64",
    "面试约在下午两点。": "sv6-office-65",
    "请带上你的简历。": "sv6-office-66",
    "请做一个自我介绍。": "sv6-office-67",
    "你为什么想加入我们公司？": "sv6-office-68",
    "你的期望薪资是多少？": "sv6-office-69",
    "我们五天内通知你结果。": "sv6-office-70",
    "欢迎加入我们团队。": "sv6-office-71",
    "下个月开始上班可以吗？": "sv6-office-72",
    "请先去人事部办手续。": "sv6-office-73",
    "你的工位在靠窗的位置。": "sv6-office-74",
    "电脑和门禁卡都给你了。": "sv6-office-75",
    "公司有班车吗？": "sv6-office-76",
    "午饭一般在哪儿吃？": "sv6-office-77",
    "我们中午一起吃吧。": "sv6-office-78",
    "这次项目的预算是多少？": "sv6-office-79",
    "成本还能再降吗？": "sv6-office-80",
    "我们需要提高效率。": "sv6-office-81",
    "这个流程太复杂了。": "sv6-office-82",
    "请把这个任务分配给小王。": "sv6-office-83",
    "这件事由我负责。": "sv6-office-84",
    "我们每周一开例会。": "sv6-office-85",
    "请把周报发到群里。": "sv6-office-86",
    "我来做记录。": "sv6-office-87",
    "时间差不多了，我们总结一下。": "sv6-office-88",
    "还有什么要补充的吗？": "sv6-office-89",
    "今天就到这里，散会。": "sv6-office-90",
    "辛苦了，谢谢大家。": "sv6-office-91",
    "我回去再想想。": "sv6-office-92",
    "下周给你答复。": "sv6-office-93",
    "我们可以约个时间详谈。": "sv6-office-94",
    "请留个名片。": "sv6-office-95",
    "我的联系方式在名片上。": "sv6-office-96",
    "欢迎来我们公司参观。": "sv6-office-97",
    "感谢您的合作。": "sv6-office-98",
    "期待与贵公司的长期合作。": "sv6-office-99",
    "这个文件需要签字吗？": "sv6-office-100",
    "你的昵称真好听。": "sv6-social-06",
    "请把链接发给我。": "sv6-social-07",
    "我把位置发给你。": "sv6-social-08",
    "你看到我发的消息了吗？": "sv6-social-09",
    "我回你消息了。": "sv6-social-10",
    "不好意思，刚才没看到。": "sv6-social-11",
    "这个表情包太搞笑了。": "sv6-social-12",
    "发个语音给我吧。": "sv6-social-13",
    "我们视频通话吧。": "sv6-social-14",
    "你在朋友圈看到那条消息了吗？": "sv6-social-16",
    "我把照片发到朋友圈了。": "sv6-social-17",
    "麻烦帮我点个赞。": "sv6-social-18",
    "这条视频有十万个赞。": "sv6-social-19",
    "评论区都在问价格。": "sv6-social-20",
    "我在下面留了言。": "sv6-social-21",
    "她回复了我的评论。": "sv6-social-22",
    "这个博主我关注很久了。": "sv6-social-23",
    "你已经取关了吗？": "sv6-social-24",
    "他把我拉黑了。": "sv6-social-25",
    "请把我加进群里。": "sv6-social-26",
    "群里的通知你看到了吗？": "sv6-social-27",
    "我把群消息设成了免打扰。": "sv6-social-28",
    "请不要在群里发广告。": "sv6-social-29",
    "这条消息已读不回。": "sv6-social-30",
    "我截图给你看。": "sv6-social-31",
    "这张图是原图吗？": "sv6-social-32",
    "照片怎么发不出去？": "sv6-social-33",
    "我的网络有点卡。": "sv6-social-34",
    "视频加载不出来。": "sv6-social-35",
    "我没有无线网络，用的是流量。": "sv6-social-36",
    "这里没有信号。": "sv6-social-37",
    "请连一下店里的无线网络。": "sv6-social-38",
    "无线网络的密码是多少？": "sv6-social-39",
    "我怎么找不到这个应用？": "sv6-social-40",
    "这个软件要更新。": "sv6-social-41",
    "我下载好了。": "sv6-social-42",
    "这个视频太长了。": "sv6-social-43",
    "我开了倍速播放。": "sv6-social-44",
    "请把字幕打开。": "sv6-social-45",
    "这个直播有多少人在看？": "sv6-social-46",
    "我在直播间点了关注。": "sv6-social-47",
    "主播在介绍什么产品？": "sv6-social-48",
    "购物链接在哪里？": "sv6-social-49",
    "我买了一个主播推荐的东西。": "sv6-social-50",
    "这个帖子很火。": "sv6-social-51",
    "这个话题上热搜了。": "sv6-social-52",
    "我在网上搜不到。": "sv6-social-53",
    "你玩短视频吗？": "sv6-social-54",
    "我刷到一个很好笑的视频。": "sv6-social-55",
    "把视频转发给我。": "sv6-social-56",
    "请不要随便转发我的照片。": "sv6-social-57",
    "你怎么知道我住哪儿？": "sv6-social-58",
    "我的隐私设置改过了。": "sv6-social-59",
    "陌生人看不了我的动态。": "sv6-social-60",
    "有人盗用了我的照片。": "sv6-social-61",
    "这是假账号。": "sv6-social-62",
    "小心网络诈骗。": "sv6-social-63",
    "他在网上卖东西。": "sv6-social-64",
    "这个网店靠谱吗？": "sv6-social-65",
    "我下单了，等着收货。": "sv6-social-66",
    "这个优惠活动到什么时候？": "sv6-social-67",
    "需要分享给三个好友才能领。": "sv6-social-68",
    "我也参加了这个挑战。": "sv6-social-69",
    "这首歌在短视频里很火。": "sv6-social-70",
    "我拍了张自拍发上去。": "sv6-social-71",
    "滤镜开得太大了。": "sv6-social-72",
    "美颜效果太明显了。": "sv6-social-73",
    "你在线吗？": "sv6-social-74",
    "我在开会，等会儿回你。": "sv6-social-75",
    "我们语音聊吧。": "sv6-social-76",
    "我的手机快没电了。": "sv6-social-77",
    "你有充电宝吗？": "sv6-social-78",
    "手机调成振动了，请看一下。": "sv6-social-79",
    "请提醒我看消息。": "sv6-social-80",
    "我把你置顶了。": "sv6-social-81",
    "我退了那个群。": "sv6-social-82",
    "我重新建了一个群。": "sv6-social-83",
    "别在群里吵架。": "sv6-social-84",
    "这张照片能发原图吗？": "sv6-social-85",
    "拍得真好看。": "sv6-social-86",
    "你的评论被删了。": "sv6-social-87",
    "这个视频我收藏了。": "sv6-social-88",
    "收藏夹里存了很多教程。": "sv6-social-89",
    "我在网上认识了一个朋友。": "sv6-social-90",
    "我们在网上聊了半年才见面。": "sv6-social-91",
    "网上的话不能全信。": "sv6-social-92",
    "我注销了这个账号。": "sv6-social-93",
    "我的账号被盗了。": "sv6-social-94",
    "密码要经常换。": "sv6-social-95",
    "手机验证码发了吗？": "sv6-social-96",
    "这个二维码扫不出来。": "sv6-social-97",
    "请把聊天记录截图给我。": "sv6-social-98",
    "我在网上买到了假货。": "sv6-social-99",
    "记得给好评。": "sv6-social-100",
    "请问附近有宠物医院吗？": "sv6-pet-06",
    "我的狗好像生病了。": "sv6-pet-07",
    "别客气，小事一桩，谁都有不方便的时候。": "pt-x-1162-ex1",
    "可以开窗吗？谢谢。": "pt-x-1792-ex1",
    "能帮我拿个椅子吗？": "pt-x-2367-ex1",
    "不用谢，举手之劳，换谁都会帮的。": "pt-x-1163-ex1",
    "麻烦调一下空调，有点热。": "pt-x-1793-ex1",
    "可以给我一条毯子吗？": "pt-x-2368-ex1",
    "这有什么，别放在心上，都是朋友。": "pt-x-1164-ex1",
    "到了，多少钱？": "pt-x-1794-ex1",
    "麻烦给我一个枕头。": "pt-x-2369-ex1",
    "互相帮助嘛，以后我也有麻烦你的时候。": "pt-x-1165-ex1",
    "这是您的找零，请拿好。": "pt-x-1795-ex1",
    "可以帮我叫一下清洁吗？": "pt-x-2370-ex1",
    "咱们谁跟谁啊，不用说谢，太见外了。": "pt-x-1166-ex1",
    "请问去市中心要多久？": "pt-x-1796-ex1",
    "能帮我把垃圾倒一下吗？": "pt-x-2371-ex1",
    "太见外了吧你，这点小事还客气什么。": "pt-x-1167-ex1",
    "往左边走还是右边？": "pt-x-1797-ex1",
    "请帮我重新煮一下。": "pt-x-2372-ex1",
    "客气什么，快吃吧，都凉了。": "pt-x-1168-ex1",
    "请问从这儿到火车站远吗？": "pt-x-1798-ex1",
    "能不能换成不辣的？": "pt-x-2373-ex1",
    "多吃点，别减肥了，看你都瘦了。": "pt-x-1169-ex1",
    "走路五分钟就到。": "pt-x-1799-ex1",
    "麻烦少放点盐。": "pt-x-2374-ex1",
    "这个菜是专门给你做的，尝尝合不合口味。": "pt-x-1170-ex1",
    "坐两站就到了。": "pt-x-1800-ex1",
    "可以多加点饭吗？": "pt-x-2375-ex1",
    "来，再喝一碗汤，这汤更美味。": "pt-x-1171-ex1",
    "周末有空吗？一起去看电影吧。": "pt-x-1801-ex1",
    "请把辣椒分开放。": "pt-x-2376-ex1",
    "尝一口，不喜欢就别吃，别勉强。": "pt-x-1172-ex1",
    "星期六你有空吗？": "pt-x-1802-ex1",
    "可以给我一个小碗吗？": "pt-x-2377-ex1",
    "你带回去给家里人也尝尝，好别浪费。": "pt-x-1173-ex1",
    "这周末我们一起去爬山吧，天气挺好的。": "pt-x-1803-ex1",
    "麻烦给我加个位子。": "pt-x-2378-ex1",
    "这点东西你拿着，别嫌少，就是农家产的。": "pt-x-1174-ex1",
    "你想去哪儿玩？我都行。": "pt-x-1804-ex1",
    "能帮我们拼一下桌子吗？": "pt-x-2379-ex1",
    "真是拿你没办法，每次都这么客气。": "pt-x-1175-ex1",
    "我想去逛逛街，你来吗？": "pt-x-1805-ex1",
    "可以帮我们分成两桌吗？": "pt-x-2380-ex1",
    "你还是老样子啊，一点都不显老。": "pt-x-1176-ex1",
    "咱们一起吃饭吧，我请。": "pt-x-1806-ex1",
    "请给我们换个位置。": "pt-x-2381-ex1",
    "都这么多年了，你一点没变，真好。": "pt-x-1177-ex1",
    "你几点下班？我去接你。": "pt-x-1807-ex1",
    "能不能不要放香菜？": "pt-x-2382-ex1",
    "你现在过得怎么样？工作、家里都还好吧？": "pt-x-1178-ex1",
    "你几点有空？": "pt-x-1808-ex1",
    "可以做成微辣的吗？": "pt-x-2383-ex1",
    "你最近在忙什么项目？听你说挺大的。": "pt-x-1179-ex1",
    "我们几点见面？": "pt-x-1809-ex1",
    "麻烦帮我切成小块。": "pt-x-2384-ex1",
    "你孩子多大了？上小学了吧？": "pt-x-1180-ex1",
    "在哪儿见面？地铁站行吗？": "pt-x-1810-ex1",
    "能给我加点冰吗？": "pt-x-2386-ex1",
    "这地方变化真大啊，以前这儿是个小菜场。": "pt-x-1181-ex1",
    "我们约个时间吧，你方便说。": "pt-x-1811-ex1",
    "可以去冰吗？": "pt-x-2387-ex1",
    "还记得我们小时候的事吗？那时候天天一起玩。": "pt-x-1182-ex1",
    "好，那就这么定了，周六见。": "pt-x-1812-ex1",
    "请做成常温的。": "pt-x-2388-ex1",
    "咱们下次什么时候再聚？下个月我请。": "pt-x-1183-ex1",
    "我看看时间再回复你。": "pt-x-1813-ex1",
    "可以再加一份糖吗？": "pt-x-2389-ex1",
    "好，那就这么说定了，周末不见不散。": "pt-x-1184-ex1",
    "我看看安排，回你消息。": "pt-x-1814-ex1",
    "请帮我把这个退掉。": "pt-x-2390-ex1",
    "不见不散，我会提前到。": "pt-x-1185-ex1",
    "好，我等你消息。": "pt-x-1815-ex1",
    "能帮我换一下吗？": "pt-x-2391-ex1",
    "你现在在哪儿？我过去找你。": "pt-x-1186-ex1",
    "我今天有点事，去不了了，改天吧。": "pt-x-1816-ex1",
    "可以退钱吗？": "pt-x-2392-ex1",
    "我马上到，等我一会儿，就在楼下。": "pt-x-1187-ex1",
    "临时有事，不好意思。": "pt-x-1817-ex1",
    "请帮我查一下余额。": "pt-x-2393-ex1",
    "我快到了，你在门口等我吧。": "pt-x-1188-ex1",
    "我们改天再约吧。": "pt-x-1818-ex1",
    "能不能帮我打印一下？": "pt-x-2394-ex1",
    "我到了，你在哪儿呢？没看见你。": "pt-x-1189-ex1",
    "那这次先取消吧，下次我带你去。": "pt-x-1819-ex1",
    "可以帮我复印一份吗？": "pt-x-2395-ex1",
    "我就到门口了，出来吧，别化妆了。": "pt-x-1190-ex1",
    "我们推迟到下周吧。": "pt-x-1820-ex1",
    "请帮我发个邮件。": "pt-x-2396-ex1",
    "你在家吗？我到楼下了，来给你送点东西。": "pt-x-1191-ex1",
    "能不能提前一点？": "pt-x-1821-ex1",
    "麻烦帮我转发一下。": "pt-x-2397-ex1",
    "有事打我电话就行，别客气。": "pt-x-1192-ex1",
    "往后推半个小时行吗？": "pt-x-1822-ex1",
    "请帮我改一下这个。": "pt-x-2398-ex1",
    "加个微信吧，方便联系，以后有问题随时问。": "pt-x-1193-ex1",
    "我们早一点出发吧，路上堵。": "pt-x-1823-ex1",
    "能不能帮我检查一下？": "pt-x-2399-ex1",
    "我扫你吧，你打开二维码。": "pt-x-1194-ex1",
    "定个闹钟吧，别睡过头了。": "pt-x-1824-ex1",
    "请你告诉我实话。": "pt-x-2400-ex1",
    "以后常联系，别断了联系啊。": "pt-x-1195-ex1",
    "别迟到啊，我等你。": "pt-x-1825-ex1",
    "你看到我的消息了吗？急等你回复。": "pt-x-2401-ex1",
    "你记住我的电话了吗？背一遍给我听。": "pt-x-1196-ex1",
    "我会准时到的。": "pt-x-1826-ex1",
    "看到回我一下消息啊，别让我干等。": "pt-x-2402-ex1",
    "我存一下你的号码，以后好找你。": "pt-x-1197-ex1",
    "我们提前十分钟到吧。": "pt-x-1827-ex1",
    "在忙吗？方便说话吗？不方便我一会儿再打。": "pt-x-2403-ex1",
    "好了，存好了，回头我打给你。": "pt-x-1198-ex1",
    "你们几点出发？": "pt-x-1828-ex1",
    "现在方便吗？我有个事想请你帮忙。": "pt-x-2404-ex1",
    "你手机怎么关机了？我都急死了。": "pt-x-1199-ex1",
    "我们九点出发，十点到。": "pt-x-1829-ex1",
    "你忙的话我等会儿再打，你先忙。": "pt-x-2405-ex1",
    "终于联系上你了，刚刚打了好多遍。": "pt-x-1200-ex1",
    "我大概十点到。": "pt-x-1830-ex1",
    "你先忙，我晚点联系你，不急。": "pt-x-2406-ex1",
    "您好，请问要点点什么？我们有新出的拿铁。": "pt-x-1201-ex1",
    "我差不多了，你呢？": "pt-x-1831-ex1",
    "那我先不打扰你了，记得吃饭。": "pt-x-2407-ex1",
    "我要一杯拿铁，谢谢，带走。": "pt-x-1202-ex1",
    "我马上就好，再等我一分钟。": "pt-x-1832-ex1",
    "好，有事随时说，我肯定在。": "pt-x-2408-ex1",
    "来一杯美式，不加糖，热的。": "pt-x-1203-ex1",
    "你先走吧，我随后到。": "pt-x-1833-ex1",
    "咱们微信聊，那里方便发图片。": "pt-x-2409-ex1",
    "给我来杯热的，谢谢。": "pt-x-1204-ex1",
    "我们一起走吗？": "pt-x-1834-ex1",
    "我拉个群，咱们在群里说，方便大家。": "pt-x-2410-ex1",
    "我想点一杯冰咖啡，少冰可以吗？": "pt-x-1205-ex1",
    "顺路吗？带我一程。": "pt-x-1835-ex1",
    "进群了，大家好，我是新来的同事小林。": "pt-x-2411-ex1",
    "可以少冰吗？我不太能喝凉的。": "pt-x-1206-ex1",
    "我送你吧，正好顺路。": "pt-x-1836-ex1",
    "欢迎新人，欢迎欢迎，以后多交流。": "pt-x-2412-ex1",
    "我要去冰的，谢谢。": "pt-x-1207-ex1",
    "那我们楼下见。": "pt-x-1837-ex1",
    "这个群以后就是我们的工作群了，重要消息都在这发。": "pt-x-2413-ex1",
    "麻烦做半糖的，我怕太甜。": "pt-x-1208-ex1",
    "我先去办点事，一会儿到。": "pt-x-1838-ex1",
    "请把群昵称改成真实姓名，方便大家认识。": "pt-x-2414-ex1",
    "糖不要太多，谢谢。": "pt-x-1209-ex1",
    "我需要准备一下，晚点到。": "pt-x-1839-ex1",
    "大家早上好，今天又是一个好日子，欢迎大家来参加。": "pt-x-2415-ex1",
    "我要少糖少冰，谢谢。": "pt-x-1210-ex1",
    "明天见面行吗？": "pt-x-1840-ex1",
    "祝大家周末愉快，下周见，好好休息。": "pt-x-2416-ex1",
    "这个要热的还是冰的？热的比较好。": "pt-x-1211-ex1",
    "明天我可能没时间，后天吧。": "pt-x-1841-ex1",
    "收到，谢谢您的消息，我马上处理。": "pt-x-2417-ex1",
    "要热的，谢谢，大杯。": "pt-x-1212-ex1",
    "后天怎么样？": "pt-x-1842-ex1",
    "好的，我知道了，谢谢，您放心。": "pt-x-2418-ex1",
    "要大杯的，加一份燕麦奶。": "pt-x-1213-ex1",
    "下周一可以吗？": "pt-x-1843-ex1",
    "明白，没问题，今天下午就办。": "pt-x-2419-ex1",
    "中杯就行，谢谢。": "pt-x-1214-ex1",
    "下周我出差，回来再约。": "pt-x-1844-ex1",
    "收到，马上处理，完成后向您汇报。": "pt-x-2420-ex1",
    "可以加一份浓缩吗？我想要浓一点。": "pt-x-1215-ex1",
    "我下个月回老家。": "pt-x-1845-ex1",
    "各位辛苦了，早点休息，明天继续。": "pt-x-2421-ex1",
    "能换成燕麦奶吗？我乳糖不耐。": "pt-x-1216-ex1",
    "假期有什么计划？": "pt-x-1846-ex1",
    "谢谢你今天的帮忙，真的很感谢，改天我请你喝咖啡。": "pt-x-2422-ex1",
    "这个有别的口味吗？我不太喜欢甜的。": "pt-x-1217-ex1",
    "打算去哪儿玩？": "pt-x-1847-ex1",
    "今天真是麻烦你了，让你忙到这么晚。": "pt-x-2423-ex1",
    "您这儿有什么推荐的吗？第一次来。": "pt-x-1218-ex1",
    "我想出去旅游。": "pt-x-1848-ex1",
    "不麻烦，别放心上，明天见。": "pt-x-2424-ex1",
    "你们招牌是什么？给我来一份试试。": "pt-x-1219-ex1",
    "我们一起去吧！": "pt-x-1849-ex1",
    "你说的我都记住了，谢谢提醒，我一定注意。": "pt-x-2425-ex1",
    "给我来一份你们最受欢迎的，谢谢。": "pt-x-1220-ex1",
    "是不是太好了？我马上订票！": "pt-x-1850-ex1",
    "你真是个好人，每次都这么帮我。": "pt-x-2426-ex1",
    "请给我看一下菜单，谢谢。": "pt-x-1221-ex1",
    "要不要一起？": "pt-x-1851-ex1",
    "你人真好，谢谢你，我真不知道该说什么。": "pt-x-2427-ex1",
    "有英文菜单吗？或者有图片也行。": "pt-x-1222-ex1",
    "你还有别人要去吗？": "pt-x-1852-ex1",
    "你太贴心了吧，还想着给我带伞。": "pt-x-2428-ex1",
    "可以扫码点单吗？二维码在哪儿？": "pt-x-1223-ex1",
    "就我们两个吗？": "pt-x-1853-ex1",
    "路上辛苦了，快坐下歇歇，喝点水。": "pt-x-2429-ex1",
    "请问二维码在哪儿？我扫一下。": "pt-x-1224-ex1",
    "我带我朋友一起去可以吗？": "pt-x-1854-ex1",
    "可把你盼来了，我们都等好久了。": "pt-x-2430-ex1",
    "我想打包带走，谢谢。": "pt-x-1225-ex1",
    "那我去订票。": "pt-x-1855-ex1",
    "你总算来了，快进来，外面太热了。": "pt-x-2431-ex1",
    "在这儿吃还是打包？在这儿吃吧。": "pt-x-1226-ex1",
    "票买好了吗？我这边可以出发了。": "pt-x-1856-ex1",
    "真是太想你了，好久都没见着你了。": "pt-x-2432-ex1",
    "在这儿吃，谢谢。": "pt-x-1227-ex1",
    "我订了两张票。": "pt-x-1857-ex1",
    "见到你真高兴，一路辛苦了。": "pt-x-2433-ex1",
    "帮我打包一下，谢谢，盒子要钱的吗？": "pt-x-1228-ex1",
    "电影几点开始？": "pt-x-1858-ex1",
    "我也很高兴见到你，早就想认识了。": "pt-x-2434-ex1",
    "有袋子吗？我可以自己拿。": "pt-x-1229-ex1",
    "我们赶得上吗？": "pt-x-1859-ex1",
    "我们终于见面了，网上聊了这么久。": "pt-x-2435-ex1",
    "麻烦给我一个吸管，谢谢。": "pt-x-1230-ex1",
    "最好早点到，人多。": "pt-x-1860-ex1",
    "真没想到能见到你本人，比照片好看多了。": "pt-x-2436-ex1",
    "这个可以续杯吗？还是只限堂食？": "pt-x-1231-ex1",
    "要不要先吃饭？": "pt-x-1861-ex1",
    "那我先告辞了，改天再来拜访。": "pt-x-2437-ex1",
    "请问在哪儿取餐？我等了半天了。": "pt-x-1232-ex1",
    "我们还是先确定地点吧。": "pt-x-1862-ex1",
    "改日再登门拜访，今天就不打扰了。": "pt-x-2438-ex1",
    "请问我的好了吗？号是A17。": "pt-x-1233-ex1",
    "地点你定吧。": "pt-x-1863-ex1",
    "请您留步，不必远送，我自行回去就好。": "pt-x-2439-ex1",
    "这么快就好了？太神速了。": "pt-x-1234-ex1",
    "我定个地方吧。": "pt-x-1864-ex1",
    "慢走，有空常来，路上注意安全。": "pt-x-2440-ex1",
    "这杯是少糖的吗？我点的少冰半糖。": "pt-x-1235-ex1",
    "我们去海边吧。": "pt-x-1865-ex1",
    "欢迎下次光临，今天谢谢您了。": "pt-x-2441-ex1",
    "不好意思，这不是我点的，我要的是热的。": "pt-x-1236-ex1",
    "那边好停车吗？": "pt-x-1866-ex1",
    "祝您旅途愉快，到了给我报个平安。": "pt-x-2442-ex1",
    "我点的是冰的，不是热的，麻烦换一下。": "pt-x-1237-ex1",
    "我们坐地铁过去吧。": "pt-x-1867-ex1",
    "一路平安，早点回来。": "pt-x-2443-ex1",
    "麻烦帮我换一杯，谢谢。": "pt-x-1238-ex1",
    "怎么去比较方便？": "pt-x-1868-ex1",
    "到了那边照顾好自己，天冷多穿点。": "pt-x-2444-ex1",
    "这杯有点凉了，能热一下吗？谢谢您。": "pt-x-1239-ex1",
    "那就坐公交吧，很便宜。": "pt-x-1869-ex1",
    "别太想家，有事打电话，家里都好。": "pt-x-2445-ex1",
    "这杯太甜了，能加点水吗？": "pt-x-1240-ex1",
    "别带太多东西，轻装上阵。": "pt-x-1870-ex1",
    "早点回来啊，我们等你一起吃饭。": "pt-x-2446-ex1",
    "有点太苦了，能来点糖浆吗？": "pt-x-1241-ex1",
    "带把伞吧，可能下雨。": "pt-x-1871-ex1",
    "等你回来，我们一起去吃那家火锅。": "pt-x-2447-ex1",
    "味道刚刚好，谢谢！": "pt-x-1242-ex1",
    "你看看天气预报。": "pt-x-1872-ex1",
    "回来的时候带点特产，我们都想尝尝。": "pt-x-2448-ex1",
    "真好喝！我下次还来。": "pt-x-1243-ex1",
    "明天天气怎么样？": "pt-x-1873-ex1",
    "谢谢你的帮助，真的帮了大忙。": "pt-x-2449-ex1",
    "这家的咖啡真不错，环境也好。": "pt-x-1244-ex1",
    "好像要下雨，我们改天吧。": "pt-x-1874-ex1",
    "非常感谢，您辛苦了。": "pt-x-2450-ex1",
    "环境挺舒服的，适合坐着聊天。": "pt-x-1245-ex1",
    "下雨也去吗？": "pt-x-1875-ex1",
    "多谢多谢，帮了大忙。": "pt-x-2451-ex1",
    "能帮我拍张照吗？谢谢！": "pt-x-1246-ex1",
    "我们改到室内吧。": "pt-x-1876-ex1",
    "谢谢你送我。": "pt-x-2452-ex1",
    "请问有插座吗？我想用电脑。": "pt-x-1247-ex1",
    "我们去哪儿吃饭？": "pt-x-1877-ex1",
    "谢谢你的礼物，我很喜欢。": "pt-x-2453-ex1",
    "这儿有WiFi吗？密码是什么？": "pt-x-1248-ex1",
    "你想吃什么？": "pt-x-1878-ex1",
    "谢谢你的照顾。": "pt-x-2454-ex1",
    "请问密码是多少？谢谢。": "pt-x-1249-ex1",
    "我都可以，你选。": "pt-x-1879-ex1",
    "谢谢你的提醒。": "pt-x-2455-ex1",
    "这儿可以坐吗？有人吗？": "pt-x-1250-ex1",
    "我都行，听你的。": "pt-x-1880-ex1",
    "谢谢你的建议，我会考虑的。": "pt-x-2456-ex1",
    "不好意思，这个位置有人了。": "pt-x-1251-ex1",
    "我随便，你安排。": "pt-x-1881-ex1",
    "谢谢你的好意。": "pt-x-2457-ex1",
    "我们可以坐窗边吗？谢谢。": "pt-x-1252-ex1",
    "那我们吃火锅吧。": "pt-x-1882-ex1",
    "谢谢你告诉我。": "pt-x-2458-ex1",
    "请给我两杯一样的，谢谢。": "pt-x-1253-ex1",
    "我知道一家店不错。": "pt-x-1883-ex1",
    "谢谢你理解我。": "pt-x-2459-ex1",
    "再来一杯，热的，谢谢。": "pt-x-1254-ex1",
    "你吃过烤鸭吗？": "pt-x-1884-ex1",
    "谢谢你的耐心。": "pt-x-2460-ex1",
    "再来一份小蛋糕，谢谢。": "pt-x-1255-ex1",
    "想吃点辣的。": "pt-x-1885-ex1",
    "谢谢你不介意。": "pt-x-2461-ex1",
    "这个蛋糕还有吗？我想买一块。": "pt-x-1256-ex1",
    "我请你吃早饭吧。": "pt-x-1886-ex1",
    "不客气，别在意。": "pt-x-2462-ex1",
    "卖完了吗？明天还会有吗？": "pt-x-1257-ex1",
    "一起喝杯咖啡吧？": "pt-x-1888-ex1",
    "不用客气，随便坐。": "pt-x-2463-ex1",
    "还有别的吗？这个我不太想吃。": "pt-x-1258-ex1",
    "有空一起看电影吧。": "pt-x-1889-ex1",
    "没事，不用谢。": "pt-x-2464-ex1",
    "有热的吗？我肚子有点不舒服。": "pt-x-1259-ex1",
    "这周你有空吗？": "pt-x-1890-ex1",
    "小事情，别放在心上。": "pt-x-2465-ex1",
    "有素食的吗？我不吃肉。": "pt-x-1260-ex1",
    "我可能会晚到。": "pt-x-1891-ex1",
    "应该的，别客气。": "pt-x-2466-ex1",
    "这个辣不辣？我不能吃太辣。": "pt-x-1261-ex1",
    "堵车了，我晚点到。": "pt-x-1892-ex1",
    "没什么大不了的。": "pt-x-2467-ex1",
    "不要太辣，谢谢，微辣就行。": "pt-x-1262-ex1",
    "我马上到门口了。": "pt-x-1893-ex1",
    "这不算什么。": "pt-x-2468-ex1",
    "不要香菜，谢谢。": "pt-x-1263-ex1",
    "我到了，你在哪儿？": "pt-x-1895-ex1",
    "真不好意思，给你添麻烦了。": "pt-x-2469-ex1",
    "我不吃葱，麻烦别放。": "pt-x-1264-ex1",
    "我在门口等你。": "pt-x-1896-ex1",
    "对不起，我迟到了。": "pt-x-2470-ex1",
    "我对花生过敏，请问这个里有花生吗？": "pt-x-1265-ex1",
    "你看到我了吗？我穿白衣服。": "pt-x-1897-ex1",
    "对不起，我忘了。": "pt-x-2471-ex1",
    "这个里有花生吗？我过敏。": "pt-x-1266-ex1",
    "我挥挥手，你看见了吗？": "pt-x-1898-ex1",
    "抱歉，我不能答应。": "pt-x-2472-ex1",
    "我对海鲜过敏，麻烦换一个菜。": "pt-x-1267-ex1",
    "那我们先走了。": "pt-x-1899-ex1",
    "很抱歉打扰您。": "pt-x-2473-ex1",
    "我对牛奶过敏，可以换成豆奶吗？": "pt-x-1268-ex1",
    "下次再约吧。": "pt-x-1900-ex1",
    "不好意思，让你久等了，路上堵车。": "pt-x-2474-ex1",
    "有儿童座椅吗？我们带了个小孩。": "pt-x-1269-ex1",
    "下次我请客。": "pt-x-1901-ex1",
    "不好意思，我说错了。": "pt-x-2475-ex1",
    "请问洗手间在哪儿？麻烦指一下。": "pt-x-1270-ex1",
    "这次你安排吧。": "pt-x-1902-ex1",
    "对不起，我不是故意的。": "pt-x-2476-ex1",
    "可以帮我加热吗？宝宝要吃。": "pt-x-1271-ex1",
    "你有什么想法？": "pt-x-1903-ex1",
    "对不起，我没看见。": "pt-x-2477-ex1",
    "这么烫，小心！杯子别碰。": "pt-x-1272-ex1",
    "我有个提议。": "pt-x-1904-ex1",
    "真对不起，让你受委屈了。": "pt-x-2478-ex1",
    "好烫啊！等一会儿再喝。": "pt-x-1273-ex1",
    "不如我们去公园吧。": "pt-x-1905-ex1",
    "没事，没关系。": "pt-x-2479-ex1",
    "是拿铁还是卡布奇诺？我记不清了。": "pt-x-1274-ex1",
    "这样安排可以吗？": "pt-x-1906-ex1",
    "没关系，别放在心上。": "pt-x-2480-ex1",
    "不要奶泡，谢谢。": "pt-x-1275-ex1",
    "你觉得怎么样？我都听你的。": "pt-x-1907-ex1",
    "不要紧，下次注意就好。": "pt-x-2481-ex1",
    "能加一点肉桂粉吗？谢谢。": "pt-x-1276-ex1",
    "可以，这个主意不错。": "pt-x-1908-ex1",
    "没事没事，别担心。": "pt-x-2482-ex1",
    "要一杯气泡水，不加冰。": "pt-x-1277-ex1",
    "我同意。": "pt-x-1909-ex1",
    "不怪你，别多想。": "pt-x-2483-ex1",
    "来瓶矿泉水，谢谢。": "pt-x-1278-ex1",
    "不行，那天我有事。": "pt-x-1910-ex1",
    "是我没说清楚。": "pt-x-2484-ex1",
    "给我一杯热水，谢谢。": "pt-x-1279-ex1",
    "换个时间吧。": "pt-x-1911-ex1",
    "我也有不对的地方。": "pt-x-2485-ex1",
    "可以再加点水吗？谢谢。": "pt-x-1280-ex1",
    "我想想再告诉你。": "pt-x-1912-ex1",
    "请问一下，洗手间在哪儿？": "pt-x-2486-ex1",
    "这个是什么做的？看着很好吃。": "pt-x-1281-ex1",
    "我到时候再联系你。": "pt-x-1913-ex1",
    "请问您尊姓大名？": "pt-x-2487-ex1",
    "这个偏甜还是偏酸？我想选清爽的。": "pt-x-1282-ex1",
    "好，那就先这样。": "pt-x-1914-ex1",
    "请问这里可以坐吗？": "pt-x-2488-ex1",
    "这个有多甜？我平时喝无糖。": "pt-x-1283-ex1",
    "周末愉快，下周见。": "pt-x-1915-ex1",
    "请问几点关门？我们还想逛一会儿。": "pt-x-2490-ex1",
    "有低糖的吗？谢谢。": "pt-x-1284-ex1",
    "玩得开心点！": "pt-x-1916-ex1",
    "打扰一下，可以吗？我找一下人。": "pt-x-2491-ex1",
    "有不用咖啡因的吗？晚上不敢喝。": "pt-x-1285-ex1",
    "路上注意安全。": "pt-x-1917-ex1",
    "打扰您了，我能问一下吗？": "pt-x-2492-ex1",
    "我要冰的部分，谢谢。": "pt-x-1286-ex1",
    "到了给我发个消息。": "pt-x-1918-ex1",
    "不好意思，打扰您一下。": "pt-x-2493-ex1",
    "这个多少钱一杯？有点小贵。": "pt-x-1287-ex1",
    "我们还在计划阶段。": "pt-x-1919-ex1",
    "劳驾，让一下，我下车。": "pt-x-2494-ex1",
    "两杯一共多少钱？": "pt-x-1288-ex1",
    "还没有定下来。": "pt-x-1920-ex1",
    "真麻烦您了，谢谢。": "pt-x-2495-ex1",
    "可以微信支付吗？我现金不多。": "pt-x-1289-ex1",
    "等我确定了告诉你。": "pt-x-1921-ex1",
    "麻烦你帮我一下。": "pt-x-2496-ex1",
    "可以支付宝吗？这个能用吗？": "pt-x-1290-ex1",
    "我看看能不能请假。": "pt-x-1922-ex1",
    "拜托您了，这事很重要。": "pt-x-2497-ex1",
    "可以刷卡吗？我说的是信用卡。": "pt-x-1291-ex1",
    "我那天要上班，去不了。": "pt-x-1923-ex1",
    "别客气，都是自己人。": "pt-x-2498-ex1",
    "可以现金吗？我找找零钱。": "pt-x-1292-ex1",
    "我那天休息，可以去。": "pt-x-1924-ex1",
    "别见外，就当到自己家。": "pt-x-2499-ex1",
    "我用现金付，谢谢。": "pt-x-1293-ex1",
    "我周末通常在家。": "pt-x-1925-ex1",
    "您请坐，喝点茶。": "pt-x-2500-ex1",
    "请帮我分开付，我们AA。": "pt-x-1294-ex1",
    "那我在家等你。": "pt-x-1926-ex1",
    "您先请。": "pt-x-2501-ex1",
    "能开一张发票吗？公司报销用。": "pt-x-1295-ex1",
    "我们去你家还是我家？": "pt-x-1927-ex1",
    "您先吃，别客气。": "pt-x-2502-ex1",
    "有收据吗？谢谢。": "pt-x-1296-ex1",
    "来我家吧，我做几个菜。": "pt-x-1928-ex1",
    "请慢用，菜齐了。": "pt-x-2503-ex1",
    "零钱不用找了，谢谢。": "pt-x-1297-ex1",
    "我做饭给你吃。": "pt-x-1929-ex1",
    "哎呀，您太客气了，不用带东西的！": "pt-x-2504-ex1",
    "请问在哪儿排队？": "pt-x-1298-ex1",
    "你会做饭吗？": "pt-x-1930-ex1",
    "哪能这样，太破费了。": "pt-x-2505-ex1",
    "要排多久？我赶时间。": "pt-x-1299-ex1",
    "我做饭还行。": "pt-x-1931-ex1",
    "真的太谢谢您了。": "pt-x-2506-ex1",
    "有号吗？我是A12。": "pt-x-1300-ex1",
    "那我们分工吧。": "pt-x-1932-ex1",
    "您真是热心肠。": "pt-x-2507-ex1",
    "请给我取个号，两位。": "pt-x-1301-ex1",
    "我来准备饮料。": "pt-x-1933-ex1",
    "您真好，谢谢您。": "pt-x-2508-ex1",
    "两个人，谢谢。": "pt-x-1302-ex1",
    "我买点水果去。": "pt-x-1934-ex1",
    "您说得对。": "pt-x-2509-ex1",
    "我们四位，有位置吗？": "pt-x-1303-ex1",
    "不用带东西，人来就行。": "pt-x-1935-ex1",
    "您说得很有道理。": "pt-x-2510-ex1",
    "有打包盒吗？我想带回去。": "pt-x-1304-ex1",
    "那我带点酒。": "pt-x-1936-ex1",
    "哪里哪里，您过奖了。": "pt-x-2511-ex1",
    "这个能带走吗？": "pt-x-1305-ex1",
    "明天早上八点见。": "pt-x-1937-ex1",
    "不敢当，不敢当。": "pt-x-2512-ex1",
    "能送外卖吗？送到这个地址要多久？": "pt-x-1306-ex1",
    "别忘了带身份证。": "pt-x-1938-ex1",
    "您抬举我了。": "pt-x-2513-ex1",
    "送餐多久能到？我在这儿等。": "pt-x-1307-ex1",
    "带上你的雨伞。": "pt-x-1939-ex1",
    "还差得远呢，别夸我。": "pt-x-2514-ex1",
    "能送到这个地址吗？我把定位发您。": "pt-x-1308-ex1",
    "我们提前订好位置。": "pt-x-1940-ex1",
    "谢谢夸奖，我会继续努力。": "pt-x-2515-ex1",
    "我要一份早餐，谢谢。": "pt-x-1309-ex1",
    "我订了个包间。": "pt-x-1941-ex1",
    "您谦虚了。": "pt-x-2516-ex1",
    "有早餐套餐吗？多少钱？": "pt-x-1310-ex1",
    "位置订好了吗？": "pt-x-1942-ex1",
    "真的吗？谢谢！": "pt-x-2517-ex1",
    "来个豆浆加油条，谢谢。": "pt-x-1311-ex1",
    "我已经订好了。": "pt-x-1943-ex1",
    "借您吉言，希望能顺利。": "pt-x-2518-ex1",
    "我要一碗粥，加个鸡蛋。": "pt-x-1312-ex1",
    "那太好了！": "pt-x-1944-ex1",
    "托您的福，一切都好。": "pt-x-2519-ex1",
    "来个包子，两个也行。": "pt-x-1313-ex1",
    "正好我有空，我去。": "pt-x-1945-ex1",
    "祝您一路顺风。": "pt-x-2520-ex1",
    "这个怎么吃？直接咬吗？": "pt-x-1314-ex1",
    "真不巧，我有约了。": "pt-x-1946-ex1",
    "祝您身体健康，万事如意。": "pt-x-2521-ex1",
    "这个要拌一下吗？谢谢。": "pt-x-1315-ex1",
    "太可惜了，下次吧。": "pt-x-1947-ex1",
    "祝您生日快乐！": "pt-x-2522-ex1",
    "有勺子吗？这个汤没勺不好喝。": "pt-x-1316-ex1",
    "没关系，下次一起。": "pt-x-1948-ex1",
    "祝您工作顺利。": "pt-x-2523-ex1",
    "有筷子吗？谢谢。": "pt-x-1317-ex1",
    "下次一定要来啊。": "pt-x-1949-ex1",
    "祝您万事如意。": "pt-x-2524-ex1",
    "请给我纸巾，谢谢。": "pt-x-1318-ex1",
    "成交，一言为定！": "pt-x-1950-ex1",
    "祝您好运。": "pt-x-2525-ex1",
    "有辣酱吗？这个面有点淡。": "pt-x-1319-ex1",
    "我记下来了，周六早上九点。": "pt-x-1951-ex1",
    "祝您成功！": "pt-x-2526-ex1",
    "这个可以加辣椒吗？谢谢。": "pt-x-1320-ex1",
    "我发你了，你看看。": "pt-x-1952-ex1",
    "祝您用餐愉快。": "pt-x-2527-ex1",
    "请帮我加一点醋，谢谢。": "pt-x-1321-ex1",
    "我把位置发你微信。": "pt-x-1953-ex1",
    "祝您一路平安。": "pt-x-2528-ex1",
    "调料在哪儿拿？谢谢。": "pt-x-1322-ex1",
    "你查收一下。": "pt-x-1954-ex1",
    "恭喜恭喜！": "pt-x-2529-ex1",
    "请问这附近有好吃的早餐店吗？": "pt-x-1323-ex1",
    "好的，就这么办。": "pt-x-1956-ex1",
    "恭喜你找到新工作！": "pt-x-2530-ex1",
    "你们这儿几点关门？": "pt-x-1324-ex1",
    "我心里有数了。": "pt-x-1957-ex1",
    "祝你们幸福。": "pt-x-2531-ex1",
    "明天还开门吗？我明天再来。": "pt-x-1325-ex1",
    "时间你自己定。": "pt-x-1958-ex1",
    "祝你们白头偕老。": "pt-x-2532-ex1",
    "周末营业吗？平时我上班来不了。": "pt-x-1326-ex1",
    "我来安排。": "pt-x-1959-ex1",
    "祝宝宝健康成长。": "pt-x-2533-ex1",
    "我下次还来，真的很好吃。": "pt-x-1327-ex1",
    "不用麻烦你。": "pt-x-1960-ex1",
    "新年快乐！万事如意！": "pt-x-2534-ex1",
    "这家店真火啊，排了半个小时。": "pt-x-1328-ex1",
    "不麻烦，应该的。": "pt-x-1961-ex1",
    "它从昨天开始不吃东西。": "sv6-pet-08",
    "它一直在吐。": "sv6-pet-09",
    "它拉肚子了。": "sv6-pet-10",
    "它走路有点瘸。": "sv6-pet-11",
    "它的爪子受伤了。": "sv6-pet-12",
    "它一直抓耳朵。": "sv6-pet-13",
    "它有没有发烧？": "sv6-pet-14",
    "需要打什么疫苗？": "sv6-pet-15",
    "需要驱虫吗？": "sv6-pet-16",
    "可以做绝育手术吗？": "sv6-pet-17",
    "手术费大概多少？": "sv6-pet-18",
    "需要住院吗？": "sv6-pet-19",
    "它需要吃药吗？": "sv6-pet-20",
    "这个药一天喂几次？": "sv6-pet-21",
    "一次吃多少？": "sv6-pet-22",
    "这个药对狗安全吗？": "sv6-pet-23",
    "可以帮我剪指甲吗？": "sv6-pet-24",
    "可以给它洗个澡吗？": "sv6-pet-25",
    "洗澡多少钱？": "sv6-pet-26",
    "我想给它剪毛。": "sv6-pet-27",
    "请剪短一点。": "sv6-pet-28",
    "不要剃光。": "sv6-pet-29",
    "它怕吹风机，请轻一点。": "sv6-pet-30",
    "它的毛打结了。": "sv6-pet-31",
    "请帮它梳一下毛。": "sv6-pet-32",
    "它的耳朵里有味道。": "sv6-pet-33",
    "它身上有跳蚤。": "sv6-pet-34",
    "有驱跳蚤的药吗？": "sv6-pet-35",
    "它咬了人。": "sv6-pet-36",
    "它怕生，请不要靠近。": "sv6-pet-37",
    "它不咬人。": "sv6-pet-38",
    "我可以摸摸它吗？": "sv6-pet-39",
    "它很友好。": "sv6-pet-40",
    "它叫什么名字？": "sv6-pet-41",
    "它几岁了？": "sv6-pet-42",
    "它是什么品种？": "sv6-pet-43",
    "我家养了一只柯基。": "sv6-pet-44",
    "它每天要遛几次？": "sv6-pet-45",
    "我早上遛狗。": "sv6-pet-46",
    "这里有可以遛狗的公园吗？": "sv6-pet-47",
    "狗可以进公园吗？": "sv6-pet-48",
    "请牵好狗绳。": "sv6-pet-49",
    "这里要求牵绳。": "sv6-pet-50",
    "狗狗可以坐公交吗？": "sv6-pet-51",
    "导盲犬可以上车。": "sv6-pet-52",
    "宠物可以坐飞机吗？": "sv6-pet-53",
    "托运宠物需要什么手续？": "sv6-pet-54",
    "我需要动物检疫证明。": "sv6-pet-55",
    "航空箱要多大？": "sv6-pet-56",
    "笼子要透气。": "sv6-pet-57",
    "猫在笼子里会不会害怕？": "sv6-pet-58",
    "可以给它喂一点水吗？": "sv6-pet-59",
    "这是我的宠物狗。": "sv6-pet-60",
    "它不是野狗。": "sv6-pet-61",
    "它没有狗证。": "sv6-pet-62",
    "在哪里办狗证？": "sv6-pet-63",
    "我想领养一只小猫。": "sv6-pet-64",
    "领养需要什么条件？": "sv6-pet-65",
    "它以前受过伤。": "sv6-pet-66",
    "它是被救助的流浪狗。": "sv6-pet-67",
    "它很怕大声音。": "sv6-pet-68",
    "它晚上一直叫。": "sv6-pet-69",
    "它为什么一直叫？": "sv6-pet-70",
    "它可能是饿了。": "sv6-pet-71",
    "它可能是想出去。": "sv6-pet-72",
    "它今天很安静。": "sv6-pet-73",
    "它喜欢玩球。": "sv6-pet-74",
    "它不喜欢别的狗。": "sv6-pet-75",
    "它们会打架吗？": "sv6-pet-76",
    "两只狗要分开。": "sv6-pet-77",
    "它需要戴嘴套吗？": "sv6-pet-78",
    "它需要戴伊丽莎白圈。": "sv6-pet-79",
    "手术后不能洗澡。": "sv6-pet-80",
    "什么时候可以拆线？": "sv6-pet-81",
    "记得按时复查。": "sv6-pet-82",
    "它不吃狗粮。": "sv6-pet-83",
    "可以给它吃点零食吗？": "sv6-pet-84",
    "它可以吃这个吗？": "sv6-pet-85",
    "这个对狗有毒。": "sv6-pet-86",
    "不要给它吃巧克力。": "sv6-pet-87",
    "宠物湿巾在哪里？": "sv6-pet-88",
    "我需要一袋猫砂。": "sv6-pet-89",
    "我要一袋狗粮。": "sv6-pet-90",
    "这个猫抓板多少钱？": "sv6-pet-91",
    "猫砂盆放在哪里？": "sv6-pet-92",
    "我的宠物走丢了。": "sv6-pet-93",
    "请问有人见过这只猫吗？": "sv6-pet-94",
    "它有项圈和狗牌。": "sv6-pet-95",
    "狗牌上有我的电话。": "sv6-pet-96",
    "我可以贴一张寻宠启事吗？": "sv6-pet-97",
    "找到的话请打电话给我。": "sv6-pet-98",
    "谢谢您帮我照顾它。": "sv6-pet-99",
    "它很乖，不会乱跑。": "sv6-pet-100",
    "我需要租一顶帐篷。": "sv6-camp-06",
    "帐篷怎么搭？": "sv6-camp-07",
    "帐篷杆少了一根。": "sv6-camp-08",
    "地钉不够用了。": "sv6-camp-09",
    "可以帮我们搭帐篷吗？": "sv6-camp-10",
    "这里可以生火吗？": "sv6-camp-11",
    "可以用烧烤炉吗？": "sv6-camp-12",
    "有木炭卖吗？": "sv6-camp-13",
    "请把火灭了再走。": "sv6-camp-14",
    "这里有水源吗？": "sv6-camp-15",
    "可以接电吗？": "sv6-camp-16",
    "有充电插座吗？": "sv6-camp-17",
    "附近有洗手间吗？": "sv6-camp-18",
    "洗手间几点关门？": "sv6-camp-19",
    "有洗澡的地方吗？": "sv6-camp-20",
    "热水几点到几点？": "sv6-camp-21",
    "垃圾要扔到哪里？": "sv6-camp-22",
    "露营地可以带狗吗？": "sv6-camp-23",
    "晚上会冷吗？": "sv6-camp-24",
    "夜里气温多少度？": "sv6-camp-25",
    "需要带厚衣服吗？": "sv6-camp-26",
    "睡袋要带多厚的？": "sv6-camp-27",
    "我有睡袋和防潮垫。": "sv6-camp-28",
    "蚊虫多吗？": "sv6-camp-29",
    "有防蚊液吗？": "sv6-camp-30",
    "小心蛇。": "sv6-camp-31",
    "晚上有没有野兽？": "sv6-camp-32",
    "这里手机有信号吗？": "sv6-camp-33",
    "请问最近的商店在哪？": "sv6-camp-34",
    "有卖冰块的店吗？": "sv6-camp-35",
    "可以在湖里游泳吗？": "sv6-camp-36",
    "这里可以钓鱼吗？": "sv6-camp-37",
    "需要钓鱼许可证吗？": "sv6-camp-38",
    "湖边可以走吗？": "sv6-camp-39",
    "山路好走吗？": "sv6-camp-40",
    "徒步大概要多久？": "sv6-camp-41",
    "这条路通往山顶吗？": "sv6-camp-42",
    "我们迷路了。": "sv6-camp-43",
    "请问现在在哪里？": "sv6-camp-44",
    "我的手机没电了。": "sv6-camp-45",
    "天快黑了，我们得赶紧回去。": "sv6-camp-46",
    "这里有路灯吗？": "sv6-camp-47",
    "我有手电筒。": "sv6-camp-48",
    "帐篷里进虫子了。": "sv6-camp-49",
    "帐篷漏水了。": "sv6-camp-50",
    "晚上下雨怎么办？": "sv6-camp-51",
    "今晚有雨吗？": "sv6-camp-52",
    "风太大了，帐篷要固定好。": "sv6-camp-53",
    "我们的帐篷被风吹走了。": "sv6-camp-54",
    "可以借一把锤子吗？": "sv6-camp-55",
    "哪里可以打水？": "sv6-camp-56",
    "这里有公共厨房吗？": "sv6-camp-57",
    "可以使用燃气灶吗？": "sv6-camp-58",
    "有冰箱可以放东西吗？": "sv6-camp-59",
    "我们的食物被动物吃了。": "sv6-camp-60",
    "请把食物收好。": "sv6-camp-61",
    "有野餐区吗？": "sv6-camp-62",
    "这里有桌子吗？": "sv6-camp-63",
    "可以在这里烧烤吗？": "sv6-camp-64",
    "我们来做烧烤吧。": "sv6-camp-65",
    "有卖食材的地方吗？": "sv6-camp-66",
    "我需要一袋木炭。": "sv6-camp-67",
    "打火机在哪？": "sv6-camp-68",
    "火柴受潮了。": "sv6-camp-69",
    "烧烤架怎么用？": "sv6-camp-70",
    "我把肉烤糊了。": "sv6-camp-71",
    "肉熟了吗？": "sv6-camp-72",
    "可以给我一点盐吗？": "sv6-camp-73",
    "有一次性盘子吗？": "sv6-camp-74",
    "请把垃圾带走。": "sv6-camp-75",
    "晚上可以出去看星星吗？": "sv6-camp-77",
    "这里的星空真漂亮。": "sv6-camp-78",
    "可以篝火吗？": "sv6-camp-79",
    "我们围坐在篝火边聊天。": "sv6-camp-80",
    "晚上可以放音乐吗？": "sv6-camp-81",
    "请小声一点，别影响别人。": "sv6-camp-82",
    "有人在睡觉。": "sv6-camp-83",
    "请问安静时间从几点到几点？": "sv6-camp-84",
    "可以在这里过夜吗？": "sv6-camp-85",
    "可以提前到营地吗？": "sv6-camp-86",
    "退营时间是几点？": "sv6-camp-87",
    "我多住一晚可以吗？": "sv6-camp-88",
    "帐篷旁边可以停车吗？": "sv6-camp-89",
    "车可以开进来吗？": "sv6-camp-90",
    "这里可以放房车吗？": "sv6-camp-91",
    "有房车位吗？": "sv6-camp-92",
    "最近的诊所在哪里？": "sv6-camp-93",
    "我不小心摔伤了。": "sv6-camp-94",
    "有急救箱吗？": "sv6-camp-95",
    "我被虫子咬了。": "sv6-camp-96",
    "这个伤口要消毒。": "sv6-camp-97",
    "这里风景真美。": "sv6-camp-99",
    "这次露营太开心了。": "sv6-camp-100",
    "请给我靠后的位置。": "sv6-cinema-06",
    "我想要靠走道的座位。": "sv6-cinema-07",
    "学生票有优惠吗？": "sv6-cinema-08",
    "会员卡能打折吗？": "sv6-cinema-10",
    "可以选座吗？": "sv6-cinema-11",
    "这个影厅有几个座位？": "sv6-cinema-12",
    "这个厅是几号厅？": "sv6-cinema-13",
    "电影多长？": "sv6-cinema-14",
    "这是原声还是配音？": "sv6-cinema-15",
    "有中文字幕吗？": "sv6-cinema-16",
    "电影开始了吗？": "sv6-cinema-17",
    "请把手机调成静音。": "sv6-cinema-18",
    "放映中请不要拍照。": "sv6-cinema-19",
    "请小声一点。": "sv6-cinema-20",
    "请不要踢前面的椅子。": "sv6-cinema-21",
    "不好意思，借过一下。": "sv6-cinema-22",
    "这是几排几座？": "sv6-cinema-23",
    "我的座位在哪里？": "sv6-cinema-24",
    "可以换一下座位吗？": "sv6-cinema-25",
    "这里有人坐吗？": "sv6-cinema-26",
    "请坐这边。": "sv6-cinema-27",
    "爆米花多少钱一桶？": "sv6-cinema-28",
    "我要一桶爆米花和两杯可乐。": "sv6-cinema-29",
    "饮料可以带进去吗？": "sv6-cinema-30",
    "饮料能续杯吗？": "sv6-cinema-31",
    "有卖冰淇淋的吗？": "sv6-cinema-32",
    "这个套餐多少钱？": "sv6-cinema-33",
    "请问立体眼镜在哪儿领？": "sv6-cinema-34",
    "眼镜要押金吗？": "sv6-cinema-35",
    "眼镜有点脏。": "sv6-cinema-36",
    "眼镜坏了可以换吗？": "sv6-cinema-37",
    "这个电影好看吗？": "sv6-cinema-38",
    "听说评价不错。": "sv6-cinema-39",
    "是什么类型的电影？": "sv6-cinema-40",
    "是恐怖片吗？": "sv6-cinema-41",
    "是喜剧片吗？": "sv6-cinema-42",
    "我比较喜欢动作片。": "sv6-cinema-43",
    "这部片子谁是导演？": "sv6-cinema-44",
    "主演是谁？": "sv6-cinema-45",
    "这个演员我很喜欢。": "sv6-cinema-46",
    "片尾有彩蛋吗？": "sv6-cinema-47",
    "别急着走，后面还有彩蛋。": "sv6-cinema-48",
    "我看哭了。": "sv6-cinema-49",
    "演技真好。": "sv6-cinema-50",
    "剧情有点拖。": "sv6-cinema-51",
    "结局我没看懂。": "sv6-cinema-52",
    "可以给我讲讲结局吗？": "sv6-cinema-53",
    "下周有新片上映。": "sv6-cinema-54",
    "首映礼在哪举办？": "sv6-cinema-55",
    "我们要不要提前买票？": "sv6-cinema-56",
    "网上购票可以选座吗？": "sv6-cinema-57",
    "取票码是多少？": "sv6-cinema-58",
    "取票机在入口右边。": "sv6-cinema-59",
    "请出示您的票。": "sv6-cinema-60",
    "没有纸质的票，用二维码可以吗？": "sv6-cinema-61",
    "影院的洗手间在哪儿？": "sv6-cinema-62",
    "影厅里没有信号。": "sv6-cinema-63",
    "请把音量调大一点。": "sv6-cinema-64",
    "音响太大声了。": "sv6-cinema-65",
    "影厅里的空调太冷了。": "sv6-cinema-66",
    "有人打呼噜。": "sv6-cinema-67",
    "旁边的人在聊天。": "sv6-cinema-68",
    "不好意思，可以安静一点吗？": "sv6-cinema-69",
    "我们坐哪一排？": "sv6-cinema-70",
    "电影几点结束？": "sv6-cinema-71",
    "散场后我们在门口等你。": "sv6-cinema-72",
    "停车场在哪里？": "sv6-cinema-73",
    "看电影可以停车吗？": "sv6-cinema-74",
    "附近有吃饭的地方吗？": "sv6-cinema-75",
    "戏院几点开门？": "sv6-cinema-76",
    "我想看话剧。": "sv6-cinema-77",
    "今晚有话剧演出吗？": "sv6-cinema-78",
    "这是音乐剧吗？": "sv6-cinema-79",
    "票还有吗？": "sv6-cinema-80",
    "最便宜的票是哪种？": "sv6-cinema-81",
    "楼上的座位看得清吗？": "sv6-cinema-82",
    "这个剧场的舞台很大。": "sv6-cinema-83",
    "演出中间有休息吗？": "sv6-cinema-84",
    "请问包厢怎么走？": "sv6-cinema-85",
    "可以鼓掌吗？": "sv6-cinema-86",
    "演出太精彩了！": "sv6-cinema-87",
    "演员谢幕了。": "sv6-cinema-88",
    "我们合个影吧。": "sv6-cinema-89",
    "可以签名吗？": "sv6-cinema-90",
    "我是你的粉丝。": "sv6-cinema-91",
    "花束要提前订吗？": "sv6-cinema-92",
    "可以送花给演员吗？": "sv6-cinema-93",
    "这出戏演了多久？": "sv6-cinema-94",
    "下次还想来看。": "sv6-cinema-95",
    "这个位置视野真好。": "sv6-cinema-96",
    "前面的人挡到我了。": "sv6-cinema-97",
    "请把座位调高一点。": "sv6-cinema-98",
    "我们的座位在楼上。": "sv6-cinema-99",
    "谢谢，电影很好看。": "sv6-cinema-100",
    "有几种按摩？": "sv6-spa-06",
    "中式按摩和泰式有什么不同？": "sv6-spa-07",
    "我想要轻一点的力度。": "sv6-spa-08",
    "请用力一点。": "sv6-spa-09",
    "我的肩膀很酸。": "sv6-spa-10",
    "我的脖子很僵。": "sv6-spa-11",
    "我腰疼。": "sv6-spa-12",
    "我的腿很累。": "sv6-spa-13",
    "请按一下脚底。": "sv6-spa-14",
    "这里疼吗？": "sv6-spa-15",
    "有点疼，请轻一点。": "sv6-spa-16",
    "这个力度可以吗？": "sv6-spa-17",
    "可以再重一点。": "sv6-spa-18",
    "我想按全身。": "sv6-spa-19",
    "我只想按脚。": "sv6-spa-20",
    "有足底按摩吗？": "sv6-spa-21",
    "可以加一个头部按摩吗？": "sv6-spa-22",
    "精油按摩多少钱？": "sv6-spa-23",
    "用什么精油？": "sv6-spa-24",
    "我对香味过敏。": "sv6-spa-25",
    "有不过敏的吗？": "sv6-spa-26",
    "我要一个安静的房间。": "sv6-spa-27",
    "有单人间吗？": "sv6-spa-28",
    "我可以和女朋友一个房间吗？": "sv6-spa-29",
    "需要换衣服吗？": "sv6-spa-30",
    "这里有一次性衣服吗？": "sv6-spa-31",
    "毛巾是一次性的吗？": "sv6-spa-32",
    "我可以先洗个澡吗？": "sv6-spa-33",
    "请给我一件浴袍。": "sv6-spa-34",
    "拖鞋在哪里？": "sv6-spa-35",
    "我的柜子钥匙呢？": "sv6-spa-36",
    "这个手牌怎么用？": "sv6-spa-37",
    "手牌丢了怎么办？": "sv6-spa-38",
    "请问换衣间在哪？": "sv6-spa-39",
    "请把贵重物品锁好。": "sv6-spa-40",
    "可以带手机进去吗？": "sv6-spa-41",
    "房间里可以拍照吗？": "sv6-spa-42",
    "按摩要多久？": "sv6-spa-43",
    "一个小时够吗？": "sv6-spa-44",
    "我想加半个小时。": "sv6-spa-45",
    "超时怎么收费？": "sv6-spa-46",
    "能用银行卡结账吗？": "sv6-spa-47",
    "可以手机支付吗？": "sv6-spa-48",
    "有小费吗？": "sv6-spa-49",
    "按摩可以开发票吗？": "sv6-spa-50",
    "有团购价吗？": "sv6-spa-51",
    "会员卡怎么办？": "sv6-spa-52",
    "你们有按摩套餐吗？": "sv6-spa-53",
    "我想做脸。": "sv6-spa-54",
    "面膜多少钱？": "sv6-spa-55",
    "我的皮肤比较敏感。": "sv6-spa-56",
    "不要用刺激的产品。": "sv6-spa-57",
    "可以帮我挤痘吗？": "sv6-spa-58",
    "我的背有点痒。": "sv6-spa-59",
    "可以帮我搓背吗？": "sv6-spa-60",
    "我想要水疗。": "sv6-spa-61",
    "桑拿房在哪儿？": "sv6-spa-62",
    "桑拿几点开？": "sv6-spa-63",
    "可以蒸多久？": "sv6-spa-64",
    "泡澡池在哪儿？": "sv6-spa-65",
    "水温热不热？": "sv6-spa-66",
    "我有点头晕。": "sv6-spa-67",
    "请给我一杯水。": "sv6-spa-68",
    "我有点喘不过气。": "sv6-spa-69",
    "我需要休息一下。": "sv6-spa-70",
    "可以躺一会儿吗？": "sv6-spa-71",
    "这里可以睡觉吗？": "sv6-spa-72",
    "几点叫醒我？": "sv6-spa-73",
    "请半小时后叫我。": "sv6-spa-74",
    "有茶水吗？": "sv6-spa-75",
    "有水果吗？": "sv6-spa-76",
    "这里可以提供拖鞋吗？": "sv6-spa-77",
    "空调能调高一点吗？": "sv6-spa-78",
    "音乐能小一点吗？": "sv6-spa-79",
    "按摩师是男的还是女的？": "sv6-spa-80",
    "我想要一个女按摩师。": "sv6-spa-81",
    "请问按摩要等多久？": "sv6-spa-82",
    "现在可以开始吗？": "sv6-spa-83",
    "请跟我来。": "sv6-spa-84",
    "请躺在这里。": "sv6-spa-85",
    "请趴着。": "sv6-spa-86",
    "请放松。": "sv6-spa-87",
    "请深呼吸。": "sv6-spa-88",
    "感觉怎么样？": "sv6-spa-89",
    "很舒服。": "sv6-spa-90",
    "好多了。": "sv6-spa-91",
    "谢谢，我的背不疼了。": "sv6-spa-92",
    "下次还想来。": "sv6-spa-93",
    "请问这里的洗手间在哪儿？": "sv6-spa-94",
    "请问有吹风机吗？": "sv6-spa-95",
    "有梳子吗？": "sv6-spa-96",
    "我的衣服放在哪儿了？": "sv6-spa-97",
    "可以帮我看一下包吗？": "sv6-spa-98",
    "有雨伞借吗？": "sv6-spa-99",
    "请问出口在哪边？": "sv6-spa-100",
    "请问母婴室在哪里？": "sv6-family-06",
    "有地方给孩子换尿布吗？": "sv6-family-07",
    "有热水可以冲奶粉吗？": "sv6-family-08",
    "请问有儿童餐吗？": "sv6-family-09",
    "餐厅有儿童座椅吗？": "sv6-family-10",
    "宝宝椅有吗？": "sv6-family-11",
    "有没有不辣的菜？": "sv6-family-12",
    "有适合孩子吃的吗？": "sv6-family-13",
    "请给我们一个靠窗的位置。": "sv6-family-14",
    "这里可以放婴儿车吗？": "sv6-family-15",
    "孩子可以到处跑吗？": "sv6-family-16",
    "请小心台阶。": "sv6-family-17",
    "别让孩子一个人走。": "sv6-family-18",
    "孩子走丢了怎么办？": "sv6-family-19",
    "我和儿子走散了。": "sv6-family-20",
    "请问广播站在哪里？": "sv6-family-21",
    "可以帮我广播找孩子吗？": "sv6-family-22",
    "他穿蓝色上衣。": "sv6-family-23",
    "孩子今年五岁。": "sv6-family-24",
    "请问服务台在哪儿？": "sv6-family-25",
    "孩子晕车了。": "sv6-family-26",
    "请问有晕车药吗？": "sv6-family-27",
    "孩子发烧了。": "sv6-family-28",
    "这附近有药店吗？": "sv6-family-29",
    "孩子摔倒了。": "sv6-family-30",
    "膝盖擦破了。": "sv6-family-31",
    "请问有创可贴吗？": "sv6-family-32",
    "孩子被蚊子咬了。": "sv6-family-33",
    "可以借一下地方喂奶吗？": "sv6-family-34",
    "孩子要上厕所。": "sv6-family-35",
    "请问最近的厕所在哪里？": "sv6-family-36",
    "孩子困了，想找个地方休息。": "sv6-family-37",
    "可以晚一点退房吗？": "sv6-family-38",
    "可以加一张婴儿床吗？": "sv6-family-39",
    "房间里有热水壶吗？": "sv6-family-40",
    "有儿童牙刷吗？": "sv6-family-41",
    "有儿童拖鞋吗？": "sv6-family-42",
    "有浴盆吗？": "sv6-family-43",
    "房间隔音好吗？": "sv6-family-44",
    "孩子怕吵。": "sv6-family-45",
    "有安静一点的房间吗？": "sv6-family-46",
    "可以去哪里玩？": "sv6-family-47",
    "附近有动物园吗？": "sv6-family-48",
    "有游乐场吗？": "sv6-family-49",
    "适合孩子玩的地方有吗？": "sv6-family-50",
    "海滩适合孩子吗？": "sv6-family-51",
    "水浅不浅？": "sv6-family-52",
    "有救生员吗？": "sv6-family-53",
    "请给孩子戴救生圈。": "sv6-family-54",
    "孩子的衣服湿了，要换一下。": "sv6-family-55",
    "可以借一条毛巾吗？": "sv6-family-56",
    "孩子想吃冰淇淋。": "sv6-family-57",
    "可以买一个吗？": "sv6-family-58",
    "不要吃太多糖。": "sv6-family-59",
    "孩子想要去洗手间。": "sv6-family-60",
    "我们买一张家庭票。": "sv6-family-61",
    "家庭票包括几个大人？": "sv6-family-62",
    "两个孩子有优惠吗？": "sv6-family-63",
    "孩子要买票吗？": "sv6-family-64",
    "参观需要预约吗？": "sv6-family-65",
    "排队的人多吗？": "sv6-family-66",
    "可以走快速通道吗？": "sv6-family-67",
    "有婴儿车通道吗？": "sv6-family-68",
    "这里可以喂奶吗？": "sv6-family-69",
    "孩子睡着了。": "sv6-family-70",
    "请小声一点说话。": "sv6-family-71",
    "可以借一辆婴儿车吗？": "sv6-family-72",
    "婴儿车要押金吗？": "sv6-family-73",
    "婴儿车可以进博物馆吗？": "sv6-family-74",
    "有儿童讲解吗？": "sv6-family-75",
    "孩子喜欢这个。": "sv6-family-76",
    "他有点害怕。": "sv6-family-77",
    "慢慢来，别着急。": "sv6-family-78",
    "你累了吗？": "sv6-family-79",
    "要不要喝点水？": "sv6-family-80",
    "要不要去洗手间？": "sv6-family-81",
    "我们休息十分钟吧。": "sv6-family-82",
    "孩子多大了？": "sv6-family-83",
    "他今年六岁。": "sv6-family-84",
    "他上小学了吗？": "sv6-family-85",
    "可以带孩子进去吗？": "sv6-family-86",
    "这里禁止儿童进入。": "sv6-family-87",
    "有年龄限制吗？": "sv6-family-88",
    "这个项目孩子能玩吗？": "sv6-family-89",
    "身高要超过一米二。": "sv6-family-90",
    "孩子有点晕。": "sv6-family-91",
    "可以扶着他吗？": "sv6-family-92",
    "请牵好孩子的手。": "sv6-family-93",
    "小心，别跑太快。": "sv6-family-94",
    "这个很适合拍照。": "sv6-family-95",
    "我们拍个全家照吧。": "sv6-family-96",
    "谢谢叔叔！": "sv6-family-97",
    "孩子玩得很开心。": "sv6-family-98",
    "今天累坏了，回去早点睡。": "sv6-family-99",
    "明天还要带孩子来。": "sv6-family-100",
    "可以体验一次吗？": "sv6-gym-06",
    "教练可以带我参观一下吗？": "sv6-gym-07",
    "需要穿运动鞋吗？": "sv6-gym-08",
    "可以租毛巾吗？": "sv6-gym-09",
    "更衣柜要押金吗？": "sv6-gym-10",
    "更衣柜的钥匙丢了。": "sv6-gym-11",
    "淋浴间在哪边？": "sv6-gym-12",
    "淋浴有热水吗？": "sv6-gym-13",
    "健身房几点关门？": "sv6-gym-14",
    "晚上人多吗？": "sv6-gym-15",
    "哪个时间人少？": "sv6-gym-16",
    "跑步机还有空的吗？": "sv6-gym-17",
    "这台跑步机好像坏了。": "sv6-gym-18",
    "跑步机的速度怎么调？": "sv6-gym-19",
    "可以用跑步机吗？": "sv6-gym-20",
    "这台是练什么的？": "sv6-gym-21",
    "我想练腿。": "sv6-gym-22",
    "我想练胸。": "sv6-gym-23",
    "我想练腹肌。": "sv6-gym-24",
    "有哑铃吗？": "sv6-gym-25",
    "有卧推架吗？": "sv6-gym-26",
    "有瑜伽课吗？": "sv6-gym-27",
    "瑜伽垫在哪里？": "sv6-gym-28",
    "有团课吗？": "sv6-gym-29",
    "几点有动感单车课？": "sv6-gym-30",
    "我想报名团课。": "sv6-gym-31",
    "这个老师教得好吗？": "sv6-gym-32",
    "今天的课取消了吗？": "sv6-gym-33",
    "我迟到了还能进吗？": "sv6-gym-34",
    "我想请一个私人教练。": "sv6-gym-35",
    "我等了很久了，麻烦帮我看看好了没。": "pt-x-1329-ex1",
    "好，明天见。": "pt-x-1962-ex1",
    "春节快乐！": "pt-x-2535-ex1",
    "我的单号是A17，谢谢。": "pt-x-1330-ex1",
    "我们先把计划定下来。": "pt-x-1963-ex1",
    "中秋节快乐！": "pt-x-2536-ex1",
    "不是说十分钟吗？怎么还没好？": "pt-x-1331-ex1",
    "预算大概多少？": "pt-x-1964-ex1",
    "端午安康！": "pt-x-2537-ex1",
    "不好意思，我赶时间，能先帮我做吗？": "pt-x-1332-ex1",
    "我们AA吧，公平。": "pt-x-1965-ex1",
    "国庆节快乐！": "pt-x-2538-ex1",
    "算了，不要了，谢谢。": "pt-x-1333-ex1",
    "我先问问他愿不愿意。": "pt-x-1966-ex1",
    "祝您周末愉快！": "pt-x-2539-ex1",
    "这个我不爱吃，换一个吧。": "pt-x-1334-ex1",
    "他会来吗？": "pt-x-1967-ex1",
    "节日快乐！": "pt-x-2540-ex1",
    "我吃素，帮我看看有什么推荐的。": "pt-x-1335-ex1",
    "我叫了几个朋友一起。": "pt-x-1968-ex1",
    "请保重身体。": "pt-x-2541-ex1",
    "这个能给我多放点吗？谢谢。": "pt-x-1336-ex1",
    "人多热闹。": "pt-x-1969-ex1",
    "多保重。": "pt-x-2542-ex1",
    "能少放点盐吗？谢谢。": "pt-x-1337-ex1",
    "就我们几个。": "pt-x-1970-ex1",
    "照顾好自己。": "pt-x-2543-ex1",
    "请帮我切一下，谢谢。": "pt-x-1338-ex1",
    "我可能会带一个人。": "pt-x-1971-ex1",
    "早点休息，别太累了。": "pt-x-2544-ex1",
    "这个要等多久？十分钟吧？": "pt-x-1339-ex1",
    "没关系，欢迎。": "pt-x-1972-ex1",
    "注意安全。": "pt-x-2545-ex1",
    "我想订个位子，今晚七点，两个人。": "pt-x-1340-ex1",
    "那我们分头行动吧。": "pt-x-1973-ex1",
    "小心点。": "pt-x-2546-ex1",
    "今晚七点有位子吗？": "pt-x-1341-ex1",
    "我负责买票，你负责订酒店。": "pt-x-1974-ex1",
    "路上小心。": "pt-x-2547-ex1",
    "请问几位？两位，谢谢。": "pt-x-1342-ex1",
    "行程怎么安排？": "pt-x-1975-ex1",
    "到了说一声。": "pt-x-2548-ex1",
    "这个套餐多少钱？里面有什么？": "pt-x-1343-ex1",
    "第一天去哪儿？": "pt-x-1976-ex1",
    "常联系。": "pt-x-2549-ex1",
    "给我来一份这个，谢谢。": "pt-x-1344-ex1",
    "我们待三天两晚。": "pt-x-1977-ex1",
    "保持联系。": "pt-x-2550-ex1",
    "我要这个，大份的，谢谢。": "pt-x-1345-ex1",
    "住哪儿比较方便？": "pt-x-1978-ex1",
    "有空多来玩。": "pt-x-2551-ex1",
    "这个不太够，再来一份吧。": "pt-x-1346-ex1",
    "机票买了吗？": "pt-x-1980-ex1",
    "欢迎常来。": "pt-x-2552-ex1",
    "给我来一碗面，少放辣。": "pt-x-1347-ex1",
    "高铁票好买吗？": "pt-x-1981-ex1",
    "下次再来啊。": "pt-x-2553-ex1",
    "来一碗汤，谢谢。": "pt-x-1348-ex1",
    "要提前订吗？": "pt-x-1982-ex1",
    "不好意思，我先走了。": "pt-x-2554-ex1",
    "我要两个，谢谢。": "pt-x-1349-ex1",
    "需要带护照吗？": "pt-x-1983-ex1",
    "失陪一下。": "pt-x-2555-ex1",
    "这个好吃吗？你推荐哪个？": "pt-x-1350-ex1",
    "要换钱吗？": "pt-x-1984-ex1",
    "我先告退了。": "pt-x-2556-ex1",
    "你吃过吗？我想试试。": "pt-x-1351-ex1",
    "那边几点天亮？": "pt-x-1985-ex1",
    "告辞了。": "pt-x-2557-ex1",
    "听说这家很有名，所以专门来试试。": "pt-x-1352-ex1",
    "我们什么时候出发？早点走不堵车。": "pt-x-1986-ex1",
    "您留步，不必送了。": "pt-x-2558-ex1",
    "这里人太多了，我们换个地方吃吧。": "pt-x-1353-ex1",
    "出发前给我打电话。": "pt-x-1987-ex1",
    "请留步。": "pt-x-2559-ex1",
    "人太多了，排不上，换一家吧。": "pt-x-1354-ex1",
    "出发前一天再确认一下。": "pt-x-1988-ex1",
    "您的话我记住了。": "pt-x-2560-ex1",
    "这家排队好长啊，值得等吗？": "pt-x-1355-ex1",
    "好的，出发前见。": "pt-x-1989-ex1",
    "受教了，谢谢您。": "pt-x-2561-ex1",
    "我们坐外边吧，里面太吵。": "pt-x-1356-ex1",
    "我们到了再联系。": "pt-x-1990-ex1",
    "谢谢您的指点。": "pt-x-2562-ex1",
    "里面太吵了，我们坐窗边吧。": "pt-x-1357-ex1",
    "到那边再定吧。": "pt-x-1991-ex1",
    "请您多指点。": "pt-x-2563-ex1",
    "这里有空调吗？有点热。": "pt-x-1358-ex1",
    "到时候看情况。": "pt-x-1992-ex1",
    "请您多关照。": "pt-x-2564-ex1",
    "能调小一点吗？音乐有点大。": "pt-x-1359-ex1",
    "如果下雨就改期。": "pt-x-1993-ex1",
    "请您多多包涵。": "pt-x-2565-ex1",
    "这个位置有点挤，能换一下吗？": "pt-x-1360-ex1",
    "天气预报说明天晴。": "pt-x-1994-ex1",
    "这一路给您添麻烦了。": "pt-x-2566-ex1",
    "麻烦给我加点冰块，谢谢。": "pt-x-1361-ex1",
    "我准备好了。": "pt-x-1995-ex1",
    "麻烦您跑一趟。": "pt-x-2567-ex1",
    "这杯冰放得有点多，能换一杯吗？": "pt-x-1362-ex1",
    "稍微等我一下。": "pt-x-1996-ex1",
    "这事儿太麻烦您了。": "pt-x-2568-ex1",
    "打包的话要加钱吗？还是要另外收费？": "pt-x-1363-ex1",
    "马上就好，两分钟。": "pt-x-1997-ex1",
    "不好意思，麻烦您了。": "pt-x-2569-ex1",
    "不好意思，麻烦让一下，我要过去。": "pt-x-1364-ex1",
    "我已经订好餐厅了。": "pt-x-1998-ex1",
    "请您先挂电话。": "pt-x-2570-ex1",
    "请把这张桌子收拾一下，谢谢。": "pt-x-1365-ex1",
    "订的几点？": "pt-x-1999-ex1",
    "晚安，您早点休息。": "pt-x-2571-ex1",
    "这个位置有人吗？": "pt-x-1366-ex1",
    "订了七点的位子。": "pt-x-2000-ex1",
    "早上好，您吃了吗？": "pt-x-2572-ex1",
    "这桌我请，你们慢慢吃。": "pt-x-1367-ex1",
    "能帮我一下吗？我提不动这个箱子。": "pt-x-2001-ex1",
    "您好，初次见面。": "pt-x-2573-ex1",
    "给我来一份甜点，谢谢。": "pt-x-1368-ex1",
    "可以帮个忙吗？谢谢。": "pt-x-2002-ex1",
    "您好，打扰了。": "pt-x-2574-ex1",
    "有不太甜的点心吗？": "pt-x-1369-ex1",
    "麻烦您帮帮我，我找不到路了。": "pt-x-2003-ex1",
    "您好，我是先预约的。": "pt-x-2575-ex1",
    "我要一个草莓蛋糕，谢谢。": "pt-x-1370-ex1",
    "我需要帮忙，能找个人吗？": "pt-x-2004-ex1",
    "您好，请问您有什么事？": "pt-x-2576-ex1",
    "这个能放冰箱吗？明天吃。": "pt-x-1371-ex1",
    "帮我看一下好吗？这个是什么字。": "pt-x-2005-ex1",
    "请说，我在听。": "pt-x-2577-ex1",
    "请问可以再给我一张餐巾纸吗？": "pt-x-1372-ex1",
    "你能帮我拿一下吗？": "pt-x-2007-ex1",
    "请讲。": "pt-x-2578-ex1",
    "用完的杯子放哪儿？": "pt-x-1373-ex1",
    "帮我拍张照好吗？把后面的塔拍进去。": "pt-x-2008-ex1",
    "您请便，不用客气。": "pt-x-2579-ex1",
    "请问有热水喝吗？": "pt-x-1374-ex1",
    "能帮我们拍个合影吗？": "pt-x-2009-ex1",
    "请自便，就像在自己家。": "pt-x-2580-ex1",
    "这些可以打包吗？别浪费。": "pt-x-1375-ex1",
    "请按这个按钮就行。": "pt-x-2010-ex1",
    "别拘束，随便坐。": "pt-x-2581-ex1",
    "我点少了，再加两个菜。": "pt-x-1376-ex1",
    "我帮你拿，我来。": "pt-x-2011-ex1",
    "不着急，慢慢来。": "pt-x-2582-ex1",
    "我吃好了，谢谢，真好吃。": "pt-x-1377-ex1",
    "我来帮你吧。": "pt-x-2012-ex1",
    "麻烦您稍等一下。": "pt-x-2583-ex1",
    "请慢用！": "pt-x-1378-ex1",
    "需要帮忙吗？": "pt-x-2013-ex1",
    "请您稍候。": "pt-x-2584-ex1",
    "欢迎下次再来，谢谢光临。": "pt-x-1379-ex1",
    "要不要我帮你？": "pt-x-2014-ex1",
    "请稍等，马上就好。": "pt-x-2585-ex1",
    "吃饱了吗？再吃点水果。": "pt-x-1380-ex1",
    "有需要叫我。": "pt-x-2015-ex1",
    "让您久等了。": "pt-x-2586-ex1",
    "还没饱，再来点吧。": "pt-x-1381-ex1",
    "有什么需要尽管说。": "pt-x-2016-ex1",
    "感谢您的耐心等待，这是您的咖啡。": "pt-x-2587-ex1",
    "我吃不下了，谢谢。": "pt-x-1382-ex1",
    "别客气，有事找我。": "pt-x-2017-ex1",
    "欢迎光临，请进。": "pt-x-2588-ex1",
    "味道不错，下次还来。": "pt-x-1383-ex1",
    "我送你过去吧。": "pt-x-2018-ex1",
    "请这边走。": "pt-x-2589-ex1",
    "这家做得挺地道，像在南方吃的。": "pt-x-1384-ex1",
    "你等我一下，我去问问。": "pt-x-2019-ex1",
    "请上座。": "pt-x-2590-ex1",
    "跟我在别的店吃的不一样，更好吃。": "pt-x-1385-ex1",
    "我这就去。": "pt-x-2020-ex1",
    "您先上车。": "pt-x-2591-ex1",
    "咖啡有点淡，能再加一份吗？": "pt-x-1386-ex1",
    "我马上回来，你在这儿等我。": "pt-x-2021-ex1",
    "您先走。": "pt-x-2592-ex1",
    "这个甜点太甜了，配咖啡还行。": "pt-x-1387-ex1",
    "稍等一下，我看一下。": "pt-x-2022-ex1",
    "请进，别客气。": "pt-x-2593-ex1",
    "小份的就够了，谢谢。": "pt-x-1388-ex1",
    "我帮你问问。": "pt-x-2023-ex1",
    "不要客气，多吃点。": "pt-x-2594-ex1",
    "我们快点下单吧，人越来越多了。": "pt-x-1389-ex1",
    "我帮你联系一下。": "pt-x-2024-ex1",
    "真不好意思，让您破费了。": "pt-x-2595-ex1",
    "我扫码下单了，一会儿就送过来。": "pt-x-1390-ex1",
    "我来打电话吧。": "pt-x-2025-ex1",
    "您太有心了。": "pt-x-2596-ex1",
    "已经付过了，谢谢。": "pt-x-1391-ex1",
    "你帮我打个电话好吗？": "pt-x-2026-ex1",
    "您想得真周到。": "pt-x-2597-ex1",
    "我还没付钱呢，在哪儿付？": "pt-x-1392-ex1",
    "能借我充电宝吗？": "pt-x-2028-ex1",
    "真谢谢您想着我。": "pt-x-2598-ex1",
    "我来买单，别跟我抢。": "pt-x-1393-ex1",
    "可以借我用一下吗？": "pt-x-2029-ex1",
    "您真是帮了大忙。": "pt-x-2599-ex1",
    "这个要趁热喝，凉了就不好喝了。": "pt-x-1394-ex1",
    "能借你的手机用一下吗？": "pt-x-2030-ex1",
    "这份心意我收下了。": "pt-x-2600-ex1",
    "能给我加点奶吗？谢谢。": "pt-x-1395-ex1",
    "能让我用一下网吗？": "pt-x-2031-ex1",
    "我今天很高兴。": "pt-x-2601-ex1",
    "这个杯子有点脏，能换一个吗？": "pt-x-1396-ex1",
    "我找不到我的护照了，明天就要坐飞机。": "pt-x-2033-ex1",
    "真开心！": "pt-x-2602-ex1",
    "我可以坐这儿等吗？谢谢。": "pt-x-1397-ex1",
    "我的手机被偷了，能帮我报警吗？": "pt-x-2035-ex1",
    "我今天心情特别好。": "pt-x-2603-ex1",
    "打包的袋子给我就行，谢谢。": "pt-x-1398-ex1",
    "我的包不见了。": "pt-x-2036-ex1",
    "我有点难过。": "pt-x-2604-ex1",
    "点单在哪儿？是在柜台吗？": "pt-x-1399-ex1",
    "请帮我报警！": "pt-x-2037-ex1",
    "我很伤心。": "pt-x-2605-ex1",
    "可以给我小票吗？谢谢。": "pt-x-1400-ex1",
    "能帮我叫救护车吗？": "pt-x-2038-ex1",
    "我太累了。": "pt-x-2606-ex1",
    "欢迎光临，请随便看看，有需要叫我。": "pt-x-1401-ex1",
    "快叫医生！": "pt-x-2039-ex1",
    "有点累，想休息一下。": "pt-x-2607-ex1",
    "我想看看这个，可以吗？": "pt-x-1402-ex1",
    "我不舒服，想休息一下。": "pt-x-2040-ex1",
    "我好困，想睡觉。": "pt-x-2608-ex1",
    "这个可以看看吗？谢谢。": "pt-x-1403-ex1",
    "我发烧了，头很晕。": "pt-x-2043-ex1",
    "我有点饿。": "pt-x-2609-ex1",
    "这个多少钱？能便宜点吗？": "pt-x-1404-ex1",
    "我过敏了，起疹子了。": "pt-x-2044-ex1",
    "我渴了。": "pt-x-2610-ex1",
    "这个怎么卖的？一斤多少钱？": "pt-x-1405-ex1",
    "请带我去医院。": "pt-x-2045-ex1",
    "我有点紧张。": "pt-x-2611-ex1",
    "这个多少钱一斤？": "pt-x-1406-ex1",
    "最近的医院在哪儿？": "pt-x-2046-ex1",
    "别紧张，放松一点。": "pt-x-2612-ex1",
    "太贵了，便宜点吧，便宜点我多买点。": "pt-x-1407-ex1",
    "请问附近有药店吗？": "pt-x-2047-ex1",
    "我很担心。": "pt-x-2613-ex1",
    "能便宜一点吗？我买两个。": "pt-x-1408-ex1",
    "我需要买药。": "pt-x-2048-ex1",
    "别担心，没事的。": "pt-x-2614-ex1",
    "不能再便宜了，这已经是最低价了。": "pt-x-1409-ex1",
    "这个药怎么吃？一天吃几次？": "pt-x-2049-ex1",
    "我很害怕。": "pt-x-2615-ex1",
    "最低多少钱？给个实在价。": "pt-x-1410-ex1",
    "一次吃几片？": "pt-x-2051-ex1",
    "别怕，有我在。": "pt-x-2616-ex1",
    "五十可以吗？这个价可以吗？": "pt-x-1411-ex1",
    "我丢了我的东西。": "pt-x-2052-ex1",
    "我快急死了。": "pt-x-2617-ex1",
    "给我算便宜点吧，我常来。": "pt-x-1412-ex1",
    "请问失物招领处在哪儿？": "pt-x-2053-ex1",
    "我有点烦。": "pt-x-2618-ex1",
    "好吧，就这个价，给我包起来。": "pt-x-1413-ex1",
    "有人捡到我的东西吗？": "pt-x-2054-ex1",
    "别烦我，我在忙。": "pt-x-2619-ex1",
    "就按这个价吧，下次还来。": "pt-x-1414-ex1",
    "我在哪儿报失？": "pt-x-2055-ex1",
    "我生气了。": "pt-x-2620-ex1",
    "太贵了，算了，不买了。": "pt-x-1415-ex1",
    "能不能帮我查一下？": "pt-x-2056-ex1",
    "别生气，我不是故意的。": "pt-x-2621-ex1",
    "我再看看别的，谢谢。": "pt-x-1416-ex1",
    "我遇到麻烦了。": "pt-x-2057-ex1",
    "我很失望。": "pt-x-2622-ex1",
    "我再考虑考虑，有需要再来。": "pt-x-1417-ex1",
    "能帮我解释一下吗？": "pt-x-2058-ex1",
    "我有点失落。": "pt-x-2623-ex1",
    "有别的颜色吗？我想要深色的。": "pt-x-1418-ex1",
    "这个我不太懂。": "pt-x-2059-ex1",
    "我很无聊。": "pt-x-2624-ex1",
    "有黑色的吗？或者灰色的也行。": "pt-x-1419-ex1",
    "能再说一遍吗？": "pt-x-2061-ex1",
    "真有意思！": "pt-x-2625-ex1",
    "有更大号的吗？这个有点小。": "pt-x-1420-ex1",
    "你刚才说什么？": "pt-x-2062-ex1",
    "真无聊。": "pt-x-2626-ex1",
    "有再小一点的吗？": "pt-x-1421-ex1",
    "我听不懂，能说慢一点吗？": "pt-x-2063-ex1",
    "我很惊讶。": "pt-x-2627-ex1",
    "这个尺码太小了，有L号的吗？": "pt-x-1422-ex1",
    "我听不懂中文，能说英文吗？": "pt-x-2064-ex1",
    "真没想到！": "pt-x-2628-ex1",
    "我穿多大的？你帮我看看。": "pt-x-1423-ex1",
    "会说英语吗？": "pt-x-2065-ex1",
    "太好了！": "pt-x-2629-ex1",
    "我可以试穿吗？谢谢。": "pt-x-1424-ex1",
    "有中文服务吗？": "pt-x-2066-ex1",
    "真棒！": "pt-x-2630-ex1",
    "试衣间在哪儿？麻烦指一下。": "pt-x-1425-ex1",
    "有人能翻译吗？": "pt-x-2067-ex1",
    "真可惜。": "pt-x-2631-ex1",
    "这个穿起来挺舒服，就是颜色有点深。": "pt-x-1426-ex1",
    "你能帮我看一下吗？这个写着什么。": "pt-x-2068-ex1",
    "太遗憾了。": "pt-x-2632-ex1",
    "有点紧，有大一号的吗？": "pt-x-1427-ex1",
    "这个是什么意思？": "pt-x-2069-ex1",
    "我有点后悔。": "pt-x-2633-ex1",
    "有点松，有紧一点的吗？": "pt-x-1428-ex1",
    "这个字怎么写？": "pt-x-2070-ex1",
    "我不后悔。": "pt-x-2634-ex1",
    "正好，很合身，就这件吧。": "pt-x-1429-ex1",
    "这个念什么？": "pt-x-2071-ex1",
    "我很满意。": "pt-x-2635-ex1",
    "就这件吧，帮我包起来。": "pt-x-1430-ex1",
    "你能教我一下吗？": "pt-x-2072-ex1",
    "我不太满意。": "pt-x-2636-ex1",
    "我要这个，谢谢。": "pt-x-1431-ex1",
    "感谢你的帮助！": "pt-x-2073-ex1",
    "我很感动。": "pt-x-2637-ex1",
    "一共多少钱？谢谢。": "pt-x-1432-ex1",
    "多亏你帮忙，不然我真不知道怎么办。": "pt-x-2074-ex1",
    "真让人感动。": "pt-x-2638-ex1",
    "可以便宜一点吗？一共买两件。": "pt-x-1433-ex1",
    "你真是个大好人，谢谢！": "pt-x-2075-ex1",
    "我有点不好意思。": "pt-x-2639-ex1",
    "买两件有优惠吗？": "pt-x-1434-ex1",
    "我都不知道该怎么感谢你。": "pt-x-2076-ex1",
    "我脸红了。": "pt-x-2640-ex1",
    "有打折的吗？": "pt-x-1435-ex1",
    "不用谢，这是我应该做的。": "pt-x-2077-ex1",
    "我很尴尬。": "pt-x-2641-ex1",
    "现在有什么活动吗？": "pt-x-1436-ex1",
    "举手之劳，别客气。": "pt-x-2078-ex1",
    "好尴尬啊。": "pt-x-2642-ex1",
    "买一送一吗？": "pt-x-1437-ex1",
    "下次有需要也可以找我。": "pt-x-2079-ex1",
    "我心跳好快。": "pt-x-2643-ex1",
    "这个价格还能商量吗？": "pt-x-1438-ex1",
    "我请你喝杯咖啡表示谢意。": "pt-x-2080-ex1",
    "我很兴奋。": "pt-x-2644-ex1",
    "能不能再送点什么？比如袋子。": "pt-x-1439-ex1",
    "这顿算我的。": "pt-x-2081-ex1",
    "我很期待。": "pt-x-2645-ex1",
    "便宜点我多买几个，带回去送人。": "pt-x-1440-ex1",
    "你是迷路了吗？": "pt-x-2082-ex1",
    "我有点期待。": "pt-x-2646-ex1",
    "我就在这附近住，以后常来，便宜点吧。": "pt-x-1441-ex1",
    "需要我带路吗？": "pt-x-2083-ex1",
    "我很放心。": "pt-x-2647-ex1",
    "我只要一个，能给个好价吗？": "pt-x-1442-ex1",
    "我陪你去吧。": "pt-x-2084-ex1",
    "那我就放心了。": "pt-x-2648-ex1",
    "麻烦给我拿一个，谢谢。": "pt-x-1443-ex1",
    "别担心，有我在。": "pt-x-2085-ex1",
    "我有点心疼。": "pt-x-2649-ex1",
    "帮我称一下，谢谢。": "pt-x-1444-ex1",
    "没关系的，慢慢来。": "pt-x-2086-ex1",
    "我很同情他。": "pt-x-2650-ex1",
    "两斤够了，谢谢。": "pt-x-1445-ex1",
    "别着急，还有时间。": "pt-x-2087-ex1",
    "我太激动了。": "pt-x-2651-ex1",
    "这个新鲜吗？今天的吗？": "pt-x-1446-ex1",
    "先别慌，我们一起想办法。": "pt-x-2088-ex1",
    "别激动，慢慢说。": "pt-x-2652-ex1",
    "今天的吗？看着挺新鲜。": "pt-x-1447-ex1",
    "我帮你想办法。": "pt-x-2089-ex1",
    "我很平静。": "pt-x-2653-ex1",
    "这个怎么挑？教教我。": "pt-x-1448-ex1",
    "我们一起想办法。": "pt-x-2090-ex1",
    "我有点糊涂。": "pt-x-2654-ex1",
    "帮我挑一个好的，谢谢。": "pt-x-1449-ex1",
    "交给我吧。": "pt-x-2091-ex1",
    "我搞不懂。": "pt-x-2655-ex1",
    "这个有点压坏了，给我换一个吧。": "pt-x-1450-ex1",
    "放心吧，包在我身上。": "pt-x-2092-ex1",
    "我想不通。": "pt-x-2656-ex1",
    "这个坏了，能换一个吗？": "pt-x-1451-ex1",
    "我一定帮你。": "pt-x-2093-ex1",
    "我很羡慕你。": "pt-x-2657-ex1",
    "我不要这个，要那个大一点的。": "pt-x-1452-ex1",
    "我尽力帮你。": "pt-x-2094-ex1",
    "我很佩服你。": "pt-x-2658-ex1",
    "这个有包装吗？送人的。": "pt-x-1453-ex1",
    "我尽量。": "pt-x-2095-ex1",
    "我真服了。": "pt-x-2659-ex1",
    "能帮我包成礼物吗？谢谢。": "pt-x-1454-ex1",
    "这个我做不到，抱歉。": "pt-x-2096-ex1",
    "我感动得想哭。": "pt-x-2660-ex1",
    "要袋子吗？要一个，谢谢。": "pt-x-1455-ex1",
    "这个我不太会。": "pt-x-2097-ex1",
    "我想哭。": "pt-x-2661-ex1",
    "不用，谢谢，我自己拿。": "pt-x-1456-ex1",
    "我帮不了你，不好意思。": "pt-x-2098-ex1",
    "别哭了，没事的。": "pt-x-2662-ex1",
    "一共三十块，您拿好。": "pt-x-1457-ex1",
    "你找工作人员问问吧。": "pt-x-2099-ex1",
    "我很想家。": "pt-x-2663-ex1",
    "给您五十，找我二十。": "pt-x-1458-ex1",
    "问问那边的工作人员吧。": "pt-x-2100-ex1",
    "我很寂寞。": "pt-x-2664-ex1",
    "找您二十，拿好。": "pt-x-1459-ex1",
    "你可以去服务台问问。": "pt-x-2101-ex1",
    "我很幸福。": "pt-x-2665-ex1",
    "拿好，谢谢，欢迎再来。": "pt-x-1460-ex1",
    "我们去问一下工作人员吧。": "pt-x-2102-ex1",
    "我很开心认识你。": "pt-x-2666-ex1",
    "能扫码吗？我微信付。": "pt-x-1461-ex1",
    "请问能帮忙写下来吗？": "pt-x-2103-ex1",
    "今天过得怎么样？": "pt-x-2667-ex1",
    "给我发票吗？公司报销。": "pt-x-1463-ex1",
    "能帮我写个地址吗？": "pt-x-2104-ex1",
    "今天过得很开心。": "pt-x-2668-ex1",
    "如果不合适，能退吗？": "pt-x-1464-ex1",
    "我指给你看。": "pt-x-2105-ex1",
    "今天有点不顺。": "pt-x-2669-ex1",
    "可以换货吗？尺码不合适。": "pt-x-1465-ex1",
    "我画个地图给你吧。": "pt-x-2106-ex1",
    "压力好大。": "pt-x-2670-ex1",
    "这个有保修吗？一年吗？": "pt-x-1466-ex1",
    "你能帮我打开吗？": "pt-x-2107-ex1",
    "我最近压力很大。": "pt-x-2671-ex1",
    "能便宜点吗？我现金。": "pt-x-1467-ex1",
    "这个打不开。": "pt-x-2108-ex1",
    "我想放松一下。": "pt-x-2672-ex1",
    "不要袋子了，谢谢。": "pt-x-1468-ex1",
    "我弄丢了这张票。": "pt-x-2109-ex1",
    "我想休息一会儿。": "pt-x-2673-ex1",
    "这个多少钱两件？": "pt-x-1469-ex1",
    "能把我的行李拿来吗？": "pt-x-2110-ex1",
    "我需要静一静。": "pt-x-2674-ex1",
    "一件多少钱？": "pt-x-1470-ex1",
    "有人拿错行李了。": "pt-x-2111-ex1",
    "让我一个人待会儿。": "pt-x-2675-ex1",
    "这个是一套的吗？": "pt-x-1471-ex1",
    "可以帮我看一下包吗？我去趟洗手间。": "pt-x-2112-ex1",
    "我想出去走走。": "pt-x-2676-ex1",
    "可以拆开买吗？我只想要一个。": "pt-x-1472-ex1",
    "我去去就回。": "pt-x-2113-ex1",
    "我没事，别担心。": "pt-x-2677-ex1",
    "这个真好看，是什么材质的？": "pt-x-1473-ex1",
    "我需要一个中文翻译。": "pt-x-2114-ex1",
    "我挺好的，你呢？": "pt-x-2678-ex1",
    "这是什么材质的？纯棉吗？": "pt-x-1474-ex1",
    "能帮我叫一辆出租车吗？谢谢。": "pt-x-2115-ex1",
    "还行吧。": "pt-x-2679-ex1",
    "是纯棉的吗？我怕过敏。": "pt-x-1475-ex1",
    "能送我去这个地址吗？": "pt-x-2116-ex1",
    "还不错。": "pt-x-2680-ex1",
    "这个会缩水吗？可以机洗吗？": "pt-x-1476-ex1",
    "请把这条路写到纸上。": "pt-x-2117-ex1",
    "很好，没问题。": "pt-x-2681-ex1",
    "会掉色吗？第一次洗要注意什么？": "pt-x-1478-ex1",
    "能帮我查一下这个地址吗？": "pt-x-2118-ex1",
    "一般般吧。": "pt-x-2682-ex1",
    "这个耐用吗？能用多久？": "pt-x-1479-ex1",
    "我第一次来中国。": "pt-x-2119-ex1",
    "不太顺利。": "pt-x-2683-ex1",
    "这个保用多久？": "pt-x-1480-ex1",
    "我不认识路。": "pt-x-2120-ex1",
    "我很着急。": "pt-x-2684-ex1",
    "这个电池能用多久？": "pt-x-1481-ex1",
    "我在地图上看这里。": "pt-x-2121-ex1",
    "别着急，还有时间，慢慢准备。": "pt-x-2685-ex1",
    "是正品吗？有防伪码吗？": "pt-x-1482-ex1",
    "这是哪儿？": "pt-x-2122-ex1",
    "我有点慌。": "pt-x-2686-ex1",
    "有保修卡吗？": "pt-x-1483-ex1",
    "我在哪里？": "pt-x-2123-ex1",
    "冷静一下。": "pt-x-2687-ex1",
    "可以开发票吗？公司要报销。": "pt-x-1484-ex1",
    "我们好像迷路了。": "pt-x-2124-ex1",
    "我太高兴了！": "pt-x-2688-ex1",
    "这个还有库存吗？": "pt-x-1485-ex1",
    "帮帮我家人吧。": "pt-x-2125-ex1",
    "我激动得睡不着。": "pt-x-2689-ex1",
    "没货了吗？什么时候到？": "pt-x-1486-ex1",
    "老人走不动了，能帮一下吗？": "pt-x-2126-ex1",
    "我真高兴见到你。": "pt-x-2690-ex1",
    "什么时候补货？": "pt-x-1487-ex1",
    "小孩走丢了，请帮帮忙！": "pt-x-2127-ex1",
    "今天心情不错。": "pt-x-2691-ex1",
    "可以预订吗？": "pt-x-1488-ex1",
    "请帮我找孩子！": "pt-x-2128-ex1",
    "心情有点差。": "pt-x-2692-ex1",
    "留个电话可以吗？到货通知我。": "pt-x-1489-ex1",
    "我朋友不见了。": "pt-x-2129-ex1",
    "我不太舒服。": "pt-x-2693-ex1",
    "到货能通知我吗？": "pt-x-1490-ex1",
    "帮我把窗户打开吧。": "pt-x-2130-ex1",
    "我感觉好多了。": "pt-x-2694-ex1",
    "我加你微信吧，有消息告诉我。": "pt-x-1491-ex1",
    "能帮我搬一下吗？": "pt-x-2131-ex1",
    "我还是有点头疼。": "pt-x-2695-ex1",
    "这个在淘宝上有吗？便宜吗？": "pt-x-1492-ex1",
    "真不知道怎么感谢你。": "pt-x-2133-ex1",
    "我想吐。": "pt-x-2696-ex1",
    "网上买便宜多了，我先看看。": "pt-x-1493-ex1",
    "你帮了我大忙。": "pt-x-2134-ex1",
    "我有点晕。": "pt-x-2697-ex1",
    "这个多少钱来着？我刚才忘了。": "pt-x-1494-ex1",
    "下次我请你吃饭。": "pt-x-2135-ex1",
    "我感冒了。": "pt-x-2698-ex1",
    "我就随便看看，谢谢。": "pt-x-1495-ex1",
    "我记着你的好。": "pt-x-2136-ex1",
    "我睡眠不太好。": "pt-x-2700-ex1",
    "不用管我，谢谢，有需要叫你。": "pt-x-1496-ex1",
    "要不要我送你一程？": "pt-x-2137-ex1",
    "我最近很忙。": "pt-x-2701-ex1",
    "我再逛一圈，一会儿回来。": "pt-x-1497-ex1",
    "我帮你叫辆车吧。": "pt-x-2138-ex1",
    "忙得不可开交。": "pt-x-2702-ex1",
    "上网买吧，便宜又方便。": "pt-x-1498-ex1",
    "我陪你去医院吧。": "pt-x-2139-ex1",
    "我今天没睡好。": "pt-x-2703-ex1",
    "能寄到国外吗？多少钱？": "pt-x-1500-ex1",
    "你先坐下休息。": "pt-x-2140-ex1",
    "我精神很好。": "pt-x-2704-ex1",
    "运费多少钱？": "pt-x-1501-ex1",
    "喝点水吧。": "pt-x-2141-ex1",
    "我很有动力。": "pt-x-2705-ex1",
    "包邮吗？": "pt-x-1502-ex1",
    "你还好吗？": "pt-x-2142-ex1",
    "我没心情。": "pt-x-2706-ex1",
    "这个寄到上海多久？": "pt-x-1503-ex1",
    "感觉好点了吗？": "pt-x-2143-ex1",
    "我没兴趣。": "pt-x-2707-ex1",
    "我要退货，这个坏了。": "pt-x-1504-ex1",
    "需要我做什么？": "pt-x-2144-ex1",
    "我有点想要。": "pt-x-2708-ex1",
    "这个有问题，我想换一个。": "pt-x-1505-ex1",
    "我来吧。": "pt-x-2145-ex1",
    "我很想吃。": "pt-x-2709-ex1",
    "麻烦给我退了，谢谢。": "pt-x-1506-ex1",
    "让我来。": "pt-x-2146-ex1",
    "我真的很喜欢。": "pt-x-2710-ex1",
    "钱能退回来吗？多久到账？": "pt-x-1507-ex1",
    "别担心，我来处理。": "pt-x-2147-ex1",
    "我很讨厌这个。": "pt-x-2711-ex1",
    "退到支付宝就行，谢谢。": "pt-x-1508-ex1",
    "出什么事了？": "pt-x-2148-ex1",
    "我受不了了。": "pt-x-2712-ex1",
    "我扫码付了，您看一下。": "pt-x-1509-ex1",
    "怎么回事？": "pt-x-2149-ex1",
    "我有点受不了。": "pt-x-2713-ex1",
    "付款成功了，您查一下。": "pt-x-1510-ex1",
    "有人吗？": "pt-x-2150-ex1",
    "我很心疼你。": "pt-x-2714-ex1",
    "付不了，网不好，稍等。": "pt-x-1511-ex1",
    "请进，请进。": "pt-x-2151-ex1",
    "我理解你的感受。": "pt-x-2715-ex1",
    "可以刷信用卡吗？我没带现金。": "pt-x-1512-ex1",
    "欢迎来到我家。": "pt-x-2152-ex1",
    "我明白你的意思。": "pt-x-2716-ex1",
    "可以换零钱吗？我只有一百。": "pt-x-1513-ex1",
    "把这儿当自己家就行。": "pt-x-2153-ex1",
    "我相信你。": "pt-x-2717-ex1",
    "麻烦给我张纸，谢谢。": "pt-x-1514-ex1",
    "你要不要喝点什么？": "pt-x-2154-ex1",
    "我支持你。": "pt-x-2718-ex1",
    "这个能试吃吗？": "pt-x-1515-ex1",
    "我没事，谢谢。": "pt-x-2155-ex1",
    "我为你高兴。": "pt-x-2719-ex1",
    "好吃的话我买点。": "pt-x-1516-ex1",
    "没事，不麻烦。": "pt-x-2157-ex1",
    "我为你骄傲。": "pt-x-2720-ex1",
    "这个要怎么吃？要煮吗？": "pt-x-1517-ex1",
    "以后有事尽管找我。": "pt-x-2158-ex1",
    "别难过，会好的。": "pt-x-2721-ex1",
    "要放冰箱吗？": "pt-x-1518-ex1",
    "我们互相帮忙是应该的。": "pt-x-2159-ex1",
    "一切都会好起来的。": "pt-x-2722-ex1",
    "保质期多久？": "pt-x-1519-ex1",
    "你帮了我，我也要帮你。": "pt-x-2160-ex1",
    "别太责怪自己。": "pt-x-2723-ex1",
    "这个没过期吧？": "pt-x-1520-ex1",
    "请问这儿有 wifi 吗？": "pt-x-2161-ex1",
    "你已经做得很好了。": "pt-x-2724-ex1",
    "生产日期在哪儿？": "pt-x-1521-ex1",
    "请问附近有洗手间吗？": "pt-x-2162-ex1",
    "今天辛苦你了。": "pt-x-2725-ex1",
    "便宜点，我们以后常来。": "pt-x-1522-ex1",
    "请问能帮我充个电吗？": "pt-x-2163-ex1",
    "真是辛苦你了。": "pt-x-2726-ex1",
    "给个实在价吧。": "pt-x-1523-ex1",
    "请问能帮我找一下吗？": "pt-x-2164-ex1",
    "别太累了。": "pt-x-2727-ex1",
    "我买得多，算便宜点。": "pt-x-1524-ex1",
    "你帮我看看这是什么意思。": "pt-x-2165-ex1",
    "注意休息。": "pt-x-2728-ex1",
    "就按这个价，成交！": "pt-x-1525-ex1",
    "这个字怎么念？": "pt-x-2166-ex1",
    "我很感谢你。": "pt-x-2729-ex1",
    "算了，我去别家看看。": "pt-x-1526-ex1",
    "能帮我念一下吗？": "pt-x-2167-ex1",
    "我真的很感谢。": "pt-x-2730-ex1",
    "那我再想想，谢谢。": "pt-x-1527-ex1",
    "谢谢，你真好。": "pt-x-2168-ex1",
    "我有点感动。": "pt-x-2731-ex1",
    "这个有点贵，能少点吗？": "pt-x-1528-ex1",
    "真谢谢你。": "pt-x-2169-ex1",
    "我笑了半天。": "pt-x-2732-ex1",
    "别家便宜一些，你能再让点吗？": "pt-x-1529-ex1",
    "你太客气了。": "pt-x-2170-ex1",
    "太搞笑了！": "pt-x-2733-ex1",
    "这个价格差不多，可以接受。": "pt-x-1530-ex1",
    "这没什么。": "pt-x-2171-ex1",
    "真好玩！": "pt-x-2734-ex1",
    "这个价格可以接受，我要了。": "pt-x-1531-ex1",
    "我能帮你什么？": "pt-x-2172-ex1",
    "真没意思。": "pt-x-2735-ex1",
    "这个价格太高了，真的。": "pt-x-1532-ex1",
    "你有什么困难吗？": "pt-x-2173-ex1",
    "很有意思。": "pt-x-2736-ex1",
    "太贵了吧？这个价在市场能买两件。": "pt-x-1533-ex1",
    "需要我帮忙就说。": "pt-x-2174-ex1",
    "太感动了。": "pt-x-2737-ex1",
    "我在别处看到更便宜的。": "pt-x-1534-ex1",
    "你一个人行吗？": "pt-x-2175-ex1",
    "我很开心。": "pt-x-2738-ex1",
    "这就是市场价，不贵。": "pt-x-1535-ex1",
    "我可以帮你打电话。": "pt-x-2176-ex1",
    "我非常高兴。": "pt-x-2739-ex1",
    "这已经是最低了，我没赚你钱。": "pt-x-1536-ex1",
    "我帮你找了个人。": "pt-x-2177-ex1",
    "我特别兴奋。": "pt-x-2740-ex1",
    "这个不贵，很划算。": "pt-x-1537-ex1",
    "他也许能帮你。": "pt-x-2178-ex1",
    "我太紧张了。": "pt-x-2741-ex1",
    "很划算的，买吧。": "pt-x-1538-ex1",
    "我这就去帮你。": "pt-x-2179-ex1",
    "我放松多了。": "pt-x-2742-ex1",
    "质量很好的，你看这料子。": "pt-x-1539-ex1",
    "你先别动，我看看。": "pt-x-2180-ex1",
    "我有点累，先回去了。": "pt-x-2743-ex1",
    "这个很结实，能用好多年。": "pt-x-1540-ex1",
    "小心，别动！": "pt-x-2181-ex1",
    "今天玩得很开心。": "pt-x-2744-ex1",
    "这个是进口的，所以贵一点。": "pt-x-1541-ex1",
    "慢一点，别摔了。": "pt-x-2182-ex1",
    "今天真累啊。": "pt-x-2745-ex1",
    "这个是国产的，性价比高。": "pt-x-1542-ex1",
    "我来扶你。": "pt-x-2183-ex1",
    "今天真热啊。": "pt-x-2746-ex1",
    "我能试一下吗？": "pt-x-1543-ex1",
    "能站起来吗？": "pt-x-2184-ex1",
    "今天真冷啊。": "pt-x-2747-ex1",
    "这个能试用吗？": "pt-x-1544-ex1",
    "我扶你过去。": "pt-x-2185-ex1",
    "天气真舒服。": "pt-x-2748-ex1",
    "这个怎么用？给我演示一下。": "pt-x-1545-ex1",
    "请问你能讲慢一点吗？": "pt-x-2186-ex1",
    "空气真好。": "pt-x-2749-ex1",
    "能演示一下吗？我想看看效果。": "pt-x-1546-ex1",
    "请再重复一遍。": "pt-x-2187-ex1",
    "我心情好多了。": "pt-x-2750-ex1",
    "这个适合送人吗？有礼盒吗？": "pt-x-1547-ex1",
    "能帮我写下来吗？我怕忘了。": "pt-x-2188-ex1",
    "我有点感动想哭。": "pt-x-2751-ex1",
    "有礼盒吗？我要送人。": "pt-x-1548-ex1",
    "请写大一点。": "pt-x-2189-ex1",
    "别紧张，你可以的。": "pt-x-2752-ex1",
    "帮我写个贺卡吧，谢谢。": "pt-x-1549-ex1",
    "我看不清。": "pt-x-2190-ex1",
    "加油，你是最棒的！": "pt-x-2753-ex1",
    "买两件送一件吗？": "pt-x-1550-ex1",
    "我的眼睛不太好。": "pt-x-2191-ex1",
    "慢慢来，不着急。": "pt-x-2754-ex1",
    "这个活动到什么时候？": "pt-x-1551-ex1",
    "我看不懂。": "pt-x-2192-ex1",
    "先歇一会儿吧。": "pt-x-2755-ex1",
    "下次还有吗？": "pt-x-1552-ex1",
    "你写的我看不懂。": "pt-x-2193-ex1",
    "喝杯热水吧。": "pt-x-2756-ex1",
    "这个会降价吗？我等等再买。": "pt-x-1553-ex1",
    "说简单一点吧。": "pt-x-2194-ex1",
    "早点睡吧。": "pt-x-2757-ex1",
    "我先看看，一会儿回来。": "pt-x-1554-ex1",
    "用简单的中文说。": "pt-x-2195-ex1",
    "别熬夜了。": "pt-x-2758-ex1",
    "麻烦你给我留着，我一会儿回来买。": "pt-x-1555-ex1",
    "这个我知道。": "pt-x-2196-ex1",
    "好好休息。": "pt-x-2759-ex1",
    "这个能送货吗？送到家里。": "pt-x-1556-ex1",
    "我知道了，谢谢。": "pt-x-2197-ex1",
    "你辛苦了。": "pt-x-2760-ex1",
    "送货上门吗？": "pt-x-1557-ex1",
    "那麻烦你了。": "pt-x-2198-ex1",
    "真辛苦你了。": "pt-x-2761-ex1",
    "需要加运费吗？": "pt-x-1558-ex1",
    "多谢您的帮助。": "pt-x-2199-ex1",
    "谢谢你理解。": "pt-x-2762-ex1",
    "明天能到吗？": "pt-x-1559-ex1",
    "谢谢您，真的太感谢了。": "pt-x-2200-ex1",
    "谢谢你关心我。": "pt-x-2763-ex1",
    "我想买两箱。": "pt-x-1560-ex1",
    "请问这附近有房子出租吗？": "pt-y-1201-ex1",
    "你真贴心。": "pt-x-2764-ex1",
    "一箱多少钱？": "pt-x-1561-ex1",
    "你好，我想租一个一居室。": "pt-y-1202-ex1",
    "你对我真好。": "pt-x-2765-ex1",
    "帮我搬一下可以吗？谢谢。": "pt-x-1562-ex1",
    "请问两居室多少钱一个月？": "pt-y-1203-ex1",
    "我很想念你。": "pt-x-2766-ex1",
    "麻烦送到这个地址。": "pt-x-1563-ex1",
    "请问房租包括水电费吗？": "pt-y-1204-ex1",
    "我想你了。": "pt-x-2767-ex1",
    "请给我打个收据。": "pt-x-1564-ex1",
    "请问押金是多少，什么时候退？": "pt-y-1205-ex1",
    "你最近好吗？": "pt-x-2768-ex1",
    "这个能开发票吗？": "pt-x-1565-ex1",
    "合同上写的押一付三是什么意思？": "pt-y-1206-ex1",
    "我很开心跟你聊天。": "pt-x-2769-ex1",
    "我付现金，谢谢。": "pt-x-1566-ex1",
    "请问可以押一付一吗？": "pt-y-1207-ex1",
    "跟你说话很舒服。": "pt-x-2770-ex1",
    "我支付宝付，扫哪个码？": "pt-x-1567-ex1",
    "除了房租，一个月还要交多少？": "pt-y-1208-ex1",
    "你今天看起来不太开心。": "pt-x-2771-ex1",
    "我微信付了。": "pt-x-1568-ex1",
    "请问中介费怎么收？": "pt-y-1209-ex1",
    "你还好吧？": "pt-x-2772-ex1",
    "能分两次付吗？": "pt-x-1569-ex1",
    "请问可以通过中介找房吗？": "pt-y-1210-ex1",
    "怎么了？": "pt-x-2773-ex1",
    "能少点吗？我们是老顾客。": "pt-x-1570-ex1",
    "我不想找中介，我想自己找房。": "pt-y-1211-ex1",
    "到底出什么事了？": "pt-x-2774-ex1",
    "我们是第一次来，给个优惠吧。": "pt-x-1571-ex1",
    "房东您好，什么时候可以看房？": "pt-y-1212-ex1",
    "有什么心事吗？": "pt-x-2775-ex1",
    "谢谢，生意兴隆！": "pt-x-1572-ex1",
    "请问我今天下午可以看房吗？": "pt-y-1213-ex1",
    "想跟我说说吗？": "pt-x-2776-ex1",
    "祝您生意兴隆，下次再来。": "pt-x-1573-ex1",
    "请问这个房子采光怎么样？": "pt-y-1214-ex1",
    "说出来会好一点。": "pt-x-2777-ex1",
    "慢走，欢迎下次再来！": "pt-x-1574-ex1",
    "请问这栋楼有电梯吗？": "pt-y-1215-ex1",
    "我听着呢。": "pt-x-2778-ex1",
    "这个挺不错的，我买一个。": "pt-x-1575-ex1",
    "请问这个房子是几楼？": "pt-y-1216-ex1",
    "我懂你的感受。": "pt-x-2779-ex1",
    "就这个吧，谢谢。": "pt-x-1576-ex1",
    "请问这个房子朝向哪边？": "pt-y-1217-ex1",
    "别憋在心里。": "pt-x-2780-ex1",
    "我要两个，另一个送人。": "pt-x-1577-ex1",
    "请问卧室房间有多大？": "pt-y-1218-ex1",
    "我也有过这种感觉。": "pt-x-2781-ex1",
    "这个我要了，包起来吧。": "pt-x-1578-ex1",
    "请问这个房子有多大面积？": "pt-y-1219-ex1",
    "一切都会过去的。": "pt-x-2782-ex1",
    "帮我包起来吧，谢谢。": "pt-x-1579-ex1",
    "请问房子里有没有家具？": "pt-y-1220-ex1",
    "时间会治愈一切。": "pt-x-2783-ex1",
    "这个袋子结实吗？": "pt-x-1580-ex1",
    "请问房子里有冰箱和洗衣机吗？": "pt-y-1221-ex1",
    "想开一点。": "pt-x-2784-ex1",
    "不用袋子，放包里就行。": "pt-x-1581-ex1",
    "请问房间里的空调能用吗？": "pt-y-1222-ex1",
    "乐观点。": "pt-x-2785-ex1",
    "就是我手上这个。": "pt-x-1582-ex1",
    "请问热水器是好的吗？": "pt-y-1223-ex1",
    "别太在意。": "pt-x-2786-ex1",
    "这个有大的吗？": "pt-x-1583-ex1",
    "请问网络和宽带怎么算？": "pt-y-1224-ex1",
    "别想太多。": "pt-x-2787-ex1",
    "有大包装的吗？比较划算。": "pt-x-1584-ex1",
    "房东，房租能便宜一点吗？": "pt-y-1225-ex1",
    "放松，没事的。": "pt-x-2788-ex1",
    "有没有便宜的？": "pt-x-1585-ex1",
    "这个价格可以少一点吗？": "pt-y-1226-ex1",
    "相信一切都会好的。": "pt-x-2789-ex1",
    "有别的牌子吗？": "pt-x-1586-ex1",
    "请问需要签多长的合同？": "pt-y-1227-ex1",
    "我很感恩。": "pt-x-2790-ex1",
    "有更好一点的吗？": "pt-x-1587-ex1",
    "请问合同可以签一年吗？": "pt-y-1228-ex1",
    "我知足了。": "pt-x-2791-ex1",
    "这个是最贵的吗？": "pt-x-1588-ex1",
    "请问续租要提前说吗？": "pt-y-1229-ex1",
    "我很满足。": "pt-x-2792-ex1",
    "这个是最便宜的吗？": "pt-x-1589-ex1",
    "请问如果提前退租怎么办？": "pt-y-1230-ex1",
    "我很安静地待着。": "pt-x-2793-ex1",
    "我要这个牌子的。": "pt-x-1590-ex1",
    "如果违约，违约金是多少？": "pt-y-1231-ex1",
    "我很佩服你的勇气。": "pt-x-2794-ex1",
    "我一直用这个，挺好的。": "pt-x-1591-ex1",
    "请问这个房东人怎么样？": "pt-y-1232-ex1",
    "我真的好开心。": "pt-x-2795-ex1",
    "这个很好用，推荐给你。": "pt-x-1592-ex1",
    "请问房东住在附近吗？": "pt-y-1233-ex1",
    "我有点小紧张。": "pt-x-2796-ex1",
    "这个质量不错，不贵。": "pt-x-1593-ex1",
    "签约之前可以先看合同吗？": "pt-y-1234-ex1",
    "我感觉很放松。": "pt-x-2797-ex1",
    "这个也太便宜了吧！": "pt-x-1594-ex1",
    "请问哪些费用不包括在房租里？": "pt-y-1235-ex1",
    "我心情很复杂。": "pt-x-2798-ex1",
    "这么便宜，我多买点。": "pt-x-1595-ex1",
    "请问水电费怎么算？": "pt-y-1236-ex1",
    "我真没想到会这样。": "pt-x-2799-ex1",
    "今天打折吗？": "pt-x-1596-ex1",
    "请问煤气费谁付？": "pt-y-1237-ex1",
    "我有点失望。": "pt-x-2800-ex1",
    "打几折？": "pt-x-1597-ex1",
    "请问物业费谁付？": "pt-y-1238-ex1",
    "我喜欢你。": "pt-x-2801-ex1",
    "八折可以吗？": "pt-x-1598-ex1",
    "请问冬天的取暖费包括吗？": "pt-y-1239-ex1",
    "我喜欢你很久了。": "pt-x-2802-ex1",
    "我只有这么多钱，行吗？": "pt-x-1599-ex1",
    "请问这里可以养宠物吗？": "pt-y-1240-ex1",
    "我们在一起吧。": "pt-x-2803-ex1",
    "能少算点吗？就这些。": "pt-x-1600-ex1",
    "请问我平时可以经常做饭吗？": "pt-y-1241-ex1",
    "你做我女朋友吧。": "pt-x-2804-ex1",
    "请问开户需要带什么证件？": "pt-y-1101-ex1",
    "请问隔壁吵不吵？": "pt-y-1242-ex1",
    "你愿意做我的男朋友吗？": "pt-x-2805-ex1",
    "你好，我想开一个储蓄账户。": "pt-y-1102-ex1",
    "请问这一带晚上安静吗？": "pt-y-1243-ex1",
    "我答应你。": "pt-x-2806-ex1",
    "请问开卡需要本人来吗？": "pt-y-1103-ex1",
    "请问这个小区安全吗？": "pt-y-1244-ex1",
    "我想和你在一起。": "pt-x-2807-ex1",
    "请问办卡大概要多久？": "pt-y-1104-ex1",
    "请问小区有没有门卫？": "pt-y-1245-ex1",
    "我们可以试试吗？": "pt-x-2808-ex1",
    "请问这张卡有没有年费？": "pt-y-1105-ex1",
    "请问楼道里有监控吗？": "pt-y-1246-ex1",
    "我们做朋友吧。": "pt-x-2809-ex1",
    "请问跨行取款要手续费吗？": "pt-y-1106-ex1",
    "请问附近有地铁站吗？": "pt-y-1247-ex1",
    "我们还是做朋友吧。": "pt-x-2810-ex1",
    "你好，我想存一笔钱到账户里。": "pt-y-1107-ex1",
    "请问走到地铁站要多久？": "pt-y-1248-ex1",
    "你人很好，但我们不太合适。": "pt-x-2811-ex1",
    "你好，我想从这个账户取两千块。": "pt-y-1108-ex1",
    "请问附近有超市吗？": "pt-y-1249-ex1",
    "我现在还不想谈恋爱。": "pt-x-2812-ex1",
    "请问附近的取款机在哪里？": "pt-y-1109-ex1",
    "请问楼下有停车位吗？": "pt-y-1250-ex1",
    "对不起，我已经有喜欢的人了。": "pt-x-2813-ex1",
    "不好意思，取款机吞了我的卡。": "pt-y-1110-ex1",
    "请问可以停电动车吗？": "pt-y-1251-ex1",
    "你有男朋友吗？": "pt-x-2814-ex1",
    "你好，我想转账给一个朋友。": "pt-y-1111-ex1",
    "请问快递可以送到门口吗？": "pt-y-1252-ex1",
    "你有女朋友吗？": "pt-x-2815-ex1",
    "请问这笔转账多久能到？": "pt-y-1112-ex1",
    "请问这个房子有没有阳台？": "pt-y-1253-ex1",
    "你单身吗？": "pt-x-2816-ex1",
    "请问每天最多可以转多少额度？": "pt-y-1113-ex1",
    "请问可以在这里晒衣服吗？": "pt-y-1254-ex1",
    "我单身。": "pt-x-2817-ex1",
    "办理汇款请填一下这张单子。": "pt-y-1114-ex1",
    "请问厨房可以用吗？": "pt-y-1255-ex1",
    "我在谈恋爱。": "pt-x-2818-ex1",
    "请在下面这里签名。": "pt-y-1115-ex1",
    "请问卫生间是独立的吗？": "pt-y-1256-ex1",
    "我们订婚了。": "pt-x-2819-ex1",
    "请核对一下金额和账号。": "pt-y-1116-ex1",
    "请问几个人共用一个卫生间？": "pt-y-1257-ex1",
    "我们结婚了。": "pt-x-2820-ex1",
    "不好意思，我的银行卡密码忘记了。": "pt-y-1117-ex1",
    "请问这里是合租还是整租？": "pt-y-1258-ex1",
    "我们分手了。": "pt-x-2821-ex1",
    "我密码输错三次，卡被锁了。": "pt-y-1118-ex1",
    "请问室友是男生还是女生？": "pt-y-1259-ex1",
    "我们吵架了。": "pt-x-2822-ex1",
    "请问在这里可以重置密码吗？": "pt-y-1119-ex1",
    "请问室友是做什么工作的？": "pt-y-1260-ex1",
    "我们已经和好了。": "pt-x-2823-ex1",
    "你好，我想查一下卡里的余额。": "pt-y-1120-ex1",
    "请问室友作息规律吗？": "pt-y-1261-ex1",
    "宝宝，我想你了。": "pt-x-2824-ex1",
    "你好，请帮我打一份近三个月的流水。": "pt-y-1121-ex1",
    "请问可以带朋友回来吗？": "pt-y-1262-ex1",
    "你想我吗？": "pt-x-2825-ex1",
    "我的银行卡不见了，怎么办？": "pt-y-1122-ex1",
    "请问房间里可以抽烟吗？": "pt-y-1263-ex1",
    "我每天都想着你。": "pt-x-2826-ex1",
    "请问这张卡可以马上挂失吗？": "pt-y-1123-ex1",
    "请问水电费是预付还是后付？": "pt-y-1264-ex1",
    "你是我最喜欢的人。": "pt-x-2827-ex1",
    "请问补办一张卡要多久？": "pt-y-1124-ex1",
    "请问房租什么时候交？": "pt-y-1265-ex1",
    "你对我很重要。": "pt-x-2828-ex1",
    "你好，我想换点人民币。": "pt-y-1125-ex1",
    "请问每个月几号交房租？": "pt-y-1266-ex1",
    "我只喜欢你一个。": "pt-x-2829-ex1",
    "请问今天美元的汇率是多少？": "pt-y-1126-ex1",
    "请问这个月晚交几天可以吗？": "pt-y-1267-ex1",
    "你笑起来真好看。": "pt-x-2830-ex1",
    "请问换外币需要带护照吗？": "pt-y-1127-ex1",
    "请问退房的时候押金什么时候退？": "pt-y-1268-ex1",
    "你的眼睛很漂亮。": "pt-x-2831-ex1",
    "麻烦帮我换一些小面额的现金。": "pt-y-1128-ex1",
    "请问退房的时候要检查什么？": "pt-y-1269-ex1",
    "你今天的发型很好看。": "pt-x-2832-ex1",
    "存完钱以后请给我一张收据。": "pt-y-1129-ex1",
    "请问需要提前多久通知退房？": "pt-y-1270-ex1",
    "你穿这个颜色很适合。": "pt-x-2833-ex1",
    "办签证需要打印存款证明。": "pt-y-1130-ex1",
    "请问这是不是合法房源？": "pt-y-1271-ex1",
    "你好可爱。": "pt-x-2834-ex1",
    "请问这张卡的还款日是每月几号？": "pt-y-1131-ex1",
    "请问租这里能办居住证吗？": "pt-y-1272-ex1",
    "你好帅。": "pt-x-2835-ex1",
    "请问房贷可以提前还一部分吗？": "pt-y-1132-ex1",
    "请问合同上要写哪些内容？": "pt-y-1273-ex1",
    "你好漂亮。": "pt-x-2836-ex1",
    "请问分六期有手续费吗？": "pt-y-1133-ex1",
    "签完字后请把合同给我一份。": "pt-y-1274-ex1",
    "你怎么这么温柔。": "pt-x-2837-ex1",
    "你好，我想在这里办一张信用卡。": "pt-y-1134-ex1",
    "押金条请保管好，退房要用。": "pt-y-1275-ex1",
    "你真的很体贴。": "pt-x-2838-ex1",
    "申请信用卡需要提供什么材料？": "pt-y-1135-ex1",
    "请问钥匙有几把？": "pt-y-1276-ex1",
    "你真是个好女孩。": "pt-x-2839-ex1",
    "请问我的信用卡额度能提高吗？": "pt-y-1136-ex1",
    "请问门禁卡怎么办？": "pt-y-1277-ex1",
    "你真是个好男人。": "pt-x-2840-ex1",
    "请问这笔扣款是什么费用？": "pt-y-1137-ex1",
    "请问水电表在哪里？": "pt-y-1278-ex1",
    "我们第一次见面是什么时候？": "pt-x-2841-ex1",
    "我没有买东西，为什么卡被扣款了？": "pt-y-1138-ex1",
    "请问一般怎么交电费？": "pt-y-1279-ex1",
    "你还记得我们第一次约会吗？": "pt-x-2842-ex1",
    "不好意思，我想取消刚才这笔转账。": "pt-y-1139-ex1",
    "请问停电了怎么办？": "pt-y-1280-ex1",
    "我们的纪念日是哪天？": "pt-x-2843-ex1",
    "我转出去的钱怎么还没有到账？": "pt-y-1140-ex1",
    "请问今天怎么停水了？": "pt-y-1281-ex1",
    "明天是我们认识一周年。": "pt-x-2844-ex1",
    "不好意思，账号我写错了。": "pt-y-1141-ex1",
    "房东您好，水管漏水了。": "pt-y-1282-ex1",
    "纪念日快乐！": "pt-x-2845-ex1",
    "我汇的钱被退回了，怎么回事？": "pt-y-1142-ex1",
    "不好意思，马桶堵了。": "pt-y-1283-ex1",
    "情人节快乐！": "pt-x-2846-ex1",
    "请问可以在这里交水电费吗？": "pt-y-1143-ex1",
    "客厅的灯坏了，能来修吗？": "pt-y-1284-ex1",
    "私教课多少钱一节？": "sv6-gym-36",
    "可以试一节吗？": "sv6-gym-37",
    "请帮我制定一个计划。": "sv6-gym-38",
    "我想减肥。": "sv6-gym-39",
    "我想增肌。": "sv6-gym-40",
    "我一周能来三次。": "sv6-gym-41",
    "每次练多久合适？": "sv6-gym-42",
    "先热身十分钟。": "sv6-gym-43",
    "做完要拉伸。": "sv6-gym-44",
    "我的膝盖不太好。": "sv6-gym-45",
    "有对膝盖压力小的动作吗？": "sv6-gym-46",
    "请教练帮我看看动作。": "sv6-gym-47",
    "这个动作做标准了吗？": "sv6-gym-48",
    "我做得对不对？": "sv6-gym-49",
    "呼吸怎么配合？": "sv6-gym-50",
    "要用多重的重量？": "sv6-gym-51",
    "这个太重了。": "sv6-gym-52",
    "换个轻一点的。": "sv6-gym-53",
    "我做不动了。": "sv6-gym-54",
    "再来一组。": "sv6-gym-55",
    "休息一分钟。": "sv6-gym-56",
    "还有几组？": "sv6-gym-57",
    "我有点喘。": "sv6-gym-58",
    "我出汗太多了。": "sv6-gym-59",
    "有水吗？": "sv6-gym-60",
    "饮水机在哪里？": "sv6-gym-61",
    "有卖运动饮料吗？": "sv6-gym-62",
    "我忘了带毛巾。": "sv6-gym-63",
    "可以借我一条吗？": "sv6-gym-64",
    "我手机没电了。": "sv6-gym-65",
    "有充电的地方吗？": "sv6-gym-66",
    "这里可以听音乐吗？": "sv6-gym-67",
    "请戴上耳机。": "sv6-gym-68",
    "可以帮我调一下器械吗？": "sv6-gym-69",
    "器械怎么用？": "sv6-gym-70",
    "这个按钮是干嘛的？": "sv6-gym-71",
    "我想测一下体脂。": "sv6-gym-72",
    "有体重秤吗？": "sv6-gym-73",
    "我瘦了两公斤。": "sv6-gym-74",
    "我重了一公斤。": "sv6-gym-75",
    "今天不想练了。": "sv6-gym-76",
    "我今天很累。": "sv6-gym-77",
    "明天再来吧。": "sv6-gym-78",
    "我脖子有点酸。": "sv6-gym-79",
    "我想去泡澡。": "sv6-gym-80",
    "有桑拿吗？": "sv6-gym-81",
    "有游泳池吗？": "sv6-gym-82",
    "游泳馆几点开？": "sv6-gym-83",
    "我游了半小时。": "sv6-gym-84",
    "有跳绳吗？": "sv6-gym-85",
    "有拳击课吗？": "sv6-gym-86",
    "有舞蹈课吗？": "sv6-gym-87",
    "有瑜伽教练吗？": "sv6-gym-88",
    "教练几点在？": "sv6-gym-89",
    "我想取消今天的课。": "sv6-gym-90",
    "可以改时间吗？": "sv6-gym-91",
    "下次课是几点？": "sv6-gym-92",
    "需要带身份证吗？": "sv6-gym-93",
    "这里是刷卡进场的吗？": "sv6-gym-94",
    "我的卡好像消磁了。": "sv6-gym-95",
    "可以帮我查一下次数吗？": "sv6-gym-96",
    "还能用几次？": "sv6-gym-97",
    "我要续卡。": "sv6-gym-98",
    "谢谢教练今天的指导。": "sv6-gym-99",
    "运动完真舒服。": "sv6-gym-100",
    "我想开通手机银行，怎么办理？": "pt-y-1144-ex1",
    "房间的空调不制冷了。": "pt-y-1285-ex1",
    "520快乐！": "pt-x-2847-ex1",
    "我忘记登录密码了，怎么办？": "pt-y-1145-ex1",
    "不好意思，今天热水没有了。": "pt-y-1286-ex1",
    "我给你买了礼物。": "pt-x-2848-ex1",
    "请问这个应用怎么绑定银行卡？": "pt-y-1146-ex1",
    "这个事可以找物业吗？": "pt-y-1287-ex1",
    "这是送给你的。": "pt-x-2849-ex1",
    "请问到账会发短信通知吗？": "pt-y-1147-ex1",
    "请问房东电话是多少？": "pt-y-1288-ex1",
    "喜欢吗？": "pt-x-2850-ex1",
    "你好，我想开一张存款证明。": "pt-y-1148-ex1",
    "请问我什么时候能搬进来？": "pt-y-1289-ex1",
    "我很喜欢，谢谢你！": "pt-x-2851-ex1",
    "定期存款提前取款会损失利息吗？": "pt-y-1149-ex1",
    "请问搬家需要交钱吗？": "pt-y-1290-ex1",
    "你太有心了。": "pt-x-2852-ex1",
    "请问定期和活期有什么区别？": "pt-y-1150-ex1",
    "签合同前需要交押金吗？": "pt-y-1291-ex1",
    "我请你吃饭吧。": "pt-x-2853-ex1",
    "请问存定期和活期哪个利息高一点？": "pt-y-1151-ex1",
    "请问房租可以月付吗？": "pt-y-1292-ex1",
    "你周末有空吗？我想约你。": "pt-x-2854-ex1",
    "这笔定期到期后我要续存一年。": "pt-y-1152-ex1",
    "请问可以按季度付房租吗？": "pt-y-1293-ex1",
    "我想约你去看电影。": "pt-x-2855-ex1",
    "请问可以代别人取款吗？": "pt-y-1153-ex1",
    "请问如果住不到一年可以转租吗？": "pt-y-1294-ex1",
    "你想吃点什么？": "pt-x-2856-ex1",
    "取款需要出示身份证吗？": "pt-y-1154-ex1",
    "您好，我是留学生，可以租吗？": "pt-y-1295-ex1",
    "你想去哪儿？": "pt-x-2857-ex1",
    "你好，这是我的护照和银行卡。": "pt-y-1155-ex1",
    "租房需要什么证件？": "pt-y-1296-ex1",
    "我来接你。": "pt-x-2858-ex1",
    "请问这张卡的开户行是哪家？": "pt-y-1156-ex1",
    "确定以后请把地址发给我。": "pt-y-1297-ex1",
    "到家了吗？": "pt-x-2859-ex1",
    "你好，我想把这张卡销户。": "pt-y-1157-ex1",
    "交了押金能给我一张收据吗？": "pt-y-1298-ex1",
    "回家的路上小心，到了告诉我。": "pt-x-2860-ex1",
    "请问销户要收钱吗？": "pt-y-1158-ex1",
    "请问这个房子什么时候空出来？": "pt-y-1299-ex1",
    "到家给我发个消息。": "pt-x-2861-ex1",
    "请问这里可以换零钱吗？": "pt-y-1159-ex1",
    "看了几次，我很满意，想定下来。": "pt-y-1300-ex1",
    "和你在一起，今天过得很开心。": "pt-x-2862-ex1",
    "麻烦请给我换十张一百的。": "pt-y-1160-ex1",
    "计划去旅行，我要办签证。": "pt-y-1701-ex1",
    "下次我们再一起出来吧。": "pt-x-2863-ex1",
    "你好，我想买一份理财产品。": "pt-y-1161-ex1",
    "第一次办，需要准备哪些材料？": "pt-y-1702-ex1",
    "跟你在一起时间过得真快。": "pt-x-2864-ex1",
    "请问这个理财产品的风险大吗？": "pt-y-1162-ex1",
    "请问申请表在哪里填？": "pt-y-1703-ex1",
    "跟你聊天真开心。": "pt-x-2865-ex1",
    "请问这个产品多久可以赎回？": "pt-y-1163-ex1",
    "不太明白，这里怎么填？": "pt-y-1704-ex1",
    "我们不合适。": "pt-x-2866-ex1",
    "请问这个产品保本吗？": "pt-y-1164-ex1",
    "表格全是英文，我不会写英文。": "pt-y-1705-ex1",
    "我觉得我们不合适。": "pt-x-2867-ex1",
    "请问这个产品的收益是怎么算的？": "pt-y-1165-ex1",
    "怕填错，可以帮我看看表格吗？": "pt-y-1706-ex1",
    "我们冷静一下吧。": "pt-x-2868-ex1",
    "我想明天预约取一笔现金，可以吗？": "pt-y-1166-ex1",
    "请问照片要几寸的？": "pt-y-1707-ex1",
    "我们还有可能吗？": "pt-x-2869-ex1",
    "请问取大额现金要预约吗？": "pt-y-1167-ex1",
    "请问需要几张照片？": "pt-y-1708-ex1",
    "我需要时间想一想。": "pt-x-2870-ex1",
    "请问这笔钱的来源是什么？这笔钱是工资收入。": "pt-y-1168-ex1",
    "你好，这是护照原件。": "pt-y-1709-ex1",
    "给我一点时间。": "pt-x-2871-ex1",
    "你好，请帮我查一下开户记录。": "pt-y-1169-ex1",
    "按要求，这是护照复印件。": "pt-y-1710-ex1",
    "对不起，让你伤心了。": "pt-x-2872-ex1",
    "不好意思，我的手机号换了，要更新一下。": "pt-y-1170-ex1",
    "请问我的护照有效期还有多久？": "pt-y-1711-ex1",
    "别哭了，我在呢。": "pt-x-2873-ex1",
    "请问需要重新绑定手机号吗？": "pt-y-1171-ex1",
    "下个月，我的护照快到期了。": "pt-y-1712-ex1",
    "我错了，原谅我吧。": "pt-x-2874-ex1",
    "不好意思，验证码没收到，能再发一次吗？": "pt-y-1172-ex1",
    "请问去哪里换护照？": "pt-y-1713-ex1",
    "我保证下次不会了。": "pt-x-2875-ex1",
    "办完以后请把回执给我。": "pt-y-1173-ex1",
    "去办证大厅需要预约吗？": "pt-y-1714-ex1",
    "我一直相信你。": "pt-x-2876-ex1",
    "第一次存钱，我要存定期还是活期？": "pt-y-1174-ex1",
    "办理这项业务要交多少钱？": "pt-y-1715-ex1",
    "我等你。": "pt-x-2877-ex1",
    "请问这笔存款的利息怎么算？": "pt-y-1175-ex1",
    "请问窗口可以刷卡吗？": "pt-y-1716-ex1",
    "我会一直陪着你。": "pt-x-2878-ex1",
    "请问到期以后可以自动转存吗？": "pt-y-1176-ex1",
    "请问多久能办好？": "pt-y-1717-ex1",
    "不管发生什么，我都在。": "pt-x-2879-ex1",
    "请帮我关掉短信提醒，可以吗？": "pt-y-1177-ex1",
    "下周就要出发，可以加急吗？": "pt-y-1718-ex1",
    "你不是一个人。": "pt-x-2880-ex1",
    "我的银行卡过期了，怎么换新卡？": "pt-y-1178-ex1",
    "请问加急要加钱吗？": "pt-y-1719-ex1",
    "我支持你的决定。": "pt-x-2881-ex1",
    "请问新卡什么时候能拿到？": "pt-y-1179-ex1",
    "请问签证大概多久下来？": "pt-y-1720-ex1",
    "我们商量一下吧。": "pt-x-2882-ex1",
    "请问可以把钱转到国外的账户吗？": "pt-y-1180-ex1",
    "出发日期定了，我买好了机票。": "pt-y-1721-ex1",
    "你觉得呢？": "pt-x-2883-ex1",
    "请问跨境汇款要多久才能到？": "pt-y-1181-ex1",
    "住宿也安排了，我订了酒店。": "pt-y-1722-ex1",
    "你说了算。": "pt-x-2884-ex1",
    "请问这笔业务的手续费是多少？": "pt-y-1182-ex1",
    "请问酒店订单要打印吗？": "pt-y-1723-ex1",
    "听你的。": "pt-x-2885-ex1",
    "请问这里可以用手机支付吗？": "pt-y-1183-ex1",
    "办签证要用，我需要行程单。": "pt-y-1724-ex1",
    "我想跟你一起去看海。": "pt-x-2886-ex1",
    "请问这里可以开电子发票吗？": "pt-y-1184-ex1",
    "请问需要银行流水吗？": "pt-y-1725-ex1",
    "以后我们买个房子吧。": "pt-x-2887-ex1",
    "请帮我核对一下名字有没有写错。": "pt-y-1185-ex1",
    "请问需要存款证明吗？": "pt-y-1726-ex1",
    "将来你想做什么？": "pt-x-2888-ex1",
    "你好，这是我本人的身份证。": "pt-y-1186-ex1",
    "出发前，我办了旅游保险。": "pt-y-1727-ex1",
    "我们一起去旅行吧。": "pt-x-2889-ex1",
    "我的卡没法用了，请问还有别的办法吗？": "pt-y-1187-ex1",
    "入境卡上写，我是来旅游的。": "pt-y-1728-ex1",
    "我想带你去见我的父母。": "pt-x-2890-ex1",
    "这笔扣款我不清楚，我想投诉。": "pt-y-1188-ex1",
    "这次只待三天，我是来出差的。": "pt-y-1729-ex1",
    "我爸妈很喜欢你。": "pt-x-2891-ex1",
    "麻烦帮我查一下这个月的扣款明细。": "pt-y-1189-ex1",
    "学校在市中心，我是来留学的。": "pt-y-1730-ex1",
    "你见了我家人了吗？": "pt-x-2892-ex1",
    "请问这笔钱是转给谁的？": "pt-y-1190-ex1",
    "亲戚住在这里，我是来探亲的。": "pt-y-1731-ex1",
    "我们什么时候把婚期定下来？": "pt-x-2893-ex1",
    "请问能查到三年前的转账记录吗？": "pt-y-1191-ex1",
    "已经入职了，我在这里工作。": "pt-y-1732-ex1",
    "彩礼的事我们再商量一下。": "pt-x-2894-ex1",
    "这张银行卡只能本人使用，不能借给别人。": "pt-y-1192-ex1",
    "公司开的，这是我的工作证明。": "pt-y-1733-ex1",
    "你说的我都记着呢。": "pt-x-2895-ex1",
    "银行卡密码请不要告诉别人。": "pt-y-1193-ex1",
    "刚收到，这是学校的录取通知书。": "pt-y-1734-ex1",
    "你今天怎么这么好看？": "pt-x-2896-ex1",
    "银行大厅提醒大家注意防范电信诈骗。": "pt-y-1194-ex1",
    "办签证用，学校给我开了在读证明。": "pt-y-1735-ex1",
    "你是不是吃醋了？": "pt-x-2897-ex1",
    "收到陌生链接千万不要点。": "pt-y-1195-ex1",
    "长期住，我需要办居留许可。": "pt-y-1736-ex1",
    "我才没有吃醋。": "pt-x-2898-ex1",
    "我的身份证信息变了，想更新一下。": "pt-y-1196-ex1",
    "请问居住证在哪里办？": "pt-y-1737-ex1",
    "你生气了吗？": "pt-x-2899-ex1",
    "请问银行几点下班？": "pt-y-1197-ex1",
    "租的房子，需要房东的证明吗？": "pt-y-1738-ex1",
    "我没有生气，只是有点难过。": "pt-x-2900-ex1",
    "请问你们周末的营业时间是几点到几点？": "pt-y-1198-ex1",
    "住址证明用，这是租房合同。": "pt-y-1739-ex1",
    "别生气了，好不好？": "pt-x-2901-ex1",
    "谢谢您帮我办理这些业务。": "pt-y-1199-ex1",
    "这份文件，请帮我复印一份。": "pt-y-1740-ex1",
    "我不理你了。": "pt-x-2902-ex1",
    "请问附近有哪些网点可以办理？": "pt-y-1200-ex1",
    "想复印，请问复印机在哪里？": "pt-y-1741-ex1",
    "你真的不理我了吗？": "pt-x-2903-ex1",
    "请问挂号的窗口在哪里？": "pt-y-1301-ex1",
    "请问这里复印多少钱一张？": "pt-y-1742-ex1",
    "我错了，我改。": "pt-x-2904-ex1",
    "你好，我想挂内科。": "pt-y-1302-ex1",
    "英文文件，需要翻译成中文吗？": "pt-y-1743-ex1",
    "你真是越来越可爱了。": "pt-x-2905-ex1",
    "请问可以网上预约挂号吗？": "pt-y-1303-ex1",
    "正规翻译件，找谁翻译？": "pt-y-1744-ex1",
    "我们还是需要多沟通。": "pt-x-2906-ex1",
    "请问今天还有号吗？": "pt-y-1304-ex1",
    "请问翻译件要盖章吗？": "pt-y-1745-ex1",
    "有什么话你就直说。": "pt-x-2907-ex1",
    "请问今天还有专家号吗？": "pt-y-1305-ex1",
    "确认无误，请在这里签名。": "pt-y-1746-ex1",
    "我们坐下来好好谈谈吧。": "pt-x-2908-ex1",
    "我肚子疼得厉害，我要挂急诊。": "pt-y-1306-ex1",
    "签完字，请按手印。": "pt-y-1747-ex1",
    "我觉得你想太多了。": "pt-x-2909-ex1",
    "你好，请问哪里不舒服？": "pt-y-1307-ex1",
    "下面一栏，请填上联系电话。": "pt-y-1748-ex1",
    "你误会我了。": "pt-x-2910-ex1",
    "医生，我头疼得厉害。": "pt-y-1308-ex1",
    "最后一行，请写上住址。": "pt-y-1749-ex1",
    "我不是那个意思。": "pt-x-2911-ex1",
    "我从昨晚开始发烧了。": "pt-y-1309-ex1",
    "护照上的名字，我的名字拼写有误。": "pt-y-1750-ex1",
    "你听我解释。": "pt-x-2912-ex1",
    "请问烧到多少度？": "pt-y-1310-ex1",
    "搬家以后，我改了住址。": "pt-y-1751-ex1",
    "我们先不说了，都冷静一下。": "pt-x-2913-ex1",
    "我咳嗽两天了，还有一点痰。": "pt-y-1311-ex1",
    "单位要，我需要一份证明。": "pt-y-1752-ex1",
    "这件事我们以后再说。": "pt-x-2914-ex1",
    "我喉咙疼，喝水都难受。": "pt-y-1312-ex1",
    "盖章了，这个证明有效吗？": "pt-y-1753-ex1",
    "你开心就好。": "pt-x-2915-ex1",
    "我今天早上有点恶心。": "pt-y-1313-ex1",
    "整个流程需要多长时间？": "pt-y-1754-ex1",
    "我希望你每天都开心。": "pt-x-2916-ex1",
    "医生，我肚子疼得直冒汗。": "pt-y-1314-ex1",
    "办完了，我什么时候能拿到？": "pt-y-1755-ex1",
    "你的事就是我的事。": "pt-x-2917-ex1",
    "我从昨天开始拉肚子。": "pt-y-1315-ex1",
    "我不想再跑一趟，可以邮寄给我吗？": "pt-y-1756-ex1",
    "我会照顾你一辈子的。": "pt-x-2918-ex1",
    "一站起来我就头晕。": "pt-y-1316-ex1",
    "请寄到我的地址。": "pt-y-1757-ex1",
    "我养你啊。": "pt-x-2919-ex1",
    "我吃了海鲜之后过敏了。": "pt-y-1317-ex1",
    "银行要求，我需要公证文件。": "pt-y-1758-ex1",
    "你不用太辛苦，有我在。": "pt-x-2920-ex1",
    "医生，我对青霉素过敏。": "pt-y-1318-ex1",
    "请问公证费是多少？": "pt-y-1759-ex1",
    "我们一起努力吧。": "pt-x-2921-ex1",
    "体检的时候说我血压有点高。": "pt-y-1319-ex1",
    "交完费，请给我收据。": "pt-y-1760-ex1",
    "我想跟你过一辈子。": "pt-x-2922-ex1",
    "我有糖尿病，一直在吃药。": "pt-y-1320-ex1",
    "公司报销用，我需要开发票。": "pt-y-1761-ex1",
    "你是我的唯一。": "pt-x-2923-ex1",
    "医生，我怀孕三个月了。": "pt-y-1321-ex1",
    "不想排队，可以网上办理吗？": "pt-y-1762-ex1",
    "我从来没有这么喜欢过一个人。": "pt-x-2924-ex1",
    "明天抽血检查需要空腹吗？": "pt-y-1322-ex1",
    "第一次用，网上怎么预约？": "pt-y-1763-ex1",
    "你是我的小天使。": "pt-x-2925-ex1",
    "请问抽血前可以喝水吗？": "pt-y-1323-ex1",
    "收到短信了，我预约成功了。": "pt-y-1764-ex1",
    "你是我的宝贝。": "pt-x-2926-ex1",
    "好的，请去三楼化验。": "pt-y-1324-ex1",
    "短信里没写清楚，我的预约是几点？": "pt-y-1765-ex1",
    "亲爱的，我爱你。": "pt-x-2927-ex1",
    "请问化验结果什么时候出来？": "pt-y-1325-ex1",
    "路上堵车了，我迟到了怎么办？": "pt-y-1766-ex1",
    "我爱你。": "pt-x-2928-ex1",
    "请问拍个片子要多少钱？": "pt-y-1326-ex1",
    "临时有事，可以改期吗？": "pt-y-1767-ex1",
    "我也爱你。": "pt-x-2929-ex1",
    "医生，我还需要做检查吗？": "pt-y-1327-ex1",
    "今天去不了，我要取消预约。": "pt-y-1768-ex1",
    "我真的很爱你。": "pt-x-2930-ex1",
    "医生，请问我哪里有问题？": "pt-y-1328-ex1",
    "进门以后，取号机在哪里？": "pt-y-1769-ex1",
    "你最近瘦了。": "pt-x-2931-ex1",
    "请问我只是感冒吗？": "pt-y-1329-ex1",
    "请问我该去几号窗口？": "pt-y-1770-ex1",
    "你今天真帅。": "pt-x-2932-ex1",
    "医生，这个病严重吗？": "pt-y-1330-ex1",
    "工作人员说请到三号窗口。": "pt-y-1771-ex1",
    "你越来越漂亮了。": "pt-x-2933-ex1",
    "请问我这种情况需要住院吗？": "pt-y-1331-ex1",
    "现在过去，排队的人多吗？": "pt-y-1772-ex1",
    "你笑起来真甜。": "pt-x-2934-ex1",
    "医生，我需要打针吗？": "pt-y-1332-ex1",
    "前面还有二十个人，大概要等多久？": "pt-y-1773-ex1",
    "你的笑容很治愈。": "pt-x-2935-ex1",
    "请问打针疼吗？": "pt-y-1333-ex1",
    "材料有点多，我需要填几张表？": "pt-y-1774-ex1",
    "你的声音真好听。": "pt-x-2936-ex1",
    "医生，我是吃药还是打针？": "pt-y-1334-ex1",
    "不好意思，这张表填错了。": "pt-y-1775-ex1",
    "你说话真温柔。": "pt-x-2937-ex1",
    "请问这个药一天吃几次？": "pt-y-1335-ex1",
    "写坏了，可以重新拿一张吗？": "pt-y-1776-ex1",
    "你是我见过最温柔的人。": "pt-x-2938-ex1",
    "请问这个药怎么吃？": "pt-y-1336-ex1",
    "除了这些，还有什么要交的？": "pt-y-1777-ex1",
    "你真的很会照顾人。": "pt-x-2939-ex1",
    "这个药是饭后吃还是饭前吃？": "pt-y-1337-ex1",
    "您看一下，材料都齐了吗？": "pt-y-1778-ex1",
    "你真的很会做饭。": "pt-x-2940-ex1",
    "请问这个药一次吃几片？": "pt-y-1338-ex1",
    "窗口说还差一份材料。": "pt-y-1779-ex1",
    "你做的饭真好吃。": "pt-x-2941-ex1",
    "请问这个药有副作用吗？": "pt-y-1339-ex1",
    "今天没带，我明天补交。": "pt-y-1780-ex1",
    "我真是越来越喜欢你了。": "pt-x-2942-ex1",
    "这个药可以和其他药一起吃吗？": "pt-y-1340-ex1",
    "核验身份，这是我的身份证。": "pt-y-1781-ex1",
    "你有没有想我？": "pt-x-2943-ex1",
    "请问这药孕妇能吃吗？": "pt-y-1341-ex1",
    "下个月，我的身份证快过期了。": "pt-y-1782-ex1",
    "我每天都想见到你。": "pt-x-2944-ex1",
    "这个药有儿童版吗？": "pt-y-1342-ex1",
    "来不及补办，我要办临时身份证。": "pt-y-1783-ex1",
    "我想马上见到你。": "pt-x-2945-ex1",
    "医生，请给我开三天的药。": "pt-y-1343-ex1",
    "本人来不了，可以代办吗？": "pt-y-1784-ex1",
    "你今天干什么了？": "pt-x-2946-ex1",
    "医生，请帮我开一张处方。": "pt-y-1344-ex1",
    "房子买卖，我要办理过户。": "pt-y-1785-ex1",
    "你今天累不累？": "pt-x-2947-ex1",
    "请问医院里的药店在哪里？": "pt-y-1345-ex1",
    "请问需要双方到场吗？": "pt-y-1786-ex1",
    "你吃饭了吗？": "pt-x-2948-ex1",
    "请问这个药有货吗？": "pt-y-1346-ex1",
    "房产登记，请带上结婚证。": "pt-y-1787-ex1",
    "别忘了吃饭。": "pt-x-2949-ex1",
    "请问有便宜一点的药吗？": "pt-y-1347-ex1",
    "给孩子办证，请带上出生证明。": "pt-y-1788-ex1",
    "早点休息，别熬夜。": "pt-x-2950-ex1",
    "请问这个药能报销吗？": "pt-y-1348-ex1",
    "出生一个月内，我要给孩子上户口。": "pt-y-1789-ex1",
    "注意身体。": "pt-x-2951-ex1",
    "护士，请帮我量一下体温。": "pt-y-1349-ex1",
    "请问户口本带来了吗？": "pt-y-1790-ex1",
    "你想吃点什么，我给你买。": "pt-x-2952-ex1",
    "请帮我量一下血压。": "pt-y-1350-ex1",
    "搬到新城市，我要迁户口。": "pt-y-1791-ex1",
    "想吃什么就跟我说。": "pt-x-2953-ex1",
    "医生，我需要输液吗？": "pt-y-1351-ex1",
    "从留学开始，我在中国住了三年。": "pt-y-1792-ex1",
    "我带你去一个好地方。": "pt-x-2954-ex1",
    "请问输液要多久？": "pt-y-1352-ex1",
    "对不起，我的签证到期了。": "pt-y-1793-ex1",
    "这个地方你一定会喜欢。": "pt-x-2955-ex1",
    "护士，我有点怕针。": "pt-y-1353-ex1",
    "还想多待一段，需要延期怎么办？": "pt-y-1794-ex1",
    "我们一起去逛街吧。": "pt-x-2956-ex1",
    "打针的时候请轻一点。": "pt-y-1354-ex1",
    "工作人员提醒延期要提前申请。": "pt-y-1795-ex1",
    "我们去看电影吧。": "pt-x-2957-ex1",
    "按压这里疼吗？": "pt-y-1355-ex1",
    "被提醒才知道，我违反了规定。": "pt-y-1796-ex1",
    "你等我看完这集。": "pt-x-2959-ex1",
    "医生，我是第一次来这家医院。": "pt-y-1356-ex1",
    "情况有点复杂，我需要律师帮助。": "pt-y-1797-ex1",
    "我先走了，明天见。": "pt-x-2960-ex1",
    "你好，我的医保卡在这里。": "pt-y-1357-ex1",
    "东西被偷了，我要报警。": "pt-y-1798-ex1",
    "晚安，想你。": "pt-x-2961-ex1",
    "请问挂号可以刷卡吗？": "pt-y-1358-ex1",
    "钱包被偷，我的证件丢了。": "pt-y-1799-ex1",
    "我到家了，放心。": "pt-x-2962-ex1",
    "请问这里可以手机支付吗？": "pt-y-1359-ex1",
    "手续顺利，我已经办好了。": "pt-y-1800-ex1",
    "你今天真美。": "pt-x-2963-ex1",
    "交完费请给我发票。": "pt-y-1360-ex1",
    "这次想自驾游，我想租一辆车。": "pt-y-1801-ex1",
    "你今天真精神。": "pt-x-2964-ex1",
    "请问复诊还要挂号吗？": "pt-y-1361-ex1",
    "请问租车多少钱一天？": "pt-y-1802-ex1",
    "你穿这身真好看。": "pt-x-2965-ex1",
    "医生，下次复诊是什么时候？": "pt-y-1362-ex1",
    "租车需要什么证件？": "pt-y-1803-ex1",
    "你的新发型很适合你。": "pt-x-2966-ex1",
    "你好，请问洗手间怎么走？": "pt-y-1363-ex1",
    "请问可以用中国的驾照吗？": "pt-y-1804-ex1",
    "你的笑容真好看。": "pt-x-2967-ex1",
    "请问电梯在哪边？": "pt-y-1364-ex1",
    "请问需要国际驾照吗？": "pt-y-1805-ex1",
    "你的眼睛真亮。": "pt-x-2968-ex1",
    "我找不到三号诊室，请问在哪里？": "pt-y-1365-ex1",
    "租车的话保险包括吗？": "pt-y-1806-ex1",
    "你的手真暖和。": "pt-x-2969-ex1",
    "请问这是三号诊室吗？": "pt-y-1366-ex1",
    "请问要交押金吗？": "pt-y-1807-ex1",
    "有你在真好。": "pt-x-2970-ex1",
    "请在这里等一下，医生马上来。": "pt-y-1367-ex1",
    "我们从这里开到海边，可以异地还车吗？": "pt-y-1808-ex1",
    "我真的很幸运。": "pt-x-2971-ex1",
    "请问叫到我的号了吗？": "pt-y-1368-ex1",
    "取车的时候油是满的吗？": "pt-y-1809-ex1",
    "遇见你真好。": "pt-x-2972-ex1",
    "不好意思，我迟到了一会儿，还能看吗？": "pt-y-1369-ex1",
    "我开不惯手动，这是自动挡吗？": "pt-y-1810-ex1",
    "我从来没有这么开心过。": "pt-x-2973-ex1",
    "不好意思，我忘了带病历。": "pt-y-1370-ex1",
    "能换一辆吗？我开手动挡不太熟。": "pt-y-1811-ex1",
    "你让我很开心。": "pt-x-2974-ex1",
    "医生，可以帮我开个病假条吗？": "pt-y-1371-ex1",
    "请问可以带导航吗？": "pt-y-1812-ex1",
    "你是我最大的幸运。": "pt-x-2975-ex1",
    "公司那边我需要请三天病假。": "pt-y-1372-ex1",
    "请问车上车载充电器有吗？": "pt-y-1813-ex1",
    "我很珍惜我们。": "pt-x-2976-ex1",
    "医生，我的孩子发烧了。": "pt-y-1373-ex1",
    "带孩子出行，车里有儿童座椅吗？": "pt-y-1814-ex1",
    "我会一直记着今天。": "pt-x-2977-ex1",
    "我的孩子咳嗽很厉害，晚上睡不着。": "pt-y-1374-ex1",
    "我们有两个行李箱，后备箱可以放行李吗？": "pt-y-1815-ex1",
    "我们下次再去那儿吧。": "pt-x-2978-ex1",
    "请问儿科诊室在哪里？": "pt-y-1375-ex1",
    "请问这是几座的车？": "pt-y-1816-ex1",
    "下次换我来安排。": "pt-x-2979-ex1",
    "请问牙科在几楼？": "pt-y-1376-ex1",
    "仪表盘提醒，车油快没了。": "pt-y-1817-ex1",
    "这次真的很开心。": "pt-x-2980-ex1",
    "医生，我右边里面的牙疼。": "pt-y-1377-ex1",
    "请问最近的加油站在哪里？": "pt-y-1818-ex1",
    "谢谢你今天陪我。": "pt-x-2981-ex1",
    "医生，我需要洗牙吗？": "pt-y-1378-ex1",
    "麻烦请加满，谢谢。": "pt-y-1819-ex1",
    "谢谢你对我这么好。": "pt-x-2982-ex1",
    "医生，我眼睛不舒服，看东西有点模糊。": "pt-y-1379-ex1",
    "这辆车加九十二号汽油。": "pt-y-1820-ex1",
    "你今天心情好点了吗？": "pt-x-2983-ex1",
    "请问眼科在几层？": "pt-y-1380-ex1",
    "这是电动车，这里可以充电吗？": "pt-y-1821-ex1",
    "我想给你一个大拥抱。": "pt-x-2984-ex1",
    "请问这里可以验光配眼镜吗？": "pt-y-1381-ex1",
    "请问充电桩在哪里？": "pt-y-1822-ex1",
    "可以抱一下吗？": "pt-x-2985-ex1",
    "刚才走路我扭到脚了。": "pt-y-1382-ex1",
    "这个停车场的电费怎么算？": "pt-y-1823-ex1",
    "你今天穿得真漂亮。": "pt-x-2986-ex1",
    "我骑车摔伤了，膝盖流血了。": "pt-y-1383-ex1",
    "这里收费吗，这辆车要停车费吗？": "pt-y-1824-ex1",
    "你在我心里最重要。": "pt-x-2987-ex1",
    "医生，这个伤口要缝针吗？": "pt-y-1384-ex1",
    "请问可以停在这里吗？": "pt-y-1825-ex1",
    "我们是彼此最好的选择。": "pt-x-2988-ex1",
    "请问需要打破伤风吗？": "pt-y-1385-ex1",
    "请问这是停车场吗？": "pt-y-1826-ex1",
    "跟你在一起的每一天都很开心。": "pt-x-2989-ex1",
    "这个小伤口可以贴创可贴吗？": "pt-y-1386-ex1",
    "请问停车费一小时多少钱？": "pt-y-1827-ex1",
    "你就是我想找的人。": "pt-x-2990-ex1",
    "医生，我需要休息几天？": "pt-y-1387-ex1",
    "下雨了，有地下车位吗？": "pt-y-1828-ex1",
    "我想和你有个家。": "pt-x-2991-ex1",
    "请问这几天不能吃什么？": "pt-y-1388-ex1",
    "导航坏了，我迷路了。": "pt-y-1829-ex1",
    "以后的日子我们一起过。": "pt-x-2992-ex1",
    "回去以后多喝水，多休息。": "pt-y-1389-ex1",
    "请问这条路通向哪里？": "pt-y-1830-ex1",
    "我愿你每天都这么开心。": "pt-x-2993-ex1",
    "记得按时吃药，别忘记。": "pt-y-1390-ex1",
    "车都往一个方向，这是单行道吗？": "pt-y-1831-ex1",
    "你笑的时候真好看。": "pt-x-2994-ex1",
    "一周以后记得来复查。": "pt-y-1391-ex1",
    "走错路了，这里可以掉头吗？": "pt-y-1832-ex1",
    "我们一起去吃好吃的吧。": "pt-x-2995-ex1",
    "好好休息，祝你早日康复。": "pt-y-1392-ex1",
    "请问前面可以左转吗？": "pt-y-1833-ex1",
    "我请你喝奶茶。": "pt-x-2996-ex1",
    "请问你们门诊几点下班？": "pt-y-1393-ex1",
    "请问红灯可以右转吗？": "pt-y-1834-ex1",
    "你要不要一起吃晚饭？": "pt-x-2997-ex1",
    "请问晚上有急诊吗？": "pt-y-1394-ex1",
    "请问这里限速多少？": "pt-y-1835-ex1",
    "今天我来做饭。": "pt-x-2998-ex1",
    "请问附近有大医院吗？": "pt-y-1395-ex1",
    "刚才警车闪灯，我超速了吗？": "pt-y-1836-ex1",
    "我想牵着你的手。": "pt-x-2999-ex1",
    "请问叫救护车要多少钱？": "pt-y-1396-ex1",
    "挡风玻璃上夹着纸条，我收到一张罚单。": "pt-y-1837-ex1",
    "我们拍张合影吧。": "pt-x-3000-ex1",
    "快，请帮我叫救护车！": "pt-y-1397-ex1",
    "请问这个罚单怎么交？": "pt-y-1838-ex1",
    "会议改到下午三点了。": "pt-y-1001-ex1",
    "医生，我现在很难受。": "pt-y-1398-ex1",
    "回来看到贴条，我违章停车了。": "pt-y-1839-ex1",
    "不好意思，我可能会晚到十分钟。": "pt-y-1002-ex1",
    "我疼得受不了，我需要马上看医生。": "pt-y-1399-ex1",
    "车不见了，我的车被拖走了吗？": "pt-y-1840-ex1",
    "请把会议资料提前发给我。": "pt-y-1003-ex1",
    "好的，谢谢你，医生。": "pt-y-1400-ex1",
    "倒车没看清楚，我撞到别人的车了。": "pt-y-1841-ex1",
    "这个方案我觉得需要再讨论一下。": "pt-y-1004-ex1",
    "中午太忙了，我想点外卖。": "pt-y-1401-ex1",
    "情况有点严重，请叫交警。": "pt-y-1842-ex1",
    "关于这个问题，我想补充一点意见。": "pt-y-1005-ex1",
    "请问这家店起送价多少？": "pt-y-1402-ex1",
    "有人受伤了，我需要报警。": "pt-y-1843-ex1",
    "我基本上同意你的看法。": "pt-y-1006-ex1",
    "请问送到这里配送费多少钱？": "pt-y-1403-ex1",
    "留个联系方式，请交换一下电话。": "pt-y-1844-ex1",
    "这一点能不能再详细说明一下？": "pt-y-1007-ex1",
    "请问大概多久能送到？": "pt-y-1404-ex1",
    "保险要用，请拍一下现场照片。": "pt-y-1845-ex1",
    "我们下周一上午召开一次例会。": "pt-y-1008-ex1",
    "请问可以送到我住的地方吗？": "pt-y-1405-ex1",
    "请问保险公司电话是多少？": "pt-y-1846-ex1",
    "这份季度报告今天下班前能完成吗？": "pt-y-1009-ex1",
    "我马上到家，请放在门口。": "pt-y-1406-ex1",
    "处理完现场，我要联系保险公司。": "pt-y-1847-ex1",
    "我先把合同发到您的邮箱，请查收。": "pt-y-1010-ex1",
    "我不在家，放外卖柜就可以。": "pt-y-1407-ex1",
    "这个划痕修车要多少钱？": "pt-y-1848-ex1",
    "具体价格请看附件里的报价单。": "pt-y-1011-ex1",
    "请问我的取餐码是多少？": "pt-y-1408-ex1",
    "附近哪里可以修车？": "pt-y-1849-ex1",
    "这封邮件我已经抄送给经理了。": "pt-y-1012-ex1",
    "都过了一个小时，我点的餐还没到。": "pt-y-1409-ex1",
    "开了没多久，车胎没气了。": "pt-y-1850-ex1",
    "我收到您的邮件了，稍后回复您。": "pt-y-1013-ex1",
    "刚才骑手说找不到地址。": "pt-y-1410-ex1",
    "请问需要换轮胎吗？": "pt-y-1851-ex1",
    "麻烦把这份表格修改一下再发给我。": "pt-y-1014-ex1",
    "不好意思，麻烦帮我取消订单。": "pt-y-1411-ex1",
    "打开后备箱看看，有备胎吗？": "pt-y-1852-ex1",
    "请确认一下周三下午两点是否合适。": "pt-y-1015-ex1",
    "请问我想修改送餐地址可以吗？": "pt-y-1412-ex1",
    "我不会弄，可以帮我换一下吗？": "pt-y-1853-ex1",
    "我们约在三楼的会议室见吧。": "pt-y-1016-ex1",
    "不好意思，我下错单了，能取消吗？": "pt-y-1413-ex1",
    "转了好几圈，车打不着火了。": "pt-y-1854-ex1",
    "不好意思，投影仪好像连不上了。": "pt-y-1017-ex1",
    "我收到的餐少了一个菜。": "pt-y-1414-ex1",
    "可能是电瓶没电了。": "pt-y-1855-ex1",
    "线上会议开始了，大家能听到我说话吗？": "pt-y-1018-ex1",
    "汤洒出来了，袋子里都是。": "pt-y-1415-ex1",
    "不好意思，可以帮我搭电吗？": "pt-y-1856-ex1",
    "不好意思，我这边网络有点卡。": "pt-y-1019-ex1",
    "麻烦再要一份米饭。": "pt-y-1417-ex1",
    "开起来嗡嗡响，发动机声音不对。": "pt-y-1857-ex1",
    "会议开始后请把麦克风静音。": "pt-y-1020-ex1",
    "老板，不要放香菜。": "pt-y-1418-ex1",
    "仪表盘提示，水温太高了。": "pt-y-1858-ex1",
    "这个项目目前进展得怎么样？": "pt-y-1021-ex1",
    "我的那份不要辣。": "pt-y-1419-ex1",
    "先别开了，仪表盘亮红灯了。": "pt-y-1859-ex1",
    "目前的进度比计划慢了两天。": "pt-y-1022-ex1",
    "请少放点盐，谢谢。": "pt-y-1420-ex1",
    "下雨天麻烦了，雨刷坏了。": "pt-y-1860-ex1",
    "我们争取在下周五之前完成。": "pt-y-1023-ex1",
    "我吃不完，要打包。": "pt-y-1421-ex1",
    "晚上看不清，车灯不亮了。": "pt-y-1861-ex1",
    "请问这个任务由谁负责？": "pt-y-1024-ex1",
    "不用打包，我要在店里吃。": "pt-y-1422-ex1",
    "车里好热，空调不冷。": "pt-y-1862-ex1",
    "好的，这件事我来跟进。": "pt-y-1025-ex1",
    "请问要几个打包盒？": "pt-y-1423-ex1",
    "我有点晕车，可以开慢一点吗？": "pt-y-1863-ex1",
    "会后请把会议纪要发给大家。": "pt-y-1026-ex1",
    "请问打包盒要钱吗？": "pt-y-1424-ex1",
    "出发之前，请系好安全带。": "pt-y-1864-ex1",
    "今天会议的议题有三个，我们一个一个来。": "pt-y-1027-ex1",
    "路上小心，汤不要洒。": "pt-y-1425-ex1",
    "请问后座也要系安全带吗？": "pt-y-1865-ex1",
    "时间有限，我们直接进入正题吧。": "pt-y-1028-ex1",
    "饮料要冰的，谢谢。": "pt-y-1426-ex1",
    "我就下去一下，这里可以停车上人吗？": "pt-y-1866-ex1",
    "今天的会就开到这里，大家辛苦了。": "pt-y-1029-ex1",
    "我的奶茶不要冰。": "pt-y-1427-ex1",
    "麻烦前面请靠边停车。": "pt-y-1867-ex1",
    "最后，大家还有什么问题吗？": "pt-y-1030-ex1",
    "奶茶我要少糖。": "pt-y-1428-ex1",
    "我进去拿个东西，请在这里等我。": "pt-y-1868-ex1",
    "这个方案需要领导批准后才能开始。": "pt-y-1031-ex1",
    "我喝正常糖就可以。": "pt-y-1429-ex1",
    "到那里大概要多久？": "pt-y-1869-ex1",
    "请把下个季度的预算表发给我。": "pt-y-1032-ex1",
    "请帮我加珍珠。": "pt-y-1430-ex1",
    "现在出发，到机场要多久？": "pt-y-1870-ex1",
    "这个月的部门预算超了一点。": "pt-y-1033-ex1",
    "麻烦再加一份小料。": "pt-y-1431-ex1",
    "师傅，到市中心多少钱？": "pt-y-1871-ex1",
    "这个项目的成本还能再降一点吗？": "pt-y-1034-ex1",
    "我要大杯的，谢谢。": "pt-y-1432-ex1",
    "请问是打表吗？": "pt-y-1872-ex1",
    "我们要想办法提高工作效率。": "pt-y-1035-ex1",
    "我中杯就可以。": "pt-y-1433-ex1",
    "到了以后请开一下发票。": "pt-y-1873-ex1",
    "这个申请流程太复杂了，请简化一下。": "pt-y-1036-ex1",
    "请问这家店有优惠券吗？": "pt-y-1434-ex1",
    "没带现金，可以扫二维码吗？": "pt-y-1874-ex1",
    "不好意思，我下周想请一天假。": "pt-y-1037-ex1",
    "请问满减是怎么算的？": "pt-y-1435-ex1",
    "二维码在哪儿，我扫你还是你扫我？": "pt-y-1875-ex1",
    "下周二我需要去上海出差三天。": "pt-y-1038-ex1",
    "请问新用户有优惠吗？": "pt-y-1436-ex1",
    "就停这儿吧，我到了，停在路边就行。": "pt-y-1876-ex1",
    "麻烦帮我订一张周五去北京的机票。": "pt-y-1039-ex1",
    "请问这个订单可以用红包吗？": "pt-y-1437-ex1",
    "师傅，前面路口放我下来。": "pt-y-1877-ex1",
    "出差的事都准备好了，酒店已经订好了。": "pt-y-1040-ex1",
    "我就在附近，我要自取。": "pt-y-1438-ex1",
    "到了，这就是目的地。": "pt-y-1878-ex1",
    "请问差旅费的报销单要怎么填？": "pt-y-1041-ex1",
    "请问自取窗口在哪里？": "pt-y-1439-ex1",
    "绕来绕去，请问这里是出口吗？": "pt-y-1879-ex1",
    "报销的时候请把发票贴在这里。": "pt-y-1042-ex1",
    "你好，我来取餐。": "pt-y-1440-ex1",
    "转了半小时，我在找车位。": "pt-y-1880-ex1",
    "请问这笔交通费用可以报销吗？": "pt-y-1043-ex1",
    "麻烦出示一下，请问取餐码多少？": "pt-y-1441-ex1",
    "屏幕显示车位满了。": "pt-y-1881-ex1",
    "请问这个月的工资什么时候发？": "pt-y-1044-ex1",
    "你好，请问我的餐好了吗？": "pt-y-1442-ex1",
    "这里可以停多久？": "pt-y-1882-ex1",
    "请问周末加班有加班费吗？": "pt-y-1045-ex1",
    "请问还要等多久？": "pt-y-1443-ex1",
    "如果超时会被罚款吗？": "pt-y-1883-ex1",
    "上周末加了班，我想申请调休。": "pt-y-1046-ex1",
    "这碗面不要放葱。": "pt-y-1444-ex1",
    "请问这里停车要收费吗？": "pt-y-1884-ex1",
    "请问这个岗位还在招人吗？": "pt-y-1047-ex1",
    "我的那份请加辣。": "pt-y-1445-ex1",
    "车太脏了，我想洗车。": "pt-y-1885-ex1",
    "请问简历可以发到哪个邮箱？": "pt-y-1048-ex1",
    "我要微辣就好。": "pt-y-1446-ex1",
    "请问洗车多少钱？": "pt-y-1886-ex1",
    "请问面试安排在什么时候？": "pt-y-1049-ex1",
    "麻辣烫要中辣。": "pt-y-1447-ex1",
    "已经开了五千公里，车子要保养了。": "pt-y-1887-ex1",
    "请先简单地介绍一下你自己。": "pt-y-1050-ex1",
    "凉菜不要蒜。": "pt-y-1448-ex1",
    "请问多久要做一次保养？": "pt-y-1888-ex1",
    "我想了解一下，你为什么想加入我们公司？": "pt-y-1051-ex1",
    "请问有没有单人套餐？": "pt-y-1449-ex1",
    "充电口在那边，这车是电动的吗？": "pt-y-1889-ex1",
    "请问你的期望薪资是多少？": "pt-y-1052-ex1",
    "请问这个套餐里有什么？": "pt-y-1450-ex1",
    "充满电，续航能跑多少公里？": "pt-y-1890-ex1",
    "面试结果我们会在三天内通知你。": "pt-y-1053-ex1",
    "套餐里的饮料可以换吗？": "pt-y-1451-ex1",
    "急着赶路，附近有快充吗？": "pt-y-1891-ex1",
    "很高兴通知你，欢迎你加入我们的团队。": "pt-y-1054-ex1",
    "请问可以换成可乐吗？": "pt-y-1452-ex1",
    "请问充电要多久？": "pt-y-1892-ex1",
    "如果录用，你什么时候可以来上班？": "pt-y-1055-ex1",
    "这个菜我要两份。": "pt-y-1453-ex1",
    "看中了这台，我想试驾一下。": "pt-y-1893-ex1",
    "明天请先去人事部办入职手续。": "pt-y-1056-ex1",
    "麻烦帮我打包两个盒子。": "pt-y-1454-ex1",
    "师傅，可以载我去这个地址吗？": "pt-y-1894-ex1",
    "你的工位在那边靠窗的位置。": "pt-y-1057-ex1",
    "请给我一双筷子，谢谢。": "pt-y-1455-ex1",
    "请问你是网约车司机吗？": "pt-y-1895-ex1",
    "这是你的门禁卡和电脑密码。": "pt-y-1058-ex1",
    "麻烦给我一个勺子。": "pt-y-1456-ex1",
    "刚出站，我在手机上叫了车。": "pt-y-1896-ex1",
    "刚来有什么不懂的可以问我。": "pt-y-1059-ex1",
    "请问袋子里有纸巾吗？": "pt-y-1457-ex1",
    "订单显示，司机马上到。": "pt-y-1897-ex1",
    "中午有空吗？我们一起吃饭吧。": "pt-y-1060-ex1",
    "请给我一根吸管，谢谢。": "pt-y-1458-ex1",
    "请问你的车牌号是多少？": "pt-y-1898-ex1",
    "这份文件麻烦你帮我签个字。": "pt-y-1061-ex1",
    "请问袋子要收费吗？": "pt-y-1459-ex1",
    "我到定位点了，我已经到了，你在哪儿？": "pt-y-1899-ex1",
    "这份合同还需要盖章吗？": "pt-y-1062-ex1",
    "送到楼下就行，谢谢。": "pt-y-1460-ex1",
    "下车时，谢谢，开车小心。": "pt-y-1900-ex1",
    "会议结束后请把这份文件归档。": "pt-y-1063-ex1",
    "你到了告诉我，我下来拿。": "pt-y-1461-ex1",
    "我记得我上周发过这份文件。": "pt-y-1064-ex1",
    "到了请按门铃。": "pt-y-1462-ex1",
    "没收到的话，可能是邮箱写错了。": "pt-y-1065-ex1",
    "家里有人在睡觉，别按门铃。": "pt-y-1463-ex1",
    "那我重新发一遍给你。": "pt-y-1066-ex1",
    "放门卫那里就行。": "pt-y-1464-ex1",
    "如果您诚心要，这个价格还可以商量。": "pt-y-1067-ex1",
    "我在写字楼里，放前台就行。": "pt-y-1465-ex1",
    "采购之前，我们要对比几家供应商的报价。": "pt-y-1068-ex1",
    "不好意思，地址写错了。": "pt-y-1466-ex1",
    "经过比较，我们决定选择你们公司。": "pt-y-1069-ex1",
    "请问你的门牌号是几号？": "pt-y-1467-ex1",
    "价格谈好了，合同什么时候可以签？": "pt-y-1070-ex1",
    "到了请打电话给我。": "pt-y-1468-ex1",
    "麻烦把合同准备成一式两份。": "pt-y-1071-ex1",
    "我手机没电了，刚看到消息。": "pt-y-1469-ex1",
    "我们公司的付款期限是三十天。": "pt-y-1072-ex1",
    "我在小区门口等你。": "pt-y-1470-ex1",
    "结账的时候请把发票开给公司。": "pt-y-1073-ex1",
    "下雨天骑手很辛苦。": "pt-y-1471-ex1",
    "请问这笔款大概什么时候到账？": "pt-y-1074-ex1",
    "你好，谢谢你的外卖。": "pt-y-1472-ex1",
    "您放心，我们已经安排付款了。": "pt-y-1075-ex1",
    "服务不错，给个好评。": "pt-y-1473-ex1",
    "不好意思，老板今天不在办公室。": "pt-y-1076-ex1",
    "等了两个小时，给个差评。": "pt-y-1474-ex1",
    "请问您和他约了几点？": "pt-y-1077-ex1",
    "这个态度我要投诉。": "pt-y-1475-ex1",
    "他回来以后我帮您转告他。": "pt-y-1078-ex1",
    "请问怎么联系商家？": "pt-y-1476-ex1",
    "请稍等，我帮您查一下日程。": "pt-y-1079-ex1",
    "请问商家电话是多少？": "pt-y-1477-ex1",
    "下周三的会议您有时间参加吗？": "pt-y-1080-ex1",
    "餐送错了，这单能退款吗？": "pt-y-1478-ex1",
    "不好意思，明天的会议改期了。": "pt-y-1081-ex1",
    "请问退款到哪儿了？": "pt-y-1479-ex1",
    "请提前十分钟到场签到。": "pt-y-1082-ex1",
    "我收到餐了，订单完成了。": "pt-y-1480-ex1",
    "签到表放在门口桌子上。": "pt-y-1083-ex1",
    "请问我的订单取消了吗？": "pt-y-1481-ex1",
    "投影和茶水都好了，会议室已经准备好了。": "pt-y-1084-ex1",
    "少了东西，我再下一单。": "pt-y-1482-ex1",
    "开会期间请大家把手机调成静音。": "pt-y-1085-ex1",
    "中午了，今天吃什么好？": "pt-y-1483-ex1",
    "这件事我们开个简短的小会讨论吧。": "pt-y-1086-ex1",
    "今天我想吃辣的。": "pt-y-1484-ex1",
    "讨论结束后我把结论发到群里。": "pt-y-1087-ex1",
    "晚上我想吃清淡一点。": "pt-y-1485-ex1",
    "小王提出的这个想法很有创意。": "pt-y-1088-ex1",
    "请问这家店评分高吗？": "pt-y-1486-ex1",
    "这次真是辛苦你了，谢谢。": "pt-y-1089-ex1",
    "请问有配送范围限制吗？": "pt-y-1487-ex1",
    "收到，我马上处理。": "pt-y-1090-ex1",
    "请问我这里超出配送范围了吗？": "pt-y-1488-ex1",
    "这个问题我去问一下技术部门。": "pt-y-1091-ex1",
    "请问可以货到付款吗？": "pt-y-1489-ex1",
    "今天太忙了，我们改天再约时间吧。": "pt-y-1092-ex1",
    "请问可以用现金吗？": "pt-y-1490-ex1",
    "请问您几点方便通话？": "pt-y-1093-ex1",
    "请问外卖可以用手机支付吗？": "pt-y-1491-ex1",
    "不好意思，我现在在开会，稍后回您。": "pt-y-1094-ex1",
    "结账以后请给我小票。": "pt-y-1492-ex1",
    "这份简历写得很详细。": "pt-y-1095-ex1",
    "请问发票怎么开？": "pt-y-1493-ex1",
    "他有三年的销售工作经验。": "pt-y-1096-ex1",
    "请问可以预约送餐时间吗？": "pt-y-1494-ex1",
    "这个岗位我们需要一个更有经验的人。": "pt-y-1097-ex1",
    "明天中午送可以吗？": "pt-y-1495-ex1",
    "新员工的培训安排在下周一上午。": "pt-y-1098-ex1",
    "请问送餐员到了吗？": "pt-y-1496-ex1",
    "这次季度考核的结果不错。": "pt-y-1099-ex1",
    "你等我一下，我马上就到。": "pt-y-1497-ex1",
    "明年我希望能升职加薪。": "pt-y-1100-ex1",
    "不好意思，抱歉让你等了。": "pt-y-1498-ex1",
    "我们以后常联系，你微信多少？": "pt-y-1501-ex1",
    "外卖一共多少钱？": "pt-y-1499-ex1",
    "你扫我吧，我加你。": "pt-y-1502-ex1",
    "味道不错，下次还点这家。": "pt-y-1500-ex1",
    "我发了好友申请，加上了吗？": "pt-y-1503-ex1",
    "我刚加你了，请通过一下。": "pt-y-1504-ex1",
    "你的头像很可爱，是你自己吗？": "pt-y-1505-ex1",
    "我在群里改了个新昵称。": "pt-y-1506-ex1",
    "这个群消息太多了，我看不过来。": "pt-y-1507-ex1",
    "太吵了，我把群屏蔽了。": "pt-y-1508-ex1",
    "刚才群里发了新通知，你看了吗？": "pt-y-1509-ex1",
    "快看一下，你看群里了吗？": "pt-y-1510-ex1",
    "刚才我私信你了，你收到没有？": "pt-y-1511-ex1",
    "不方便打字，我给你发语音了。": "pt-y-1512-ex1",
    "我这边有点吵，你能听清吗？": "pt-y-1513-ex1",
    "你说话声音有点小，大一点。": "pt-y-1514-ex1",
    "我在地下车库，信号不好。": "pt-y-1515-ex1",
    "画面不动了，视频卡住了。": "pt-y-1516-ex1",
    "没收到的话我重新发一遍。": "pt-y-1517-ex1",
    "文件已经发了，你收到了吗？": "pt-y-1518-ex1",
    "消息一直转圈，我这边显示发不出去。": "pt-y-1519-ex1",
    "不好意思，刚才你撤回了一条消息，我没看到。": "pt-y-1520-ex1",
    "不好意思，我发错人了。": "pt-y-1521-ex1",
    "这么晚给你发消息，不好意思打扰了。": "pt-y-1522-ex1",
    "现在方便吗，你在忙吗？": "pt-y-1523-ex1",
    "不急，你有空回我一下。": "pt-y-1524-ex1",
    "好的，我等你回复。": "pt-y-1525-ex1",
    "看到消息回我一下。": "pt-y-1526-ex1",
    "你的新照片我点了赞。": "pt-y-1527-ex1",
    "你发的这条动态真好看。": "pt-y-1528-ex1",
    "这条视频下面评论太多了。": "pt-y-1529-ex1",
    "有人在评论区问，我回了一条评论。": "pt-y-1530-ex1",
    "这条消息很重要，转发一下可以吗？": "pt-y-1531-ex1",
    "才发了一天，这个视频火了。": "pt-y-1532-ex1",
    "这个教程很有用，我收藏了。": "pt-y-1533-ex1",
    "你的内容很好，我关注你了。": "pt-y-1534-ex1",
    "你怎么突然取关了吗？": "pt-y-1535-ex1",
    "我说错话了，别拉黑我。": "pt-y-1536-ex1",
    "刚才那条发错了，我删了那条消息。": "pt-y-1537-ex1",
    "你看不到吗？截个图给我看。": "pt-y-1538-ex1",
    "有点糊，这是原图吗？": "pt-y-1539-ex1",
    "照片不像你，你美颜开太大了吧。": "pt-y-1540-ex1",
    "这张照片的滤镜不错。": "pt-y-1541-ex1",
    "我参加比赛了，帮我点个赞。": "pt-y-1542-ex1",
    "这条寻人消息，帮我转发一下。": "pt-y-1543-ex1",
    "我打不开，这个链接能打开吗？": "pt-y-1544-ex1",
    "我找不到页面，链接发我一下。": "pt-y-1545-ex1",
    "光线太暗，二维码扫不了。": "pt-y-1546-ex1",
    "把你的码打开，我扫码加你。": "pt-y-1547-ex1",
    "先不聊了，我手机快没电了。": "pt-y-1548-ex1",
    "我手机要关机了，充电宝借我一下。": "pt-y-1549-ex1",
    "这里吃饭有无线网络吗？": "pt-y-1550-ex1",
    "墙上写着无线网络，密码是多少？": "pt-y-1551-ex1",
    "我搜不到，这个应用在哪下载？": "pt-y-1552-ex1",
    "第一次用，怎么注册账号？": "pt-y-1553-ex1",
    "点了三次发送，我收不到验证码。": "pt-y-1554-ex1",
    "密码没错，怎么登录不上了？": "pt-y-1555-ex1",
    "密码忘了怎么办？": "pt-y-1556-ex1",
    "我的账号被盗了，消息不是我发的。": "pt-y-1557-ex1",
    "短信里的链接别点，小心诈骗链接。": "pt-y-1558-ex1",
    "网上认识的人，不要轻易给陌生人转账。": "pt-y-1559-ex1",
    "我找不到你，我把位置共享给你。": "pt-y-1560-ex1",
    "这地图不准，我的定位不准。": "pt-y-1561-ex1",
    "我看看你在哪儿，你开一下定位。": "pt-y-1562-ex1",
    "我也不清楚，我上网查一下。": "pt-y-1563-ex1",
    "网上说的能信吗？还是问问医生吧。": "pt-y-1564-ex1",
    "我平时很少发，我不怎么发朋友圈。": "pt-y-1565-ex1",
    "我看不到他发的东西，他把我朋友圈屏蔽了。": "pt-y-1566-ex1",
    "我发了一条新动态，你看了我的朋友圈吗？": "pt-y-1567-ex1",
    "我发朋友圈了，记得给我点赞。": "pt-y-1568-ex1",
    "刚才那条视频，我在评论区提到你了。": "pt-y-1569-ex1",
    "大家都在讨论，这个话题很热。": "pt-y-1570-ex1",
    "今天的热搜第一是什么？": "pt-y-1571-ex1",
    "发布以后，评论区一堆人在问价格。": "pt-y-1572-ex1",
    "这是兴趣群，别在群里发广告。": "pt-y-1573-ex1",
    "我想问一下，这个群主是谁？": "pt-y-1574-ex1",
    "里面太吵，我把群退了。": "pt-y-1575-ex1",
    "我也想参加，拉我进群吧。": "pt-y-1576-ex1",
    "以后用新的联系，我换了个微信号。": "pt-y-1577-ex1",
    "老号已经不用了，这个号不用了。": "pt-y-1578-ex1",
    "这个号人太多，我用小号加你。": "pt-y-1579-ex1",
    "我转给你，微信转账可以吗？": "pt-y-1580-ex1",
    "过节了，发个红包吧。": "pt-y-1581-ex1",
    "手速真快，我抢到红包了。": "pt-y-1582-ex1",
    "你发的这个表情包真有意思。": "pt-y-1583-ex1",
    "不知道说什么，我发个表情给你。": "pt-y-1584-ex1",
    "消息显示已读，你已读不回。": "pt-y-1585-ex1",
    "等了半天，你怎么不回消息？": "pt-y-1586-ex1",
    "不好意思，我刚才没看到。": "pt-y-1587-ex1",
    "手机放包里没听到铃声。": "pt-y-1588-ex1",
    "开会的时候我静音了。": "pt-y-1589-ex1",
    "这条通知很重要，请把消息置顶。": "pt-y-1590-ex1",
    "我都看到了，别把消息撤回。": "pt-y-1591-ex1",
    "请尽快看一下，这条消息很重要。": "pt-y-1592-ex1",
    "文件比较大，我发到群里了。": "pt-y-1593-ex1",
    "昨天我发的那个链接，你看了吗？": "pt-y-1594-ex1",
    "通过兴趣小组，我在网上认识了一个朋友。": "pt-y-1595-ex1",
    "第一次见面以前，我们在网上聊了很久。": "pt-y-1596-ex1",
    "打字太慢了，约个时间视频吧。": "pt-y-1597-ex1",
    "时间不早了，我先下线了。": "pt-y-1598-ex1",
    "晚安，明天网上见。": "pt-y-1599-ex1",
    "看到以后记得回我哦。": "pt-y-1600-ex1",
    "我家养了一只猫，已经三年了。": "pt-y-1601-ex1",
    "它今年三岁了，很健康。": "pt-y-1602-ex1",
    "这只猫特别粘人，我走到哪它跟到哪。": "pt-y-1603-ex1",
    "来客人的时候它很怕生。": "pt-y-1604-ex1",
    "换了个牌子以后，它不吃这个牌子。": "pt-y-1605-ex1",
    "它嘴很挑，它只吃猫粮。": "pt-y-1606-ex1",
    "狗狗不能吃巧克力，它不能吃巧克力。": "pt-y-1607-ex1",
    "吃完就吐，它对鸡肉过敏。": "pt-y-1608-ex1",
    "到换毛季，它一直掉毛。": "pt-y-1609-ex1",
    "为了少掉毛，我每天给它梳毛。": "pt-y-1610-ex1",
    "已经两个月没洗，它需要洗澡了。": "pt-y-1611-ex1",
    "一听到声音就躲，它很怕吹风机。": "pt-y-1612-ex1",
    "它的爪子太长了，请帮它剪指甲。": "pt-y-1613-ex1",
    "新买的沙发，它抓沙发。": "pt-y-1614-ex1",
    "一拿出逗猫棒，它喜欢玩逗猫棒。": "pt-y-1615-ex1",
    "凌晨三点开始，它晚上跑酷。": "pt-y-1616-ex1",
    "不知道怎么了，它叫了一整晚。": "pt-y-1617-ex1",
    "一直蹭腿，它可能是发情了。": "pt-y-1618-ex1",
    "吃完没多久，它吐了。": "pt-y-1619-ex1",
    "从昨天开始，它一直拉肚子。": "pt-y-1620-ex1",
    "后腿好像伤了，它走路有点瘸。": "pt-y-1621-ex1",
    "凑近闻一下，它的耳朵很臭。": "pt-y-1622-ex1",
    "一直抓痒，它身上有跳蚤。": "pt-y-1623-ex1",
    "三个月一次，需要驱虫了。": "pt-y-1624-ex1",
    "日历上写着，这个月该打疫苗了。": "pt-y-1625-ex1",
    "昨天住院，它刚做完绝育手术。": "pt-y-1626-ex1",
    "手术过去两天，它还在恢复。": "pt-y-1627-ex1",
    "换药的时候看到伤口还没好。": "pt-y-1628-ex1",
    "戴上脖圈就生气，它不喜欢戴圈。": "pt-y-1629-ex1",
    "所以要戴圈，它一直想舔伤口。": "pt-y-1630-ex1",
    "复查的时候医生说要多休息。": "pt-y-1631-ex1",
    "病得这么严重，它需要住院吗？": "pt-y-1632-ex1",
    "请问住院大概几天？": "pt-y-1633-ex1",
    "提前问一下，手术费大概多少？": "pt-y-1634-ex1",
    "长期要吃，有没有便宜一点的药？": "pt-y-1635-ex1",
    "请问这个药一天喂几次？": "pt-y-1636-ex1",
    "把药混在饭里，它不吃药。": "pt-y-1637-ex1",
    "医生建议可以把药放在猫条里。": "pt-y-1638-ex1",
    "水碗一天没动，它不喝水。": "pt-y-1639-ex1",
    "为了补水，可以多喂点湿粮。": "pt-y-1640-ex1",
    "加班的时候方便，我买了自动喂食器。": "pt-y-1641-ex1",
    "假期回老家，出门要寄养吗？": "pt-y-1642-ex1",
    "请问寄养一天多少钱？": "pt-y-1643-ex1",
    "别的城市它不习惯陌生环境。": "pt-y-1644-ex1",
    "请问这家宠物医院几点关门？": "pt-y-1646-ex1",
    "半夜不舒服，半夜有急诊吗？": "pt-y-1647-ex1",
    "请问电动车可以带狗吗？": "pt-y-1648-ex1",
    "养了十年，它是我的家人。": "pt-y-1649-ex1",
    "去打针也不叫，它很乖。": "pt-y-1650-ex1",
    "别害怕，它不咬人。": "pt-y-1651-ex1",
    "门口有人经过，它只是叫两声。": "pt-y-1652-ex1",
    "一看到小朋友就摇尾巴，它很喜欢小孩。": "pt-y-1653-ex1",
    "见到大狗就躲，它有点怕狗。": "pt-y-1654-ex1",
    "两只都很温顺，它们可以一起玩吗？": "pt-y-1655-ex1",
    "还在熟悉阶段，两只猫不要放在一起。": "pt-y-1656-ex1",
    "打针要登记，这是它的疫苗本。": "pt-y-1657-ex1",
    "去年打过的，它打过狂犬疫苗了。": "pt-y-1658-ex1",
    "走丢前能定位，它有芯片吗？": "pt-y-1659-ex1",
    "突然跑出去，它丢了怎么办？": "pt-y-1660-ex1",
    "今天早上出门没关好门，我的狗走丢了。": "pt-y-1661-ex1",
    "上面有电话，它有狗牌。": "pt-y-1662-ex1",
    "小区公告栏，请帮我贴寻宠启事。": "pt-y-1663-ex1",
    "上面写了电话，有人看到请联系我。": "pt-y-1664-ex1",
    "今天下午，我在小区里贴了启事。": "pt-y-1665-ex1",
    "请问什么时候能领养这只小狗？": "pt-y-1666-ex1",
    "不是买的，这只猫是领养的。": "pt-y-1667-ex1",
    "去年冬天，它是从救助站来的。": "pt-y-1668-ex1",
    "第一次养狗，办狗证要什么手续？": "pt-y-1669-ex1",
    "请问狗证在哪里办？": "pt-y-1670-ex1",
    "为了安全，牵绳是必须的。": "pt-y-1671-ex1",
    "入口写着，公园要求牵绳。": "pt-y-1672-ex1",
    "请问这里可以带狗进去吗？": "pt-y-1673-ex1",
    "打电话问过了，这家酒店不接受宠物。": "pt-y-1674-ex1",
    "网上推荐，这家酒店是宠物友好的。": "pt-y-1675-ex1",
    "带宠物入住，需要额外收费吗？": "pt-y-1676-ex1",
    "请问宠物房多少钱一晚？": "pt-y-1677-ex1",
    "不是户外座，它可以进餐厅吗？": "pt-y-1678-ex1",
    "坐公交的话，它必须戴嘴套吗？": "pt-y-1679-ex1",
    "这里有小孩，请把它抱起来。": "pt-y-1680-ex1",
    "它在饿肚子吃药，请不要喂它。": "pt-y-1681-ex1",
    "桌上的水果，它可以吃这个吗？": "pt-y-1682-ex1",
    "之前起过疹子，它对什么过敏？": "pt-y-1683-ex1",
    "一直趴着不动，它看起来有点不舒服。": "pt-y-1684-ex1",
    "今天不吃不玩，它精神不好。": "pt-y-1685-ex1",
    "两天没怎么吃，它食欲不振。": "pt-y-1686-ex1",
    "一盆一下就喝完，它喝水太多了。": "pt-y-1687-ex1",
    "还一直甩头，它老是抓耳朵。": "pt-y-1688-ex1",
    "像是感冒了，它一直在打喷嚏。": "pt-y-1689-ex1",
    "嘴边湿湿的，它流口水。": "pt-y-1690-ex1",
    "摸起来热热的，它的鼻子很干。": "pt-y-1691-ex1",
    "站起来晃来晃去，它走路不稳。": "pt-y-1692-ex1",
    "情况不好，它站不起来了。": "pt-y-1693-ex1",
    "别等了，快带它去医院。": "pt-y-1694-ex1",
    "检查完，医生说要观察几天。": "pt-y-1695-ex1",
    "别忘了，下周三要去复查。": "pt-y-1696-ex1",
    "吃了药以后，它好多了。": "pt-y-1697-ex1",
    "走出诊室时，谢谢医生。": "pt-y-1698-ex1",
    "毛太长太脏，它需要洗澡和剪毛。": "pt-y-1699-ex1",
    "医生说，以后还要常带它来检查。": "pt-y-1700-ex1",
    "忙了一整周，周末想去放松一下。": "pt-y-1901-ex1",
    "天气这么好，去海边走走吧。": "pt-y-1902-ex1",
    "拍照根本停不下来，这里风景真美。": "pt-y-1903-ex1",
    "这个角度好，帮我拍张照吧。": "pt-y-1904-ex1",
    "光线很好，你站那边，我帮你拍。": "pt-y-1905-ex1",
    "海水很清，这里可以游泳吗？": "pt-y-1906-ex1",
    "我不会游泳，水深不深？": "pt-y-1907-ex1",
    "带小孩来玩，有救生员吗？": "pt-y-1908-ex1",
    "中午的太阳好大。": "pt-y-1909-ex1",
    "海边紫外线强，记得涂防晒霜。": "pt-y-1910-ex1",
    "玩了两天，我晒黑了。": "pt-y-1911-ex1",
    "太阳太晒了，戴个帽子吧。": "pt-y-1912-ex1",
    "海边风挺大的。": "pt-y-1913-ex1",
    "刚下水，海水好凉。": "pt-y-1914-ex1",
    "光脚踩上去，沙子好烫。": "pt-y-1915-ex1",
    "大家都下去了，要不要下水？": "pt-y-1916-ex1",
    "晒完了，我们去沙滩上坐会儿。": "pt-y-1917-ex1",
    "你们先坐，我去买两瓶水。": "pt-y-1918-ex1",
    "我去买饮料，你想喝什么？": "pt-y-1919-ex1",
    "辛苦了，我请你喝杯奶茶。": "pt-y-1920-ex1",
    "网红店真火，这家店排队好久。": "pt-y-1921-ex1",
    "这家太挤了，有别的推荐吗？": "pt-y-1922-ex1",
    "小红书刷到的，听说这个景点很美。": "pt-y-1923-ex1",
    "请问旺季门票多少钱？": "pt-y-1924-ex1",
    "带着学生证，学生有优惠吗？": "pt-y-1925-ex1",
    "官方小程序，网上买票更便宜。": "pt-y-1926-ex1",
    "队伍好长，要排队多久？": "pt-y-1927-ex1",
    "周末的景区人太多了。": "pt-y-1928-ex1",
    "听说早点去人少一点。": "pt-y-1929-ex1",
    "前面拐个弯，那边有个拍照点。": "pt-y-1930-ex1",
    "逛了一整天，走了好多路，脚好累。": "pt-y-1931-ex1",
    "前面有长椅，找地方休息一下吧。": "pt-y-1932-ex1",
    "想坐坐，附近有咖啡馆吗？": "pt-y-1933-ex1",
    "走热了，我想喝点冰的。": "pt-y-1934-ex1",
    "第一次来，这里有什么好吃的？": "pt-y-1935-ex1",
    "老板，推荐一下本地菜。": "pt-y-1936-ex1",
    "我吃不了太辣，这道菜辣不辣？": "pt-y-1937-ex1",
    "这个太辣了，我喝口水。": "pt-y-1938-ex1",
    "点了招牌菜，味道真不错。": "pt-y-1939-ex1",
    "这家店真的可以，下次还要来。": "pt-y-1940-ex1",
    "票买好了，电影几点开始？": "pt-y-1941-ex1",
    "晚上只有两场，我们买几点的票？": "pt-y-1942-ex1",
    "看电影标配，买两桶爆米花吧。": "pt-y-1943-ex1",
    "评分不错，这部片子好看吗？": "pt-y-1944-ex1",
    "看到最后哭了，结局太感人了。": "pt-y-1945-ex1",
    "整场都很投入，我看得很感动。": "pt-y-1946-ex1",
    "新开了一个美术馆，周末去看展吧。": "pt-y-1947-ex1",
    "有很多互动装置，这个展览真有意思。": "pt-y-1948-ex1",
    "展厅里光线很好，可以拍照吗？": "pt-y-1949-ex1",
    "门口有提示，这里不让拍照。": "pt-y-1950-ex1",
    "吃饱了没事干，我们逛逛街吧。": "pt-y-1951-ex1",
    "换季了，这家店打折吗？": "pt-y-1952-ex1",
    "颜色很好看，试一下这件衣服吧。": "pt-y-1953-ex1",
    "版型很好，这件很适合你。": "pt-y-1954-ex1",
    "价格超预算了，有点贵，再看看。": "pt-y-1955-ex1",
    "好久没聚了，我们去唱歌吧。": "pt-y-1956-ex1",
    "一开口就惊艳了，你唱歌真好听。": "pt-y-1957-ex1",
    "天气凉爽，我们去爬山吧。": "pt-y-1958-ex1",
    "坚持登顶，山顶的风景很好。": "pt-y-1959-ex1",
    "出了一身汗，运动完出出汗真舒服。": "pt-y-1960-ex1",
    "天气晴朗，我们去公园野餐吧。": "pt-y-1961-ex1",
    "不用买了，我带了三明治和水果。": "pt-y-1962-ex1",
    "太阳太晒了，找个树荫下面坐吧。": "pt-y-1963-ex1",
    "还早呢，晚上去哪里玩？": "pt-y-1964-ex1",
    "听说小吃很多，这里有夜市吗？": "pt-y-1965-ex1",
    "整条街都是香味，夜市的小吃很多。": "pt-y-1966-ex1",
    "晚上没事，我们去夜市逛逛。": "pt-y-1967-ex1",
    "灯都亮起来了，这里晚上很热闹。": "pt-y-1968-ex1",
    "站在桥上看，夜景太漂亮了。": "pt-y-1969-ex1",
    "吃完饭，我们去看看夜景吧。": "pt-y-1970-ex1",
    "天冷了，想泡温泉吗？": "pt-y-1971-ex1",
    "周末人多，温泉票价多少？": "pt-y-1972-ex1",
    "一身疲惫都没了，泡温泉好舒服。": "pt-y-1973-ex1",
    "带了帐篷，这里可以露营吗？": "pt-y-1974-ex1",
    "天快黑了，搭帐篷需要多久？": "pt-y-1975-ex1",
    "这里没有光，晚上可以看星星。": "pt-y-1976-ex1",
    "一杯奶茶多少钱？": "pt-b-10-ex2",
    "我可以进来吗？": "pt-b-20-ex1",
    "不要走！": "pt-b-22-ex2",
    "怎么卖？": "pt-t-16-ex1",
    "可以开一张收据吗？": "pt-t-57-ex2",
    "可以延迟到两点吗？": "pt-t-77-ex2",
    "房间没有毛巾。": "pt-t-79-ex2",
    "有没有少辣的？": "pt-t-81-ex2",
    "可以刷信用卡吗？": "pt-t-114-ex1",
    "这个机器怎么用？": "pt-t-160-ex2",
    "不介意拼桌的话，请这边。": "pt-t-183-ex2",
    "要提前买票吗？": "pt-t-199-ex2",
    "他不是我的同学。": "pt-b-320-ex1",
    "到天安门大概多久？": "pt-t-221-ex1",
    "请问登机口在哪儿？": "pt-t-227-ex1",
    "可以寄存这几个包吗？": "pt-t-257-ex2",
    "有没有大一号的鞋子？": "pt-t-269-ex1",
    "不要葱。": "pt-t-277-ex2",
    "请给我开一张发票。": "pt-t-283-ex2",
    "我对止痛药过敏。": "pt-t-305-ex2",
    "我的自行车被偷了。": "pt-t-310-ex2",
    "真的谢谢你的帮助。": "pt-t-330-ex2",
    "抬头一看，星空好美。": "pt-y-1977-ex1",
    "忙着工作，我们好久没出来玩了。": "pt-y-1978-ex1",
    "谢谢陪我，今天真的玩得很开心。": "pt-y-1979-ex1",
    "时间不早了，有空下次再约吧。": "pt-y-1980-ex1",
    "快周末了，周末有什么安排？": "pt-y-1981-ex1",
    "周末想一起出去玩，你想去哪儿？": "pt-y-1982-ex1",
    "我没意见，都可以，你决定吧。": "pt-y-1983-ex1",
    "不想挤，人少的地方最好。": "pt-y-1984-ex1",
    "排队排到街角，听说那家店很有名。": "pt-y-1985-ex1",
    "周末人多，提前订一下位子。": "pt-y-1986-ex1",
    "不预约吃不上，这家餐厅要预约。": "pt-y-1987-ex1",
    "快六点了，位子订好了吗？": "pt-y-1988-ex1",
    "外面风景好，我们坐窗边吧。": "pt-y-1989-ex1",
    "上次是你请的，这顿饭我来请。": "pt-y-1990-ex1",
    "说好了，下次你请我。": "pt-y-1991-ex1",
    "大家挣得都不多，这顿我们平摊吧。": "pt-y-1992-ex1",
    "吃完结账，这顿一共多少钱？": "pt-y-1993-ex1",
    "刚吃过零食，我不太饿，点少一点。": "pt-y-1994-ex1",
    "第一次来，这家的招牌菜是什么？": "pt-y-1995-ex1",
    "不知道吃什么，给我推荐一下。": "pt-y-1996-ex1",
    "汤还可以，味道有点咸。": "pt-y-1997-ex1",
    "吃完了，服务员，买单。": "pt-y-1998-ex1",
    "回家路上了，谢谢，今天很开心。": "pt-y-1999-ex1",
    "今天路上堵，下次我们早点出发。": "pt-y-2000-ex1",
    "你声音好好听。": "rz-03",
    "早啊！出门了？": "vb-002-lv0",
    "她聪明，而且很努力。": "cg-004-ex",
    "附件是这份合同的初稿，请您过目。": "cb-005",
    "我这边时间有点紧。": "ch-006",
    "跟你在一起总是很开心。": "rz-04",
    "早上好！今天天气不错。": "vb-002-lv1",
    "其实，我也没去过北京。": "cg-005-ex",
    "麻烦您再确认一下附件里的报价单。": "cb-006",
    "下次一定。": "ch-007",
    "你这个人真有意思。": "rz-05",
    "早上好，您今天也早啊。": "vb-002-lv2",
    "我去超市，顺便买点水果。": "cg-006-ex",
    "有任何问题请随时联系我。": "cb-007",
    "你们先玩，我有点事先走了。": "ch-008",
    "你穿这件特别好看。": "rz-06",
    "我先走了，明天见！": "vb-003-lv0",
    "明天不上班，也就是说，可以睡懒觉。": "cg-007-ex",
    "这封邮件抄送给了我们部门的主管。": "cb-008",
    "我尽量吧。": "ch-009",
    "你今天状态真好。": "rz-07",
    "今天辛苦了，我先告辞了。": "vb-003-lv2",
    "那，我们明天见吧。": "cg-008-ex",
    "关于下周的会议安排，我在这封邮件里统一下发。": "cb-009",
    "到时候再说吧。": "ch-010",
    "没想到我们这么聊得来。": "rz-08",
    "我叫小李，你呢？": "vb-004-lv0",
    "因为堵车，我迟到了十分钟。": "cg-010-ex",
    "回复晚了，实在抱歉，这两天一直在外跑客户。": "cb-010",
    "这个我得问一下家里人。": "ch-011",
    "你笑点好低，好可爱。": "rz-09",
    "你好，我叫小李，很高兴认识你。": "vb-004-lv1",
    "另外，还有一件事要告诉你。": "cg-011-ex",
    "您的反馈我们非常重视，已经在内部讨论。": "cb-011",
    "不是我不想去，是真的抽不开身。": "ch-012",
    "下次一起去玩吧？": "rz-10",
    "您好，我是小李，请多关照。": "vb-004-lv2",
    "周末可以看电影或者逛街。": "cg-013-ex",
    "我把相关同事也加进来了，方便大家一起沟通。": "cb-012",
    "最近在忙，等忙完这段再说。": "ch-013",
    "跟你合作很愉快。": "rz-13",
    "喂，谁啊？": "vb-005-lv0",
    "总之，我们一定要按时完成。": "cg-014-ex",
    "这份文件请您今天下班前回个话。": "cb-013",
    "我再回去跟他们商量商量。": "ch-014",
    "你今天看起来特别有精神。": "rz-14",
    "喂，您好，请问是哪位？": "vb-005-lv1",
    "快点走，不然要迟到了。": "cg-015-ex",
    "收到请回复，谢谢配合。": "cb-014",
    "心意我领了，但东西我不能收。": "ch-015",
    "谢谢你今天帮忙，辛苦了。": "rz-15",
    "您好，这里是李家，请问您找哪位？": "vb-005-lv2",
    "哪怕下雨，我也要去。": "cg-016-ex",
    "我先简单汇报一下这周的工作进度。": "cb-015",
    "这件事我做不了主。": "ch-016",
    "你讲解得很清楚，谢谢。": "rz-16",
    "你家Wi-Fi密码多少？": "vb-007-lv0",
    "只要努力，就会进步。": "cg-018-ex",
    "抄送人里我加上了财务部，方便后续走流程。": "cb-016",
    "以后有机会再合作吧。": "ch-017",
    "方便的话，可以加个微信吗？": "rz-17",
    "请问Wi-Fi密码是多少？": "vb-007-lv1",
    "天黑了，于是我们回家了。": "cg-019-ex",
    "邮件标题请写明项目名称和日期。": "cb-017",
    "我先回去了解一下。": "ch-018",
    "这顿我来请，谢谢你今天的关照。": "rz-18",
    "不好意思，方便告知一下Wi-Fi密码吗？": "vb-007-lv2",
    "他太忙了，甚至没时间吃饭。": "cg-020-ex",
    "这周我休假，紧急的事可以打我手机。": "cb-018",
    "这个价格我接受不了。": "ch-019",
    "你推荐的店真的很不错。": "rz-19",
    "我买单吧。": "vb-008-lv0",
    "他居然一个人完成了。": "cg-024-ex",
    "之前说好的方案，我把修改版发您了。": "cb-019",
    "我再考虑考虑，有消息通知您。": "ch-020",
    "有空的话，一起喝杯咖啡吧？": "rz-20",
    "服务员，买单，谢谢。": "vb-008-lv1",
    "天气预报说有雨，果然下雨了。": "cg-025-ex",
    "如有任何需要补充的材料，请告诉我。": "cb-020",
    "不好意思，这个帮不了。": "ch-021",
    "你的眼睛里有星星。": "rz-23",
    "您好，麻烦结一下账，谢谢。": "vb-008-lv2",
    "这个蛋糕简直太好吃了！": "cg-026-ex",
    "我这边先跟领导请示一下，稍后答复您。": "cb-021",
    "我们回头再说吧。": "ch-022",
    "如果时间能停下来就好了。": "rz-24",
    "这儿有人吗？": "vb-009-lv0",
    "我一直在等你。": "cg-027-ex",
    "感谢您的耐心等待，我这边已经处理好了。": "cb-022",
    "你们聊，我先去帮个忙。": "ch-023",
    "我好像越来越喜欢你了。": "rz-25",
    "请问这里有人吗？": "vb-009-lv1",
    "请稍等，我马上回来。": "cg-028-ex",
    "麻烦把您的联系方式发我微信，我拉您进群。": "cb-023",
    "这个主意挺好的，不过现在时机不太成熟。": "ch-024",
    "别对我这么好，我会当真的。": "rz-26",
    "您好，请问这张桌子有人预订吗？": "vb-009-lv2",
    "太远了，干脆打车去吧。": "cg-029-ex",
    "合同签好以后，我扫描一份发给您留底。": "cb-024",
    "我再跟我爱人商量一下。": "ch-025",
    "就算全世界都不懂你，还有我。": "rz-27",
    "咱们AA吧。": "vb-010-lv0",
    "这个有点咸，稍微加点水。": "cg-030-ex",
    "这个事项的负责人是谁？我这边需要对接一下。": "cb-025",
    "真的不好意思，那天我已经有安排了。": "ch-026",
    "明天还能再见到你吗？": "rz-28",
    "我们还是各付各的吧。": "vb-010-lv1",
    "我本来不想去，后来还是去了。": "cg-031-ex",
    "收到，我马上安排，最晚明天上午给您结果。": "cb-026",
    "我没有这个能力，怕耽误您的事。": "ch-027",
    "你笑起来的时候，我心跳都漏了一拍。": "rz-29",
    "这顿我们分开结账，可以吗？": "vb-010-lv2",
    "这件衣服刚好合身。": "cg-032-ex",
    "再次感谢您的支持，期待与您长期合作。": "cb-027",
    "先这样吧，有事再联系。": "ch-028",
    "以后每个节日，我都想和你一起过。": "rz-30",
    "便宜点吧！": "vb-012-lv0",
    "我已经吃过饭了。": "cg-033-ex",
    "如有打扰，敬请谅解。": "cb-028",
    "这个我得再想想。": "ch-029",
    "你写的字真漂亮。": "rz2-015",
    "请问还有优惠空间吗？": "vb-012-lv2",
    "从这里到车站大概十分钟。": "cg-035-ex",
    "我的汇报就到这里，谢谢大家。": "cb-033",
    "费用方面可能有点困难。": "ch-030",
    "你今天看起来心情很好。": "rz2-017",
    "我能试试吗？": "vb-013-lv0",
    "这是我专门给你买的。": "cg-036-ex",
    "下面请市场部的同事补充一下。": "cb-034",
    "我们已经有合作方了。": "ch-031",
    "你眼神真好。": "rz2-019",
    "可以试穿一下吗？": "vb-013-lv1",
    "两种都差不多。": "cg-037-ex",
    "关于这个问题，我们回去再研究一下。": "cb-035",
    "这个我们暂时不需要。": "ch-032",
    "你的作品太厉害了。": "rz2-020",
    "不好意思，这件可以先试穿吗？": "vb-013-lv2",
    "明天一定要早点来。": "cg-038-ex",
    "我补充一点，这个预算可能还需要再确认。": "cb-036",
    "我考虑一下，不过最近可能不太行。": "ch-033",
    "你是不是知道我每天都想你？": "rz2-035",
    "这个能退吗？": "vb-014-lv0",
    "路上千万要小心。": "cg-039-ex",
    "这个方案我觉得可行，就按这个方向推进吧。": "cb-037",
    "有机会的话，我们再约。": "ch-034",
    "遇见你之后，我的运气好像变好了。": "rz2-036",
    "我想退一下这个，可以吗？": "vb-014-lv1",
    "原来你也在这里！": "cg-040-ex",
    "我们先逐项过一下进度，再讨论下一步。": "cb-038",
    "你们这个地方有点远。": "ch-035",
    "我总是忍不住想给你发消息。": "rz2-037",
    "您好，这件商品想办理退货，麻烦您了。": "vb-014-lv2",
    "我吃了。": "cg-044-ex",
    "目前项目进展顺利，预计下个月中旬完成。": "cb-039",
    "那天我可能要加班。": "ch-036",
    "你看我的时候，我会脸红。": "rz2-038",
    "给张收据呗。": "vb-015-lv0",
    "门开着。": "cg-045-ex",
    "这里有几个风险点，我想先提醒大家注意。": "cb-040",
    "我真的不擅长这个，还是找别人吧。": "ch-037",
    "有你在的地方，我都想去。": "rz2-039",
    "麻烦给我一张收据，谢谢。": "vb-015-lv1",
    "你好吗？": "cg-047-ex",
    "刚才王经理说的这一点，我很赞同。": "cb-041",
    "这件事还是得您亲自来定。": "ch-038",
    "我总是偷偷看你。": "rz2-040",
    "您好，请问可以开具发票吗？": "vb-015-lv2",
    "好漂亮啊！": "cg-050-ex",
    "能不能把这个时间节点再明确一下？": "cb-042",
    "等我忙完这阵子，我一定请您吃饭。": "ch-039",
    "你是不是对我有点特别？": "rz2-041",
    "帮我弄一下这个呗。": "vb-017-lv0",
    "快来呀！": "cg-051-ex",
    "我们分两个小组来推进，一组负责线上，一组负责线下。": "cb-043",
    "这个我就不参与了，你们定就好。": "ch-040",
    "我发现我开始期待你的消息了。": "rz2-042",
    "可以帮我一下吗？": "vb-017-lv1",
    "我到了啦！": "cg-052-ex",
    "今天的会先开到这里，会议纪要我会发到群里。": "cb-044",
    "这事儿有点难办。": "ch-041",
    "今晚的月亮很好看，我想和你一起看。": "rz2-043",
    "不好意思，方便请您帮忙处理一下吗？": "vb-017-lv2",
    "那就买呗。": "cg-054-ex",
    "我整理了三页PPT，接下来给大家展示一下。": "cb-045",
    "我这边不太方便，能不能换个时间？": "ch-042",
    "你在我心里排第一。": "rz2-044",
    "帮我们拍张照呗。": "vb-018-lv0",
    "我只是开个玩笑而已。": "cg-055-ex",
    "这个数据需要再核实一遍，明天给您准确数字。": "cb-046",
    "她说下次吧，今天太累了。": "ch-043",
    "你今天有没有想我？": "rz2-045",
    "可以帮我们拍张照片吗？": "vb-018-lv1",
    "我只是说说罢了。": "cg-056-ex",
    "请大家把各自负责的部分今天内更新一下。": "cb-047",
    "要不你们先去，我随后就来。": "ch-044",
    "跟你在一起，我总觉得好安心。": "rz2-046",
    "打扰您一下，可以麻烦帮我们拍张照吗？": "vb-018-lv2",
    "他像小孩似的。": "cg-057-ex",
    "这个会议上定下来的事，我会跟进到底。": "cb-048",
    "这个我做不了主，得请示一下领导。": "ch-045",
    "我好像每天都想见到你。": "rz2-047",
    "给我点水。": "vb-019-lv0",
    "如果下雨的话，我就不去了。": "cg-058-ex",
    "我的想法是先从最紧急的问题入手。": "cb-049",
    "算了吧，不想麻烦了。": "ch-046",
    "你笑一下，我心情就好了。": "rz2-048",
    "可以给我一杯水吗？": "vb-019-lv1",
    "哦，原来是这样。": "cg-059-ex",
    "如果大家没有其他意见，我们就这么定了。": "cb-050",
    "您的好意我心领了。": "ch-047",
    "你是我的开心果。": "rz2-049",
    "您好，麻烦给我们倒杯水，谢谢。": "vb-019-lv2",
    "好的，谢谢哈！": "cg-060-ex",
    "这一项暂时先放一放，等客户那边回复了再说。": "cb-051",
    "下次有机会，我一定去。": "ch-048",
    "和你在一起，连下雨天也很开心。": "rz2-050",
    "说慢点，我听不懂。": "vb-020-lv0",
    "怪不得你这么累，原来昨天没睡好。": "cg-064-ex",
    "下周一上午十点，我们开个线上会同步一下进度。": "cb-052",
    "这件事我们还得再研究研究。": "ch-049",
    "下次我带你去看一个很有意思的地方。": "rz2-067",
    "不好意思，可以说慢一点吗？": "vb-020-lv1",
    "说白了，他就是不想去。": "cg-065-ex",
    "谁说一下这个问题的背景？": "cb-053",
    "你再等等吧，到时候通知你。": "ch-050",
    "你推荐的歌我都听了。": "rz2-068",
    "抱歉，我的中文不太好，可以请您说慢一点吗？": "vb-020-lv2",
    "对了，明天几点见面？": "cg-066-ex",
    "我把会议时间改到下午三点了，大家注意一下。": "cb-054",
    "真会说话。": "ch-056",
    "你说话很有意思。": "rz2-069",
    "抱歉，来晚了。": "vb-022-lv0",
    "诶，你的手机掉了！": "cg-067-ex",
    "这个项目由张丽负责协调，有问题直接找她。": "cb-055",
    "我谢谢你啊。": "ch-057",
    "你是不是会魔法？": "rz2-070",
    "不好意思，我迟到了。": "vb-022-lv1",
    "哇，这里好漂亮！": "cg-068-ex",
    "今天的讨论很有收获，会后我把要点整理出来。": "cb-056",
    "太棒了，又是一个通宵。": "ch-058",
    "跟你聊天真开心，都不想睡了。": "rz2-071",
    "非常抱歉，让您久等了。": "vb-022-lv2",
    "没事，下次注意就好。": "cg-069-ex",
    "这个时间我可能赶不上，能往后推一个小时吗？": "cb-061",
    "你说得都对。": "ch-059",
    "下次我们去吃那个吧。": "rz2-072",
    "今天不去了，改天吧。": "vb-023-lv0",
    "行吧，那就这样吧。": "cg-070-ex",
    "抱歉，这个项目我们暂时不打算合作。": "cb-062",
    "随便，反正你也不听我的。": "ch-060",
    "你选的店一定好吃。": "rz2-073",
    "不好意思，今天有点事，下次吧。": "vb-023-lv1",
    "嗯，我明白了。": "cg-071-ex",
    "谢谢您的邀请，不过这次我就不参加了。": "cb-063",
    "哟，今天太阳打西边出来了？": "ch-061",
    "你有没有男朋友？": "rz2-074",
    "非常感谢您的邀请，可惜今晚已有安排。": "vb-023-lv2",
    "这个，我想再想想。": "cg-072-ex",
    "我这两天特别忙，等下周一我再联系您，可以吗？": "cb-064",
    "你终于想起来我了？": "ch-062",
    "你一个人住吗？": "rz2-075",
    "不买了，太贵。": "vb-024-lv0",
    "反正明天也没事，一起去吧。": "cg-073-ex",
    "由于时间冲突，这次的会议我可能要到一半才能参加。": "cb-065",
    "可以啊，翅膀硬了。": "ch-063",
    "能不能加个联系方式？": "rz2-076",
    "谢谢，不过这个就不用了。": "vb-024-lv1",
    "说实话，这家店不太好吃。": "cg-074-ex",
    "这个月剩下的时间我都排满了，下个月初再说吧。": "cb-066",
    "真是服了你了。": "ch-064",
    "我们换个地方再聊？": "rz2-077",
    "多谢推荐，目前暂不考虑。": "vb-024-lv2",
    "你看，下雨了吧。": "cg-075-ex",
    "我先把时间记下来，有变动随时通知您。": "cb-067",
    "你慢点，别闪了腰。": "ch-065",
    "你笑起来像我认识的一个明星。": "rz2-078",
    "先不聊了，回头说。": "vb-025-lv0",
    "这个很好吃，对不对？": "cg-076-ex",
    "如果您时间不方便，我们可以改成线上见。": "cb-068",
    "那真是难为您了。": "ch-066",
    "我可以请你吃顿饭吗？": "rz2-079",
    "不好意思，我先去忙了，回头再聊。": "vb-025-lv1",
    "好吧，我听你的。": "cg-077-ex",
    "周五我得出差，我们把碰面改到周四行吗？": "cb-069",
    "我信你个鬼。": "ch-067",
    "你好像有点特别，我想多了解你一点。": "rz2-080",
    "抱歉，我这边还有事要处理，改日再向您请教。": "vb-025-lv2",
    "哎呀，我忘带钱包了。": "cg-078-ex",
    "这件事比较急，能不能今天下班前给我答复？": "cb-070",
    "你说啥就是啥吧。": "ch-068",
    "你有不忙的时候吗？想请你出去走走。": "rz2-081",
    "新发型不错啊！": "vb-027-lv0",
    "怎么讲，这事有点复杂。": "cg-079-ex",
    "我尽量抽时间参加，不过可能会晚到一会儿。": "cb-071",
    "哦，是这样啊。": "ch-069",
    "你笑起来的时候，眼睛会说话。": "rz2-082",
    "这个新发型显得您特别精神。": "vb-027-lv2",
    "算了吧，我们明天再说。": "cg-080-ex",
    "很抱歉，这次去不了，下次我一定到。": "cb-072",
    "这么好，怎么不早说？": "ch-070",
    "你是不是偷偷练过怎么这么会说话？": "rz2-083",
    "别难过，有我呢。": "vb-028-lv0",
    "咋了，你看起来不太开心。": "cg-084-ex",
    "咱们把时间往后推一天，您看可以吗？": "cb-073",
    "佩服佩服。": "ch-071",
    "我这人不太会说话，但我想认识你。": "rz2-084",
    "别太难过了，会好起来的。": "vb-028-lv1",
    "没事，别放在心上。": "cg-085-ex",
    "下周二之前我需要收到您的确认。": "cb-074",
    "您可真忙啊。": "ch-072",
    "我的电话号码给你，想聊的时候随时打。": "rz2-085",
    "遇到这样的事一定很难受，如有需要请随时告诉我。": "vb-028-lv2",
    "你咋知道我在这儿？": "cg-086-ex",
    "不好意思，我临时有点事，我们改个时间吧。": "cb-075",
    "看我做什么，我说错了？": "ch-073",
    "你好像挺会做饭的，哪天尝尝你的手艺？": "rz2-086",
    "周末一起看电影？": "vb-029-lv0",
    "钱包丢了，咋办？": "cg-087-ex",
    "我看了下日程，周五上午十点最合适。": "cb-076",
    "真是好记性。": "ch-074",
    "你不忙的话，一起看个电影？": "rz2-087",
    "这个周末有空吗？想请你去看电影。": "vb-029-lv1",
    "干嘛这么看着我？": "cg-088-ex",
    "这次就先不麻烦您了，等有需要我再找您。": "cb-077",
    "这次算我输了，行了吧。": "ch-075",
    "你选地方，我请客。": "rz2-088",
    "不知您周末是否方便，想邀您一同观赏电影。": "vb-029-lv2",
    "行，就听你的。": "cg-089-ex",
    "麻烦您提前一天跟我确认一下，好吗？": "cb-078",
    "你们玩得真开心啊，也不叫我。": "ch-076",
    "要不要一起去散步？": "rz2-089",
    "太棒了！恭喜啊！": "vb-030-lv0",
    "谢啦，帮了大忙！": "cg-090-ex",
    "实在不好意思，这个时间我还有别的安排。": "cb-079",
    "这话说得，我都感动了。": "ch-077",
    "我发现我跟你聊天会上瘾。": "rz2-090",
    "恭喜你！真替你高兴。": "vb-030-lv1",
    "拜拜，明天见！": "cg-091-ex",
    "那我们把时间定在下周一，就这么说定了。": "cb-080",
    "真是个天才主意。": "ch-078",
    "无论结果怎样，我还是想让你知道。": "rz2-107",
    "衷心祝贺您，这是您应得的成果。": "vb-030-lv2",
    "咖啡就不了，谢谢。": "cg-093-ex",
    "如果临时有事，请至少提前两个小时告诉我。": "cb-081",
    "哦，原来是我的错。": "ch-079",
    "我会用行动证明，不是光说。": "rz2-108",
    "帮我顶一下，谢了。": "vb-032-lv0",
    "有空吗？想请你帮个忙。": "cg-094-ex",
    "最近行程排得很紧，可能得晚一点答复您。": "cb-082",
    "谢谢你提醒我。": "ch-080",
    "我喜欢你，也喜欢和你在一起时的自己。": "rz2-109",
    "能麻烦你帮我一下吗？": "vb-032-lv1",
    "谁啊？是我。": "cg-095-ex",
    "这次的会议我就不发言了，主要是来听听。": "cb-083",
    "真羡慕你，天天这么闲。": "ch-081",
    "这份心意我藏了很久了。": "rz2-110",
    "不好意思，有个事情想请您协助一下。": "vb-032-lv2",
    "我懂了，谢谢老师。": "cg-097-ex",
    "那我们就不占用您的时间了，改天再约。": "cb-084",
    "你说真的假的？": "ch-082",
    "你愿意让我照顾你吗？": "rz2-111",
    "明天几点见？": "vb-033-lv0",
    "你好，请问洗手间在哪？": "cg-098-ex",
    "我这边需要向领导汇报一下，才能给您答复。": "cb-089",
    "可把你厉害坏了。": "ch-083",
    "我想每天都见到你，你愿意吗？": "rz2-112",
    "请问明天的会议是几点？": "vb-033-lv1",
    "不用谢，小事而已。": "cg-099-ex",
    "这个要求有点超出我们之前的约定。": "cb-090",
    "哎哟，大忙人来了。": "ch-084",
    "我希望从今天开始，我们是恋人了。": "rz2-113",
    "您好，想跟您确认一下明天会议的具体时间。": "vb-033-lv2",
    "早！今天起得真早。": "cg-100-ex",
    "我们可以先小批量试一下，效果好再扩大合作。": "cb-091",
    "这事办得真“漂亮”。": "ch-085",
    "我认真喜欢你，希望你也认真对我。": "rz2-114",
    "我今天先撤了。": "vb-034-lv0",
    "如果你有时间，我们明天一起去。": "cg-101-ex",
    "货款到账以后，我们马上安排发货。": "cb-092",
    "你倒是挺会挑时候。": "ch-086",
    "你是我做过最正确的决定。": "rz2-115",
    "领导，我今天有点事，先走了。": "vb-034-lv1",
    "要是下雨，我就不出门了。": "cg-102-ex",
    "请问这个报价的有效期是多久？": "cb-093",
    "我还能说什么呢。": "ch-087",
    "我想和你一起变老。": "rz2-116",
    "部长，抱歉，今天家中有事，需提前离开，工作已交接完毕。": "vb-034-lv2",
    "我想帮你，可是我今天没时间。": "cg-103-ex",
    "我们可以按您的要求修改方案，但预算需要调整。": "cb-094",
    "你说得轻巧。": "ch-088",
    "遇见你之前，我不知道喜欢一个人是什么感觉。": "rz2-117",
    "老板，该涨点工资了吧？": "vb-035-lv0",
    "房间很干净，并且很安静。": "cg-104-ex",
    "关于交期，我们尽量赶在月底之前完成。": "cb-095",
    "真是站着说话不腰疼。": "ch-089",
    "我心里有句话憋了很久：我喜欢你。": "rz2-118",
    "我想跟您谈谈调薪的事。": "vb-035-lv1",
    "他生病了，因此没来上班。": "cg-105-ex",
    "如果价格不能调整，我们可能得再考虑一下。": "cb-096",
    "好好好，都是我的错。": "ch-090",
    "请你认真考虑一下我。": "rz2-119",
    "基于近期的业绩，希望能与您商谈一下薪资调整的可能。": "vb-035-lv2",
    "天气很冷，然而他一点也不觉得。": "cg-106-ex",
    "希望我们能在这个价格上达成一致。": "cb-097",
    "你开心就好，不用管我。": "ch-091",
    "我会一直在这里，等你的答案。": "rz2-120",
    "刚看到，抱歉啊！": "vb-037-lv0",
    "这里交通方便，此外房租也不贵。": "cg-107-ex",
    "这次订单的数量，我们想比上次增加两成。": "cb-098",
    "那我还得谢谢你呗？": "ch-092",
    "我喜欢你不是三分钟热度。": "rz2-121",
    "不好意思，刚才在忙，回复晚了。": "vb-037-lv1",
    "他既是我的朋友，同时也是我的老师。": "cg-108-ex",
    "合同里的条款，我们有两处想跟您协商。": "cb-099",
    "真是够了。": "ch-093",
    "我想把你的名字写进我的未来。": "rz2-122",
    "抱歉，因会议未能及时回复，请您谅解。": "vb-037-lv2",
    "快点吧，要不然赶不上车了。": "cg-109-ex",
    "我们愿意在多订一些的基础上，争取更好的折扣。": "cb-100",
    "我就笑笑不说话。": "ch-094",
    "你就是我想保护一辈子的人。": "rz2-123",
    "现在不方便，等会儿打给你。": "vb-038-lv0",
    "你必须先预约，否则进不去。": "cg-110-ex",
    "麻烦您把报价明细发我一份，方便我们内部评估。": "cb-101",
    "您这话可真有意思。": "ch-095",
    "我愿意为你努力变得更好。": "rz2-124",
    "我现在不太方便，稍后给您回电。": "vb-038-lv1",
    "即使下雨，比赛也照样进行。": "cg-111-ex",
    "我们这边的底线是这个数字，还请理解。": "cb-102",
    "菜是挺好吃的，就是有点咸。": "ch-096",
    "我心动的那一天，就是你出现的那天。": "rz2-125",
    "抱歉，我正在开会，稍后第一时间与您联系。": "vb-038-lv2",
    "就算再累，我也要把它做完。": "cg-112-ex",
    "如果这次合作顺利，后面还有长期订单。": "cb-103",
    "拍得真好，人都拍没了。": "ch-097",
    "我不求你马上回答，只希望你知道我的心。": "rz2-126",
    "喂，怎么了？": "vb-039-lv0",
    "尽管很忙，他还是每天锻炼。": "cg-113-ex",
    "我希望能给您一个双方都满意的方案。": "cb-104",
    "说得好像你很懂似的。": "ch-098",
    "有你在我身边，我什么都不怕。": "rz2-127",
    "喂，妈，有事吗？": "vb-039-lv1",
    "既然来了，就多待一会儿吧。": "cg-114-ex",
    "请您给我两天时间，我尽快给您一个明确答复。": "cb-105",
    "你说得都对，我无话可说。": "ch-099",
    "我想努力工作，给我们一个更好的未来。": "rz2-128",
    "您好，我现在方便接听，请问有什么事？": "vb-039-lv2",
    "无论多远，我都会去。": "cg-115-ex",
    "我们最主要的要求是保证质量和交期。": "cb-106",
    "这波操作，我学到了。": "ch-100",
    "这是我第一次这么认真地对一个人说喜欢。": "rz2-129",
    "回来给我回个电话。": "vb-040-lv0",
    "不管多晚，他都给我打电话。": "cg-116-ex",
    "关于运费由谁承担，我们还需要再确认一下。": "cb-107",
    "我看你就是嘴硬。": "ch-106",
    "我喜欢你，愿意给我一个机会喜欢你一辈子吗？": "rz2-130",
    "您好，方便的时候请给我回个电话，谢谢。": "vb-040-lv1",
    "除了英语，她还会说法语。": "cg-117-ex",
    "这个条件我们可以接受，前提是您先付定金。": "cb-108",
    "别装了，我都看见了。": "ch-107",
    "今天你累了吧？我帮你揉揉肩。": "rz2-147",
    "您好，我是小李，麻烦您看到留言后尽快与我联系。": "vb-040-lv2",
    "只有努力，才会有进步。": "cg-118-ex",
    "如果您能再让两个点，我们可以马上签合同。": "cb-109",
    "你真是个人才。": "ch-108",
    "天冷了，多穿点，别感冒。": "rz2-148",
    "前面停就行。": "vb-042-lv0",
    "除非你请客，否则我不去。": "cg-119-ex",
    "我们很希望长期合作，所以这次价格上做了很大让步。": "cb-110",
    "我们绝交五分钟。": "ch-109",
    "到家了告诉我一声。": "rz2-149",
    "麻烦在前面路口停一下。": "vb-042-lv1",
    "他不仅会唱歌，还会跳舞。": "cg-120-ex",
    "这批货的质量问题，希望您能尽快处理。": "cb-111",
    "别说了，再说我揍你。": "ch-110",
    "你今天穿这件，我陪你。": "rz2-150",
    "不好意思，请在前方路口靠边停车，谢谢。": "vb-042-lv2",
    "这件衣服不但便宜，而且好看。": "cg-121-ex",
    "合作是需要双方都让一步的，您说呢？": "cb-112",
    "你胖了。": "ch-111",
    "我们一起拍张照吧。": "rz2-151",
    "我订了房，姓李。": "vb-043-lv0",
    "我想去，而他不去。": "cg-122-ex",
    "认识您很高兴，以后还请多关照。": "cb-117",
    "就这？": "ch-112",
    "这是我们第一张合影。": "rz2-152",
    "你好，我订了房间，名字是李明。": "vb-043-lv1",
    "他很努力，却没有得到机会。": "cg-123-ex",
    "我介绍一下，这位是我们的销售经理张女士。": "cb-118",
    "牛，真牛。": "ch-113",
    "下次我带你见我爸妈。": "rz2-153",
    "您好，我事先预订了房间，这是护照和确认信。": "vb-043-lv2",
    "吃了药，病反而更重了。": "cg-124-ex",
    "他是我们部门的负责人，姓陈。": "cb-119",
    "你一定是在逗我。": "ch-114",
    "你做的饭真好吃，我全吃完了。": "rz2-154",
    "去长城坐什么车？": "vb-044-lv0",
    "我等了一个小时，结果他没来。": "cg-125-ex",
    "这是我们的名片，请多指教。": "cb-120",
    "你怎么这么优秀。": "ch-115",
    "辛苦你了，今天我来洗碗。": "rz2-155",
    "请问去长城要坐什么车？": "vb-044-lv1",
    "他连饭都没吃，可见有多忙。": "cg-126-ex",
    "到了以后先跟对方打个招呼，再谈正事。": "cb-121",
    "你行你上啊。": "ch-116",
    "今天我来安排，你什么都不用管。": "rz2-156",
    "您好，请问前往长城乘坐哪种交通工具最为便捷？": "vb-044-lv2",
    "首先，我要谢谢大家的支持。": "cg-127-ex",
    "参加饭局时要先敬主人一杯。": "cb-122",
    "我服了你了，行吧。": "ch-117",
    "你休息吧，剩下的我来。": "rz2-157",
    "两张去上海的高铁。": "vb-045-lv0",
    "其次，我们来谈谈价格。": "cg-128-ex",
    "敬酒的时候杯子要比对方低一点。": "cb-123",
    "别闹了，快帮我。": "ch-118",
    "你累不累？累了我们早点回去。": "rz2-158",
    "你好，我想买两张去上海的高铁票。": "vb-045-lv1",
    "最后，祝大家旅途愉快。": "cg-129-ex",
    "称呼客户时尽量用职务，不要直接叫名字。": "cb-124",
    "你这个人真是的。": "ch-119",
    "我来撑伞。": "rz2-159",
    "您好，麻烦帮我订两张去上海的商务座车票。": "vb-045-lv2",
    "换句话说，这个方案不行。": "cg-130-ex",
    "给领导发消息时，开头要加上“您好”。": "cb-125",
    "你这嘴，真该去说相声。": "ch-120",
    "下雨了，我送你回去。": "rz2-160",
    "老师，谢啦！": "vb-047-lv0",
    "他毕竟是新手，慢一点很正常。": "cg-131-ex",
    "收到礼物时，一般要连声说“谢谢”。": "cb-126",
    "下次别这样了，我谢谢你。": "ch-121",
    "你走慢一点，等我。": "rz2-161",
    "老师，谢谢您的耐心讲解。": "vb-047-lv1",
    "这到底是怎么回事？": "cg-133-ex",
    "请您先走，我随后就到。": "cb-127",
    "你是不是又偷吃我的零食了？": "ch-122",
    "我们下次去哪里玩？": "rz2-162",
    "老师，今天的课让我受益匪浅，由衷感谢您的指导。": "vb-047-lv2",
    "吃完饭接着就去看电影了。": "cg-134-ex",
    "这是我们的总经理刘先生。": "cb-128",
    "我看你就是想挨打。": "ch-123",
    "你喜欢的地方，我都想陪你去。": "rz2-163",
    "你做的菜真好吃！": "vb-048-lv0",
    "中国有很多名茶，例如龙井。": "cg-135-ex",
    "在正式场合，最好称呼对方为“您”。": "cb-129",
    "咱俩谁跟谁啊。": "ch-124",
    "这是我们的第一个情人节。": "rz2-164",
    "你做的菜太好吃了，厨艺真不错。": "vb-048-lv1",
    "带上伞吧，万一下雨呢。": "cg-136-ex",
    "我们互相加了微信，以后联系方便。": "cb-130",
    "这你都信？": "ch-125",
    "谢谢你一直在我身边。": "rz2-165",
    "这顿饭色香味俱全，您的厨艺实在令人钦佩。": "vb-048-lv2",
    "早点订票，省得涨价。": "cg-137-ex",
    "抱歉，我来晚了，路上堵车。": "cb-131",
    "你还真是个小机灵鬼。": "ch-126",
    "有你的地方就很温暖。": "rz2-166",
    "干得漂亮！": "vb-049-lv0",
    "下着大雨，何况天这么黑。": "cg-138-ex",
    "这杯我敬您，祝我们合作愉快。": "cb-132",
    "别以为我不知道你在偷笑。": "ch-127",
    "不管多忙，我都会回你的消息。": "rz2-167",
    "做得真棒，辛苦你了。": "vb-049-lv1",
    "至于价格，我们可以再谈。": "cg-139-ex",
    "称呼老师时，无论年龄大小都很得体。": "cb-133",
    "你啊，就是太老实。": "ch-128",
    "你今天辛苦了，早点休息。": "rz2-168",
    "这份报告完成得非常出色，感谢您的大力支持。": "vb-049-lv2",
    "一旦决定了，就别后悔。": "cg-140-ex",
    "我是小王，我们之前在一次活动上见过。": "cb-135",
    "我劝你善良。": "ch-129",
    "我想和你一起看日落。": "rz2-169",
    "一路顺风！玩得开心！": "vb-050-lv0",
    "今天非常热。": "cg-141-ex",
    "下次见面，我请您和您的同事吃个饭。": "cb-136",
    "你再说一遍试试？": "ch-130",
    "晚上早点回来，我等你吃饭。": "rz2-170",
    "祝你一路顺风，旅途愉快！": "vb-050-lv1",
    "这个问题极其重要。": "cg-142-ex",
    "这份小礼物是我们的一点心意，请收下。": "cb-137",
    "你把天聊死了。": "ch-131",
    "谨祝您旅途平安，满载而归。": "vb-050-lv2",
    "我对结果十分满意。": "cg-143-ex",
    "在商务宴请中，要注意让客人先动筷。": "cb-138",
    "你真的很会啊。": "ch-132",
    "叔叔阿姨好！": "vb-051-lv0",
    "这件衣服相当不错。": "cg-144-ex",
    "我们公司在北京，欢迎您随时来做客。": "cb-139",
    "别抖机灵了。": "ch-133",
    "叔叔阿姨好，我是小林。": "vb-051-lv1",
    "今天比较冷，多穿点。": "cg-145-ex",
    "和客户道别时可以说“慢走”，显得亲切。": "cb-140",
    "笑什么笑，有什么好笑的。": "ch-134",
    "伯父伯母好，晚辈小林，初次登门，请多指教。": "vb-051-lv2",
    "我几乎每天都喝咖啡。": "cg-146-ex",
    "好家伙，直接给我整懵了。": "ch-135",
    "哎，回来啦！": "vb-052-lv0",
    "我差点儿迟到了。": "cg-147-ex",
    "我就静静地看着你装。": "ch-136",
    "回来了？假期过得怎么样？": "vb-052-lv1",
    "天气渐渐暖和了。": "cg-148-ex",
    "你太皮了。": "ch-137",
    "欢迎回来，假期休息得可好？": "vb-052-lv2",
    "我终于买到票了！": "cg-149-ex",
    "我拿你没办法。": "ch-138",
    "来啦，老样子？": "vb-053-lv0",
    "他始终没有改变主意。": "cg-150-ex",
    "你怎么总是这样啊。": "ch-139",
    "欢迎光临，今天还是老样子吗？": "vb-053-lv1",
    "他向来很准时。": "cg-151-ex",
    "你说的我可都记着了。": "ch-140",
    "欢迎光临，感谢您的再次光临，请问还是照旧吗？": "vb-053-lv2",
    "我从来没去过北京。": "cg-152-ex",
    "敢不敢再说一遍？": "ch-141",
    "你也住这层啊？": "vb-054-lv0",
    "我偶尔会去健身房。": "cg-153-ex",
    "你这是自投罗网。": "ch-142",
    "你好，你也是住这一层的吗？": "vb-054-lv1",
    "她常常在周末加班。": "cg-154-ex",
    "别耍赖。": "ch-143",
    "您好，冒昧打扰，请问您也住这一层吗？": "vb-054-lv2",
    "我经常在这家店吃饭。": "cg-155-ex",
    "我说怎么这么安静，原来是你在睡觉。": "ch-144",
    "可算回来了！": "vb-055-lv0",
    "他总是最后一个走。": "cg-156-ex",
    "这不科学啊。": "ch-145",
    "你终于回来了！一路上还好吗？": "vb-055-lv1",
    "你怎么老是忘记带钥匙？": "cg-157-ex",
    "你是不是对钱有什么误解？": "ch-146",
    "欢迎平安归来，一路想必辛苦了吧。": "vb-055-lv2",
    "请重新说一遍。": "cg-158-ex",
    "我真是服了你这张嘴。": "ch-147",
    "一杯拿铁，带走。": "vb-056-lv0",
    "他又迟到了。": "cg-159-ex",
    "你的良心不会痛吗？": "ch-148",
    "你好，一杯拿铁，打包带走，谢谢。": "vb-056-lv1",
    "我昨天才到上海。": "cg-161-ex",
    "行了行了，你最厉害了。": "ch-149",
    "您好，麻烦来一杯拿铁外带，谢谢。": "vb-056-lv2",
    "他六点就到家了。": "cg-162-ex",
    "你这记性，真让人着急。": "ch-150",
    "少冰少糖。": "vb-057-lv0",
    "他仍然住在那里。": "cg-163-ex",
    "改天我请你。": "ch-156",
    "你好，少冰少糖，谢谢。": "vb-057-lv1",
    "他竟然是老板的儿子！": "cg-164-ex",
    "下次一定让我请。": "ch-157",
    "您好，麻烦做成少冰少糖的，谢谢。": "vb-057-lv2",
    "幸好带了伞。": "cg-165-ex",
    "你忙你的，不用管我。": "ch-158",
    "有WiFi吗？": "vb-058-lv0",
    "偏偏在我要出门时下雨了。": "cg-167-ex",
    "真的不用送。": "ch-159",
    "请问有WiFi吗？": "vb-058-lv1",
    "我喜欢水果，尤其是西瓜。": "cg-168-ex",
    "哎呀，你怎么这么客气。": "ch-160",
    "不好意思，请问贵店是否提供无线网络？": "vb-058-lv2",
    "今天的天空格外蓝。": "cg-169-ex",
    "不好意思，打扰一下。": "ch-161",
    "坐窗边呗。": "vb-059-lv0",
    "他的中文比以前更加流利了。": "cg-170-ex",
    "那个……其实我是想说……": "ch-162",
    "请问可以坐窗边吗？": "vb-059-lv1",
    "这里多么安静啊！": "cg-171-ex",
    "你先忙，我等会儿再说。": "ch-163",
    "您好，请问是否可以安排靠窗的座位？": "vb-059-lv2",
    "何必这么麻烦？": "cg-172-ex",
    "这怎么好意思呢。": "ch-164",
    "收一下桌子呗。": "vb-060-lv0",
    "没车了，只好走路。": "cg-173-ex",
    "你真是个实在人。": "ch-165",
    "麻烦帮我们收一下桌子，谢谢。": "vb-060-lv1",
    "第一次紧张难免。": "cg-174-ex",
    "那我就恭敬不如从命了。": "ch-166",
    "不好意思，麻烦您帮忙清理一下桌面，谢谢。": "vb-060-lv2",
    "恐怕来不及了。": "cg-175-ex",
    "你也太见外了。": "ch-167",
    "请问有大一号的吗？": "vb-061-lv1",
    "他刚刚走了。": "cg-176-ex",
    "有空常来玩啊。": "ch-168",
    "不好意思，请问这件是否有大一码的？": "vb-061-lv2",
    "忽然下起雨来了。": "cg-177-ex",
    "别往心里去。": "ch-169",
    "买两件便宜点呗。": "vb-062-lv0",
    "请立刻回电话。": "cg-178-ex",
    "不是我说你。": "ch-170",
    "买两件可以便宜一点吗？": "vb-062-lv1",
    "随时可以找我。": "cg-179-ex",
    "我说句实话啊。": "ch-171",
    "请问购买两件是否可以有相应的折扣？": "vb-062-lv2",
    "谢谢你的及时帮助。": "cg-180-ex",
    "你看着办吧。": "ch-172",
    "能扫码吧？": "vb-063-lv0",
    "你一个人去么？": "cg-181-ex",
    "咱们都是为了你好。": "ch-173",
    "请问可以扫码支付吗？": "vb-063-lv1",
    "走咧，去吃饭！": "cg-182-ex",
    "有空一起坐坐。": "ch-174",
    "不好意思，请问贵店支持扫码支付吗？": "vb-063-lv2",
    "哟，好久不见！": "cg-183-ex",
    "我先干为敬。": "ch-175",
    "什么时候来新的？": "vb-064-lv0",
    "那我们走吧咯。": "cg-184-ex",
    "您太客气了，快坐吧。": "ch-176",
    "请问什么时候到新货？": "vb-064-lv1",
    "就是这样啰。": "cg-185-ex",
    "你先别说，让我猜猜。": "ch-177",
    "不好意思，请问新货大概何时补到？": "vb-064-lv2",
    "吃饭呐！": "cg-186-ex",
    "你忙不忙？偷偷问你个事。": "ch-178",
    "能送吗？": "vb-065-lv0",
    "噢，原来是这样。": "cg-187-ex",
    "别多心，我就是随便问问。": "ch-179",
    "请问可以送货吗？": "vb-065-lv1",
    "好的嘞，马上来。": "cg-188-ex",
    "这事咱们私下聊。": "ch-180",
    "您好，请问是否可以提供送货上门服务？": "vb-065-lv2",
    "我们赢了耶！": "cg-189-ex",
    "我就直说了啊，你别介意。": "ch-181",
    "大哥，帮我按一下！": "vb-066-lv0",
    "好可爱嗷！": "cg-190-ex",
    "真是麻烦你了。": "ch-183",
    "不好意思，可以帮我按一下电梯吗？": "vb-066-lv1",
    "呃，让我想想。": "cg-191-ex",
    "哪有什么麻烦，应该的。": "ch-184",
    "您好，冒昧请您帮忙按一下电梯，谢谢。": "vb-066-lv2",
    "喂，你在哪儿？": "cg-192-ex",
    "你这个人怎么这么不会看眼色。": "ch-185",
    "给双筷子呗。": "vb-067-lv0",
    "嘿，等等我！": "cg-193-ex",
    "你明白我的意思吧？": "ch-186",
    "麻烦给我一双筷子，谢谢。": "vb-067-lv1",
    "唉，算了吧。": "cg-194-ex",
    "我就说到这儿，你懂的。": "ch-187",
    "不好意思，麻烦您再给我们上一双筷子，谢谢。": "vb-067-lv2",
    "哎，你怎么还没到？": "cg-195-ex",
    "这事你心里有数就行。": "ch-188",
    "帮我看下座儿。": "vb-068-lv0",
    "咦，我的手机呢？": "cg-196-ex",
    "我看你是不想混了。": "ch-189",
    "可以帮我看一下座位吗？": "vb-068-lv1",
    "啧，真可惜。": "cg-197-ex",
    "咱们都是自己人，别绕弯子了。": "ch-190",
    "不好意思，可否麻烦您帮我照看一下座位？": "vb-068-lv2",
    "同学们，早上好！": "cg-198-ex",
    "你这话里有话啊。": "ch-191",
    "再给条毯子呗。": "vb-069-lv0",
    "这就是我所爱的城市。": "cg-199-ex",
    "我就当没听见。": "ch-192",
    "你好，可以再给我一条毯子吗？": "vb-069-lv1",
    "中国之行很愉快。": "cg-200-ex",
    "看破不说破，大家都好过。": "ch-193",
    "您好，麻烦再帮我送一条毯子到房间，谢谢。": "vb-069-lv2",
    "我喜欢茶、咖啡等等。": "cg-201-ex",
    "人家只是客气一下，你别当真。": "ch-194",
    "回来带杯咖啡呗。": "vb-070-lv0",
    "我想买些水果之类的东西。": "cg-202-ex",
    "你这么说，我就放心了。": "ch-195",
    "能帮我带杯咖啡吗？": "vb-070-lv1",
    "买点零食什么的吧。": "cg-203-ex",
    "这事我做不了主，得看领导的意思。": "ch-196",
    "如果不麻烦的话，方便帮我带一杯咖啡吗？": "vb-070-lv2",
    "请把窗户关上。": "cg-204-ex",
    "你先别急，听我说完。": "ch-197",
    "不吃了，饱了。": "vb-071-lv0",
    "我的车被刮了。": "cg-205-ex",
    "咱们说话都留点余地。": "ch-198",
    "谢谢，我已经吃饱了。": "vb-071-lv1",
    "他让我等一会儿。": "cg-206-ex",
    "你先别急着拒绝，听我说完嘛。": "ch-199",
    "非常感谢，我已经很饱了，实在吃不下了。": "vb-071-lv2",
    "我跟他一起去。": "cg-207-ex",
    "这事儿咱俩心里明白就行。": "ch-200",
    "不用了，我自己看。": "vb-072-lv0",
    "今天比昨天冷。": "cg-208-ex",
    "画蛇添足。": "ch-206",
    "谢谢，我先自己看看。": "vb-072-lv1",
    "对于这件事，我不太清楚。": "cg-210-ex",
    "拍马屁。": "ch-207",
    "谢谢您的推荐，我想先自行看一看。": "vb-072-lv2",
    "我在看一本关于历史的书。": "cg-211-ex",
    "吃醋。": "ch-208",
    "不了，我回去。": "vb-073-lv0",
    "天慢慢暖起来了。": "cg-212-ex",
    "塞翁失马。": "ch-209",
    "谢谢，我还是回家吧。": "vb-073-lv1",
    "请你继续说下去。": "cg-213-ex",
    "一路顺风。": "ch-210",
    "谢谢你的好意，不过我还是回去了，明天还有事。": "vb-073-lv2",
    "大家安静下来。": "cg-214-ex",
    "辛苦了。": "ch-211",
    "最近手头紧。": "vb-074-lv0",
    "我想出来一个办法。": "cg-215-ex",
    "打太极。": "ch-212",
    "不好意思，我最近手头也有点紧。": "vb-074-lv1",
    "请过来一下。": "cg-216-ex",
    "加油。": "ch-213",
    "很抱歉，最近资金周转有些困难，恐怕帮不上忙。": "vb-074-lv2",
    "请把书递过去。": "cg-217-ex",
    "放鸽子。": "ch-214",
    "不用加料了。": "vb-075-lv0",
    "我说什么来着？": "cg-218-ex",
    "吹牛。": "ch-215",
    "不用加料了，谢谢。": "vb-075-lv1",
    "外边冷着呢。": "cg-219-ex",
    "走后门。": "ch-216",
    "谢谢，不需要额外加料，原味的就好。": "vb-075-lv2",
    "我怎么好意思哪。": "cg-220-ex",
    "打酱油。": "ch-217",
    "冷死了，吃火锅呗！": "vb-076-lv0",
    "那个啥，我忘了带钱包。": "cg-221-ex",
    "吃瓜。": "ch-218",
    "天这么冷，我们去吃火锅吧？": "vb-076-lv1",
    "嗯嗯，我听着呢。": "cg-222-ex",
    "破防了。": "ch-219",
    "天气这么冷，不如我们晚上一起去吃火锅吧。": "vb-076-lv2",
    "哦哦，原来在那儿！": "cg-223-ex",
    "躺平。": "ch-220",
    "充电宝借我呗。": "vb-077-lv0",
    "哎哟，好烫！": "cg-224-ex",
    "内卷。": "ch-221",
    "能借我一下充电宝吗？": "vb-077-lv1",
    "妈呀，这么多人啊！": "cg-225-ex",
    "给力。": "ch-222",
    "不好意思，可以把充电宝借我用一下吗？": "vb-077-lv2",
    "天哪，这也太贵了！": "cg-226-ex",
    "靠谱。": "ch-223",
    "走，请你喝奶茶！": "vb-078-lv0",
    "天啊，我忘了关火！": "cg-227-ex",
    "没门儿。": "ch-224",
    "今天想请你喝杯奶茶，不知道您是否赏脸？": "vb-078-lv2",
    "哇塞，这里真漂亮！": "cg-228-ex",
    "不客气。": "ch-225",
    "逛街去不？": "vb-079-lv0",
    "我去，好大的雨！": "cg-229-ex",
    "不好意思。": "ch-227",
    "有空一起去逛街吧？": "vb-079-lv1",
    "我的天，你什么时候来的？": "cg-230-ex",
    "小心眼。": "ch-228",
    "这个周末如有空闲，不如一同去逛逛街？": "vb-079-lv2",
    "好家伙，这么多吃的！": "cg-231-ex",
    "丢三落四。": "ch-229",
    "分了就分了，下一个更好。": "vb-080-lv0",
    "真的假的？你要来北京？": "cg-232-ex",
    "三心二意。": "ch-230",
    "别难过了，以后会遇到更合适的。": "vb-080-lv1",
    "是吗？我还不知道呢。": "cg-233-ex",
    "半途而废。": "ch-231",
    "我很理解你现在的心情，请相信未来一定会有更合适的缘分。": "vb-080-lv2",
    "是这样，我有个小请求。": "cg-234-ex",
    "一举两得。": "ch-232",
    "帮我看一眼呗。": "vb-081-lv0",
    "然后呢？后来怎么样了？": "cg-235-ex",
    "自相矛盾。": "ch-233",
    "方便帮我看一下这份稿子吗？": "vb-081-lv1",
    "那什么，你能帮我一下吗？": "cg-236-ex",
    "目瞪口呆。": "ch-234",
    "不好意思，方便请您抽空审阅一下这份初稿吗？": "vb-081-lv2",
    "怎么说，这个价格有点高。": "cg-237-ex",
    "七上八下。": "ch-235",
    "周五能交吧？": "vb-082-lv0",
    "你知道吧，这附近就这一家。": "cg-238-ex",
    "九牛一毛。": "ch-236",
    "请问我们周五前能完成吗？": "vb-082-lv1",
    "周末加班，你懂的。": "cg-239-ex",
    "井底之蛙。": "ch-237",
    "想跟您确认一下，本周五之前能否按期交付？": "vb-082-lv2",
    "你别说，这道菜还真不错。": "cg-240-ex",
    "亡羊补牢。": "ch-238",
    "改明天行不？": "vb-083-lv0",
    "不瞒你说，我也是第一次来。": "cg-241-ex",
    "入乡随俗。": "ch-239",
    "会议能改到明天吗？": "vb-083-lv1",
    "老实说，我不太喜欢这个颜色。": "cg-242-ex",
    "入木三分。": "ch-240",
    "不好意思，今天的会议想推迟到明天，不知是否方便？": "vb-083-lv2",
    "讲真，这个价格挺划算的。": "cg-243-ex",
    "出名要趁早。": "ch-241",
    "谢了啊，回头请你！": "vb-084-lv0",
    "说到底，还是钱的问题。": "cg-244-ex",
    "差不多先生。": "ch-242",
    "太感谢了，改天请你吃饭。": "vb-084-lv1",
    "话说，你明天有空吗？": "cg-245-ex",
    "门当户对。": "ch-243",
    "衷心感谢您的帮助，这份人情我记下了，改日定当答谢。": "vb-084-lv2",
    "话又说回来，他也挺不容易的。": "cg-246-ex",
    "纸上谈兵。": "ch-244",
    "宽限一天呗。": "vb-085-lv0",
    "这么一说，我就明白了。": "cg-247-ex",
    "塞牙缝。": "ch-245",
    "能宽限我一天吗？": "vb-085-lv1",
    "这么说吧，我们只能明天再试。": "cg-248-ex",
    "丢人现眼。": "ch-246",
    "不好意思，报告能否宽限一天递交？": "vb-085-lv2",
    "得了吧，你才不会去呢。": "cg-249-ex",
    "一塌糊涂。": "ch-247",
    "位置发我微信呗。": "vb-086-lv0",
    "拉倒吧，我不去了。": "cg-250-ex",
    "不三不四。": "ch-248",
    "能把位置发到我微信上吗？": "vb-086-lv1",
    "别逗了，这怎么可能？": "cg-251-ex",
    "稀里糊涂。": "ch-249",
    "方便把详细地址发到我的微信上吗？": "vb-086-lv2",
    "别闹，我在开会呢。": "cg-252-ex",
    "关我什么事。": "ch-250",
    "网不好，回头打给你。": "vb-087-lv0",
    "哦对了，明天要下雨。": "cg-253-ex",
    "这顿饭我请，下次你来。": "ch-256",
    "这边网络不太好，我稍后打给您。": "vb-087-lv1",
    "那倒是，早点睡比较好。": "cg-254-ex",
    "你发个红包呗。": "ch-257",
    "抱歉，这边网络不稳定，我稍后换一个号码与您联系。": "vb-087-lv2",
    "也是，我们还是别等了。": "cg-255-ex",
    "恭喜发财，红包拿来。": "ch-258",
    "明天十点，别忘了。": "vb-088-lv0",
    "确实，这家店很有名。": "cg-256-ex",
    "我拉你进个群。": "ch-259",
    "明天上午十点，我们不见不散。": "vb-088-lv1",
    "嗯呐，没问题！": "cg-257-ex",
    "你扫我还是我扫你？": "ch-260",
    "谨此确认明日上午十时的预约，届时恭候。": "vb-088-lv2",
    "好嘞，马上就来！": "cg-258-ex",
    "加个微信吧。": "ch-261",
    "回得真快，谢谢！": "vb-089-lv0",
    "得了，别说了。": "cg-259-ex",
    "我这有你的微信吗？": "ch-262",
    "谢谢你这么快回复。": "vb-089-lv1",
    "那个词怎么说来着？": "cg-260-ex",
    "你朋友圈发了什么好吃的？": "ch-263",
    "非常感谢您及时回复，效率真高。": "vb-089-lv2",
    "明天一起吃饭，咋样？": "cg-261-ex",
    "我在朋友圈看到了，真好看。": "ch-264",
    "你在哪儿呢？": "vb-090-lv0",
    "你啥时候回来？": "cg-262-ex",
    "记得转发一下啊。": "ch-265",
    "师傅，请问您现在到哪里了？": "vb-090-lv1",
    "有啥事儿你直接说。": "cg-263-ex",
    "这是正宗的，你尝尝。": "ch-266",
    "您好，请问您目前所在位置，我好提前下楼等候。": "vb-090-lv2",
    "得嘞，我这就去。": "cg-264-ex",
    "多吃点，别客气。": "ch-267",
    "能晚点退房吗？": "vb-091-lv0",
    "我先走了，回头见！": "cg-265-ex",
    "够了够了，真的吃不下了。": "ch-268",
    "请问可以晚一点退房吗？": "vb-091-lv1",
    "我有事先走了，明儿见！": "cg-266-ex",
    "你带点什么来就行了，别带贵的。": "ch-269",
    "您好，请问是否可以申请延迟退房？": "vb-091-lv2",
    "我先走啦！": "cg-267-ex",
    "我们组个局吧。": "ch-270",
    "票在哪儿买？": "vb-092-lv0",
    "太晚了，我撤了。": "cg-268-ex",
    "今晚有局吗？": "ch-271",
    "不好意思，请问景区门票在何处购买？": "vb-092-lv2",
    "这是啥玩意儿？": "cg-269-ex",
    "有什么好吃的？": "vb-093-lv0",
    "这家店忒贵了。": "cg-270-ex",
    "这个局你去吗？": "ch-272",
    "我去年去了日本。": "cl-005",
    "吃了吗？": "tb-09-real",
    "米饭": "vc-food-06",
    "长城真壮观！": "pl-01-phrase",
    "来半只北京烤鸭。": "cf-01-order",
    "请问这里有什么特色菜推荐吗？": "vb-093-lv1",
    "这家面贼好！": "cg-271-ex",
    "我请客，你不用掏钱。": "ch-273",
    "我想问一下，这个多少钱？": "cl-006",
    "我很忙。": "tb-10-tb",
    "一碗米饭": "vc-food-06-ex",
    "请问故宫的入口在哪儿？": "pl-02-phrase",
    "我们要一个鸳鸯锅。": "cf-02-order",
    "您好，请问本地有哪些值得一尝的特色菜？": "vb-093-lv2",
    "老远跑来一趟。": "cg-272-ex",
    "让一让，我去结账。": "ch-274",
    "我见到了我的朋友。": "cl-007",
    "最近忙得不行。": "tb-10-real",
    "面条": "vc-food-07",
    "天坛的祈年殿太美了。": "pl-03-phrase",
    "这个辣吗？": "cf-02-check",
    "去外滩哪个口？": "vb-094-lv0",
    "甭说了，我都懂。": "cg-273-ex",
    "都说了我来，你别争。": "ch-275",
    "我和她结婚了。": "cl-008",
    "再见，老师。": "tb-11-tb",
    "吃面条": "vc-food-07-ex",
    "外滩的夜景太漂亮了！": "pl-04-phrase",
    "我要微辣的麻辣烫。": "cf-03-order",
    "请问去外滩应该走哪个出口？": "vb-094-lv1",
    "都自己人，甭客气！": "cg-274-ex",
    "客随主便。": "ch-276",
    "她唱歌唱得很好听。": "cl-009",
    "拜拜，老师！": "tb-11-real",
    "面包": "vc-food-08",
    "豫园的小吃街很热闹。": "pl-05-phrase",
    "这个里面有花生吗？": "cf-04-check",
    "您好，烦请问一下，前往外滩应从哪个出口出站？": "vb-094-lv2",
    "甭担心，有我呢。": "cg-275-ex",
    "你随意就好，别太客气。": "ch-277",
    "他说话说得很慢。": "cl-010",
    "我不喜欢这个。": "tb-12-tb",
    "买面包": "vc-food-08-ex",
    "西湖边骑车很舒服。": "pl-06-phrase",
    "来几样点心。": "cf-05-order",
    "师傅，快点儿！": "vb-095-lv0",
    "没准他已经到了。": "cg-276-ex",
    "我是穷人，月底吃土。": "ch-278",
    "他比我高。": "cl-011",
    "这个我不太喜欢。": "tb-12-real",
    "饺子": "vc-food-09",
    "拙政园一定要去看看。": "pl-07-phrase",
    "来一碗担担面。": "cf-06-order",
    "师傅，不好意思，时间比较紧，麻烦您尽量快一些。": "vb-095-lv2",
    "我也没辙了。": "cg-277-ex",
    "AA吧，这样大家都没压力。": "ch-279",
    "我太喜欢它了。": "cl-012",
    "太棒了！绝了！": "tb-13-real",
    "包饺子": "vc-food-09-ex",
    "黄山的云海像画一样。": "pl-08-phrase",
    "来一碗牛肉面，细面。": "cf-07-order",
    "新手机挺酷啊！": "vb-096-lv0",
    "这件事我搞不定。": "cg-278-ex",
    "这次AA，下次我请。": "ch-280",
    "我把书看完了。": "cl-013",
    "请等一等。": "tb-14-tb",
    "包子": "vc-food-10",
    "兵马俑太震撼了。": "pl-09-phrase",
    "来十串羊肉串。": "cf-08-order",
    "你的新手机真好看。": "vb-096-lv1",
    "今天累趴了。": "cg-279-ex",
    "你就吹吧。": "ch-281",
    "我想请你帮我。": "cl-014",
    "稍等一下。": "tb-14-real",
    "两个肉包子": "vc-food-10-ex",
    "在城墙上骑自行车太好玩了。": "pl-10-phrase",
    "来一份麻婆豆腐，微辣。": "cf-10-order",
    "这款新手机设计考究，很有品味。": "vb-096-lv2",
    "我饿死了，快吃饭吧。": "cg-280-ex",
    "真的假的？你没骗我吧？": "ch-282",
    "这个问题很难。": "cl-015",
    "没事儿，不客气。": "tb-15-real",
    "馒头": "vc-food-11",
    "熊猫宝宝太可爱了！": "pl-11-phrase",
    "来一块鸡排，加辣。": "cf-11-order",
    "吃得太好了，谢谢！": "vb-097-lv0",
    "我吃撑死了。": "cg-281-ex",
    "我跟你说个事，你别告诉别人。": "ch-283",
    "你去过北京吗？": "cl-016",
    "我是美国人。": "tb-16-tb",
    "一个馒头": "vc-food-11-ex",
    "晚上去洪崖洞最好看。": "pl-12-phrase",
    "一杯珍珠奶茶，半糖少冰。": "cf-12-order",
    "今天吃得太好了，谢谢你！": "vb-097-lv1",
    "快点，要迟到了！": "cg-282-ex",
    "这事你可别说出去啊。": "ch-284",
    "我不太明白为什么会这样。": "cl-017",
    "我从美国来的。": "tb-16-real",
    "粥": "vc-food-12",
    "这里的山好高啊！": "pl-13-phrase",
    "我对牛奶过敏，有不含奶的吗？": "cf-12-check",
    "非常感谢您的盛情款待，今晚的饭菜令人难忘。": "vb-097-lv2",
    "慢点，小心路滑！": "cg-283-ex",
    "来，加个菜，别嫌少。": "ch-285",
    "我不太明白。": "cl-018",
    "我想要一杯水。": "tb-17-tb",
    "喝粥": "vc-food-12-ex",
    "坐船游漓江太美了。": "pl-14-phrase",
    "来一碗台湾牛肉面。": "cf-13-order",
    "拍得真好！": "vb-098-lv0",
    "等一下，我马上好。": "cg-284-ex",
    "你这人太不够意思了。": "ch-286",
    "我以前从来没去过中国。": "cl-020",
    "来杯水。": "tb-17-real",
    "鸡蛋": "vc-food-13",
    "西街的咖啡店很多。": "pl-15-phrase",
    "不要放葱，可以吗？": "cf-14-check",
    "这张照片拍得真好看。": "vb-098-lv1",
    "借过一下，谢谢！": "cg-286-ex",
    "怎么不早说？我都安排好了。": "ch-287",
    "我是在北京出生的。": "cl-021",
    "他去了学校。": "tb-18-tb",
    "炒鸡蛋": "vc-food-13-ex",
    "丽江古城的晚上很浪漫。": "pl-16-phrase",
    "来一份番茄炒蛋。": "cf-15-order",
    "这张照片构图讲究，光影动人，实在是佳作。": "vb-098-lv2",
    "问一下，这附近有地铁吗？": "cg-287-ex",
    "上次你说的那个事，还算数吗？": "ch-288",
    "你家在哪儿？": "cl-022",
    "他去学校了。": "tb-18-real",
    "汤": "vc-food-14",
    "石林的石头形状真奇怪。": "pl-17-phrase",
    "来一份东坡肉。": "cf-16-order",
    "画得真棒！": "vb-099-lv0",
    "麻烦你帮我看看。": "cg-288-ex",
    "你请客我可就不客气了。": "ch-289",
    "你什么时候来这儿的？": "cl-024",
    "这个很好吃。": "tb-19-tb",
    "酸辣汤": "vc-food-14-ex",
    "黄鹤楼上能看到长江。": "pl-18-phrase",
    "来一份宫保鸡丁，微辣。": "cf-17-order",
    "画得真好，真厉害！": "vb-099-lv1",
    "帮个忙呗。": "cg-289-ex",
    "下次来我家玩，我给你做好吃的。": "ch-290",
    "他不想去，我也不想。": "cl-025",
    "这个真好吃！": "tb-19-real",
    "点菜": "vc-food-15-ex",
    "栈桥那边的海很蓝。": "pl-19-phrase",
    "来一份鱼香肉丝。": "cf-18-order",
    "这幅画构思新颖，色彩明快，很有天赋。": "vb-099-lv2",
    "这事儿我说了算。": "cg-290-ex",
    "你家离这儿远吗？": "ch-291",
    "我一边走一边聊着天。": "cl-026",
    "有点累。": "tb-21-real",
    "肉": "vc-food-16",
    "鼓浪屿很适合散步。": "pl-20-phrase",
    "来一张葱油饼。": "cf-19-order",
    "恭喜升职！": "vb-100-lv0",
    "今天你请客哦！": "cg-291-ex",
    "今天我可要好好宰你一顿。": "ch-292",
    "我们能不能不去了？": "cl-027",
    "你哪儿人？": "tb-22-real",
    "红烧肉": "vc-food-16-ex",
    "冰雕好漂亮，就是太冷了！": "pl-21-phrase",
    "来一个煎饼果子，加蛋。": "cf-20-order",
    "恭喜你升职，真替你高兴！": "vb-100-lv1",
    "咱走吧！": "cg-292-ex",
    "一起去唱K吧。": "ch-293",
    "他没来。": "cl-028",
    "我在学习中文。": "tb-23-tb",
    "牛肉": "vc-food-17",
    "布达拉宫在山上，很壮观。": "pl-22-phrase",
    "来一份生煎包。": "cf-21-order",
    "衷心祝贺您荣升，实至名归。": "vb-100-lv2",
    "咱俩一起去吧。": "cg-293-ex",
    "要不要一起打游戏？": "ch-294",
    "因为下雨了，所以我带了伞。": "cl-029",
    "我在学中文呢。": "tb-23-real",
    "牛肉面": "vc-food-17-ex",
    "莫高窟的壁画太精美了。": "pl-23-phrase",
    "来一碗芒果西米露。": "cf-22-order",
    "我老公今天加班。": "cg-294-ex",
    "咱们多久没见了？得聚聚了。": "ch-295",
    "我大概每年去一次。": "cl-030",
    "现在已经很晚了。": "tb-24-tb",
    "猪肉": "vc-food-18",
    "台北101的观景台视野很好。": "pl-24-phrase",
    "来两个蛋挞。": "cf-23-order",
    "我老婆喜欢逛街。": "cg-295-ex",
    "你们那边下雨了吗？": "ch-296",
    "我把书放在桌子上了。": "cl-032",
    "坐吧，随便坐。": "tb-25-real",
    "猪肉饺子": "vc-food-18-ex",
    "这里的宝贝真多。": "pl-25-phrase",
    "来一份猪肉白菜饺子。": "cf-24-order",
    "我去上厕所。": "cg-296-ex",
    "我在群里@你了，你看到了吗？": "ch-297",
    "请帮我开一下门。": "cl-033",
    "不要客气。": "tb-26-tb",
    "鸡肉": "vc-food-19",
    "九份的夜景像电影一样。": "pl-26-phrase",
    "来一串糖葫芦。": "cf-25-order",
    "我先挂了，回头聊。": "cg-297-ex",
    "这个群好热闹啊。": "ch-298",
    "我去超市买东西了。": "cl-035",
    "这是我的朋友。": "tb-27-tb",
    "宫保鸡丁": "vc-food-19-ex",
    "太鲁阁的峡谷太震撼了。": "pl-27-phrase",
    "来一份臭豆腐，加辣。": "cf-26-order",
    "这件事真费心了。": "cg-298-ex",
    "大家都到齐了吗？": "ch-299",
    "我把钱丢在路上了。": "cl-036",
    "这是我朋友。": "tb-27-real",
    "鱼": "vc-food-20",
    "山顶看夜景最美。": "pl-28-phrase",
    "来一碗酸辣粉，微辣。": "cf-27-order",
    "您留步，不用送了。": "cg-299-ex",
    "那我们下次再聚。": "ch-300",
    "如果不早点儿出发，我们会迟到的。": "cl-038",
    "我忘了。": "tb-28-tb",
    "清蒸鱼": "vc-food-20-ex",
    "大三巴牌坊前有很多游客。": "pl-29-phrase",
    "来一个肉夹馍，瘦肉多一点。": "cf-28-order",
    "慢走，有空再来！": "cg-300-ex",
    "你说得有一点道理。": "cl-039",
    "啊，忘啦！": "tb-28-real",
    "虾": "vc-food-21",
    "驳二的展览很有创意。": "pl-30-phrase",
    "来一笼烧卖。": "cf-29-order",
    "你也是这么想的吗？": "cl-040",
    "我不知道。": "tb-29-tb",
    "虾饺": "vc-food-21-ex",
    "一碗豆浆，两根油条。": "cf-30-order",
    "您请坐，先喝口茶。": "cl-045",
    "我哪知道？不清楚。": "tb-29-real",
    "蔬菜": "vc-food-22",
    "这是我的拙见，请您指正。": "cl-046",
    "你去过中国吗？": "tb-30-tb",
    "炒蔬菜": "vc-food-22-ex",
    "您这么说，我不敢苟同。": "cl-047",
    "你去过中国没？": "tb-30-real",
    "水果": "vc-food-23",
    "我有一点不同的看法，供您参考。": "cl-048",
    "明天见。": "tb-31-tb",
    "买水果": "vc-food-23-ex",
    "想跟您请教一个问题。": "cl-049",
    "明天见啊！拜！": "tb-31-real",
    "苹果": "vc-food-24",
    "受教了，多谢指点。": "cl-050",
    "你很漂亮。": "tb-33-tb",
    "削苹果": "vc-food-24-ex",
    "给您添麻烦了，实在不好意思。": "cl-052",
    "你长得真好看。": "tb-33-real",
    "香蕉": "vc-food-25",
    "感谢您大驾光临。": "cl-053",
    "请问，厕所在哪里？": "tb-34-tb",
    "一根香蕉": "vc-food-25-ex",
    "欢迎光临寒舍。": "cl-054",
    "我没事。": "tb-35-tb",
    "西瓜": "vc-food-26",
    "令尊最近身体可好？": "cl-055",
    "没事儿。": "tb-35-real",
    "切西瓜": "vc-food-26-ex",
    "家父最近身体很好。": "cl-056",
    "不好意思，来晚了。": "tb-36-real",
    "葡萄": "vc-food-27",
    "令爱真是乖巧可爱。": "cl-057",
    "请问你今年多大年纪？": "tb-37-tb",
    "一串葡萄": "vc-food-27-ex",
    "这是犬子。": "cl-058",
    "请给我发电子邮件。": "tb-38-tb",
    "橘子": "vc-food-28",
    "这是我内人。": "cl-059",
    "发我微信就行。": "tb-38-real",
    "剥橘子": "vc-food-28-ex",
    "请问您今年高寿？": "cl-060",
    "天气很好。": "tb-39-tb",
    "草莓": "vc-food-29",
    "我最近身体欠安。": "cl-061",
    "今天天儿不错。": "tb-39-real",
    "草莓蛋糕": "vc-food-29-ex",
    "请问您这是去哪儿？": "cl-062",
    "我很高兴认识你。": "tb-40-tb",
    "蛋糕": "vc-food-30",
    "想向您讨教一下。": "cl-063",
    "认识你很高兴！": "tb-40-real",
    "生日蛋糕": "vc-food-30-ex",
    "承蒙关照，谢谢您。": "cl-064",
    "我想点外卖。": "tb-45-tb",
    "冰淇淋": "vc-food-31",
    "抱歉让您久等了。": "cl-065",
    "点个外卖吧。": "tb-45-real",
    "吃冰淇淋": "vc-food-31-ex",
    "恕不奉陪了。": "cl-066",
    "请帮我们拍照片。": "tb-46-tb",
    "糖": "vc-food-32",
    "我先告辞了。": "cl-067",
    "麻烦帮我们拍张照。": "tb-46-real",
    "加糖": "vc-food-32-ex",
    "请您多保重。": "cl-068",
    "请问，火车站怎么走？": "tb-47-tb",
    "盐": "vc-food-33",
    "感谢您的厚爱，愧不敢当。": "cl-069",
    "火车站怎么走啊？": "tb-47-real",
    "放点盐": "vc-food-33-ex",
    "您说得很有道理，我受益匪浅。": "cl-070",
    "我饿了。": "tb-48-tb",
    "辣椒": "vc-food-34",
    "您过奖了，不敢当。": "cl-071",
    "饿死了，吃点啥？": "tb-48-real",
    "不要辣椒": "vc-food-34-ex",
    "本人能力有限，还请您多指教。": "cl-072",
    "我用手机付款。": "tb-49-tb",
    "酱油": "vc-food-35",
    "我献丑了，请大家多包涵。": "cl-073",
    "我扫你吧。": "tb-49-real",
    "加点酱油": "vc-food-35-ex",
    "劳驾，借过一下。": "cl-074",
    "请问无线网的密码是什么？": "tb-50-tb",
    "醋": "vc-food-36",
    "有劳您帮个忙。": "cl-075",
    "Wi-Fi密码多少？": "tb-50-real",
    "放醋": "vc-food-36-ex",
    "我恭候您的大驾。": "cl-076",
    "我正在去那里。": "tb-51-tb",
    "蒜": "vc-food-37",
    "冒昧打扰，请别见怪。": "cl-077",
    "快到了快到了。": "tb-51-real",
    "大蒜": "vc-food-37-ex",
    "改日再来拜访您。": "cl-078",
    "谢谢你的礼物。": "tb-52-tb",
    "葱": "vc-food-38",
    "小小意思，不成敬意。": "cl-079",
    "哎呀，还带东西干嘛！": "tb-52-real",
    "葱花": "vc-food-38-ex",
    "今后还请多多关照。": "cl-080",
    "慢点儿说。": "tb-53-real",
    "豆腐": "vc-food-39",
    "我要去买东西。": "cl-085",
    "我已经吃饱了。": "tb-54-tb",
    "麻婆豆腐": "vc-food-39-ex",
    "你真好。": "cl-086",
    "吃撑了，走不动了。": "tb-54-real",
    "炒饭": "vc-food-40",
    "我认为你的意见是对的。": "cl-087",
    "我们现在出发吧。": "tb-55-tb",
    "蛋炒饭": "vc-food-40-ex",
    "我对中国文化有兴趣。": "cl-088",
    "走喽！": "tb-55-real",
    "火锅": "vc-food-41",
    "我的眼睛很好 / 我视力很好。": "cl-089",
    "我同意你的意见。": "tb-56-tb",
    "吃火锅": "vc-food-41-ex",
    "他知道这个饭店在哪里。": "cl-090",
    "同意！没毛病！": "tb-56-real",
    "小吃": "vc-food-42",
    "我在美国住了三年了。": "cl-091",
    "请你决定。": "tb-57-tb",
    "路边小吃": "vc-food-42-ex",
    "请你说慢一点儿。": "cl-093",
    "不要着急。": "tb-58-tb",
    "早餐": "vc-food-43",
    "我们在车站见面。": "cl-094",
    "不急不急。": "tb-58-real",
    "吃早餐": "vc-food-43-ex",
    "这本书很有意思，我已经读完了。": "cl-095",
    "这很有趣。": "tb-59-tb",
    "午餐": "vc-food-44",
    "我以前从来没吃过。": "cl-096",
    "笑死我了！": "tb-59-real",
    "吃午餐": "vc-food-44-ex",
    "他有三个小孩子。": "cl-097",
    "请推荐一道菜。": "tb-60-tb",
    "晚餐": "vc-food-45",
    "我很喜欢中国菜。": "cl-098",
    "老板，有啥好吃的？": "tb-60-real",
    "吃晚餐": "vc-food-45-ex",
    "你昨天吃饭了吗？": "cl-099",
    "请小心。": "tb-69-tb",
    "菜单": "vc-food-46",
    "我想要一杯咖啡。": "cl-100",
    "小心点！": "tb-69-real",
    "看菜单": "vc-food-46-ex",
    "他不太高。": "cl-101",
    "你怎么了？": "tb-70-tb",
    "扫码点菜": "vc-food-47-ex",
    "我手机昨天在车上丢了。": "cl-102",
    "咋了？": "tb-70-real",
    "打包": "vc-food-48",
    "昨天的会议很顺利。": "cl-103",
    "我为你感到难过。": "tb-71-tb",
    "打包带走": "vc-food-48-ex",
    "请你把门关一下。": "cl-104",
    "真替你难受。": "tb-71-real",
    "味道": "vc-food-49",
    "我知道他住在北京。": "cl-105",
    "请你过来。": "tb-72-tb",
    "味道不错": "vc-food-49-ex",
    "今天天气非常好。": "cl-106",
    "过来一下。": "tb-72-real",
    "太辣了": "vc-food-50-ex",
    "我给了他一本书。": "cl-107",
    "我马上来。": "tb-73-tb",
    "便宜": "vc-shop-06",
    "我们明天早上在咖啡店见面吧。": "cl-108",
    "马上到！": "tb-73-real",
    "便宜一点": "vc-shop-06-ex",
    "我每天走回家。": "cl-110",
    "需要多长时间？": "tb-74-tb",
    "付款": "vc-shop-07",
    "他说他不来了。": "cl-111",
    "要多久？": "tb-74-real",
    "扫码付款": "vc-shop-07-ex",
    "妈妈做的菜很好吃。": "cl-112",
    "没事没事。": "tb-75-real",
    "现金": "vc-shop-08",
    "我家离这儿有一段路。": "cl-113",
    "我不确定。": "tb-76-tb",
    "付现金": "vc-shop-08-ex",
    "你昨天去哪儿了？": "cl-114",
    "我也说不准。": "tb-76-real",
    "刷卡": "vc-shop-09",
    "他的汉语说得非常好。": "cl-115",
    "请你帮我一个忙。": "tb-77-tb",
    "微信": "vc-shop-10",
    "我们三个人都去了。": "cl-116",
    "我不介意。": "tb-78-tb",
    "加个微信": "vc-shop-10-ex",
    "我昨天看了一部很好的电影。": "cl-117",
    "没事儿，我不介意。": "tb-78-real",
    "支付宝": "vc-shop-11",
    "请帮我一个忙。": "cl-118",
    "我可以看菜单吗？": "tb-79-tb",
    "用支付宝付": "vc-shop-11-ex",
    "我不太懂这个意思。": "cl-119",
    "菜单给我看看。": "tb-79-real",
    "二维码": "vc-shop-12",
    "我已经把作业做完了。": "cl-120",
    "一共多少？": "tb-80-real",
    "扫二维码": "vc-shop-12-ex",
    "我的手机坏了，我打不了电话。": "cl-125",
    "你先请。": "tb-81-tb",
    "收据": "vc-shop-13",
    "他个子很高，头发也很长。": "cl-126",
    "您先来。": "tb-81-real",
    "要收据吗？": "vc-shop-13-ex",
    "这本书我看过了，很有意思。": "cl-127",
    "今天我请，别抢。": "tb-82-real",
    "发票": "vc-shop-14",
    "我去过北京两次，还去了上海。": "cl-128",
    "我们平摊吧。": "tb-83-tb",
    "开发票": "vc-shop-14-ex",
    "我想去中国学中文。": "cl-129",
    "AA吧！": "tb-83-real",
    "零钱": "vc-shop-15",
    "我明天要去北京，你想一起去吗？": "cl-130",
    "你能送我吗？": "tb-84-tb",
    "没零钱": "vc-shop-15-ex",
    "我的两个朋友来了。": "cl-131",
    "带我一程呗。": "tb-84-real",
    "找零": "vc-shop-16",
    "两个人在门口。": "cl-132",
    "我回家了。": "tb-85-tb",
    "找您零钱": "vc-shop-16-ex",
    "我一会儿就回去。": "cl-135",
    "我回来了！": "tb-85-real",
    "打折": "vc-shop-17",
    "明天我再来吧。": "cl-136",
    "欢迎回家。": "tb-86-tb",
    "打五折": "vc-shop-17-ex",
    "我一个小时后到。": "cl-137",
    "回来啦！": "tb-86-real",
    "免税": "vc-shop-18",
    "我刚到，他就走了。": "cl-138",
    "晚安。": "tb-87-tb",
    "可以免税吗？": "vc-shop-18-ex",
    "我送你回家吧，方便吗？": "cl-139",
    "早点睡！": "tb-87-real",
    "商品": "vc-shop-19",
    "这件事我来帮你。": "cl-140",
    "你睡得好吗？": "tb-88-tb",
    "商品很多": "vc-shop-19-ex",
    "我们去看看那家饭店吧。": "cl-141",
    "睡得咋样？": "tb-88-real",
    "购物": "vc-shop-20",
    "这个菜很好吃，你尝尝。": "cl-142",
    "周末你有空吗？": "tb-89-tb",
    "去购物": "vc-shop-20-ex",
    "麻烦结一下账。": "cl-143",
    "周末有空没？": "tb-89-real",
    "商店": "vc-shop-21",
    "我打个车。": "cl-145",
    "我很愿意。": "tb-90-tb",
    "小商店": "vc-shop-21-ex",
    "我戴上帽子吧。": "cl-146",
    "行啊，走起！": "tb-90-real",
    "超市": "vc-shop-22",
    "把你的伞带上。": "cl-147",
    "我们保持联系。": "tb-91-tb",
    "逛超市": "vc-shop-22-ex",
    "让我开一下灯。": "cl-148",
    "常联系啊！": "tb-91-real",
    "商场": "vc-shop-23",
    "我想借一下你的笔。": "cl-149",
    "请保重。": "tb-92-tb",
    "逛商场": "vc-shop-23-ex",
    "我明天还你钱。": "cl-150",
    "多保重身体。": "tb-92-real",
    "市场": "vc-shop-24",
    "这次体验真有意思。": "cl-151",
    "地铁怎么走啊？": "tb-93-real",
    "菜市场": "vc-shop-24-ex",
    "我生他的气了。": "cl-152",
    "请等我一下。": "tb-94-tb",
    "衣服": "vc-shop-25",
    "对不起，打扰你了。": "cl-153",
    "等我一下啊！": "tb-94-real",
    "买衣服": "vc-shop-25-ex",
    "这本书我买了两个月了。": "cl-154",
    "我不需要。": "tb-95-tb",
    "裤子": "vc-shop-26",
    "他手机丢了，很着急。": "cl-155",
    "不用了，谢谢。": "tb-95-real",
    "试裤子": "vc-shop-26-ex",
    "我们去他家做客了一次。": "cl-156",
    "我可以做到。": "tb-96-tb",
    "裙子": "vc-shop-27",
    "这个字我不认识。": "cl-157",
    "包在我身上！": "tb-96-real",
    "一条裙子": "vc-shop-27-ex",
    "我想买一部新手机。": "cl-158",
    "请放心。": "tb-97-tb",
    "鞋子": "vc-shop-28",
    "请出示你们的护照。": "cl-159",
    "放心吧。": "tb-97-real",
    "试鞋": "vc-shop-28-ex",
    "他说话说得很快。": "cl-160",
    "你说得对。": "tb-98-tb",
    "帽子": "vc-shop-29",
    "请问有什么可以帮您的？": "cl-166",
    "说得对！": "tb-98-real",
    "戴帽子": "vc-shop-29-ex",
    "我有点儿不舒服。": "cl-167",
    "我也这样认为。": "tb-99-tb",
    "包": "vc-shop-30",
    "我们开动吧。": "cl-168",
    "我也是这么想的。": "tb-99-real",
    "新包": "vc-shop-30-ex",
    "真是太感谢了。": "cl-169",
    "我可以问你一个问题吗？": "tb-100-tb",
    "手表": "vc-shop-31",
    "彼此彼此。": "cl-170",
    "问你个事儿呗。": "tb-100-real",
    "买手表": "vc-shop-31-ex",
    "这事儿我也没办法。": "cl-171",
    "对不起，我开会迟到了。": "tb-101-tb",
    "眼镜": "vc-shop-32",
    "我有点儿担心。": "cl-172",
    "不好意思，路上堵了，来晚了。": "tb-101-real",
    "戴眼镜": "vc-shop-32-ex",
    "今天不太方便。": "cl-173",
    "请把报告交给我。": "tb-102-tb",
    "化妆品": "vc-shop-33",
    "借过一下。": "cl-174",
    "报告弄好了吗？发我一份。": "tb-102-real",
    "卖化妆品": "vc-shop-33-ex",
    "这不太好吧？": "cl-175",
    "我今天必须加班。": "tb-103-tb",
    "尺寸": "vc-shop-34",
    "没事儿，我等你。": "cl-176",
    "今天又得加班。": "tb-103-real",
    "什么尺寸？": "vc-shop-34-ex",
    "怪我。": "cl-179",
    "我想请一天假。": "tb-104-tb",
    "大小": "vc-shop-35",
    "我抽不开身。": "cl-180",
    "我明天想请个假。": "tb-104-real",
    "大小合适": "vc-shop-35-ex",
    "我不太同意。": "cl-181",
    "这个工作什么时候完成？": "tb-105-tb",
    "颜色": "vc-shop-36",
    "你说话真直接。": "cl-182",
    "那个事儿弄得怎么样了？": "tb-105-real",
    "什么颜色？": "vc-shop-36-ex",
    "不好意思，我没注意。": "cl-183",
    "现在会议开始。": "tb-106-tb",
    "红色": "vc-shop-37",
    "别太辛苦了。": "cl-184",
    "好，咱们开始吧。": "tb-106-real",
    "红色的": "vc-shop-37-ex",
    "我不知道该说什么。": "cl-185",
    "我已经收到你的邮件。": "tb-107-tb",
    "黑色": "vc-shop-38",
    "你就信我一次吧。": "cl-186",
    "邮件收到了，马上回你。": "tb-107-real",
    "黑色的": "vc-shop-38-ex",
    "行了，不说了。": "cl-187",
    "请把文件发给我。": "tb-108-tb",
    "白色": "vc-shop-39",
    "嘴真甜。": "cl-188",
    "文件发我一下。": "tb-108-real",
    "白色的": "vc-shop-39-ex",
    "不是我一个人能定的。": "cl-190",
    "咱几点碰头？": "tb-109-real",
    "蓝色": "vc-shop-40",
    "实在不好意思，打扰您了。": "cl-191",
    "我建议我们这样做。": "tb-110-tb",
    "蓝色的": "vc-shop-40-ex",
    "这事儿你可别说出去。": "cl-192",
    "要不咱们这样弄？": "tb-110-real",
    "试衣间": "vc-shop-41",
    "咱们干了这一杯吧。": "cl-193",
    "对不起，我做不到。": "tb-111-tb",
    "试衣间在哪？": "vc-shop-41-ex",
    "我有点儿生气。": "cl-194",
    "这个我真弄不了，实在抱歉。": "tb-111-real",
    "试穿": "vc-shop-42",
    "别闹了。": "cl-195",
    "你能帮助我吗？": "tb-112-tb",
    "退换": "vc-shop-43",
    "你误会了。": "cl-196",
    "能帮我个忙吗？": "tb-112-real",
    "可以退换吗？": "vc-shop-43-ex",
    "让我想想。": "cl-197",
    "会议到此结束。": "tb-113-tb",
    "退款": "vc-shop-44",
    "谢谢你的一片好意。": "cl-198",
    "今天就到这儿吧。": "tb-113-real",
    "申请退款": "vc-shop-44-ex",
    "没问题了。": "cl-199",
    "我已经完成了任务。": "tb-114-tb",
    "优惠": "vc-shop-45",
    "我抽空过去。": "cl-200",
    "活儿干完了。": "tb-114-real",
    "有优惠吗？": "vc-shop-45-ex",
    "我们休息一下吧。": "tb-115-tb",
    "会员": "vc-shop-46",
    "歇会儿吧。": "tb-115-real",
    "会员卡": "vc-shop-46-ex",
    "我已经解决了这个问题。": "tb-116-tb",
    "积分": "vc-shop-47",
    "搞定！": "tb-116-real",
    "用积分": "vc-shop-47-ex",
    "让我们讨论这个问题。": "tb-117-tb",
    "快递": "vc-shop-48",
    "这事咱商量商量。": "tb-117-real",
    "寄快递": "vc-shop-48-ex",
    "我没有听清楚。": "tb-118-tb",
    "包裹": "vc-shop-49",
    "啊？没听清，再说一遍。": "tb-118-real",
    "取包裹": "vc-shop-49-ex",
    "我的电话信号不好。": "tb-119-tb",
    "购物袋": "vc-shop-50",
    "我这边信号不太好，听不清。": "tb-119-real",
    "要购物袋吗？": "vc-shop-50-ex",
    "我稍后给你打电话。": "tb-120-tb",
    "机场": "vc-place-06",
    "回头我给你打过去。": "tb-120-real",
    "去机场": "vc-place-06-ex",
    "请问你的微信号是多少？": "tb-121-tb",
    "飞机": "vc-place-07",
    "加个微信吧？": "tb-121-real",
    "坐飞机": "vc-place-07-ex",
    "我给你发了一条信息。": "tb-122-tb",
    "火车": "vc-place-08",
    "我给你发消息了，看一下。": "tb-122-real",
    "坐火车": "vc-place-08-ex",
    "我已经收到你的消息。": "tb-123-tb",
    "高铁": "vc-place-09",
    "收到，马上看。": "tb-123-real",
    "坐高铁": "vc-place-09-ex",
    "我们可以语音通话吗？": "tb-124-tb",
    "汽车": "vc-place-10",
    "打个语音？": "tb-124-real",
    "坐汽车": "vc-place-10-ex",
    "手机静音了啊。": "tb-125-real",
    "自行车": "vc-place-11",
    "我的手机没有电了。": "tb-126-tb",
    "骑自行车": "vc-place-11-ex",
    "手机快没电了。": "tb-126-real",
    "票": "vc-place-12",
    "我错过了你的电话。": "tb-127-tb",
    "一张票": "vc-place-12-ex",
    "刚才没接到你电话。": "tb-127-real",
    "车票": "vc-place-13",
    "我们以后再谈这件事。": "tb-128-tb",
    "买车票": "vc-place-13-ex",
    "这个回头再说。": "tb-128-real",
    "站": "vc-place-14",
    "我看了你的朋友圈。": "tb-129-tb",
    "下一站": "vc-place-14-ex",
    "看你朋友圈了，去哪儿玩了？": "tb-129-real",
    "出口": "vc-place-15",
    "请把照片发给我。": "tb-130-tb",
    "出口在哪？": "vc-place-15-ex",
    "照片发我看看。": "tb-130-real",
    "入口": "vc-place-16",
    "我刚才发错了消息。": "tb-131-tb",
    "入口在这边": "vc-place-16-ex",
    "哎呀发错了，撤回了。": "tb-131-real",
    "左": "vc-place-17",
    "我可以试穿这件衣服吗？": "tb-132-tb",
    "往左转": "vc-place-17-ex",
    "这件能试试吗？": "tb-132-real",
    "右": "vc-place-18",
    "这件衣服太大了。": "tb-133-tb",
    "往右转": "vc-place-18-ex",
    "这个码太大了，有小一号吗？": "tb-133-real",
    "前": "vc-place-19",
    "我想退还这个商品。": "tb-134-tb",
    "往前走": "vc-place-19-ex",
    "我可以用信用卡付款吗？": "tb-135-tb",
    "后": "vc-place-20",
    "能刷卡吗？": "tb-135-real",
    "在后面": "vc-place-20-ex",
    "这个有其他颜色吗？": "tb-136-tb",
    "上": "vc-place-21",
    "有别的色吗？": "tb-136-real",
    "上车": "vc-place-21-ex",
    "请帮我包装一下。": "tb-137-tb",
    "下": "vc-place-22",
    "帮我包起来吧。": "tb-137-real",
    "下车": "vc-place-22-ex",
    "我们去购物吧。": "tb-139-tb",
    "在这里": "vc-place-23-ex",
    "走，逛街去。": "tb-139-real",
    "那里": "vc-place-24",
    "这个已经卖完了。": "tb-140-tb",
    "在那里": "vc-place-24-ex",
    "这个卖没了。": "tb-140-real",
    "地图": "vc-place-25",
    "我只是看一看。": "tb-141-tb",
    "看地图": "vc-place-25-ex",
    "随便看看。": "tb-141-real",
    "路": "vc-place-26",
    "我要买两个。": "tb-142-tb",
    "这条路": "vc-place-26-ex",
    "来俩。": "tb-142-real",
    "街": "vc-place-27",
    "这是您的找零。": "tb-143-tb",
    "逛街": "vc-place-27-ex",
    "找你零钱，拿好。": "tb-143-real",
    "医院": "vc-place-28",
    "这个价格合理吗？": "tb-144-tb",
    "去医院": "vc-place-28-ex",
    "这价钱合适吗？": "tb-144-real",
    "银行": "vc-place-29",
    "我在网上买了这个东西。": "tb-145-tb",
    "去银行": "vc-place-29-ex",
    "这个网上买的。": "tb-145-real",
    "邮局": "vc-place-30",
    "你的快递已经到达。": "tb-146-tb",
    "邮局在哪？": "vc-place-30-ex",
    "快递到了，去拿一下。": "tb-146-real",
    "学校": "vc-place-31",
    "这个菜辣不辣？": "tb-147-tb",
    "在学校": "vc-place-31-ex",
    "请不要放辣椒。": "tb-148-tb",
    "公园": "vc-place-32",
    "不要辣啊。": "tb-148-real",
    "去公园": "vc-place-32-ex",
    "请把这些食物打包。": "tb-149-tb",
    "厕所": "vc-place-33",
    "剩下的打包。": "tb-149-real",
    "厕所在哪？": "vc-place-33-ex",
    "我们去食堂吃饭吧。": "tb-150-tb",
    "洗手间": "vc-place-34",
    "走，食堂吃饭去。": "tb-150-real",
    "借用洗手间": "vc-place-34-ex",
    "我不能吃辣的食物。": "tb-151-tb",
    "餐厅": "vc-place-35",
    "我吃不了辣。": "tb-151-real",
    "找餐厅": "vc-place-35-ex",
    "这个菜太咸了。": "tb-152-tb",
    "博物馆": "vc-place-36",
    "有点咸了。": "tb-152-real",
    "参观博物馆": "vc-place-36-ex",
    "我可以再要一杯吗？": "tb-153-tb",
    "图书馆": "vc-place-37",
    "再来一杯。": "tb-153-real",
    "去图书馆": "vc-place-37-ex",
    "这道菜非常美味。": "tb-154-tb",
    "广场": "vc-place-38",
    "这菜绝了！": "tb-154-real",
    "城市广场": "vc-place-38-ex",
    "我已经吃不下了。": "tb-155-tb",
    "大楼": "vc-place-39",
    "真吃不下了。": "tb-155-real",
    "这栋大楼": "vc-place-39-ex",
    "我正在减肥。": "tb-156-tb",
    "门口": "vc-place-40",
    "最近在减肥，少吃点。": "tb-156-real",
    "在门口等": "vc-place-40-ex",
    "我们一起吃晚饭吧。": "tb-157-tb",
    "附近": "vc-place-41",
    "晚上一起吃个饭？": "tb-157-real",
    "附近有吗？": "vc-place-41-ex",
    "我不吃猪肉的。": "tb-158-real",
    "远": "vc-place-42",
    "我想要一份甜点。": "tb-159-tb",
    "太远了": "vc-place-42-ex",
    "来个甜的。": "tb-159-real",
    "近": "vc-place-43",
    "我迷路了，请帮助我。": "tb-160-tb",
    "很近": "vc-place-43-ex",
    "请问怎样去机场？": "tb-161-tb",
    "堵车": "vc-place-44",
    "去机场怎么走？": "tb-161-real",
    "又堵车了": "vc-place-44-ex",
    "需要多长时间才能到？": "tb-162-tb",
    "红绿灯": "vc-place-45",
    "我想买一张车票。": "tb-163-tb",
    "等红绿灯": "vc-place-45-ex",
    "来张票。": "tb-163-real",
    "路口": "vc-place-46",
    "请问最近的地铁站在哪里？": "tb-164-tb",
    "十字路口": "vc-place-46-ex",
    "地铁站远吗？": "tb-164-real",
    "换乘": "vc-place-47",
    "下一站是什么地方？": "tb-165-tb",
    "换乘地铁": "vc-place-47-ex",
    "下一站哪儿？": "tb-165-real",
    "到": "vc-place-48",
    "我需要换乘吗？": "tb-166-tb",
    "到了": "vc-place-48-ex",
    "帮我叫个车吧。": "tb-167-real",
    "找": "vc-place-49",
    "司机，请开慢一些。": "tb-168-tb",
    "找地方": "vc-place-49-ex",
    "师傅，慢点儿。": "tb-168-real",
    "方向": "vc-place-50",
    "停这儿就行。": "tb-169-real",
    "哪个方向？": "vc-place-50-ex",
    "我们到了。": "tb-170-tb",
    "走": "vc-verb-06",
    "到啦！": "tb-170-real",
    "慢慢走": "vc-verb-06-ex",
    "我们距离目的地还有多远？": "tb-171-tb",
    "来": "vc-verb-07",
    "还有多远啊？": "tb-171-real",
    "你来了": "vc-verb-07-ex",
    "路上交通很拥堵。": "tb-172-tb",
    "去北京": "vc-verb-08-ex",
    "路上堵得厉害。": "tb-172-real",
    "买": "vc-verb-09",
    "火车晚点了。": "tb-173-tb",
    "买东西": "vc-verb-09-ex",
    "车晚点了。": "tb-173-real",
    "想": "vc-verb-10",
    "请问站台在哪里？": "tb-174-tb",
    "我想回家": "vc-verb-10-ex",
    "我错过了火车。": "tb-175-tb",
    "要": "vc-verb-11",
    "没赶上火车。": "tb-175-real",
    "我要这个": "vc-verb-11-ex",
    "请打开导航。": "tb-176-tb",
    "会": "vc-verb-12",
    "开下导航吧。": "tb-176-real",
    "我会游泳": "vc-verb-12-ex",
    "请到红绿灯处左转。": "tb-177-tb",
    "能": "vc-verb-13",
    "到红绿灯那儿往左拐。": "tb-177-real",
    "你能来吗？": "vc-verb-13-ex",
    "在马路对面。": "tb-178-tb",
    "有": "vc-verb-14",
    "马路对面就是。": "tb-178-real",
    "我有时间": "vc-verb-14-ex",
    "我走错了方向。": "tb-179-tb",
    "我是韩国人": "vc-verb-15-ex",
    "走反了。": "tb-179-real",
    "在": "vc-verb-16",
    "我在这里预订了房间。": "tb-180-tb",
    "我在家": "vc-verb-16-ex",
    "我订了房。": "tb-180-real",
    "做": "vc-verb-17",
    "我想办理入住手续。": "tb-181-tb",
    "做饭": "vc-verb-17-ex",
    "办下入住。": "tb-181-real",
    "给": "vc-verb-18",
    "我的名字是……": "tb-182-tb",
    "给我一杯水": "vc-verb-18-ex",
    "预订名是……": "tb-182-real",
    "拿": "vc-verb-19",
    "需要交押金吗？": "tb-183-tb",
    "拿行李": "vc-verb-19-ex",
    "要押金吗？": "tb-183-real",
    "放": "vc-verb-20",
    "几点需要退房？": "tb-184-tb",
    "放这里": "vc-verb-20-ex",
    "早饭在哪儿吃？": "tb-185-real",
    "开": "vc-verb-21",
    "房间的空调坏了。": "tb-186-tb",
    "开门": "vc-verb-21-ex",
    "空调不制冷了。": "tb-186-real",
    "关": "vc-verb-22",
    "我可以换一个房间吗？": "tb-187-tb",
    "关灯": "vc-verb-22-ex",
    "能换个房间吗？": "tb-187-real",
    "坐": "vc-verb-23",
    "我想再住一晚。": "tb-188-tb",
    "坐这里": "vc-verb-23-ex",
    "再住一晚吧。": "tb-188-real",
    "停": "vc-verb-24",
    "我可以把行李寄存在这里吗？": "tb-189-tb",
    "停车": "vc-verb-24-ex",
    "行李能先放这儿吗？": "tb-189-real",
    "睡": "vc-verb-25",
    "我的头疼。": "tb-190-tb",
    "早点睡": "vc-verb-25-ex",
    "头疼得厉害。": "tb-190-real",
    "起床": "vc-verb-26",
    "我感觉不舒服。": "tb-191-tb",
    "几点起床？": "vc-verb-26-ex",
    "我有点不舒服。": "tb-191-real",
    "洗澡": "vc-verb-27",
    "我好像感冒了。": "tb-192-real",
    "洗个澡": "vc-verb-27-ex",
    "我的体温很高。": "tb-193-tb",
    "上班": "vc-verb-28",
    "我应该吃什么药？": "tb-194-tb",
    "上班迟到": "vc-verb-28-ex",
    "吃点啥药好啊？": "tb-194-real",
    "学习": "vc-verb-29",
    "请送我去医院。": "tb-195-tb",
    "学汉语": "vc-verb-29-ex",
    "得去趟医院。": "tb-195-real",
    "写": "vc-verb-30",
    "我要挂号。": "tb-196-tb",
    "写汉字": "vc-verb-30-ex",
    "挂个号。": "tb-196-real",
    "读": "vc-verb-31",
    "我海鲜过敏。": "tb-197-real",
    "读书": "vc-verb-31-ex",
    "这药怎么吃？": "tb-198-real",
    "问": "vc-verb-32",
    "我晚上睡不好。": "tb-199-tb",
    "问路": "vc-verb-32-ex",
    "晚上老睡不着。": "tb-199-real",
    "回答": "vc-verb-33",
    "我想开一个银行账户。": "tb-200-tb",
    "回答问题": "vc-verb-33-ex",
    "我想开个户。": "tb-200-real",
    "等": "vc-verb-34",
    "我想兑换外币。": "tb-201-tb",
    "等一下": "vc-verb-34-ex",
    "哪儿能换钱？": "tb-201-real",
    "用": "vc-verb-35",
    "自动取款机在哪里？": "tb-202-tb",
    "用手机付": "vc-verb-35-ex",
    "取款机在哪儿？": "tb-202-real",
    "玩": "vc-verb-36",
    "手续费是多少钱？": "tb-203-tb",
    "出去玩": "vc-verb-36-ex",
    "手续费多少？": "tb-203-real",
    "笑": "vc-verb-37",
    "我想汇款到这个账户。": "tb-204-tb",
    "别笑": "vc-verb-37-ex",
    "我想给这个账号转点钱。": "tb-204-real",
    "哭": "vc-verb-38",
    "我想寄一个包裹。": "tb-205-tb",
    "别哭": "vc-verb-38-ex",
    "寄个快递。": "tb-205-real",
    "唱": "vc-verb-39",
    "请写下您的地址。": "tb-206-tb",
    "唱歌": "vc-verb-39-ex",
    "地址写一下。": "tb-206-real",
    "跳": "vc-verb-40",
    "请在这里签名。": "tb-207-tb",
    "跳舞": "vc-verb-40-ex",
    "这儿签个字。": "tb-207-real",
    "跑": "vc-verb-41",
    "邮局在哪里？": "tb-208-tb",
    "跑步": "vc-verb-41-ex",
    "邮局远吗？": "tb-208-real",
    "游泳": "vc-verb-42",
    "请输入您的密码。": "tb-209-tb",
    "去游泳": "vc-verb-42-ex",
    "输一下密码。": "tb-209-real",
    "帮忙": "vc-verb-43",
    "我很生气。": "tb-210-tb",
    "帮个忙": "vc-verb-43-ex",
    "气死我了！": "tb-210-real",
    "穿": "vc-verb-44",
    "我很难过。": "tb-211-tb",
    "穿外套": "vc-verb-44-ex",
    "心里挺难受的。": "tb-211-real",
    "脱": "vc-verb-45",
    "我今天非常开心。": "tb-212-tb",
    "脱鞋": "vc-verb-45-ex",
    "今天超开心！": "tb-212-real",
    "洗": "vc-verb-46",
    "这件事让我很烦恼。": "tb-213-tb",
    "洗手": "vc-verb-46-ex",
    "这事儿真烦人。": "tb-213-real",
    "切": "vc-verb-47",
    "请不要担心。": "tb-214-tb",
    "切菜": "vc-verb-47-ex",
    "这真让我惊讶。": "tb-215-tb",
    "我觉得很无聊。": "tb-216-tb",
    "好无聊啊。": "tb-216-real",
    "我有点害怕。": "tb-217-tb",
    "有点怕。": "tb-217-real",
    "真羡慕你。": "tb-218-real",
    "没关系，下次再努力。": "tb-219-tb",
    "没事儿，下回再来。": "tb-219-real",
    "你愿意和我一起去看电影吗？": "tb-220-tb",
    "一起看电影去？": "tb-220-real",
    "我们约定下午三点见。": "tb-221-tb",
    "三点，不见不散。": "tb-221-real",
    "我向你道歉。": "tb-222-tb",
    "真不好意思。": "tb-222-real",
    "请原谅我。": "tb-223-tb",
    "别生气了，是我不好。": "tb-223-real",
    "想你了。": "tb-224-real",
    "祝你生日快乐！": "tb-225-tb",
    "生日快乐啊！": "tb-225-real",
    "你要注意身体。": "tb-226-tb",
    "多注意身体啊。": "tb-226-real",
    "请不要哭。": "tb-227-tb",
    "别哭，没事的。": "tb-227-real",
    "我很喜欢这里。": "tb-228-tb",
    "这地方我太喜欢了。": "tb-228-real",
    "我讨厌下雨天。": "tb-229-tb",
    "烦死下雨天了。": "tb-229-real",
    "我每天七点起床。": "tb-230-tb",
    "我七点就得起。": "tb-230-real",
    "我需要打扫房间。": "tb-231-tb",
    "我收拾一下屋子。": "tb-231-real",
    "我会做中国菜。": "tb-232-tb",
    "我会做几个中国菜。": "tb-232-real",
    "我要洗衣服。": "tb-233-tb",
    "衣服得洗了。": "tb-233-real",
    "请关灯。": "tb-234-tb",
    "把灯关一下。": "tb-234-real",
    "请打开窗户。": "tb-235-tb",
    "开下窗，透透气。": "tb-235-real",
    "你锁门了吗？": "tb-236-tb",
    "门锁了吗？": "tb-236-real",
    "请下楼取快递。": "tb-237-tb",
    "下去拿下快递。": "tb-237-real",
    "我的邻居很友好。": "tb-238-tb",
    "邻居人挺好。": "tb-238-real",
    "停电了。": "tb-239-tb",
    "怎么停电了？": "tb-239-real",
    "水龙头漏水了。": "tb-240-tb",
    "水管漏了。": "tb-240-real",
    "我的钥匙在哪里？": "tb-241-tb",
    "我钥匙呢？": "tb-241-real",
    "请进行垃圾分类。": "tb-242-tb",
    "垃圾分一下类。": "tb-242-real",
    "明天我需要早起。": "tb-243-tb",
    "明天得早起。": "tb-243-real",
    "我要午睡一会儿。": "tb-244-tb",
    "我眯一会儿。": "tb-244-real",
    "现在开始上课。": "tb-245-tb",
    "上课了啊。": "tb-245-real",
    "老师，我有一个问题。": "tb-246-tb",
    "老师，问个问题。": "tb-246-real",
    "我的作业已经完成了。": "tb-247-tb",
    "作业写完了。": "tb-247-real",
    "明天有考试。": "tb-248-tb",
    "明天要考啊。": "tb-248-real",
    "我正在复习功课。": "tb-249-tb",
    "我在复习呢。": "tb-249-real",
    "我想请假。": "tb-250-tb",
    "能请个假吗？": "tb-250-real",
    "我可以借用你的笔吗？": "tb-251-tb",
    "借我支笔呗。": "tb-251-real",
    "我不明白老师说的话。": "tb-252-tb",
    "老师讲的没听懂。": "tb-252-real",
    "请记下笔记。": "tb-253-tb",
    "记一下笔记啊。": "tb-253-real",
    "我们去图书馆学习吧。": "tb-254-tb",
    "走，图书馆看书去。": "tb-254-real",
    "我通过了考试。": "tb-255-tb",
    "我考过了！": "tb-255-real",
    "我正在准备考试。": "tb-256-tb",
    "我在备考呢。": "tb-256-real",
    "老师，请再讲一遍。": "tb-257-tb",
    "老师，再讲一遍呗。": "tb-257-real",
    "他是我的同学。": "tb-258-tb",
    "他是我同学。": "tb-258-real",
    "我明年毕业。": "tb-259-tb",
    "我明年就毕业了。": "tb-259-real",
    "外面下雨了。": "tb-260-tb",
    "下雨了。": "tb-260-real",
    "你应该带伞。": "tb-261-tb",
    "带把伞吧。": "tb-261-real",
    "今天的天气非常热。": "tb-262-tb",
    "今天热死了。": "tb-262-real",
    "今天很冷，请注意保暖。": "tb-263-tb",
    "今天真冷，多穿点。": "tb-263-real",
    "风很大。": "tb-264-tb",
    "风好大。": "tb-264-real",
    "今天是阴天。": "tb-265-tb",
    "今天阴天。": "tb-265-real",
    "明天可能会下雨。": "tb-266-tb",
    "明天怕是要下雨。": "tb-266-real",
    "现在已经几点了？": "tb-267-tb",
    "几点了？": "tb-267-real",
    "来不及了。": "tb-268-real",
    "我要迟到了。": "tb-269-tb",
    "要迟到了！": "tb-269-real",
    "我不同意你的看法。": "tb-270-tb",
    "我不这么想。": "tb-270-real",
    "你有什么意见？": "tb-271-tb",
    "你怎么看？": "tb-271-real",
    "因为下雨，所以我没有去。": "tb-272-tb",
    "下雨，我就没去。": "tb-272-real",
    "这部电影很好看。": "tb-273-tb",
    "这电影真好看！": "tb-273-real",
    "请介绍一下你自己。": "tb-274-tb",
    "介绍一下你自己吧。": "tb-274-real",
    "请说得大声一点。": "tb-275-tb",
    "大点儿声。": "tb-275-real",
    "请安静。": "tb-276-tb",
    "小声点儿。": "tb-276-real",
    "请排队。": "tb-277-tb",
    "排下队啊。": "tb-277-real",
    "请给老人让座。": "tb-278-tb",
    "给老人家让个座。": "tb-278-real",
    "请别介意。": "tb-279-tb",
    "请随意。": "tb-280-tb",
    "随便点儿，别拘束。": "tb-280-real",
    "我不在乎。": "tb-281-tb",
    "无所谓。": "tb-281-real",
    "这个不一定正确。": "tb-282-tb",
    "那不一定。": "tb-282-real",
    "也许他是对的。": "tb-283-tb",
    "说不定他对呢。": "tb-283-real",
    "你喜欢什么电影？": "tb-284-tb",
    "爱看什么电影？": "tb-284-real",
    "我喜欢听音乐。": "tb-285-tb",
    "我爱听歌。": "tb-285-real",
    "走，K歌去。": "tb-286-real",
    "我每天早上跑步。": "tb-287-tb",
    "我每天早上去跑两圈。": "tb-287-real",
    "你喜欢玩游戏吗？": "tb-288-tb",
    "打游戏吗？": "tb-288-real",
    "我喜欢阅读书籍。": "tb-289-tb",
    "我爱看书。": "tb-289-real",
    "我喜欢旅行。": "tb-290-tb",
    "我爱出去玩儿。": "tb-290-real",
    "我们拍照吧。": "tb-291-tb",
    "来，拍张照。": "tb-291-real",
    "请提醒我明天开会。": "tb-292-tb",
    "明天开会，记得提醒我。": "tb-292-real",
    "外卖已经送到了。": "tb-293-tb",
    "外卖到了，去拿下。": "tb-293-real",
    "我们一起去吧。": "tb-294-tb",
    "一块儿去吧。": "tb-294-real",
    "我先走了。": "tb-295-tb",
    "我先走一步。": "tb-295-real",
    "欢迎来我家做客。": "tb-296-tb",
    "有空来我家玩。": "tb-296-real",
    "下次请再来。": "tb-297-tb",
    "下次再来啊！": "tb-297-real",
    "给你添麻烦了。": "tb-298-tb",
    "麻烦你了啊。": "tb-298-real",
    "谢谢你的理解。": "tb-299-tb",
    "谢谢理解啊。": "tb-299-real",
    "路上小心啊！": "tb-300-real",
    "土豆": "dl-tw-06-a",
    "馬鈴薯": "dl-tw-06-b",
    "西红柿": "dl-tw-07-a",
    "番茄": "dl-tw-07-b",
    "菠萝": "dl-tw-08-a",
    "鳳梨": "dl-tw-08-b",
    "酸奶": "dl-tw-09-a",
    "優格": "dl-tw-09-b",
    "早上好": "dl-tw-10-a",
    "早安": "dl-tw-10-b",
    "方便面": "dl-tw-11-a",
    "泡麵": "dl-tw-11-b",
    "盒饭": "dl-tw-12-a",
    "便當": "dl-tw-12-b",
    "外卖": "dl-tw-13-a",
    "外送": "dl-tw-13-b",
    "服务员": "dl-tw-14-a",
    "服務生": "dl-tw-14-b",
    "卫生间": "dl-tw-15-a",
    "廁所": "dl-tw-15-b",
    "充电宝": "dl-tw-16-a",
    "行動電源": "dl-tw-16-b",
    "空调": "dl-tw-17-a",
    "冷氣": "dl-tw-17-b",
    "网络": "dl-tw-18-a",
    "網路": "dl-tw-18-b",
    "屏幕": "dl-tw-19-a",
    "螢幕": "dl-tw-19-b",
    "鼠标": "dl-tw-20-a",
    "滑鼠": "dl-tw-20-b",
    "打印机": "dl-tw-21-a",
    "印表機": "dl-tw-21-b",
    "软件": "dl-tw-22-a",
    "軟體": "dl-tw-22-b",
    "视频": "dl-tw-23-a",
    "影片": "dl-tw-23-b",
    "短信": "dl-tw-24-a",
    "簡訊": "dl-tw-24-b",
    "博客": "dl-tw-25-a",
    "部落格": "dl-tw-25-b",
    "登录": "dl-tw-26-a",
    "登入": "dl-tw-26-b",
    "打印": "dl-tw-27-a",
    "列印": "dl-tw-27-b",
    "塞車": "dl-tw-28-b",
    "垃圾": "dl-tw-29-a",
    "飯店": "dl-tw-30-b",
    "你在哪里？": "dl-cantonese-06-a",
    "你喺邊度？": "dl-cantonese-06-b",
    "乜嘢": "dl-cantonese-07-b",
    "可以": "dl-cantonese-08-a",
    "得": "dl-cantonese-08-b",
    "一点点": "dl-cantonese-09-a",
    "少少": "dl-cantonese-09-b",
    "我很喜欢": "dl-cantonese-10-a",
    "我好鍾意": "dl-cantonese-10-b",
    "谢谢你": "dl-shanghai-06-a",
    "谢谢侬": "dl-shanghai-06-b",
    "再见": "dl-shanghai-07-a",
    "再会": "dl-shanghai-07-b",
    "白相": "dl-shanghai-08-b",
    "睡觉": "dl-shanghai-09-a",
    "困觉": "dl-shanghai-09-b",
    "小孩": "dl-shanghai-10-a",
    "小囡": "dl-shanghai-10-b",
    "没关系": "dl-beijing-06-a",
    "没事儿": "dl-beijing-06-b",
    "聊天": "dl-beijing-07-a",
    "聊天儿": "dl-beijing-07-b",
    "立刻": "dl-beijing-08-a",
    "立马": "dl-beijing-08-b",
    "倍儿好": "dl-beijing-09-b",
    "别着急": "dl-beijing-10-a",
    "甭着急": "dl-beijing-10-b",
    "冰棍": "dl-tw-36-a",
    "冰棒": "dl-tw-36-b",
    "薯片": "dl-tw-37-a",
    "洋芋片": "dl-tw-37-b",
    "塑料袋": "dl-tw-38-a",
    "塑膠袋": "dl-tw-38-b",
    "熊猫": "dl-tw-39-a",
    "貓熊": "dl-tw-39-b",
    "小学": "dl-tw-40-a",
    "國小": "dl-tw-40-b",
    "初中": "dl-tw-41-a",
    "國中": "dl-tw-41-b",
    "幼儿园": "dl-tw-42-a",
    "幼稚園": "dl-tw-42-b",
    "便利店": "dl-tw-43-a",
    "超商": "dl-tw-43-b",
    "宅配": "dl-tw-44-b",
    "复印": "dl-tw-45-a",
    "影印": "dl-tw-45-b",
    "充值": "dl-tw-46-a",
    "儲值": "dl-tw-46-b",
    "取款机": "dl-tw-47-a",
    "提款機": "dl-tw-47-b",
    "药店": "dl-tw-48-a",
    "藥局": "dl-tw-48-b",
    "医保": "dl-tw-49-a",
    "健保": "dl-tw-49-b",
    "输液": "dl-tw-50-a",
    "打點滴": "dl-tw-50-b",
    "早晨": "dl-cantonese-11-b",
    "晚安": "dl-cantonese-12-a",
    "早唞": "dl-cantonese-12-b",
    "为什么": "dl-cantonese-13-a",
    "點解": "dl-cantonese-13-b",
    "唔緊要": "dl-cantonese-14-b",
    "现在": "dl-cantonese-15-a",
    "而家": "dl-cantonese-15-b",
    "买单": "dl-cantonese-16-a",
    "埋單": "dl-cantonese-16-b",
    "平啲": "dl-cantonese-17-b",
    "没有": "dl-cantonese-18-a",
    "冇": "dl-cantonese-18-b",
    "等一会儿": "dl-cantonese-19-a",
    "等陣": "dl-cantonese-19-b",
    "很厉害": "dl-cantonese-20-a",
    "好犀利": "dl-cantonese-20-b",
    "对不起": "dl-shanghai-11-a",
    "对勿起": "dl-shanghai-11-b",
    "勿要紧": "dl-shanghai-12-b",
    "今朝": "dl-shanghai-13-b",
    "明天": "dl-shanghai-14-a",
    "明朝": "dl-shanghai-14-b",
    "知道": "dl-shanghai-15-a",
    "晓得": "dl-shanghai-15-b",
    "非常": "dl-beijing-11-a",
    "贼": "dl-beijing-11-b",
    "散步": "dl-beijing-12-a",
    "遛弯儿": "dl-beijing-12-b",
    "邻居": "dl-beijing-13-a",
    "街坊": "dl-beijing-13-b",
    "地方": "dl-beijing-14-a",
    "地儿": "dl-beijing-14-b",
    "昨天": "dl-beijing-15-a",
    "昨儿": "dl-beijing-15-b",
    "打车": "dl-tw-51-a",
    "叫車": "dl-tw-51-b",
    "大巴": "dl-tw-52-a",
    "客運": "dl-tw-52-b",
    "公交卡": "dl-tw-53-a",
    "悠遊卡": "dl-tw-53-b",
    "司机": "dl-tw-54-a",
    "運將": "dl-tw-54-b",
    "食堂": "dl-tw-55-a",
    "餐廳": "dl-tw-55-b",
    "应用程序": "dl-tw-56-a",
    "應用程式": "dl-tw-56-b",
    "硬盘": "dl-tw-57-a",
    "硬碟": "dl-tw-57-b",
    "内存": "dl-tw-58-a",
    "記憶體": "dl-tw-58-b",
    "短视频": "dl-tw-59-a",
    "短影音": "dl-tw-59-b",
    "点赞": "dl-tw-60-a",
    "按讚": "dl-tw-60-b",
    "信息": "dl-tw-61-a",
    "訊息": "dl-tw-61-b",
    "提现": "dl-tw-62-a",
    "提領": "dl-tw-62-b",
    "电动车": "dl-tw-63-a",
    "電動機車": "dl-tw-63-b",
    "共享单车": "dl-tw-64-a",
    "公共自行車": "dl-tw-64-b",
    "外卖员": "dl-tw-65-a",
    "外送員": "dl-tw-65-b",
    "一次性筷子": "dl-tw-66-a",
    "免洗筷": "dl-tw-66-b",
    "外帶": "dl-tw-67-b",
    "堂食": "dl-tw-68-a",
    "內用": "dl-tw-68-b",
    "扶梯": "dl-tw-69-a",
    "電扶梯": "dl-tw-69-b",
    "保安": "dl-tw-70-a",
    "保全": "dl-tw-70-b",
    "係": "dl-cantonese-21-b",
    "他 / 她": "dl-cantonese-22-a",
    "佢": "dl-cantonese-22-b",
    "的": "dl-cantonese-23-a",
    "嘅": "dl-cantonese-23-b",
    "睇": "dl-cantonese-24-b",
    "食": "dl-cantonese-25-b",
    "飲": "dl-cantonese-26-b",
    "畀": "dl-cantonese-27-b",
    "喺": "dl-cantonese-28-b",
    "还没有": "dl-cantonese-29-a",
    "未": "dl-cantonese-29-b",
    "多謝": "dl-cantonese-30-b",
    "伊": "dl-shanghai-16-b",
    "这个": "dl-shanghai-17-a",
    "搿个": "dl-shanghai-17-b",
    "交关": "dl-shanghai-18-b",
    "一眼眼": "dl-shanghai-19-b",
    "不要": "dl-shanghai-20-a",
    "覅": "dl-shanghai-20-b",
    "今儿": "dl-beijing-16-b",
    "明儿": "dl-beijing-17-b",
    "一起": "dl-beijing-18-a",
    "一块儿": "dl-beijing-18-b",
    "特别": "dl-beijing-19-a",
    "特": "dl-beijing-19-b",
    "行 / 可以": "dl-beijing-20-a",
    "成": "dl-beijing-20-b",
    "没事": "dl-sichuan-06-a",
    "没得事": "dl-sichuan-06-b",
    "相因": "dl-sichuan-07-b",
    "讨厌": "dl-sichuan-08-a",
    "讨嫌": "dl-sichuan-08-b",
    "孩子": "dl-sichuan-09-a",
    "娃儿": "dl-sichuan-09-b",
    "莫": "dl-sichuan-10-b",
    "着急": "dl-dongbei-06-a",
    "急眼": "dl-dongbei-06-b",
    "溜达": "dl-dongbei-07-b",
    "东西": "dl-dongbei-08-a",
    "玩意儿": "dl-dongbei-08-b",
    "不用": "dl-dongbei-09-a",
    "别介": "dl-dongbei-09-b",
    "干什么": "dl-dongbei-10-a",
    "干哈": "dl-dongbei-10-b",
    "创可贴": "dl-tw-71-a",
    "OK繃": "dl-tw-71-b",
    "站台": "dl-tw-72-a",
    "月台": "dl-tw-72-b",
    "晚点": "dl-tw-73-a",
    "誤點": "dl-tw-73-b",
    "信号": "dl-tw-74-a",
    "訊號": "dl-tw-74-b",
    "视频通话": "dl-tw-75-a",
    "視訊通話": "dl-tw-75-b",
    "文件夹": "dl-tw-76-a",
    "資料夾": "dl-tw-76-b",
    "回收站": "dl-tw-77-a",
    "資源回收筒": "dl-tw-77-b",
    "選單": "dl-tw-78-b",
    "数据线": "dl-tw-79-a",
    "充電線": "dl-tw-79-b",
    "笔记本电脑": "dl-tw-80-a",
    "筆記型電腦": "dl-tw-80-b",
    "纸巾": "dl-tw-81-a",
    "衛生紙": "dl-tw-81-b",
    "打印店": "dl-tw-82-a",
    "影印店": "dl-tw-82-b",
    "班长": "dl-tw-83-a",
    "班代": "dl-tw-83-b",
    "护士": "dl-tw-84-a",
    "護理師": "dl-tw-84-b",
    "处方": "dl-tw-85-a",
    "處方箋": "dl-tw-85-b",
    "快点": "dl-cantonese-31-a",
    "快啲": "dl-cantonese-31-b",
    "不用谢": "dl-cantonese-32-a",
    "唔使客氣": "dl-cantonese-32-b",
    "你叫什么名字？": "dl-cantonese-33-a",
    "你叫咩名？": "dl-cantonese-33-b",
    "我明白了": "dl-cantonese-34-a",
    "我明白喇": "dl-cantonese-34-b",
    "呢個": "dl-cantonese-35-b",
    "那个": "dl-cantonese-36-a",
    "嗰個": "dl-cantonese-36-b",
    "多少钱？": "dl-shanghai-21-a",
    "几钿？": "dl-shanghai-21-b",
    "喝茶": "dl-shanghai-22-a",
    "吃茶": "dl-shanghai-22-b",
    "爷爷": "dl-shanghai-23-a",
    "阿爷": "dl-shanghai-23-b",
    "奶奶": "dl-shanghai-24-a",
    "阿娘": "dl-shanghai-24-b",
    "为什么？": "dl-shanghai-25-a",
    "为啥？": "dl-shanghai-25-b",
    "什么时候": "dl-beijing-21-a",
    "多会儿": "dl-beijing-21-b",
    "对面": "dl-beijing-22-a",
    "对过儿": "dl-beijing-22-b",
    "顺便": "dl-beijing-23-a",
    "捎带脚儿": "dl-beijing-23-b",
    "开玩笑": "dl-beijing-24-a",
    "逗闷子": "dl-beijing-24-b",
    "差不多": "dl-beijing-25-a",
    "差不离儿": "dl-beijing-25-b",
    "要得": "dl-sichuan-11-b",
    "莫慌": "dl-sichuan-12-b",
    "一哈儿": "dl-sichuan-13-b",
    "哪里": "dl-sichuan-14-a",
    "哪哈儿": "dl-sichuan-14-b",
    "非常感谢": "dl-sichuan-15-a",
    "多谢了": "dl-sichuan-15-b",
    "那个时候": "dl-dongbei-11-a",
    "那前儿": "dl-dongbei-11-b",
    "贼拉厉害": "dl-dongbei-12-b",
    "炫耀": "dl-dongbei-13-a",
    "忽悠": "dl-dongbei-13-b",
    "麻溜儿": "dl-dongbei-14-b",
    "轉乘": "dl-tw-86-b",
    "停车位": "dl-tw-87-a",
    "停車格": "dl-tw-87-b",
    "户口": "dl-tw-88-a",
    "戶籍": "dl-tw-88-b",
    "驾驶证": "dl-tw-89-a",
    "駕照": "dl-tw-89-b",
    "银行卡": "dl-tw-90-a",
    "金融卡": "dl-tw-90-b",
    "流量": "dl-tw-91-a",
    "網路流量": "dl-tw-91-b",
    "无线网": "dl-tw-92-a",
    "無線網路": "dl-tw-92-b",
    "摄像头": "dl-tw-93-a",
    "鏡頭": "dl-tw-93-b",
    "手机卡": "dl-tw-94-a",
    "SIM卡": "dl-tw-94-b",
    "公众号": "dl-tw-95-a",
    "官方帳號": "dl-tw-95-b",
    "电视剧": "dl-tw-96-a",
    "連續劇": "dl-tw-96-b",
    "缓存": "dl-tw-97-a",
    "快取": "dl-tw-97-b",
    "刷新": "dl-tw-98-a",
    "重新整理": "dl-tw-98-b",
    "死机": "dl-tw-99-a",
    "當機": "dl-tw-99-b",
    "重启": "dl-tw-100-a",
    "重新開機": "dl-tw-100-b",
    "全屏": "dl-tw-101-a",
    "全螢幕": "dl-tw-101-b",
    "退出登录": "dl-tw-102-a",
    "登出": "dl-tw-102-b",
    "卸载": "dl-tw-103-a",
    "解除安裝": "dl-tw-103-b",
    "网盘": "dl-tw-104-a",
    "雲端硬碟": "dl-tw-104-b",
    "移动硬盘": "dl-tw-105-a",
    "行動硬碟": "dl-tw-105-b",
    "U盘": "dl-tw-106-a",
    "隨身碟": "dl-tw-106-b",
    "触摸屏": "dl-tw-107-a",
    "觸控螢幕": "dl-tw-107-b",
    "宽带": "dl-tw-108-a",
    "寬頻": "dl-tw-108-b",
    "小区": "dl-tw-109-a",
    "社區": "dl-tw-109-b",
    "物业": "dl-tw-110-a",
    "管委會": "dl-tw-110-b",
    "中介": "dl-tw-111-a",
    "房仲": "dl-tw-111-b",
    "租房": "dl-tw-112-a",
    "租屋": "dl-tw-112-b",
    "保修": "dl-tw-113-a",
    "保固": "dl-tw-113-b",
    "保存": "dl-tw-114-a",
    "儲存": "dl-tw-114-b",
    "主播": "dl-tw-115-a",
    "直播主": "dl-tw-115-b",
    "打电话": "dl-tw-116-a",
    "講電話": "dl-tw-116-b",
    "理发店": "dl-tw-117-a",
    "髮廊": "dl-tw-117-b",
    "硬币": "dl-tw-118-a",
    "銅板": "dl-tw-118-b",
    "班主任": "dl-tw-119-a",
    "班導": "dl-tw-119-b",
    "文具盒": "dl-tw-120-a",
    "鉛筆盒": "dl-tw-120-b",
    "橡皮": "dl-tw-121-a",
    "橡皮擦": "dl-tw-121-b",
    "高考": "dl-tw-122-a",
    "學測": "dl-tw-122-b",
    "读研究生": "dl-tw-123-a",
    "念研究所": "dl-tw-123-b",
    "简历": "dl-tw-124-a",
    "履歷": "dl-tw-124-b",
    "工资": "dl-tw-125-a",
    "薪水": "dl-tw-125-b",
    "电饭锅": "dl-tw-126-a",
    "電鍋": "dl-tw-126-b",
    "体检": "dl-tw-127-a",
    "健檢": "dl-tw-127-b",
    "报销": "dl-tw-128-a",
    "報帳": "dl-tw-128-b",
    "违章": "dl-tw-129-a",
    "違規": "dl-tw-129-b",
    "年检": "dl-tw-130-a",
    "驗車": "dl-tw-130-b",
    "快餐": "dl-tw-131-a",
    "速食": "dl-tw-131-b",
    "白飯": "dl-tw-132-b",
    "水餃": "dl-tw-133-b",
    "甜品": "dl-tw-134-a",
    "甜點": "dl-tw-134-b",
    "鸡米花": "dl-tw-135-a",
    "鹽酥雞": "dl-tw-135-b",
    "卫生巾": "dl-tw-136-a",
    "衛生棉": "dl-tw-136-b",
    "洗发水": "dl-tw-137-a",
    "洗髮精": "dl-tw-137-b",
    "沐浴露": "dl-tw-138-a",
    "沐浴乳": "dl-tw-138-b",
    "护发素": "dl-tw-139-a",
    "潤髮乳": "dl-tw-139-b",
    "餐巾纸": "dl-tw-140-a",
    "面紙": "dl-tw-140-b",
    "湿巾": "dl-tw-141-a",
    "濕紙巾": "dl-tw-141-b",
    "插排": "dl-tw-142-a",
    "延長線": "dl-tw-142-b",
    "转换插头": "dl-tw-143-a",
    "轉接頭": "dl-tw-143-b",
    "烘干机": "dl-tw-144-a",
    "烘衣機": "dl-tw-144-b",
    "晾衣架": "dl-tw-145-a",
    "曬衣架": "dl-tw-145-b",
    "电热毯": "dl-tw-146-a",
    "電毯": "dl-tw-146-b",
    "暖宝宝": "dl-tw-147-a",
    "暖暖包": "dl-tw-147-b",
    "棉签": "dl-tw-148-a",
    "棉花棒": "dl-tw-148-b",
    "微辣": "dl-tw-149-a",
    "小辣": "dl-tw-149-b",
    "特辣": "dl-tw-150-a",
    "大辣": "dl-tw-150-b",
    "评论区": "dl-tw-151-a",
    "留言區": "dl-tw-151-b",
    "转发": "dl-tw-152-a",
    "分享": "dl-tw-152-b",
    "表情包": "dl-tw-153-a",
    "貼圖": "dl-tw-153-b",
    "搜索": "dl-tw-154-a",
    "搜尋": "dl-tw-154-b",
    "星期天": "dl-tw-155-a",
    "禮拜天": "dl-tw-155-b",
    "呢度": "dl-cantonese-37-b",
    "嗰度": "dl-cantonese-38-b",
    "邊度": "dl-cantonese-39-b",
    "谁": "dl-cantonese-40-a",
    "邊個": "dl-cantonese-40-b",
    "多少": "dl-cantonese-41-a",
    "幾多": "dl-cantonese-41-b",
    "幾時": "dl-cantonese-42-b",
    "今日": "dl-cantonese-43-b",
    "聽日": "dl-cantonese-44-b",
    "尋日": "dl-cantonese-45-b",
    "早上": "dl-cantonese-46-a",
    "朝早": "dl-cantonese-46-b",
    "晚上": "dl-cantonese-47-a",
    "夜晚": "dl-cantonese-47-b",
    "回家": "dl-cantonese-48-a",
    "返屋企": "dl-cantonese-48-b",
    "返工": "dl-cantonese-49-b",
    "下班": "dl-cantonese-50-a",
    "收工": "dl-cantonese-50-b",
    "瞓覺": "dl-cantonese-51-b",
    "起身": "dl-cantonese-52-b",
    "沖涼": "dl-cantonese-53-b",
    "行街": "dl-cantonese-54-b",
    "飲茶": "dl-cantonese-55-b",
    "食飯": "dl-cantonese-56-b",
    "嫲嫲": "dl-cantonese-57-b",
    "哥哥": "dl-cantonese-58-a",
    "大佬": "dl-cantonese-58-b",
    "姐姐": "dl-cantonese-59-a",
    "家姐": "dl-cantonese-59-b",
    "小气": "dl-cantonese-60-a",
    "孤寒": "dl-cantonese-60-b",
    "生气": "dl-cantonese-61-a",
    "嬲": "dl-cantonese-61-b",
    "喜欢": "dl-cantonese-62-a",
    "鍾意": "dl-cantonese-62-b",
    "有空": "dl-cantonese-63-a",
    "得閒": "dl-cantonese-63-b",
    "你在做什么？": "dl-cantonese-64-a",
    "你做緊咩？": "dl-cantonese-64-b",
    "慢一点": "dl-cantonese-65-a",
    "慢啲": "dl-cantonese-65-b",
    "好吃吗？": "dl-cantonese-66-a",
    "好唔好食？": "dl-cantonese-66-b",
    "物事": "dl-shanghai-26-b",
    "不行": "dl-shanghai-27-a",
    "勿来三": "dl-shanghai-27-b",
    "来三": "dl-shanghai-28-b",
    "屋里厢": "dl-shanghai-29-b",
    "里面": "dl-shanghai-30-a",
    "里向": "dl-shanghai-30-b",
    "外面": "dl-shanghai-31-a",
    "外头": "dl-shanghai-31-b",
    "啥辰光": "dl-shanghai-32-b",
    "夜里向": "dl-shanghai-33-b",
    "汏浴": "dl-shanghai-34-b",
    "汏": "dl-shanghai-35-b",
    "嘎三胡": "dl-shanghai-36-b",
    "荡马路": "dl-shanghai-37-b",
    "欢喜": "dl-shanghai-38-b",
    "光火": "dl-shanghai-39-b",
    "触气": "dl-shanghai-40-b",
    "舒服": "dl-shanghai-41-a",
    "适意": "dl-shanghai-41-b",
    "累": "dl-shanghai-42-a",
    "吃力": "dl-shanghai-42-b",
    "厉害": "dl-shanghai-43-a",
    "结棍": "dl-shanghai-43-b",
    "傻": "dl-shanghai-44-a",
    "戆": "dl-shanghai-44-b",
    "邻舍": "dl-shanghai-45-b",
    "角子": "dl-shanghai-46-b",
    "他们": "dl-shanghai-47-a",
    "伊拉": "dl-shanghai-47-b",
    "怎么": "dl-shanghai-48-a",
    "哪能": "dl-shanghai-48-b",
    "搿搭": "dl-shanghai-49-b",
    "呒没": "dl-shanghai-50-b",
    "玩儿": "dl-beijing-26-b",
    "快点儿": "dl-beijing-27-b",
    "慢点": "dl-beijing-28-a",
    "慢点儿": "dl-beijing-28-b",
    "门口儿": "dl-beijing-29-b",
    "小孩儿": "dl-beijing-30-b",
    "饭馆": "dl-beijing-31-a",
    "饭馆儿": "dl-beijing-31-b",
    "很累": "dl-beijing-32-a",
    "累得慌": "dl-beijing-32-b",
    "腻歪": "dl-beijing-33-b",
    "没办法": "dl-beijing-34-a",
    "没辙": "dl-beijing-34-b",
    "怎么回事": "dl-beijing-35-a",
    "怎么回事儿": "dl-beijing-35-b",
    "太好了": "dl-beijing-36-a",
    "忒好了": "dl-beijing-36-b",
    "这会儿": "dl-beijing-37-b",
    "那时候": "dl-beijing-38-a",
    "那会儿": "dl-beijing-38-b",
    "朋友": "dl-beijing-39-a",
    "哥们儿": "dl-beijing-39-b",
    "大概": "dl-beijing-40-a",
    "约摸": "dl-beijing-40-b",
    "突然": "dl-beijing-41-a",
    "冷不丁": "dl-beijing-41-b",
    "刚好": "dl-beijing-42-a",
    "赶巧": "dl-beijing-42-b",
    "别": "dl-beijing-43-a",
    "甭": "dl-beijing-43-b",
    "胡说": "dl-beijing-44-a",
    "瞎掰": "dl-beijing-44-b",
    "路上": "dl-beijing-45-a",
    "道上": "dl-beijing-45-b",
    "上面": "dl-beijing-46-a",
    "上头": "dl-beijing-46-b",
    "前天": "dl-beijing-47-a",
    "前儿": "dl-beijing-47-b",
    "后天": "dl-beijing-48-a",
    "后儿": "dl-beijing-48-b",
    "中午": "dl-beijing-49-a",
    "晌午": "dl-beijing-49-b",
    "钢镚儿": "dl-beijing-50-b",
    "啥时候": "dl-sichuan-16-b",
    "为啥子": "dl-sichuan-17-b",
    "哪个": "dl-sichuan-18-b",
    "这哈儿": "dl-sichuan-19-b",
    "那哈儿": "dl-sichuan-20-b",
    "很": "dl-sichuan-21-a",
    "蛮": "dl-sichuan-21-b",
    "不知道": "dl-sichuan-22-a",
    "晓不得": "dl-sichuan-22-b",
    "很多": "dl-sichuan-23-a",
    "好多": "dl-sichuan-23-b",
    "没得关系": "dl-sichuan-24-b",
    "没得": "dl-sichuan-25-b",
    "不得行": "dl-sichuan-26-b",
    "累得很": "dl-sichuan-27-b",
    "非常好": "dl-sichuan-28-a",
    "好得很": "dl-sichuan-28-b",
    "搞快点": "dl-sichuan-29-b",
    "搞啥子": "dl-sichuan-30-b",
    "不要着急": "dl-sichuan-31-a",
    "莫急": "dl-sichuan-31-b",
    "可爱": "dl-sichuan-32-a",
    "乖": "dl-sichuan-32-b",
    "女孩": "dl-sichuan-33-a",
    "妹儿": "dl-sichuan-33-b",
    "瓜": "dl-sichuan-34-b",
    "非常棒": "dl-sichuan-35-a",
    "巴适得板": "dl-sichuan-35-b",
    "多少钱": "dl-sichuan-36-a",
    "好多钱": "dl-sichuan-36-b",
    "加油": "dl-sichuan-37-a",
    "雄起": "dl-sichuan-37-b",
    "对不住": "dl-sichuan-38-b",
    "告诉你": "dl-sichuan-39-a",
    "给你说": "dl-sichuan-39-b",
    "这样": "dl-sichuan-40-a",
    "这样子": "dl-sichuan-40-b",
    "瞅": "dl-dongbei-15-b",
    "看见": "dl-dongbei-16-a",
    "瞅见": "dl-dongbei-16-b",
    "寻思": "dl-dongbei-17-b",
    "找不到": "dl-dongbei-18-a",
    "找不着": "dl-dongbei-18-b",
    "老好了": "dl-dongbei-19-b",
    "非常冷": "dl-dongbei-20-a",
    "嘎嘎冷": "dl-dongbei-20-b",
    "膈应": "dl-dongbei-21-b",
    "烦": "dl-dongbei-22-a",
    "闹心": "dl-dongbei-22-b",
    "得劲": "dl-dongbei-23-b",
    "不舒服": "dl-dongbei-24-a",
    "不得劲": "dl-dongbei-24-b",
    "累够呛": "dl-dongbei-25-b",
    "彪": "dl-dongbei-26-b",
    "说话": "dl-dongbei-27-a",
    "唠": "dl-dongbei-27-b",
    "老多": "dl-dongbei-28-b",
    "昨儿个": "dl-dongbei-29-b",
    "今儿个": "dl-dongbei-30-b",
    "明儿个": "dl-dongbei-31-b",
    "那疙瘩": "dl-dongbei-32-b",
    "多咱": "dl-dongbei-33-b",
    "非常好吃": "dl-dongbei-34-a",
    "嘎嘎香": "dl-dongbei-34-b",
    "精彩": "dl-dongbei-35-a",
    "带劲": "dl-dongbei-35-b",
    "别客气": "dl-dongbei-36-a",
    "别外道": "dl-dongbei-36-b",
    "说得对": "dl-dongbei-37-a",
    "没毛病": "dl-dongbei-37-b",
    "没问题": "dl-dongbei-38-a",
    "妥了": "dl-dongbei-38-b",
    "害怕": "dl-dongbei-39-a",
    "发毛": "dl-dongbei-39-b",
    "煮": "vc-verb-48",
    "煮面": "vc-verb-48-ex",
    "试试": "vc-verb-49",
    "试试看": "vc-verb-49-ex",
    "我喜欢中国菜": "vc-verb-50-ex",
    "太少了": "vc-adj-06-ex",
    "新": "vc-adj-07",
    "新的手机": "vc-adj-07-ex",
    "旧": "vc-adj-08",
    "旧衣服": "vc-adj-08-ex",
    "快": "vc-adj-09",
    "太快了": "vc-adj-09-ex",
    "慢": "vc-adj-10",
    "说慢一点": "vc-adj-10-ex",
    "天气很热": "vc-adj-11-ex",
    "水很冷": "vc-adj-12-ex",
    "好吃": "vc-adj-13",
    "真好吃": "vc-adj-13-ex",
    "好喝": "vc-adj-14",
    "奶茶好喝": "vc-adj-14-ex",
    "漂亮": "vc-adj-15",
    "很漂亮": "vc-adj-15-ex",
    "帅": "vc-adj-16",
    "好帅": "vc-adj-16-ex",
    "真可爱": "vc-adj-17-ex",
    "高兴": "vc-adj-18",
    "很高兴认识你": "vc-adj-18-ex",
    "开心": "vc-adj-19",
    "今天很开心": "vc-adj-19-ex",
    "好累": "vc-adj-20-ex",
    "忙": "vc-adj-21",
    "工作很忙": "vc-adj-21-ex",
    "闲": "vc-adj-22",
    "今天很闲": "vc-adj-22-ex",
    "饿": "vc-adj-23",
    "我饿了": "vc-adj-23-ex",
    "渴": "vc-adj-24",
    "好渴": "vc-adj-24-ex",
    "饱": "vc-adj-25",
    "吃饱了": "vc-adj-25-ex",
    "困": "vc-adj-26",
    "好困": "vc-adj-26-ex",
    "病": "vc-adj-27",
    "病了": "vc-adj-27-ex",
    "很舒服": "vc-adj-28-ex",
    "难受": "vc-adj-29",
    "肚子难受": "vc-adj-29-ex",
    "我害怕": "vc-adj-30-ex",
    "别生气": "vc-adj-31-ex",
    "难过": "vc-adj-32",
    "很难过": "vc-adj-32-ex",
    "紧张": "vc-adj-33",
    "有点紧张": "vc-adj-33-ex",
    "放松": "vc-adj-34",
    "放松一下": "vc-adj-34-ex",
    "寂寞": "vc-adj-35",
    "有点寂寞": "vc-adj-35-ex",
    "幸福": "vc-adj-36",
    "很幸福": "vc-adj-36-ex",
    "太甜了": "vc-adj-37-ex",
    "有点酸": "vc-adj-38-ex",
    "苦": "vc-adj-39",
    "好苦": "vc-adj-39-ex",
    "咸": "vc-adj-40",
    "太咸了": "vc-adj-40-ex",
    "香": "vc-adj-41",
    "好香": "vc-adj-41-ex",
    "臭": "vc-adj-42",
    "好臭": "vc-adj-42-ex",
    "干净": "vc-adj-43",
    "很干净": "vc-adj-43-ex",
    "脏": "vc-adj-44",
    "衣服脏了": "vc-adj-44-ex",
    "安静": "vc-adj-45",
    "请安静": "vc-adj-45-ex",
    "吵": "vc-adj-46",
    "太吵了": "vc-adj-46-ex",
    "难": "vc-adj-47",
    "中文很难": "vc-adj-47-ex",
    "容易": "vc-adj-48",
    "很容易": "vc-adj-48-ex",
    "重要": "vc-adj-49",
    "很重要": "vc-adj-49-ex",
    "奇怪": "vc-adj-50",
    "好奇怪": "vc-adj-50-ex",
    "上午": "vc-time-06",
    "上午开会": "vc-time-06-ex",
    "中午吃什么？": "vc-time-07-ex",
    "下午": "vc-time-08",
    "下午三点": "vc-time-08-ex",
    "晚上好": "vc-time-09-ex",
    "半夜": "vc-time-10",
    "半夜醒来": "vc-time-10-ex",
    "小时": "vc-time-11",
    "一小时": "vc-time-11-ex",
    "分钟": "vc-time-12",
    "十分钟": "vc-time-12-ex",
    "秒": "vc-time-13",
    "等几秒": "vc-time-13-ex",
    "天": "vc-time-14",
    "三天": "vc-time-14-ex",
    "周": "vc-time-15",
    "下周": "vc-time-15-ex",
    "星期": "vc-time-16",
    "星期一": "vc-time-16-ex",
    "月": "vc-time-17",
    "五月": "vc-time-17-ex",
    "年": "vc-time-18",
    "新年快乐": "vc-time-18-ex",
    "今年": "vc-time-19",
    "今年留学": "vc-time-19-ex",
    "去年": "vc-time-20",
    "去年去的": "vc-time-20-ex",
    "明年": "vc-time-21",
    "明年再来": "vc-time-21-ex",
    "上个月": "vc-time-22",
    "上个月买的": "vc-time-22-ex",
    "下个月": "vc-time-23",
    "下个月出发": "vc-time-23-ex",
    "周末": "vc-time-24",
    "周末去哪？": "vc-time-24-ex",
    "生日": "vc-time-25",
    "生日快乐": "vc-time-25-ex",
    "节日": "vc-time-26",
    "什么节日？": "vc-time-26-ex",
    "春节": "vc-time-27",
    "过春节": "vc-time-27-ex",
    "圣诞节": "vc-time-28",
    "圣诞节快乐": "vc-time-28-ex",
    "一个": "vc-time-29-ex",
    "二": "vc-time-30",
    "二月": "vc-time-30-ex",
    "三个人": "vc-time-31-ex",
    "四": "vc-time-32",
    "四点半": "vc-time-32-ex",
    "五": "vc-time-33",
    "五块钱": "vc-time-33-ex",
    "六": "vc-time-34",
    "六点见": "vc-time-34-ex",
    "七": "vc-time-35",
    "七天": "vc-time-35-ex",
    "八点出发": "vc-time-36-ex",
    "九": "vc-time-37",
    "九折": "vc-time-37-ex",
    "十": "vc-time-38",
    "十个人": "vc-time-38-ex",
    "百": "vc-time-39",
    "一百块": "vc-time-39-ex",
    "千": "vc-time-40",
    "三千块": "vc-time-40-ex",
    "万": "vc-time-41",
    "一万块": "vc-time-41-ex",
    "零": "vc-time-42",
    "从零开始": "vc-time-42-ex",
    "半": "vc-time-43",
    "半天": "vc-time-43-ex",
    "点": "vc-time-44",
    "早": "vc-time-45",
    "太早了": "vc-time-45-ex",
    "晚": "vc-time-46",
    "太晚了": "vc-time-46-ex",
    "久": "vc-time-47",
    "好久不见": "vc-time-47-ex",
    "马上": "vc-time-48",
    "我马上到": "vc-time-48-ex",
    "刚才": "vc-time-49",
    "刚才说的": "vc-time-49-ex",
    "平时": "vc-time-50",
    "平时很忙": "vc-time-50-ex",
    "枕头": "vc-home-06",
    "多要个枕头": "vc-home-06-ex",
    "被子": "vc-home-07",
    "换床被子": "vc-home-07-ex",
    "毛巾": "vc-home-08",
    "换条毛巾": "vc-home-08-ex",
    "牙刷": "vc-home-09",
    "买牙刷": "vc-home-09-ex",
    "牙膏": "vc-home-10",
    "挤牙膏": "vc-home-10-ex",
    "用洗发水": "vc-home-11-ex",
    "忘带沐浴露": "vc-home-12-ex",
    "浴室": "vc-home-13",
    "浴室漏水": "vc-home-13-ex",
    "厨房": "vc-home-14",
    "在厨房": "vc-home-14-ex",
    "客厅": "vc-home-15",
    "客厅很大": "vc-home-15-ex",
    "卧室": "vc-home-16",
    "两间卧室": "vc-home-16-ex",
    "门": "vc-home-17",
    "关门": "vc-home-17-ex",
    "窗": "vc-home-18",
    "开窗通风": "vc-home-18-ex",
    "钥匙": "vc-home-19",
    "房间钥匙": "vc-home-19-ex",
    "房卡": "vc-home-20",
    "房卡丢了": "vc-home-20-ex",
    "电梯": "vc-home-21",
    "电梯在哪？": "vc-home-21-ex",
    "楼梯": "vc-home-22",
    "走楼梯": "vc-home-22-ex",
    "开空调": "vc-home-23-ex",
    "暖气": "vc-home-24",
    "暖气不热": "vc-home-24-ex",
    "冰箱": "vc-home-25",
    "放冰箱": "vc-home-25-ex",
    "洗衣机": "vc-home-26",
    "电视": "vc-home-27",
    "看电视": "vc-home-27-ex",
    "沙发": "vc-home-28",
    "坐沙发": "vc-home-28-ex",
    "桌子": "vc-home-29",
    "放桌子上": "vc-home-29-ex",
    "椅子": "vc-home-30",
    "一把椅子": "vc-home-30-ex",
    "灯": "vc-home-31",
    "开灯": "vc-home-31-ex",
    "插座": "vc-home-32",
    "找插座": "vc-home-32-ex",
    "热水": "vc-home-33",
    "要热水": "vc-home-33-ex",
    "冷水": "vc-home-34",
    "喝冷水": "vc-home-34-ex",
    "入住": "vc-home-35",
    "办理入住": "vc-home-35-ex",
    "押金": "vc-home-37",
    "交押金": "vc-home-37-ex",
    "前台": "vc-home-38",
    "问前台": "vc-home-38-ex",
    "打扫": "vc-home-40",
    "打扫房间": "vc-home-40-ex",
    "阳台": "vc-home-42",
    "有阳台吗？": "vc-home-42-ex",
    "密码": "vc-home-43",
    "门锁密码": "vc-home-43-ex",
    "房东": "vc-home-44",
    "联系房东": "vc-home-44-ex",
    "搬家": "vc-home-46",
    "下周搬家": "vc-home-46-ex",
    "房租": "vc-home-47",
    "交房租": "vc-home-47-ex",
    "住": "vc-home-49",
    "住在三楼": "vc-home-49-ex",
    "门铃": "vc-home-50",
    "按门铃": "vc-home-50-ex",
    "发烧": "vc-health-06",
    "有点发烧": "vc-health-06-ex",
    "咳嗽": "vc-health-07",
    "一直咳嗽": "vc-health-07-ex",
    "头疼": "vc-health-08",
    "头疼得厉害": "vc-health-08-ex",
    "肚子疼": "vc-health-09",
    "肚子疼了两天": "vc-health-09-ex",
    "过敏": "vc-health-10",
    "海鲜过敏": "vc-health-10-ex",
    "受伤": "vc-health-11",
    "不小心受伤了": "vc-health-11-ex",
    "急救": "vc-health-12",
    "需要急救": "vc-health-12-ex",
    "救护车": "vc-health-13",
    "叫救护车": "vc-health-13-ex",
    "警察": "vc-health-14",
    "找警察": "vc-health-14-ex",
    "火警": "vc-health-15",
    "打火警电话": "vc-health-15-ex",
    "危险": "vc-health-16",
    "太危险了": "vc-health-16-ex",
    "安全": "vc-health-17",
    "注意安全": "vc-health-17-ex",
    "小心": "vc-health-18",
    "小心台阶": "vc-health-18-ex",
    "救命": "vc-health-19",
    "救命啊！": "vc-health-19-ex",
    "丢": "vc-health-20",
    "丢钱包了": "vc-health-20-ex",
    "偷": "vc-health-21",
    "手机被偷了": "vc-health-21-ex",
    "骗子": "vc-health-22",
    "小心骗子": "vc-health-22-ex",
    "报警": "vc-health-23",
    "我要报警": "vc-health-23-ex",
    "护照": "vc-health-24",
    "护照丢了": "vc-health-24-ex",
    "签证": "vc-health-25",
    "办签证": "vc-health-25-ex",
    "保险": "vc-health-26",
    "买旅游保险": "vc-health-26-ex",
    "口罩": "vc-health-27",
    "戴口罩": "vc-health-27-ex",
    "温度计": "vc-health-28",
    "用温度计": "vc-health-28-ex",
    "体温": "vc-health-29",
    "量体温": "vc-health-29-ex",
    "血压": "vc-health-30",
    "量血压": "vc-health-30-ex",
    "打针": "vc-health-31",
    "要打针吗？": "vc-health-31-ex",
    "挂号": "vc-health-32",
    "先挂号": "vc-health-32-ex",
    "抗生素": "vc-health-34",
    "吃抗生素": "vc-health-34-ex",
    "止痛药": "vc-health-35",
    "买止痛药": "vc-health-35-ex",
    "维生素": "vc-health-36",
    "补充维生素": "vc-health-36-ex",
    "消毒": "vc-health-38",
    "用酒精消毒": "vc-health-38-ex",
    "症状": "vc-health-39",
    "有什么症状？": "vc-health-39-ex",
    "恶心": "vc-health-40",
    "有点恶心": "vc-health-40-ex",
    "拉肚子": "vc-health-41",
    "昨天拉肚子": "vc-health-41-ex",
    "晕车": "vc-health-42",
    "我晕车": "vc-health-42-ex",
    "中暑": "vc-health-43",
    "小心中暑": "vc-health-43-ex",
    "迷路": "vc-health-44",
    "我迷路了": "vc-health-44-ex",
    "翻译": "vc-health-45",
    "请个翻译": "vc-health-45-ex",
    "语言": "vc-health-46",
    "会说几种语言？": "vc-health-46-ex",
    "求助": "vc-health-47",
    "想求助": "vc-health-47-ex",
    "紧急": "vc-health-48",
    "紧急情况": "vc-health-48-ex",
    "诊所": "vc-health-49",
    "去诊所": "vc-health-49-ex",
    "消毒液": "vc-health-50",
    "用消毒液": "vc-health-50-ex",
    "她": "vc-people-06",
    "她是我朋友": "vc-people-06-ex",
    "我们": "vc-people-07",
    "我们走吧": "vc-people-07-ex",
    "你们": "vc-people-08",
    "你们好": "vc-people-08-ex",
    "家人": "vc-people-11",
    "和家人吃饭": "vc-people-11-ex",
    "爸爸": "vc-people-12",
    "我爸爸": "vc-people-12-ex",
    "妈妈": "vc-people-13",
    "我妈妈": "vc-people-13-ex",
    "弟弟": "vc-people-16",
    "我弟弟": "vc-people-16-ex",
    "妹妹": "vc-people-17",
    "我妹妹": "vc-people-17-ex",
    "儿子": "vc-people-18",
    "我儿子": "vc-people-18-ex",
    "女儿": "vc-people-19",
    "我女儿": "vc-people-19-ex",
    "老师": "vc-people-22",
    "中文老师": "vc-people-22-ex",
    "学生": "vc-people-23",
    "大学生": "vc-people-23-ex",
    "同学": "vc-people-24",
    "我的同学": "vc-people-24-ex",
    "同事": "vc-people-25",
    "新同事": "vc-people-25-ex",
    "老板": "vc-people-26",
    "我老板": "vc-people-26-ex",
    "客人": "vc-people-27",
    "客人来了": "vc-people-27-ex",
    "男朋友": "vc-people-28",
    "她有男朋友": "vc-people-28-ex",
    "女朋友": "vc-people-29",
    "他有女朋友": "vc-people-29-ex",
    "大人": "vc-people-31",
    "两个大人": "vc-people-31-ex",
    "姓": "vc-people-33",
    "您贵姓？": "vc-people-33-ex",
    "年龄": "vc-people-34",
    "年龄多大？": "vc-people-34-ex",
    "岁": "vc-people-35",
    "我二十五岁": "vc-people-35-ex",
    "先生": "vc-people-36",
    "王先生": "vc-people-36-ex",
    "女士": "vc-people-37",
    "李女士": "vc-people-37-ex",
    "小姐": "vc-people-38",
    "这位小姐": "vc-people-38-ex",
    "师傅": "vc-people-39",
    "司机师傅": "vc-people-39-ex",
    "陌生人": "vc-people-41",
    "别跟陌生人说话": "vc-people-41-ex",
    "请": "vc-people-43",
    "请坐": "vc-people-43-ex",
    "关系": "vc-people-47",
    "关系很好": "vc-people-47-ex",
    "礼貌": "vc-people-48",
    "很有礼貌": "vc-people-48-ex",
    "性格": "vc-people-49",
    "性格开朗": "vc-people-49-ex",
    "电脑": "vc-work-06",
    "用电脑": "vc-work-06-ex",
    "手机": "vc-work-07",
    "手机没电了": "vc-work-07-ex",
    "账号": "vc-work-11",
    "登录账号": "vc-work-11-ex",
    "下载": "vc-work-13",
    "下载地图": "vc-work-13-ex",
    "上传": "vc-work-14",
    "上传照片": "vc-work-14-ex",
    "文件": "vc-work-15",
    "发文件": "vc-work-15-ex",
    "表格": "vc-work-17",
    "填表格": "vc-work-17-ex",
    "报告": "vc-work-18",
    "写报告": "vc-work-18-ex",
    "合同": "vc-work-19",
    "签合同": "vc-work-19-ex",
    "加班": "vc-work-21",
    "今天加班": "vc-work-21-ex",
    "请假": "vc-work-22",
    "请一天假": "vc-work-22-ex",
    "出差": "vc-work-23",
    "去上海出差": "vc-work-23-ex",
    "面试": "vc-work-24",
    "参加面试": "vc-work-24-ex",
    "招聘": "vc-work-26",
    "招聘员工": "vc-work-26-ex",
    "项目": "vc-work-27",
    "新项目": "vc-work-27-ex",
    "计划": "vc-work-28",
    "做个计划": "vc-work-28-ex",
    "目标": "vc-work-29",
    "完成目标": "vc-work-29-ex",
    "任务": "vc-work-30",
    "完成任务": "vc-work-30-ex",
    "办法": "vc-work-32",
    "想办法": "vc-work-32-ex",
    "答案": "vc-work-33",
    "找到答案": "vc-work-33-ex",
    "消息": "vc-work-35",
    "好消息": "vc-work-35-ex",
    "新闻": "vc-work-36",
    "看新闻": "vc-work-36-ex",
    "照片": "vc-work-38",
    "拍照片": "vc-work-38-ex",
    "音乐": "vc-work-39",
    "放音乐": "vc-work-39-ex",
    "电影": "vc-work-40",
    "新电影": "vc-work-40-ex",
    "游戏": "vc-work-41",
    "玩手机游戏": "vc-work-41-ex",
    "网站": "vc-work-42",
    "打开网站": "vc-work-42-ex",
    "评论": "vc-work-45",
    "写评论": "vc-work-45-ex",
    "关注": "vc-work-46",
    "关注我": "vc-work-46-ex",
    "人工智能": "vc-work-48",
    "学人工智能": "vc-work-48-ex",
    "线上": "vc-work-49",
    "线上开会": "vc-work-49-ex",
    "电池": "vc-work-50",
    "换电池": "vc-work-50-ex",
    "年糕": "vc-food-56",
    "过年要吃年糕。": "vc-food-56-ex",
    "粽子": "vc-food-57",
    "端午节吃粽子。": "vc-food-57-ex",
    "月饼": "vc-food-58",
    "这是豆沙月饼。": "vc-food-58-ex",
    "油条": "vc-food-59",
    "早餐吃油条。": "vc-food-59-ex",
    "豆浆": "vc-food-60",
    "一杯热豆浆。": "vc-food-60-ex",
    "咸菜": "vc-food-61",
    "配点咸菜。": "vc-food-61-ex",
    "泡菜": "vc-food-62",
    "这家的泡菜很辣。": "vc-food-62-ex",
    "花生": "vc-food-63",
    "这盘花生很脆。": "vc-food-63-ex",
    "芝麻": "vc-food-64",
    "汤里加芝麻。": "vc-food-64-ex",
    "香菜": "vc-food-65",
    "不要放香菜。": "vc-food-65-ex",
    "黄瓜": "vc-food-66",
    "凉拌黄瓜。": "vc-food-66-ex",
    "茄子": "vc-food-67",
    "我爱吃茄子。": "vc-food-67-ex",
    "胡萝卜": "vc-food-70",
    "胡萝卜很甜。": "vc-food-70-ex",
    "洋葱": "vc-food-71",
    "切洋葱会流泪。": "vc-food-71-ex",
    "白菜": "vc-food-72",
    "白菜炖豆腐。": "vc-food-72-ex",
    "菠菜": "vc-food-73",
    "菠菜很有营养。": "vc-food-73-ex",
    "蘑菇": "vc-food-74",
    "蘑菇汤很好喝。": "vc-food-74-ex",
    "木耳": "vc-food-75",
    "凉拌木耳。": "vc-food-75-ex",
    "海带": "vc-food-76",
    "海带汤很鲜。": "vc-food-76-ex",
    "羊肉": "vc-food-77",
    "冬天吃羊肉。": "vc-food-77-ex",
    "鸭肉": "vc-food-78",
    "我不吃鸭肉。": "vc-food-78-ex",
    "海鲜": "vc-food-79",
    "这家的海鲜很新鲜。": "vc-food-79-ex",
    "螃蟹": "vc-food-80",
    "秋天吃螃蟹。": "vc-food-80-ex",
    "扇贝": "vc-food-81",
    "烤扇贝很香。": "vc-food-81-ex",
    "鱿鱼": "vc-food-82",
    "铁板鱿鱼。": "vc-food-82-ex",
    "香肠": "vc-food-83",
    "烤香肠两根。": "vc-food-83-ex",
    "火腿": "vc-food-84",
    "火腿三明治。": "vc-food-84-ex",
    "培根": "vc-food-85",
    "早餐吃培根。": "vc-food-85-ex",
    "奶酪": "vc-food-86",
    "这个奶酪很香。": "vc-food-86-ex",
    "黄油": "vc-food-87",
    "面包涂黄油。": "vc-food-87-ex",
    "果酱": "vc-food-88",
    "草莓果酱。": "vc-food-88-ex",
    "蜂蜜": "vc-food-89",
    "加一勺蜂蜜。": "vc-food-89-ex",
    "巧克力": "vc-food-90",
    "我喜欢黑巧克力。": "vc-food-90-ex",
    "饼干": "vc-food-91",
    "吃两块饼干。": "vc-food-91-ex",
    "爆米花": "vc-food-93",
    "看电影吃爆米花。": "vc-food-93-ex",
    "果汁": "vc-food-94",
    "鲜榨果汁。": "vc-food-94-ex",
    "可乐": "vc-food-95",
    "冰可乐一瓶。": "vc-food-95-ex",
    "啤酒": "vc-food-96",
    "再来两瓶啤酒。": "vc-food-96-ex",
    "红酒": "vc-food-97",
    "这瓶红酒不错。": "vc-food-97-ex",
    "奶茶": "vc-food-98",
    "少糖的珍珠奶茶。": "vc-food-98-ex",
    "下单": "vc-shop-56",
    "现在下单打八折。": "vc-shop-56-ex",
    "购物车": "vc-shop-57",
    "放进购物车。": "vc-shop-57-ex",
    "包邮": "vc-shop-58",
    "这个包邮吗？": "vc-shop-58-ex",
    "余额": "vc-shop-60",
    "余额不够了。": "vc-shop-60-ex",
    "钱包": "vc-shop-63",
    "钱包放在口袋里。": "vc-shop-63-ex",
    "收银台": "vc-shop-64",
    "请到收银台付款。": "vc-shop-64-ex",
    "小票": "vc-shop-65",
    "请给我小票。": "vc-shop-65-ex",
    "特价": "vc-shop-66",
    "今天特价。": "vc-shop-66-ex",
    "促销": "vc-shop-67",
    "超市在促销。": "vc-shop-67-ex",
    "秒杀": "vc-shop-68",
    "晚上八点秒杀。": "vc-shop-68-ex",
    "满减": "vc-shop-69",
    "满一百减二十。": "vc-shop-69-ex",
    "赠品": "vc-shop-70",
    "赠品是杯子。": "vc-shop-70-ex",
    "正品": "vc-shop-72",
    "这是正品吗？": "vc-shop-72-ex",
    "假货": "vc-shop-73",
    "恐怕是假货。": "vc-shop-73-ex",
    "品牌": "vc-shop-74",
    "这是什么品牌？": "vc-shop-74-ex",
    "款式": "vc-shop-75",
    "有这个款式吗？": "vc-shop-75-ex",
    "质量": "vc-shop-76",
    "质量很好。": "vc-shop-76-ex",
    "面料": "vc-shop-77",
    "什么面料？": "vc-shop-77-ex",
    "纯棉": "vc-shop-78",
    "这件是纯棉的。": "vc-shop-78-ex",
    "丝绸": "vc-shop-79",
    "丝绸很舒服。": "vc-shop-79-ex",
    "羊毛": "vc-shop-80",
    "羊毛围巾。": "vc-shop-80-ex",
    "皮革": "vc-shop-81",
    "这个包是皮革的。": "vc-shop-81-ex",
    "珠宝": "vc-shop-82",
    "珠宝很贵。": "vc-shop-82-ex",
    "项链": "vc-shop-83",
    "这条项链多少钱？": "vc-shop-83-ex",
    "戒指": "vc-shop-84",
    "好漂亮的戒指。": "vc-shop-84-ex",
    "耳环": "vc-shop-85",
    "我买了一对耳环。": "vc-shop-85-ex",
    "香水": "vc-shop-86",
    "这款香水很香。": "vc-shop-86-ex",
    "口红": "vc-shop-87",
    "这个色号的口红。": "vc-shop-87-ex",
    "防晒霜": "vc-shop-88",
    "防晒霜多少钱？": "vc-shop-88-ex",
    "面膜": "vc-shop-89",
    "我买一盒面膜。": "vc-shop-89-ex",
    "护手霜": "vc-shop-90",
    "这支护手霜很滋润。": "vc-shop-90-ex",
    "拖鞋": "vc-shop-91",
    "我要一双拖鞋。": "vc-shop-91-ex",
    "袜子": "vc-shop-92",
    "三双袜子。": "vc-shop-92-ex",
    "内衣": "vc-shop-93",
    "内衣在二楼。": "vc-shop-93-ex",
    "外套": "vc-shop-94",
    "这件外套很暖和。": "vc-shop-94-ex",
    "衬衫": "vc-shop-95",
    "白衬衫多少钱？": "vc-shop-95-ex",
    "T恤": "vc-shop-96",
    "这件T恤是棉的。": "vc-shop-96-ex",
    "牛仔裤": "vc-shop-97",
    "我试试牛仔裤。": "vc-shop-97-ex",
    "运动鞋": "vc-shop-98",
    "运动鞋在打折。": "vc-shop-98-ex",
    "背包": "vc-shop-99",
    "这个背包能装。": "vc-shop-99-ex",
    "行李箱": "vc-shop-100",
    "我的行李箱坏了。": "vc-shop-100-ex",
    "登机口": "vc-place-56",
    "登机口变了。": "vc-place-56-ex",
    "值机": "vc-place-57",
    "我要办理值机。": "vc-place-57-ex",
    "行李提取处": "vc-place-58",
    "行李提取处在楼下。": "vc-place-58-ex",
    "公交站": "vc-place-59",
    "公交站在对面。": "vc-place-59-ex",
    "码头": "vc-place-60",
    "去码头怎么走？": "vc-place-60-ex",
    "轮渡": "vc-place-61",
    "坐轮渡过江。": "vc-place-61-ex",
    "加油站": "vc-place-62",
    "附近有加油站吗？": "vc-place-62-ex",
    "充电桩": "vc-place-63",
    "充电桩在停车场。": "vc-place-63-ex",
    "停车场": "vc-place-64",
    "停车场在地下。": "vc-place-64-ex",
    "摩托车": "vc-place-67",
    "他骑摩托车上班。": "vc-place-67-ex",
    "导航": "vc-place-68",
    "打开导航。": "vc-place-68-ex",
    "公里": "vc-place-69",
    "还有三公里。": "vc-place-69-ex",
    "米": "vc-place-70",
    "往前五十米。": "vc-place-70-ex",
    "东": "vc-place-71",
    "往东走。": "vc-place-71-ex",
    "南": "vc-place-72",
    "南门在那边。": "vc-place-72-ex",
    "西": "vc-place-73",
    "西站离这儿远吗？": "vc-place-73-ex",
    "北": "vc-place-74",
    "往北两个路口。": "vc-place-74-ex",
    "直走": "vc-place-75",
    "前面直走就到了。": "vc-place-75-ex",
    "拐弯": "vc-place-76",
    "第一个路口拐弯。": "vc-place-76-ex",
    "旁边": "vc-place-78",
    "我坐在你旁边。": "vc-place-78-ex",
    "中间": "vc-place-79",
    "他在中间。": "vc-place-79-ex",
    "天桥": "vc-place-80",
    "从天桥过去。": "vc-place-80-ex",
    "地下通道": "vc-place-81",
    "走地下通道。": "vc-place-81-ex",
    "步行街": "vc-place-82",
    "这是步行街。": "vc-place-82-ex",
    "胡同": "vc-place-83",
    "北京有很多胡同。": "vc-place-83-ex",
    "巷子": "vc-place-84",
    "巷子里有家小店。": "vc-place-84-ex",
    "郊区": "vc-place-85",
    "我住在郊区。": "vc-place-85-ex",
    "市中心": "vc-place-86",
    "市中心很热闹。": "vc-place-86-ex",
    "高速": "vc-place-87",
    "上高速要多久？": "vc-place-87-ex",
    "国道": "vc-place-88",
    "走国道比较近。": "vc-place-88-ex",
    "服务区": "vc-place-89",
    "在服务区休息。": "vc-place-89-ex",
    "收费站": "vc-place-90",
    "这是收费站。": "vc-place-90-ex",
    "航班": "vc-place-91",
    "我的航班取消了。": "vc-place-91-ex",
    "登机牌": "vc-place-92",
    "登机牌请拿好。": "vc-place-92-ex",
    "托运": "vc-place-93",
    "行李要托运吗？": "vc-place-93-ex",
    "延误": "vc-place-94",
    "航班延误了。": "vc-place-94-ex",
    "路线": "vc-place-95",
    "换一条路线。": "vc-place-95-ex",
    "距离": "vc-place-96",
    "距离多远？": "vc-place-96-ex",
    "地址": "vc-place-97",
    "这是地址。": "vc-place-97-ex",
    "位置": "vc-place-98",
    "发个位置给我。": "vc-place-98-ex",
    "座位": "vc-place-99",
    "请坐你的座位。": "vc-place-99-ex",
    "车厢": "vc-place-100",
    "这是几号车厢？": "vc-place-100-ex",
    "录像": "vc-verb-58",
    "请帮我录像。": "vc-verb-58-ex",
    "接": "vc-verb-60",
    "我去接你。": "vc-verb-60-ex",
    "送": "vc-verb-61",
    "我送你回家。": "vc-verb-61-ex",
    "寄": "vc-verb-62",
    "寄快递要多少钱？": "vc-verb-62-ex",
    "收": "vc-verb-63",
    "我收到了邮件。": "vc-verb-63-ex",
    "换": "vc-verb-64",
    "我想换人民币。": "vc-verb-64-ex",
    "借": "vc-verb-65",
    "可以借我把伞吗？": "vc-verb-65-ex",
    "还": "vc-verb-66",
    "明天还你钱。": "vc-verb-66-ex",
    "付": "vc-verb-67",
    "我来付。": "vc-verb-67-ex",
    "花": "vc-verb-68",
    "我花了一百块。": "vc-verb-68-ex",
    "省": "vc-verb-69",
    "这样可以省钱。": "vc-verb-69-ex",
    "存": "vc-verb-70",
    "把钱存银行。": "vc-verb-70-ex",
    "取": "vc-verb-71",
    "我去取钱。": "vc-verb-71-ex",
    "记得": "vc-verb-73",
    "记得带钥匙。": "vc-verb-73-ex",
    "认识": "vc-verb-74",
    "很高兴认识你。": "vc-verb-74-ex",
    "了解": "vc-verb-75",
    "我了解一下。": "vc-verb-75-ex",
    "明白": "vc-verb-76",
    "你明白我的意思吗？": "vc-verb-76-ex",
    "懂": "vc-verb-77",
    "我不懂这个字。": "vc-verb-77-ex",
    "觉得": "vc-verb-78",
    "我觉得不错。": "vc-verb-78-ex",
    "希望": "vc-verb-79",
    "希望明天晴天。": "vc-verb-79-ex",
    "打算": "vc-verb-80",
    "你打算去哪儿？": "vc-verb-80-ex",
    "准备": "vc-verb-81",
    "我在准备考试。": "vc-verb-81-ex",
    "开始": "vc-verb-82",
    "现在开始吧。": "vc-verb-82-ex",
    "结束": "vc-verb-83",
    "会议结束了。": "vc-verb-83-ex",
    "继续": "vc-verb-84",
    "请继续。": "vc-verb-84-ex",
    "完成": "vc-verb-85",
    "工作完成了。": "vc-verb-85-ex",
    "参加": "vc-verb-86",
    "你参加吗？": "vc-verb-86-ex",
    "邀请": "vc-verb-87",
    "谢谢你的邀请。": "vc-verb-87-ex",
    "结婚": "vc-verb-88",
    "他们结婚了。": "vc-verb-88-ex",
    "毕业": "vc-verb-89",
    "我去年毕业。": "vc-verb-89-ex",
    "迟到": "vc-verb-90",
    "别迟到！": "vc-verb-90-ex",
    "排队": "vc-verb-91",
    "排队要多久？": "vc-verb-91-ex",
    "预约": "vc-verb-92",
    "我要预约。": "vc-verb-92-ex",
    "取消": "vc-verb-93",
    "取消订单。": "vc-verb-93-ex",
    "确认": "vc-verb-94",
    "请确认一下。": "vc-verb-94-ex",
    "通知": "vc-verb-95",
    "我通知大家。": "vc-verb-95-ex",
    "解释": "vc-verb-96",
    "请解释一下。": "vc-verb-96-ex",
    "投诉": "vc-verb-97",
    "我想投诉这家店。": "vc-verb-97-ex",
    "感谢": "vc-verb-98",
    "非常感谢你的帮助。": "vc-verb-98-ex",
    "照顾": "vc-verb-100",
    "请照顾一下孩子。": "vc-verb-100-ex",
    "短": "vc-adj-56",
    "头发剪短了。": "vc-adj-56-ex",
    "宽": "vc-adj-57",
    "这条路很宽。": "vc-adj-57-ex",
    "窄": "vc-adj-58",
    "巷子很窄。": "vc-adj-58-ex",
    "厚": "vc-adj-59",
    "这件外套很厚。": "vc-adj-59-ex",
    "薄": "vc-adj-60",
    "纸很薄。": "vc-adj-60-ex",
    "重": "vc-adj-61",
    "这个箱子很重。": "vc-adj-61-ex",
    "轻": "vc-adj-62",
    "这个包很轻。": "vc-adj-62-ex",
    "硬": "vc-adj-63",
    "这个面包太硬。": "vc-adj-63-ex",
    "软": "vc-adj-64",
    "床很软。": "vc-adj-64-ex",
    "滑": "vc-adj-65",
    "地上很滑。": "vc-adj-65-ex",
    "亮": "vc-adj-66",
    "房间很亮。": "vc-adj-66-ex",
    "暗": "vc-adj-67",
    "这里太暗了。": "vc-adj-67-ex",
    "深": "vc-adj-68",
    "河很深。": "vc-adj-68-ex",
    "浅": "vc-adj-69",
    "水很浅。": "vc-adj-69-ex",
    "新鲜": "vc-adj-70",
    "水果很新鲜。": "vc-adj-70-ex",
    "难看": "vc-adj-71",
    "这件衣服真难看。": "vc-adj-71-ex",
    "有趣": "vc-adj-72",
    "这本书很有趣。": "vc-adj-72-ex",
    "无聊": "vc-adj-73",
    "今天好无聊。": "vc-adj-73-ex",
    "简单": "vc-adj-74",
    "这个问题很简单。": "vc-adj-74-ex",
    "复杂": "vc-adj-75",
    "手续很复杂。": "vc-adj-75-ex",
    "值得": "vc-adj-76",
    "这部电影很值得看。": "vc-adj-76-ex",
    "靠谱": "vc-adj-77",
    "他很靠谱。": "vc-adj-77-ex",
    "优秀": "vc-adj-79",
    "她成绩很优秀。": "vc-adj-79-ex",
    "聪明": "vc-adj-80",
    "这孩子很聪明。": "vc-adj-80-ex",
    "笨": "vc-adj-81",
    "我太笨了。": "vc-adj-81-ex",
    "懒": "vc-adj-82",
    "我有点懒。": "vc-adj-82-ex",
    "认真": "vc-adj-83",
    "他工作很认真。": "vc-adj-83-ex",
    "大方": "vc-adj-84",
    "她很大方。": "vc-adj-84-ex",
    "热情": "vc-adj-86",
    "当地人很热情。": "vc-adj-86-ex",
    "冷淡": "vc-adj-87",
    "他态度很冷淡。": "vc-adj-87-ex",
    "温柔": "vc-adj-88",
    "她说话很温柔。": "vc-adj-88-ex",
    "幸运": "vc-adj-89",
    "你真幸运！": "vc-adj-89-ex",
    "倒霉": "vc-adj-90",
    "今天真倒霉。": "vc-adj-90-ex",
    "热闹": "vc-adj-91",
    "夜市很热闹。": "vc-adj-91-ex",
    "方便": "vc-adj-92",
    "这里交通很方便。": "vc-adj-92-ex",
    "麻烦": "vc-adj-93",
    "这样太麻烦了。": "vc-adj-93-ex",
    "顺利": "vc-adj-94",
    "一切都很顺利。": "vc-adj-94-ex",
    "自信": "vc-adj-95",
    "她很自信。": "vc-adj-95-ex",
    "好奇": "vc-adj-96",
    "孩子很好奇。": "vc-adj-96-ex",
    "坚强": "vc-adj-97",
    "她很坚强。": "vc-adj-97-ex",
    "勇敢": "vc-adj-98",
    "你真勇敢。": "vc-adj-98-ex",
    "细心": "vc-adj-99",
    "她做事很细心。": "vc-adj-99-ex",
    "粗心": "vc-adj-100",
    "我太粗心了。": "vc-adj-100-ex",
    "周六": "vc-time-56",
    "周六要加班。": "vc-time-56-ex",
    "周日": "vc-time-57",
    "周日在家休息。": "vc-time-57-ex",
    "上周": "vc-time-58",
    "上周我出差了。": "vc-time-58-ex",
    "凌晨": "vc-time-60",
    "凌晨三点才睡。": "vc-time-60-ex",
    "清晨": "vc-time-61",
    "清晨空气很好。": "vc-time-61-ex",
    "傍晚": "vc-time-62",
    "傍晚去散步。": "vc-time-62-ex",
    "深夜": "vc-time-63",
    "深夜还在工作。": "vc-time-63-ex",
    "整天": "vc-time-64",
    "他整天在玩手机。": "vc-time-64-ex",
    "每天": "vc-time-65",
    "我每天学中文。": "vc-time-65-ex",
    "每周": "vc-time-66",
    "每周开一次会。": "vc-time-66-ex",
    "每月": "vc-time-67",
    "每月交房租。": "vc-time-67-ex",
    "每年": "vc-time-68",
    "每年回老家。": "vc-time-68-ex",
    "一会儿": "vc-time-69",
    "请等一会儿。": "vc-time-69-ex",
    "很久": "vc-time-70",
    "我们很久没见了。": "vc-time-70-ex",
    "最近": "vc-time-71",
    "最近很忙。": "vc-time-71-ex",
    "以后": "vc-time-72",
    "以后再说吧。": "vc-time-72-ex",
    "以前": "vc-time-73",
    "我以前住在上海。": "vc-time-73-ex",
    "从前": "vc-time-74",
    "从前这儿是个小村。": "vc-time-74-ex",
    "将来": "vc-time-75",
    "将来我想去中国。": "vc-time-75-ex",
    "目前": "vc-time-76",
    "目前还没有消息。": "vc-time-76-ex",
    "当时": "vc-time-77",
    "当时我不知道。": "vc-time-77-ex",
    "同时": "vc-time-78",
    "两人同时到了。": "vc-time-78-ex",
    "终于": "vc-time-81",
    "终于到了！": "vc-time-81-ex",
    "从来": "vc-time-82",
    "我从来不喝酒。": "vc-time-82-ex",
    "有时候": "vc-time-84",
    "有时候会想起他。": "vc-time-84-ex",
    "经常": "vc-time-85",
    "我经常去那家店。": "vc-time-85-ex",
    "总是": "vc-time-86",
    "他总是迟到。": "vc-time-86-ex",
    "很少": "vc-time-87",
    "我很少喝咖啡。": "vc-time-87-ex",
    "偶尔": "vc-time-88",
    "偶尔也会想家。": "vc-time-88-ex",
    "寒假": "vc-time-89",
    "寒假回老家。": "vc-time-89-ex",
    "暑假": "vc-time-90",
    "暑假去旅游。": "vc-time-90-ex",
    "假期": "vc-time-91",
    "假期只有三天。": "vc-time-91-ex",
    "工作日": "vc-time-92",
    "工作日很忙。": "vc-time-92-ex",
    "钟头": "vc-time-93",
    "等了两个钟头。": "vc-time-93-ex",
    "月份": "vc-time-94",
    "这个月份很热。": "vc-time-94-ex",
    "日期": "vc-time-95",
    "确认一下日期。": "vc-time-95-ex",
    "时间": "vc-time-96",
    "没有时间了。": "vc-time-96-ex",
    "世纪": "vc-time-98",
    "二十一世纪。": "vc-time-98-ex",
    "准时": "vc-time-99",
    "请准时到。": "vc-time-99-ex",
    "提前": "vc-time-100",
    "请提前十分钟到。": "vc-time-100-ex",
    "镜子": "vc-home-56",
    "镜子在浴室里。": "vc-home-56-ex",
    "水龙头": "vc-home-57",
    "水龙头坏了。": "vc-home-57-ex",
    "淋浴": "vc-home-59",
    "我想洗个淋浴。": "vc-home-59-ex",
    "浴缸": "vc-home-60",
    "浴缸很干净。": "vc-home-60-ex",
    "洗手池": "vc-home-61",
    "洗手池在左边。": "vc-home-61-ex",
    "灶台": "vc-home-62",
    "灶台有点油。": "vc-home-62-ex",
    "锅": "vc-home-63",
    "锅里还有汤。": "vc-home-63-ex",
    "碗": "vc-home-64",
    "请给我一个碗。": "vc-home-64-ex",
    "筷子": "vc-home-65",
    "我用筷子。": "vc-home-65-ex",
    "勺子": "vc-home-66",
    "勺子在哪里？": "vc-home-66-ex",
    "盘子": "vc-home-67",
    "这个盘子很漂亮。": "vc-home-67-ex",
    "杯子": "vc-home-68",
    "我的杯子呢？": "vc-home-68-ex",
    "水壶": "vc-home-69",
    "水壶里有热水。": "vc-home-69-ex",
    "微波炉": "vc-home-70",
    "用微波炉加热。": "vc-home-70-ex",
    "烤箱": "vc-home-71",
    "烤箱坏了。": "vc-home-71-ex",
    "刀": "vc-home-73",
    "这把刀很快。": "vc-home-73-ex",
    "垃圾桶": "vc-home-74",
    "垃圾桶在门口。": "vc-home-74-ex",
    "扫把": "vc-home-75",
    "扫把在阳台上。": "vc-home-75-ex",
    "拖把": "vc-home-76",
    "用拖把拖地。": "vc-home-76-ex",
    "抹布": "vc-home-77",
    "抹布在哪里？": "vc-home-77-ex",
    "衣架": "vc-home-78",
    "需要几个衣架？": "vc-home-78-ex",
    "熨斗": "vc-home-79",
    "有熨斗吗？": "vc-home-79-ex",
    "吹风机": "vc-home-80",
    "吹风机在抽屉里。": "vc-home-80-ex",
    "充电器": "vc-home-81",
    "我忘了带充电器。": "vc-home-81-ex",
    "路由器": "vc-home-83",
    "路由器在哪？": "vc-home-83-ex",
    "开关": "vc-home-84",
    "开关在墙上。": "vc-home-84-ex",
    "遥控器": "vc-home-85",
    "遥控器给我。": "vc-home-85-ex",
    "灯泡": "vc-home-86",
    "灯泡坏了。": "vc-home-86-ex",
    "门锁": "vc-home-87",
    "门锁没电了。": "vc-home-87-ex",
    "门禁": "vc-home-88",
    "门禁卡没带。": "vc-home-88-ex",
    "楼道": "vc-home-91",
    "楼道灯坏了。": "vc-home-91-ex",
    "车库": "vc-home-92",
    "车停在车库。": "vc-home-92-ex",
    "花园": "vc-home-93",
    "小区有个花园。": "vc-home-93-ex",
    "院子": "vc-home-94",
    "院子很大。": "vc-home-94-ex",
    "屋顶": "vc-home-95",
    "屋顶漏水了。": "vc-home-95-ex",
    "地板": "vc-home-96",
    "地板很凉。": "vc-home-96-ex",
    "家具": "vc-home-98",
    "这里的家具很新。": "vc-home-98-ex",
    "装修": "vc-home-99",
    "房间刚装修完。": "vc-home-99-ex",
    "洗手液": "vc-home-100",
    "卫生间有洗手液吗？": "vc-home-100-ex",
    "背疼": "vc-health-56",
    "我背疼。": "vc-health-56-ex",
    "失眠": "vc-health-58",
    "我最近失眠。": "vc-health-58-ex",
    "呕吐": "vc-health-59",
    "他有呕吐症状。": "vc-health-59-ex",
    "心慌": "vc-health-61",
    "我有点心慌。": "vc-health-61-ex",
    "骨折": "vc-health-62",
    "可能是骨折。": "vc-health-62-ex",
    "扭伤": "vc-health-63",
    "脚扭伤了。": "vc-health-63-ex",
    "烫伤": "vc-health-64",
    "手烫伤了。": "vc-health-64-ex",
    "割伤": "vc-health-65",
    "手指割伤了。": "vc-health-65-ex",
    "出血": "vc-health-66",
    "伤口出血了。": "vc-health-66-ex",
    "感染": "vc-health-67",
    "伤口感染了。": "vc-health-67-ex",
    "发炎": "vc-health-68",
    "喉咙发炎了。": "vc-health-68-ex",
    "血糖": "vc-health-69",
    "测一下血糖。": "vc-health-69-ex",
    "心率": "vc-health-70",
    "我的心率很快。": "vc-health-70-ex",
    "疫苗": "vc-health-71",
    "打疫苗了吗？": "vc-health-71-ex",
    "酒精": "vc-health-72",
    "用酒精消毒。": "vc-health-72-ex",
    "绷带": "vc-health-73",
    "需要绷带吗？": "vc-health-73-ex",
    "药片": "vc-health-74",
    "一天两片药片。": "vc-health-74-ex",
    "胶囊": "vc-health-75",
    "这个药是胶囊。": "vc-health-75-ex",
    "药水": "vc-health-76",
    "止咳药水。": "vc-health-76-ex",
    "药膏": "vc-health-77",
    "涂点药膏。": "vc-health-77-ex",
    "眼药水": "vc-health-78",
    "我买了眼药水。": "vc-health-78-ex",
    "退烧药": "vc-health-79",
    "吃退烧药。": "vc-health-79-ex",
    "胃药": "vc-health-80",
    "有胃药吗？": "vc-health-80-ex",
    "急诊室": "vc-health-81",
    "急诊室在三楼。": "vc-health-81-ex",
    "住院": "vc-health-82",
    "他住院了。": "vc-health-82-ex",
    "出院": "vc-health-83",
    "明天可以出院。": "vc-health-83-ex",
    "手术": "vc-health-84",
    "手术很成功。": "vc-health-84-ex",
    "检查": "vc-health-85",
    "需要检查一下。": "vc-health-85-ex",
    "化验": "vc-health-86",
    "先去化验。": "vc-health-86-ex",
    "拍片": "vc-health-87",
    "去拍个片。": "vc-health-87-ex",
    "医保卡": "vc-health-88",
    "请出示医保卡。": "vc-health-88-ex",
    "病历": "vc-health-90",
    "这是我的病历。": "vc-health-90-ex",
    "打点滴": "vc-health-91",
    "医生让我打点滴。": "vc-health-91-ex",
    "拆线": "vc-health-92",
    "下周来拆线。": "vc-health-92-ex",
    "复查": "vc-health-93",
    "一个月后复查。": "vc-health-93-ex",
    "隔离": "vc-health-94",
    "需要隔离几天。": "vc-health-94-ex",
    "通风": "vc-health-96",
    "开窗通通风。": "vc-health-96-ex",
    "急救箱": "vc-health-97",
    "急救箱在哪里？": "vc-health-97-ex",
    "心脏病": "vc-health-98",
    "他有心脏病。": "vc-health-98-ex",
    "糖尿病": "vc-health-99",
    "我有糖尿病。": "vc-health-99-ex",
    "高血压": "vc-health-100",
    "高血压要少吃盐。": "vc-health-100-ex",
    "表姐": "vc-people-56",
    "表姐是医生。": "vc-people-56-ex",
    "表弟": "vc-people-57",
    "表弟很爱玩游戏。": "vc-people-57-ex",
    "表妹": "vc-people-58",
    "表妹今年十岁。": "vc-people-58-ex",
    "侄子": "vc-people-59",
    "这是我侄子。": "vc-people-59-ex",
    "侄女": "vc-people-60",
    "侄女很可爱。": "vc-people-60-ex",
    "外公": "vc-people-61",
    "外公今年八十岁。": "vc-people-61-ex",
    "外婆": "vc-people-62",
    "我想外婆了。": "vc-people-62-ex",
    "夫妻": "vc-people-63",
    "他们是一对夫妻。": "vc-people-63-ex",
    "丈夫": "vc-people-64",
    "她的丈夫是老师。": "vc-people-64-ex",
    "妻子": "vc-people-65",
    "我的妻子也很喜欢。": "vc-people-65-ex",
    "情侣": "vc-people-66",
    "他们像一对情侣。": "vc-people-66-ex",
    "室友": "vc-people-67",
    "我的室友是韩国人。": "vc-people-67-ex",
    "同桌": "vc-people-68",
    "他是我小学同桌。": "vc-people-68-ex",
    "客户": "vc-people-69",
    "客户明天来公司。": "vc-people-69-ex",
    "经理": "vc-people-70",
    "经理在开会。": "vc-people-70-ex",
    "秘书": "vc-people-71",
    "秘书帮我订票。": "vc-people-71-ex",
    "助理": "vc-people-72",
    "她是我的助理。": "vc-people-72-ex",
    "律师": "vc-people-73",
    "我咨询了律师。": "vc-people-73-ex",
    "会计": "vc-people-74",
    "会计在算账。": "vc-people-74-ex",
    "工程师": "vc-people-75",
    "他是软件工程师。": "vc-people-75-ex",
    "设计师": "vc-people-76",
    "设计师很专业。": "vc-people-76-ex",
    "记者": "vc-people-77",
    "记者采访了他。": "vc-people-77-ex",
    "作家": "vc-people-78",
    "她是个作家。": "vc-people-78-ex",
    "演员": "vc-people-79",
    "那个演员很有名。": "vc-people-79-ex",
    "歌手": "vc-people-80",
    "我最喜欢这个歌手。": "vc-people-80-ex",
    "画家": "vc-people-81",
    "画家在画画。": "vc-people-81-ex",
    "摄影师": "vc-people-82",
    "摄影师拍得很好。": "vc-people-82-ex",
    "运动员": "vc-people-83",
    "他是篮球运动员。": "vc-people-83-ex",
    "厨师": "vc-people-84",
    "厨师做的菜很好吃。": "vc-people-84-ex",
    "教授": "vc-people-85",
    "他是大学教授。": "vc-people-85-ex",
    "博士": "vc-people-86",
    "她还在读博士。": "vc-people-86-ex",
    "硕士": "vc-people-87",
    "我读完了硕士。": "vc-people-87-ex",
    "实习生": "vc-people-88",
    "他是新来的实习生。": "vc-people-88-ex",
    "搭档": "vc-people-89",
    "我们是老搭档。": "vc-people-89-ex",
    "合伙人": "vc-people-90",
    "他是我的合伙人。": "vc-people-90-ex",
    "熟人": "vc-people-91",
    "这里有个熟人。": "vc-people-91-ex",
    "亲戚": "vc-people-92",
    "过年走亲戚。": "vc-people-92-ex",
    "长辈": "vc-people-93",
    "要尊敬长辈。": "vc-people-93-ex",
    "晚辈": "vc-people-94",
    "他是我的晚辈。": "vc-people-94-ex",
    "粉丝": "vc-people-95",
    "我有很多粉丝。": "vc-people-95-ex",
    "网友": "vc-people-96",
    "这是我的网友。": "vc-people-96-ex",
    "博主": "vc-people-98",
    "这个博主很有名。": "vc-people-98-ex",
    "闺蜜": "vc-people-99",
    "她是我闺蜜。": "vc-people-99-ex",
    "退休": "vc-work-56",
    "父亲明年退休。": "vc-work-56-ex",
    "学历": "vc-work-57",
    "他学历很高。": "vc-work-57-ex",
    "专业": "vc-work-58",
    "你学的什么专业？": "vc-work-58-ex",
    "经验": "vc-work-59",
    "他很有经验。": "vc-work-59-ex",
    "技能": "vc-work-60",
    "这项技能很有用。": "vc-work-60-ex",
    "培训": "vc-work-61",
    "新员工要培训。": "vc-work-61-ex",
    "考核": "vc-work-62",
    "年底考核。": "vc-work-62-ex",
    "绩效": "vc-work-63",
    "这个月绩效不错。": "vc-work-63-ex",
    "晋升": "vc-work-64",
    "他晋升为经理。": "vc-work-64-ex",
    "奖金": "vc-work-65",
    "年底发奖金。": "vc-work-65-ex",
    "补贴": "vc-work-66",
    "有交通补贴吗？": "vc-work-66-ex",
    "预算": "vc-work-68",
    "预算不够了。": "vc-work-68-ex",
    "成本": "vc-work-69",
    "成本太高了。": "vc-work-69-ex",
    "利润": "vc-work-70",
    "今年利润不错。": "vc-work-70-ex",
    "收入": "vc-work-71",
    "他的收入很高。": "vc-work-71-ex",
    "支出": "vc-work-72",
    "减少支出。": "vc-work-72-ex",
    "财务": "vc-work-73",
    "财务部在二楼。": "vc-work-73-ex",
    "销售": "vc-work-74",
    "销售部很忙。": "vc-work-74-ex",
    "产品": "vc-work-75",
    "这个产品很好用。": "vc-work-75-ex",
    "服务": "vc-work-76",
    "服务态度很好。": "vc-work-76-ex",
    "需求": "vc-work-77",
    "客户有什么需求？": "vc-work-77-ex",
    "方案": "vc-work-78",
    "我们讨论一下方案。": "vc-work-78-ex",
    "流程": "vc-work-79",
    "流程很简单。": "vc-work-79-ex",
    "效率": "vc-work-80",
    "提高效率。": "vc-work-80-ex",
    "进度": "vc-work-81",
    "项目进度怎么样？": "vc-work-81-ex",
    "截止日期": "vc-work-82",
    "截止日期是周五。": "vc-work-82-ex",
    "合作": "vc-work-83",
    "希望我们合作愉快。": "vc-work-83-ex",
    "沟通": "vc-work-84",
    "我们会认真沟通。": "vc-work-84-ex",
    "汇报": "vc-work-85",
    "明天向老板汇报。": "vc-work-85-ex",
    "讨论": "vc-work-86",
    "我们讨论一下。": "vc-work-86-ex",
    "决定": "vc-work-87",
    "我决定了。": "vc-work-87-ex",
    "负责": "vc-work-89",
    "我负责这个项目。": "vc-work-89-ex",
    "邮箱": "vc-work-91",
    "请发到我邮箱。": "vc-work-91-ex",
    "云端": "vc-work-92",
    "文件在云端。": "vc-work-92-ex",
    "备份": "vc-work-93",
    "记得备份。": "vc-work-93-ex",
    "更新": "vc-work-94",
    "软件更新了。": "vc-work-94-ex",
    "群": "vc-work-95",
    "请加入群聊。": "vc-work-95-ex",
    "直播": "vc-work-97",
    "我看了他的直播。": "vc-work-97-ex",
    "数据": "vc-work-99",
    "看一下数据。": "vc-work-99-ex",
    "隐私": "vc-work-100",
    "要保护隐私。": "vc-work-100-ex",
    "米线": "vc-food-106",
    "我要一碗过桥米线。": "vc-food-106-ex",
    "河粉": "vc-food-107",
    "干炒牛河用的是河粉。": "vc-food-107-ex",
    "汤圆": "vc-food-108",
    "元宵节要吃汤圆。": "vc-food-108-ex",
    "春卷": "vc-food-109",
    "春卷炸得很脆。": "vc-food-109-ex",
    "煎饼": "vc-food-110",
    "路边摊的煎饼很便宜。": "vc-food-110-ex",
    "盖浇饭": "vc-food-112",
    "中午吃个盖浇饭吧。": "vc-food-112-ex",
    "煲仔饭": "vc-food-113",
    "冬天的煲仔饭特别香。": "vc-food-113-ex",
    "卤肉饭": "vc-food-114",
    "一碗卤肉饭加个蛋。": "vc-food-114-ex",
    "炸酱面": "vc-food-116",
    "北京人爱吃炸酱面。": "vc-food-116-ex",
    "酸辣粉": "vc-food-117",
    "四川的酸辣粉又酸又辣。": "vc-food-117-ex",
    "螺蛳粉": "vc-food-118",
    "螺蛳粉的味道很特别。": "vc-food-118-ex",
    "肉夹馍": "vc-food-119",
    "来一个肉夹馍，加辣。": "vc-food-119-ex",
    "生煎": "vc-food-120",
    "上海的生煎底脆汁多。": "vc-food-120-ex",
    "锅贴": "vc-food-121",
    "这盘锅贴煎得金黄金黄的。": "vc-food-121-ex",
    "麻花": "vc-food-122",
    "天津的麻花又香又脆。": "vc-food-122-ex",
    "糖葫芦": "vc-food-123",
    "小孩都爱糖葫芦。": "vc-food-123-ex",
    "驴打滚": "vc-food-124",
    "这是传统的北京小吃驴打滚。": "vc-food-124-ex",
    "臭豆腐": "vc-food-125",
    "长沙的臭豆腐闻着臭吃着香。": "vc-food-125-ex",
    "糖醋里脊": "vc-food-128",
    "孩子最喜欢糖醋里脊。": "vc-food-128-ex",
    "回锅肉": "vc-food-130",
    "回锅肉是四川家常菜。": "vc-food-130-ex",
    "水煮鱼": "vc-food-131",
    "水煮鱼里有很多辣椒。": "vc-food-131-ex",
    "酸菜鱼": "vc-food-132",
    "酸菜鱼汤很开胃。": "vc-food-132-ex",
    "佛跳墙": "vc-food-133",
    "佛跳墙是福建名菜。": "vc-food-133-ex",
    "东坡肉": "vc-food-134",
    "杭州的东坡肉肥而不腻。": "vc-food-134-ex",
    "白切鸡": "vc-food-135",
    "广东人过节要吃白切鸡。": "vc-food-135-ex",
    "叉烧": "vc-food-136",
    "叉烧饭是我的最爱。": "vc-food-136-ex",
    "烧鹅": "vc-food-137",
    "这家店的烧鹅皮很脆。": "vc-food-137-ex",
    "乳鸽": "vc-food-138",
    "乳鸽要用手拿着吃。": "vc-food-138-ex",
    "羊肉串": "vc-food-139",
    "老板，来十串羊肉串。": "vc-food-139-ex",
    "麻辣香锅": "vc-food-140",
    "麻辣香锅可以自己选菜。": "vc-food-140-ex",
    "冒菜": "vc-food-141",
    "冒菜比火锅便宜。": "vc-food-141-ex",
    "串串香": "vc-food-142",
    "成都人爱吃串串香。": "vc-food-142-ex",
    "铁板烧": "vc-food-143",
    "铁板烧的师傅会表演。": "vc-food-143-ex",
    "自助餐": "vc-food-144",
    "酒店的自助餐六点开始。": "vc-food-144-ex",
    "夜宵": "vc-food-146",
    "晚上一起去吃夜宵吧。": "vc-food-146-ex",
    "零食": "vc-food-147",
    "我下午喜欢吃点零食。": "vc-food-147-ex",
    "甜点": "vc-food-148",
    "饭后有一份甜点。": "vc-food-148-ex",
    "夜市": "vc-food-149",
    "台北的夜市很热闹。": "vc-food-149-ex",
    "大排档": "vc-food-150",
    "广东的大排档很有名。": "vc-food-150-ex",
    "南瓜": "vc-food-151",
    "这个南瓜很甜。": "vc-food-151-ex",
    "冬瓜": "vc-food-152",
    "夏天喝冬瓜汤很解暑。": "vc-food-152-ex",
    "丝瓜": "vc-food-153",
    "丝瓜炒鸡蛋很清淡。": "vc-food-153-ex",
    "苦瓜": "vc-food-154",
    "苦瓜虽然苦，但是很健康。": "vc-food-154-ex",
    "豆角": "vc-food-155",
    "干煸豆角很下饭。": "vc-food-155-ex",
    "青椒": "vc-food-156",
    "青椒肉丝是家常菜。": "vc-food-156-ex",
    "玉米": "vc-food-157",
    "街边的烤玉米很香。": "vc-food-157-ex",
    "红薯": "vc-food-158",
    "冬天最喜欢烤红薯。": "vc-food-158-ex",
    "山药": "vc-food-159",
    "山药炖排骨很好吃。": "vc-food-159-ex",
    "莲藕": "vc-food-160",
    "排骨炖莲藕是湖北名菜。": "vc-food-160-ex",
    "竹笋": "vc-food-161",
    "春天吃竹笋最鲜。": "vc-food-161-ex",
    "豆芽": "vc-food-162",
    "炒豆芽要放点醋。": "vc-food-162-ex",
    "芹菜": "vc-food-163",
    "芹菜炒肉很清爽。": "vc-food-163-ex",
    "韭菜": "vc-food-164",
    "韭菜鸡蛋饺子很好吃。": "vc-food-164-ex",
    "生菜": "vc-food-165",
    "吃火锅要配生菜。": "vc-food-165-ex",
    "卷心菜": "vc-food-166",
    "卷心菜很便宜。": "vc-food-166-ex",
    "花菜": "vc-food-167",
    "花菜炒肉片不错。": "vc-food-167-ex",
    "西兰花": "vc-food-168",
    "西兰花要焯一下水。": "vc-food-168-ex",
    "豌豆": "vc-food-169",
    "小孩子爱吃豌豆。": "vc-food-169-ex",
    "四季豆": "vc-food-170",
    "四季豆一定要炒熟。": "vc-food-170-ex",
    "芋头": "vc-food-171",
    "芋头糕很好吃。": "vc-food-171-ex",
    "紫薯": "vc-food-172",
    "紫薯颜色很漂亮。": "vc-food-172-ex",
    "生姜": "vc-food-173",
    "煮鱼的时候要放生姜。": "vc-food-173-ex",
    "花椒": "vc-food-174",
    "花椒会让舌头麻麻的。": "vc-food-174-ex",
    "八角": "vc-food-175",
    "红烧肉里要放八角。": "vc-food-175-ex",
    "桂皮": "vc-food-176",
    "桂皮和八角是炖肉的好搭档。": "vc-food-176-ex",
    "香叶": "vc-food-177",
    "汤里放两片香叶更香。": "vc-food-177-ex",
    "胡椒": "vc-food-178",
    "汤里加点胡椒。": "vc-food-178-ex",
    "孜然": "vc-food-179",
    "新疆的烧烤喜欢放孜然。": "vc-food-179-ex",
    "咖喱": "vc-food-180",
    "鸡肉咖喱饭很受欢迎。": "vc-food-180-ex",
    "芥末": "vc-food-181",
    "寿司要蘸芥末。": "vc-food-181-ex",
    "沙拉酱": "vc-food-182",
    "沙拉酱热量很高。": "vc-food-182-ex",
    "番茄酱": "vc-food-183",
    "薯条要蘸番茄酱。": "vc-food-183-ex",
    "蚝油": "vc-food-184",
    "蚝油生菜很好吃。": "vc-food-184-ex",
    "料酒": "vc-food-185",
    "炒肉的时候加点料酒去腥。": "vc-food-185-ex",
    "香油": "vc-food-186",
    "汤里滴几滴香油。": "vc-food-186-ex",
    "淀粉": "vc-food-187",
    "炒肉前先用淀粉腌一下。": "vc-food-187-ex",
    "面粉": "vc-food-188",
    "做面包需要面粉。": "vc-food-188-ex",
    "糯米": "vc-food-189",
    "包粽子要用糯米。": "vc-food-189-ex",
    "大米": "vc-food-190",
    "东北的大米很有名。": "vc-food-190-ex",
    "小米": "vc-food-191",
    "小米粥养胃。": "vc-food-191-ex",
    "燕麦": "vc-food-192",
    "早餐我吃燕麦。": "vc-food-192-ex",
    "红豆": "vc-food-193",
    "红豆沙很好吃。": "vc-food-193-ex",
    "绿豆": "vc-food-194",
    "夏天喝绿豆汤。": "vc-food-194-ex",
    "黑豆": "vc-food-195",
    "黑豆对身体好。": "vc-food-195-ex",
    "黄豆": "vc-food-196",
    "黄豆可以做成豆浆。": "vc-food-196-ex",
    "杏仁": "vc-food-197",
    "杏仁豆腐是甜品。": "vc-food-197-ex",
    "核桃": "vc-food-198",
    "多吃核桃补脑。": "vc-food-198-ex",
    "瓜子": "vc-food-199",
    "聊天的时候爱嗑瓜子。": "vc-food-199-ex",
    "腰果": "vc-food-200",
    "腰果炒虾仁很好吃。": "vc-food-200-ex",
    "西装": "vc-shop-106",
    "面试要穿西装。": "vc-shop-106-ex",
    "短裤": "vc-shop-107",
    "夏天我常穿短裤。": "vc-shop-107-ex",
    "短裙": "vc-shop-108",
    "这条短裙有点短。": "vc-shop-108-ex",
    "连衣裙": "vc-shop-109",
    "这条连衣裙很适合你。": "vc-shop-109-ex",
    "旗袍": "vc-shop-110",
    "旗袍是最有中国特色的衣服。": "vc-shop-110-ex",
    "围巾": "vc-shop-111",
    "这条围巾是羊毛的。": "vc-shop-111-ex",
    "手套": "vc-shop-112",
    "骑车要戴手套。": "vc-shop-112-ex",
    "皮带": "vc-shop-113",
    "这条皮带是真皮的。": "vc-shop-113-ex",
    "领带": "vc-shop-114",
    "他今天系了一条红领带。": "vc-shop-114-ex",
    "高跟鞋": "vc-shop-115",
    "穿高跟鞋走路很累。": "vc-shop-115-ex",
    "平底鞋": "vc-shop-116",
    "旅游还是穿平底鞋好。": "vc-shop-116-ex",
    "凉鞋": "vc-shop-117",
    "这双凉鞋很轻。": "vc-shop-117-ex",
    "靴子": "vc-shop-118",
    "冬天穿靴子暖和。": "vc-shop-118-ex",
    "帆布鞋": "vc-shop-119",
    "学生爱穿帆布鞋。": "vc-shop-119-ex",
    "皮鞋": "vc-shop-120",
    "上班要穿皮鞋。": "vc-shop-120-ex",
    "运动服": "vc-shop-121",
    "穿运动服去跑步。": "vc-shop-121-ex",
    "睡衣": "vc-shop-122",
    "这套睡衣是棉的。": "vc-shop-122-ex",
    "泳衣": "vc-shop-123",
    "去海边要带泳衣。": "vc-shop-123-ex",
    "泳裤": "vc-shop-124",
    "男士泳裤在二楼。": "vc-shop-124-ex",
    "雨伞": "vc-shop-125",
    "外面下雨，带把雨伞。": "vc-shop-125-ex",
    "墨镜": "vc-shop-126",
    "夏天出门要戴墨镜。": "vc-shop-126-ex",
    "发卡": "vc-shop-127",
    "她戴了一个可爱的发卡。": "vc-shop-127-ex",
    "发绳": "vc-shop-128",
    "借我一根发绳。": "vc-shop-128-ex",
    "手链": "vc-shop-129",
    "这条手链很精致。": "vc-shop-129-ex",
    "胸针": "vc-shop-130",
    "她大衣上别着一枚胸针。": "vc-shop-130-ex",
    "纽扣": "vc-shop-131",
    "这个纽扣掉了。": "vc-shop-131-ex",
    "拉链": "vc-shop-132",
    "拉链卡住了。": "vc-shop-132-ex",
    "口袋": "vc-shop-133",
    "这个口袋很大。": "vc-shop-133-ex",
    "衣领": "vc-shop-134",
    "衣领有点脏了。": "vc-shop-134-ex",
    "连帽衫": "vc-shop-135",
    "这件连帽衫有帽子。": "vc-shop-135-ex",
    "马甲": "vc-shop-136",
    "天冷加一件马甲。": "vc-shop-136-ex",
    "瑜伽裤": "vc-shop-137",
    "这条瑜伽裤很有弹性。": "vc-shop-137-ex",
    "打底裤": "vc-shop-138",
    "冬天穿打底裤很暖和。": "vc-shop-138-ex",
    "丝袜": "vc-shop-139",
    "丝袜很容易勾丝。": "vc-shop-139-ex",
    "发带": "vc-shop-140",
    "运动时戴个发带。": "vc-shop-140-ex",
    "耳钉": "vc-shop-141",
    "这对耳钉是银的。": "vc-shop-141-ex",
    "吊坠": "vc-shop-142",
    "项链的吊坠是一颗珍珠。": "vc-shop-142-ex",
    "手镯": "vc-shop-143",
    "妈妈很喜欢这个玉手镯。": "vc-shop-143-ex",
    "脚链": "vc-shop-144",
    "夏天戴脚链很好看。": "vc-shop-144-ex",
    "领结": "vc-shop-145",
    "服务员戴着黑色领结。": "vc-shop-145-ex",
    "防晒衣": "vc-shop-146",
    "夏天出门穿防晒衣。": "vc-shop-146-ex",
    "冲锋衣": "vc-shop-147",
    "爬山要穿冲锋衣。": "vc-shop-147-ex",
    "婚纱": "vc-shop-148",
    "她穿着白色的婚纱。": "vc-shop-148-ex",
    "校服": "vc-shop-149",
    "中国学生都穿校服。": "vc-shop-149-ex",
    "制服": "vc-shop-150",
    "这家航空公司的制服是蓝色的。": "vc-shop-150-ex",
    "扫码": "vc-shop-151",
    "扫码付款很方便。": "vc-shop-151-ex",
    "付款码": "vc-shop-152",
    "打开付款码给收银员。": "vc-shop-152-ex",
    "输密码": "vc-shop-153",
    "请在这里输密码。": "vc-shop-153-ex",
    "刷脸支付": "vc-shop-154",
    "刷脸支付在中国很普遍。": "vc-shop-154-ex",
    "结账": "vc-shop-155",
    "服务员，请结账。": "vc-shop-155-ex",
    "转账": "vc-shop-158",
    "我把钱转到你的支付宝。": "vc-shop-158-ex",
    "红包": "vc-shop-159",
    "过年给孩子发红包。": "vc-shop-159-ex",
    "手续费": "vc-shop-162",
    "取款要收手续费吗？": "vc-shop-162-ex",
    "兑换": "vc-shop-164",
    "可以在哪里兑换人民币？": "vc-shop-164-ex",
    "外币": "vc-shop-165",
    "这里收外币吗？": "vc-shop-165-ex",
    "人民币": "vc-shop-166",
    "请给我换成人民币。": "vc-shop-166-ex",
    "元": "vc-shop-167",
    "这个多少钱？三十元。": "vc-shop-167-ex",
    "毛": "vc-shop-168",
    "这个才两块五毛。": "vc-shop-168-ex",
    "角": "vc-shop-169",
    "一块等于十角。": "vc-shop-169-ex",
    "分": "vc-shop-170",
    "不用找了，剩下几毛几分不要了。": "vc-shop-170-ex",
    "定金": "vc-shop-171",
    "先交五百块定金。": "vc-shop-171-ex",
    "尾款": "vc-shop-172",
    "房子的尾款下个月付。": "vc-shop-172-ex",
    "分期": "vc-shop-173",
    "这个手机可以分期付款。": "vc-shop-173-ex",
    "额度": "vc-shop-174",
    "这张卡的额度是五万。": "vc-shop-174-ex",
    "还款": "vc-shop-175",
    "信用卡每月要按时还款。": "vc-shop-175-ex",
    "账单": "vc-shop-176",
    "这个月的账单出来了。": "vc-shop-176-ex",
    "优惠券": "vc-shop-177",
    "我有两张优惠券。": "vc-shop-177-ex",
    "折扣": "vc-shop-178",
    "全场八折，学生还有折扣。": "vc-shop-178-ex",
    "凑单": "vc-shop-179",
    "为了满减再凑单买点东西。": "vc-shop-179-ex",
    "退货": "vc-shop-180",
    "这件衣服可以退货吗？": "vc-shop-180-ex",
    "换货": "vc-shop-181",
    "尺码不合适可以换货。": "vc-shop-181-ex",
    "维修": "vc-shop-182",
    "手机进水了，要去维修。": "vc-shop-182-ex",
    "客服": "vc-shop-183",
    "有问题请联系客服。": "vc-shop-183-ex",
    "快递员": "vc-shop-184",
    "快递员说明天下午送到。": "vc-shop-184-ex",
    "取件码": "vc-shop-185",
    "去快递柜拿快递要输入取件码。": "vc-shop-185-ex",
    "自提": "vc-shop-186",
    "我选择到店自提。": "vc-shop-186-ex",
    "发货": "vc-shop-187",
    "卖家什么时候发货？": "vc-shop-187-ex",
    "收货": "vc-shop-188",
    "收货后记得检查。": "vc-shop-188-ex",
    "派送": "vc-shop-189",
    "您的快递正在派送。": "vc-shop-189-ex",
    "签收": "vc-shop-190",
    "包裹需要本人签收。": "vc-shop-190-ex",
    "拒收": "vc-shop-191",
    "东西坏了可以拒收。": "vc-shop-191-ex",
    "缺货": "vc-shop-192",
    "这件衣服现在缺货。": "vc-shop-192-ex",
    "库存": "vc-shop-193",
    "这款只剩最后一件库存。": "vc-shop-193-ex",
    "预售": "vc-shop-194",
    "新手机下周开始预售。": "vc-shop-194-ex",
    "现货": "vc-shop-195",
    "现货当天就能发。": "vc-shop-195-ex",
    "清仓": "vc-shop-196",
    "换季清仓，全场半价。": "vc-shop-196-ex",
    "拼团": "vc-shop-197",
    "三个人拼团更便宜。": "vc-shop-197-ex",
    "砍价": "vc-shop-198",
    "在市场上可以砍价。": "vc-shop-198-ex",
    "好评": "vc-shop-199",
    "这家店的好评很多。": "vc-shop-199-ex",
    "差评": "vc-shop-200",
    "东西不好，我给了一个差评。": "vc-shop-200-ex",
    "面包车": "vc-place-106",
    "我们租了一辆面包车。": "vc-place-106-ex",
    "卡车": "vc-place-107",
    "这条路上有很多卡车。": "vc-place-107-ex",
    "货车": "vc-place-108",
    "货车不能进市中心。": "vc-place-108-ex",
    "警车": "vc-place-109",
    "后面来了一辆警车。": "vc-place-109-ex",
    "消防车": "vc-place-110",
    "消防车的声音很响。": "vc-place-110-ex",
    "三轮车": "vc-place-111",
    "在一些小城市还有三轮车。": "vc-place-111-ex",
    "滑板车": "vc-place-112",
    "街头有很多共享滑板车。": "vc-place-112-ex",
    "婴儿车": "vc-place-113",
    "地铁上有婴儿车专用位置。": "vc-place-113-ex",
    "轮椅": "vc-place-114",
    "机场可以借轮椅。": "vc-place-114-ex",
    "缆车": "vc-place-115",
    "坐缆车上山很方便。": "vc-place-115-ex",
    "索道": "vc-place-116",
    "这条索道很长。": "vc-place-116-ex",
    "游轮": "vc-place-117",
    "他们坐游轮去了日本。": "vc-place-117-ex",
    "帆船": "vc-place-118",
    "海湾里有很多帆船。": "vc-place-118-ex",
    "快艇": "vc-place-119",
    "坐快艇到岛上只要十分钟。": "vc-place-119-ex",
    "船": "vc-place-120",
    "我们坐船过河。": "vc-place-120-ex",
    "地铁线": "vc-place-121",
    "北京有很多地铁线。": "vc-place-121-ex",
    "轻轨": "vc-place-122",
    "坐轻轨看城市风景很好。": "vc-place-122-ex",
    "有轨电车": "vc-place-123",
    "大连还有有轨电车。": "vc-place-123-ex",
    "公交线路": "vc-place-124",
    "这条公交线路经过火车站。": "vc-place-124-ex",
    "终点站": "vc-place-125",
    "到了终点站请下车。": "vc-place-125-ex",
    "起点站": "vc-place-126",
    "这是起点站，人很少。": "vc-place-126-ex",
    "首班车": "vc-place-127",
    "首班车是早上六点。": "vc-place-127-ex",
    "末班车": "vc-place-128",
    "末班车十一点出发。": "vc-place-128-ex",
    "班次": "vc-place-129",
    "这个车站的班次很多。": "vc-place-129-ex",
    "时刻表": "vc-place-130",
    "看一下时刻表，下一班几点？": "vc-place-130-ex",
    "发车": "vc-place-131",
    "大巴准点发车。": "vc-place-131-ex",
    "到站": "vc-place-132",
    "到站了，别忘了行李。": "vc-place-132-ex",
    "停运": "vc-place-133",
    "因为下雪，航班停运了。": "vc-place-133-ex",
    "正点": "vc-place-135",
    "这趟车很正点。": "vc-place-135-ex",
    "站牌": "vc-place-136",
    "在这块站牌下等车。": "vc-place-136-ex",
    "候机楼": "vc-place-137",
    "候机楼里有免税店。": "vc-place-137-ex",
    "登机": "vc-place-138",
    "请大家开始登机。": "vc-place-138-ex",
    "起飞": "vc-place-139",
    "飞机准时起飞了。": "vc-place-139-ex",
    "降落": "vc-place-140",
    "飞机在浦东机场降落。": "vc-place-140-ex",
    "转机": "vc-place-141",
    "我在香港转机。": "vc-place-141-ex",
    "直飞": "vc-place-142",
    "有直飞成都的航班吗？": "vc-place-142-ex",
    "往返票": "vc-place-143",
    "买一张往返票比较划算。": "vc-place-143-ex",
    "单程票": "vc-place-144",
    "我只要单程票。": "vc-place-144-ex",
    "经济舱": "vc-place-145",
    "经济舱的座位有点窄。": "vc-place-145-ex",
    "商务舱": "vc-place-146",
    "商务舱可以躺平睡觉。": "vc-place-146-ex",
    "头等舱": "vc-place-147",
    "头等舱的价格很贵。": "vc-place-147-ex",
    "站票": "vc-place-148",
    "没买到座位，只好买站票。": "vc-place-148-ex",
    "上铺": "vc-place-149",
    "我睡上铺。": "vc-place-149-ex",
    "下铺": "vc-place-150",
    "老人睡下铺比较方便。": "vc-place-150-ex",
    "沿着": "vc-place-151",
    "沿着这条路一直走。": "vc-place-151-ex",
    "往前": "vc-place-152",
    "往前再走两百米。": "vc-place-152-ex",
    "往后": "vc-place-153",
    "往后转就到了。": "vc-place-153-ex",
    "向左": "vc-place-154",
    "下一个路口向左。": "vc-place-154-ex",
    "向右": "vc-place-155",
    "出地铁向右走。": "vc-place-155-ex",
    "掉头": "vc-place-156",
    "前面可以掉头。": "vc-place-156-ex",
    "过马路": "vc-place-157",
    "过马路要看红绿灯。": "vc-place-157-ex",
    "人行横道": "vc-place-158",
    "走人行横道比较安全。": "vc-place-158-ex",
    "斑马线": "vc-place-159",
    "前面就是斑马线。": "vc-place-159-ex",
    "高架桥": "vc-place-160",
    "出租车上了高架桥。": "vc-place-160-ex",
    "隧道": "vc-place-161",
    "穿过这个隧道就到了。": "vc-place-161-ex",
    "桥": "vc-place-162",
    "河上有一座老桥。": "vc-place-162-ex",
    "河": "vc-place-163",
    "这条河很宽。": "vc-place-163-ex",
    "湖边": "vc-place-164",
    "湖边散步很舒服。": "vc-place-164-ex",
    "海边": "vc-place-165",
    "夏天很多人去海边。": "vc-place-165-ex",
    "山顶": "vc-place-166",
    "爬到山顶要三个小时。": "vc-place-166-ex",
    "山脚": "vc-place-167",
    "我们住在山脚的小村。": "vc-place-167-ex",
    "山坡": "vc-place-168",
    "山坡上开满了花。": "vc-place-168-ex",
    "街角": "vc-place-169",
    "街角有一家咖啡店。": "vc-place-169-ex",
    "巷口": "vc-place-170",
    "巷口有个小吃摊。": "vc-place-170-ex",
    "东边": "vc-place-171",
    "公园在地铁的东边。": "vc-place-171-ex",
    "南边": "vc-place-172",
    "我住在城市的南边。": "vc-place-172-ex",
    "西边": "vc-place-173",
    "太阳从西边落下。": "vc-place-173-ex",
    "北边": "vc-place-174",
    "大学在火车站的北边。": "vc-place-174-ex",
    "路边": "vc-place-175",
    "路边有卖水果的。": "vc-place-175-ex",
    "斜对面": "vc-place-176",
    "银行在超市的斜对面。": "vc-place-176-ex",
    "正对面": "vc-place-177",
    "车站正对面有一家酒店。": "vc-place-177-ex",
    "拐角": "vc-place-178",
    "在拐角处右转。": "vc-place-178-ex",
    "楼下": "vc-place-179",
    "楼下有一家小超市。": "vc-place-179-ex",
    "楼上": "vc-place-180",
    "楼上好像有人。": "vc-place-180-ex",
    "楼层": "vc-place-181",
    "这家餐厅在三楼楼层。": "vc-place-181-ex",
    "地下室": "vc-place-182",
    "地下室里可以停车。": "vc-place-182-ex",
    "顶楼": "vc-place-183",
    "顶楼有一个露台。": "vc-place-183-ex",
    "地面": "vc-place-184",
    "晚上地面有点湿。": "vc-place-184-ex",
    "地下": "vc-place-185",
    "地铁在地下运行。": "vc-place-185-ex",
    "郊外": "vc-place-186",
    "周末去郊外玩。": "vc-place-186-ex",
    "乡村": "vc-place-187",
    "乡村的空气很好。": "vc-place-187-ex",
    "农村": "vc-place-188",
    "奶奶住在农村。": "vc-place-188-ex",
    "城镇": "vc-place-189",
    "这个城镇很安静。": "vc-place-189-ex",
    "县城": "vc-place-190",
    "从县城坐车到市里要一个小时。": "vc-place-190-ex",
    "市区": "vc-place-191",
    "酒店在市区，很方便。": "vc-place-191-ex",
    "街区": "vc-place-192",
    "这个街区有很多小店。": "vc-place-192-ex",
    "后门": "vc-place-193",
    "我们从后门进去。": "vc-place-193-ex",
    "侧门": "vc-place-194",
    "侧门晚上不开。": "vc-place-194-ex",
    "正门": "vc-place-195",
    "超市的正门在左边。": "vc-place-195-ex",
    "旋转门": "vc-place-196",
    "酒店门口有旋转门。": "vc-place-196-ex",
    "地标": "vc-place-197",
    "这座塔是城市的标志性地标。": "vc-place-197-ex",
    "大门": "vc-place-198",
    "学校的大门关着。": "vc-place-198-ex",
    "站前": "vc-place-199",
    "站前有很多出租车。": "vc-place-199-ex",
    "步行": "vc-place-200",
    "步行到地铁站只要五分钟。": "vc-place-200-ex",
    "出门": "vc-verb-106",
    "我八点出门上班。": "vc-verb-106-ex",
    "进门": "vc-verb-108",
    "一进门就闻到了香味。": "vc-verb-108-ex",
    "上楼": "vc-verb-109",
    "电梯坏了，只好上楼。": "vc-verb-109-ex",
    "下楼": "vc-verb-110",
    "我下楼拿快递。": "vc-verb-110-ex",
    "坐下": "vc-verb-111",
    "请在这儿坐下。": "vc-verb-111-ex",
    "站起": "vc-verb-112",
    "她从椅子上站起来了。": "vc-verb-112-ex",
    "躺下": "vc-verb-113",
    "累了就躺下休息一下。": "vc-verb-113-ex",
    "翻身": "vc-verb-114",
    "他晚上睡得很沉，很少翻身。": "vc-verb-114-ex",
    "伸懒腰": "vc-verb-115",
    "早上起来先伸个懒腰。": "vc-verb-115-ex",
    "打哈欠": "vc-verb-116",
    "他困得直打哈欠。": "vc-verb-116-ex",
    "醒来": "vc-verb-117",
    "我六点就醒来了。": "vc-verb-117-ex",
    "睡着": "vc-verb-118",
    "他一躺下就睡着了。": "vc-verb-118-ex",
    "做梦": "vc-verb-119",
    "我昨晚做了一个奇怪的梦。": "vc-verb-119-ex",
    "打呼噜": "vc-verb-120",
    "他睡觉爱打呼噜。": "vc-verb-120-ex",
    "睁眼": "vc-verb-121",
    "一睁眼天已经亮了。": "vc-verb-121-ex",
    "闭眼": "vc-verb-122",
    "拍照的时候不要闭眼。": "vc-verb-122-ex",
    "戴": "vc-verb-123",
    "外面冷，戴条围巾。": "vc-verb-123-ex",
    "摘": "vc-verb-124",
    "进屋把帽子摘下来。": "vc-verb-124-ex",
    "系": "vc-verb-125",
    "把鞋带系好。": "vc-verb-125-ex",
    "解": "vc-verb-126",
    "帮我把领带解开。": "vc-verb-126-ex",
    "叠": "vc-verb-127",
    "洗完衣服把衣服叠好。": "vc-verb-127-ex",
    "挂": "vc-verb-128",
    "把衣服挂在衣柜里。": "vc-verb-128-ex",
    "铺": "vc-verb-129",
    "早上起来要铺床。": "vc-verb-129-ex",
    "擦": "vc-verb-130",
    "吃饭前先擦手。": "vc-verb-130-ex",
    "扫": "vc-verb-131",
    "我每周打扫一次房间。": "vc-verb-131-ex",
    "拖": "vc-verb-132",
    "地面拖得很干净。": "vc-verb-132-ex",
    "浇花": "vc-verb-133",
    "阳台上的花该浇花了。": "vc-verb-133-ex",
    "喂猫": "vc-verb-134",
    "出门前记得喂猫。": "vc-verb-134-ex",
    "遛狗": "vc-verb-135",
    "晚饭后我下楼遛狗。": "vc-verb-135-ex",
    "锁门": "vc-verb-136",
    "出门记得锁门。": "vc-verb-136-ex",
    "敲门": "vc-verb-138",
    "请先敲门再进来。": "vc-verb-138-ex",
    "撑伞": "vc-verb-140",
    "下雨了，撑伞吧。": "vc-verb-140-ex",
    "收伞": "vc-verb-141",
    "进门前先把伞收了。": "vc-verb-141-ex",
    "照镜子": "vc-verb-143",
    "她每天出门前都要照镜子。": "vc-verb-143-ex",
    "烧水": "vc-verb-144",
    "用热水壶烧水很快。": "vc-verb-144-ex",
    "泡澡": "vc-verb-148",
    "冬天泡澡很舒服。": "vc-verb-148-ex",
    "冲马桶": "vc-verb-149",
    "上完厕所要冲马桶。": "vc-verb-149-ex",
    "晒衣服": "vc-verb-150",
    "晴天适合晒衣服。": "vc-verb-150-ex",
    "搬": "vc-verb-151",
    "周末帮朋友搬家。": "vc-verb-151-ex",
    "扛": "vc-verb-152",
    "他扛着一袋米上楼。": "vc-verb-152-ex",
    "提": "vc-verb-153",
    "她手里提着一个大包。": "vc-verb-153-ex",
    "推": "vc-verb-154",
    "帮忙推一下门。": "vc-verb-154-ex",
    "拉": "vc-verb-155",
    "门坏了，拉不开。": "vc-verb-155-ex",
    "扔": "vc-verb-156",
    "垃圾要扔进垃圾桶。": "vc-verb-156-ex",
    "捡": "vc-verb-157",
    "我在路边捡到一只猫。": "vc-verb-157-ex",
    "抓": "vc-verb-158",
    "小偷被警察抓住了。": "vc-verb-158-ex",
    "握": "vc-verb-159",
    "请紧紧握住扶手。": "vc-verb-159-ex",
    "拍": "vc-verb-160",
    "他拍了拍我的肩膀。": "vc-verb-160-ex",
    "敲": "vc-verb-161",
    "有人在敲窗户。": "vc-verb-161-ex",
    "撕": "vc-verb-162",
    "他生气了，把纸撕成两半。": "vc-verb-162-ex",
    "剪": "vc-verb-163",
    "用剪刀把线剪断。": "vc-verb-163-ex",
    "折": "vc-verb-164",
    "把纸折成飞机。": "vc-verb-164-ex",
    "绑": "vc-verb-165",
    "箱子要用绳子绑好。": "vc-verb-165-ex",
    "绕": "vc-verb-166",
    "前面在修路，我们绕过去吧。": "vc-verb-166-ex",
    "登": "vc-verb-168",
    "我们明天登泰山。": "vc-verb-168-ex",
    "跨": "vc-verb-169",
    "跨过这条小沟很容易。": "vc-verb-169-ex",
    "追": "vc-verb-170",
    "小狗在追蝴蝶。": "vc-verb-170-ex",
    "躲": "vc-verb-171",
    "下雨了，躲一下雨吧。": "vc-verb-171-ex",
    "逃": "vc-verb-172",
    "小偷逃走了。": "vc-verb-172-ex",
    "转": "vc-verb-173",
    "风车一直在转。": "vc-verb-173-ex",
    "转身": "vc-verb-174",
    "听到有人叫我，我一转身。": "vc-verb-174-ex",
    "回头": "vc-verb-175",
    "往前走，别回头。": "vc-verb-175-ex",
    "低头": "vc-verb-176",
    "他低头看手机。": "vc-verb-176-ex",
    "抬头": "vc-verb-177",
    "抬头一看，天已经黑了。": "vc-verb-177-ex",
    "弯腰": "vc-verb-178",
    "捡东西的时候要弯腰。": "vc-verb-178-ex",
    "蹲下": "vc-verb-179",
    "他蹲下来和孩子说话。": "vc-verb-179-ex",
    "站直": "vc-verb-180",
    "拍照的时候请站直。": "vc-verb-180-ex",
    "伸手": "vc-verb-181",
    "伸手跟出租车司机招手。": "vc-verb-181-ex",
    "挥手": "vc-verb-182",
    "她在车站跟我挥手告别。": "vc-verb-182-ex",
    "点头": "vc-verb-183",
    "他点头表示同意。": "vc-verb-183-ex",
    "摇头": "vc-verb-184",
    "她摇头说不知道。": "vc-verb-184-ex",
    "鼓掌": "vc-verb-185",
    "演出结束后大家鼓掌。": "vc-verb-185-ex",
    "拥抱": "vc-verb-186",
    "见面的时候他们热情拥抱。": "vc-verb-186-ex",
    "握手": "vc-verb-187",
    "第一次见面要握手。": "vc-verb-187-ex",
    "指": "vc-verb-188",
    "他指着地图说在这里。": "vc-verb-188-ex",
    "摆": "vc-verb-189",
    "摊主把水果摆在门口。": "vc-verb-189-ex",
    "摇": "vc-verb-190",
    "小孩在摇桌子。": "vc-verb-190-ex",
    "挤": "vc-verb-191",
    "地铁上人挤人。": "vc-verb-191-ex",
    "塞": "vc-verb-192",
    "把衣服全塞进行李箱。": "vc-verb-192-ex",
    "挖": "vc-verb-193",
    "他们在院子里挖了一个坑。": "vc-verb-193-ex",
    "埋": "vc-verb-194",
    "小猫把玩具埋在了沙子里。": "vc-verb-194-ex",
    "盖": "vc-verb-195",
    "汤要盖上盖子。": "vc-verb-195-ex",
    "掀": "vc-verb-196",
    "把被子掀开。": "vc-verb-196-ex",
    "跳上": "vc-verb-197",
    "小狗跳上了沙发。": "vc-verb-197-ex",
    "跳下": "vc-verb-198",
    "他从自行车上跳下来。": "vc-verb-198-ex",
    "滑倒": "vc-verb-199",
    "地上很滑，小心滑倒。": "vc-verb-199-ex",
    "摔倒": "vc-verb-200",
    "小孩跑着跑着摔倒了。": "vc-verb-200-ex",
    "开朗": "vc-adj-106",
    "她性格很开朗。": "vc-adj-106-ex",
    "活泼": "vc-adj-107",
    "小孩子活泼一点很好。": "vc-adj-107-ex",
    "内向": "vc-adj-108",
    "我比较内向，不太爱说话。": "vc-adj-108-ex",
    "外向": "vc-adj-109",
    "外向的人朋友很多。": "vc-adj-109-ex",
    "害羞": "vc-adj-110",
    "她在陌生人面前很害羞。": "vc-adj-110-ex",
    "腼腆": "vc-adj-111",
    "这个男孩有点腼腆。": "vc-adj-111-ex",
    "谦虚": "vc-adj-112",
    "他很有名，但是很谦虚。": "vc-adj-112-ex",
    "骄傲": "vc-adj-113",
    "我为儿子感到骄傲。": "vc-adj-113-ex",
    "自私": "vc-adj-114",
    "他总是只想着自己，很自私。": "vc-adj-114-ex",
    "慷慨": "vc-adj-115",
    "爷爷对朋友很慷慨。": "vc-adj-115-ex",
    "直率": "vc-adj-116",
    "他说话很直率，有什么说什么。": "vc-adj-116-ex",
    "坦率": "vc-adj-117",
    "大家坦率地交换了意见。": "vc-adj-117-ex",
    "稳重": "vc-adj-118",
    "他做事很稳重。": "vc-adj-118-ex",
    "成熟": "vc-adj-119",
    "经历了这么多，他变成熟了。": "vc-adj-119-ex",
    "幼稚": "vc-adj-120",
    "这个想法太幼稚了。": "vc-adj-120-ex",
    "天真": "vc-adj-121",
    "孩子天真地笑了。": "vc-adj-121-ex",
    "机智": "vc-adj-122",
    "他机智地回答了记者的问题。": "vc-adj-122-ex",
    "体贴": "vc-adj-123",
    "丈夫对她很体贴。": "vc-adj-123-ex",
    "耐心": "vc-adj-124",
    "学语言一定要有耐心。": "vc-adj-124-ex",
    "急躁": "vc-adj-125",
    "别急躁，慢慢说。": "vc-adj-125-ex",
    "冲动": "vc-adj-126",
    "购物不要太冲动。": "vc-adj-126-ex",
    "固执": "vc-adj-127",
    "爷爷很固执，不愿意搬家。": "vc-adj-127-ex",
    "倔强": "vc-adj-128",
    "这孩子真倔强。": "vc-adj-128-ex",
    "随和": "vc-adj-129",
    "他性格随和，很好相处。": "vc-adj-129-ex",
    "友好": "vc-adj-130",
    "两国关系很友好。": "vc-adj-130-ex",
    "亲切": "vc-adj-131",
    "服务员态度很亲切。": "vc-adj-131-ex",
    "严肃": "vc-adj-132",
    "爸爸严肃地跟我谈了一次。": "vc-adj-132-ex",
    "严格": "vc-adj-133",
    "老师对我们要求很严格。": "vc-adj-133-ex",
    "宽容": "vc-adj-134",
    "对别人的小错误要宽容。": "vc-adj-134-ex",
    "勤奋": "vc-adj-135",
    "她是个勤奋的学生。": "vc-adj-135-ex",
    "刻苦": "vc-adj-136",
    "他刻苦学习，终于考上了大学。": "vc-adj-136-ex",
    "上进": "vc-adj-137",
    "年轻人要有上进心。": "vc-adj-137-ex",
    "乐观": "vc-adj-138",
    "凡事要乐观一点。": "vc-adj-138-ex",
    "悲观": "vc-adj-139",
    "别这么悲观，还有机会。": "vc-adj-139-ex",
    "积极": "vc-adj-140",
    "大家都很积极地参加。": "vc-adj-140-ex",
    "消极": "vc-adj-141",
    "别用这么消极的态度面对问题。": "vc-adj-141-ex",
    "沉默": "vc-adj-142",
    "他沉默了一会儿才回答。": "vc-adj-142-ex",
    "可靠": "vc-adj-143",
    "这个朋友很可靠。": "vc-adj-143-ex",
    "真诚": "vc-adj-144",
    "他的道歉很真诚。": "vc-adj-144-ex",
    "虚心": "vc-adj-145",
    "虚心接受别人的意见。": "vc-adj-145-ex",
    "虚荣": "vc-adj-146",
    "她太虚荣了，只买贵的。": "vc-adj-146-ex",
    "胆小": "vc-adj-147",
    "他胆小，不敢一个人睡觉。": "vc-adj-147-ex",
    "健谈": "vc-adj-148",
    "司机很健谈，一路上都在聊。": "vc-adj-148-ex",
    "斯文": "vc-adj-149",
    "他戴眼镜，看起来很斯文。": "vc-adj-149-ex",
    "憨厚": "vc-adj-150",
    "这位大叔看起来很憨厚。": "vc-adj-150-ex",
    "高大": "vc-adj-151",
    "他长得高大帅气。": "vc-adj-151-ex",
    "魁梧": "vc-adj-152",
    "门口的保安长得很魁梧。": "vc-adj-152-ex",
    "苗条": "vc-adj-153",
    "她身材很苗条。": "vc-adj-153-ex",
    "丰满": "vc-adj-154",
    "那个水果画得很丰满。": "vc-adj-154-ex",
    "匀称": "vc-adj-155",
    "他的身材很匀称。": "vc-adj-155-ex",
    "俊": "vc-adj-156",
    "小伙子长得很俊。": "vc-adj-156-ex",
    "美丽": "vc-adj-157",
    "云南的风景非常美丽。": "vc-adj-157-ex",
    "迷人": "vc-adj-158",
    "这座小城很迷人。": "vc-adj-158-ex",
    "性感": "vc-adj-159",
    "她穿这条裙子很性感。": "vc-adj-159-ex",
    "朴素": "vc-adj-160",
    "他生活很朴素。": "vc-adj-160-ex",
    "整洁": "vc-adj-161",
    "房间收拾得很整洁。": "vc-adj-161-ex",
    "凌乱": "vc-adj-162",
    "桌子上有点凌乱。": "vc-adj-162-ex",
    "乱": "vc-adj-163",
    "书放得很乱。": "vc-adj-163-ex",
    "破": "vc-adj-164",
    "裤子破了一个洞。": "vc-adj-164-ex",
    "烂": "vc-adj-165",
    "这个苹果烂了。": "vc-adj-165-ex",
    "完好": "vc-adj-166",
    "包裹完好无损。": "vc-adj-166-ex",
    "崭新": "vc-adj-167",
    "他开着一辆崭新的车。": "vc-adj-167-ex",
    "陈旧": "vc-adj-168",
    "这台电脑有点陈旧了。": "vc-adj-168-ex",
    "鲜艳": "vc-adj-169",
    "这条裙子颜色很鲜艳。": "vc-adj-169-ex",
    "暗淡": "vc-adj-170",
    "灯光有点暗淡。": "vc-adj-170-ex",
    "光滑": "vc-adj-171",
    "这块木头表面很光滑。": "vc-adj-171-ex",
    "粗糙": "vc-adj-172",
    "纸摸起来很粗糙。": "vc-adj-172-ex",
    "平": "vc-adj-173",
    "这条路很平。": "vc-adj-173-ex",
    "陡": "vc-adj-174",
    "山路有点陡。": "vc-adj-174-ex",
    "直": "vc-adj-175",
    "这条路又直又宽。": "vc-adj-175-ex",
    "弯": "vc-adj-176",
    "前面的路弯弯曲曲。": "vc-adj-176-ex",
    "圆": "vc-adj-177",
    "月亮又大又圆。": "vc-adj-177-ex",
    "方": "vc-adj-178",
    "这个盒子是方的。": "vc-adj-178-ex",
    "尖": "vc-adj-179",
    "铅笔要削尖。": "vc-adj-179-ex",
    "扁": "vc-adj-180",
    "这个盘子有点扁。": "vc-adj-180-ex",
    "粗": "vc-adj-181",
    "树干很粗。": "vc-adj-181-ex",
    "细": "vc-adj-182",
    "面条很细。": "vc-adj-182-ex",
    "密集": "vc-adj-183",
    "市中心楼房很密集。": "vc-adj-183-ex",
    "稀疏": "vc-adj-184",
    "街上行人稀疏。": "vc-adj-184-ex",
    "空": "vc-adj-185",
    "机舱里还有很多空座。": "vc-adj-185-ex",
    "满": "vc-adj-186",
    "地铁里挤满了人。": "vc-adj-186-ex",
    "空旷": "vc-adj-187",
    "广场上空旷无人。": "vc-adj-187-ex",
    "拥挤": "vc-adj-188",
    "早上的地铁很拥挤。": "vc-adj-188-ex",
    "整齐": "vc-adj-189",
    "书摆得很整齐。": "vc-adj-189-ex",
    "对称": "vc-adj-190",
    "这座建筑两边是对称的。": "vc-adj-190-ex",
    "歪": "vc-adj-191",
    "画挂歪了。": "vc-adj-191-ex",
    "倾斜": "vc-adj-192",
    "墙面有点倾斜。": "vc-adj-192-ex",
    "陡峭": "vc-adj-193",
    "山路非常陡峭。": "vc-adj-193-ex",
    "崎岖": "vc-adj-194",
    "山路崎岖，开车要小心。": "vc-adj-194-ex",
    "平坦": "vc-adj-195",
    "前面的路很平坦。": "vc-adj-195-ex",
    "垂直": "vc-adj-196",
    "这条线是垂直的。": "vc-adj-196-ex",
    "弯曲": "vc-adj-197",
    "小路弯曲着通向山顶。": "vc-adj-197-ex",
    "笔直": "vc-adj-198",
    "这条大路笔直地伸向远方。": "vc-adj-198-ex",
    "明亮": "vc-adj-199",
    "房间很明亮。": "vc-adj-199-ex",
    "昏暗": "vc-adj-200",
    "楼道里有点昏暗。": "vc-adj-200-ex",
    "白天": "vc-time-106",
    "白天上班，晚上上课。": "vc-time-106-ex",
    "夜间": "vc-time-107",
    "夜间开车要小心。": "vc-time-107-ex",
    "当晚": "vc-time-108",
    "当晚我们就坐夜车走了。": "vc-time-108-ex",
    "次日": "vc-time-109",
    "次日早上八点集合。": "vc-time-109-ex",
    "隔天": "vc-time-110",
    "他隔天去一次健身房。": "vc-time-110-ex",
    "整夜": "vc-time-111",
    "孩子发烧，她整夜没睡。": "vc-time-111-ex",
    "通宵": "vc-time-112",
    "他们通宵打游戏。": "vc-time-112-ex",
    "全天": "vc-time-113",
    "博物馆全天开放。": "vc-time-113-ex",
    "几天": "vc-time-115",
    "我请了几天假。": "vc-time-115-ex",
    "数日": "vc-time-116",
    "台风持续了数日。": "vc-time-116-ex",
    "数周": "vc-time-117",
    "这个项目需要数周时间。": "vc-time-117-ex",
    "数月": "vc-time-118",
    "他花了数月学会中文。": "vc-time-118-ex",
    "多年": "vc-time-119",
    "他在这里住了多年。": "vc-time-119-ex",
    "上半年": "vc-time-120",
    "公司上半年的业绩很好。": "vc-time-120-ex",
    "下半年": "vc-time-121",
    "下半年我打算去旅行。": "vc-time-121-ex",
    "年初": "vc-time-122",
    "年初他搬到了上海。": "vc-time-122-ex",
    "年底": "vc-time-123",
    "年底工作特别忙。": "vc-time-123-ex",
    "月初": "vc-time-124",
    "月初发工资。": "vc-time-124-ex",
    "月底": "vc-time-125",
    "月底之前要交报告。": "vc-time-125-ex",
    "学期": "vc-time-126",
    "新学期九月份开始。": "vc-time-126-ex",
    "学年": "vc-time-127",
    "这个学年有很多活动。": "vc-time-127-ex",
    "季度": "vc-time-128",
    "第一季度的销量很高。": "vc-time-128-ex",
    "年代": "vc-time-129",
    "八十年代的歌很好听。": "vc-time-129-ex",
    "时代": "vc-time-130",
    "我们生活在一个好时代。": "vc-time-130-ex",
    "古代": "vc-time-131",
    "古代的人怎么生活？": "vc-time-131-ex",
    "现代": "vc-time-132",
    "这座现代建筑很有名。": "vc-time-132-ex",
    "近代": "vc-time-133",
    "这是近代的历史。": "vc-time-133-ex",
    "当代": "vc-time-134",
    "他研究当代艺术。": "vc-time-134-ex",
    "未来": "vc-time-135",
    "机器人会改变未来。": "vc-time-135-ex",
    "过去": "vc-time-136",
    "过去的事就让它过去吧。": "vc-time-136-ex",
    "童年": "vc-time-137",
    "我的童年是在乡下度过的。": "vc-time-137-ex",
    "少年": "vc-time-138",
    "少年时代的梦想还记得吗？": "vc-time-138-ex",
    "青年": "vc-time-139",
    "青年们应该多有梦想。": "vc-time-139-ex",
    "中年": "vc-time-140",
    "他已经步入中年。": "vc-time-140-ex",
    "老年": "vc-time-141",
    "老年人的健康很重要。": "vc-time-141-ex",
    "婴儿": "vc-time-142",
    "婴儿每天要睡很久。": "vc-time-142-ex",
    "周岁": "vc-time-143",
    "宝宝今天满一周岁。": "vc-time-143-ex",
    "生肖": "vc-time-144",
    "你属什么生肖？": "vc-time-144-ex",
    "属相": "vc-time-145",
    "中国人很重视属相。": "vc-time-145-ex",
    "农历": "vc-time-146",
    "春节是按农历算的。": "vc-time-146-ex",
    "阳历": "vc-time-147",
    "我的生日是按阳历算的。": "vc-time-147-ex",
    "公历": "vc-time-148",
    "公历一月一日是元旦。": "vc-time-148-ex",
    "阴历": "vc-time-149",
    "阴历八月十五是中秋节。": "vc-time-149-ex",
    "闰年": "vc-time-150",
    "2024年是闰年。": "vc-time-150-ex",
    "元旦": "vc-time-151",
    "元旦放假三天。": "vc-time-151-ex",
    "元宵节": "vc-time-152",
    "元宵节要赏花灯。": "vc-time-152-ex",
    "清明节": "vc-time-153",
    "清明节大家去扫墓。": "vc-time-153-ex",
    "端午节": "vc-time-154",
    "端午节吃粽子、赛龙舟。": "vc-time-154-ex",
    "中秋节": "vc-time-155",
    "中秋节要全家团圆。": "vc-time-155-ex",
    "国庆节": "vc-time-156",
    "国庆节放假七天。": "vc-time-156-ex",
    "劳动节": "vc-time-157",
    "劳动节是五月一日。": "vc-time-157-ex",
    "儿童节": "vc-time-158",
    "儿童节孩子们都收礼物。": "vc-time-158-ex",
    "教师节": "vc-time-159",
    "教师节送老师一束花。": "vc-time-159-ex",
    "母亲节": "vc-time-160",
    "母亲节给妈妈打个电话。": "vc-time-160-ex",
    "父亲节": "vc-time-161",
    "父亲节我请爸爸吃饭。": "vc-time-161-ex",
    "情人节": "vc-time-162",
    "情人节街上到处是卖花的。": "vc-time-162-ex",
    "感恩节": "vc-time-163",
    "在美国，感恩节吃火鸡。": "vc-time-163-ex",
    "万圣节": "vc-time-164",
    "万圣节小孩会扮成鬼怪。": "vc-time-164-ex",
    "复活节": "vc-time-165",
    "复活节有彩蛋和兔子。": "vc-time-165-ex",
    "除夕": "vc-time-166",
    "除夕晚上一家人吃年夜饭。": "vc-time-166-ex",
    "大年初一": "vc-time-167",
    "大年初一早上要拜年。": "vc-time-167-ex",
    "拜年": "vc-time-168",
    "大年初一去亲戚家拜年。": "vc-time-168-ex",
    "团圆": "vc-time-169",
    "中秋节一家人团圆最幸福。": "vc-time-169-ex",
    "放假": "vc-time-170",
    "学校下周开始放假。": "vc-time-170-ex",
    "开学": "vc-time-171",
    "九月一日开学。": "vc-time-171-ex",
    "调休": "vc-time-172",
    "周末要调休上班。": "vc-time-172-ex",
    "连休": "vc-time-173",
    "国庆节有七天连休。": "vc-time-173-ex",
    "黄金周": "vc-time-174",
    "黄金周出游的人很多。": "vc-time-174-ex",
    "春运": "vc-time-175",
    "春运的火车票很难买。": "vc-time-175-ex",
    "倒计时": "vc-time-176",
    "新年倒计时开始了。": "vc-time-176-ex",
    "截止": "vc-time-177",
    "报名今天下午截止。": "vc-time-177-ex",
    "期限": "vc-time-178",
    "签证的期限是一年。": "vc-time-178-ex",
    "过期": "vc-time-179",
    "这瓶牛奶过期了。": "vc-time-179-ex",
    "到期": "vc-time-180",
    "合同下个月到期。": "vc-time-180-ex",
    "延期": "vc-time-181",
    "会议延期到星期四。": "vc-time-181-ex",
    "日程": "vc-time-182",
    "今天的日程排得很满。": "vc-time-182-ex",
    "日程表": "vc-time-183",
    "把日程表发给我一下。": "vc-time-183-ex",
    "日历": "vc-time-184",
    "墙上挂着一本日历。": "vc-time-184-ex",
    "闹钟": "vc-time-185",
    "我把闹钟定在六点半。": "vc-time-185-ex",
    "定时": "vc-time-186",
    "空调可以定时关机。": "vc-time-186-ex",
    "轮班": "vc-time-187",
    "护士们要轮班。": "vc-time-187-ex",
    "值班": "vc-time-188",
    "今晚我值班。": "vc-time-188-ex",
    "夜班": "vc-time-189",
    "他上了一个月的夜班。": "vc-time-189-ex",
    "白班": "vc-time-190",
    "我更喜欢上白班。": "vc-time-190-ex",
    "上班时间": "vc-time-191",
    "上班时间是九点。": "vc-time-191-ex",
    "下班时间": "vc-time-192",
    "下班时间是六点。": "vc-time-192-ex",
    "加时": "vc-time-193",
    "比赛进入加时。": "vc-time-193-ex",
    "推迟": "vc-time-194",
    "出发时间推迟了一个小时。": "vc-time-194-ex",
    "拖延": "vc-time-195",
    "这件事别再拖延了。": "vc-time-195-ex",
    "赶快": "vc-time-196",
    "赶快走吧，要迟到了。": "vc-time-196-ex",
    "赶紧": "vc-time-197",
    "赶紧把作业写完。": "vc-time-197-ex",
    "随时": "vc-time-198",
    "有需要随时找我。": "vc-time-198-ex",
    "及时": "vc-time-199",
    "出现问题要及时处理。": "vc-time-199-ex",
    "按时": "vc-time-200",
    "请按时吃药。": "vc-time-200-ex",
    "抽屉": "vc-home-106",
    "钥匙在抽屉里。": "vc-home-106-ex",
    "柜子": "vc-home-107",
    "这个柜子很高。": "vc-home-107-ex",
    "架子": "vc-home-108",
    "书架上摆满了书。": "vc-home-108-ex",
    "隔板": "vc-home-109",
    "柜子里加了一块隔板。": "vc-home-109-ex",
    "挂钩": "vc-home-110",
    "墙上有一个挂钩，可以挂包。": "vc-home-110-ex",
    "鞋架": "vc-home-111",
    "鞋架上摆着几双拖鞋。": "vc-home-111-ex",
    "伞架": "vc-home-112",
    "伞架放在门口。": "vc-home-112-ex",
    "坐垫": "vc-home-113",
    "沙发上放了一个软软的坐垫。": "vc-home-113-ex",
    "抱枕": "vc-home-114",
    "床上有两个可爱的抱枕。": "vc-home-114-ex",
    "毯子": "vc-home-115",
    "晚上冷，盖条毯子吧。": "vc-home-115-ex",
    "床单": "vc-home-116",
    "床单该换了。": "vc-home-116-ex",
    "被套": "vc-home-117",
    "把被套洗一下吧。": "vc-home-117-ex",
    "枕套": "vc-home-118",
    "枕套有点旧了。": "vc-home-118-ex",
    "凉席": "vc-home-119",
    "夏天要铺凉席。": "vc-home-119-ex",
    "蚊帐": "vc-home-120",
    "南方夏天要挂蚊帐。": "vc-home-120-ex",
    "床垫": "vc-home-121",
    "这张床垫很舒服。": "vc-home-121-ex",
    "摇椅": "vc-home-122",
    "爷爷喜欢坐在摇椅上。": "vc-home-122-ex",
    "折叠椅": "vc-home-123",
    "阳台上放着一把折叠椅。": "vc-home-123-ex",
    "板凳": "vc-home-124",
    "门口有条小板凳。": "vc-home-124-ex",
    "长凳": "vc-home-125",
    "公园里有一条长凳。": "vc-home-125-ex",
    "餐桌": "vc-home-126",
    "餐桌要擦干净。": "vc-home-126-ex",
    "餐椅": "vc-home-127",
    "我们买了四把餐椅。": "vc-home-127-ex",
    "桌布": "vc-home-128",
    "换一块新桌布吧。": "vc-home-128-ex",
    "百叶窗": "vc-home-129",
    "百叶窗拉下来可以遮阳。": "vc-home-129-ex",
    "纱窗": "vc-home-130",
    "夏天要装纱窗。": "vc-home-130-ex",
    "防盗门": "vc-home-131",
    "楼下的防盗门要刷卡。": "vc-home-131-ex",
    "木门": "vc-home-132",
    "这扇木门很重。": "vc-home-132-ex",
    "铁门": "vc-home-133",
    "院子有一扇铁门。": "vc-home-133-ex",
    "推拉门": "vc-home-134",
    "阳台装的是推拉门。": "vc-home-134-ex",
    "吊灯": "vc-home-135",
    "客厅有一盏大吊灯。": "vc-home-135-ex",
    "台灯": "vc-home-136",
    "晚上开着台灯看书。": "vc-home-136-ex",
    "落地灯": "vc-home-137",
    "沙发旁边有一盏落地灯。": "vc-home-137-ex",
    "壁灯": "vc-home-138",
    "走廊的壁灯很柔和。": "vc-home-138-ex",
    "走廊": "vc-home-139",
    "走廊尽头是洗手间。": "vc-home-139-ex",
    "过道": "vc-home-140",
    "过道里放了很多箱子。": "vc-home-140-ex",
    "玄关": "vc-home-141",
    "玄关要换鞋。": "vc-home-141-ex",
    "书房": "vc-home-142",
    "书房里很安静。": "vc-home-142-ex",
    "儿童房": "vc-home-143",
    "儿童房刷成了蓝色。": "vc-home-143-ex",
    "储物间": "vc-home-144",
    "储物间里堆满杂物。": "vc-home-144-ex",
    "隔音": "vc-home-145",
    "酒店的隔音很好。": "vc-home-145-ex",
    "采光": "vc-home-146",
    "这个房间采光很好。": "vc-home-146-ex",
    "地暖": "vc-home-147",
    "北方很多房子有地暖。": "vc-home-147-ex",
    "朝向": "vc-home-148",
    "这栋楼朝南，春天很暖和。": "vc-home-148-ex",
    "阁楼": "vc-home-149",
    "阁楼里可以放旧东西。": "vc-home-149-ex",
    "飘窗": "vc-home-150",
    "她喜欢坐在飘窗上看书。": "vc-home-150-ex",
    "预订": "vc-home-151",
    "我预订了一间双人间。": "vc-home-151-ex",
    "订房": "vc-home-152",
    "网上订房比较便宜。": "vc-home-152-ex",
    "空房": "vc-home-153",
    "请问还有空房吗？": "vc-home-153-ex",
    "单人间": "vc-home-154",
    "我要一个单人间。": "vc-home-154-ex",
    "双人间": "vc-home-155",
    "双人间多少钱一晚？": "vc-home-155-ex",
    "大床房": "vc-home-156",
    "大床房只有一张大床。": "vc-home-156-ex",
    "标准间": "vc-home-157",
    "标准间含早餐吗？": "vc-home-157-ex",
    "套房": "vc-home-158",
    "总统套房特别豪华。": "vc-home-158-ex",
    "加床": "vc-home-159",
    "加床要另外收费。": "vc-home-159-ex",
    "早餐券": "vc-home-160",
    "早餐券在前台领。": "vc-home-160-ex",
    "叫醒服务": "vc-home-161",
    "我需要叫醒服务。": "vc-home-161-ex",
    "客房服务": "vc-home-162",
    "客房服务到晚上十点。": "vc-home-162-ex",
    "送餐": "vc-home-163",
    "请把早餐送到房间。": "vc-home-163-ex",
    "干洗": "vc-home-164",
    "这件大衣要干洗。": "vc-home-164-ex",
    "洗衣服务": "vc-home-165",
    "酒店提供洗衣服务。": "vc-home-165-ex",
    "行李寄存": "vc-home-166",
    "退房后可以行李寄存。": "vc-home-166-ex",
    "寄存": "vc-home-167",
    "包可以寄存在前台。": "vc-home-167-ex",
    "贵重物品": "vc-home-168",
    "贵重物品请自己保管。": "vc-home-168-ex",
    "保险箱": "vc-home-169",
    "保险箱的密码是多少？": "vc-home-169-ex",
    "房型": "vc-home-170",
    "请问有哪些房型？": "vc-home-170-ex",
    "房号": "vc-home-171",
    "你的房号是508。": "vc-home-171-ex",
    "浴巾": "vc-home-172",
    "再要一条浴巾。": "vc-home-172-ex",
    "浴袍": "vc-home-173",
    "酒店提供浴袍。": "vc-home-173-ex",
    "一次性": "vc-home-174",
    "酒店的牙刷是一次性的。": "vc-home-174-ex",
    "备品": "vc-home-175",
    "房间的备品很齐全。": "vc-home-175-ex",
    "洗漱用品": "vc-home-176",
    "洗漱用品需要自己带吗？": "vc-home-176-ex",
    "加湿器": "vc-home-178",
    "房间太干，开一下加湿器。": "vc-home-178-ex",
    "空气净化器": "vc-home-179",
    "家里买了一台空气净化器。": "vc-home-179-ex",
    "电风扇": "vc-home-180",
    "夏天开着电风扇睡觉。": "vc-home-180-ex",
    "热水器": "vc-home-181",
    "热水器坏了，没有热水。": "vc-home-181-ex",
    "燃气灶": "vc-home-182",
    "这个厨房用的是燃气灶。": "vc-home-182-ex",
    "抽油烟机": "vc-home-183",
    "做菜要开抽油烟机。": "vc-home-183-ex",
    "净水器": "vc-home-184",
    "办公室有净水器可以接水。": "vc-home-184-ex",
    "洗碗机": "vc-home-185",
    "洗碗机比手洗更省水。": "vc-home-185-ex",
    "熨衣板": "vc-home-188",
    "熨衣板在衣柜旁边。": "vc-home-188-ex",
    "吸尘器": "vc-home-189",
    "用吸尘器吸一下地毯。": "vc-home-189-ex",
    "网线": "vc-home-192",
    "房间里有网线可以用。": "vc-home-192-ex",
    "电表": "vc-home-193",
    "电表在楼道里。": "vc-home-193-ex",
    "水表": "vc-home-194",
    "水表每个月要看一次。": "vc-home-194-ex",
    "燃气费": "vc-home-195",
    "这个月的燃气费涨了。": "vc-home-195-ex",
    "水电费": "vc-home-196",
    "房租包含水电费吗？": "vc-home-196-ex",
    "月租": "vc-home-197",
    "这个车位月租三百。": "vc-home-197-ex",
    "押一付一": "vc-home-198",
    "这间房押一付一。": "vc-home-198-ex",
    "合租": "vc-home-199",
    "我们三个人合租一套房子。": "vc-home-199-ex",
    "整租": "vc-home-200",
    "整租比合租贵一些。": "vc-home-200-ex",
    "鼻子": "vc-health-106",
    "我鼻子有点堵。": "vc-health-106-ex",
    "嘴巴": "vc-health-107",
    "张开嘴巴，让我看看。": "vc-health-107-ex",
    "嘴唇": "vc-health-108",
    "嘴巴有点干，嘴唇都裂了。": "vc-health-108-ex",
    "耳朵": "vc-health-109",
    "耳朵有点疼。": "vc-health-109-ex",
    "脖子": "vc-health-110",
    "低头看手机脖子会疼。": "vc-health-110-ex",
    "肩膀": "vc-health-111",
    "肩膀有点酸。": "vc-health-111-ex",
    "手臂": "vc-health-112",
    "他的手臂受伤了。": "vc-health-112-ex",
    "胳膊": "vc-health-113",
    "胳膊被蚊子咬了好几个包。": "vc-health-113-ex",
    "手肘": "vc-health-114",
    "手肘撞到了桌角。": "vc-health-114-ex",
    "手腕": "vc-health-115",
    "手腕有点疼，可能扭到了。": "vc-health-115-ex",
    "手指": "vc-health-116",
    "手指被刀割了一下。": "vc-health-116-ex",
    "指甲": "vc-health-117",
    "指甲要剪短一点。": "vc-health-117-ex",
    "手掌": "vc-health-118",
    "手掌有点烫。": "vc-health-118-ex",
    "腰": "vc-health-119",
    "坐久了腰疼。": "vc-health-119-ex",
    "背": "vc-health-120",
    "他的背有点酸。": "vc-health-120-ex",
    "胸口": "vc-health-121",
    "胸口闷，要去看医生。": "vc-health-121-ex",
    "肚子": "vc-health-122",
    "肚子饿了。": "vc-health-122-ex",
    "膝盖": "vc-health-123",
    "跑步时膝盖有点疼。": "vc-health-123-ex",
    "小腿": "vc-health-124",
    "走了一天，小腿很酸。": "vc-health-124-ex",
    "脚踝": "vc-health-125",
    "下楼梯时扭到了脚踝。": "vc-health-125-ex",
    "脚趾": "vc-health-126",
    "桌角撞到了脚趾。": "vc-health-126-ex",
    "脚掌": "vc-health-127",
    "走了很远，脚掌很疼。": "vc-health-127-ex",
    "大腿": "vc-health-128",
    "运动后大腿有点酸。": "vc-health-128-ex",
    "屁股": "vc-health-129",
    "坐太久屁股都麻了。": "vc-health-129-ex",
    "皮肤": "vc-health-130",
    "皮肤有点干。": "vc-health-130-ex",
    "骨头": "vc-health-131",
    "摔了一下，好像伤到骨头了。": "vc-health-131-ex",
    "肌肉": "vc-health-132",
    "运动后肌肉会酸。": "vc-health-132-ex",
    "神经": "vc-health-133",
    "坐得太久可能会压迫神经。": "vc-health-133-ex",
    "血管": "vc-health-134",
    "天气冷，血管会收缩。": "vc-health-134-ex",
    "心脏": "vc-health-135",
    "心脏跳得很快。": "vc-health-135-ex",
    "肺": "vc-health-136",
    "吸烟对肺不好。": "vc-health-136-ex",
    "肝": "vc-health-137",
    "熬夜对肝不好。": "vc-health-137-ex",
    "胃": "vc-health-138",
    "吃太快对胃不好。": "vc-health-138-ex",
    "肠": "vc-health-139",
    "吃太多辣的对肠不好。": "vc-health-139-ex",
    "肾": "vc-health-140",
    "平时要多喝水，对肾好。": "vc-health-140-ex",
    "脑": "vc-health-141",
    "睡眠不足对脑不好。": "vc-health-141-ex",
    "喉咙": "vc-health-142",
    "喉咙痛得说不出话。": "vc-health-142-ex",
    "舌头": "vc-health-143",
    "舌头被烫到了。": "vc-health-143-ex",
    "牙齿": "vc-health-144",
    "牙齿要好好刷。": "vc-health-144-ex",
    "下巴": "vc-health-145",
    "他的下巴上有一道伤口。": "vc-health-145-ex",
    "脸颊": "vc-health-146",
    "她的脸颊红红的。": "vc-health-146-ex",
    "拳头": "vc-health-147",
    "他生气地握紧了拳头。": "vc-health-147-ex",
    "嗓子": "vc-health-148",
    "最近嗓子有点哑。": "vc-health-148-ex",
    "身材": "vc-health-149",
    "他身材很高大。": "vc-health-149-ex",
    "身高": "vc-health-150",
    "他的身高一米八。": "vc-health-150-ex",
    "鼻炎": "vc-health-151",
    "一到春天我就犯鼻炎。": "vc-health-151-ex",
    "咽炎": "vc-health-152",
    "他得了咽炎，不能多说话。": "vc-health-152-ex",
    "肺炎": "vc-health-153",
    "老人得了肺炎，住院了。": "vc-health-153-ex",
    "胃炎": "vc-health-154",
    "饮食不规律容易得胃炎。": "vc-health-154-ex",
    "肠炎": "vc-health-155",
    "吃了不干净的东西得了肠炎。": "vc-health-155-ex",
    "肝炎": "vc-health-156",
    "打疫苗可以预防肝炎。": "vc-health-156-ex",
    "湿疹": "vc-health-157",
    "宝宝身上起了湿疹。": "vc-health-157-ex",
    "皮疹": "vc-health-158",
    "吃药后身上出现了皮疹。": "vc-health-158-ex",
    "水痘": "vc-health-159",
    "小孩子容易得水痘。": "vc-health-159-ex",
    "流感": "vc-health-160",
    "最近流感很厉害。": "vc-health-160-ex",
    "抽筋": "vc-health-161",
    "游泳前要热身，不然会抽筋。": "vc-health-161-ex",
    "晕倒": "vc-health-162",
    "天气太热，她晕倒了。": "vc-health-162-ex",
    "昏迷": "vc-health-163",
    "他撞到头，昏迷了。": "vc-health-163-ex",
    "休克": "vc-health-164",
    "失血过多会导致休克。": "vc-health-164-ex",
    "哮喘": "vc-health-165",
    "他一感冒就容易哮喘。": "vc-health-165-ex",
    "贫血": "vc-health-166",
    "她有点贫血，容易头晕。": "vc-health-166-ex",
    "便秘": "vc-health-167",
    "多吃蔬菜可以防止便秘。": "vc-health-167-ex",
    "消化不良": "vc-health-168",
    "吃太多容易消化不良。": "vc-health-168-ex",
    "食物中毒": "vc-health-169",
    "路边摊吃出了食物中毒。": "vc-health-169-ex",
    "晕船": "vc-health-170",
    "坐船前吃药可以防止晕船。": "vc-health-170-ex",
    "晕机": "vc-health-171",
    "他有点晕机，想吐。": "vc-health-171-ex",
    "近视": "vc-health-172",
    "我也近视，要戴眼镜。": "vc-health-172-ex",
    "远视": "vc-health-173",
    "小孩有点远视没关系。": "vc-health-173-ex",
    "蛀牙": "vc-health-174",
    "糖吃多了会长蛀牙。": "vc-health-174-ex",
    "口臭": "vc-health-175",
    "刷牙可以减轻口臭。": "vc-health-175-ex",
    "口腔溃疡": "vc-health-176",
    "嘴巴里长了口腔溃疡，很疼。": "vc-health-176-ex",
    "上火": "vc-health-177",
    "辣椒吃多了容易上火。": "vc-health-177-ex",
    "耳鸣": "vc-health-178",
    "最近有点耳鸣。": "vc-health-178-ex",
    "鼻塞": "vc-health-179",
    "感冒了，鼻塞很厉害。": "vc-health-179-ex",
    "打嗝": "vc-health-180",
    "他喝了汽水一直打嗝。": "vc-health-180-ex",
    "出汗": "vc-health-181",
    "运动后出了一身汗。": "vc-health-181-ex",
    "发冷": "vc-health-182",
    "发烧前我先发冷了。": "vc-health-182-ex",
    "发抖": "vc-health-183",
    "他冷得发抖。": "vc-health-183-ex",
    "乏力": "vc-health-184",
    "这几天身体很乏力。": "vc-health-184-ex",
    "食欲不振": "vc-health-185",
    "生病的时候食欲不振。": "vc-health-185-ex",
    "肿胀": "vc-health-186",
    "脚踝有点肿胀。": "vc-health-186-ex",
    "淤青": "vc-health-187",
    "腿上有一块淤青。": "vc-health-187-ex",
    "痒": "vc-health-188",
    "被蚊子咬了，很痒。": "vc-health-188-ex",
    "疼痛": "vc-health-190",
    "伤口还有一点疼痛。": "vc-health-190-ex",
    "酸痛": "vc-health-191",
    "肩膀酸痛，要去按摩。": "vc-health-191-ex",
    "刺痛": "vc-health-192",
    "眼睛有点刺痛。": "vc-health-192-ex",
    "胀气": "vc-health-193",
    "吃太快容易胀气。": "vc-health-193-ex",
    "抽血": "vc-health-194",
    "检查前要先抽血。": "vc-health-194-ex",
    "验血": "vc-health-195",
    "医生让我去验血。": "vc-health-195-ex",
    "缝针": "vc-health-197",
    "伤口太深，要缝针。": "vc-health-197-ex",
    "冰敷": "vc-health-198",
    "扭伤了先冰敷。": "vc-health-198-ex",
    "热敷": "vc-health-199",
    "肩膀疼可以热敷。": "vc-health-199-ex",
    "女婿": "vc-people-106",
    "女婿是医生。": "vc-people-106-ex",
    "公公": "vc-people-107",
    "公公喜欢下棋。": "vc-people-107-ex",
    "婆婆": "vc-people-108",
    "婆婆做的菜很香。": "vc-people-108-ex",
    "岳父": "vc-people-109",
    "岳父很爱喝茶。": "vc-people-109-ex",
    "岳母": "vc-people-110",
    "岳母对我很好。": "vc-people-110-ex",
    "孙子": "vc-people-111",
    "爷爷带着孙子去公园。": "vc-people-111-ex",
    "孙女": "vc-people-112",
    "孙女今年上小学。": "vc-people-112-ex",
    "外孙": "vc-people-113",
    "外孙每个周末都来。": "vc-people-113-ex",
    "外孙女": "vc-people-114",
    "外孙女长得很可爱。": "vc-people-114-ex",
    "堂哥": "vc-people-115",
    "堂哥在上海工作。": "vc-people-115-ex",
    "堂姐": "vc-people-116",
    "堂姐今年结婚了。": "vc-people-116-ex",
    "堂弟": "vc-people-117",
    "堂弟比我小三岁。": "vc-people-117-ex",
    "堂妹": "vc-people-118",
    "堂妹在读大学。": "vc-people-118-ex",
    "表嫂": "vc-people-119",
    "表嫂很热情。": "vc-people-119-ex",
    "姨妈": "vc-people-120",
    "姨妈住在昆明。": "vc-people-120-ex",
    "姨父": "vc-people-121",
    "姨父喜欢钓鱼。": "vc-people-121-ex",
    "小姨": "vc-people-122",
    "小姨比我大十岁。": "vc-people-122-ex",
    "舅妈": "vc-people-123",
    "舅妈做了一桌好菜。": "vc-people-123-ex",
    "大伯": "vc-people-124",
    "大伯退休了。": "vc-people-124-ex",
    "小叔": "vc-people-125",
    "小叔在念高中。": "vc-people-125-ex",
    "姑父": "vc-people-126",
    "姑父是老师。": "vc-people-126-ex",
    "干爹": "vc-people-127",
    "他是我的干爹。": "vc-people-127-ex",
    "干妈": "vc-people-128",
    "干妈对我像亲妈一样。": "vc-people-128-ex",
    "双胞胎": "vc-people-129",
    "他们是双胞胎兄弟。": "vc-people-129-ex",
    "独生子": "vc-people-130",
    "他是家里的独生子。": "vc-people-130-ex",
    "独生女": "vc-people-131",
    "她是独生女。": "vc-people-131-ex",
    "长子": "vc-people-132",
    "他是家里的长子。": "vc-people-132-ex",
    "老大": "vc-people-133",
    "我是家里的老大。": "vc-people-133-ex",
    "亲家": "vc-people-134",
    "两家是亲家。": "vc-people-134-ex",
    "养父": "vc-people-135",
    "他是被养父带大的。": "vc-people-135-ex",
    "养母": "vc-people-136",
    "养母对他非常好。": "vc-people-136-ex",
    "继父": "vc-people-137",
    "她的继父很善良。": "vc-people-137-ex",
    "继母": "vc-people-138",
    "继母对孩子们很好。": "vc-people-138-ex",
    "亲生": "vc-people-139",
    "他们是亲生父子。": "vc-people-139-ex",
    "领养": "vc-people-140",
    "他们领养了一个女孩。": "vc-people-140-ex",
    "单亲": "vc-people-141",
    "单亲妈妈很辛苦。": "vc-people-141-ex",
    "孤儿": "vc-people-142",
    "那个孩子是个孤儿。": "vc-people-142-ex",
    "祖先": "vc-people-143",
    "清明节要祭拜祖先。": "vc-people-143-ex",
    "后代": "vc-people-144",
    "这些画是留给后代的。": "vc-people-144-ex",
    "家族": "vc-people-145",
    "我们是一个大家族。": "vc-people-145-ex",
    "家谱": "vc-people-146",
    "族里有一本家谱。": "vc-people-146-ex",
    "家务": "vc-people-147",
    "家务要大家一起做。": "vc-people-147-ex",
    "家庭": "vc-people-148",
    "她的家庭很幸福。": "vc-people-148-ex",
    "亲人": "vc-people-149",
    "过年要和亲人团聚。": "vc-people-149-ex",
    "家乡": "vc-people-150",
    "我的家乡在山东。": "vc-people-150-ex",
    "消防员": "vc-people-151",
    "消防员很快赶到了现场。": "vc-people-151-ex",
    "农民": "vc-people-152",
    "农民在田里种水稻。": "vc-people-152-ex",
    "工人": "vc-people-153",
    "工人们正在修路。": "vc-people-153-ex",
    "收银员": "vc-people-155",
    "收银员问我要不要袋子。": "vc-people-155-ex",
    "营业员": "vc-people-156",
    "营业员很耐心地帮我找尺码。": "vc-people-156-ex",
    "售货员": "vc-people-157",
    "售货员说这款卖得最好。": "vc-people-157-ex",
    "理发师": "vc-people-158",
    "理发师把我的头发剪短了。": "vc-people-158-ex",
    "美容师": "vc-people-159",
    "美容师给我做了一个面膜。": "vc-people-159-ex",
    "按摩师": "vc-people-160",
    "按摩师手法很专业。": "vc-people-160-ex",
    "牙医": "vc-people-161",
    "牙医让我每天刷两次牙。": "vc-people-161-ex",
    "兽医": "vc-people-162",
    "小狗生病了，带它去看兽医。": "vc-people-162-ex",
    "药剂师": "vc-people-163",
    "药剂师告诉我要饭后吃。": "vc-people-163-ex",
    "营养师": "vc-people-164",
    "营养师给我设计了一份菜单。": "vc-people-164-ex",
    "心理医生": "vc-people-165",
    "压力大的时候可以找心理医生聊聊。": "vc-people-165-ex",
    "教练": "vc-people-166",
    "教练很严格。": "vc-people-166-ex",
    "裁判": "vc-people-167",
    "裁判吹了犯规。": "vc-people-167-ex",
    "士兵": "vc-people-168",
    "士兵们站得很整齐。": "vc-people-168-ex",
    "军人": "vc-people-169",
    "他爸爸是军人。": "vc-people-169-ex",
    "公务员": "vc-people-170",
    "她在政府部门当公务员。": "vc-people-170-ex",
    "邮递员": "vc-people-171",
    "邮递员每天上午来送信。": "vc-people-171-ex",
    "建筑工人": "vc-people-172",
    "建筑工人在烈日下干活。": "vc-people-172-ex",
    "修理工": "vc-people-173",
    "我请修理工来修洗衣机。": "vc-people-173-ex",
    "电工": "vc-people-174",
    "电工来检查了线路。": "vc-people-174-ex",
    "水管工": "vc-people-175",
    "水管坏了，要找水管工。": "vc-people-175-ex",
    "清洁工": "vc-people-176",
    "清洁工天没亮就开始打扫。": "vc-people-176-ex",
    "保姆": "vc-people-177",
    "他们家请了一个保姆。": "vc-people-177-ex",
    "月嫂": "vc-people-178",
    "姐姐请了月嫂帮忙照顾宝宝。": "vc-people-178-ex",
    "导购": "vc-people-179",
    "导购推荐了这件外套。": "vc-people-179-ex",
    "导游": "vc-people-180",
    "导游给我们介绍了这座古城。": "vc-people-180-ex",
    "口译": "vc-people-181",
    "会议需要两名口译。": "vc-people-181-ex",
    "笔译": "vc-people-182",
    "这份合同要做笔译。": "vc-people-182-ex",
    "主持人": "vc-people-183",
    "主持人的声音很好听。": "vc-people-183-ex",
    "播音员": "vc-people-184",
    "播音员的普通话很标准。": "vc-people-184-ex",
    "导演": "vc-people-185",
    "这部电影的导演很年轻。": "vc-people-185-ex",
    "编剧": "vc-people-186",
    "她是一名电视剧编剧。": "vc-people-186-ex",
    "制片人": "vc-people-187",
    "制片人正在选演员。": "vc-people-187-ex",
    "程序员": "vc-people-188",
    "程序员正在写代码。": "vc-people-188-ex",
    "产品经理": "vc-people-189",
    "产品经理把需求写进了文档。": "vc-people-189-ex",
    "运营": "vc-people-190",
    "我在公司做运营。": "vc-people-190-ex",
    "销售员": "vc-people-191",
    "销售员每个月有业绩目标。": "vc-people-191-ex",
    "采购": "vc-people-192",
    "采购要货比三家。": "vc-people-192-ex",
    "接线员": "vc-people-193",
    "请稍等，我帮您转接线员。": "vc-people-193-ex",
    "校长": "vc-people-196",
    "校长在开学典礼上讲话。": "vc-people-196-ex",
    "院长": "vc-people-197",
    "院长每周二门诊。": "vc-people-197-ex",
    "队员": "vc-people-198",
    "队员们都很努力。": "vc-people-198-ex",
    "队长": "vc-people-199",
    "队长带着队员训练。": "vc-people-199-ex",
    "志愿者": "vc-people-200",
    "很多志愿者来帮忙。": "vc-people-200-ex",
    "总经理": "vc-work-106",
    "总经理明天出差。": "vc-work-106-ex",
    "董事长": "vc-work-107",
    "董事长在会议上讲了话。": "vc-work-107-ex",
    "股东": "vc-work-108",
    "股东们同意了新计划。": "vc-work-108-ex",
    "创业": "vc-work-109",
    "他大学毕业后开始创业。": "vc-work-109-ex",
    "开业": "vc-work-110",
    "新店明天开业。": "vc-work-110-ex",
    "营业": "vc-work-111",
    "这家店营业到晚上十点。": "vc-work-111-ex",
    "连锁店": "vc-work-112",
    "这家奶茶店是全国连锁店。": "vc-work-112-ex",
    "分公司": "vc-work-113",
    "公司在上海有分公司。": "vc-work-113-ex",
    "总部": "vc-work-114",
    "总部在北京。": "vc-work-114-ex",
    "分店": "vc-work-115",
    "这家店在下个月开分店。": "vc-work-115-ex",
    "供应商": "vc-work-116",
    "我们要换一个更便宜的供应商。": "vc-work-116-ex",
    "合作伙伴": "vc-work-117",
    "他是我们多年的合作伙伴。": "vc-work-117-ex",
    "谈判": "vc-work-118",
    "双方谈判了三个小时。": "vc-work-118-ex",
    "签约": "vc-work-119",
    "我们下周跟客户签约。": "vc-work-119-ex",
    "续约": "vc-work-120",
    "合同下个月到期，要续约。": "vc-work-120-ex",
    "违约": "vc-work-121",
    "违约要赔偿对方损失。": "vc-work-121-ex",
    "条款": "vc-work-122",
    "这条条款需要修改。": "vc-work-122-ex",
    "协议": "vc-work-123",
    "双方签署了合作协议。": "vc-work-123-ex",
    "报价": "vc-work-124",
    "请把报价发给我。": "vc-work-124-ex",
    "询价": "vc-work-125",
    "我先询价，再比较。": "vc-work-125-ex",
    "审计": "vc-work-126",
    "公司每年要做审计。": "vc-work-126-ex",
    "税务": "vc-work-127",
    "税务问题要问会计。": "vc-work-127-ex",
    "报税": "vc-work-128",
    "每年三月要报税。": "vc-work-128-ex",
    "缴税": "vc-work-129",
    "缴税是每个公民的义务。": "vc-work-129-ex",
    "营业执照": "vc-work-130",
    "开店要办营业执照。": "vc-work-130-ex",
    "注册": "vc-work-131",
    "我们注册了一家公司。": "vc-work-131-ex",
    "商标": "vc-work-132",
    "这个商标已经注册了。": "vc-work-132-ex",
    "专利": "vc-work-133",
    "这项技术有专利。": "vc-work-133-ex",
    "版权": "vc-work-134",
    "图片有版权，不能随便用。": "vc-work-134-ex",
    "法人": "vc-work-135",
    "这个合同要盖法人的章。": "vc-work-135-ex",
    "章程": "vc-work-136",
    "公司章程写得很详细。": "vc-work-136-ex",
    "估值": "vc-work-137",
    "这家公司的估值很高。": "vc-work-137-ex",
    "融资": "vc-work-138",
    "创业公司需要融资。": "vc-work-138-ex",
    "上市": "vc-work-139",
    "这家公司明年上市。": "vc-work-139-ex",
    "投资": "vc-work-140",
    "他投资了一家科技公司。": "vc-work-140-ex",
    "入股": "vc-work-141",
    "朋友入股了这家餐厅。": "vc-work-141-ex",
    "分红": "vc-work-142",
    "年底公司给员工分红。": "vc-work-142-ex",
    "财年": "vc-work-143",
    "这个财年业绩不错。": "vc-work-143-ex",
    "报表": "vc-work-144",
    "财务部每月做报表。": "vc-work-144-ex",
    "利润表": "vc-work-145",
    "利润表显示今年赚钱了。": "vc-work-145-ex",
    "现金流": "vc-work-146",
    "现金流要控制好。": "vc-work-146-ex",
    "资产": "vc-work-147",
    "公司的资产增加了。": "vc-work-147-ex",
    "负债": "vc-work-148",
    "公司负债太多，压力很大。": "vc-work-148-ex",
    "亏本": "vc-work-149",
    "这单生意亏本了。": "vc-work-149-ex",
    "盈利": "vc-work-150",
    "新店第一个月就盈利了。": "vc-work-150-ex",
    "应用": "vc-work-151",
    "这个应用很好用。": "vc-work-151-ex",
    "硬件": "vc-work-153",
    "这个手机的硬件很强。": "vc-work-153-ex",
    "系统": "vc-work-154",
    "手机系统要更新了。": "vc-work-154-ex",
    "程序": "vc-work-155",
    "这个程序运行得很慢。": "vc-work-155-ex",
    "代码": "vc-work-156",
    "程序员写了很多代码。": "vc-work-156-ex",
    "开发": "vc-work-157",
    "我们正在开发一个新功能。": "vc-work-157-ex",
    "测试": "vc-work-158",
    "上线之前要做测试。": "vc-work-158-ex",
    "上线": "vc-work-159",
    "新版本明天上线。": "vc-work-159-ex",
    "版本": "vc-work-160",
    "我下载了最新的版本。": "vc-work-160-ex",
    "功能": "vc-work-161",
    "这个功能很实用。": "vc-work-161-ex",
    "界面": "vc-work-162",
    "这个界面设计得很漂亮。": "vc-work-162-ex",
    "按钮": "vc-work-163",
    "按一下这个按钮。": "vc-work-163-ex",
    "订阅": "vc-work-164",
    "我订阅了三个频道。": "vc-work-164-ex",
    "弹窗": "vc-work-165",
    "网页突然弹出一个弹窗。": "vc-work-165-ex",
    "提示": "vc-work-166",
    "屏幕上有错误提示。": "vc-work-166-ex",
    "用户名": "vc-work-167",
    "请输入用户名。": "vc-work-167-ex",
    "验证码": "vc-work-168",
    "请输入手机上收到的验证码。": "vc-work-168-ex",
    "实名认证": "vc-work-169",
    "账号需要实名认证。": "vc-work-169-ex",
    "绑定": "vc-work-170",
    "把银行卡绑定到手机上。": "vc-work-170-ex",
    "解绑": "vc-work-171",
    "先把旧的卡解绑。": "vc-work-171-ex",
    "注销": "vc-work-172",
    "这个账号已经注销了。": "vc-work-172-ex",
    "刷屏": "vc-work-173",
    "群里被同一条消息刷屏了。": "vc-work-173-ex",
    "截屏": "vc-work-174",
    "截屏发给我看一下。": "vc-work-174-ex",
    "录屏": "vc-work-175",
    "我录屏了，给你看一遍。": "vc-work-175-ex",
    "语音": "vc-work-176",
    "他发了一条语音给我。": "vc-work-176-ex",
    "群聊": "vc-work-178",
    "在群聊里发通知。": "vc-work-178-ex",
    "私聊": "vc-work-179",
    "有事私聊我。": "vc-work-179-ex",
    "朋友圈": "vc-work-180",
    "她在朋友圈发了旅游照片。": "vc-work-180-ex",
    "小程序": "vc-work-182",
    "点餐扫一下小程序码。": "vc-work-182-ex",
    "链接": "vc-work-183",
    "请点开这个链接。": "vc-work-183-ex",
    "网页": "vc-work-184",
    "这个网页打不开。": "vc-work-184-ex",
    "浏览器": "vc-work-185",
    "换个浏览器试试。": "vc-work-185-ex",
    "网速": "vc-work-186",
    "这里的网速太慢了。": "vc-work-186-ex",
    "热点": "vc-work-188",
    "打开手机热点给电脑用。": "vc-work-188-ex",
    "蓝牙": "vc-work-189",
    "蓝牙耳机没电了。": "vc-work-189-ex",
    "飞行模式": "vc-work-190",
    "上飞机前记得开飞行模式。": "vc-work-190-ex",
    "静音": "vc-work-191",
    "开会请把手机静音。": "vc-work-191-ex",
    "震动": "vc-work-192",
    "手机调成震动。": "vc-work-192-ex",
    "撤回": "vc-work-193",
    "发错消息了，赶紧撤回。": "vc-work-193-ex",
    "算法": "vc-work-194",
    "短视频的算法很厉害。": "vc-work-194-ex",
    "服务器": "vc-work-195",
    "服务器维护中，暂时用不了。": "vc-work-195-ex",
    "数据库": "vc-work-196",
    "用户信息存在数据库里。": "vc-work-196-ex",
    "芯片": "vc-work-197",
    "手机芯片越来越快了。": "vc-work-197-ex",
    "云盘": "vc-work-198",
    "照片先存到云盘里。": "vc-work-198-ex",
    "耳机": "vc-work-200",
    "他在地铁上戴着耳机。": "vc-work-200-ex",
    "柠檬": "vc-food-206",
    "柠檬水很解渴。": "vc-food-206-ex",
    "柚子": "vc-food-207",
    "中秋节要吃柚子。": "vc-food-207-ex",
    "哈密瓜": "vc-food-208",
    "新疆的哈密瓜很甜。": "vc-food-208-ex",
    "火龙果": "vc-food-209",
    "红心火龙果更甜。": "vc-food-209-ex",
    "猕猴桃": "vc-food-210",
    "猕猴桃维生素很多。": "vc-food-210-ex",
    "石榴": "vc-food-211",
    "石榴要一粒一粒吃。": "vc-food-211-ex",
    "柿子": "vc-food-212",
    "柿子不能空腹吃。": "vc-food-212-ex",
    "荔枝": "vc-food-213",
    "荔枝季节很短。": "vc-food-213-ex",
    "龙眼": "vc-food-214",
    "龙眼和荔枝长得有点像。": "vc-food-214-ex",
    "榴莲": "vc-food-215",
    "榴莲的味道很冲。": "vc-food-215-ex",
    "椰子": "vc-food-216",
    "海南的椰子很新鲜。": "vc-food-216-ex",
    "蓝莓": "vc-food-217",
    "蓝莓对眼睛好。": "vc-food-217-ex",
    "杏": "vc-food-218",
    "杏子酸酸甜甜的。": "vc-food-218-ex",
    "李子": "vc-food-219",
    "李子不要吃太多。": "vc-food-219-ex",
    "山楂": "vc-food-220",
    "山楂做成冰糖葫芦最好吃。": "vc-food-220-ex",
    "橙子": "vc-food-221",
    "早餐喝一杯橙汁。": "vc-food-221-ex",
    "木瓜": "vc-food-222",
    "木瓜牛奶很受欢迎。": "vc-food-222-ex",
    "矿泉水": "vc-food-223",
    "请给我一瓶矿泉水。": "vc-food-223-ex",
    "汽水": "vc-food-224",
    "冰镇汽水很爽。": "vc-food-224-ex",
    "苏打水": "vc-food-225",
    "我不加糖，只要苏打水。": "vc-food-225-ex",
    "运动饮料": "vc-food-226",
    "运动后要补充运动饮料。": "vc-food-226-ex",
    "能量饮料": "vc-food-227",
    "熬夜别喝太多能量饮料。": "vc-food-227-ex",
    "绿茶": "vc-food-228",
    "餐厅一般提供绿茶。": "vc-food-228-ex",
    "红茶": "vc-food-229",
    "冬天喝红茶很暖。": "vc-food-229-ex",
    "乌龙茶": "vc-food-230",
    "乌龙茶配点心最合适。": "vc-food-230-ex",
    "花茶": "vc-food-231",
    "花茶闻起来很香。": "vc-food-231-ex",
    "茉莉花茶": "vc-food-232",
    "茉莉花茶很香。": "vc-food-232-ex",
    "普洱茶": "vc-food-233",
    "普洱茶可以消食。": "vc-food-233-ex",
    "菊花茶": "vc-food-234",
    "吃火锅配菊花茶降火。": "vc-food-234-ex",
    "抹茶": "vc-food-235",
    "抹茶蛋糕很受欢迎。": "vc-food-235-ex",
    "拿铁": "vc-food-236",
    "来一杯冰拿铁。": "vc-food-236-ex",
    "卡布奇诺": "vc-food-237",
    "早上我喜欢喝卡布奇诺。": "vc-food-237-ex",
    "美式咖啡": "vc-food-238",
    "美式咖啡不加糖。": "vc-food-238-ex",
    "珍珠奶茶": "vc-food-239",
    "这家的珍珠奶茶很出名。": "vc-food-239-ex",
    "水果茶": "vc-food-240",
    "水果茶里面有好多水果。": "vc-food-240-ex",
    "柠檬水": "vc-food-241",
    "柠檬水要少糖。": "vc-food-241-ex",
    "米酒": "vc-food-242",
    "米酒甜甜的，度数不高。": "vc-food-242-ex",
    "布丁": "vc-food-243",
    "这个焦糖布丁很滑。": "vc-food-243-ex",
    "果冻": "vc-food-244",
    "小孩子喜欢吃果冻。": "vc-food-244-ex",
    "棉花糖": "vc-food-245",
    "游乐园的棉花糖很大。": "vc-food-245-ex",
    "棒棒糖": "vc-food-246",
    "小孩哭着要买棒棒糖。": "vc-food-246-ex",
    "口香糖": "vc-food-247",
    "飞机上不能嚼口香糖。": "vc-food-247-ex",
    "奶油": "vc-food-248",
    "蛋糕上有很多奶油。": "vc-food-248-ex",
    "蛋挞": "vc-food-249",
    "葡式蛋挞外酥里嫩。": "vc-food-249-ex",
    "甜甜圈": "vc-food-250",
    "买两个甜甜圈当早餐。": "vc-food-250-ex",
    "沙拉": "vc-food-251",
    "中午吃一份蔬菜沙拉。": "vc-food-251-ex",
    "三明治": "vc-food-252",
    "早餐吃三明治和牛奶。": "vc-food-252-ex",
    "汉堡": "vc-food-253",
    "麦当劳的汉堡有点贵。": "vc-food-253-ex",
    "薯条": "vc-food-254",
    "汉堡配薯条。": "vc-food-254-ex",
    "披萨": "vc-food-255",
    "晚上叫个披萨外卖。": "vc-food-255-ex",
    "意大利面": "vc-food-256",
    "意大利面要煮得有嚼劲。": "vc-food-256-ex",
    "热狗": "vc-food-257",
    "看球赛的时候吃热狗。": "vc-food-257-ex",
    "松饼": "vc-food-258",
    "周末做松饼当早餐。": "vc-food-258-ex"
  };
  function b2AudioFor(text) {
    var k = String(text == null ? '' : text).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    return B2_AUDIO_MAP[k] ? B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3' : null;
  }
  function sampleAudioFor(text) {
    var s = String(text == null ? '' : text);
    var k = s.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (SAMPLE_AUDIO_MAP[k]) return SAMPLE_AUDIO_DIR + SAMPLE_AUDIO_MAP[k] + '.mp3';
    return b2AudioFor(k);
  }
  /* One shared <audio> element — every MP3-first play goes through playMp3(). */
  var mp3 = { el: null, token: 0 };
  function mp3El() {
    if (!mp3.el) { try { mp3.el = new window.Audio(); mp3.el.preload = 'auto'; } catch (e) { mp3.el = null; } }
    return mp3.el;
  }
  function stopMp3() {
    mp3.token++;
    if (mp3.el) { try { mp3.el.onended = null; mp3.el.onerror = null; mp3.el.pause(); } catch (e) {} }
  }
  function playMp3(url, rate, onEnd, onFail) {
    var el = mp3El();
    if (!el || !url) return false;
    var my = ++mp3.token, done = false;
    function fail() { if (done || my !== mp3.token) return; done = true; el.onended = null; el.onerror = null; try { el.pause(); } catch (e) {} if (onFail) onFail(); }
    function end() { if (done || my !== mp3.token) return; done = true; el.onended = null; el.onerror = null; if (onEnd) onEnd(); }
    el.onended = end;
    el.onerror = fail;
    try {
      el.pause();
      el.src = url;
      el.playbackRate = rate || 1;
      var p = el.play();
      if (p && p.then) p.then(function () { if (my === mp3.token) { try { el.playbackRate = rate || 1; } catch (e) {} } }, fail);
      else { try { el.playbackRate = rate || 1; } catch (e) {} }
    } catch (e) { fail(); }
    return true;
  }

  /* ═══════════════ TTS (Web Speech API · v2.5 smart voice picker: zh-CN exact locale first (1000) + quality scoring + safe fallback) ═══════════════
     Score: exact locale zh-CN = 1000 · same base other region (zh-TW / zh-HK / zh-SG …) = 300 · quality boost Natural / Neural / Premium / Enhanced /
     Wavenet / Siri / Google / Online = +40 · low-quality penalty eSpeak / compact / novelty … = −80 · online (localService false) = +6.
     No voice for the requested language on this device → notifyNoVoice() shows t('ttsNoVoice') ONCE per session (10 UI languages) and keeps playing. */
  var voiceCache = {};
  var VOICE_BOOST_RE = /(natural|neural|premium|enhanced|wavenet|siri|google|online)/i;
  var VOICE_PENALTY_RE = /(espeak|compact|novelty|whisper|zarvox|bubbles|trinoids|bad news|good news|jester|organ|superstar|albert|bahh|cellos|boing|bells)/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  function voiceScore(v, want, base) {
    if (!v) return -1e9;
    var vl = String(v.lang || v.language || '').toLowerCase().replace(/_/g, '-');
    if (!vl) return -1e9;
    var sc;
    if (vl === want) sc = 1000;
    else if (base && (vl.indexOf(base + '-') === 0 || vl === base)) sc = 300;
    else return -1e9;
    var nm = String(v.name || '') + ' ' + String(v.voiceURI || '');
    if (VOICE_BOOST_RE.test(nm)) sc += 40;
    if (VOICE_PENALTY_RE.test(nm)) sc -= 80;
    if (v.localService === false) sc += 6;
    return sc;
  }
  function pickVoice(vs, lang) {
    var want = String(lang || 'zh-CN').toLowerCase().replace(/_/g, '-');
    if (want === 'zh') want = 'zh-cn';
    var base = want.split('-')[0];
    var best = null, bestScore = -1e9;
    if (vs && vs.length) {
      for (var i = 0; i < vs.length; i++) {
        var sc = voiceScore(vs[i], want, base);
        if (sc > bestScore) { bestScore = sc; best = vs[i]; }
      }
    }
    return best;
  }
  function voiceFor(lang) {
    var key = String(lang || 'zh-CN').toLowerCase();
    var vs = getVoices();
    if (!vs.length) return null;
    var hit = voiceCache[key];
    if (hit && hit.n === vs.length) return hit.v;
    var v = pickVoice(vs, lang || 'zh-CN');
    if (v) voiceCache[key] = { n: vs.length, v: v };
    return v;
  }
  /* voiceschanged — safe binding (addEventListener first, onvoiceschanged fallback) */
  var voiceEvBound = false;
  function bindVoiceEvents() {
    if (voiceEvBound) return;
    if (!('speechSynthesis' in window)) return;
    voiceEvBound = true;
    var onV = function () { voiceCache = {}; };
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') window.speechSynthesis.addEventListener('voiceschanged', onV);
      else window.speechSynthesis.onvoiceschanged = onV;
    } catch (e) {
      try { window.speechSynthesis.onvoiceschanged = onV; } catch (e2) {}
    }
  }
  try { bindVoiceEvents(); } catch (e) {}
  /* v2.5 — no voice for the requested language on this device: show ttsNoVoice ONCE per session (in-memory + sessionStorage flag). */
  var NOVOICE_KEY = 'malpop_zh_tts_novoice_v1';
  var noVoiceShown = false;
  function notifyNoVoice() {
    if (noVoiceShown) return;
    noVoiceShown = true;
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(NOVOICE_KEY)) return;
      if (window.sessionStorage) window.sessionStorage.setItem(NOVOICE_KEY, '1');
    } catch (e) {}
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'zh-CN';
    if (loop.active) stopLoop(true);
    var url = sampleAudioFor(text);
    if (url) {
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      var used = playMp3(url, rate, null, function () { speakTts(text, rate, lang); });
      if (used) { questStep('listen'); return true; }
    }
    return speakTts(text, rate, lang);
  }
  function speakTts(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'zh-CN';
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      stopMp3();
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, lang);
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔁 3x loop (Cake-style repeat play: 1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0 };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopMp3();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, onEnd) {
    var url = sampleAudioFor(text);
    if (url) {
      var used = playMp3(url, rate || 1, onEnd, function () { speakRawTts(text, rate, onEnd); });
      if (used) return;
    }
    speakRawTts(text, rate, onEnd);
  }
  function speakRawTts(text, rate, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = 'zh-CN'; u.rate = rate; u.pitch = 1;
    applyVoice(u, 'zh-CN');
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported() && !sampleAudioFor(text)) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakRaw(text, rate, next);
      var est = sampleAudioFor(text) ? 9000 : Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ 🔥 Today's 3-Min Course + Flame Calendar (unified with en.malpop.com · korean.malpop.com) ═══════════════
     localStorage malpop_zh_quest_v1 {date, listen, save, quiz, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek, streak, best}
     · Missions: listen 3× · bookmark or review 1 · finish 1 quiz. One missed day is bridged automatically by the weekly
       flame freeze (🧊 1 per week, refilled every Monday) — no punishment, no energy. */
  function questToday() { return dayStr(new Date()); }
  function ymdShift(s, n) { var p = String(s).split('-'); var d = new Date(+p[0], (+p[1]) - 1, +p[2]); d.setDate(d.getDate() + n); return dayStr(d); }
  function weekStartStr(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayStr(x); }
  function readQuest() {
    var q = { date: '', listen: 0, save: 0, quiz: 0, calendar: {}, freezes: 1, freezeWeek: '', streak: 0, best: 0 };
    try { var s = JSON.parse(store.get(LS.quest) || 'null'); if (s && typeof s === 'object') q = extend(q, s); } catch (e) {}
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneCount(q) {
    q = q || state.quest;
    return (q.listen >= 3 ? 1 : 0) + (q.save >= 1 ? 1 : 0) + (q.quiz >= 1 ? 1 : 0);
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1);
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = dayStr(now), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; }
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function loadQuest() { state.quest = questSettle(readQuest()); return state.quest; }
  function questSave() { store.set(LS.quest, JSON.stringify(state.quest)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = loadQuest();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = dayStr(new Date());
    var justDone = false;
    if (questDoneCount(q) >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    state.quest = q;
    questSave();
    renderQuest();
    if (justDone) showToast(t('questDoneMsg'));
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function hfDefaultSource() {
    var t0 = state.tab;
    if (t0 === 'vocab' || t0 === 'patterns' || t0 === 'survival' || t0 === 'business' || t0 === 'humor' || t0 === 'literal' || t0 === 'connectors') return t0;
    if (t0 === 'vibe' && state.vibeMode === 'rizz') return 'rizz';
    return 'patterns';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = loadQuest();
    questSave();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneCount(q);
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = questToday();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDue().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">' + esc(fmt(t('questFreezeShort'), { n: q.freezes })) + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'patterns') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
        '<button class="quest-act quest-act-hf' + (isPro() ? ' is-pro' : '') + '" type="button" data-hf-open="1" aria-label="' + esc(t('hfAria')) + '">' +
          '<span class="qah-main">🎧 ' + esc(t('hfBtn')) + '</span>' +
          '<span class="qah-sub">' + esc(isPro() ? t('hfBtnPro') : t('hfBtnSub')) + '</span>' +
        '</button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">' + esc(t('questDoneMsg')) + '</p>' : '');
  }

  /* ═══════════════ Streak ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function updateStreak() {
    var now = new Date(), today = dayStr(now);
    var y = new Date(now.getTime() - 86400000), yesterday = dayStr(y);
    var st = { last: '', count: 0 };
    try { st = JSON.parse(store.get(LS.streak) || 'null') || st; } catch (e) {}
    if (st.last !== today) {
      st.count = (st.last === yesterday) ? (Number(st.count) || 1) + 1 : 1;
      st.last = today;
      store.set(LS.streak, JSON.stringify(st));
    }
    var badge = $('#streakBadge');
    if (badge) badge.textContent = st.count <= 1 ? t('streakOne') : fmt('streakMany', { n: st.count });
  }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPyDetail();
    renderPatterns();
    renderSurv();
    renderDialects();
    renderTextbook();
    renderVocab();
    renderVibe();
    renderPlaces();
    renderCfood();
    if (bizReady) renderBusiness();
    if (humReady) renderHumor();
    if (litReady) renderLiteral();
    if (glueReady) renderConnectors();
    micUi();
    hfRender();
    if (!$('#proModal').hidden) updateProView();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateReviewBadge();
    updateStreak();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    renderWallpaper();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'business', 'humor', 'literal', 'connectors', 'review', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pinyin') renderPy();
    else if (tab === 'vocab') { if (vocabExt3Loaded()) renderVocab(); else ensureVocabPack(renderVocab); }
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') renderPatterns();
    else if (tab === 'survival') { if (survPack6Loaded()) renderSurv(); else ensureSurvivalPack(renderSurv); }
    else if (tab === 'dialects') renderDialects();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'places') renderPlaces();
    else if (tab === 'cfood') renderCfood();
    else if (tab === 'business') { if (bizReady) renderBusiness(); else ensureBusiness(renderBusiness); }
    else if (tab === 'humor') { if (humReady) renderHumor(); else ensureHumor(renderHumor); }
    else if (tab === 'literal') { if (litReady) renderLiteral(); else ensureLiteral(renderLiteral); }
    else if (tab === 'connectors') { if (glueReady) renderConnectors(); else ensureConnectors(renderConnectors); }
    else if (tab === 'review') renderReview();
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (tab !== 'vocab' && vocFlashAuto) stopVocFlashAuto();
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PINYIN & TONES ═══════════════ */
  function toneLabel(tone) {
    return (tone >= 1 && tone <= 4) ? fmt('pyToneLabel', { n: tone }) : t('pyToneNeutral');
  }
  function renderPy() {
    var pills = $('#pyPills');
    if (pills) {
      var pd = pinyinData();
      var items = [
        ['all', t('pyPillAll')], ['tones', t('pyPillTones')], ['syl', t('pyPillSyl')]
      ];
      pills.innerHTML = items.map(function (p) {
        return '<button class="pill' + (state.pyFilter === p[0] ? ' is-active' : '') + '" type="button" data-py-filter="' + p[0] + '" aria-pressed="' + (state.pyFilter === p[0]) + '">' + esc(p[1]) + '</button>';
      }).join('');
    }
    var tsec = $('#pyToneSec'), ssec = $('#pySylSec');
    if (tsec) tsec.hidden = (state.pyFilter === 'syl');
    if (ssec) ssec.hidden = (state.pyFilter === 'tones');
    renderPyDetail();
    renderTones();
    renderPyGrid();
  }
  function renderTones() {
    var box = $('#toneGrid');
    if (!box) return;
    var tones = pinyinData().tones;
    if (!tones.length) { box.innerHTML = ''; return; }
    box.innerHTML = tones.map(function (it) {
      var on = state.pySel === it.id;
      return '<button class="tone-tile' + (on ? ' is-sel' : '') + '" type="button" data-tone="' + esc(it.id) + '" aria-pressed="' + on + '">' +
        '<svg class="tone-curve notranslate" translate="no" viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d="' + esc(it.svg) + '"></path></svg>' +
        '<span class="tone-mark notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.example.pinyin) + '</span>' +
        '<span class="tone-pitch">' + esc(it.pitch) + '</span>' +
      '</button>';
    }).join('');
  }
  function renderPyGrid() {
    var grid = $('#pyGrid');
    if (!grid) return;
    var syls = pinyinData().syllables;
    grid.innerHTML = syls.map(function (it) {
      var on = state.pySel === it.id;
      return '<button class="py-tile' + (on ? ' is-sel' : '') + '" type="button" data-py="' + esc(it.id) + '" aria-pressed="' + on + '">' +
        '<span class="pt-char notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</span>' +
        '<span class="pt-rom notranslate" translate="no" lang="zh-Hans">' + esc(it.hanzi) + '</span></button>';
    }).join('');
  }
  function renderPyDetail() {
    var box = $('#pyDetail');
    if (!box) return;
    var sel = state.pySel;
    var tone = toneById(sel);
    if (tone) {
      var ex = tone.example;
      box.innerHTML =
        '<div class="kd-main">' +
          '<div class="kd-char" lang="zh-Hans">' + esc(ex.hanzi) + '</div>' +
          '<div class="kd-info">' +
            '<span class="kd-script">' + esc(pick(tone.name)) + '</span>' +
            '<div class="kd-rom" lang="zh-Latn-pinyin">' + esc(ex.pinyin) + '</div>' +
            '<div class="kd-tone"><svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d="' + esc(tone.svg) + '"></path></svg>' +
              '<span class="kd-tone-chip">' + esc(t('pyPitch').replace('{p}', tone.pitch)) + '</span></div>' +
            '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pySample')) + '</span> <b lang="zh-Hans">' + esc(ex.hanzi) + '</b> <span class="kd-word-rom" lang="zh-Latn-pinyin">' + esc(ex.pinyin) + '</span> <span class="kd-word-eq">=</span> <span class="kd-word-mean">' + esc(pick(tone.meaning)) + '</span></div>' +
            '<div class="kd-acts">' +
              '<button class="act act-primary" type="button" data-speak="' + esc(ex.hanzi) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('pyListen')) + '</button>' +
              '<button class="act act-soft" type="button" data-speak="' + esc(ex.hanzi) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('pySlow')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="tip-box"><span class="tip-tag">' + esc(t('pyTip')) + '</span><p>' + esc(pick(tone.tip)) + '</p></div>';
      return;
    }
    var it = sylById(sel);
    if (!it) { box.innerHTML = ''; return; }
    var tn = toneNumData(it.tone);
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char" lang="zh-Hans">' + esc(it.hanzi) + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(toneLabel(it.tone)) + '</span>' +
          '<div class="kd-rom" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</div>' +
          '<div class="kd-tone"><svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d="' + esc(tn.svg) + '"></path></svg>' +
            '<span class="kd-tone-chip">' + esc(toneLabel(it.tone)) + '</span></div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pySample')) + '</span> <b lang="zh-Hans">' + esc(it.word) + '</b> <span class="kd-word-rom" lang="zh-Latn-pinyin">' + esc(it.wordPinyin) + '</span> <span class="kd-word-eq">=</span> <span class="kd-word-mean">' + esc(pick(it.meaning)) + '</span></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.hanzi) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('pyListen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.hanzi) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('pySlow')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.word) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🗣️ ' + esc(t('pyWord')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pyTip')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.hanzi, it.pinyin, pick(it.t), it.t.en, c ? pick(c.name) : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }

  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().cats.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pick(c.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }

  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pick(c.name)) + '</b><small>' + esc(pick(c.desc)) + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }

  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pick(c.name) : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big" lang="zh-Hans">' + esc(it.hanzi) + '</div>' +
          '<div class="phonetic" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.hanzi) + '" data-lang="zh-CN" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning">' + esc(pick(it.t)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.hanzi) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.hanzi) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.hanzi) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '<button class="act act-soft srs-act' + (srsHas(srsKey('survival', it.id)) ? ' is-on' : '') + '" type="button" data-srs-add="survival:' + esc(it.id) + '">' + esc(t('revAdd')) + '</button>' +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }

  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : t('survEmptySearch');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ DIALECTS / REGIONAL ═══════════════ */
  function dialFiltered() {
    var items = dialectData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = dialectRegion(id);
    if (!r) return id;
    var n = pick(r.name);
    return n.split(' (')[0];
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = dialectData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    dialectData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌏</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = dialectRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = dialectData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pick(r.name)) + '</b><small>' + esc(pick(r.desc)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = dialectRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = reg ? pick(reg.a) : 'A';
    var lb = reg ? pick(reg.b) : 'B';
    var num = it.id.split('-').pop();
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(pick(it.scene)) + '</span>' +
          '<span class="cmp-preview" lang="zh-Hant">' + esc(it.b.hanzi) + ' · ' + esc(it.b.pinyin) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp" lang="zh-Hans">' + esc(it.a.hanzi) + '</span><span class="phonetic" lang="zh-Latn-pinyin">' + esc(it.a.pinyin) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.a.hanzi) + '" data-lang="' + esc(it.a.lang || 'zh-CN') + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(flag + ' ' + lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp" lang="zh-Hant">' + esc(it.b.hanzi) + '</span><span class="phonetic cmp-kana" lang="zh-Latn-pinyin">' + esc(it.b.pinyin) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.b.hanzi) + '" data-lang="' + esc(it.b.lang || 'zh-CN') + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> ' + esc(pick(it.meaning)) + '</div>' +
        '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p>' + esc(pick(it.note)) + '</p></div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="dialects">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderDialects() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = dialectData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(pick(it.scene)) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp" lang="zh-Hans">' + esc(it.textbook.hanzi) + '</div><div class="phonetic" lang="zh-Latn-pinyin">' + esc(it.textbook.pinyin) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook.hanzi) + '" data-lang="zh-CN" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp" lang="zh-Hans">' + esc(it.real.hanzi) + '</div><div class="phonetic" lang="zh-Latn-pinyin">' + esc(it.real.pinyin) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real.hanzi) + '" data-lang="zh-CN" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="meaning">' + esc(pick(it.meaning)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p>' + esc(pick(it.note)) + '</p></div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, it.pinyin, pick(it.nuance), pick(it.slot), lv ? pick(lv.name) : ''];
      (it.ex || []).forEach(function (e) {
        parts.push(e.h, e.p, pick(e.t), e.t.en);
      });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pick(lv.name)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pick(lv.name)) + '</b><small>' + esc(pick(lv.desc)) + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h" lang="zh-Hans">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-p" lang="zh-Latn-pinyin">' + esc(ex.p) + '</div>' +
      '<div class="pat-ex-t">' + esc(pick(ex.t)) + '</div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pick(lv.name) : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula" lang="zh-Hans">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-pinyin" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p>' + esc(pick(it.slot)) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p>' + esc(pick(it.nuance)) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(patExHtml).join('') + '</div>' +
      '<div class="actions pat-srs-row"><button class="act act-soft srs-act' + (srsHas(srsKey('pattern', it.id)) ? ' is-on' : '') + '" type="button" data-srs-add="pattern:' + esc(it.id) + '">' + esc(t('revAdd')) + '</button></div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    if (!(window.MALPOP_ZH_PATTERNS_EXT && window.MALPOP_ZH_PATTERNS_EXT.items && window.MALPOP_ZH_PATTERNS_EXT3 && window.MALPOP_ZH_PATTERNS_EXT3.items)) ensurePatExt(function () { renderPatterns(); });
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var more = $('#patMore');
    if (more) { var left = list.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.zh, it.pinyin, pick(it.t), it.t.en, it.ex.zh, it.ex.pinyin, pick(it.ex.t), it.ex.t.en, c ? pick(c.name) : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().cats.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pick(c.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pick(c.name)) + '</b><small>' + esc(pick(c.desc)) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pick(c.name) : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big" lang="zh-Hans">' + esc(it.zh) + '</div>' +
          '<div class="phonetic" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning">' + esc(pick(it.t)) + '</div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h" lang="zh-Hans">' + esc(it.ex.zh) + '</div>' +
        '<div class="pat-ex-p" lang="zh-Latn-pinyin">' + esc(it.ex.pinyin) + '</div>' +
        '<div class="voc-ex-t">' + esc(pick(it.ex.t)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-soft srs-act' + (srsHas(srsKey('vocab', it.id)) ? ' is-on' : '') + '" type="button" data-srs-add="vocab:' + esc(it.id) + '">' + esc(t('revAdd')) + '</button>' +
        '</div>' +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    renderVocPills();
    renderVocBanner();
    var list = vocFiltered();
    var box = $('#vocList'), wrap = $('#vocFlashWrap'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    /* v2.3 · 🃏 flashcard mode */
    if (state.vocMode === 'flash') {
      box.hidden = true; box.innerHTML = '';
      if (wrap) wrap.hidden = false;
      if (empty) empty.hidden = true;
      if (more) more.hidden = true;
      renderVocFlash(list);
      return;
    }
    if (wrap) wrap.hidden = true;
    box.hidden = false;
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }


  /* ═══════════════ 🃏 v2.3 · 3D SWIPE FLASHCARD (Vocab 5,000) — 3D flip · swipe ←/→ · shuffle · auto-play · N / M progress · category filter ═══════════════
     · 3D flip: .fc-inner turns rotateY(180deg) (CSS perspective + backface-visibility) on tap / Space.
     · Swipe: pointer/touch drag on the card — left = "Still confused" (auto-adds vocab|<id> to the 🔁 Review Notebook via SRS),
       right = "Got it!" → next card. Keyboard ← / → do the same, Space flips.
     · Shuffle: seeded Fisher–Yates order over the active filter (all 5,000 or one category 500).
     · Auto-play: speaks the Chinese word (zh-CN 1.0x), flips to the meaning, speaks the example (zh-CN 1.0x), then advances.
       The 🎧 Hands-Free button opens the full Hands-Free player on the current Vocab filter. */
  function vocNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function vocUnlocked(it) { return it.tier === 'sample' || isPro(); }
  function vocShuffleOrder(n, seedExtra) {
    var a = new Array(n), i, j, tmp;
    for (i = 0; i < n; i++) a[i] = i;
    var seed = ((n * 7919) + (seedExtra || 0) * 104729 + 12345) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    for (i = n - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }
  function vocFlashItems() {
    var base = vocFiltered();
    if (!vocFlashShuffle || base.length < 2) return base;
    if (!vocFlashOrder || vocFlashOrder.length !== base.length) vocFlashOrder = vocShuffleOrder(base.length, vocFlashShuffleSeed);
    var out = new Array(base.length);
    for (var i = 0; i < base.length; i++) out[i] = base[vocFlashOrder[i]];
    return out;
  }
  function paintVocFlashTools() {
    var sh = $('#vocFlashShuffle'), au = $('#vocFlashAuto');
    if (sh) { sh.classList.toggle('is-on', vocFlashShuffle); sh.setAttribute('aria-pressed', vocFlashShuffle ? 'true' : 'false'); }
    if (au) {
      au.classList.toggle('is-on', vocFlashAuto);
      au.setAttribute('aria-pressed', vocFlashAuto ? 'true' : 'false');
      var lbl = au.querySelector('.fc-tool-lbl');
      if (lbl) lbl.textContent = vocFlashAuto ? t('fcAutoStop') : t('fcAuto');
    }
  }
  function stopVocFlashAuto() {
    if (vocFlashAutoTimer) { try { window.clearTimeout(vocFlashAutoTimer); } catch (e) {} vocFlashAutoTimer = null; }
    if (vocFlashAuto) { vocFlashAuto = false; vocFlashAutoToken++; }
    paintVocFlashTools();
  }
  function fcAutoSpeak(text, rate, token, onEnd) {
    var url = sampleAudioFor(text);
    if (url) {
      var used = playMp3(url, rate || 1, function () { if (vocFlashAuto && token === vocFlashAutoToken) onEnd(); },
                         function () { fcAutoSpeakTts(text, rate, token, onEnd); });
      if (used) { questStep('listen'); return; }
    }
    fcAutoSpeakTts(text, rate, token, onEnd);
  }
  function fcAutoSpeakTts(text, rate, token, onEnd) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      window.setTimeout(function () { if (vocFlashAuto && token === vocFlashAutoToken) onEnd(); }, 300);
      return;
    }
    var done = false, fb = null;
    function fin() {
      if (done) return; done = true;
      if (fb) window.clearTimeout(fb);
      if (vocFlashAuto && token === vocFlashAutoToken) onEnd();
    }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'zh-CN'; u.rate = rate || 1; u.pitch = 1;
      applyVoice(u, 'zh-CN');
      u.onend = fin; u.onerror = fin;
      window.speechSynthesis.speak(u);
      questStep('listen');
    } catch (e) { fin(); return; }
    fb = window.setTimeout(fin, Math.min(12000, 900 + String(text).length * 230 / (rate || 1)));
  }
  function scheduleVocFlashAutoNext(token) {
    if (vocFlashAutoTimer) { try { window.clearTimeout(vocFlashAutoTimer); } catch (e) {} }
    vocFlashAutoTimer = window.setTimeout(function () {
      vocFlashAutoTimer = null;
      if (!vocFlashAuto || token !== vocFlashAutoToken) return;
      var items = vocFlashItems();
      if (!items.length) { stopVocFlashAuto(); return; }
      vocFlashIdx = (vocFlashIdx + 1) % items.length;
      vocFlashAutoToken++;
      renderVocFlash(items);
      vocFlashAutoRun(vocFlashAutoToken);
    }, VOC_FLASH_AUTO_GAP);
  }
  function vocFlashAutoRun(token) {
    if (!vocFlashAuto || token !== vocFlashAutoToken) return;
    var items = vocFlashItems();
    if (!items.length) { stopVocFlashAuto(); return; }
    var it = items[vocFlashIdx];
    if (!it) { stopVocFlashAuto(); return; }
    if (!vocUnlocked(it)) { scheduleVocFlashAutoNext(token); return; }
    /* 1) Chinese word → 2) flip to meaning + example → 3) example sentence → 4) next */
    fcAutoSpeak(it.zh, 1, token, function () {
      if (!vocFlashAuto || token !== vocFlashAutoToken) return;
      var el = $('#vocFlash');
      if (el && !vocFlipped) { vocFlipped = true; el.classList.add('is-flipped'); el.setAttribute('aria-pressed', 'true'); }
      vocFlashAutoTimer = window.setTimeout(function () {
        vocFlashAutoTimer = null;
        if (!vocFlashAuto || token !== vocFlashAutoToken) return;
        fcAutoSpeak(it.ex.zh, 1, token, function () { scheduleVocFlashAutoNext(token); });
      }, 600);
    });
  }
  function toggleVocFlashAuto() {
    if (vocFlashAuto) { stopVocFlashAuto(); return; }
    if (state.vocMode !== 'flash') setVocMode('flash');
    var items = vocFlashItems();
    if (!items.length) return;
    vocFlashAuto = true;
    vocFlashAutoToken++;
    paintVocFlashTools();
    vocFlashAutoRun(vocFlashAutoToken);
  }
  function toggleVocFlashShuffle() {
    var wasAuto = vocFlashAuto;
    if (vocFlashAuto) stopVocFlashAuto();
    vocFlashShuffle = !vocFlashShuffle;
    vocFlashShuffleSeed++;
    vocFlashOrder = null;
    vocFlashIdx = 0;
    renderVocFlash();
    paintVocFlashTools();
    if (wasAuto) toggleVocFlashAuto();
  }
  function clearVocFlashDrag() {
    var el = $('#vocFlash');
    if (!el) return;
    el.style.transform = '';
    el.classList.remove('is-dragging', 'swipe-left', 'swipe-right');
  }
  function setVocFlashDrag(dx) {
    var el = $('#vocFlash');
    if (!el) return;
    var rot = Math.max(-10, Math.min(10, dx / 14));
    el.style.transform = 'translateX(' + Math.round(dx) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
    el.classList.add('is-dragging');
    el.classList.toggle('swipe-left', dx < -14);
    el.classList.toggle('swipe-right', dx > 14);
  }
  function vocFlashSwipe(dir) {
    if (vocSwipeBusy || state.vocMode !== 'flash') return;
    var items = vocFlashItems();
    if (!items.length) return;
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    var it = items[vocFlashIdx];
    if (!it) return;
    vocLastSwipeAt = Date.now();
    if (!vocUnlocked(it)) { clearVocFlashDrag(); openPro('vocab'); return; }
    if (vocFlashAuto) stopVocFlashAuto();
    if (dir === 'left') {
      /* 👈 "Still confused" → auto-register in the 🔁 Review Notebook (SRS 1·3·7·14) */
      var rec = srsCardRec('vocab', it.id);
      if (rec) { srsAdd(rec); showToast(t('fcAddedSrs')); }
    } else {
      /* 👉 "Got it!" → next card */
      showToast(t('fcGotItToast'));
    }
    var el = $('#vocFlash');
    vocSwipeBusy = true;
    if (el) {
      el.classList.remove('is-dragging', 'swipe-left', 'swipe-right');
      el.style.transform = '';
      el.classList.add(dir === 'left' ? 'is-out-left' : 'is-out-right');
    }
    window.setTimeout(function () {
      vocSwipeBusy = false;
      var list = vocFlashItems();
      if (!list.length) return;
      vocFlashIdx = (vocFlashIdx + 1) % list.length;
      renderVocFlash(list);
    }, 170);
  }
  function bindVocFlashGestures() {
    var scene = $('#vocFlashScene');
    if (!scene || scene.getAttribute('data-gestures-bound') === '1') return;
    scene.setAttribute('data-gestures-bound', '1');
    scene.addEventListener('pointerdown', function (ev) {
      if (state.vocMode !== 'flash') return;
      if (ev.target instanceof Element && ev.target.closest('button, [data-speak]')) return;
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      if (!$('#vocFlash')) return;
      vocSwipe = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, dx: 0, dy: 0, moved: false, captured: false };
    });
    scene.addEventListener('pointermove', function (ev) {
      if (!vocSwipe || vocSwipe.id !== ev.pointerId) return;
      var dx = ev.clientX - vocSwipe.x0, dy = ev.clientY - vocSwipe.y0;
      vocSwipe.dx = dx; vocSwipe.dy = dy;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) vocSwipe.moved = true;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (ev.cancelable) ev.preventDefault();
        if (!vocSwipe.captured) { vocSwipe.captured = true; try { scene.setPointerCapture(ev.pointerId); } catch (e) {} }
        setVocFlashDrag(dx);
      }
    });
    function endSwipe(ev) {
      if (!vocSwipe || (ev && vocSwipe.id !== ev.pointerId)) return;
      var sw = vocSwipe; vocSwipe = null;
      if (sw.captured) { try { scene.releasePointerCapture(sw.id); } catch (e) {} }
      if (Math.abs(sw.dx) >= VOC_SWIPE_THRESHOLD && Math.abs(sw.dx) > Math.abs(sw.dy)) {
        vocFlashSwipe(sw.dx < 0 ? 'left' : 'right');
      } else {
        clearVocFlashDrag();
      }
    }
    scene.addEventListener('pointerup', endSwipe);
    scene.addEventListener('pointercancel', function () { vocSwipe = null; clearVocFlashDrag(); });
  }
  function vocFlashCard(it, locked, saved) {
    var c = vocCat(it.cat);
    var num = String(it.id).split('-').pop();
    var front = '<span class="fc-chip">' + esc((c ? c.icon + ' ' + pick(c.name) : '') + ' · #' + num) + '</span>' +
      '<span class="fc-zh notranslate" translate="no" lang="zh-Hans">' + esc(it.zh) + '</span>' +
      '<span class="fc-py notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</span>' +
      '<button class="fc-tts" type="button" data-speak="' + esc(it.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      (locked ? '<span class="fc-lock">👑 ' + esc(t('fcLocked')) + '</span>' : '<span class="fc-hint">' + esc(t('fcFlipHint')) + '</span>');
    var back = locked
      ? '<span class="fc-mean">' + esc(pick(it.t)) + '</span><span class="fc-lock">👑 ' + esc(t('fcLocked')) + '</span>'
      : '<span class="fc-mean">' + esc(pick(it.t)) + '</span>' +
        '<span class="fc-ex-zh notranslate" translate="no" lang="zh-Hans">' + esc(it.ex.zh) + '</span>' +
        '<span class="fc-ex-py notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.ex.pinyin) + '</span>' +
        '<span class="fc-ex-mean">' + esc(pick(it.ex.t)) + '</span>' +
        '<button class="fc-tts" type="button" data-speak="' + esc(it.ex.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>';
    return '<div class="fc-card" id="vocFlash" data-fc-flip="' + esc(it.id) + '" role="button" tabindex="0" aria-pressed="false" aria-label="' + esc(t('fcFlipHint')) + ': ' + esc(it.zh) + '">' +
      '<span class="fc-swipe-tag fc-swipe-tag-l" aria-hidden="true">← ' + esc(t('fcConfused')) + '</span>' +
      '<span class="fc-swipe-tag fc-swipe-tag-r" aria-hidden="true">' + esc(t('fcGotIt')) + ' →</span>' +
      '<div class="fc-inner">' +
        '<div class="fc-face fc-front">' + front + '</div>' +
        '<div class="fc-face fc-back">' + back + '</div>' +
      '</div>' +
    '</div>';
  }
  function renderVocFlash(items) {
    items = items || vocFlashItems();
    var scene = $('#vocFlashScene'), acts = $('#vocFlashActs'), cnt = $('#vocFlashCount');
    if (!scene) return;
    paintVocFlashTools();
    if (!items.length) {
      if (cnt) cnt.textContent = '0 / 0';
      scene.innerHTML = '<div class="empty">' + esc(state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat')) + '</div>';
      if (acts) acts.innerHTML = '';
      var pg0 = $('#vocFlashProg'), fl0 = $('#vocFlashProgFill');
      if (pg0) { pg0.setAttribute('aria-valuemax', 0); pg0.setAttribute('aria-valuenow', 0); }
      if (fl0) fl0.style.width = '0%';
      return;
    }
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    if (vocFlashIdx < 0) vocFlashIdx = items.length - 1;
    var it = items[vocFlashIdx];
    var locked = !vocUnlocked(it);
    var saved = !!state.vocSaved[it.id];
    vocFlipped = false;
    if (cnt) cnt.textContent = vocNum(vocFlashIdx + 1) + ' / ' + vocNum(items.length);
    var prog = $('#vocFlashProg'), fill = $('#vocFlashProgFill');
    if (prog) { prog.setAttribute('aria-valuemax', items.length); prog.setAttribute('aria-valuenow', vocFlashIdx + 1); }
    if (fill) fill.style.width = (Math.round(((vocFlashIdx + 1) / items.length) * 10000) / 100) + '%';
    scene.innerHTML = vocFlashCard(it, locked, saved);
    if (acts) acts.innerHTML =
      '<button class="act act-primary" type="button" data-speak="' + esc(locked ? it.zh : it.ex.zh) + '" data-lang="zh-CN" data-rate="1">🔊 ' + esc(t('listen')) + '</button>' +
      '<button class="act act-soft fc-save' + (saved ? ' is-saved' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + (saved ? 'true' : 'false') + '">' + (saved ? '★' : '☆') + ' ' + esc(t('fcSave')) + '</button>';
  }
  function setVocMode(mode) {
    var next = (mode === 'flash') ? 'flash' : 'list';
    if (next !== 'flash' && vocFlashAuto) stopVocFlashAuto();
    state.vocMode = next;
    $$('[data-voc-mode]').forEach(function (b) {
      var on = b.getAttribute('data-voc-mode') === state.vocMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderVocab();
  }
  function flipVocFlash() {
    var el = $('#vocFlash');
    if (!el) return;
    var id = el.getAttribute('data-fc-flip');
    var it = null, arr = vocabData().items;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) { it = arr[i]; break; }
    if (!it) return;
    if (!vocUnlocked(it)) { openPro('vocab'); return; }
    vocFlipped = !vocFlipped;
    el.classList.toggle('is-flipped', vocFlipped);
    el.setAttribute('aria-pressed', vocFlipped ? 'true' : 'false');
  }
  function stepVocFlash(delta) {
    if (vocFlashAuto) stopVocFlashAuto();
    var items = vocFlashItems();
    if (!items.length) return;
    vocFlashIdx = (vocFlashIdx + delta + items.length) % items.length;
    renderVocFlash(items);
  }

  /* ═══════════════ VIBE SLIDER (100) + RIZZ (200) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    var isLab = state.vibeMode === 'lab';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : (isLab ? t('labTitle') : t('vibeTitle'));
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : (isLab ? t('labSub') : t('vibeSub'));
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap'), lw = $('#labWrap');
    if (sw) sw.hidden = isRizz || isLab;
    if (rw) rw.hidden = !isRizz;
    if (lw) lw.hidden = !isLab;
    if (isRizz) renderRizz(); else if (isLab) renderLab(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().cats.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pick(c.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pick(c.name)) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp" lang="zh-Hans">' + esc(L.zh) + '</div>' +
      '<div class="phonetic" lang="zh-Latn-pinyin">' + esc(L.pinyin) + '</div>' +
      '<div class="meaning">' + esc(pick(L.t)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p>' + esc(pick(L.note)) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-soft srs-act' + (srsHas(srsKey('vibe', it.id)) ? ' is-on' : '') + '" type="button" data-srs-add="vibe:' + esc(it.id) + '">' + esc(t('revAdd')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pick(c.name) : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene">' + esc(pick(it.scene)) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pick(g.name)) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pick(g.name)) + '</b><small>' + esc(pick(g.desc)) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pick(g.name) : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp" lang="zh-Hans">' + esc(it.zh) + '</div>' +
          '<div class="phonetic" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning">' + esc(pick(it.t)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.zh) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '🔤', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'pinyin' },
    { id: 'lv2', n: 2, icon: '🍜', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'pay' },
    { id: 'lv3', n: 3, icon: '🚕', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🧋', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'tw' },
    { id: 'lv5', n: 5, icon: '📚', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(items, cat) {
    var qs = [];
    var picks = sample(items, QN);
    picks.forEach(function (it, i) {
      var others = sample(items.filter(function (x) { return x.id !== it.id; }), 3);
      if (i % 2 === 0) {
        var opts = shuffle([it.hanzi].concat(others.map(function (x) { return x.hanzi; })));
        qs.push({
          big: '', bigSub: '', bigLang: '',
          prompt: t('quizPromptPhrase'),
          promptSub: '「' + pick(it.t) + '」 · ' + (cat ? cat.icon + ' ' + pick(cat.name) : ''),
          options: opts.map(function (o) {
            var src = o === it.hanzi ? it : items.filter(function (x) { return x.hanzi === o; })[0];
            return { main: o, sub: src ? src.pinyin : '', lang: 'zh-Hans' };
          }),
          correct: opts.indexOf(it.hanzi),
          explain: it.hanzi + ' (' + it.pinyin + ') = ' + pick(it.t)
        });
      } else {
        var mOpts = shuffle([pick(it.t)].concat(others.map(function (x) { return pick(x.t); })));
        qs.push({
          big: it.hanzi, bigSub: it.pinyin, bigLang: 'zh-Hans',
          prompt: t('quizPromptMeaning'), promptSub: cat ? cat.icon + ' ' + pick(cat.name) : '',
          options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
          correct: mOpts.indexOf(pick(it.t)),
          explain: it.hanzi + ' (' + it.pinyin + ') = ' + pick(it.t)
        });
      }
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'pinyin') {
      var syls = pinyinData().syllables;
      var picks = sample(syls, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var tOpts = [t('tone1'), t('tone2'), t('tone3'), t('tone4')];
          qs.push({
            big: it.pinyin, bigSub: it.hanzi, bigLang: 'zh-Latn-pinyin',
            prompt: t('quizPromptTone'), promptSub: '',
            options: tOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: Math.max(0, Math.min(3, it.tone - 1)),
            explain: it.pinyin + ' · ' + it.word + ' (' + it.wordPinyin + ') = ' + pick(it.meaning) + ' · ' + toneLabel(it.tone)
          });
        } else {
          var others = sample(syls.filter(function (x) { return x.id !== it.id && pick(x.meaning) !== pick(it.meaning); }), 3);
          var mOpts = shuffle([pick(it.meaning)].concat(others.map(function (x) { return pick(x.meaning); })));
          qs.push({
            big: it.pinyin, bigSub: it.hanzi, bigLang: 'zh-Latn-pinyin',
            prompt: t('quizPromptPinyin'), promptSub: toneLabel(it.tone),
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(pick(it.meaning)),
            explain: it.pinyin + ' (' + it.hanzi + ') = ' + pick(it.meaning)
          });
        }
      });
      return qs;
    }
    if (kind === 'pay' || kind === 'travel') {
      var catIds = kind === 'pay' ? ['food', 'shop'] : ['taxi', 'hotel'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      var p2 = sample(pool, QN);
      p2.forEach(function (it, i) {
        var cat = survCat(it.cat);
        var others = sample(pool.filter(function (x) { return x.id !== it.id; }), 3);
        if (i % 2 === 0) {
          var opts = shuffle([it.hanzi].concat(others.map(function (x) { return x.hanzi; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: t('quizPromptPhrase'),
            promptSub: '「' + pick(it.t) + '」 · ' + (cat ? cat.icon + ' ' + pick(cat.name) : ''),
            options: opts.map(function (o) {
              var src = o === it.hanzi ? it : pool.filter(function (x) { return x.hanzi === o; })[0];
              return { main: o, sub: src ? src.pinyin : '', lang: 'zh-Hans' };
            }),
            correct: opts.indexOf(it.hanzi),
            explain: it.hanzi + ' (' + it.pinyin + ') = ' + pick(it.t)
          });
        } else {
          var mOpts = shuffle([pick(it.t)].concat(others.map(function (x) { return pick(x.t); })));
          qs.push({
            big: it.hanzi, bigSub: it.pinyin, bigLang: 'zh-Hans',
            prompt: t('quizPromptMeaning'), promptSub: cat ? cat.icon + ' ' + pick(cat.name) : '',
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(pick(it.t)),
            explain: it.hanzi + ' (' + it.pinyin + ') = ' + pick(it.t)
          });
        }
      });
      return qs;
    }
    if (kind === 'tw') {
      var dItems = dialectData().items.filter(function (x) { return x.region === 'tw'; });
      var dPicks = sample(dItems, QN);
      dPicks.forEach(function (it) {
        var others = sample(dItems.filter(function (x) { return x.id !== it.id && pick(x.meaning) !== pick(it.meaning); }), 3);
        var mOpts = shuffle([pick(it.meaning)].concat(others.map(function (x) { return pick(x.meaning); })));
        qs.push({
          big: it.b.hanzi, bigSub: it.b.pinyin, bigLang: 'zh-Hant',
          prompt: t('quizPromptTw'), promptSub: '🧋 ' + regionShort('tw'),
          options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
          correct: mOpts.indexOf(pick(it.meaning)),
          explain: it.b.hanzi + ' (' + it.b.pinyin + ') → ' + it.a.hanzi + ' (' + it.a.pinyin + ') · ' + pick(it.meaning)
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id; }), 3);
        var rOpts = shuffle([it.real.hanzi].concat(others.map(function (x) { return x.real.hanzi; })));
        qs.push({
          big: it.textbook.hanzi, bigSub: it.textbook.pinyin, bigLang: 'zh-Hans',
          prompt: t('quizPromptTextbook'), promptSub: '📖 ' + pick(it.scene),
          options: rOpts.map(function (o) {
            var src = o === it.real.hanzi ? it : aItems.filter(function (x) { return x.real.hanzi === o; })[0];
            return { main: o, sub: src ? src.real.pinyin : '', lang: 'zh-Hans' };
          }),
          correct: rOpts.indexOf(it.real.hanzi),
          explain: it.real.hanzi + ' (' + it.real.pinyin + ') — ' + pick(it.note)
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big" lang="' + esc(q.bigLang || 'zh-Hans') + '">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? '<div class="qz-bigsub" lang="zh-Hans">' + esc(q.bigSub) + '</div>' : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main"' + (o.lang ? ' lang="' + o.lang + '"' : '') + '>' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub" lang="zh-Hans">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p>' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🍜', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇨🇳 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ v2.0 · 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🎧 Hands-free · 🎙️ Voice search · 🎟️ Klook affiliate ═══════════════
     Lazy datasets (loaded the first time a tab or 🔍 Search needs them, never on initial load):
       data-patterns-ext2k.js (window.MALPOP_ZH_PATTERNS_EXT · +2,000 patterns → 3,000)
       data-business-140.js (window.MALPOP_ZH_BUSINESS · 140 lines · 20 SAMPLE)
       data-humor-300.js (window.MALPOP_ZH_HUMOR · 300 lines · 30 SAMPLE)
       data-literal-200.js (window.MALPOP_ZH_LITERAL · 200 pairs · 20 SAMPLE)
     data-rizz-200.js (window.MALPOP_ZH_RIZZ_PACKS · +170 lines → Love & Rizz 200) is loaded eagerly. */
  var PAT_EXT_TOTAL = 2000;
  /* v2.2 · lazy core packs — fallback totals until the chunk arrives */
  var VOC_PACK5_TOTAL = 1000, VOC_PACK5_SAMPLE = 50;
  /* v2.3 · Vocab Ext 1k (+1,000 → 5,000) lazy chunk fallback totals */
  var VOC_EXT1_TOTAL = 1000, VOC_EXT1_SAMPLE = 50;
  /* v2.4 · Vocab Ext 2k (+1,000 → 6,000 · 10 new categories) + Survival Pack 5 (+1,000 → 2,000 · 10 new categories) lazy chunk fallback totals */
  var VOC_EXT2_TOTAL = 1000, VOC_EXT2_SAMPLE = 50;
  /* v2.5 · Vocab Ext 3k (+1,000 → 7,000 · 10 new categories) + Survival Pack 6 (+1,000 → 3,000 · 10 new categories) + Patterns Ext 3 (+1,000 → 4,000 · 10 new categories) lazy chunk fallback totals */
  var VOC_EXT3_TOTAL = 1000, VOC_EXT3_SAMPLE = 50;
  var SURV_PACK4_TOTAL = 600, SURV_PACK4_SAMPLE = 0;
  var SURV_PACK5_TOTAL = 1000, SURV_PACK5_SAMPLE = 50;
  var SURV_PACK6_TOTAL = 1000, SURV_PACK6_SAMPLE = 50;
  var PAT_EXT3_TOTAL = 1000;
  var vocPackLoading = false, vocPackWaiters = [];
  var vocExtLoading = false, vocExtWaiters = [];
  var vocExt2Loading = false, vocExt2Waiters = [];
  var vocExt3Loading = false, vocExt3Waiters = [];
  var survPackLoading = false, survPackWaiters = [];
  var survPack5Loading = false, survPack5Waiters = [];
  var survPack6Loading = false, survPack6Waiters = [];
  var patExt3Loading = false, patExt3Waiters = [];
  function vocabPack5Loaded() {
    var ps = window.MALPOP_ZH_VOCAB_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'pack5-1000') return true;
    return false;
  }
  function vocabExt1Loaded() {
    var ps = window.MALPOP_ZH_VOCAB_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'ext1-1000') return true;
    return false;
  }
  function vocabExt2Loaded() {
    var ps = window.MALPOP_ZH_VOCAB_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'ext2-1000') return true;
    return false;
  }
  function survPack4Loaded() {
    var ps = window.MALPOP_ZH_SURVIVAL_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'pack4-600') return true;
    return false;
  }
  function vocabExt3Loaded() {
    var ps = window.MALPOP_ZH_VOCAB_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'ext3-1000') return true;
    return false;
  }
  function survPack5Loaded() {
    var ps = window.MALPOP_ZH_SURVIVAL_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'pack5-1000') return true;
    return false;
  }
  function survPack6Loaded() {
    var ps = window.MALPOP_ZH_SURVIVAL_PACKS || [];
    for (var i = 0; i < ps.length; i++) if (ps[i] && ps[i].packId === 'pack6-1000') return true;
    return false;
  }
  var KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH';
  var BZ = null, HM = null, LT = null, GL = null;
  var bizReady = false, bizLoading = false, bizWaiters = [];
  var humReady = false, humLoading = false, humWaiters = [];
  var litReady = false, litLoading = false, litWaiters = [];
  var glueReady = false, glueLoading = false, glueWaiters = [];
  var GLUE_CATS = ['connector', 'adverb', 'particle', 'filler', 'pair'];
  var patExtLoading = false, patExtWaiters = [];
  var BIZ_CATS = ['email', 'meeting', 'schedule', 'negotiation', 'titles'];
  var BIZ_ICONS = { email: '✉️', meeting: '📊', schedule: '📅', negotiation: '🤝', titles: '👔' };
  var HUM_CATS = ['softno', 'irony', 'banter', 'kuuki', 'idiom', 'social'];
  var HUM_ICONS = { softno: '🙅', irony: '🙃', banter: '😂', kuuki: '👀', idiom: '💬', social: '🍻' };
  var LIT_CATS = ['grammar', 'honorific', 'wordorder', 'vocab', 'idiom'];
  var LIT_ICONS = { grammar: '🧩', honorific: '🎩', wordorder: '🔀', vocab: '📝', idiom: '💬' };
  var GLUE_ICONS = { connector: '🔗', adverb: '✨', particle: '🏷️', filler: '🗣️', pair: '⚖️' };
  var bizFilter = 'all', humFilter = 'all', litFilter = 'all', glueFilter = 'all';
  var PARITY_PAGE = 12;
  var PAT_PAGE = 12;
  var bizShown = PARITY_PAGE, humShown = PARITY_PAGE, litShown = PARITY_PAGE, glueShown = PARITY_PAGE;

  function gsInvalidate() {
    gsCache = null;
    var m = $('#gSearchModal');
    if (m && !m.hidden && state.gsQuery) gsRender();
  }
  function loadLazyScript(src, onload, onerror) {
    var sc = document.createElement('script');
    sc.src = src; sc.async = true; sc.onload = onload; sc.onerror = onerror;
    document.head.appendChild(sc);
  }
  function ensurePatExt(cb) {
    if (window.MALPOP_ZH_PATTERNS_EXT && window.MALPOP_ZH_PATTERNS_EXT.items) { ensurePatExt3(cb); return; }
    if (cb) patExtWaiters.push(cb);
    if (patExtLoading) return;
    patExtLoading = true;
    loadLazyScript('data-patterns-ext2k.js', function () {
      patExtLoading = false; patCache = null;
      /* v2.5 · chain the +1,000 extension 3 (data-patterns-ext3k.js) right after ext2 → 4,000 total */
      ensurePatExt3(function () {
        var ws = patExtWaiters; patExtWaiters = [];
        ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[pat-ext]', e); } });
        gsInvalidate();
        document.dispatchEvent(new Event('malpop:pat-ext-ready'));
      });
    }, function () { patExtLoading = false; console.error('MalPop Chinese: data-patterns-ext2k.js failed to load'); });
  }
  /* v2.5 · lazy Core Patterns Ext 3 (+1,000 patterns · 10 NEW categories × 100 → 4,000 total) */
  function ensurePatExt3(cb) {
    if (window.MALPOP_ZH_PATTERNS_EXT3 && window.MALPOP_ZH_PATTERNS_EXT3.items) { if (cb) cb(); return; }
    if (cb) patExt3Waiters.push(cb);
    if (patExt3Loading) return;
    patExt3Loading = true;
    loadLazyScript('data-patterns-ext3k.js', function () {
      patExt3Loading = false; patCache = null;
      try { applyStaticI18n(); } catch (e) {}
      var ws = patExt3Waiters; patExt3Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[pat-ext3]', e); } });
      gsInvalidate();
      document.dispatchEvent(new Event('malpop:pat-ext3-ready'));
    }, function () { patExt3Loading = false; console.error('MalPop Chinese: data-patterns-ext3k.js failed to load'); });
  }
  function ensureBusiness(cb) {
    if (bizReady) { if (cb) cb(); return; }
    if (cb) bizWaiters.push(cb);
    if (bizLoading) return;
    bizLoading = true;
    loadLazyScript('data-business-140.js', function () {
      bizLoading = false; BZ = window.MALPOP_ZH_BUSINESS; bizReady = true;
      var ws = bizWaiters; bizWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[business]', e); } });
      gsInvalidate();
      document.dispatchEvent(new Event('malpop:business-ready'));
    }, function () { bizLoading = false; console.error('MalPop Chinese: data-business-140.js failed to load'); });
  }
  function ensureHumor(cb) {
    if (humReady) { if (cb) cb(); return; }
    if (cb) humWaiters.push(cb);
    if (humLoading) return;
    humLoading = true;
    loadLazyScript('data-humor-300.js', function () {
      humLoading = false; HM = window.MALPOP_ZH_HUMOR; humReady = true;
      var ws = humWaiters; humWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[humor]', e); } });
      gsInvalidate();
      document.dispatchEvent(new Event('malpop:humor-ready'));
    }, function () { humLoading = false; console.error('MalPop Chinese: data-humor-300.js failed to load'); });
  }
  function ensureLiteral(cb) {
    if (litReady) { if (cb) cb(); return; }
    if (cb) litWaiters.push(cb);
    if (litLoading) return;
    litLoading = true;
    loadLazyScript('data-literal-200.js', function () {
      litLoading = false; LT = window.MALPOP_ZH_LITERAL; litReady = true;
      var ws = litWaiters; litWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[literal]', e); } });
      gsInvalidate();
      document.dispatchEvent(new Event('malpop:literal-ready'));
    }, function () { litLoading = false; console.error('MalPop Chinese: data-literal-200.js failed to load'); });
  }
  function ensureConnectors(cb) {
    if (glueReady) { if (cb) cb(); return; }
    if (cb) glueWaiters.push(cb);
    if (glueLoading) return;
    glueLoading = true;
    loadLazyScript('data-connectors-100.js', function () {
      /* v2.2 · Glue Words 100 → 300: then load the +200 pack (data-connectors-pack2.js) */
      loadLazyScript('data-connectors-pack2.js', function () {
        glueLoading = false; GL = window.MALPOP_ZH_CONNECTORS; glueReady = true;
        var ws = glueWaiters; glueWaiters = [];
        ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[connectors]', e); } });
        gsInvalidate();
        document.dispatchEvent(new Event('malpop:connectors-ready'));
      }, function () { glueLoading = false; console.error('MalPop Chinese: data-connectors-pack2.js failed to load'); });
    }, function () { glueLoading = false; console.error('MalPop Chinese: data-connectors-100.js failed to load'); });
  }
  /* ── v2.2 · lazy core packs: 📚 Vocab pack 5 (+1,000 → 4,000) · 🧳 Survival pack 4 (+600 → 1,000) ── */
  function ensureVocabExt1(cb) {
    if (vocabExt1Loaded()) { ensureVocabExt2(cb); return; }
    if (cb) vocExtWaiters.push(cb);
    if (vocExtLoading) return;
    vocExtLoading = true;
    loadLazyScript('data-vocab-ext1k.js', function () {
      vocExtLoading = false; vocCache = null;
      /* v2.4 · chain the +1,000 new-theme extension (data-vocab-ext2k.js) right after ext1 → 6,000 total */
      ensureVocabExt2(function () {
        var ws = vocExtWaiters; vocExtWaiters = [];
        ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext1k]', e); } });
        gsInvalidate();
        document.dispatchEvent(new Event('malpop:vocab-ext1k-ready'));
      });
    }, function () {
      vocExtLoading = false; console.error('MalPop Chinese: data-vocab-ext1k.js failed to load');
      var ws = vocExtWaiters; vocExtWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
      var wp = vocPackWaiters; vocPackWaiters = [];
      wp.forEach(function (fn) { try { fn(); } catch (e) {} });
    });
  }
  /* v2.4 · lazy Vocab Ext 2k (+1,000 words · 10 NEW categories × 100 → 6,000 total) */
  function ensureVocabExt2(cb) {
    if (vocabExt2Loaded()) { ensureVocabExt3(cb); return; }
    if (cb) vocExt2Waiters.push(cb);
    if (vocExt2Loading) return;
    vocExt2Loading = true;
    loadLazyScript('data-vocab-ext2k.js', function () {
      vocExt2Loading = false; vocCache = null;
      /* v2.5 · chain the +1,000 extension 3 (data-vocab-ext3k.js) right after ext2 → 7,000 total */
      ensureVocabExt3(function () {
        var ws = vocExt2Waiters; vocExt2Waiters = [];
        ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext2k]', e); } });
        gsInvalidate();
        document.dispatchEvent(new Event('malpop:vocab-ext2k-ready'));
      });
    }, function () {
      vocExt2Loading = false; console.error('MalPop Chinese: data-vocab-ext2k.js failed to load');
      var ws = vocExt2Waiters; vocExt2Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
    });
  }
  /* v2.5 · lazy Vocab Ext 3k (+1,000 words · 10 NEW categories × 100 → 7,000 total) */
  function ensureVocabExt3(cb) {
    if (vocabExt3Loaded()) { if (cb) cb(); return; }
    if (cb) vocExt3Waiters.push(cb);
    if (vocExt3Loading) return;
    vocExt3Loading = true;
    loadLazyScript('data-vocab-ext3k.js', function () {
      vocExt3Loading = false; vocCache = null;
      try { applyStaticI18n(); } catch (e) {}
      var ws = vocExt3Waiters; vocExt3Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext3k]', e); } });
      gsInvalidate();
      document.dispatchEvent(new Event('malpop:vocab-ext3k-ready'));
    }, function () {
      vocExt3Loading = false; console.error('MalPop Chinese: data-vocab-ext3k.js failed to load');
      var ws = vocExt3Waiters; vocExt3Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
    });
  }
  function ensureVocabPack(cb) {
    if (vocabExt3Loaded()) { if (cb) cb(); return; }
    if (cb) vocPackWaiters.push(cb);
    if (vocPackLoading) return;
    vocPackLoading = true;
    function afterPack5() {
      vocPackLoading = false; vocCache = null;
      /* v2.3 · chain the +1,000 extension (data-vocab-ext1k.js) right after pack 5 → 5,000 total */
      ensureVocabExt1(function () {
        var ws = vocPackWaiters; vocPackWaiters = [];
        ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-pack5]', e); } });
        gsInvalidate();
        document.dispatchEvent(new Event('malpop:vocab-pack5-ready'));
      });
    }
    if (vocabPack5Loaded()) { afterPack5(); return; }
    loadLazyScript('data-vocab-pack5.js', afterPack5, function () {
      vocPackLoading = false; console.error('MalPop Chinese: data-vocab-pack5.js failed to load');
      var ws = vocPackWaiters; vocPackWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
    });
  }
  /* v2.4 · lazy Survival Pack 5 (+1,000 phrases · 10 NEW categories × 100 → 2,000 total) */
  function ensureSurvPack5(cb) {
    if (survPack5Loaded()) { ensureSurvPack6(cb); return; }
    if (cb) survPack5Waiters.push(cb);
    if (survPack5Loading) return;
    survPack5Loading = true;
    loadLazyScript('data-survival-pack5.js', function () {
      survPack5Loading = false; survCache = null;
      /* v2.5 · chain Survival Pack 6 (data-survival-pack6.js) right after pack 5 → 3,000 total */
      ensureSurvPack6(function () {
        var ws = survPack5Waiters; survPack5Waiters = [];
        ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[survival-pack5]', e); } });
        gsInvalidate();
        document.dispatchEvent(new Event('malpop:survival-pack5-ready'));
      });
    }, function () {
      survPack5Loading = false; console.error('MalPop Chinese: data-survival-pack5.js failed to load');
      var ws = survPack5Waiters; survPack5Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
    });
  }
  /* v2.5 · lazy Survival Pack 6 (+1,000 phrases · 10 NEW categories × 100 → 3,000 total) */
  function ensureSurvPack6(cb) {
    if (survPack6Loaded()) { if (cb) cb(); return; }
    if (cb) survPack6Waiters.push(cb);
    if (survPack6Loading) return;
    survPack6Loading = true;
    loadLazyScript('data-survival-pack6.js', function () {
      survPack6Loading = false; survCache = null;
      try { applyStaticI18n(); } catch (e) {}
      var ws = survPack6Waiters; survPack6Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[survival-pack6]', e); } });
      gsInvalidate();
      document.dispatchEvent(new Event('malpop:survival-pack6-ready'));
    }, function () {
      survPack6Loading = false; console.error('MalPop Chinese: data-survival-pack6.js failed to load');
      var ws = survPack6Waiters; survPack6Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
    });
  }
  function ensureSurvivalPack(cb) {
    if (survPack6Loaded()) { if (cb) cb(); return; }
    if (cb) survPackWaiters.push(cb);
    if (survPackLoading) return;
    survPackLoading = true;
    function afterPack4() {
      ensureSurvPack5(function () {
        survPackLoading = false;
        var ws = survPackWaiters; survPackWaiters = [];
        ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[survival-pack4]', e); } });
        gsInvalidate();
        document.dispatchEvent(new Event('malpop:survival-pack4-ready'));
      });
    }
    if (survPack4Loaded()) { afterPack4(); return; }
    loadLazyScript('data-survival-pack4.js', function () { survCache = null; afterPack4(); }, function () {
      survPackLoading = false; console.error('MalPop Chinese: data-survival-pack4.js failed to load');
      var ws = survPackWaiters; survPackWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
    });
  }

  /* ── 🔖 Bookmarks (this browser only · localStorage malpop_zh_bookmarks_v1) ── */
  var bmSet = null;
  function readBookmarks() {
    if (bmSet) return bmSet;
    var arr = [];
    try { arr = JSON.parse(store.get(LS.bm) || '[]') || []; } catch (e) { arr = []; }
    if (!Array.isArray(arr)) arr = [];
    bmSet = {};
    arr.forEach(function (k) { if (typeof k === 'string' && k) bmSet[k] = true; });
    return bmSet;
  }
  function saveBookmarks() { store.set(LS.bm, JSON.stringify(Object.keys(readBookmarks()))); }
  function bmHas(key) { return !!readBookmarks()[key]; }
  function refreshBmButtons() {
    $$('[data-bm]').forEach(function (b) {
      var on = bmHas(b.getAttribute('data-bm'));
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('pBmOn') : t('pBmAdd');
    });
  }
  function toggleBookmark(key) {
    var s = readBookmarks();
    if (s[key]) { delete s[key]; saveBookmarks(); refreshBmButtons(); showToast(t('pBmToastOff')); return false; }
    s[key] = true; saveBookmarks(); refreshBmButtons(); showToast(t('pBmToast')); questStep('save'); return true;
  }

  function bizList() { return (BZ && BZ.items) ? BZ.items : []; }
  function humList() { return (HM && HM.items) ? HM.items : []; }
  function litList() { return (LT && LT.items) ? LT.items : []; }
  function glueList() {
    var out = (GL && GL.items) ? GL.items.slice() : [];
    /* v2.2 · Glue Words 100 → 300: +200 pack (data-connectors-pack2.js) */
    var p2 = window.MALPOP_ZH_CONNECTORS_PACK2;
    if (p2 && p2.items) p2.items.forEach(function (it) { out.push(it); });
    return out;
  }
  function bizCatLabel(cid) { return (BIZ_ICONS[cid] || '💼') + ' ' + t('bizCat_' + cid); }
  function humCatLabel(cid) { return (HUM_ICONS[cid] || '😂') + ' ' + t('humCat_' + cid); }
  function litCatLabel(cid) { return (LIT_ICONS[cid] || '🔄') + ' ' + t('litCat_' + cid); }
  function glueCatLabel(cid) { return (GLUE_ICONS[cid] || '🔗') + ' ' + t('glueCat_' + cid); }
  function parityCount(tplKey, n) { return String(t(tplKey) || '{n}').replace('{n}', n); }
  function parityNum(it) { return '#' + String(it.id || '').split('-')[1]; }
  function parityProNoteHTML(reason, tKey, sKey) {
    return '<button class="tone-pro-btn parity-pro-btn" type="button" data-pro-open="' + esc(reason) + '">' +
      '<span class="tpb-ico" aria-hidden="true">👑</span>' +
      '<span class="tpb-txt"><b>' + esc(t(tKey)) + '</b><small>' + esc(t(sKey)) + '</small></span>' +
      '<span class="lock-arrow" aria-hidden="true">›</span>' +
    '</button>';
  }
  function parityActsHTML(zh, key) {
    var on = bmHas(key);
    var p = String(key).split(':');
    return '<div class="actions parity-acts">' +
      '<button class="act act-primary parity-listen" type="button" data-speak="' + esc(zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">' + esc(t('pListen')) + '</button>' +
      '<button class="act act-soft parity-slow" type="button" data-speak="' + esc(zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">' + esc(t('pSlow')) + '</button>' +
      '<button class="act act-soft parity-loop" type="button" data-loop3="' + esc(zh) + '" aria-label="' + esc(t('pLoopAria')) + '">' + esc(t('pLoop')) + '</button>' +
      '<button class="act parity-bm' + (on ? ' is-on' : '') + '" type="button" data-bm="' + esc(key) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('pBmAria')) + '">' + esc(on ? t('pBmOn') : t('pBmAdd')) + '</button>' +
      srsBtnHtml(p[0], p[1]) +
    '</div>';
  }

  /* ── 💼 Business Chinese 140 ── */
  function bizFiltered() { return bizList().filter(function (it) { return bizFilter === 'all' || it.cat === bizFilter; }); }
  function bizPillsHTML() {
    var list = bizList();
    var html = '<button class="pill' + (bizFilter === 'all' ? ' is-active' : '') + '" type="button" data-biz-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    BIZ_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (bizFilter === cid ? ' is-active' : '') + '" type="button" data-biz-cat="' + cid + '">' + esc(bizCatLabel(cid)) + ' · ' + n + '</button>';
    });
    return html;
  }
  function bizCardHTML(it) {
    var unlocked = it.tier === 'sample' || isPro();
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(bizCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="pc-sample parity-sample">' + esc(t('pSample')) + '</span>' : '') : '<span class="pro-badge">👑 PRO</span>') +
    '</div>';
    if (!unlocked) {
      return '<article class="card parity-card biz-card is-locked" data-biz-id="' + esc(it.id) + '" data-pro-open="business" role="button" tabindex="0" aria-label="' + esc(it.zh + ' — ' + t('bizLockAria')) + '">' +
        top +
        '<h3 class="parity-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.zh) + '</h3>' +
        '<p class="parity-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.pinyin) + '</p>' +
        '<p class="parity-en" lang="en" translate="no">' + esc(it.en) + '</p>' +
        '<button class="lock-row" type="button" data-pro-open="business"><span>' + esc(t('bizLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    return '<article class="card parity-card biz-card" data-biz-id="' + esc(it.id) + '">' +
      top +
      '<h3 class="parity-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.zh) + '</h3>' +
      '<p class="parity-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.pinyin) + '</p>' +
      '<p class="parity-en" lang="en" translate="no">' + esc(it.en) + '</p>' +
      '<div class="tip-box parity-tip"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p lang="en" translate="no">' + esc(it.tip) + '</p></div>' +
      parityActsHTML(it.zh, 'business:' + it.id) +
    '</article>';
  }
  function renderBusiness() {
    if (!bizReady) return;
    var items = bizFiltered();
    var list = $('#bizList'); if (!list) return;
    var host = $('#bizPills'); if (host) host.innerHTML = bizPillsHTML();
    var cnt = $('#bizCount'); if (cnt) cnt.textContent = parityCount('bizCountTpl', items.length);
    var hint = $('#bizMetaHint'); if (hint) hint.textContent = isPro() ? t('bizMetaPro') : t('bizMetaHint');
    var dn = $('#bizDataNote'); if (dn) dn.hidden = (state.lang === 'en');
    var pn = $('#bizProNote');
    if (pn) { if (isPro()) { pn.hidden = true; pn.innerHTML = ''; } else { pn.hidden = false; pn.innerHTML = parityProNoteHTML('business', 'bizProNoteT', 'bizProNoteS'); } }
    var show = items.slice(0, bizShown);
    list.innerHTML = show.map(bizCardHTML).join('');
    var more = $('#bizMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
    var em = $('#bizEmpty'); if (em) em.hidden = items.length > 0;
  }

  /* ── 😂 Humor & Hidden Meaning 300 ── */
  function humFiltered() { return humList().filter(function (it) { return humFilter === 'all' || it.cat === humFilter; }); }
  function humPillsHTML() {
    var list = humList();
    var html = '<button class="pill' + (humFilter === 'all' ? ' is-active' : '') + '" type="button" data-hum-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    HUM_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (humFilter === cid ? ' is-active' : '') + '" type="button" data-hum-cat="' + cid + '">' + esc(humCatLabel(cid)) + ' · ' + n + '</button>';
    });
    return html;
  }
  function humCardHTML(it) {
    var unlocked = it.tier === 'sample' || isPro();
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(humCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="pc-sample parity-sample">' + esc(t('pSample')) + '</span>' : '') : '<span class="pro-badge">👑 PRO</span>') +
    '</div>';
    var head = '<h3 class="parity-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.zh) + '</h3>' +
      '<p class="parity-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.pinyin) + '</p>';
    var surface = '<div class="hm-box hm-surface"><span class="hm-tag">' + esc(t('humSurfaceTag')) + '</span><p lang="en" translate="no">' + esc(it.literal) + '</p></div>';
    if (!unlocked) {
      return '<article class="card parity-card hum-card is-locked" data-hum-id="' + esc(it.id) + '" data-pro-open="humor" role="button" tabindex="0" aria-label="' + esc(it.zh + ' — ' + t('humLockAria')) + '">' +
        top + head + surface +
        '<div class="hm-box hm-real is-blurred" aria-hidden="true"><span class="hm-tag">' + esc(t('humRealTag')) + '</span><p lang="en" translate="no">' + esc(it.en) + '</p></div>' +
        '<button class="lock-row" type="button" data-pro-open="humor"><span>' + esc(t('humLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    return '<article class="card parity-card hum-card" data-hum-id="' + esc(it.id) + '">' +
      top + head + surface +
      '<div class="hm-box hm-real"><span class="hm-tag">' + esc(t('humRealTag')) + '</span><p lang="en" translate="no">' + esc(it.en) + '</p></div>' +
      '<div class="hm-box hm-nunchi"><span class="hm-tag">' + esc(t('humNunchiTag')) + '</span><p lang="en" translate="no">' + esc(it.nunchi) + '</p></div>' +
      parityActsHTML(it.zh, 'humor:' + it.id) +
    '</article>';
  }
  function renderHumor() {
    if (!humReady) return;
    var items = humFiltered();
    var list = $('#humList'); if (!list) return;
    var host = $('#humPills'); if (host) host.innerHTML = humPillsHTML();
    var cnt = $('#humCount'); if (cnt) cnt.textContent = parityCount('humCountTpl', items.length);
    var hint = $('#humMetaHint'); if (hint) hint.textContent = isPro() ? t('humMetaPro') : t('humMetaHint');
    var dn = $('#humDataNote'); if (dn) dn.hidden = (state.lang === 'en');
    var pn = $('#humProNote');
    if (pn) { if (isPro()) { pn.hidden = true; pn.innerHTML = ''; } else { pn.hidden = false; pn.innerHTML = parityProNoteHTML('humor', 'humProNoteT', 'humProNoteS'); } }
    var show = items.slice(0, humShown);
    list.innerHTML = show.map(humCardHTML).join('');
    var more = $('#humMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
    var em = $('#humEmpty'); if (em) em.hidden = items.length > 0;
  }

  /* ── 🔄 Literal vs Natural 200 ── */
  function litFiltered() { return litList().filter(function (it) { return litFilter === 'all' || it.cat === litFilter; }); }
  function litPillsHTML() {
    var list = litList();
    var html = '<button class="pill' + (litFilter === 'all' ? ' is-active' : '') + '" type="button" data-lit-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    LIT_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (litFilter === cid ? ' is-active' : '') + '" type="button" data-lit-cat="' + cid + '">' + esc(litCatLabel(cid)) + ' · ' + n + '</button>';
    });
    return html;
  }
  function litCardHTML(it) {
    var unlocked = it.tier === 'sample' || isPro();
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(litCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="pc-sample parity-sample">' + esc(t('pSample')) + '</span>' : '') : '<span class="pro-badge">👑 PRO</span>') +
    '</div>';
    var wrong = '<div class="lit-row lit-wrong"><span class="lit-tag">' + esc(t('litWrongTag')) + '</span>' +
      '<p class="lit-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.wrong) + '</p>' +
      '<p class="lit-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.wrongPinyin) + '</p></div>';
    if (!unlocked) {
      return '<article class="card parity-card lit-card is-locked" data-lit-id="' + esc(it.id) + '" data-pro-open="literal" role="button" tabindex="0" aria-label="' + esc(it.wrong + ' — ' + t('litLockAria')) + '">' +
        top + wrong +
        '<div class="lit-row lit-right is-blurred" aria-hidden="true"><span class="lit-tag">' + esc(t('litRightTag')) + '</span>' +
          '<p class="lit-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.zh) + '</p>' +
          '<p class="lit-en" lang="en" translate="no">' + esc(it.en) + '</p></div>' +
        '<button class="lock-row" type="button" data-pro-open="literal"><span>' + esc(t('litLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    return '<article class="card parity-card lit-card" data-lit-id="' + esc(it.id) + '">' +
      top + wrong +
      '<div class="lit-arrow" aria-hidden="true">↓</div>' +
      '<div class="lit-row lit-right"><span class="lit-tag">' + esc(t('litRightTag')) + '</span>' +
        '<p class="lit-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.zh) + '</p>' +
        '<p class="lit-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.pinyin) + '</p>' +
        '<p class="lit-en" lang="en" translate="no">' + esc(it.en) + '</p></div>' +
      '<div class="tip-box parity-tip"><span class="tip-tag">' + esc(t('litWhyTag')) + '</span><p lang="en" translate="no">' + esc(it.why) + '</p></div>' +
      parityActsHTML(it.zh, 'literal:' + it.id) +
    '</article>';
  }
  function renderLiteral() {
    if (!litReady) return;
    var items = litFiltered();
    var list = $('#litList'); if (!list) return;
    var host = $('#litPills'); if (host) host.innerHTML = litPillsHTML();
    var cnt = $('#litCount'); if (cnt) cnt.textContent = parityCount('litCountTpl', items.length);
    var hint = $('#litMetaHint'); if (hint) hint.textContent = isPro() ? t('litMetaPro') : t('litMetaHint');
    var dn = $('#litDataNote'); if (dn) dn.hidden = (state.lang === 'en');
    var pn = $('#litProNote');
    if (pn) { if (isPro()) { pn.hidden = true; pn.innerHTML = ''; } else { pn.hidden = false; pn.innerHTML = parityProNoteHTML('literal', 'litProNoteT', 'litProNoteS'); } }
    var show = items.slice(0, litShown);
    list.innerHTML = show.map(litCardHTML).join('');
    var more = $('#litMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
    var em = $('#litEmpty'); if (em) em.hidden = items.length > 0;
  }

  /* ── 🔗 Glue Words 100 — connectors · adverbs · particles · fillers · casual ↔ polite pairs ──
     Data: data-connectors-100.js (window.MALPOP_ZH_CONNECTORS) — lazy-loaded the first time the 🔗 tab, 🔍 Search or 🎧 Hands-Free needs it. */
  function glueFiltered() { return glueList().filter(function (it) { return glueFilter === 'all' || it.cat === glueFilter; }); }
  function gluePillsHTML() {
    var list = glueList();
    var html = '<button class="pill' + (glueFilter === 'all' ? ' is-active' : '') + '" type="button" data-glue-cat="all">' + esc(fmt('survAll', { n: list.length })) + '</button>';
    GLUE_CATS.forEach(function (cid) {
      var n = 0; for (var i = 0; i < list.length; i++) if (list[i].cat === cid) n++;
      html += '<button class="pill' + (glueFilter === cid ? ' is-active' : '') + '" type="button" data-glue-cat="' + cid + '">' + esc(glueCatLabel(cid)) + ' · ' + n + '</button>';
    });
    return html;
  }
  function glueCardHTML(it) {
    var unlocked = it.tier === 'sample' || isPro();
    var isPair = it.cat === 'pair';
    var top = '<div class="card-top">' +
      '<span class="chip pat-num">' + esc(parityNum(it)) + '</span>' +
      '<span class="chip sit-chip">' + esc(glueCatLabel(it.cat)) + '</span>' +
      (unlocked ? (it.tier === 'sample' && !isPro() ? '<span class="pc-sample parity-sample">' + esc(t('pSample')) + '</span>' : '') : '<span class="pro-badge">👑 PRO</span>') +
    '</div>';
    var head;
    if (isPair) {
      head = '<div class="glue-pair">' +
        '<div class="glue-pair-row glue-pair-casual"><span class="glue-pair-tag">' + esc(t('glueCasualTag')) + '</span>' +
          '<b class="glue-pair-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.zh) + '</b>' +
          '<span class="glue-pair-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.pinyin) + '</span></div>' +
        '<div class="glue-pair-arrow" aria-hidden="true">↔</div>' +
        '<div class="glue-pair-row glue-pair-polite"><span class="glue-pair-tag">' + esc(t('gluePoliteTag')) + '</span>' +
          '<b class="glue-pair-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.polite) + '</b>' +
          '<span class="glue-pair-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.politePinyin) + '</span></div>' +
      '</div>' +
      '<p class="parity-en">' + esc(pick(it.t)) + '</p>';
    } else {
      head = '<h3 class="parity-zh notranslate" lang="zh-Hans" translate="no">' + esc(it.zh) + '</h3>' +
        '<p class="parity-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(it.pinyin) + '</p>' +
        '<p class="parity-en">' + esc(pick(it.t)) + '</p>';
    }
    var easy = '<div class="glue-easy' + (unlocked ? '' : ' is-blurred') + '"' + (unlocked ? '' : ' aria-hidden="true"') + '><span class="hm-tag">' + esc(t('glueEasyTag')) + '</span><p>' + esc(pick(it.easy)) + '</p></div>';
    if (!unlocked) {
      return '<article class="card parity-card glue-card is-locked" data-glue-id="' + esc(it.id) + '" data-pro-open="connectors" role="button" tabindex="0" aria-label="' + esc(it.zh + ' — ' + t('glueLockAria')) + '">' +
        top + head + easy +
        '<button class="lock-row" type="button" data-pro-open="connectors"><span>' + esc(t('glueLockAria')) + '</span><span class="lock-arrow" aria-hidden="true">›</span></button>' +
      '</article>';
    }
    var ex = it.ex || {};
    var exHtml = '<div class="glue-ex"><span class="hm-tag">' + esc(t('glueExTag')) + '</span>' +
      '<p class="glue-ex-zh notranslate" lang="zh-Hans" translate="no">' + esc(ex.zh) + '</p>' +
      '<p class="glue-ex-py phonetic notranslate" lang="zh-Latn-pinyin" translate="no">' + esc(ex.pinyin) + '</p>' +
      '<p class="glue-ex-t">' + esc(pick(ex.t)) + '</p></div>';
    return '<article class="card parity-card glue-card" data-glue-id="' + esc(it.id) + '">' + top + head + easy + exHtml +
      parityActsHTML(ex.zh || it.zh, 'connectors:' + it.id) +
    '</article>';
  }
  function renderConnectors() {
    if (!glueReady) return;
    var items = glueFiltered();
    var list = $('#glueList'); if (!list) return;
    var host = $('#gluePills'); if (host) host.innerHTML = gluePillsHTML();
    var cnt = $('#glueCount'); if (cnt) cnt.textContent = parityCount('glueCountTpl', items.length);
    var hint = $('#glueMetaHint'); if (hint) hint.textContent = isPro() ? t('glueMetaPro') : t('glueMetaHint');
    var dn = $('#glueDataNote'); if (dn) dn.hidden = (['en', 'ko', 'es', 'ja'].indexOf(state.lang) !== -1);
    var pn = $('#glueProNote');
    if (pn) { if (isPro()) { pn.hidden = true; pn.innerHTML = ''; } else { pn.hidden = false; pn.innerHTML = parityProNoteHTML('connectors', 'glueProNoteT', 'glueProNoteS'); } }
    var show = items.slice(0, glueShown);
    list.innerHTML = show.map(glueCardHTML).join('');
    var more = $('#glueMore');
    if (more) { var left = items.length - show.length; if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); } else more.hidden = true; }
    var em = $('#glueEmpty'); if (em) em.hidden = items.length > 0;
  }

  /* ── 🎧 Hands-free continuous listening (zero-cost TTS · Pro unlimited · non-Pro 3-sentence preview) ──
     Each sentence: Chinese 1.0x → 0.8 s rest → meaning → 0.8 s rest → Chinese 0.8x → next.
     Mini player (fixed, bottom): ⏮ prev · ▶/⏸ play-pause · ⏭ next · speed · ✕ close. */
  var HF_REST = 800;
  var HF_TRIAL = 3;
  var HF_MEAN_LANG = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', es: 'es-ES' };
  var hf = { active: false, playing: false, queue: [], idx: 0, step: 0, token: 0, baseRate: 1, source: '', done: 0, timer: null, ttsOk: null };

  function hfSupported() { return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function'; }
  function hfRate() { return hf.baseRate; }
  function hfQueueFor(src) {
    var out = [];
    function unlocked(it) { return it.tier === 'sample' || isPro(); }
    if (src === 'patterns') {
      patFiltered().forEach(function (it) {
        if (!unlocked(it)) return;
        var e0 = (it.ex && it.ex[0]) || { h: it.formula, p: it.pinyin, t: it.nuance };
        out.push({ zh: e0.h, py: e0.p, mean: pick(e0.t) || it.formula });
      });
    } else if (src === 'vocab') {
      vocFiltered().forEach(function (it) { if (unlocked(it)) out.push({ zh: it.zh, py: it.pinyin, mean: pick(it.t) }); });
    } else if (src === 'survival') {
      survFiltered().forEach(function (it) { if (unlocked(it)) out.push({ zh: it.hanzi, py: it.pinyin, mean: pick(it.t) }); });
    } else if (src === 'business') {
      bizFiltered().forEach(function (it) { if (unlocked(it)) out.push({ zh: it.zh, py: it.pinyin, mean: it.en }); });
    } else if (src === 'humor') {
      humFiltered().forEach(function (it) { if (unlocked(it)) out.push({ zh: it.zh, py: it.pinyin, mean: it.en }); });
    } else if (src === 'literal') {
      litFiltered().forEach(function (it) { if (unlocked(it)) out.push({ zh: it.zh, py: it.pinyin, mean: it.en }); });
    } else if (src === 'connectors') {
      glueFiltered().forEach(function (it) { if (unlocked(it)) out.push({ zh: (it.ex && it.ex.zh) || it.zh, py: (it.ex && it.ex.pinyin) || it.pinyin, mean: pick((it.ex && it.ex.t) || it.t) }); });
    } else if (src === 'rizz') {
      rizzFiltered().forEach(function (it) { if (unlocked(it)) out.push({ zh: it.zh, py: it.pinyin, mean: pick(it.t) }); });
    }
    return out;
  }
  function hfMeanLang() {
    if (state.lang === 'ko') return 'ko-KR';
    if (state.lang === 'ja') return 'ja-JP';
    if (state.lang === 'es') return 'es-ES';
    return 'en-US';
  }
  function hfSpeak(text, rate, lang, onEnd) {
    if (!lang || lang === 'zh-CN') {
      var url = sampleAudioFor(text);
      if (url) {
        var used = playMp3(url, rate || 1, onEnd, function () { hfSpeakTts(text, rate, lang, onEnd); });
        if (used) return 0;
      }
    }
    return hfSpeakTts(text, rate, lang, onEnd);
  }
  function hfSpeakTts(text, rate, lang, onEnd) {
    var done = false;
    function fin() { if (done) return; done = true; onEnd(); }
    try {
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang; u.rate = rate; u.pitch = 1;
      if (lang === 'zh-CN') applyVoice(u, 'zh-CN');
      else if (lang) { var mv = voiceFor(lang); if (mv) u.voice = mv; }
      u.onend = fin; u.onerror = fin;
      window.speechSynthesis.speak(u);
    } catch (e) { window.setTimeout(fin, 80); }
    var est = Math.min(16000, 900 + String(text).length * 240 / Math.max(0.5, rate));
    var fb = window.setTimeout(fin, est);
    return fb;
  }
  function hfClearTimer() { if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = null; } }
  function hfRender() {
    var bar = $('#hfBar'); if (!bar) return;
    bar.hidden = !hf.active;
    document.body.classList.toggle('hf-open', hf.active);
    if (!hf.active) return;
    var it = hf.queue[hf.idx];
    var zhEl = $('#hfZh'), pyEl = $('#hfPy'), meanEl = $('#hfMean'), countEl = $('#hfCount'), stepEl = $('#hfStep');
    if (zhEl) { zhEl.textContent = it ? it.zh : ''; }
    if (pyEl) { pyEl.textContent = it ? it.py : ''; }
    if (meanEl) { meanEl.textContent = it ? (it.mean || '') : ''; }
    if (countEl) countEl.textContent = fmt('hfCount', { i: Math.min(hf.idx + 1, hf.queue.length), n: hf.queue.length });
    if (stepEl) stepEl.textContent = t(hf.step === 0 ? 'hfStepZh' : hf.step === 1 ? 'hfStepMeaning' : 'hfStepSlow');
    var pb = $('#hfPlay');
    if (pb) { pb.textContent = hf.playing ? '⏸' : '▶'; pb.setAttribute('aria-label', hf.playing ? t('hfPause') : t('hfPlay')); pb.setAttribute('aria-pressed', hf.playing ? 'true' : 'false'); }
    var sp = $('#hfSpeed'); if (sp) sp.textContent = hf.baseRate.toFixed(1) + 'x';
    var trial = $('#hfTrial'); if (trial) { trial.hidden = isPro(); trial.textContent = hf.trialNote || t('hfProNote'); }
    bar.classList.toggle('is-playing', hf.playing);
  }
  function hfStopPlayback(silent) {
    hf.token++;
    hf.playing = false;
    hfClearTimer();
    stopMp3();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    if (!silent) hfRender();
  }
  function hfClose() {
    hfStopPlayback(true);
    hf.active = false; hf.queue = []; hf.idx = 0; hf.step = 0;
    hfRender();
  }
  function hfRunStep() {
    var my = hf.token;
    if (!hf.playing || my !== hf.token) return;
    var it = hf.queue[hf.idx];
    if (!it) { hfClose(); return; }
    hf.step = hf.step % 3;
    hfRender();
    var rest = function (ms) { hf.timer = window.setTimeout(function () { hf.timer = null; if (my === hf.token && hf.playing) hfNextStep(my); }, ms); };
    if (hf.step === 0) {
      hfSpeak(it.zh, hf.baseRate, 'zh-CN', function () { if (my === hf.token) rest(HF_REST); });
      questStep('listen');
    } else if (hf.step === 1) {
      hfSpeak(it.mean || '', 1, hfMeanLang(), function () { if (my === hf.token) rest(HF_REST); });
    } else {
      hfSpeak(it.zh, Math.max(0.5, hf.baseRate * 0.8), 'zh-CN', function () { if (my === hf.token) rest(400); });
    }
  }
  function hfNextStep(my) {
    hf.step++;
    if (hf.step > 2) {
      hf.step = 0;
      hf.done++;
      if (!isPro() && hf.done >= HF_TRIAL) {
        hfStopPlayback(true);
        hf.idx = 0; hf.done = HF_TRIAL;
        hf.trialNote = t('hfTrialEnd');
        showToast(t('hfTrialEnd'));
        hfRender();
        openPro('handsfree');
        return;
      }
      hf.idx++;
      if (hf.idx >= hf.queue.length) {
        if (!isPro()) { hfStopPlayback(true); hf.idx = 0; hfRender(); return; }
        hf.idx = 0;
      }
    }
    hfRunStep();
  }
  function hfPlay() {
    if (!hf.active) return;
    if (!hfSupported()) { showToast(t('hfUnsupported')); return; }
    if (hf.playing) { hfStopPlayback(); return; }
    if (!hf.queue.length) { showToast(t('hfEmpty')); return; }
    if (!isPro() && hf.done >= HF_TRIAL) { hf.done = 0; hf.idx = 0; hf.step = 0; hf.trialNote = ''; }
    hf.token++;
    hf.playing = true;
    stopMp3();
    try { window.speechSynthesis.cancel(); } catch (e) {}
    hfRunStep();
  }
  function hfStart(src) {
    var q = hfQueueFor(src);
    if (!q.length) {
      /* the list may still be on its lazy file (Business · Humor · Natural · Patterns +2,000) — load then start */
      var waiting = (src === 'business' && !bizReady) || (src === 'humor' && !humReady) || (src === 'literal' && !litReady) || (src === 'connectors' && !glueReady) ||
                    (src === 'vocab' && !vocabExt3Loaded()) || (src === 'survival' && !survPack6Loaded()) ||
                    (src === 'patterns' && !(window.MALPOP_ZH_PATTERNS_EXT && window.MALPOP_ZH_PATTERNS_EXT.items && window.MALPOP_ZH_PATTERNS_EXT3 && window.MALPOP_ZH_PATTERNS_EXT3.items));
      if (waiting) {
        var again = function () { hfStart(src); };
        if (src === 'business') ensureBusiness(again);
        else if (src === 'humor') ensureHumor(again);
        else if (src === 'literal') ensureLiteral(again);
        else if (src === 'connectors') ensureConnectors(again);
        else if (src === 'vocab') ensureVocabPack(again);
        else if (src === 'survival') ensureSurvivalPack(again);
        else ensurePatExt(again);
        return;
      }
      showToast(t('hfEmpty')); return;
    }
    hfStopPlayback(true);
    hf.active = true; hf.queue = q; hf.idx = 0; hf.step = 0; hf.done = 0; hf.source = src; hf.trialNote = '';
    hf.trialNote = isPro() ? '' : t('hfProNote');
    hfPlay();
    hfRender();
  }
  function hfPrev() { if (!hf.active) return; hf.idx = (hf.idx - 1 + hf.queue.length) % hf.queue.length; hf.step = 0; if (hf.playing) { hf.token++; stopMp3(); try { window.speechSynthesis.cancel(); } catch (e) {} hfRunStep(); } hfRender(); }
  function hfNext() { if (!hf.active) return; hf.idx = (hf.idx + 1) % hf.queue.length; hf.step = 0; if (hf.playing) { hf.token++; stopMp3(); try { window.speechSynthesis.cancel(); } catch (e) {} hfRunStep(); } hfRender(); }
  function hfCycleSpeed() { hf.baseRate = hf.baseRate === 1 ? 0.8 : hf.baseRate === 0.8 ? 1.2 : 1; hfRender(); }

  /* ── 🎙️ Voice search (Web Speech API · Pro only · 10 UI-language locales) ── */
  var MIC_LOCALE = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', id: 'id-ID', pt: 'pt-BR' };
  var micRec = null, micOn = false;
  function micCtor() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }
  function micSupported() { return !!micCtor(); }
  function micUi() {
    var b = $('#gMicBtn');
    if (b) { var pro = isPro(); b.classList.toggle('is-pro', pro); b.classList.toggle('is-live', micOn && pro); b.setAttribute('aria-pressed', (micOn && pro) ? 'true' : 'false'); }
    var s = $('#gsMicStatus'); if (s) s.hidden = !micOn;
    var inp = $('#gSearchInput'); if (inp) inp.classList.toggle('is-listening', micOn);
  }
  function micStop() {
    micOn = false;
    var r = micRec; micRec = null;
    if (r) { try { r.stop(); } catch (e) {} }
    micUi();
  }
  function micStart() {
    if (!isPro()) { if (micOn) micStop(); openPro('mic'); micUi(); return; }
    if (micOn) { micStop(); return; }
    var SR = micCtor();
    if (!SR) { showToast(t('micUnsupported')); return; }
    try {
      var r = new SR();
      r.lang = MIC_LOCALE[state.lang] || 'en-US';
      r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
      r.onresult = function (ev) {
        var txt = '', final = false;
        for (var i = ev.resultIndex || 0; i < ev.results.length; i++) {
          txt += ev.results[i][0].transcript;
          if (ev.results[i].isFinal) final = true;
        }
        txt = txt.trim();
        var inp = $('#gSearchInput');
        if (inp && txt) { inp.value = txt; state.gsQuery = txt; gsRender(); }
        if (final) { micOn = false; micUi(); if (txt) showToast(t('micDone')); }
      };
      r.onerror = function (ev) {
        var code = ev && ev.error ? ev.error : '';
        micOn = false; micRec = null; micUi();
        showToast(t(code === 'not-allowed' || code === 'service-not-allowed' ? 'micDenied' : 'micError'));
      };
      r.onend = function () { if (micOn) { micOn = false; micRec = null; micUi(); } };
      micRec = r; micOn = true; micUi();
      r.start();
    } catch (e) {
      micOn = false; micRec = null; micUi();
      showToast(t('micUnsupported'));
    }
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['vocab', 'vibe', 'rizz', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'business', 'humor', 'literal', 'connectors'];
  /* v2.1 · every group badge is an i18n key translated in all 10 UI languages (was leaking raw keys gsVocab · gsRizz …) */
  var GS_LABEL = { vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', dialects: 'gsDialects', textbook: 'gsTextbook', places: 'gsPlaces', cfood: 'gsCfood', business: 'seTabBusiness', humor: 'seTabHumor', literal: 'seTabLiteral', connectors: 'gsConnectors' };
  var GS_TAB = { vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', dialects: 'dialects', textbook: 'textbook', places: 'places', cfood: 'cfood', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors' };
  var gsCache = null;
  function gs4(o) { return o ? LANGS.map(function (k) { return o[k] || ''; }).join(' ') : ''; }
  function gsIndex() {
    if (gsCache) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'zh-CN',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.zh, it.pinyin, pick(it.t), it.zh, 'zh-CN',
          gs4(it.t) + ' ' + it.ex.zh + ' ' + it.ex.pinyin + ' ' + gs4(it.ex.t) + ' ' + (c ? gs4(c.name) : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = gs4(it.scene) + ' ' + (c ? gs4(c.name) : '') + ' ' + it.levels.map(function (x) { return x.zh + ' ' + x.pinyin + ' ' + gs4(x.t) + ' ' + gs4(x.note); }).join(' ');
      add('vibe', it.id, L.zh, L.pinyin, pick(L.t), L.zh, 'zh-CN', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.zh, it.pinyin, pick(it.t), it.zh, 'zh-CN', gs4(it.t) + ' ' + gs4(it.tip) + ' ' + (g ? gs4(g.name) : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, p: it.pinyin, t: it.nuance };
      var extra = it.formula + ' ' + it.pinyin + ' ' + gs4(it.slot) + ' ' + gs4(it.nuance) + ' ' + (lv ? gs4(lv.name) : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.p + ' ' + gs4(e.t); }).join(' ');
      add('patterns', it.id, e0.h, e0.p, pick(e0.t), e0.h, 'zh-CN', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.hanzi, it.pinyin, pick(it.t), it.hanzi, 'zh-CN', gs4(it.t) + ' ' + gs4(it.tip) + ' ' + (c ? gs4(c.name) : ''));
    });
    dialectData().items.forEach(function (it) {
      add('dialects', it.id, it.a.hanzi, it.a.pinyin, pick(it.meaning), it.a.hanzi, it.a.lang || 'zh-CN',
          gs4(it.meaning) + ' ' + gs4(it.scene) + ' ' + it.b.hanzi + ' ' + it.b.pinyin + ' ' + gs4(it.note));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real.hanzi, it.real.pinyin, pick(it.meaning), it.real.hanzi, 'zh-CN',
          gs4(it.meaning) + ' ' + gs4(it.scene) + ' ' + it.textbook.hanzi + ' ' + it.textbook.pinyin + ' ' + gs4(it.note));
    });
    placesData().items.forEach(function (it) {
      add('places', it.id, it.zh, it.pinyin, pick(it.name), it.zh, 'zh-CN',
          gs4(it.name) + ' ' + gs4(it.city) + ' ' + gs4(it.sum) + ' ' + gs4(it.tip) + ' ' + it.phrase.zh + ' ' + it.phrase.pinyin + ' ' + gs4(it.phrase.t));
    });
    cfoodData().items.forEach(function (it) {
      add('cfood', it.id, it.zh, it.pinyin, pick(it.name), it.zh, 'zh-CN',
          gs4(it.name) + ' ' + gs4(it.what) + ' ' + gs4(it.tip) + ' ' + it.order.zh + ' ' + it.order.pinyin + ' ' + gs4(it.order.t) + ' ' + it.check.zh + ' ' + it.check.pinyin + ' ' + gs4(it.check.t));
    });
    bizList().forEach(function (it) {
      add('business', it.id, it.zh, it.pinyin, it.en, it.zh, 'zh-CN', it.en + ' ' + it.tip + ' ' + t('bizCat_' + it.cat));
    });
    humList().forEach(function (it) {
      add('humor', it.id, it.zh, it.pinyin, it.en, it.zh, 'zh-CN', it.literal + ' ' + it.en + ' ' + it.nunchi + ' ' + t('humCat_' + it.cat));
    });
    litList().forEach(function (it) {
      add('literal', it.id, it.zh, it.pinyin, it.en, it.zh, 'zh-CN', it.wrong + ' ' + it.wrongPinyin + ' ' + it.en + ' ' + it.why + ' ' + t('litCat_' + it.cat));
    });
    glueList().forEach(function (it) {
      var ex = it.ex || {};
      var extra = gs4(it.t) + ' ' + gs4(it.easy) + ' ' + ex.zh + ' ' + ex.pinyin + ' ' + gs4(ex.t || {}) + ' ' + (it.cat === 'pair' ? (it.polite || '') + ' ' + (it.politePinyin || '') : '') + ' ' + t('glueCat_' + it.cat);
      add('connectors', it.id, it.zh, it.pinyin, pick(it.t), ex.zh || it.zh, 'zh-CN', extra);
    });
    gsCache = idx;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchStart')) + '</p>';
      if (meta) meta.textContent = '';
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_LABEL[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh" lang="zh-Hans">' + esc(h.main) + '</div>' +
              '<div class="gs-py" lang="zh-Latn-pinyin">' + esc(h.pinyin) + '</div>' +
              '<div class="gs-mean">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    ensurePatExt(gsInvalidate);
    ensureBusiness(gsInvalidate);
    ensureHumor(gsInvalidate);
    ensureLiteral(gsInvalidate);
    ensureConnectors(gsInvalidate);
    ensureVocabPack(gsInvalidate);
    ensureSurvivalPack(gsInvalidate);
    gsRender();
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'place' ) state.vibeMode = 'slider';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; vocFlashIdx = 0; vocFlashOrder = null; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; }
    else if (key === 'dialects') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'places') { }
    else if (key === 'cfood') { }
    else if (key === 'business') { bizFilter = 'all'; bizShown = PARITY_PAGE; if (bizReady) renderBusiness(); }
    else if (key === 'humor') { humFilter = 'all'; humShown = PARITY_PAGE; if (humReady) renderHumor(); }
    else if (key === 'literal') { litFilter = 'all'; litShown = PARITY_PAGE; if (litReady) renderLiteral(); }
    else if (key === 'connectors') { glueFilter = 'all'; glueShown = PARITY_PAGE; if (glueReady) renderConnectors(); }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }

  /* ═══════════════ Pro modal & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', dialects: 'proNoteDialects', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors', mic: 'proNoteMic', handsfree: 'proNoteHandsfree' };
  function updateProView() {
    var note = $('#proNote');
    if (note) {
      if (proReason === 'business' && BZ) note.textContent = fmt('proNoteBusiness', { biz: BZ.count, bizP: BZ.count - BZ.sampleCount, bizS: BZ.sampleCount });
      else if (proReason === 'humor' && HM) note.textContent = fmt('proNoteHumor', { hum: HM.count, humP: HM.count - HM.sampleCount, humS: HM.sampleCount });
      else if (proReason === 'literal' && LT) note.textContent = fmt('proNoteLiteral', { lit: LT.count, litP: LT.count - LT.sampleCount, litS: LT.sampleCount });
      else note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    }
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() {
    var m = $('#proModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    document.body.classList.remove('modal-open');
  }
  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  /* ═══════════════ v1.4 · REVIEW NOTEBOOK (SRS 1·3·7·14) · VIBE LAB · PLACES · C-FOOD ═══════════════ */
  var SRS_INT = [1, 3, 7, 14];
  var srsCache = null;
  function srsKey(type, id) { return type + '|' + id; }
  function srsLoad() {
    if (srsCache) return srsCache;
    try { srsCache = JSON.parse(store.get(LS.srs) || 'null') || { items: {} }; } catch (e) { srsCache = { items: {} }; }
    if (!srsCache.items) srsCache.items = {};
    return srsCache;
  }
  function srsSave() { store.set(LS.srs, JSON.stringify(srsLoad())); }
  function srsShift(n) { var d = new Date(); d.setDate(d.getDate() + n); return dayStr(d); }
  function srsHas(id) { return !!srsLoad().items[id]; }
  function srsAdd(rec) {
    var s = srsLoad(), key = rec.id;
    if (s.items[key]) {
      s.items[key].box = 0; s.items[key].due = dayStr(new Date()); s.items[key].wrong = (s.items[key].wrong || 0) + 1;
    } else {
      s.items[key] = { id: key, type: rec.type || 'card', zh: rec.zh, py: rec.py || '', mean: rec.mean || '', speak: rec.speak || rec.zh,
                       src: rec.src || '', box: 0, due: dayStr(new Date()), wrong: 0, seen: 0, added: dayStr(new Date()) };
    }
    srsSave(); updateReviewBadge();
    return s.items[key];
  }
  function srsRemove(id) { var s = srsLoad(); if (s.items[id]) { delete s.items[id]; srsSave(); updateReviewBadge(); } }
  function srsAll() { var s = srsLoad(); return Object.keys(s.items).map(function (k) { return s.items[k]; }); }
  function srsDue() { var today = dayStr(new Date()); return srsAll().filter(function (x) { return x.due <= today; }).sort(function (a, b) { return a.due < b.due ? -1 : (a.due > b.due ? 1 : 0); }); }
  function srsTodayCount() { return srsDue().length; }
  function srsGrade(id, ok) {
    var s = srsLoad(), it = s.items[id]; if (!it) return null;
    it.seen = (it.seen || 0) + 1;
    var b = it.box || 0;
    if (ok) { it.due = srsShift(SRS_INT[b]); it.box = Math.min(SRS_INT.length - 1, b + 1); }
    else { it.box = 0; it.wrong = (it.wrong || 0) + 1; it.due = srsShift(1); }
    srsSave(); updateReviewBadge();
    return it;
  }
  function updateReviewBadge() {
    var btn = $('#tab-review'); if (!btn) return;
    var n = srsTodayCount();
    btn.textContent = n > 0 ? String(t('tabReviewN')).replace('{n}', n) : t('tabReview');
  }
  function srsCardRec(type, id) {
    if (type === 'vocab') {
      var v = null; vocabData().items.forEach(function (x) { if (x.id === id) v = x; }); if (!v) return null;
      return { id: srsKey('vocab', id), type: 'vocab', zh: v.zh, py: v.pinyin, mean: pick(v.t), speak: v.zh, src: '📚 Vocab' };
    }
    if (type === 'survival') {
      var sv = null; survival().items.forEach(function (x) { if (x.id === id) sv = x; }); if (!sv) return null;
      return { id: srsKey('survival', id), type: 'survival', zh: sv.hanzi, py: sv.pinyin, mean: pick(sv.t), speak: sv.hanzi, src: '🧳 Survival' };
    }
    if (type === 'pattern') {
      var pt = null; patternsData().items.forEach(function (x) { if (x.id === id) pt = x; }); if (!pt) return null;
      var e0 = (pt.ex && pt.ex[0]) || { h: pt.formula, p: pt.pinyin, t: pt.nuance };
      return { id: srsKey('pattern', id), type: 'pattern', zh: e0.h, py: e0.p, mean: pick(e0.t), speak: e0.h, src: '🧩 Patterns' };
    }
    if (type === 'place') {
      var pl = null; placesData().items.forEach(function (x) { if (x.id === id) pl = x; }); if (!pl) return null;
      return { id: srsKey('place', id), type: 'place', zh: pl.zh, py: pl.pinyin, mean: pick(pl.name), speak: pl.zh, src: '🏯 Places' };
    }
    if (type === 'cfood') {
      var cf = null; cfoodData().items.forEach(function (x) { if (x.id === id) cf = x; }); if (!cf) return null;
      return { id: srsKey('cfood', id), type: 'cfood', zh: cf.zh, py: cf.pinyin, mean: pick(cf.name), speak: cf.zh, src: '🥟 C-Food' };
    }
    if (type === 'vibe') {
      var vb = vbById(id); if (!vb) return null; var L = vb.levels[1] || vb.levels[0];
      return { id: srsKey('vibe', id), type: 'vibe', zh: L.zh, py: L.pinyin, mean: pick(L.t), speak: L.zh, src: '🌡️ Vibe Lab' };
    }
    if (type === 'business' || type === 'humor' || type === 'literal' || type === 'connectors') {
      var arr = type === 'business' ? bizList() : type === 'humor' ? humList() : type === 'literal' ? litList() : glueList();
      var f = null; arr.forEach(function (x) { if (x.id === id) f = x; }); if (!f) return null;
      var ico = type === 'business' ? '💼 ' : type === 'humor' ? '😂 ' : type === 'literal' ? '🔄 ' : '';
      var srcLabel = type === 'connectors' ? t('gsConnectors') : (ico + t(type === 'business' ? 'srcBusiness' : type === 'humor' ? 'srcHumor' : 'srcLiteral'));
      return { id: srsKey(type, id), type: type, zh: f.zh, py: f.pinyin, mean: f.en, speak: f.zh, src: srcLabel };
    }
    return null;
  }
  function srsAddCard(type, id) {
    var rec = srsCardRec(type, id); if (!rec) return false;
    if (srsHas(rec.id)) { srsRemove(rec.id); showToast(t('revRemoved')); return false; }
    srsAdd(rec); showToast(t('revAdded')); return true;
  }
  function srsAddQuiz(q) {
    if (!q) return;
    var corrOpt = (q.options && q.options[q.correct]) || { main: '', sub: '' };
    var zh = q.bigLang === 'zh-Latn-pinyin' ? (q.bigSub || q.big) : (q.big || corrOpt.main);
    var py = q.bigLang === 'zh-Latn-pinyin' ? (q.big || '') : (corrOpt.sub || '');
    var mean = q.bigLang === 'zh-Latn-pinyin' ? corrOpt.main : (q.big ? corrOpt.main : corrOpt.main);
    if (!zh) return;
    srsAdd({ id: 'quiz|' + zh, type: 'quiz', zh: zh, py: py, mean: mean, speak: zh, src: '🎮 Quiz' });
  }

  function renderReview() {
    var root = $('#reviewRoot'); if (!root) return;
    updateReviewBadge();
    var due = srsDue(), all = srsAll(), rv = state.review;
    var html = '<div class="panel-head"><h2>' + esc(t('revTitle')) + '</h2><p>' + esc(t('revSub')) + '</p></div>';
    html += '<div class="rev-stat"><span class="rev-count" id="revDueCount">' + esc(due.length ? fmt('revToday', { n: due.length }) : t('revToday0')) + '</span>' +
            '<span class="rev-total">' + esc(String(all.length)) + ' 🔁</span></div>';
    if (!due.length) {
      html += '<div class="rev-empty">' + esc(all.length ? t('revAllDone') : t('revEmpty')) + '</div>';
      root.innerHTML = html;
      return;
    }
    if (!rv.active || !rv.queue.length) {
      html += '<div class="rev-start-row"><button class="btn-primary big" type="button" data-rev-start>🔁 ' + esc(t('revStart')) + '</button></div>';
      html += '<div class="rev-list">' + due.slice(0, 20).map(function (x) {
        return '<div class="rev-row"><span class="rev-row-zh notranslate" translate="no" lang="zh-Hans">' + esc(x.zh) + '</span><span class="rev-row-py notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(x.py) + '</span><span class="rev-row-src">' + esc(x.src) + '</span></div>';
      }).join('') + '</div>';
      root.innerHTML = html;
      return;
    }
    var cur = rv.queue[rv.idx];
    var boxIdx = cur.box || 0;
    html += '<div class="rev-progress"><span style="width:' + Math.round((rv.idx / rv.queue.length) * 100) + '%"></span></div>' +
      '<div class="rev-meta"><span>' + esc(fmt('labQof', { i: rv.idx + 1, n: rv.queue.length })) + '</span><span>' + esc(cur.src) + '</span></div>' +
      '<article class="card rev-card" data-id="' + esc(cur.id) + '">' +
        '<div class="rev-big notranslate" translate="no" lang="zh-Hans">' + esc(cur.zh) + '</div>' +
        '<div class="rev-py notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(cur.py) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(cur.speak || cur.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(cur.speak || cur.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '</div>' +
        (rv.revealed
          ? '<div class="rev-mean">' + esc(cur.mean) + '</div>' +
            '<div class="rev-box-info">' + esc(String(t('revBox')).replace('{n}', boxIdx + 1).replace('{d}', SRS_INT[boxIdx])) + '</div>' +
            '<div class="rev-acts">' +
              '<button class="act rev-knew" type="button" data-rev-grade="1">' + esc(t('revKnew')) + '</button>' +
              '<button class="act rev-forgot" type="button" data-rev-grade="0">' + esc(t('revForgot')) + '</button>' +
            '</div>'
          : '<div class="rev-acts"><button class="act act-soft big" type="button" data-rev-reveal>' + esc(t('revReveal')) + '</button></div>') +
      '</article>';
    root.innerHTML = html;
  }

  /* ── Vibe Lab Quiz (active temperature quiz from the 100 Vibe trios) ── */
  function labPool() {
    var items = vibeData().items;
    if (!isPro()) items = items.filter(function (x) { return x.tier !== 'pro'; });
    return items;
  }
  function labBuild() {
    var pool = labPool();
    var picks = sample(pool, 5);
    var qs = picks.map(function (it) {
      var target = Math.floor(Math.random() * 3);
      var opts = [0, 1, 2].map(function (lv) { return { lv: lv, L: it.levels[lv] || it.levels[1], ok: lv === target }; });
      var sh = shuffle(opts.slice());
      return { id: it.id, target: target, item: it, scene: it.scene, opts: sh, correct: sh.map(function (o) { return o.ok; }).indexOf(true) };
    });
    state.lab = { active: true, qs: qs, idx: 0, answered: false, chosen: -1, score: 0, done: false };
  }
  function renderLab() {
    var box = $('#labRoot'); if (!box) return;
    var lab = state.lab, html = '';
    if (!lab.active && !lab.done) {
      html = '<div class="lab-intro"><button class="btn-primary big" type="button" data-lab-start>🌡️ ' + esc(t('labStart')) + '</button></div>';
      box.innerHTML = html; return;
    }
    if (!lab.active && lab.done) {
      var total = lab.qs.length, ratio = total ? lab.score / total : 0;
      html = '<section class="qz-rescard ql-sand lab-res"><div class="qz-res-emoji">' + (ratio >= 1 ? '🏆' : ratio >= 0.6 ? '🌟' : '🌱') + '</div>' +
        '<div class="qz-res-rank">' + esc(t('labResultTitle')) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('labScore', { s: lab.score, n: total })) + '</div>' +
        '<p class="qz-res-msg">' + esc(t('labSub')) + '</p></section>' +
        '<div class="rev-start-row"><button class="btn-primary big" type="button" data-lab-start>🔄 ' + esc(t('labAgain')) + '</button></div>';
      box.innerHTML = html; return;
    }
    var q = lab.qs[lab.idx]; if (!q) { lab.active = false; renderLab(); return; }
    var keys = ['A', 'B', 'C'];
    var lvKey = q.target === 0 ? 'vibeLvCasual' : q.target === 1 ? 'vibeLvPolite' : 'vibeLvFormal';
    html += '<div class="rev-progress"><span style="width:' + Math.round((lab.idx / lab.qs.length) * 100) + '%"></span></div>' +
      '<div class="rev-meta"><span>' + esc(fmt('labQof', { i: lab.idx + 1, n: lab.qs.length })) + '</span><span>' + esc(t('labScore').replace('{s}', lab.score).replace('{n}', lab.qs.length)) + '</span></div>' +
      '<section class="qz-card lab-card">' +
        '<div class="lab-scene">' + esc(pick(q.scene)) + '</div>' +
        '<p class="qz-prompt">' + esc(String(t('labPrompt')).replace('{lv}', t(lvKey))) + '</p>' +
        '<div class="qz-opts lab-opts">' +
          q.opts.map(function (o, i) {
            var cls = 'qz-opt';
            if (lab.answered) {
              if (i === q.correct) cls += ' is-correct';
              else if (i === lab.chosen) cls += ' is-wrong';
              else cls += ' is-dim';
            }
            return '<button class="' + cls + '" type="button" data-lab-opt="' + i + '"' + (lab.answered ? ' disabled' : '') + '>' +
              '<span class="qz-key">' + keys[i] + '</span>' +
              '<span class="qz-opt-main notranslate" translate="no" lang="zh-Hans">' + esc(o.L.zh) + '</span>' +
              '<span class="qz-opt-sub notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(o.L.pinyin) + '</span>' +
              '<span class="lab-opt-t">' + esc(pick(o.L.t)) + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</section>';
    if (lab.answered) {
      var ok = lab.chosen === q.correct;
      var corr = q.opts[q.correct];
      var chosen = lab.chosen >= 0 ? q.opts[lab.chosen] : null;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('labCorrect') : t('labWrong')) + '</b>' +
        '<p class="lab-why">' + esc(String(t('labWhy')).replace('{note}', pick(corr.L.note))) + '</p>' +
        (ok ? '' : '<p class="lab-why lab-why-wrong">' + esc(t(vbLvKey(chosen ? chosen.lv : 1)) + ': ' + pick(chosen ? chosen.L.note : { en: '' })) + '</p>') +
        '<p class="lab-answer notranslate" translate="no" lang="zh-Hans">' + esc(corr.L.zh) + '</p>' +
        '<div class="actions lab-actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(corr.L.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(corr.L.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '</div>' +
        '<button class="btn-primary qz-next" type="button" data-lab-next>' + esc(lab.idx + 1 >= lab.qs.length ? t('labSeeResult') : t('labNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  /* ── 🏯 China Top 30 ── */
  function srsBtnHtml(type, id) {
    var on = srsHas(srsKey(type, id));
    var label = String(t('revAdd')).replace(/^🔁\s*/, '');
    return '<button class="srs-add' + (on ? ' is-on' : '') + '" type="button" data-srs-add="' + esc(type + ':' + id) + '" aria-pressed="' + on + '">🔁 ' + esc(label) + '</button>';
  }
  function renderPlaces() {
    var box = $('#placesList'); if (!box) return;
    var items = placesData().items;
    var count = $('#placesCount'), hint = $('#placesHint');
    if (count) count.textContent = items.length === 1 ? t('placesCountOne') : fmt('placesCount', { n: items.length });
    if (hint) hint.textContent = t('placesSub');
    box.innerHTML = items.map(function (it) {
      return '<article class="card place-card" data-id="' + esc(it.id) + '">' +
        '<div class="card-top"><span class="chip cat-chip">📍 ' + esc(pick(it.city)) + '</span><span class="chip pat-num">#' + esc(it.id.split('-').pop()) + '</span>' + srsBtnHtml('place', it.id) + '</div>' +
        '<div class="place-name notranslate" translate="no" lang="zh-Hans">' + esc(it.zh) + '</div>' +
        '<div class="place-py notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</div>' +
        '<div class="place-en">' + esc(pick(it.name)) + '</div>' +
        '<div class="meaning">' + esc(pick(it.sum)) + '</div>' +
        '<div class="tip-box"><span class="tip-tag">' + esc(t('placesTipTag')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>' +
        '<div class="place-phrase">' +
          '<div class="voc-ex-lbl">' + esc(t('placesPhraseTag')) + '</div>' +
          '<div class="pat-ex-h notranslate" translate="no" lang="zh-Hans">' + esc(it.phrase.zh) + '</div>' +
          '<div class="pat-ex-p notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.phrase.pinyin) + '</div>' +
          '<div class="voc-ex-t">' + esc(pick(it.phrase.t)) + '</div>' +
          '<div class="actions">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.phrase.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.phrase.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.phrase.zh) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="pc-links"><a class="pc-link pc-link-klook klook-link" href="' + KLOOK_URL + '" target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook">🎟️ ' + esc(t('kitKlookBook')) + ' ↗</a></div>' +
      '</article>';
    }).join('');
  }

  /* ── 🥟 C-Food 30 ── */
  function spiceBar(n) {
    var html = '<span class="spice-meter" aria-label="' + esc(t('cfoodSpice') + ': ' + t('spice' + n)) + '">';
    for (var i = 0; i < 3; i++) html += '<span class="spice-dot' + (i < n ? ' is-on' : '') + '">🌶️</span>';
    html += '<span class="spice-lbl">' + esc(t('spice' + n)) + '</span></span>';
    return html;
  }
  function renderCfood() {
    var box = $('#cfoodList'); if (!box) return;
    var items = cfoodData().items;
    var count = $('#cfoodCount'), hint = $('#cfoodHint');
    if (count) count.textContent = items.length === 1 ? t('cfoodCountOne') : fmt('cfoodCount', { n: items.length });
    if (hint) hint.textContent = t('cfoodSub');
    box.innerHTML = items.map(function (it) {
      return '<article class="card cfood-card" data-id="' + esc(it.id) + '">' +
        '<div class="card-top"><span class="chip pat-num">#' + esc(it.id.split('-').pop()) + '</span>' + spiceBar(it.spice) + srsBtnHtml('cfood', it.id) + '</div>' +
        '<div class="cfood-name notranslate" translate="no" lang="zh-Hans">' + esc(it.zh) + '</div>' +
        '<div class="cfood-py notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</div>' +
        '<div class="place-en">' + esc(pick(it.name)) + '</div>' +
        '<div class="meaning">' + esc(pick(it.what)) + '</div>' +
        '<div class="tip-box"><span class="tip-tag">' + esc(t('cfoodTipTag')) + '</span><p>' + esc(pick(it.tip)) + '</p></div>' +
        '<div class="cfood-phrases">' +
          '<div class="voc-ex-lbl">' + esc(t('cfoodOrderTag')) + '</div>' +
          '<div class="pat-ex-h notranslate" translate="no" lang="zh-Hans">' + esc(it.order.zh) + '</div>' +
          '<div class="pat-ex-p notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.order.pinyin) + '</div>' +
          '<div class="voc-ex-t">' + esc(pick(it.order.t)) + '</div>' +
          '<div class="actions">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.order.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.order.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.order.zh) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
          '<div class="voc-ex-lbl cfood-check-lbl">' + esc(t('cfoodCheckTag')) + '</div>' +
          '<div class="pat-ex-h notranslate" translate="no" lang="zh-Hans">' + esc(it.check.zh) + '</div>' +
          '<div class="pat-ex-p notranslate" translate="no" lang="zh-Latn-pinyin">' + esc(it.check.pinyin) + '</div>' +
          '<div class="voc-ex-t">' + esc(pick(it.check.t)) + '</div>' +
          '<div class="actions">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.check.zh) + '" data-lang="zh-CN" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.check.zh) + '" data-lang="zh-CN" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="pc-links"><a class="pc-link pc-link-klook klook-link" href="' + KLOOK_URL + '" target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook">🎟️ ' + esc(t('kitKlookBook')) + ' ↗</a></div>' +
      '</article>';
    }).join('');
  }

  /* ═══════════════ Events ═══════════════ */
  function pySelect(sel) {
    state.pySel = sel;
    renderPy();
    var tone = toneById(sel);
    if (tone) { speak(tone.example.hanzi, 1, 'zh-CN'); return; }
    var it = sylById(sel);
    if (it) speak(it.hanzi, 1, 'zh-CN');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // 💘 Rizz quick-jump chip (home → Vibe tab · Rizz mode)
    if (tgt.closest('#rizzChip')) { gsJump('rizz'); return; }

    // 🖼️ 9:16 travel emergency wallpaper
    if (tgt.closest('#wallDownload')) { wallDownload(); return; }
    if (tgt.closest('#wallShare')) { wallShare(); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    if (tgt.closest('#gMicBtn')) { micStart(); return; }

    // 🔥 Today's 3-Min Course: step jump + action buttons (Vibe Lab · Review · Hands-free)
    var qgo = tgt.closest('[data-quest-go]');
    if (qgo) { selectTab(qgo.getAttribute('data-quest-go')); return; }
    if (tgt.closest('[data-open-srs]')) { selectTab('review'); return; }
    if (tgt.closest('[data-open-vibelab]')) { state.vibeMode = 'lab'; selectTab('vibe'); return; }
    if (tgt.closest('[data-hf-open]')) { hfStart(hfDefaultSource()); return; }

    // 🎧 hands-free mini player
    if (tgt.closest('#hfClose')) { hfClose(); return; }
    if (tgt.closest('#hfPlay')) { hfPlay(); return; }
    if (tgt.closest('#hfPrev')) { hfPrev(); return; }
    if (tgt.closest('#hfNext')) { hfNext(); return; }
    if (tgt.closest('#hfSpeed')) { hfCycleSpeed(); return; }
    var hfs = tgt.closest('[data-hf-start]');
    if (hfs) { hfStart(hfs.getAttribute('data-hf-start')); return; }

    // v2.0 · 💼 Business · 😂 Humor · 🔄 Literal
    var poc = tgt.closest('[data-pro-open]');
    if (poc) { openPro(poc.getAttribute('data-pro-open')); return; }
    var bcp = tgt.closest('[data-biz-cat]');
    if (bcp) { bizFilter = bcp.getAttribute('data-biz-cat'); bizShown = PARITY_PAGE; renderBusiness(); return; }
    var hcp = tgt.closest('[data-hum-cat]');
    if (hcp) { humFilter = hcp.getAttribute('data-hum-cat'); humShown = PARITY_PAGE; renderHumor(); return; }
    var lcp = tgt.closest('[data-lit-cat]');
    if (lcp) { litFilter = lcp.getAttribute('data-lit-cat'); litShown = PARITY_PAGE; renderLiteral(); return; }
    var gcp = tgt.closest('[data-glue-cat]');
    if (gcp) { glueFilter = gcp.getAttribute('data-glue-cat'); glueShown = PARITY_PAGE; renderConnectors(); return; }
    if (tgt.closest('#bizMore')) { bizShown += PARITY_PAGE; renderBusiness(); return; }
    if (tgt.closest('#humMore')) { humShown += PARITY_PAGE; renderHumor(); return; }
    if (tgt.closest('#litMore')) { litShown += PARITY_PAGE; renderLiteral(); return; }
    if (tgt.closest('#glueMore')) { glueShown += PARITY_PAGE; renderConnectors(); return; }
    var bmb = tgt.closest('[data-bm]');
    if (bmb) { toggleBookmark(bmb.getAttribute('data-bm')); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // pro pill
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }

    // 🔁 3x loop buttons (Survival · Pattern · Rizz)
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'zh-CN';
      speak(text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pinyin filter pills
    var pp = tgt.closest('[data-py-filter]');
    if (pp) { state.pyFilter = pp.getAttribute('data-py-filter'); renderPy(); return; }

    // Tone tile → select + speak
    var tt = tgt.closest('[data-tone]');
    if (tt) { pySelect(tt.getAttribute('data-tone')); pulse($('.tone-tile.is-sel')); return; }
    // Syllable tile → select + speak
    var pt = tgt.closest('[data-py]');
    if (pt) { pySelect(pt.getAttribute('data-py')); pulse($('.py-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) {
      state.survCat = sp.getAttribute('data-surv-cat');
      state.survPage = 1;
      renderSurv();
      return;
    }
    // 🃏 v2.3 · flashcard mode / controls / 3D flip
    var vcm = tgt.closest('[data-voc-mode]');
    if (vcm) { setVocMode(vcm.getAttribute('data-voc-mode')); return; }
    if (tgt.closest('#vocFlashShuffle')) { toggleVocFlashShuffle(); return; }
    if (tgt.closest('#vocFlashAuto')) { toggleVocFlashAuto(); return; }
    if (tgt.closest('[data-fc-prev]')) { stepVocFlash(-1); return; }
    if (tgt.closest('[data-fc-next]')) { stepVocFlash(1); return; }
    var fcc = tgt.closest('#vocFlash');
    if (fcc && !tgt.closest('button, [data-speak]')) {
      if (!(vocSwipeBusy || Date.now() - vocLastSwipeAt < 250)) flipVocFlash();
      return;
    }
    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; vocFlashIdx = 0; vocFlashOrder = null; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1; vocFlashIdx = 0; vocFlashOrder = null;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    // Patterns search clear
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = ''; state.patPage = 1;
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    // Locked pattern card click (outside interactive children) opens Pro
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }
    // Survival bookmark star
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    // Survival show more
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    // Search clear
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Locked survival card click (outside interactive children) opens Pro
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Dialect pills
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderDialects(); return; }
    // Dialect accordion toggle
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderDialects();
      return;
    }

    // v1.4 · SRS add / review notebook
    var srsBtn = tgt.closest('[data-srs-add]');
    if (srsBtn) {
      var sp2 = srsBtn.getAttribute('data-srs-add').split(':');
      srsAddCard(sp2[0], sp2.slice(1).join(':'));
      if (state.tab === 'vocab') renderVocab();
      else if (state.tab === 'survival') renderSurv();
      else if (state.tab === 'patterns') renderPatterns();
      else if (state.tab === 'places') renderPlaces();
      else if (state.tab === 'cfood') renderCfood();
      else if (state.tab === 'vibe') renderVibe();
      else if (state.tab === 'business') renderBusiness();
      else if (state.tab === 'humor') renderHumor();
      else if (state.tab === 'literal') renderLiteral();
      else if (state.tab === 'connectors') renderConnectors();
      return;
    }
    if (tgt.closest('[data-rev-start]')) {
      state.review = { active: true, queue: srsDue(), idx: 0, revealed: false, done: false };
      renderReview();
      return;
    }
    if (tgt.closest('[data-rev-reveal]')) {
      state.review.revealed = true;
      renderReview();
      return;
    }
    var revG = tgt.closest('[data-rev-grade]');
    if (revG) {
      var rv = state.review, cur = rv.queue[rv.idx];
      if (cur) srsGrade(cur.id, revG.getAttribute('data-rev-grade') === '1');
      rv.idx++;
      rv.revealed = false;
      if (rv.idx >= rv.queue.length) { rv.active = false; rv.queue = []; rv.done = true; showToast(t('revDone')); }
      renderReview();
      return;
    }
    if (tgt.closest('[data-lab-start]')) { labBuild(); renderLab(); return; }
    var labOpt = tgt.closest('[data-lab-opt]');
    if (labOpt) {
      var lab = state.lab;
      if (!lab.active || lab.answered) return;
      var qi = parseInt(labOpt.getAttribute('data-lab-opt'), 10);
      var q = lab.qs[lab.idx];
      lab.chosen = qi; lab.answered = true;
      if (qi === q.correct) lab.score++;
      else {
        var corr = q.opts[q.correct].L;
        srsAdd({ id: srsKey('vibe', q.id), type: 'vibe', zh: corr.zh, py: corr.pinyin, mean: pick(corr.t), speak: corr.zh, src: '🌡️ Vibe Lab' });
      }
      renderLab();
      return;
    }
    if (tgt.closest('[data-lab-next]')) {
      var lb = state.lab;
      lb.idx++; lb.answered = false; lb.chosen = -1;
      if (lb.idx >= lb.qs.length) { lb.active = false; lb.done = true; }
      renderLab();
      return;
    }

    // Quiz start / back / share / option / next
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      if (i === state.quiz.qs[state.quiz.idx].correct) state.quiz.score++;
      else srsAddQuiz(state.quiz.qs[state.quiz.idx]);
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (tgt && tgt.id === 'survSearch') {
      state.survQuery = tgt.value || '';
      state.survPage = 1;
      renderSurv();
    } else if (tgt && tgt.id === 'patSearch') {
      state.patQuery = tgt.value || '';
      state.patPage = 1;
      renderPatterns();
    }
    if (tgt && tgt.id === 'vocSearch') {
      state.vocQuery = tgt.value || '';
      state.vocPage = 1; vocFlashIdx = 0; vocFlashOrder = null;
      renderVocab();
    }
    if (tgt && tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
    if (tgt && tgt.id === 'gSearchInput') {
      state.gsQuery = tgt.value || '';
      gsRender();
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') { if (loop.active) stopLoop(); closeGSearch(); closePro(); }
    /* 🃏 v2.3 · flashcard keyboard: ← Still confused (SRS) · → Got it! · Space = flip */
    if (state.tab === 'vocab' && state.vocMode === 'flash' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
      var gm = $('#gSearchModal'), pm = $('#proModal');
      if ((gm && !gm.hidden) || (pm && !pm.hidden)) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); vocFlashSwipe('left'); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); vocFlashSwipe('right'); return; }
      if (e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space') {
        if (e.target && e.target.closest && e.target.closest('button, input, textarea, select, a')) return;
        e.preventDefault(); flipVocFlash(); return;
      }
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER — client-side canvas (1080×1920 PNG, zero server) ═══════════════ */
  var WALL_W = 1080, WALL_H = 1920, WALL_FILE = 'malpop-china-emergency-wallpaper.png';
  var WALL_FONT = '"Liberation Sans", "Noto Sans CJK SC", "Noto Sans CJK KR", "PingFang SC", "Microsoft YaHei", "WenQuanYi Zen Hei", "Apple SD Gothic Neo", sans-serif';
  var WALL_PHRASES = [
    { id: 'peanut', zh: '我对花生过敏，请不要放', en: 'No peanuts — I’m allergic' },
    { id: 'pork', zh: '我不吃猪肉', en: 'I don’t eat pork' },
    { id: 'seafood', zh: '我对海鲜过敏', en: 'No seafood — I’m allergic' },
    { id: 'cilantro', zh: '不要香菜', en: 'No cilantro, please' },
    { id: 'mild', zh: '不要辣', en: 'Not spicy, please' }
  ];
  var WALL_EMERG = [
    { num: '110', zh: '警察', en: 'Police' },
    { num: '120', zh: '急救', en: 'Ambulance' },
    { num: '119', zh: '火警', en: 'Fire' },
    { num: '122', zh: '交通事故', en: 'Traffic Accident' }
  ];
  var wallImg = null, wallImgReady = false;
  function wallLoadImg() {
    if (wallImg) return;
    try {
      wallImg = new Image();
      wallImg.onload = function () { wallImgReady = true; renderWallpaper(); };
      wallImg.onerror = function () { wallImgReady = false; };
      wallImg.src = 'assets/malpop-3d-handflag-chinese-256.webp';
    } catch (e) {}
  }
  function wallState() {
    var opts = {};
    WALL_PHRASES.forEach(function (ph) {
      var cb = document.querySelector('#wallOpts input[data-wall-opt="' + ph.id + '"]');
      opts[ph.id] = !!(cb && cb.checked);
    });
    var el = document.getElementById('wallAddress');
    var addr = el ? String(el.value || '').replace(/\s+/g, ' ').trim() : '';
    if (addr.length > 70) addr = addr.slice(0, 70);
    return { opts: opts, addr: addr };
  }
  function wallRound(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function wallWrapLines(ctx, text, maxW, maxLines) {
    var s = String(text || '').replace(/\s+/g, ' ').trim();
    if (!s) return [];
    var lines = [], cur = '', cut = false;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (cur && ctx.measureText(cur + ch).width > maxW) {
        if (lines.length === maxLines - 1) { cut = true; break; }
        lines.push(cur); cur = ch;
      } else cur += ch;
    }
    if (cur) {
      if (cut) {
        var last = cur;
        while (last && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
        lines.push(last + '…');
      } else if (lines.length < maxLines) lines.push(cur);
    }
    return lines;
  }
  function renderWallpaper() {
    var cv = document.getElementById('wallCanvas');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = WALL_W, H = WALL_H;
    var st = wallState();
    var phrases = WALL_PHRASES.filter(function (p) { return st.opts[p.id]; });
    var addr = st.addr;
    var M = 64, CW = W - M * 2, TOP = 548, BOTTOM = 1742;
    var PHR_ROW = 100, PHR_GAP = 10, PHR_HEAD = 56, ADDR_H = 152;
    var gridTop = 248, cardH = 220, gridGap = 22;
    var gridEnd = gridTop + cardH * 2 + gridGap;
    var Hc = gridEnd;
    if (phrases.length) Hc += 24 + PHR_HEAD + phrases.length * PHR_ROW + (phrases.length - 1) * PHR_GAP;
    if (addr) Hc += 18 + ADDR_H;
    Hc += 8;
    var s = Math.min(1, (BOTTOM - TOP) / Hc);
    var yOff = TOP + Math.max(0, ((BOTTOM - TOP) - Hc * s) / 2);

    var INK = '#15243F', INK2 = '#4A5870', INK3 = '#5C6577', ORANGE = '#FF5E1A', ACC_D = '#A6380B';
    var WHITE = '#FFFFFF', LINE = '#EFE5D3', SOFT = '#FFE9DE';

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FBF5EA'; ctx.fillRect(0, 0, W, H);
    /* soft orange glow below the top 28% — the top stays clear for the lock-screen clock */
    try {
      var g = ctx.createRadialGradient(W - 40, H - 120, 30, W - 40, H - 120, 560);
      g.addColorStop(0, 'rgba(255,94,26,0.16)'); g.addColorStop(1, 'rgba(255,94,26,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 540, W, H - 540);
    } catch (e) {}
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';

    /* ── content block: auto-scaled to fit between TOP (548 = 28.5%) and BOTTOM (1742) ── */
    ctx.save();
    ctx.translate(W / 2, yOff); ctx.scale(s, s); ctx.translate(-W / 2, 0);

    /* A) header */
    ctx.font = '800 30px ' + WALL_FONT;
    var badge = 'TRAVEL EMERGENCY · CHINA';
    var bw = ctx.measureText(badge).width + 68;
    wallRound(ctx, M, 0, bw, 56, 28); ctx.fillStyle = SOFT; ctx.fill();
    ctx.fillStyle = ACC_D; ctx.fillText(badge, M + 34, 37);
    ctx.fillStyle = INK; ctx.font = '900 92px ' + WALL_FONT;
    ctx.fillText('中国紧急电话', M, 158);
    ctx.fillStyle = INK3; ctx.font = '700 30px ' + WALL_FONT;
    ctx.fillText('OFFICIAL EMERGENCY NUMBERS · 24H', M + 2, 212);

    /* B) 2×2 official emergency numbers */
    var cw = (CW - gridGap) / 2;
    WALL_EMERG.forEach(function (e, i) {
      var cx = M + (i % 2) * (cw + gridGap);
      var cy = gridTop + Math.floor(i / 2) * (cardH + gridGap);
      wallRound(ctx, cx, cy, cw, cardH, 36); ctx.fillStyle = WHITE; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = LINE; ctx.stroke();
      wallRound(ctx, cx, cy, 14, cardH, 7); ctx.fillStyle = ORANGE; ctx.fill();
      ctx.fillStyle = ORANGE; ctx.font = '900 112px ' + WALL_FONT;
      ctx.fillText(e.num, cx + 44, cy + 118);
      ctx.fillStyle = INK; ctx.font = '900 48px ' + WALL_FONT;
      ctx.fillText(e.zh, cx + 44, cy + 172);
      ctx.fillStyle = INK3; ctx.font = '700 26px ' + WALL_FONT;
      ctx.fillText(e.en, cx + 44, cy + 206);
    });

    /* C) dietary / allergy phrases (Chinese big + English small) */
    var y = gridEnd;
    if (phrases.length) {
      y += 24;
      ctx.fillStyle = ACC_D; ctx.font = '800 30px ' + WALL_FONT;
      ctx.fillText('饮食禁忌 · DIETARY NEEDS', M, y + 30);
      y += PHR_HEAD;
      phrases.forEach(function (p) {
        wallRound(ctx, M, y, CW, PHR_ROW, 24); ctx.fillStyle = WHITE; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = LINE; ctx.stroke();
        wallRound(ctx, M + 20, y + 24, 8, PHR_ROW - 48, 4); ctx.fillStyle = ORANGE; ctx.fill();
        ctx.fillStyle = INK; ctx.font = '900 54px ' + WALL_FONT;
        ctx.fillText(p.zh, M + 44, y + 60);
        ctx.fillStyle = INK3; ctx.font = '700 24px ' + WALL_FONT;
        ctx.fillText(p.en, M + 44, y + 90);
        y += PHR_ROW + PHR_GAP;
      });
      y -= PHR_GAP;
    }

    /* D) hotel / stay address → 请带我去这里 */
    if (addr) {
      y += 18;
      wallRound(ctx, M, y, CW, ADDR_H, 28); ctx.fillStyle = SOFT; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = ORANGE; ctx.stroke();
      ctx.fillStyle = INK; ctx.font = '900 54px ' + WALL_FONT;
      ctx.fillText('请带我去这里', M + 40, y + 62);
      ctx.fillStyle = INK2; ctx.font = '700 28px ' + WALL_FONT;
      var lines = wallWrapLines(ctx, addr, CW - 80, 2);
      lines.forEach(function (ln, i) { ctx.fillText(ln, M + 40, y + 102 + i * 36); });
      y += ADDR_H;
    }
    ctx.restore();

    /* ── fixed bottom watermark: 3D flag Baopop + cn.malpop.com + share line ── */
    ctx.strokeStyle = LINE; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(M, 1748); ctx.lineTo(W - M, 1748); ctx.stroke();
    var ms = 124, mx = M, my = 1770;
    ctx.save();
    wallRound(ctx, mx, my, ms, ms, 30); ctx.clip();
    if (wallImgReady && wallImg) {
      try { ctx.drawImage(wallImg, mx, my, ms, ms); } catch (e) {}
    } else { ctx.fillStyle = SOFT; ctx.fillRect(mx, my, ms, ms); }
    ctx.restore();
    wallRound(ctx, mx, my, ms, ms, 30); ctx.lineWidth = 3; ctx.strokeStyle = LINE; ctx.stroke();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = INK; ctx.font = '900 38px ' + WALL_FONT;
    ctx.fillText('MalPop Chinese · cn.malpop.com', mx + ms + 26, my + 50);
    ctx.fillStyle = INK3; ctx.font = '600 26px ' + WALL_FONT;
    ctx.fillText('Share with your travel buddy · cn.malpop.com', mx + ms + 26, my + 94);

    ctx.restore();
    var stEl = document.getElementById('wallStatus');
    if (stEl) stEl.textContent = t('wallReady');
  }
  function wallDownload() {
    var cv = document.getElementById('wallCanvas');
    if (!cv) return;
    try {
      cv.toBlob(function (blob) {
        if (!blob) return;
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = WALL_FILE;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 5000);
        showToast(t('wallSavedToast'));
      }, 'image/png');
    } catch (e) {}
  }
  function wallShare() {
    var cv = document.getElementById('wallCanvas');
    if (!cv) return;
    function fallback() { wallDownload(); showToast(t('wallShareFallback')); }
    try {
      cv.toBlob(function (blob) {
        if (!blob) { fallback(); return; }
        var file = null;
        try { file = new File([blob], WALL_FILE, { type: 'image/png' }); } catch (e) {}
        if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({
            files: [file],
            title: 'MalPop Chinese — Travel Emergency Wallpaper',
            text: 'China emergency numbers 110 · 120 · 119 · 122 — cn.malpop.com'
          }).then(function () { showToast(t('wallSharedToast')); })
            .catch(function (err) { if (err && err.name === 'AbortError') return; fallback(); });
        } else fallback();
      }, 'image/png');
    } catch (e) { fallback(); }
  }

  /* ═══════════════ Init ═══════════════ */
  function init() {
    var l = store.get(LS.lang);
    state.lang = (l && LANGS.indexOf(l) !== -1) ? l : 'en';
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();
    if (window.MutationObserver) {
      var markNoTranslate = function () {
        $$('[lang^="zh"]').forEach(function (el) { el.setAttribute('translate', 'no'); if (el.classList) el.classList.add('notranslate'); });
      };
      markNoTranslate();
      new MutationObserver(markNoTranslate).observe(document.body, { childList: true, subtree: true });
    }

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreak();
    updateProPill();
    loadQuest();
    renderQuest();
    updateReviewBadge();

    var wopts = $('#wallOpts');
    if (wopts) wopts.addEventListener('change', function () { renderWallpaper(); });
    var waddr = $('#wallAddress');
    if (waddr) waddr.addEventListener('input', function () { renderWallpaper(); });
    wallLoadImg();
    renderWallpaper();
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      try { document.fonts.ready.then(function () { renderWallpaper(); }); } catch (e) {}
    }

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    bindVocFlashGestures();
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopZH = {
    state: state,
    setLang: setLang,
    I18N: I18N, LANGS: LANGS, t: t,
    renderWallpaper: renderWallpaper, wallState: wallState, wallDownload: wallDownload,
    WALL_PHRASES: WALL_PHRASES, WALL_EMERG: WALL_EMERG, WALL_FILE: WALL_FILE,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    stopLoop: stopLoop,
    sampleAudioFor: sampleAudioFor,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    mp3State: function () { return { src: mp3.el ? mp3.el.src : '', rate: mp3.el ? mp3.el.playbackRate : 0, paused: mp3.el ? mp3.el.paused : true, t: mp3.el ? mp3.el.currentTime : 0, dur: mp3.el ? mp3.el.duration : 0, ready: mp3.el ? mp3.el.readyState : 0, err: mp3.el && mp3.el.error ? mp3.el.error.code : 0 }; },
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    placesData: placesData,
    cfoodData: cfoodData,
    srsLoad: srsLoad,
    srsDue: srsDue,
    srsTodayCount: srsTodayCount,
    srsAdd: srsAdd,
    srsAddCard: srsAddCard,
    srsGrade: srsGrade,
    srsRemove: srsRemove,
    renderReview: renderReview,
    labBuild: labBuild,
    renderLab: renderLab,
    /* v2.0 */
    ensurePatExt: ensurePatExt, ensureBusiness: ensureBusiness, ensureHumor: ensureHumor, ensureLiteral: ensureLiteral,
    patternsData: patternsData, bizList: bizList, humList: humList, litList: litList,
    renderBusiness: renderBusiness, renderHumor: renderHumor, renderLiteral: renderLiteral,
    /* v2.1 */
    ensureConnectors: ensureConnectors, glueList: glueList, renderConnectors: renderConnectors, glueFiltered: glueFiltered,
    connectorsData: function () { return GL; }, connectorsReady: function () { return glueReady; }, GS_LABEL: GS_LABEL,
    /* v2.2 */
    ensureVocabPack: ensureVocabPack, ensureSurvivalPack: ensureSurvivalPack,
    vocabPack5Loaded: vocabPack5Loaded, survPack4Loaded: survPack4Loaded,
    /* v2.3 */
    ensureVocabExt1: ensureVocabExt1, vocabExt1Loaded: vocabExt1Loaded,
    /* v2.4 */
    ensureVocabExt2: ensureVocabExt2, vocabExt2Loaded: vocabExt2Loaded, ensureSurvPack5: ensureSurvPack5, survPack5Loaded: survPack5Loaded,
    /* v2.5 */
    ensureVocabExt3: ensureVocabExt3, vocabExt3Loaded: vocabExt3Loaded, ensureSurvPack6: ensureSurvPack6, survPack6Loaded: survPack6Loaded,
    ensurePatExt3: ensurePatExt3, patExt3Loaded: function () { return !!(window.MALPOP_ZH_PATTERNS_EXT3 && window.MALPOP_ZH_PATTERNS_EXT3.items); },
    pickVoice: pickVoice, voiceScore: voiceScore, voiceFor: voiceFor, notifyNoVoice: notifyNoVoice, resetVoiceCache: function () { voiceCache = {}; },
    dataCounts: dataCounts,
    setVocMode: setVocMode, flipVocFlash: flipVocFlash, vocFlashSwipe: vocFlashSwipe, stepVocFlash: stepVocFlash,
    toggleVocFlashShuffle: toggleVocFlashShuffle, toggleVocFlashAuto: toggleVocFlashAuto, renderVocFlash: renderVocFlash,
    vocFlashItems: vocFlashItems, vocFlashState: function () { return { idx: vocFlashIdx, flip: vocFlipped, shuffle: vocFlashShuffle, auto: vocFlashAuto }; },
    survivalData: survival, textbookData: textbookData,
    bmHas: bmHas, toggleBookmark: toggleBookmark, readBookmarks: readBookmarks,
    hfState: hf, hfStart: hfStart, hfPlay: hfPlay, hfClose: hfClose, hfPrev: hfPrev, hfNext: hfNext, hfCycleSpeed: hfCycleSpeed,
    micStart: micStart, micStop: micStop, micSupported: micSupported, MIC_LOCALE: MIC_LOCALE,
    KLOOK_URL: KLOOK_URL,
    /* v2.0 · 3-Min Course */
    loadQuest: loadQuest, hfDefaultSource: hfDefaultSource, dialectData: dialectData
  };
})();
