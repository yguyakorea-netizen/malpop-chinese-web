/* MalPop Chinese v1.1 — app logic
   Pure vanilla JS. No external requests, no CDN.
   Data files: data-pinyin.js · data-patterns.js + data-patterns-pack2.js ·
   data-survival.js + data-survival-pack2.js · data-dialects.js · data-textbook.js
   TTS: Web Speech API (zh-CN / zh-TW / zh-HK) with a safe silent fallback. */
(function () {
  'use strict';

  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_zh_lang_v1', phon: 'malpop_zh_phon_v1', pro: 'malpop_zh_pro_v1',
    streak: 'malpop_zh_streak_v1', saved: 'malpop_zh_saved_v1', quiz: 'malpop_zh_quiz_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'es', 'ja'];
  var state = {
    lang: 'en', tab: 'pinyin', phon: true,
    pyFilter: 'all', pySel: 'tone-1',
    patLevel: 'all', patQuery: '',
    survCat: 'all', survQuery: '', survPage: 1,
    dialRegion: 'all', dialOpen: null,
    saved: {},
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ═══════════════ i18n (4 learner UI languages: EN · KO · ES · JA) ═══════════════ */
  var I18N = {
    en: {
      wpText: 'chinese.malpop.com · v1.1',
      langAria: 'Learner language',
      streakOne: '🔥 Day 1 streak', streakMany: '🔥 {n}-day streak',
      heroTitle: 'Speak real Chinese,<br>one pop at a time.',
      heroSub: '5 tones + 40 syllables · {pat} patterns · {surv} survival phrases · {dial} regional swaps · {tb} textbook vs real',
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
      proNotePatterns: 'PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns — 9 per level — are open now.',
      survTitle: 'Travel Survival — {surv} phrases',
      survSub: '6 real-life situations × 40 phrases. Tap 🔊 to listen, 🐢 for slow, ⭐ to save for later.',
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
      dialSub: 'Mainland vs Taiwan · Cantonese · Shanghainese · Beijing. Same meaning, different vibe.',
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
      proTitle: 'MalPop Pro', proSub: 'Unlock every PRO phrase, regional card, textbook-vs-real card and future packs.',
      priceMonthly: 'Monthly', priceMonthlySub: 'Cancel anytime', priceYearly: 'Yearly', priceYearlySub: '7-day trial at launch · $4.17/mo', saveBadge: 'SAVE 40%', priceLifetime: 'Launch Lifetime', priceLifetimeSub: 'Launch price · keep forever',
      perMo: '/mo', perYr: '/yr', once: 'once',
      proCta: 'Pro opens at Google Play launch', proFine: 'This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.',
      proNoteGeneric: 'PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.',
      proNoteSurvival: 'PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 6 in every category — are open now.',
      proNoteDialects: 'PRO regional cards ({dialP} of {dial}) unlock with MalPop Pro. {dialS} SAMPLE cards — 10 Mainland vs Taiwan and 5 in every other region — are open now.',
      proNoteTextbook: 'PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. The first {tbS} SAMPLE cards are open now.',
      qaUnlock: 'QA preview: unlock everything on this device', qaLock: 'QA preview: lock again',
      proUnlockedToast: 'Pro preview is on — every PRO item is unlocked.', proLockedToast: 'Pro preview off — SAMPLE limits restored.',
      soonToast: 'Pro opens at launch — enjoy the SAMPLE items for now.',
      close: 'Close',
      footTerms: 'Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.',
      footPrivacy: 'Privacy Policy', footContact: 'Contact', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.1',
      ttsUnsupported: 'Speech is not available on this browser — read the pinyin aloud instead.'
    },
    ko: {
      wpText: 'chinese.malpop.com · v1.1',
      langAria: '학습 언어',
      streakOne: '🔥 1일 연속', streakMany: '🔥 {n}일 연속',
      heroTitle: '진짜 중국어를,<br>한 음씩.',
      heroSub: '성조 5개 + 음절 40 · 패턴 {pat} · 여행 생존 {surv}문장 · 지역 비교 {dial} · 교과서 vs 현실 {tb}',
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
      proNotePatterns: 'PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열려요. SAMPLE {patS}개(레벨마다 9개)는 지금 열려 있어요.',
      survTitle: '여행 생존 회화 — {surv}문장',
      survSub: '실생활 6가지 상황 × 40문장. 🔊 듣기, 🐢 느리게, ⭐ 저장까지 한 화면에서.',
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
      dialSub: '본토 vs 대만 · 광둥어 · 상하이어 · 베이징 말. 같은 뜻, 완전히 다른 분위기.',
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
      proTitle: 'MalPop Pro', proSub: '모든 PRO 문장, 지역 카드, 교과서 vs 현실 카드와 앞으로의 팩을 열어요.',
      priceMonthly: '월간', priceMonthlySub: '언제든 해지', priceYearly: '연간', priceYearlySub: '출시 시 7일 무료 체험 · 월 $4.17', saveBadge: '40% 할인', priceLifetime: '출시 평생권', priceLifetimeSub: '출시가 · 영구 소장',
      perMo: '/월', perYr: '/년', once: '1회',
      proCta: 'Pro는 Google Play 출시와 함께 열려요', proFine: '이 웹 미리보기는 자유롭게 둘러볼 수 있어요. 앱 출시 시 Google Play 결제로 Pro가 열립니다.',
      proNoteGeneric: 'PRO 항목은 출시 시 MalPop Pro로 열려요. SAMPLE 표시된 내용은 지금 바로 볼 수 있어요.',
      proNoteSurvival: 'PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열려요. SAMPLE {survS}개(카테고리마다 6개)는 지금 열려 있어요.',
      proNoteDialects: 'PRO 지역 카드({dial}개 중 {dialP}개)는 MalPop Pro로 열려요. SAMPLE {dialS}개(본토 vs 대만 10개, 다른 지역 각 5개)는 지금 열려 있어요.',
      proNoteTextbook: 'PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열려요. 앞의 {tbS}개 SAMPLE 카드는 지금 열려 있어요.',
      qaUnlock: 'QA 미리보기: 이 기기에서 전부 잠금 해제', qaLock: 'QA 미리보기: 다시 잠금',
      proUnlockedToast: 'Pro 미리보기가 켜졌어요 — 모든 PRO 항목이 열렸어요.', proLockedToast: 'Pro 미리보기를 껐어요 — SAMPLE 제한이 돌아왔어요.',
      soonToast: 'Pro는 출시와 함께 열려요 — 지금은 SAMPLE 항목을 즐겨 주세요.',
      close: '닫기',
      footTerms: '약관: 교육용 미리보기입니다. SAMPLE 항목은 누구나 볼 수 있고 PRO 항목은 MalPop Pro로 열려요. 모든 문장은 직접 만든 오리지널 콘텐츠이며 교재·방송·출판사의 글을 복제하지 않았어요.',
      footPrivacy: '개인정보처리방침', footContact: '문의', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.1',
      ttsUnsupported: '이 브라우저에서는 음성 재생이 안 돼요 — 병음을 소리 내어 읽어 보세요.'
    },
    es: {
      wpText: 'chinese.malpop.com · v1.1',
      langAria: 'Idioma de estudio',
      streakOne: '🔥 Racha de 1 día', streakMany: '🔥 Racha de {n} días',
      heroTitle: 'Habla chino de verdad,<br>pop a pop.',
      heroSub: '5 tonos + 40 sílabas · {pat} patrones · {surv} frases de supervivencia · {dial} comparaciones regionales · {tb} libro vs realidad',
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
      proNotePatterns: 'Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} SAMPLE — 9 por nivel — ya están abiertos.',
      survTitle: 'Supervivencia viajera — {surv} frases', survSub: '6 situaciones reales × 40 frases. Toca 🔊 para escuchar, 🐢 para lento y ⭐ para guardar.',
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
      dialSub: 'China continental vs Taiwán · cantonés · shanghainés · Pekín. Mismo significado, otra vibra.',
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
      proTitle: 'MalPop Pro', proSub: 'Desbloquea cada frase PRO, tarjeta regional, tarjeta libro-vs-real y los próximos packs.',
      priceMonthly: 'Mensual', priceMonthlySub: 'Cancela cuando quieras', priceYearly: 'Anual', priceYearlySub: 'Prueba de 7 días al lanzarse · $4.17/mes', saveBadge: 'AHORRA 40%', priceLifetime: 'Vitalicio de lanzamiento', priceLifetimeSub: 'Precio de lanzamiento · para siempre',
      perMo: '/mes', perYr: '/año', once: 'único',
      proCta: 'Pro abre con el lanzamiento en Google Play', proFine: 'Esta vista previa web es libre de explorar. Pro se desbloquea con la facturación de Google Play cuando salga la app.',
      proNoteGeneric: 'Los elementos PRO se desbloquean con MalPop Pro al lanzarse. Todo lo marcado como SAMPLE ya es tuyo.',
      proNoteSurvival: 'Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 6 por categoría — ya están abiertas.',
      proNoteDialects: 'Las tarjetas regionales PRO ({dialP} de {dial}) se desbloquean con MalPop Pro. {dialS} SAMPLE — 10 de China continental vs Taiwán y 5 en cada otra región — ya están abiertas.',
      proNoteTextbook: 'Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. Las primeras {tbS} SAMPLE ya están abiertas.',
      qaUnlock: 'Vista previa QA: desbloquear todo en este dispositivo', qaLock: 'Vista previa QA: bloquear de nuevo',
      proUnlockedToast: 'Vista previa Pro activada: todo el contenido PRO está abierto.', proLockedToast: 'Vista previa Pro desactivada: vuelven los límites SAMPLE.',
      soonToast: 'Pro abre en el lanzamiento: disfruta por ahora de los elementos SAMPLE.',
      close: 'Cerrar',
      footTerms: 'Términos: vista previa educativa. Los elementos SAMPLE son de acceso libre; los PRO se desbloquean con MalPop Pro. Todas las frases son contenido original, no copiado de libros, programas ni editoriales.',
      footPrivacy: 'Política de privacidad', footContact: 'Contacto', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.1',
      ttsUnsupported: 'La voz no está disponible en este navegador: lee el pinyin en voz alta.'
    },
    ja: {
      wpText: 'chinese.malpop.com · v1.1',
      langAria: '学習言語',
      streakOne: '🔥 連続 1 日', streakMany: '🔥 連続 {n} 日',
      heroTitle: '本物の中国語を、<br>ひと口ずつ。',
      heroSub: '声調5＋音節40 · パターン{pat} · 旅行サバイバル{surv}フレーズ · 地域比較{dial} · 教科書 vs リアル{tb}',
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
      proNotePatterns: 'PRO パターン（{pat}中{patP}）は MalPop Pro で開放。SAMPLE {patS}（各レベル9つ）は今すぐ見られます。',
      survTitle: '旅行サバイバル — {surv}フレーズ', survSub: '6つの実場面 × 40フレーズ。🔊で聞く、🐢でゆっくり、⭐で保存。',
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
      dialSub: '中国本土 vs 台湾 · 広東語 · 上海語 · 北京弁。同じ意味、まったく違うニュアンス。',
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
      proTitle: 'MalPop Pro', proSub: 'すべてのPROフレーズ、地域カード、教科書vsリアルカードと今後のパックを解禁。',
      priceMonthly: '月額', priceMonthlySub: 'いつでも解約可', priceYearly: '年額', priceYearlySub: 'リリース時7日間トライアル · 月$4.17', saveBadge: '40% オフ', priceLifetime: 'リリース版 生涯プラン', priceLifetimeSub: 'リリース価格 · ずっと使える',
      perMo: '/月', perYr: '/年', once: '一回',
      proCta: 'Pro は Google Play リリース時に開放', proFine: 'このウェブプレビューは自由に閲覧できます。アプリのリリース時に Google Play 課金で Pro が開放されます。',
      proNoteGeneric: 'PRO 項目はリリース時に MalPop Pro で開放されます。SAMPLE 表示の内容は今すぐ見られます。',
      proNoteSurvival: 'PRO フレーズ（{surv}中{survP}）は MalPop Pro で開放。SAMPLE {survS}（各カテゴリ6つ）は今すぐ見られます。',
      proNoteDialects: 'PRO 地域カード（{dial}中{dialP}）は MalPop Pro で開放。SAMPLE {dialS}（本土 vs 台湾10、他の地域各5）は今すぐ見られます。',
      proNoteTextbook: 'PRO 教科書vsリアルカード（{tb}中{tbP}）は MalPop Pro で開放。最初の{tbS}枚の SAMPLE は今すぐ見られます。',
      qaUnlock: 'QA プレビュー：この端末で全部解禁', qaLock: 'QA プレビュー：再びロック',
      proUnlockedToast: 'Pro プレビューがオン — すべての PRO 項目が解禁されました。', proLockedToast: 'Pro プレビューをオフ — SAMPLE 制限に戻りました。',
      soonToast: 'Pro はリリース時に開放 — 今は SAMPLE 項目をお楽しみください。',
      close: '閉じる',
      footTerms: '規約：教育用プレビュー。SAMPLE 項目は自由に閲覧でき、PRO 項目は MalPop Pro で開放されます。すべてのフレーズはオリジナルで、教科書・番組・出版社の文章を複製していません。',
      footPrivacy: 'プライバシーポリシー', footContact: 'お問い合わせ', footCopy: '© 2026 Onvia Trading Inc. · MalPop Chinese v1.1',
      ttsUnsupported: 'このブラウザでは音声再生ができません — ピンインを声に出して読んでみましょう。'
    }
  };

  function t(key) {
    var d = I18N[state.lang] || I18N.en;
    var v = d[key] != null ? d[key] : (I18N.en[key] != null ? I18N.en[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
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
    var lv = { beginner: 0, travel: 0, daily: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    return {
      tones: (py.tones || []).length, syl: (py.syllables || []).length,
      pat: pt.length, patS: tierCount(pt), patP: pt.length - tierCount(pt),
      patB: lv.beginner, patT: lv.travel, patD: lv.daily,
      surv: sv.length, survS: tierCount(sv), survP: sv.length - tierCount(sv),
      dial: dl.length, dialS: tierCount(dl), dialP: dl.length - tierCount(dl),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb)
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(tones|syl|patB|patT|patD|patS|patP|pat|survS|survP|surv|dialS|dialP|dial|tbS|tbP|tb)\}/g, function (m, k) {
      return c[k] != null ? c[k] : m;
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
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      var v = voiceFor(lang);
      if (v) u.voice = v;
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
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
    updateStreak();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
  }

  /* ═══════════════ Tabs ═══════════════ */
  function renderTab(tab) {
    if (tab === 'pinyin') renderPy();
    else if (tab === 'patterns') renderPatterns();
    else if (tab === 'survival') renderSurv();
    else if (tab === 'dialects') renderDialects();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    ['pinyin', 'patterns', 'survival', 'dialects', 'textbook', 'quiz'].forEach(function (id) {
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
        '<svg class="tone-curve" viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d="' + esc(it.svg) + '"></path></svg>' +
        '<span class="tone-mark">' + esc(it.example.pinyin) + '</span>' +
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
        '<span class="pt-char" lang="zh-Latn-pinyin">' + esc(it.pinyin) + '</span>' +
        '<span class="pt-rom" lang="zh-Hans">' + esc(it.hanzi) + '</span></button>';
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
      var hay = [it.hanzi, it.pinyin, it.t[state.lang], it.t.en, c ? pick(c.name) : ''].join(' ');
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
        parts.push(e.h, e.p, e.t[state.lang], e.t.en);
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

  /* ═══════════════ Pro modal & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', dialects: 'proNoteDialects', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', generic: 'proNoteGeneric' };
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
      else { state.saved[sid] = true; showToast(t('survSavedOn')); }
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
  }
  function onDocKey(e) {
    if (e.key === 'Escape') closePro();
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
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

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreak();
    updateProPill();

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
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    openPro: openPro,
    startQuiz: startQuiz
  };
})();
