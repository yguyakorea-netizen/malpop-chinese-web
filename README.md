# MalPop Chinese v2.5 — web app (cn.malpop.com)

Standalone, mobile-first Mandarin Chinese learning web app built by ONVIA TRADING Co., Ltd. (MalPop) for **10 learner UI languages** (en · ko · ja · es · vi · th · fr · de · id · pt).
Pure HTML / CSS / JS — **zero external requests, zero build step, zero CDN**. The folder can be served as static files from GitHub Pages (`cn.malpop.com`, see `CNAME`) or wrapped in Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v2.5 (2026-12-30) — 📚 Vocab 6,000 → 7,000 (+1,000 · 10 new categories × 100 · lazy `data-vocab-ext3k.js`) · 🧳 Travel Survival 2,000 → 3,000 (+1,000 · 10 new categories × 100 · lazy `data-survival-pack6.js`) · 🧩 Core Patterns 3,000 → 4,000 (+1,000 · 10 new categories × 100 · lazy `data-patterns-ext3k.js`) · 16,000-item global search · smart TTS voice picker · og-card `?v=16000`** — https://cn.malpop.com/ · repo https://github.com/yguyakorea-netizen/malpop-chinese-web (GitHub Pages, `main`, `/` root)
>
> **v2.4 (2026-12-30) — 🔊 free-sample native MP3:** 163 clips in `audio/sample/*.mp3` (24 kHz mono 48 kbps · loudnorm −16 LUFS · voice Sulafat + 1 Cantonese clip) play **MP3-first** (`SAMPLE_AUDIO_MAP` · `playbackRate` 1.0x / 0.8x / 0.75x · 🔁 3× loop = 1.0 → 0.8 → 1.0) and fall back to Web Speech API when a clip is not in the map — 100% preserved in v2.5.
>
> **core-200 (2026-12-30) — 🎙️ +200 native MP3 (163 → 363 clips):** Survival **+100** (all 28 situations × 3–4 free SAMPLE front lines, per-category round-robin) · Patterns **+100** (3 levels × 17 SAMPLE formulas #03→#104 in order = 51 patterns × 2 examples; 2 slots whose text was already voiced share the existing clip) · voice **Sulafat** · 24 kHz mono 48 kbps · loudnorm −16 LUFS · ASR pinyin similarity ≥ 0.90 (200/200, median 1.000) · `SAMPLE_AUDIO_MAP` 163 → **363** · `app.js?v=20261230core200` · `qa/verify_core200.py` 33/33.
>
> **B2 batch 1 (2026-12-30) — ☁️ +500 PRO MP3 on Backblaze B2 (`chinese/audio/b2/<id>.mp3`):** Survival **+250** PRO front (sv-food-05 … sv3-emg-04 · food·taxi·shop·hotel·cafe·emg) · Patterns **+250** (125 PRO patterns × 2 examples · beginner pt-b-07…54 · travel pt-t-07…53 · daily pt-d-07…50) · voice **zh-CN-XiaoxiaoNeural** (edge-tts) · 24 kHz mono 48 kbps · loudnorm −16 LUFS · ASR tone-pinyin ≥ 0.75 500/500 (char 486/500 · homophone ASR picks) · **0 new MP3 in the repo** (audio/sample stays 363) · `B2_AUDIO_MAP` **500** keys (`https://f004.backblazeb2.com/file/malpop-audio/chinese/audio/b2/<id>.mp3`) · playback: local `audio/sample` first → B2 stream → zh-CN smart TTS · `audio/b2_map.json` · `app.js?v=20261230b2pro500` · `qa/verify_b2pro500.py` 21/21 (Class-B-safe: every B2 request intercepted + aborted).

## What's inside (v2.5 — 15 tabs · 16,000 search-index items)

| Area | Content |
| --- | --- |
| 🔤 **Sound Cheat Sheet (44)** | 5 tone examples 妈麻马骂吗 + 40 pinyin syllable tiles (tone-marked, tap to hear · MP3 clips where mapped) |
| 📚 **Vocab (7,000, v2.5 +1,000)** | **30 categories** = 10 core × 500 (food · shop · place · verb · adj · time · home · health · people · work) + 10 themes × 100 (v2.4: music · pets · sports · drive · nature · weather · school · festival · game · art) + **10 NEW × 100 (v2.5): 👶 Baby & Parenting · ⚖️ Law & Contracts · ♻️ Eco & Energy · 🌷 Garden & Plants · 🐕 Pet Care & Vet · 🌏 Countries & Languages · 🎓 Exams & Study · 💒 Wedding & Celebrations · 🛡️ Insurance & Pension · 💻 Smart Tech & Devices**. Each: word + tone-marked pinyin + meaning in **10 UI languages** + example (Hanzi · pinyin · 10-language meaning). **400 SAMPLE / 6,600 PRO** (ext3: 50 SAMPLE — first 5 per category / 950 PRO). Lazy: `data-vocab.js` + `data-vocab-pack2/3/4.js` (3,000) + `data-vocab-pack5.js` + `data-vocab-ext1k.js` + `data-vocab-ext2k.js` + **`data-vocab-ext3k.js` +1,000** (`ensureVocabPack` → ext1 → ext2 → ext3) |
| 🃏 **3D swipe flashcard (v2.3)** | Vocab view switch 📇 Card list ↔ 🃏 3D Flashcard — 3D flip (tap / Space), swipe ← Still confused (auto SRS) / → Got it!, keyboard ←/→, shuffle, auto-play, hands-free link, progress `N / 7,000`, category filter |
| 🌡️ **Vibe Slider (100)** + **💘 Love & Rizz (200)** | 100 politeness trios (Casual → Polite → Formal) + 200 PG compliments & openers in 5 vibes |
| 🧩 **Core Patterns (4,000, v2.5 +1,000)** | Beginner 1,240 · Travel/Daily 1,230 · Polite/Natural 1,530 — formula + pinyin + SLOT + NUANCE + example (h · p · 10-language translation). Base `data-patterns.js` + pack2..5 (1,000) + lazy `data-patterns-ext2k.js` (+2,000) + **lazy `data-patterns-ext3k.js` (+1,000 · 10 NEW categories × 100: 💼 Work & Meetings · 🏦 Bank & Payments · 🏠 Housing & Rent · 🩺 Clinic & Pharmacy · 🛵 Delivery & Pickup · 📱 Chat & Social Media · 🐕 Pets & Vet · 📋 Paperwork & Visas · 🚗 Car & Driving · 🏖️ Beach & Leisure · ids `pt-y-1001…2000` · all PRO)**. SAMPLE 105 · PRO 3,895 (`ensurePatExt` → ext2k → ext3k) |
| 🧳 **Travel Survival (3,000, v2.5 +1,000)** | **28 situations** = 8 core × 125 (food · taxi · shop · hotel · cafe · emg · airport · hospital) + 10 × 100 (v2.4: bank · police · tickets · sim · post · salon · laundry · train · bar · rent) + **10 NEW × 100 (v2.5): 🏖️ Beach & Swimming · 🛵 Delivery & Pickup · 🏢 Business & Office · 📱 Social Media & Apps · 🐕 Pets & Vet · ⛺ Camping & Glamping · 🎬 Cinema & Theater · 💆 Massage & Spa · 👨‍👩‍👧 Travel with Kids · 🏋️ Gym & Fitness**. Each: hanzi · pinyin · meaning in **10 UI languages** · tip in **10 UI languages**. **148 SAMPLE / 2,852 PRO** (ext pack6: 50 SAMPLE / 950 PRO). Lazy: `data-survival.js` + pack2/3 + pack4 + `data-survival-pack5.js` + **`data-survival-pack6.js`** (`ensureSurvivalPack` → pack4 → pack5 → pack6) |
| 🚨 **Emergency numbers bar** | One-tap `tel:` buttons — China 110 Police · 120 Ambulance · 119 Fire · 122 Traffic |
| 🖼️ **9:16 emergency wallpaper** | Client-side `<canvas>` 1080×1920 generator + download + mobile Share |
| 🌏 **Regional & Dialects (400)** | 6 regions — Taiwan · Cantonese · Shanghai · Beijing · Sichuan · Dongbei |
| 📚 **Textbook vs Real (300)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line + note |
| 💼 **Business Chinese (140)** · 😂 **Humor & Hidden Meaning (300)** · 🔄 **Literal vs Natural (200)** · 🔗 **Glue Words (300)** | Lazy packs — loaded the first time their tab, 🔍 Search or 🎧 Hands-free needs them |
| 🌏 **Places (30)** · 🍜 **C-Food (30)** | China Top 30 places + 30 dishes with localized notes |
| 🎙️ **Pro mic voice search** | `🎙️` button right of the global search box — Pro SpeechRecognition in the UI-language locale → auto-fills search |
| 🎧 **Hands-free audio loop** | Per item: zh 1.0x → meaning → example → next. Bottom mini player. Loads the full lazy chunks (`ensureVocabPack` → ext3 · `ensureSurvivalPack` → pack6 · `ensurePatExt` → ext3k) |
| 🔥 **Daily 3-Min Quest · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz · 🎮 5-Level Survival Quiz** | Same as v2.0 |
| 🔍 **Global Instant Search** | Instant search over **all tabs at once — 16,000-item index** = 7,000 + 100 + 200 + 4,000 + 3,000 + 400 + 300 + 30 + 30 + 140 + 300 + 200 + 300, grouped & badged by tab, tap-to-listen, “Open tab ›”. Opening search triggers `ensurePatExt` + `ensureVocabPack` + `ensureSurvivalPack` |
| 🔊 **MP3-first player (v2.4 → core-200)** | `SAMPLE_AUDIO_MAP` (exact Chinese text → clip id · `sampleAudioFor(text)` · **363 clips**) + one shared `<audio>` element (`playMp3 / stopMp3 / mp3El`) · playbackRate 1.0x · 0.8x · 0.75x · 🔁 3× loop · wired into `speak()` · fallback to speechSynthesis on any miss |
| 🎙️ **Smart TTS voice picker (v2.5)** | Web Speech fallback only (MP3-first unchanged): **exact-locale first** (`zh-CN` exact = 1000 · other zh regions = 300) · **quality scoring** (+40 Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online, +6 online voices, −80 eSpeak · compact · novelty) · safe `voiceschanged` binding (addEventListener → onvoiceschanged fallback) · **one-time per-session `ttsNoVoice` toast** in 10 UI languages when the device has no voice · QA hooks `MalPopZH.pickVoice · voiceScore · voiceFor · notifyNoVoice` |
| 10 learner UI languages | `en` · `ko` · `ja` · `es` · `vi` · `th` · `fr` · `de` · `id` · `pt` — identical key sets, 0 empty · v2.5 adds `ttsNoVoice` + updated `vocSub` (30 categories) / `survSub` (28 situations) / `wpText` / `footCopy` |
| Design | Warm cream `#FBF5EA` + navy + MalPop orange — cream-only light theme · `notranslate` on every English tile · `← MalPop` · 3D CN-flag Malpopi · 15 tabs · `og-card.png?v=16000` cache tail · v2.5 |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — 15 tabs, panels, footer, Pro / Global Search / SRS / Vibe Lab sheets, 🎧 mini player bar, toast |
| `styles.css` | All styling |
| `app.js` | i18n (10 UI languages, v2.5 keys merged), live count engine, merged data getters (`vocabData` incl. ext3 · `survivalData` incl. pack6 · `patternsData` incl. ext2k + ext3k), lazy chunk loader (`ensureVocabPack` → ext1 → ext2 → ext3 · `ensureSurvivalPack` → pack4 → pack5 → pack6 · `ensurePatExt` → ext2k → ext3k), **TTS — v2.4 `SAMPLE_AUDIO_MAP` (163 keys → `audio/sample/*.mp3`) + core-200 2026-12-30 (+200 → 363 keys) · v2.5 smart `voiceFor` / `voiceScore` / `pickVoice` / `bindVoiceEvents` / `notifyNoVoice` / `applyVoice`**, Pro gate, SRS, Quiz, Vibe Lab, hands-free, mic search, exports `window.MalPopZH` |
| **`audio/sample/*.mp3`** | 🔊 **363 free-sample native MP3 clips** (24 kHz mono 48 kbps · loudnorm −16 LUFS) · legacy 163 (162 Sulafat + 1 Cantonese zh-HK) + core-200 200 (Sulafat · Survival 100 · Patterns 100) · playbackRate 1.0x / 0.8x / 0.75x |
| **`audio/b2_map.json`** | ☁️ 500-key mirror of `B2_AUDIO_MAP` — B2 batch 1 PRO clips (`chinese/audio/b2/<id>.mp3` · Survival 250 · Patterns 250 · zh-CN-XiaoxiaoNeural) · not shipped MP3s (streamed from Backblaze B2 bucket `malpop-audio`) |
| `data-vocab.js` + `data-vocab-pack2/3/4.js` + `data-vocab-pack5.js` + `data-vocab-ext1k.js` + `data-vocab-ext2k.js` + **`data-vocab-ext3k.js`** | 4,000 + 1,000 + 1,000 + 1,000 + **1,000 = 7,000** items · **30 categories** (10 × 500 + 20 × 100) · ext3 = 10 new categories × 100 (`vc3-<cat>-1…100`, packId `ext3-1000`, 50 SAMPLE / 950 PRO, 10-language `t` + `ex.t`) · lazy chunks |
| `data-patterns.js` + pack2..5 + `data-patterns-ext2k.js` + **`data-patterns-ext3k.js`** | 1,000 + 2,000 + **1,000 = 4,000** · 3 levels = 1,240 / 1,230 / 1,530 · ext3 = 10 new categories × 100 (`pt-y-1001…2000`, all PRO, 10-language slot / nuance / ex translation) · lazy chunks |
| `data-survival.js` + pack2/3 + pack4 + `data-survival-pack5.js` + **`data-survival-pack6.js`** | 400 + 600 + 1,000 + **1,000 = 3,000** · **28 situations** · pack6 = 10 new categories × 100 (`sv6-<cat>-01…100`, packId `pack6-1000`, 50 SAMPLE / 950 PRO, 10-language `t` and `tip`) · lazy chunks |
| `data-vibe.js` · `data-rizz.js` · `data-dialects.js` + `data-dialects-pack3.js` · `data-textbook.js` + `data-textbook-pack2.js` | 100 vibe sets · 200 rizz lines · 400 regional swaps · 300 textbook vs real |
| `data-places-cn.js` · `data-cfood.js` · `data-business-140.js` · `data-humor-300.js` · `data-literal-200.js` · `data-connectors-100.js` + `data-connectors-pack2.js` | 30 places · 30 dishes · 140 business · 300 humor · 200 literal pairs · 300 glue words |
| `privacy.html` | Privacy policy in 10 learner languages (+ EN) — untouched |
| `assets/` | 3D CN-flag Malpopi logo, mascot, favicons, PWA icons, `og-card.png` (v2.5 · 16,000) |
| `manifest.json` · `package.json` · `sitemap.xml` | PWA manifest (16,000) · version 2.5.0 · sitemap lastmod 2026-12-30 |
| `qa/verify_v24.py` · `qa/verify_sample_mp3.py` · `qa/verify_smart_voice.py` | Historical QA script (v2.4) · sample-MP3 QA (363 HTTP 200) · v2.5 smart-voice QA (12 checks) |
| **`qa/verify_core200.py`** | core-200 QA (local or live) — **363** MP3 (163 legacy + 200 new: Survival 100 · Patterns 100) · map 363 keys → 363 unique files · legacy 163 intact · new keys mapped · all HTTP 200 · sv-food-02 1.0x / 0.8x / 🔁 3× · sv6-cinema-01 · pt-b-03 ex1/ex2 · pt-t-03 · pt-d-03 · shared pt-b-04 ex2 → sv-food-03.mp3 · guest Pro lock → Pro record unlock · 16,000 counts · 1280 + 390/360/320 overflow 0 · console 0 |
| **`qa/verify_v25.py`** | v2.5 QA (local or live) — **16,000** counts (Vocab 7,000 · Survival 3,000 · Patterns 4,000) · 0 dup · 10-language meanings · lazy guards (ext3k / pack6 / ext3k data NOT script-tagged) · **363 MP3 HTTP 200** · smart voice (`getVoices()` injection: Natural/Neural picked · no-voice toast once per session) · Pro lock · 10 UI languages · overflow 0 · console 0 → live proof `downloads/malpop-cn-16k-live-2026-12-30.png` |
| **`qa/verify_b2pro500.py`** | ☁️ B2 PRO MP3 QA (+500 clips · `chinese/audio/b2/<id>.mp3`) — **Class-B-safe**: every Backblaze URL the page requests is intercepted and aborted (0 Class B calls) · repo: audio/sample still 363 · B2_AUDIO_MAP 500 / 0 overlap · b2_map.json mirror · index.html `app.js?v=20261230b2pro500` · js: local → B2 → null · ui: guest lock sv-food-05 → Pro record → B2 stream pt-b-07 ex1/ex2 · pt-t-07 · pt-d-07 · 1.0x / 0.8x · local-first sv-food-01 · 16,000 counts · 1280 + 390/360 overflow 0 · console 0 |

## Run

```bash
python3 -m http.server 8788                   # http://127.0.0.1:8788/
python3 qa/verify_v25.py --target local       # v2.5 local QA
python3 qa/verify_v25.py --target live        # v2.5 live QA → downloads/malpop-cn-16k-live-2026-12-30.png
python3 qa/verify_sample_mp3.py               # sample MP3 QA (363 HTTP 200 · playback · fallback)
python3 qa/verify_core200.py                  # core-200 QA (local) · --live for cn.malpop.com
python3 qa/verify_b2pro500.py                 # B2 +500 PRO MP3 QA (local · B2 requests intercepted → 0 Class B)
python3 qa/verify_smart_voice.py              # v2.5 smart voice QA (getVoices() injection · ttsNoVoice once)
```

## Data guarantees (verified by QA)

- Counts: **16,000 search-index items** = 7,000 + 100 + 200 + 4,000 + 3,000 + 400 + 300 + 30 + 30 + 140 + 300 + 200 + 300
- Duplicates **0** inside every dataset (ids · words · examples · survival phrases · pattern formulas & examples · scenes · other lines · real lines · business lines · glue words & examples)
- 100% original content — nothing copied from textbooks, shows or publishers.
- 📚 Vocab ext3 (1,000, v2.5): 10 new categories × 100 (baby · law · eco · garden · petcare · world · study · wedding · insurance · tech) · 0 normalized duplicates vs the 6,000 existing words & examples · meaning + example localized in all 10 UI languages (0 empty; ko/ja/th never English leftovers) · 50 SAMPLE / 950 PRO · lazy `data-vocab-ext3k.js`
- 🧳 Survival pack 6 (1,000, v2.5): 10 new situations × 100 (beach · delivery · office · social · pet · camp · cinema · spa · family · gym) · 0 duplicates vs the 2,000 existing phrases · meaning + tip in all 10 UI languages · 50 SAMPLE / 950 PRO · lazy `data-survival-pack6.js`
- 🧩 Core Patterns ext3 (1,000, v2.5): 10 new categories × 100 (work · bank · housing · clinic · delivery · social · pet · admin · drive · leisure) · beginner 300 · travel 300 · daily 400 → 1,240 / 1,230 / 1,530 · 0 formula/example duplicates vs the 3,000 existing patterns · all PRO · 10-language slot / nuance / example · lazy `data-patterns-ext3k.js`
- 🔊 Free-sample native MP3 (v2.4 · 2026-12-30): **163 files** in `audio/sample/` · all HTTP 200 · untouched
- 🎙️ core-200 native MP3 (2026-12-30): **+200 files → 363** in `audio/sample/` · Survival +100 (28 situations · free SAMPLE lines without a clip, per-category round-robin: 4 for 16 situations · 3 for 12) · Patterns +100 (51 SAMPLE formulas × 2 examples · beginner 33 / travel 33 / daily 34 clips) · 0 duplicate keys vs the legacy 163 · 200/200 HTTP 200 · voice Sulafat · 24 kHz mono 48 kbps · 0 decode errors · ASR pinyin ≥ 0.90 (median 1.000 · tone-pinyin median 1.000) · 18 low first-pass takes re-rolled
- ☁️ B2 batch 1 PRO MP3 (2026-12-30): **+500 clips on Backblaze B2** `chinese/audio/b2/<id>.mp3` (Survival 250 · Patterns 250) · `B2_AUDIO_MAP` 500 keys · 0 overlap with the 363 local keys/ids · 0 new MP3 in the repo · voice zh-CN-XiaoxiaoNeural · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 0 decode errors · ASR: tone-pinyin ≥ 0.75 500/500 · pinyin ≥ 0.75 499/500 · char ≥ 0.75 486/500 (low = ASR homophone picks)
- 🎙️ v2.5 smart voice: exact locale first (1000) · quality boost +40 / penalty −80 · safe `voiceschanged` · one `ttsNoVoice` toast per session (10 languages)
