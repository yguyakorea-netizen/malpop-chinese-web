/* MalPop Chinese v1.4 — app logic
   Pure vanilla JS. No external requests, no CDN.
   Data files: data-pinyin.js · data-patterns.js + pack2..pack5 (1,000) · data-places-cn.js (30) · data-cfood.js (30) ·
   data-survival.js + pack2 + pack3 (400) · data-dialects.js (160, 6 regions) · data-textbook.js (100)
               · data-vocab.js + pack2 + pack3 + pack4 (3,000 words) · data-vibe.js (50 politeness trios) · data-rizz.js (30 flirting/compliment lines)
   TTS: Web Speech API (zh-CN / zh-TW / zh-HK) with a safe silent fallback. */
(function () {
  'use strict';

  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_zh_lang_v1', phon: 'malpop_zh_phon_v1', pro: 'malpop_zh_pro_v1',
    streak: 'malpop_zh_streak_v1', saved: 'malpop_zh_saved_v1', quiz: 'malpop_zh_quiz_v1',
    quest: 'malpop_zh_quest_v1', vocSaved: 'malpop_zh_vocab_saved_v1', vibeSaved: 'malpop_zh_vibe_saved_v1',
    srs: 'malpop_zh_srs_v1'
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
    patLevel: 'all', patQuery: '',
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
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
      wpText: 'cn.malpop.com · v1.4',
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
      survSub: '8 real-life situations × 50 phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later.',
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
      footPrivacy: 'Privacy Policy', footContact: 'Contact', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.4',
      ttsUnsupported: 'Speech is not available on this browser — read the pinyin aloud instead.',
      questTitle: '🔥 Daily 3-Min Quest', questAria: 'Daily 3-minute quest', questProgress: '{n} / 3 done',
      questListen: 'Listen 3 times', questSave: 'Save 1 bookmark', questQuiz: 'Finish 1 quiz',
      questDone: 'Quest complete! 🎉 Come back tomorrow.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})',
      vocTitle: 'Vocab — {voc} essential words', vocSub: '10 categories × 100 high-frequency words. Tap 🔊 to hear the word, then the example phrase at 1.0x or 0.8x. ⭐ saves for later.',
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
      wpText: 'cn.malpop.com · v1.4',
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
      survSub: '실생활 8가지 상황 × 50문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서.',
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
      footPrivacy: '개인정보처리방침', footContact: '문의', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.4',
      ttsUnsupported: '이 브라우저에서는 음성 재생이 안 돼요 — 병음을 소리 내어 읽어 보세요.',
      questTitle: '🔥 오늘의 3분 퀘스트', questAria: '오늘의 3분 퀘스트', questProgress: '{n} / 3 완료',
      questListen: '3번 듣기', questSave: '북마크 1개 저장', questQuiz: '퀴즈 1개 완료',
      questDone: '퀘스트 완료! 🎉 내일 또 만나요.',
      tabVocab: '📚 단어 ({voc})', tabVibe: '🌡️ 말투 ({vb})',
      vocTitle: '단어장 — 필수 중국어 {voc}개', vocSub: '10개 카테고리 × 100개 고빈도 단어. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐는 저장.',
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
      wpText: 'cn.malpop.com · v1.4',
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
      survTitle: 'Supervivencia viajera — {surv} frases', survSub: '8 situaciones reales × 50 frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar.',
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
      footPrivacy: 'Política de privacidad', footContact: 'Contacto', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.4',
      ttsUnsupported: 'La voz no está disponible en este navegador: lee el pinyin en voz alta.',
      questTitle: '🔥 Misión diaria de 3 min', questAria: 'Misión diaria de 3 minutos', questProgress: '{n} / 3 hechas',
      questListen: 'Escuchar 3 veces', questSave: 'Guardar 1 favorito', questQuiz: 'Completar 1 quiz',
      questDone: '¡Misión completada! 🎉 Vuelve mañana.',
      tabVocab: '📚 Vocab ({voc})', tabVibe: '🌡️ Vibe ({vb})',
      vocTitle: 'Vocab — {voc} palabras esenciales', vocSub: '10 categorías × 100 palabras frecuentes. Toca 🔊 para oír la palabra y la frase de ejemplo a 1.0x o 0.8x. ⭐ guarda para después.',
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
      wpText: 'cn.malpop.com · v1.4',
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
      survTitle: '旅行サバイバル — {surv}フレーズ', survSub: '8つの実場面 × 50フレーズ。🔊で聞く、🐢でゆっくり、⭐で保存。',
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
      footPrivacy: 'プライバシーポリシー', footContact: 'お問い合わせ', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.4',
      ttsUnsupported: 'このブラウザでは音声再生ができません — ピンインを声に出して読んでみましょう。',
      questTitle: '🔥 今日の3分クエスト', questAria: '今日の3分クエスト', questProgress: '{n} / 3 完了',
      questListen: '3回聞く', questSave: 'ブックマーク1件保存', questQuiz: 'クイズ1回完了',
      questDone: 'クエスト完了！🎉 また明日。',
      tabVocab: '📚 単語 ({voc})', tabVibe: '🌡️ 語気 ({vb})',
      vocTitle: '単語帳 — 必須中国語 {voc}語', vocSub: '10カテゴリ × 100個の頻出単語。🔊で単語を聞き、例文を1.0x・0.8xで。⭐で保存。',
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
      "wpText": "cn.malpop.com · v1.4",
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
      "survSub": "8 tình huống đời thực × 50 câu. Chạm 🔊 để nghe, 🐢 để nghe chậm, ⭐ để lưu lại.",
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
      "footCopy": "© 2026 Onvia Trading Inc. · MalPop Chinese v1.4",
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
      "vocSub": "10 chủ đề × 100 từ thông dụng. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở tốc độ 1.0x hoặc 0.8x. ⭐ để lưu lại.",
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
      "wpText": "cn.malpop.com · v1.4",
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
      "survSub": "8 สถานการณ์จริง × 50 ประโยค แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึกไว้ดูทีหลัง",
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
      "footCopy": "© 2026 Onvia Trading Inc. · MalPop Chinese v1.4",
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
      "vocSub": "10 หมวด × 100 คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังวลีตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ดูทีหลัง",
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
      "wpText": "cn.malpop.com · v1.4",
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
      "survSub": "8 situations réelles × 50 phrases. Touchez 🔊 pour écouter, 🐢 pour ralentir, ⭐ pour garder pour plus tard.",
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
      "footCopy": "© 2026 Onvia Trading Inc. · MalPop Chinese v1.4",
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
      "vocSub": "10 catégories × 100 mots fréquents. Touchez 🔊 pour entendre le mot, puis la phrase d’exemple à 1.0x ou 0.8x. ⭐ garde pour plus tard.",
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
      "wpText": "cn.malpop.com · v1.4",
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
      "survSub": "8 Alltagssituationen × 50 Sätze. Tippe auf 🔊 zum Hören, 🐢 für langsam, ⭐ zum Speichern.",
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
      "footCopy": "© 2026 Onvia Trading Inc. · MalPop Chinese v1.4",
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
      "vocSub": "10 Kategorien × 100 häufig verwendete Wörter. Tippe auf 🔊 für das Wort und dann den Beispielsatz mit 1.0x oder 0.8x. ⭐ speichert für später.",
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
      "wpText": "cn.malpop.com · v1.4",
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
      "survSub": "8 situasi nyata × 50 frasa. Ketuk 🔊 untuk mendengar, 🐢 untuk pelan, ⭐ untuk disimpan.",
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
      "footCopy": "© 2026 Onvia Trading Inc. · MalPop Chinese v1.4",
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
      "vocSub": "10 kategori × 100 kata yang sering dipakai. Ketuk 🔊 untuk mendengar kata, lalu frasa contohnya di 1.0x atau 0.8x. ⭐ menyimpan untuk nanti.",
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
      "wpText": "cn.malpop.com · v1.4",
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
      "survSub": "8 situações reais × 50 frases. Toque em 🔊 para ouvir, 🐢 para lento, ⭐ para salvar.",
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
      "footCopy": "© 2026 Onvia Trading Inc. · MalPop Chinese v1.4",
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
      "vocSub": "10 categorias × 100 palavras frequentes. Toque em 🔊 para ouvir a palavra e depois a frase de exemplo a 1.0x ou 0.8x. ⭐ salva para depois.",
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
  function dialectData() { return window.MALPOP_ZH_DIALECTS || { regions: [], items: [] }; }
  function dialectRegion(id) { var r = null; dialectData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function textbookData() { return window.MALPOP_ZH_TEXTBOOK || { items: [] }; }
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
    var groups = (base.groups || []).slice();
    var items = (base.items || []).slice();
    (window.MALPOP_ZH_RIZZ_PACKS || []).forEach(function (p) {
      (p.groups || []).forEach(function (g) {
        var found = false; groups.forEach(function (x) { if (x.id === g.id) found = true; });
        if (!found) groups.push(g);
      });
      (p.items || []).forEach(function (it) { items.push(it); });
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
    return {
      tones: (py.tones || []).length, syl: (py.syllables || []).length,
      pat: pt.length, patS: tierCount(pt), patP: pt.length - tierCount(pt),
      patB: lv.beginner, patT: lv.travel, patD: lv.daily,
      surv: sv.length, survS: tierCount(sv), survP: sv.length - tierCount(sv),
      dial: dl.length, dialS: tierCount(dl), dialP: dl.length - tierCount(dl),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: v.length, vocS: tierCount(v), vocP: v.length - tierCount(v),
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

  /* ═══════════════ TTS (Web Speech API zh-CN / zh-TW / zh-HK, safe fallback) ═══════════════ */
  var voiceCache = {};
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  function matchVoice(voices, prefix) {
    var re;
    if (prefix === 'zh-TW') re = /^zh[-_]?(TW|Hant)/i;
    else if (prefix === 'zh-HK') re = /^(zh[-_]?(HK|yue)|yue)/i;
    else re = /^zh[-_]?(CN|Hans|SG)/i;
    for (var i = 0; i < voices.length; i++) if (voices[i] && re.test(voices[i].lang || '')) return voices[i];
    return null;
  }
  function voiceFor(lang) {
    if (voiceCache[lang] !== undefined) return voiceCache[lang];
    var vs = getVoices(), v = null;
    if (!vs.length) return null;
    var order = (lang === 'zh-HK') ? ['zh-HK', 'zh-TW', 'zh-CN'] : (lang === 'zh-TW' ? ['zh-TW', 'zh-CN'] : ['zh-CN', 'zh-TW']);
    for (var i = 0; i < order.length && !v; i++) v = matchVoice(vs, order[i]);
    if (!v) { for (var j = 0; j < vs.length && !v; j++) if (/^zh/i.test(vs[j].lang || '')) v = vs[j]; }
    if (v) voiceCache[lang] = v;
    return v;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.addEventListener('voiceschanged', function () { voiceCache = {}; }); } catch (e) {}
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'zh-CN';
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      var v = voiceFor(lang);
      if (v) u.voice = v;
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
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = 'zh-CN'; u.rate = rate; u.pitch = 1;
    var v = voiceFor('zh-CN');
    if (v) u.voice = v;
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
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
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ 🔥 Daily 3-Min Quest (Duolingo-style checklist, persisted per day) ═══════════════ */
  function questToday() { return dayStr(new Date()); }
  function loadQuest() {
    var q = { date: '', listen: 0, save: 0, quiz: 0, done: false };
    try { var s = JSON.parse(store.get(LS.quest) || 'null'); if (s && typeof s === 'object') q = extend(q, s); } catch (e) {}
    if (q.date !== questToday()) {
      q = { date: questToday(), listen: 0, save: 0, quiz: 0, done: false };
      store.set(LS.quest, JSON.stringify(q));
    }
    state.quest = q;
    return q;
  }
  function questSave() {
    state.quest.date = questToday();
    store.set(LS.quest, JSON.stringify(state.quest));
  }
  function questDoneCount() {
    var q = state.quest;
    return (q.listen >= 3 ? 1 : 0) + (q.save >= 1 ? 1 : 0) + (q.quiz >= 1 ? 1 : 0);
  }
  function questStep(kind) {
    var q = loadQuest();
    if (kind === 'listen') { if (q.listen < 3) q.listen++; else return; }
    else if (kind === 'save') { if (q.save < 1) q.save = 1; else return; }
    else if (kind === 'quiz') { if (q.quiz < 1) q.quiz = 1; else return; }
    else return;
    var justDone = false;
    if (!q.done && q.listen >= 3 && q.save >= 1 && q.quiz >= 1) { q.done = true; justDone = true; }
    questSave();
    renderQuest();
    if (justDone) showToast(t('questDone'));
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = loadQuest();
    var done = questDoneCount();
    var steps = [
      { ico: '🔊', ok: q.listen >= 3, label: t('questListen'), num: Math.min(q.listen, 3) + '/3' },
      { ico: '⭐', ok: q.save >= 1, label: t('questSave'), num: (q.save >= 1 ? '1/1' : '0/1') },
      { ico: '🎮', ok: q.quiz >= 1, label: t('questQuiz'), num: (q.quiz >= 1 ? '1/1' : '0/1') }
    ];
    var pct = Math.round((done / 3) * 100);
    box.classList.toggle('is-complete', !!q.done);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-prog' + (q.done ? ' is-done' : '') + '">' + esc(fmt('questProgress', { n: done })) + '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<ul class="quest-steps">' + steps.map(function (s) {
        return '<li class="quest-step' + (s.ok ? ' is-done' : '') + '"><span class="qs-ico" aria-hidden="true">' + (s.ok ? '✅' : s.ico) + '</span><span class="qs-txt">' + esc(s.label) + '</span><span class="qs-num">' + esc(s.num) + '</span></li>';
      }).join('') + '</ul>' +
      (q.done ? '<p class="quest-done">' + esc(t('questDone')) + '</p>' : '');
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
  var TAB_IDS = ['pinyin', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood', 'review', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pinyin') renderPy();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') renderPatterns();
    else if (tab === 'survival') renderSurv();
    else if (tab === 'dialects') renderDialects();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'places') renderPlaces();
    else if (tab === 'cfood') renderCfood();
    else if (tab === 'review') renderReview();
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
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
    $('#patList').innerHTML = list.map(patCard).join('');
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
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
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

  /* ═══════════════ VIBE SLIDER (50) + RIZZ (30) ═══════════════ */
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

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['vocab', 'vibe', 'rizz', 'patterns', 'survival', 'dialects', 'textbook', 'places', 'cfood'];
  var GS_BADGE = { vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', dialects: 'gsDialects', textbook: 'gsTextbook', places: 'gsPlaces', cfood: 'gsCfood' };
  var GS_TAB = { vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', dialects: 'dialects', textbook: 'textbook', places: 'places', cfood: 'cfood' };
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
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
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
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; }
    else if (key === 'dialects') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'places') { }
    else if (key === 'cfood') { }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }

  /* ═══════════════ Pro modal & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', dialects: 'proNoteDialects', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric' };
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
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

  /* ── Vibe Lab Quiz (active temperature quiz from the 50 Vibe trios) ── */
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

    // 🖼️ 9:16 travel emergency wallpaper
    if (tgt.closest('#wallDownload')) { wallDownload(); return; }
    if (tgt.closest('#wallShare')) { wallShare(); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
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
    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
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
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); renderPatterns(); return; }
    // Patterns search clear
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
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
      renderPatterns();
    }
    if (tgt && tgt.id === 'vocSearch') {
      state.vocQuery = tgt.value || '';
      state.vocPage = 1;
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
      wallImg.src = 'assets/baopop-mascot.png';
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
    renderLab: renderLab
  };
})();
