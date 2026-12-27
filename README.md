# MalPop Chinese v1.2 — web app (chinese.malpop.com)

Standalone, mobile-first Mandarin Chinese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`chinese.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.2 LIVE** — https://chinese.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-chinese-web

## What's inside (v1.2)

| Area | Content |
| --- | --- |
| 🔍 **Global Search** | A `🔍 Search / 단어 찾기` button in the header (next to Pro, ≥44px, localized in EN · KO · ES · JA) opens a sleek instant-search sheet that searches **all tabs at once** — Vocab 500 · Vibe 50 · Rizz 30 · Patterns 300 · Survival 240 · Regional 100 · Textbook vs Real 60 — by Simplified Hanzi, tone-marked or tone-stripped pinyin, or any of the 4 UI translations. Results are grouped and badged by tab, with tap-to-listen `🔊 1.0x` / `🐢 0.8x` TTS and an `Open tab ›` jump that closes the sheet and switches to (and resets the filters of) the matching tab |
| 🔥 **Daily 3-Min Quest** | Duolingo-style checklist right under the hero: `Listen 3 times` · `Save 1 bookmark` · `Finish 1 quiz`, persisted per day (`localStorage: malpop_zh_quest_v1`), progress bar + `n / 3` counter + celebratory complete badge (`Quest complete! 🎉`). Every `speak()` call counts a listen, any ⭐ bookmark counts a save, finishing a quiz counts the quiz |
| 📚 **Vocab (500)** | `data-vocab.js` — **500 high-frequency essential words** · 10 categories × 50 (Food & Cafe · Shopping & Pay · Transport & Places · Daily Verbs · Adjectives & Feelings · Time & Numbers · Hotel & Home · Health & Safety · People & Social · Work & Digital). Each card: Simplified Hanzi + tone-marked pinyin + 4-language meaning + short real example phrase (Hanzi · pinyin · 4-language + `Listen 1.0x` / `Slow 0.8x`), word `🔊`, bookmark ⭐, `SAMPLE` / `PRO` badge. **50 SAMPLE** (first 5 per category) / **450 PRO**. Pills (`All · 500`, 10 categories, `⭐ Saved`), instant search, `Show more`, modular `window.MALPOP_ZH_VOCAB_PACKS` ready for 1,000 / 2,000 |
| 🌡️ **Vibe Slider (50)** + **💘 Rizz (30)** | One `🌡️ Vibe` tab with a segmented switch: **🌡️ Vibe Slider · 50** (`data-vibe.js`) — 50 everyday politeness trios (10 categories × 5), each a smooth 3-step slider **Lv 1 Casual (朋友·口语) → Lv 2 Polite (礼貌·旅行) → Lv 3 Formal (正式·商务)** with Hanzi / pinyin / 4-language meaning + nuance note + `Listen 1.0x` / `Slow 0.8x`; **10 SAMPLE** (first per category) / **40 PRO**. **💘 Rizz · 30** (`data-rizz.js`) — 30 tasteful, PG-rated Chinese compliments & playful openers in 3 vibe groups (**Cute / Casual · Smooth / Polite · C-Drama Style**, 10 each); each card has Hanzi / pinyin / 4-language meaning + `WHEN TO USE` nuance tip (when to use vs avoid), `Listen 1.0x` / `Slow 0.8x` / `🔁 3x` TTS, bookmark ⭐, **6 SAMPLE** (2 per group) / **24 PRO**. Both have pills, banner, `Show more`, saved list, Pro gating |
| Learner UI languages | **4**: `en` English (default) · `ko` 한국어 · `es` Español · `ja` 日本語 — switcher at top, persisted (`localStorage: malpop_zh_lang_v1`), `<html lang>` updated, every UI string + every card translated |
| 🔤 **Pinyin & Tones** | Visual **5-tone contour guide** (1st–4th + neutral) with SVG pitch curves, tap-to-hear `mā / má / mǎ / mà / ma`, sample word + pronunciation tip (4 languages) — plus a **40-syllable starter grid** (initials & finals with sample Hanzi word, meaning, tip, `Listen` / `Slow 0.8x` / `Hear word` TTS). Filter pills `All · 45 / Tones · 5 / Syllables · 40` |
| 🧩 **Core Patterns (300)** | **3 levels × 100**: 🌱 Beginner 100 · 🧳 Travel/Daily 100 · 🗣️ Polite/Natural 100. Pack 1 (`core-120`) + Pack 2 (`data-patterns-pack2.js`, +60) + **Pack 3 (`data-patterns-pack3.js`, +120 = +40 per level)**. Each card: pattern formula with slot chips + tone-marked pinyin + localized **SLOT** hint + **NUANCE** note (4 languages) + **2 plug-and-play examples** (Hanzi + pinyin + 4-language translation + `Listen 1.0x` / `Slow 0.8x` / `🔁 3x` TTS `zh-CN`). Level pills (`All · 300`, 3 levels), instant search (Hanzi · tone-stripped pinyin · active UI language), `SAMPLE` **45** (15 per level) / `PRO` **255** gating |
| 🧳 **Travel Survival (240)** | 6 categories × 40: Food & Ordering · Taxi & Subway · Shopping & Alipay / WeChat Pay · Hotel & Check-in · Cafe & Bubble Tea · Greetings & Emergency. Each card: Simplified Hanzi + tone-marked pinyin + UI translation + practical China/Taiwan tip + `Listen 1.0x` / `Slow 0.8x` / `🔁 3x` TTS + bookmark ⭐ + `SAMPLE` / `PRO` badge (36 / 204 · 6 SAMPLE per category). Category pills, instant search (Hanzi · tone-stripped pinyin · active UI language), pagination, empty states. Pack 1 (`core-120`) + modular Pack 2 (`data-survival-pack2.js`, +120) |
| 🌏 **Mainland vs Taiwan & Regional (100)** | **Mainland vs Taiwan 50** + **Cantonese 20 · Shanghainese 15 · Beijing 15** — accordion cards with both sides (Hanzi / pinyin or jyutping / TTS `zh-CN` · `zh-TW` · `zh-HK`), meaning, `VIBE` note, region filter pills. 25 SAMPLE / 75 PRO |
| 📚 **Textbook vs Real (60)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line (Hanzi / pinyin / TTS `zh-CN`), meaning + politeness `NOTE`. 100% original lines — no textbook quotes. 12 SAMPLE / 48 PRO |
| 🎮 **5-Level Quiz** | LV1 Tones & Pinyin → LV2 Ordering & Payments → LV3 Travel & Directions → LV4 Mainland vs Taiwan → LV5 Textbook vs Real. 8 questions per level generated live from the data, instant feedback + explanation, score, progress bar, result card with rank, share (Web Share / clipboard), best score per level (`localStorage: malpop_zh_quiz_v1`) |
| 🔁 3x Loop | Cake-style repeat play on every **Survival**, **Pattern example** and **Rizz** card: `🔁 3x` speaks the phrase 3 times in a row (`1.0x → 0.8x → 1.0x`, chained via Web Speech `onend` + length-based fallback timer). Tap again to stop; any other listen cancels it; graceful fallback toast when speech is unavailable |
| Honest gating | `SAMPLE`: 50 vocab (5/category) · 10 vibe (first per category) · 6 rizz (2 per group) · 45 patterns (15/level) · 36 survival (6/category) · 25 regional (10 TW, 5 in every other region) · 12 textbook cards. Everything else shows `👑 PRO` and blurs reading/tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Pinyin chart and all 5 quiz levels are open |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime (same as MalPop Korean / Japanese), CTA says “Pro opens at Google Play launch” — no payment on the website. QA link “QA preview: unlock everything on this device” (also `window.MalPopZH._setPro(true)`) |
| SEO / production polish | `link rel=canonical` → https://chinese.malpop.com/ · Open Graph + Twitter Card tags (`og:image` = `assets/og-card.png`, 1200×630) · clean live label `chinese.malpop.com · v1.2` · OG card regenerated (1200×630, v1.2 counts) · every count in the UI (hero subtitle, tab labels, headings, Pro notes) computed live from the data files |
| Extras | 🔥 streak badge, Pinyin on/off switch (persisted), light + **dark** theme via `prefers-color-scheme`, touch targets ≥ 44px, 8 tabs (4×2 grid on mobile, 8 columns ≥ 900px), desktop 2-column card grids, 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live bar, brand header (Global Search + Pro), language switch, hero, Daily Quest bar, pinyin toggle, 8 tabs (Pinyin · Vocab · Vibe · Patterns · Survival · Regional · Textbook · Quiz), 8 panels (Vibe includes the Slider / Rizz segmented switch), footer, Global Search sheet, Pro sheet, toast, canonical + OG/Twitter meta |
| `styles.css` | All styling — design tokens (light + dark), components, tone curves, quest, vocab / vibe / rizz cards, global search sheet, pattern cards, responsive (mobile-first 390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages), live count engine, data merge, TTS (zh-CN / zh-TW / zh-HK), tabs, global search index + renderer, pinyin / vocab / vibe / rizz / patterns / survival / regional / textbook renderers, 🔁 3x loop, Daily Quest, quiz engine, bookmarks, Pro gating, events, `window.MalPopZH` QA hook |
| `data-vocab.js` | `window.MALPOP_ZH_VOCAB = { version, packId:'core-500', counts, sampleRule, categories[10], items[500] }` — item: `id(vc-<cat>-01…50), cat, zh, pinyin, t{en,ko,es,ja}, ex{zh,pinyin,t{}}, tier(sample|pro)` + `window.MALPOP_ZH_VOCAB_PACKS = []` |
| `data-vibe.js` | `window.MALPOP_ZH_VIBE = { version, packId:'vibe-50', counts, sampleRule, levels:['casual','polite','formal'], categories[10], items[50] }` — item: `id(vb-001…050), cat, scene{4}, levels[{zh,pinyin,t{4},note{4}} ×3], tier` + `window.MALPOP_ZH_VIBE_PACKS = []` |
| `data-rizz.js` | `window.MALPOP_ZH_RIZZ = { version, packId:'rizz-30', counts, sampleRule, groups[3: cute\|smooth\|drama], items[30] }` — item: `id(rz-01…30), group, zh, pinyin, t{4}, tip{4} (when to use vs avoid), tier` + `window.MALPOP_ZH_RIZZ_PACKS = []` |
| `data-pinyin.js` | `window.MALPOP_ZH_PINYIN = { tones:[5], syllables:[40] }` — tone: `id, tone, mark, pitch, svg, name{}, example{hanzi,pinyin}, meaning{}, tip{}`; syllable: `id, pinyin, hanzi, word, wordPinyin, tone, meaning{}, tip{}` |
| `data-patterns.js` | `window.MALPOP_ZH_PATTERNS = { version, packId:'core-120', counts, levels[3], items[120] }` — item: `id, level(beginner|travel|daily), formula, pinyin, slot{}, nuance{}, ex[2]{h,p,t{}}, tier(sample|pro)` |
| `data-patterns-pack2.js` | Pack 2 (+60 patterns: +20 each level) pushed to `window.MALPOP_ZH_PATTERNS_PACKS` — same item shape |
| `data-patterns-pack3.js` | Pack 3 (+120 patterns: +40 each level, ids `pt-b-61…100 / pt-t-61…100 / pt-d-61…100`, 6 SAMPLE per level) pushed to `window.MALPOP_ZH_PATTERNS_PACKS` — same item shape |
| `data-survival.js` | `window.MALPOP_ZH_SURVIVAL = { version, packId:'core-120', counts, categories[6], items[120] }` — item: `id, cat, packId, hanzi, pinyin, t{}, tip{}, tier` |
| `data-survival-pack2.js` | Pack 2 (+120 phrases: +20 per category) pushed to `window.MALPOP_ZH_SURVIVAL_PACKS` — same item shape |
| `data-dialects.js` | `window.MALPOP_ZH_DIALECTS = { counts, regions[4], items[100] }` — `id, region(tw|cantonese|shanghai|beijing), scene{}, a{hanzi,pinyin,lang}, b{hanzi,pinyin,lang}, meaning{}, note{}, tier` |
| `data-textbook.js` | `window.MALPOP_ZH_TEXTBOOK = { counts, items[60] }` — `id, scene{}, textbook{hanzi,pinyin,lang}, real{hanzi,pinyin,lang}, meaning{}, note{}, tier` |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 日本語, Onvia Trading Inc. · onviatrading365@gmail.com |
| `assets/` | `malpop-logo.webp` (brand icon), `malpop-mascot.webp` (3D Malpopi mascot), `og-card.png` (1200×630 social card), `icon-192/512`, `icon-maskable-512`, `apple-touch-icon` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest + Capacitor 6 Android-ready config (`appId: com.onvia.malpopchinese`, `webDir: "."`) |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `chinese.malpop.com` (Gabia DNS CNAME `chinese` → `yguyakorea-netizen.github.io.`) |
| `qa/verify_site.py` | Self-contained Playwright QA + stitched preview (`downloads/malpop-chinese-v1-2-preview-2026-12-28.png`) |
| `qa/verify_live.py` | Live-site verification on https://chinese.malpop.com/ + stitched live screenshot (`downloads/malpop-chinese-v1-2-live-2026-12-28.png`) |

## Scaling the packs (no UI refactor)

- **Patterns 300 → 500/1,000+**: append a pack object to `window.MALPOP_ZH_PATTERNS_PACKS`
  (`{ packId, levels?, items }`) from another `data-patterns-packN.js` loaded after the previous ones.
  `app.js` merges levels by id, concatenates items and recomputes every pill count, SAMPLE/PRO
  hint, search index and gating automatically.
- **Vocab**: push `{ packId, categories?, items[] }` to `window.MALPOP_ZH_VOCAB_PACKS` (same item shape, ids `vc-<cat>-nn`) — counts, pills, search, gating and hero/tab numbers update automatically.
- **Vibe Slider**: push `{ packId, categories?, items[] }` to `window.MALPOP_ZH_VIBE_PACKS` (3-level items) to scale to 100.
- **Rizz**: push `{ packId, groups?, items[] }` to `window.MALPOP_ZH_RIZZ_PACKS` to scale to 60 / 100.
- **Survival 240 → 800+**: same pattern with `window.MALPOP_ZH_SURVIVAL_PACKS`
  (`{ packId, categories?, items }`).
- **Regional / Textbook**: add items to `items` in the data file (regions are data-driven — add a
  region object and its items and the filter pills follow).

```js
// data-patterns-pack3.js (loaded right after data-patterns-pack2.js)
window.MALPOP_ZH_PATTERNS_PACKS = window.MALPOP_ZH_PATTERNS_PACKS || [];
window.MALPOP_ZH_PATTERNS_PACKS.push({
  packId: 'extra-200',
  items: [{ id: 'pt-x-01', level: 'daily', formula: '[Verb] + 下去', pinyin: '[Verb] + xiàqù',
            slot: { en: 'Verb = 说, 做, 住…', ko: '…', es: '…', ja: '…' },
            nuance: { en: '…', ko: '…', es: '…', ja: '…' },
            ex: [{ h: '请继续说下去。', p: 'Qǐng jìxù shuō xiàqù.', t: { en: '…', ko: '…', es: '…', ja: '…' } },
                 { h: '…', p: '…', t: { en: '…', ko: '…', es: '…', ja: '…' } }],
            tier: 'pro' }]
});
```

## QA

```bash
cd repos/malpop-chinese-web
python3 qa/verify_site.py              # local checks + preview stitched to downloads/
python3 qa/verify_site.py --no-preview
python3 qa/verify_live.py              # verifies https://chinese.malpop.com/ + live screenshot
```

The local script starts a local HTTP server on an ephemeral port and drives headless Chromium
(Playwright) at **390×844** and **1280×800**:

- counts: 5 tones + 40 syllables · 500 vocab (10×50; 50 SAMPLE / 450 PRO) · 50 vibe (10×5; 150 levels; 10/40) · 30 rizz (cute/smooth/drama × 10; 6/24) · 300 patterns (100/100/100 = 120 + 60 + 120; 45/255) · 240 survival (120 + 120; 36/204) · 100 regional (50/20/15/15; 25/75) · 60 textbook (12/48) · 4-language fields on every item
- SEO: canonical · OG/Twitter tags · `assets/og-card.png` 1200×630 · live label `chinese.malpop.com · v1.2` · hero subtitle 500 / 50 / 30 / 300 / 240 / 100 / 60 · 8 tabs
- vocab UX: 12 pills, 500 cards (50/450), card fields, search Hanzi / pinyin / EN, clear + empty state, bookmark + reload persistence, locked card → Pro sheet, Pro unlocks all 500
- vibe + rizz UX: segmented switch, 12 + 5 pills, 50 vibe cards (10/40) with slider / stop level switch (casual ↔ polite ↔ formal), 30 rizz cards (6/24), group filter, bookmark, locked → Pro sheet, Pro unlocks all
- quest UX: fresh 0/3 → 3 listens + 1 bookmark + 1 quiz → 3/3 complete badge + localStorage + reload persistence
- loop UX: 🔁 3x toggles on/off on Pattern, Survival and Rizz cards
- global search UX: header button (≥44px) opens the sheet, cross-tab results grouped + badged, tone-stripped pinyin and 4-language search, finds pack3 patterns (e.g. 单人间 → pt-t-74), TTS buttons, `Open tab ›` jumps to the tab and closes the sheet, zero overflow with the sheet open
- patterns UX: 4 level pills (All · 300 · 100 each), 300 cards (45 SAMPLE / 255 PRO), 2 examples × (Listen + Slow + 🔁 3x) per card, level filter, search Hanzi / tone-stripped pinyin / meaning / example, pack3 pattern search, clear + empty state, locked card → Pro sheet, Pro toggle unlocks all 300
- survival UX: 8 pills, category filter 40 cards (6 SAMPLE), search on core + pack2 items, empty state, bookmark star → Saved filter → persists across reload
- regional: 5 pills (All 100 · 50/20/15/15), 100 cards (25/75), accordion switch, locked → Pro
- textbook: 60 cards (12/48), 4-language notes
- language switch: EN · KO · ES · JA across hero, tabs, cards, placeholders; persisted after reload
- Pro toggle (`MalPopZH._setPro(true)`) unlocks all 500 + 50 + 30 + 300 + 240 + 100 + 60 PRO items; toggling back restores gating
- quiz: LV1 all-correct → 8/8 result + best score saved; wrong answer marks wrong, keeps score, highlights correct option
- zero `FREE` / `무료` / `gratis` / `無料` / `免費` overclaiming text across 4 languages × 8 tabs + Rizz view (`tax-free` allowed) · zero replacement/tofu glyphs
- mobile + desktop: zero horizontal overflow on all 8 tabs + Rizz view + search sheet, zero console errors, zero page errors, zero failed requests
- touch targets ≥ 44px (incl. pattern pills, search, Listen/Slow, vocab/vibe/rizz controls, header search button); desktop 2-col cards, 8-col tabs, 10-col syllable grid; mobile 4-col tabs (4×2); privacy page (4 languages)

Preview image: `downloads/malpop-chinese-v1-2-preview-2026-12-28.png` (desktop 1280 + mobile 390).
Live screenshot: `downloads/malpop-chinese-v1-2-live-2026-12-28.png`.

## Live deployment

- GitHub repo: `yguyakorea-netizen/malpop-chinese-web` (public, `main` → GitHub Pages `/`)
- Custom domain: `chinese.malpop.com` (Gabia DNS: CNAME `chinese` → `yguyakorea-netizen.github.io.`, TTL 3600)
- HTTPS: Let's Encrypt certificate, **Enforce HTTPS ON**
