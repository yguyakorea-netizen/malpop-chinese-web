# MalPop Chinese v2.4 — web app (cn.malpop.com) · 10 learner UI languages · 🃏 Vocab 6,000 + 3D swipe flashcard · 🧳 Survival 2,000 · 🏆 13,000-item club

## What's new — 🎙️ Free-sample native MP3 (2026-12-30) · `audio/sample/` 163 clips · MP3-first playback

| Area | Detail |
| --- | --- |
| 🔊 **`audio/sample/` · 163 native MP3s** | 1.3 MB · **24 kHz mono · 48 kbps · loudnorm −16 LUFS** (TP −1.5 dB · limiter 0.85) · silence-trimmed (20 ms lead / 60 ms tail) · voice **Sulafat** (standard Mandarin, `speech` tool) · 163/163 integrity PASS (0 decode errors · 0 clipping · 0 silence) · faster-whisper ASR zh check: **155/163 pinyin-identical**, 158/163 ≥ 0.95 (exceptions: 一 heard as "E", 喝 heard as "啊", 侬好 heard as "能猴", Cantonese 唔該 heard as 謝謝 — ASR limits, all clips re-rolled for the best take) · F0 contour check of the 5 tone clips + 40 syllable tiles: flat/rising/dip/falling shapes match every tile tone (re-rolled 13 tone-mismatched takes) |
| 📚 **Coverage (first-exposure SAMPLE cards only)** | **Sounds 44** (5 tone examples 妈麻马骂吗 + 40 pinyin syllable tiles · 马 shared by tone-3 & py-03 · 便 tile plays 便宜 piányi) · **Vocab 40** (20 categories × first SAMPLE word + example) · **Survival 18** (18 situations × first SAMPLE phrase) · **Patterns 12** (3 levels × first 2 × 2 examples) · **Vibe 12** (first 4 sets × 3 temperatures) · **Rizz 6** (6 SAMPLE groups × 1) · **Regional 12** (6 regions × standard + regional) · **Textbook 8** (first 4 cards × textbook + real) · **Glue 15** (all 15 SAMPLE example sentences) → **167 slots → 163 unique clips** (好 吃 人 钱 shared with the syllable tiles) |
| 🎧 **MP3-first player in `app.js`** | `SAMPLE_AUDIO_MAP` (exact Chinese text → clip id · `sampleAudioFor(text)`) + one shared `<audio>` element (`playMp3 / stopMp3 / mp3El`) · **playbackRate 1.0x listen · 0.8x slow · 0.75x via `speak(text, 0.75)` · 🔁 3× loop 1.0 → 0.8 → 1.0** · wired into `speak()` (all 🔊 / 🐢 / tone / syllable buttons) · `speakLoop3()` → `speakRaw()` · 3D flashcard auto-play (`fcAutoSpeak`) · hands-free player (`hfSpeak`, zh-CN lines) · any unmapped text, missing / broken file, blocked autoplay or an Audio-less device **falls back to speechSynthesis zh-CN / zh-TW / zh-HK** · `stopLoop / stopMp3 / hfClose` stop the clip · QA hooks `MalPopZH.sampleAudioFor · sampleAudioMap · mp3State` |
| 🗣️ **Voices** | 162 clips `Sulafat` (speech tool) · 1 Cantonese clip (`dl-cantonese-01-b` 唔該) `edge-tts zh-HK-HiuMaanNeural` — the speech tool reads Cantonese characters in Mandarin · py-40 便 tile reads 便宜 (piányi) so the pián reading is correct |
| 🌐 **Cache-bust / docs** | `index.html` → `app.js?v=20261230s1` · 13,000 data · privacy.html · 10 UI languages · Pro lock untouched |
| ✅ **QA** | `python3 qa/verify_sample_mp3.py` — **36 local checks** (all 163 MP3s HTTP 200 · every tab's first mapped 🔊 plays `<audio>` · 0.8x / 0.75x / 3× loop rates · broken-MP3 → speechSynthesis fallback · Pro lock · search 13,000 · 0 console errors · 0 overflow · mobile 390×844 + desktop 1280×900) · `qa/verify_v24.py` **162/162** (TTS stub disables `window.Audio` so the v2.4 checks keep exercising the speechSynthesis fallback path) · live QA evidence `downloads/cn-sample-mp3-live-2026-12-30.png` |

## What's new in v2.4 (2026-12-29) — the 13,000-item club (Vocab 6,000 · Survival 2,000)

| Area | v2.4 |
| --- | --- |
| 📚 **Vocab 6,000** (`5,000 → 6,000`, **+1,000**) | `data-vocab-ext2k.js` (**lazy-loaded** right after `data-vocab-ext1k.js` inside `ensureVocabExt1` → `ensureVocabExt2` — never on the initial screen) · `packId: ext2-1000` · ids `vc2-<cat>-1…100` · **10 NEW categories × 100**: 🎵 Music & Live Shows · 🐾 Pets & Animals · ⚽ Sports & Fitness · 🚗 Cars & Driving · 🌿 Nature & Outdoors · 🌦️ Weather & Seasons · 🏫 School & Study · 🏮 Festivals & Traditions · 🎮 Games & Hobbies · 🎨 Art & Crafts · **50 SAMPLE (5 per category) / 950 PRO** · `{zh, pinyin, t{en,ko,es,ja}, ex{zh, pinyin, t{en,ko,es,ja}}, tier}` · **0 normalized Hanzi + example duplicates vs the 5,000** · word-grouped tone-marked pinyin (char-aware 一/不 sandhi) · TTS `zh-CN` |
| 🧳 **Survival 2,000** (`1,000 → 2,000`, **+1,000**) | `data-survival-pack5.js` (**lazy-loaded**, `ensureSurvivalPack` chains pack 4 → pack 5) · `packId: pack5-1000` · ids `sv5-<cat>-01…100` · **10 NEW categories × 100**: 🏦 Bank & Money Exchange · 🚓 Police & Lost Items · 🎫 Tickets & Attractions · 📱 SIM & Mobile Data · 📦 Post & Parcels · 💇 Hair Salon & Barber · 🧺 Laundry & Repairs · 🚄 Train & Long-distance Bus · 🍻 Bar & Night Market · 🏠 Rent & Apartment → **18 situations** (8 core × 125 + 10 new × 100) · **50 SAMPLE (5 per category) / 950 PRO** · `{hanzi, pinyin, t{en,ko,es,ja}, tip{en,ko,es,ja}, tier, packId}` · **0 duplicates vs the 1,000** |
| 🔍 **Global search** | **13,000 items** (vocab 6,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 2,000 · dialects 400 · textbook 300 · places 30 · cfood 30 · business 140 · humor 300 · literal 200 · connectors 300) — `gsInvalidate()` rebuilds after ext2k / pack5 arrive |
| 🧮 **Fallback totals** | `VOC_EXT2_TOTAL = 1000` (+50 SAMPLE) and `SURV_PACK5_TOTAL = 1000` (+50 SAMPLE) keep every count at **6,000 / 2,000 → 13,000** before the lazy chunks arrive (`dataCounts()` adds them; `vocabExt2Loaded()` detects `ext2-1000` · `survPack5Loaded()` detects `pack5-1000`) |
| 🌐 **i18n / copy** | `I18N_V24` (10 languages · `wpText` / `footCopy` v2.4 · `vocSub` 20 categories — 10 core × 500 + 10 new themes × 100 · `survSub` 18 situations — 8 core × 125 + 10 new × 100) · meta/OG/Twitter v2.4 · `og-card.png` refreshed (`?v=13000`) · `package.json 2.4.0` · `manifest.json` |
| ✅ **QA** | `python3 qa/verify_v24.py` (local Playwright 390×844 + 1280×900) · `python3 qa/verify_live_v24.py` (live https://cn.malpop.com/ + evidence `downloads/malpop-cn-13k-live-2026-12-29.png`) |

## What's new in v2.3 (2026-12-28) — Vocab 5,000 + 🃏 3D swipe flashcard

| Area | v2.3 |
| --- | --- |
| 📚 **Vocab 5,000** (`4,000 → 5,000`, **+1,000**) | `data-vocab-ext1k.js` (**lazy-loaded** right after `data-vocab-pack5.js` inside `ensureVocabPack` — never on the initial screen) · `packId: ext1-1000` · ids `vc-<cat>-401…500` · **10 categories × 500** · **50 SAMPLE (5 per category) / 950 PRO** · everyday / HSK / travel / business / trend essentials · **0 normalized Hanzi + example duplicates vs the first 4,000** · 4-language `t` + example (`en·ko·es·ja`) · pinyin + example pinyin · TTS `zh-CN` |
| 🃏 **3D swipe flashcard** | List ↔ Flashcard toggle (`#vocModeList` / `#vocModeFlash`) · **3D flip** (perspective 1200px + `rotateY(180deg)` · front 中文 + 병음 ↔ back 뜻 + 예문) on tap / `Space` · **swipe ←/→** (pointer/touch drag + `←` `→` keys): **← 아직 헷갈려 → auto-registers in the 🔁 Review Notebook (SRS `vocab|<id>`)**, **→ 외웠어!** → next · **🔀 Shuffle** (seeded Fisher–Yates over the active filter, all 5,000 or one category 500) · **▶ Auto-play** (中文 1.0x → flip to meaning → 예문 1.0x → next; 🎧 Hands-Free button starts the full Hands-Free player on the Vocab source) · **N / M progress bar** (`1 / 5,000`) · category filter pills shared with the list · ⭐ save · Pro-gated cards open the Pro sheet |
| 🔍 **Global search** | 10,000 → **+1,000 items** (vocab 5,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 1,000 · dialects 400 · textbook 300 · places 30 · cfood 30 · business 140 · humor 300 · literal 200 · connectors 300) — `gsInvalidate()` rebuilds after ext1k arrives |
| 🧮 **Fallback totals** | `VOC_EXT1_TOTAL = 1000` (+50 SAMPLE) keeps every count at **5,000** before the lazy chunk arrives (`dataCounts()` adds `VOC_PACK5_TOTAL` + `VOC_EXT1_TOTAL`; `vocabExt1Loaded()` detects `ext1-1000`) |
| 🌐 **i18n / copy** | `I18N_V23` (10 languages · 22 new keys: `fc*` flashcard UI + `vocSub` ×500 + live bar/footer `v2.3`) · 479 keys in every language · meta/OG/Twitter v2.3 · `og-card.png` refreshed (cache-busted) · `package.json 2.3.0` · `manifest.json` |
| ✅ **QA** | `python3 qa/verify_v23.py` — **155 checks** (v2.2 126 + 29 new: lazy ext1k · Vocab 5,000 data · flashcard toggle · 3D flip · Space · ←/→ SRS & Got it · pointer swipe · nav buttons · PRO lock → Pro sheet · shuffle · auto-play TTS chain · Hands-Free link · ⭐ save · category filter · search-index check · i18n fc keys KO/JA · v2.3 meta/OG) · `qa/verify_live_v23.py` live QA |

## What's new in v2.2 (2026-12-28) — the 10,000-item club

| Area | v2.2 |
| --- | --- |
| 📚 **Vocab 4,000** (`3,000 → 4,000`, **+1,000**) | `data-vocab-pack5.js` (**lazy-loaded** — never on the initial screen; `ensureVocabPack` loads it the first time the 📚 tab, 🔍 Search or 🎧 Hands-free needs it) — ids `vc-<cat>-301…400` across the same 10 categories (food · shop · place · verb · adj · time · home · health · people · work) → **10 categories × 400** · `{zh, pinyin, t{en,ko,es,ja}, ex{zh, pinyin, t{en,ko,es,ja}}, tier}` · **50 SAMPLE** (first 5 of every category) / 950 PRO → totals **250 SAMPLE / 3,750 PRO** · 1,000 unique examples with 0 collisions vs the 3,000 · 4-language meaning + example |
| 🧳 **Survival 1,000** (`400 → 1,000`, **+600**) | `data-survival-pack4.js` (**lazy-loaded**, `ensureSurvivalPack`) — ids `sv4-<cat>-01…75` in the same 8 categories (food · taxi · shop · hotel · cafe · emg · airport · hospital) → **8 × 125** · all PRO (sample stays 48) · `{hanzi, pinyin, t{en,ko,es,ja}, tip{en,ko,es,ja}, tier, packId:'pack4-600'}` |
| 🌏 **Regional & Dialects 400** (`200 → 400`, **+200**) | `data-dialects-pack3.js` (eager, loaded right after `data-dialects-pack2.js`) — ids `dl-<region>-…`: tw +70 (85→**155**) · cantonese +30 (36→**66**) · shanghai +25 (**50**) · beijing +25 (**50**) · sichuan +25 (**40**) · dongbei +25 (**39**) · 4-language scene/meaning/note · sample stays 35 |
| 📚 **Textbook vs Real 300** (`100 → 300`, **+200**) | `data-textbook-pack2.js` (eager) — ids `tb-101…300` · all PRO (sample stays 20) · `{scene, textbook{hanzi,pinyin,lang}, real{hanzi,pinyin,lang}, meaning{4}, note{4}}` |
| 🔗 **Glue Words 300** (`100 → 300`, **+200**) | `data-connectors-pack2.js` (lazy — loaded right after `data-connectors-100.js` inside `ensureConnectors`) — ids `cg-101…300`: 40 connectors · 40 adverbs · 40 particles · 40 fillers · 40 casual↔polite pairs → **5 categories × 60** · all PRO (the 15 SAMPLE stay on pack 1) · 4-language `t` + `easy` + example |
| 🔍 **Global search** | 7,800 → **10,000 items** (vocab 4,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 1,000 · dialects 400 · textbook 300 · places 30 · cfood 30 · business 140 · humor 300 · literal 200 · connectors 300) · 13 groups |
| 🧮 **Fallback totals** | `VOC_PACK5_TOTAL = 1000` (+50 SAMPLE) and `SURV_PACK4_TOTAL = 600` keep every count on the first screen at **4,000 / 1,000** before the two lazy core chunks arrive (`dataCounts()` merges them until `pack5-1000` / `pack4-600` is loaded) |
| 🌐 **Layout / copy** | All 15 tabs, the symmetric grid, hero subtitle, meta/OG/Twitter copy, `package.json 2.2.0`, `manifest.json`, live bar `cn.malpop.com · v2.2`, footer v2.2 and the 10-language UI strings updated (Vocab `10 categories × 400` · Survival `8 situations × 125` · Glue Words 300 / 15 sample / 285 Pro) |
| ✅ **QA** | `python3 qa/verify_v22.py` — **126 checks** (v2.1 114 + 12 new: lazy core packs · first-screen fallback counts · tab labels · Vocab 4,000 / Survival 1,000 / Textbook 300 / Glue 300 data · 10,000 search index · new-item search hits) · `python3 qa/verify_live_v22.py` — **69 checks** against https://cn.malpop.com/ + evidence `downloads/malpop-cn-10k-live-2026-12-28.png` · chart `downloads/malpop-chinese-v2-2-preview-2026-12-28.png` |

## What's new in v2.1 (2026-12-28)

| Area | v2.1 |
| --- | --- |
| 🔗 **Glue Words 100** | `data-connectors-100.js` (lazy-loaded — never on initial screen) — **5 categories × 20**: 🔗 Connectors (`但是` `不过` `所以` `而且` `其实` `顺便` `也就是说` `那` `虽然` `因为` `另外` `还是` `或者` `总之` `不然` `哪怕` `然后` `只要` `于是` `甚至`) · ✨ Adverbs (`特别` `有点` `挺` `居然` `果然` `简直` `一直` `马上` `干脆` `稍微` `本来` `刚好` …) · 🏷️ Particles (`的` `得` `地` `了` `着` `过` `吗` `呢` `吧` `啊` `呀` `啦` `嘛` `呗` …) · 🗣️ Fillers (`那个` `就是` `怎么说呢` `怪不得` `说白了` `对了` `诶` `哇` `没事` `行吧` …) · ⚖️ Casual ↔ Polite pairs (`可是↔不过` `因为↔由于` `啥↔什么` `咋了↔怎么了` `没事↔没关系` `咋↔怎么` `咋办↔怎么办` `干嘛↔做什么` `行↔可以` `谢啦↔谢谢` …) · **15 SAMPLE (first 3 of every category) / 85 PRO** · 0 duplicate ids · 0 duplicate (cat, zh) · 100 unique examples |
| 💡 **Beginner-friendly** | Guide box on top of the panel — 🔎 "What is it? — plain and simple": 접속사 = 문장 이어 주는 풀 · 부사 = 느낌 꾸며 주는 말 · 조사 = 역할·느낌 꼬리표 · 추임새 = 자연스러운 쿠션 말 · 편한 말 ↔ 정중한 말. Every card: `💡 In plain words` one-line meaning (4 languages EN·KO·ES·JA) + `🗣️ Example` (Hanzi · pinyin · 4-language) + `🔊 1.0x` / `🐢 0.8x` / `🔁 3× Loop` / `🔖 Bookmark` / `🔁 Review (SRS)` + `🎧 Hands-Free` on the tab (plays the 15 SAMPLE examples) |
| 🐛 **Search badge fix** | The 🔍 Search modal was leaking internal i18n keys (`gsVocab` · `gsVibe` · `gsRizz` · `gsPatterns` · `gsSurvival` · `gsDialects` · `gsTextbook`) in the result group headers — replaced `GS_BADGE` with **`GS_LABEL`** and added all 7 missing labels + `gsConnectors` in **10 UI languages** (`📚 단어`, `💘 러브 & 리즈`, `🧩 패턴`, `🔗 연결어` …) · 0 raw `gs[A-Z]` keys in the modal across all 10 languages |
| 🔍 **Global search** | 7,700 → **7,800** items (… + connectors 100) · 13 groups · glue words searchable by Hanzi, pinyin, meaning, easy line, example and polite pair |
| 🌐 **Layout** | **15 tabs** in a symmetric grid — mobile 3 columns × 5 rows (15 equal cells) · desktop 5 columns × 3 rows (equal cells) · `🔗 Glue Words (100)` tab sits right after `🔄 Natural (200)` |
| ✅ **QA** | `python3 qa/verify_v21.py` — **114 checks** (v2.0 89 + 25 new: glue data · guide box · cards · pairs · filters · Pro gating · bookmark · SRS · TTS · Hands-free · search + jump · GS_LABEL 10-language fix · 15-tab grid) · `python3 qa/verify_live_v21.py` — live site checks + `downloads/malpop-cn-connectors-live-2026-12-28.png` |

## What's new in v2.0 (2026-12-28)

| Area | v2.0 |
| --- | --- |
| 🧩 **Core Patterns 3,000** | 1,000 base + **+2,000 extension** (`data-patterns-ext2k.js`, lazy-loaded — 10 categories × 200: greet · cafe · shop · directions · plans · help · request · polite · feelings · love) · all PRO · 1 example each · 4-language slot/nuance/example · 0 duplicates |
| 💼 **Business Chinese 140** | `data-business-140.js` (lazy) — 5 categories × 28 (email & WeChat · meetings & reports · schedules & refusals · negotiation & requests · titles & etiquette) · 20 SAMPLE / 120 PRO |
| 😂 **Humor & Hidden Meaning 300** | `data-humor-300.js` (lazy) — 6 categories × 50 (soft refusal · irony · banter · reading the room · idioms · dinners) · surface meaning vs real meaning + reading-the-room point · 30 SAMPLE / 270 PRO |
| 🔄 **Literal vs Natural 200** | `data-literal-200.js` (lazy) — 5 categories × 40 · ❌ literal → ✅ natural + one-line why · 20 SAMPLE / 180 PRO |
| 💘 **Love & Rizz 200** | `data-rizz-200.js` (eager) — 5 groups × 40: Cute compliments · Crush & flutter · Flirting · Confession & sincerity · Date & couple · the old 30 lines remapped (cute/smooth → compliment · drama → crush) · 12 SAMPLE · PG only |
| 🌡️ **Vibe Slider 100** | `data-vibe-pack2.js` (+50 sets → 10 categories × 10) · 10 SAMPLE / 90 PRO · 300 unique levels |
| 🌏 **Regional & Dialects 200** | `data-dialects-pack2.js` (+40: tw +15 · cantonese +6 · shanghai +5 · beijing +5 · sichuan +5 · dongbei +4) · 35 SAMPLE / 165 PRO |
| 🎙️ **Voice search (Pro)** | 🔍 Search modal → 🎙️ button · non-Pro sees the 👑 badge and the Pro sheet · Pro: Web Speech API, locale follows the 10 UI languages (`en-US · ko-KR · ja-JP · es-ES · vi-VN · th-TH · fr-FR · de-DE · id-ID · pt-BR`), transcript lands in the search box |
| 🎧 **Hands-free** | Zero-cost TTS loop: Chinese 1.0x → 0.8 s → meaning → 0.8 s → Chinese 0.8x · bottom mini player (⏮ ▶/⏸ ⏭ speed ✕) · non-Pro 3-sentence preview → Pro sheet · Pro unlimited (loops) |
| 🎟️ **Klook affiliate** | `https://saleinfo.co.kr/rO5HgH` — Places 30 cards · C-Food 30 cards · Survival banner · `target=_blank rel="noopener noreferrer sponsored" data-affiliate="klook"` · 10-language disclosure (`kitAffiliate`) |
| 🔥 **Today's 3-Min Course** | Unified with en.malpop.com · korean.malpop.com: title · badges (streak · 🧊 freeze 1 · n / 3 done) · progress bar · 3 steps · buttons **🌡️ Vibe Lab (navy) · 🔁 Review / no reviews due (cream) · 🎧 Hands-free** · 7-day 🔥 flame calendar (weekly freeze bridges one missed day) |
| 🌐 **Layout** | Language switcher = 5×2 grid on mobile (10 cols on desktop) · 14 tabs in symmetric rows (4-col mobile with Review + Quiz spanning 2 · 7-col desktop) · hero subtitle de-duplicated in all 10 languages (`30 places · 30 C-Food`) |
| 🔍 **Global search** | 4,800 → **7,700** items (vocab 3,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 400 · dialects 200 · textbook 100 · places 30 · cfood 30 · business 140 · humor 300 · literal 200) |
| ✅ **QA** | `python3 qa/verify_v2.py` — 89 checks (data · lazy loading · cards · Pro gating · mic · hands-free · Klook · 3-Min Course · grid · 10 languages · banned words · overflow) |

---

# MalPop Chinese v1.4 — web app (cn.malpop.com) · 10 learner UI languages · 🚨 emergency tel: bar · 🖼️ 9:16 travel wallpaper

Standalone, mobile-first Mandarin Chinese-learning web app built by ONVIA TRADING Co., Ltd. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`cn.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v2.4 LIVE** — https://cn.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-chinese-web
> v1.4 mascot: 3D **바오팝 (Baopop)** holding a mini Chinese flag — `downloads/malpop-3d-handflag-china-2026-12-28.png` → logo / hero card / favicon / apple-touch-icon / PWA icons / OG card.

## What's inside (v1.4)

| Area | Content |
| --- | --- |
| 🔍 **Global Search** | Header `🔍 Search / 단어 찾기` opens an instant-search sheet over **all tabs at once** — Vocab 3,000 · Vibe 50 · Rizz 30 · Patterns 1,000 · Survival 400 · Regional 160 · Textbook 100 · **Places 30 · C-Food 30 (4,800-item index, rebuilt live from the merged packs)** — by Simplified Hanzi, tone-marked / tone-stripped pinyin or any of the 4 data translations (EN·KO·ES·JA; English fallback for the other 6 UI languages), grouped + badged by tab with `🔊 1.0x` / `🐢 0.8x` TTS and an `Open tab ›` jump |
| 🔥 **Daily 3-Min Quest** | Checklist under the hero: `Listen 3 times` · `Save 1 bookmark` · `Finish 1 quiz`, persisted per day (`localStorage: malpop_zh_quest_v1`) |
| 📚 **Vocab (3,000)** | `data-vocab.js` (core-500) + `data-vocab-pack2.js` (+500) + **`data-vocab-pack3.js` (+1,000)** + **`data-vocab-pack4.js` (+1,000)** — **3,000 words · 10 categories × 300**. Each card: Simplified Hanzi + tone-marked pinyin + 4-language meaning + real example (Hanzi · pinyin · 4-language + `Listen 1.0x` / `Slow 0.8x`), `🔊`, ⭐ bookmark, `🔁 Review` add, `SAMPLE` / `PRO` badge. **200 SAMPLE** (20 per category) / **2,800 PRO**, 0 duplicate Hanzi / examples |
| 🌡️ **Vibe Slider (50) + 💘 Rizz (30) + 🌡️ Vibe Lab Quiz** | One `🌡️ Vibe` tab with a 3-way segmented switch: **Slider · 50** (politeness trios, Lv 1 Casual → Lv 3 Formal, 10 SAMPLE / 40 PRO) · **Rizz · 30** (6 / 24) · **🌡️ Lab Quiz** — active quiz: read the scene, pick the sentence at the right temperature (casual / polite / formal), wrong answers explain *why* and auto-save to the Review Notebook |
| 🔁 **Review Notebook (SRS 1·3·7·14)** | Spaced-repetition notebook (`localStorage: malpop_zh_srs_v1`). Missed Quiz questions and Vibe Lab misses are saved automatically; `🔁 Review` adds any Vocab / Survival / Pattern / Vibe / Place / C-Food card. Due-today badge on the tab (`🔁 Review (N)`), `Due today: N` counter, flashcard flow (Hanzi + pinyin → Show meaning → `✅ Got it` / `❌ Forgot`). Got it → next box and the ladder **1 → 3 → 7 → 14 days**; forgot → reset to box 0, due tomorrow |
| 🏯 **China Top 30** | `data-places-cn.js` — 30 must-see places (万里长城 · 故宫 · 天坛 · 外滩 · 豫园 · 西湖 · 苏州园林 · 黄山 · 兵马俑 · 西安城墙 · 成都熊猫基地 · 洪崖洞 · 张家界 · 桂林漓江 · 阳朔西街 · 丽江古城 · 石林 · 黄鹤楼 · 青岛栈桥 · 鼓浪屿 · 哈尔滨冰雪大世界 · 布达拉宫 · 莫高窟 · 台北101 · 台北故宫 · 九份 · 太鲁阁 · 太平山顶 · 大三巴牌坊 · 驳二艺术特区). Each card: Hanzi + pinyin + city chip + 4-language name / summary / transport-ticket tip + local phrase with `🔊 1.0x` / `🐢 0.8x` / `🔁 3x` TTS, notranslate |
| 🥟 **C-Food 30** | `data-cfood.js` — 30 dishes & drinks (北京烤鸭 · 火锅 · 麻辣烫 · 小笼包 · 点心 · 担担面 · 兰州牛肉面 · 羊肉串 · 锅包肉 · 麻婆豆腐 · 鸡排 · 珍珠奶茶 · 台湾牛肉面 · 炒饭 · 番茄炒蛋 · 东坡肉 · 宫保鸡丁 · 鱼香肉丝 · 葱油饼 · 煎饼果子 · 生煎包 · 芒果西米露 · 蛋挞 · 饺子 · 糖葫芦 · 臭豆腐 · 酸辣粉 · 肉夹馍 · 烧卖 · 豆浆油条). Each card: spice meter 0–3, 4-language intro + topping/ordering tip, **ORDER** phrase and **CHECK** sentence (cilantro / peanut / milk allergy checks) with TTS, notranslate |
| 🔤 **Pinyin & Tones** | 5-tone contour guide + 40-syllable grid. Every Chinese / pinyin / tone tile carries `translate="no"` + `.notranslate` (plus `<meta name="google" content="notranslate">` and `<html translate="no">`) so Google Translate never rewrites the tiles; square tiles are flex-centred with `overflow:hidden; white-space:nowrap` hardening |
| 🧩 **Core Patterns (1,000)** | 🌱 Beginner 340 · 🧳 Travel/Daily 330 · 🗣️ Polite/Natural 330 — `core-120` + pack2 +60 + pack3 +120 + pack4 +300 + **pack5 +400** (`data-patterns-pack5.js`, 42 SAMPLE). 2 plug-and-play examples each, 4-language SLOT / NUANCE. **105 SAMPLE** (35 per level) / **895 PRO**, 0 duplicate formulas / 2,000 unique examples |
| 🧳 **Travel Survival (400)** · 🌏 **Regional (160)** · 📚 **Textbook vs Real (100)** | Unchanged from v1.3 (8 × 50 phrases incl. ✈️ Airport & 🏥 Doctor; 6 regions incl. 🌶️ Sichuanese & ❄️ Dongbei; 100 textbook-vs-real cards) |
| 🚨 **China Emergency Numbers (Survival top)** | One-tap `tel:` bar above the Survival list — China official numbers **110 Police · 120 Ambulance · 119 Fire · 122 Traffic Accident** (labels in all 10 UI languages, 44px+ targets, cream theme) |
| 🖼️ **9:16 Travel Emergency Wallpaper** | Client-side `<canvas>` generator right below the emergency bar — **1080×1920 PNG**, cream `#FBF5EA` + orange `#FF5E1A`, **top 28% left empty for the lock-screen clock**, official emergency numbers, 5 optional diet/allergy phrases (Chinese big + English small: 我对花生过敏，请不要放 · 我不吃猪肉 · 我对海鲜过敏 · 不要香菜 · 不要辣), optional hotel address → `请带我去这里`, bottom watermark (3D flag Baopop + `cn.malpop.com` + `Share with your travel buddy · cn.malpop.com`). `⬇️ Download PNG` → `malpop-china-emergency-wallpaper.png`; `📤 Share` uses `navigator.share` file share and falls back to PNG download when unsupported |
| 🎮 **5-Level Quiz** | LV1 Tones & Pinyin → LV2 Ordering & Payments → LV3 Travel & Directions → LV4 Mainland vs Taiwan → LV5 Textbook vs Real, 8 questions each, wrong answers auto-save to the Review Notebook |
| Honest gating | SAMPLE: 200 vocab · 10 vibe · 6 rizz · 105 patterns · 48 survival · 35 regional · 20 textbook. Everything else `👑 PRO` + blurred behind `🔒 Unlock with MalPop Pro`. Places · C-Food · Pinyin · Quiz are fully open. QA link unlocks everything (`window.MalPopZH._setPro(true)`) |
| Theme | **Light-only warm cream** `#FBF5EA` / `#F6EEDF` + navy `#15243F` + `#FF5E1A` — `color-scheme: light only`, `@media (prefers-color-scheme: dark)` blocks removed, so dark-mode devices still get the cream theme |
| SEO / production polish | canonical https://cn.malpop.com/ · OG/Twitter (`og-card.png` 1200×630, v1.4) · live label `cn.malpop.com · v1.4` · top back link `← MalPop` → https://malpop.com/ hub · every count computed live from data · 11 tabs (3-col grid mobile, 6-col ≥ 900px) · **10 UI languages** EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT (295 i18n keys each, 0 missing; swipeable lang strip) · privacy.html v1.4 in 10 languages |

## Files

| File | Purpose |
| --- | --- |
| **`audio/sample/*.mp3`** | **163 free-sample native MP3s** (Sounds 44 · Vocab 40 · Survival 18 · Patterns 12 · Vibe 12 · Rizz 6 · Regional 12 · Textbook 8 · Glue 15 · 1.3 MB · 24 kHz mono 48 kbps −16 LUFS · Sulafat) — mapped by `SAMPLE_AUDIO_MAP` in `app.js` |
| `index.html` | App shell — `translate="no"`, notranslate + light color-scheme meta, live bar `cn.malpop.com · v1.4`, hub back link, header (🔍 Search + 👑 Pro), language switch, hero, Daily Quest, pinyin toggle, **11 tabs** (Pinyin · Vocab · Vibe · Patterns · Survival · Regional · Textbook · **Places** · **C-Food** · **Review** · Quiz), 11 panels, footer, Pro sheet, Global Search sheet, toast; loads every data pack in order before `app.js` |
| `styles.css` | Design tokens (light only), components, region colour tokens, notranslate/tile hardening, Places / C-Food / Review / Vibe Lab styles, responsive mobile-first 390 → desktop ≥ 900 |
| `app.js` | i18n (10 languages · 295 keys each), live count engine (adds `{pl}` `{cf}`), data merge, TTS, 11 tabs, global search index + renderer, SRS Review Notebook (`srsAdd / srsDue / srsGrade`, 1·3·7·14), Vibe Lab Quiz, Places & C-Food renderers, Auto-notranslate MutationObserver, quiz engine, gating, `window.MalPopZH` QA hook |
| `data-vocab.js` · `data-vocab-pack2.js` | core-500 · +500 (`pack2-500`) |
| **`data-vocab-pack3.js`** · **`data-vocab-pack4.js`** | **+1,000** (`pack3-1000`, ids `vc-<cat>-101…200`, 50 SAMPLE) · **+1,000** (`pack4-1000`, ids `vc-<cat>-201…300`, 50 SAMPLE) → **3,000** |
| `data-patterns.js` · pack2 · pack3 · pack4 | core-120 · +60 · +120 · +300 → 600 |
| **`data-patterns-pack5.js`** | **+400** (`pack5-400`, `pt-b-201…340` · `pt-t-201…330` · `pt-d-201…330`, 42 SAMPLE) → **1,000** |
| `data-survival*.js` · `data-dialects.js` · `data-textbook.js` | 400 survival · 160 regional · 100 textbook-vs-real |
| **`data-vocab-pack5.js`** (lazy) | **+1,000** (`pack5-1000`, ids `vc-<cat>-301…400`, 50 SAMPLE) → **4,000** (10 × 400) |
| **`data-survival-pack4.js`** (lazy) | **+600** (`pack4-600`, ids `sv4-<cat>-01…75`, all PRO) → **1,000** (8 × 125) |
| **`data-dialects-pack3.js`** (eager) | **+200** (tw +70 · cantonese +30 · shanghai/beijing/sichuan/dongbei +25 each) → **400** |
| **`data-textbook-pack2.js`** (eager) | **+200** (`tb-101…300`, all PRO) → **300** |
| **`data-connectors-pack2.js`** (lazy) | **+200** (`cg-101…300`, 40 per category, all PRO) → **300** Glue Words (5 × 60) |
| `data-vibe.js` · `data-rizz.js` · `data-pinyin.js` | 50 politeness trios · 30 rizz lines · 5 tones + 40 syllables |
| **`data-places-cn.js`** | `window.MALPOP_ZH_PLACES = { count:30, items[30] }` — `pl-01…30`, `{zh, pinyin, name{4}, city{4}, sum{4}, tip{4}, phrase{zh,pinyin,t{4}}}` |
| **`data-cfood.js`** | `window.MALPOP_ZH_CFOOD = { count:30, items[30] }` — `cf-01…30`, `{zh, pinyin, name{4}, what{4}, tip{4}, spice 0-3, order{zh,pinyin,t{4}}, check{zh,pinyin,t{4}}}` |
| `privacy.html` | Privacy Policy — 10 languages (EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT) · v1.4 · light-only |
| `assets/` | Baopop (Chinese-flag 3D) logo `malpop-logo.webp`, `malpop-mascot.webp`, `baopop-mascot.png`, `apple-touch-icon.png`, `icon-192/512/maskable-512.png`, `og-card.png` (1200×630, v1.4) |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest (v1.4 description) · Capacitor 6 Android-ready · version `1.4.0` |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `cn.malpop.com` |
| **`qa/verify_sample_mp3.py`** | Free-sample native MP3 QA (**36 local checks** · all 163 MP3s HTTP 200 · `<audio>` MP3-first on every tab · playbackRate 1.0 / 0.8 / 0.75 · 🔁 3× loop · TTS fallback on a broken MP3 · Pro lock · 13,000 search · 0 console errors · 0 overflow · mobile + desktop · evidence sheet `downloads/cn-sample-mp3-live-2026-12-30.png` on `--url`) |
| **`qa/verify_v22.py`** | v2.2 local QA (**126 checks**, `qa/out/report_v22.txt` · preview `downloads/malpop-chinese-v2-2-preview-2026-12-28.png`) |
| **`qa/verify_live_v22.py`** | v2.2 live QA on https://cn.malpop.com/ (**69 checks** · evidence `downloads/malpop-cn-10k-live-2026-12-28.png`) |
| `qa/verify_site.py` | Self-contained Playwright QA (**112 checks**, mobile 390×844 + desktop 1280×900 + dark emulation + ko UI · 10 languages · emergency tel: bar · wallpaper generator) + stitched preview `downloads/malpop-chinese-v1-4-preview-2026-12-28.png` + `downloads/malpop-cn-v1-4-ko-pinyin-2026-12-28.png` |
| `qa/verify_live.py` | Live-site verification on https://cn.malpop.com/ (**42 checks** · 10 languages · emergency bar · wallpaper) + stitched live evidence screenshot `downloads/malpop-cn-10langs-live-2026-12-28.png` |

## Scaling the packs (no UI refactor)

- **Vocab**: push `{ packId, categories?, items[] }` to `window.MALPOP_ZH_VOCAB_PACKS` from another `data-vocab-packN.js`.
- **Patterns**: push `{ packId, levels?, items }` to `window.MALPOP_ZH_PATTERNS_PACKS`.
- **Survival / Vibe / Rizz**: push to `window.MALPOP_ZH_SURVIVAL_PACKS` / `MALPOP_ZH_VIBE_PACKS` / `MALPOP_ZH_RIZZ_PACKS`.
- **Places / C-Food**: append items to `data-places-cn.js` / `data-cfood.js` (fields above).

`app.js` merges packs, recomputes every pill count, SAMPLE/PRO hint, hero/tab/heading number, Pro note and the global search index automatically.

## QA

```bash
cd repos/malpop-chinese-web
python3 qa/verify_sample_mp3.py        # 36 local checks — free-sample native MP3 (MP3-first · rates · fallback) + evidence sheet
python3 qa/verify_sample_mp3.py --url https://cn.malpop.com/   # live QA → downloads/cn-sample-mp3-live-2026-12-30.png
python3 qa/verify_v21.py               # 114 local checks (v2.1) + preview → downloads/malpop-chinese-v2-1-preview-2026-12-28.png
python3 qa/verify_live_v21.py          # live checks on https://cn.malpop.com/ + live evidence screenshot
python3 qa/verify_site.py              # 112 local checks + preview → downloads/malpop-chinese-v1-4-preview-2026-12-28.png
python3 qa/verify_site.py --no-preview
python3 qa/verify_live.py              # live checks on https://cn.malpop.com/ + live evidence screenshot
```

Local QA (`verify_site.py`, **112/112 PASS**):

- data: Pinyin 5 + 40 · Vocab 3,000 (10×300; 200 SAMPLE / 2,800 PRO; unique ids/Hanzi/examples) · Vibe 50 · Rizz 30 ·
  Patterns 1,000 (340/330/330; 105/895; unique formulas 1,000; unique examples 2,000; pack5 400 / 42 SAMPLE) ·
  Survival 400 · Regional 160 · Textbook 100 · Places 30 · C-Food 30 (spice 0-3, allergy/cilantro checks) · **global search index 4,800**
- SEO/labels: canonical cn.malpop.com · OG/Twitter · og-card 1200×630 · live bar `cn.malpop.com · v1.4` · footer v1.4 · meta description v1.4 counts ·
  manifest + package v1.4 · hub link → malpop.com · `meta google=notranslate` + `html translate="no"`
- theme: dark emulation (`prefers-color-scheme: dark`) keeps html `#FBF5EA`, `color-scheme: light only`, body nav `#15243F`
- UX: 11 tabs / overflow 390 + 1280 on every tab · Vocab pills (12) + search 烤鸭 · 润唇膏 · 地暖 (Hanzi + pinyin) + bookmark persistence + `🔁 Review` add →
  badge · Patterns pills 340/330/330 + search 请再说一遍 (pt-b-212) + 坐过站 + 🔁 3x toggle · Survival/Regional/Textbook · Places 30 cards + notranslate ·
  C-Food 30 cards + spice meter + notranslate · Global Search 长城 (pl-01) · 芒果西米露 (cf-22) · 润唇膏 · 坐过站 · 巴适 · Open tab jump ·
  Review Notebook: Due today 1 → reveal → Got it → box 1 / due +1 day → badge clears; Forgot → box 0 / wrong+1 · Vibe Lab Quiz: 5 questions, 3 options,
  wrong → explanation + auto SRS → result card · Quiz wrong → auto SRS · **10-language switch (every button clicked; 295-key i18n coverage; 0 undefined)** ·
  🚨 emergency tel: bar (110 · 120 · 119 · 122 at the top of Survival) · 🖼️ 9:16 wallpaper canvas (1080×1920, top 28% empty, 5 checkboxes + address re-render, real PNG download, share fallback) ·
  QA unlock (0 locked) / lock back (80 locked textbook) ·
  zero FREE/무료/gratis/無料/miễn phí/ฟรี/gratuit/kostenlos/gratuito claim text (10 languages × 11 tabs) · ko UI Pinyin tab: 5 tone tiles, 0 overlap, all zh nodes notranslate (§ screenshot) ·
  zero console errors · zero page errors · zero failed requests · zero broken images · privacy 10 languages v1.4

Live QA (`verify_live.py`): HTTP 200, v1.4 HTML + every pack file reachable (HTTP 200), live JS data counts 3,000 / 1,000 / 30 / 30 / 4,800,
live labels, new tabs (Places · C-Food · Review · Vibe Lab) and search, **10 languages (every button clicked)**, 🚨 emergency tel: bar, 🖼️ 9:16 wallpaper generator (canvas + download + share fallback),
banned-claim scan (10 languages), overflow mobile/desktop, dark-emulation cream + ko-UI notranslate tiles, privacy.html 10 languages — then stitches
the live evidence screenshot `downloads/malpop-cn-10langs-live-2026-12-28.png`.

## Live deployment

- GitHub repo: `yguyakorea-netizen/malpop-chinese-web` (public, `main` → GitHub Pages `/`)
- Custom domain: `cn.malpop.com` (Gabia DNS: CNAME `cn` → `yguyakorea-netizen.github.io.`, TTL 3600)
- HTTPS: Let's Encrypt certificate, **Enforce HTTPS ON**
