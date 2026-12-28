# MalPop Chinese v1.3 — web app (cn.malpop.com)

Standalone, mobile-first Mandarin Chinese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`cn.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.3 LIVE** — https://cn.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-chinese-web

## What's inside (v1.3)

| Area | Content |
| --- | --- |
| 🔍 **Global Search** | A `🔍 Search / 단어 찾기` button in the header (next to Pro, ≥44px, localized in EN · KO · ES · JA) opens a sleek instant-search sheet over **all tabs at once** — Vocab 1,000 · Vibe 50 · Rizz 30 · Patterns 600 · Survival 400 · Regional 160 · Textbook vs Real 100 (**2,340-item index**, rebuilt live from the merged packs) — by Simplified Hanzi, tone-marked or tone-stripped pinyin, or any of the 4 UI translations. Results are grouped and badged by tab, with tap-to-listen `🔊 1.0x` / `🐢 0.8x` TTS and an `Open tab ›` jump that closes the sheet and switches to the matching tab |
| 🔥 **Daily 3-Min Quest** | Duolingo-style checklist right under the hero: `Listen 3 times` · `Save 1 bookmark` · `Finish 1 quiz`, persisted per day (`localStorage: malpop_zh_quest_v1`), progress bar + `n / 3` counter + celebratory complete badge (`Quest complete! 🎉`) |
| 📚 **Vocab (1,000)** | `data-vocab.js` (core-500) + **`data-vocab-pack2.js` (+500)** — **1,000 high-frequency words · 10 categories × 100** (Food & Cafe · Shopping & Pay · Transport & Places · Daily Verbs · Adjectives & Feelings · Time & Numbers · Hotel & Home · Health & Safety · People & Social · Work & Digital). Each card: Simplified Hanzi + tone-marked pinyin + 4-language meaning + real example phrase (Hanzi · pinyin · 4-language + `Listen 1.0x` / `Slow 0.8x`), `🔊`, bookmark ⭐, `SAMPLE` / `PRO` badge. **100 SAMPLE** (first 10 per category) / **900 PRO**. Pills (`All · 1,000`, 10 categories · 100, `⭐ Saved`), instant search, `Show more`, unique Hanzi + unique examples (0 duplicates) |
| 🌡️ **Vibe Slider (50)** + **💘 Rizz (30)** | One `🌡️ Vibe` tab with a segmented switch: **🌡️ Vibe Slider · 50** (`data-vibe.js`) — 50 everyday politeness trios (10 categories × 5), each a smooth 3-step slider **Lv 1 Casual → Lv 2 Polite → Lv 3 Formal** with Hanzi / pinyin / 4-language meaning + nuance note + `Listen 1.0x` / `Slow 0.8x`; **10 SAMPLE** / **40 PRO**. **💘 Rizz · 30** (`data-rizz.js`) — 30 tasteful, PG-rated compliments & playful openers in 3 vibe groups (Cute / Casual · Smooth / Polite · C-Drama Style, 10 each), `WHEN TO USE` tip, `Listen 1.0x` / `Slow 0.8x` / `🔁 3x`, bookmark, **6 SAMPLE** / **24 PRO** |
| Learner UI languages | **4**: `en` English (default) · `ko` 한국어 · `es` Español · `ja` 日本語 — switcher at top, persisted (`localStorage: malpop_zh_lang_v1`), `<html lang>` updated, every UI string + every card translated |
| 🔤 **Pinyin & Tones** | Visual **5-tone contour guide** (1st–4th + neutral) with SVG pitch curves, tap-to-hear `mā / má / mǎ / mà / ma`, sample word + pronunciation tip (4 languages) — plus a **40-syllable starter grid**. Filter pills `All · 45 / Tones · 5 / Syllables · 40` |
| 🧩 **Core Patterns (600)** | **3 levels × 200**: 🌱 Beginner 200 · 🧳 Travel/Daily 200 · 🗣️ Polite/Natural 200. Pack 1 (`core-120`) + Pack 2 (+60) + Pack 3 (+120) + **Pack 4 (`data-patterns-pack4.js`, +300 = +100 per level)**. Each card: pattern formula with slot chips + tone-marked pinyin + localized **SLOT** hint + **NUANCE** note (4 languages) + **2 plug-and-play examples** (Hanzi + pinyin + 4-language + `Listen 1.0x` / `Slow 0.8x` / `🔁 3x`). Level pills (`All · 600`, 3 levels), instant search, `SAMPLE` **63** (21 per level) / `PRO` **537** gating. Unique ids 600 · unique formulas 600 · unique examples 1,200 |
| 🧳 **Travel Survival (400)** | **8 categories × 50**: Food & Ordering · Taxi & Subway · Shopping & Alipay / WeChat Pay · Hotel & Check-in · Cafe & Bubble Tea · Greetings & Emergency · **✈️ Airport & Flights (new)** · **🏥 Doctor & Pharmacy (new)**. Each card: Simplified Hanzi + tone-marked pinyin + UI translation + practical China tip + `Listen 1.0x` / `Slow 0.8x` / `🔁 3x` TTS + bookmark ⭐ + `SAMPLE` / `PRO` badge (**48 / 352** · 6 SAMPLE per category). Pack 1 (`core-120`) + Pack 2 (+120) + **Pack 3 (`data-survival-pack3.js`, +160)** |
| 🌏 **Mainland vs Taiwan & Regional (160)** | **Mainland vs Taiwan 70** + **Cantonese 30 · Shanghainese 20 · Beijing 20 · 🌶️ Sichuanese 10 · ❄️ Dongbei 10** — accordion cards with both sides (Hanzi / pinyin or jyutping / TTS `zh-CN` · `zh-TW` · `zh-HK`), meaning, `VIBE` note, 6 region filter pills. 35 SAMPLE / 125 PRO |
| 📚 **Textbook vs Real (100)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line (Hanzi / pinyin / TTS `zh-CN`), meaning + politeness `NOTE`. 100% original lines — no textbook quotes. 20 SAMPLE / 80 PRO |
| 🎮 **5-Level Quiz** | LV1 Tones & Pinyin → LV2 Ordering & Payments → LV3 Travel & Directions → LV4 Mainland vs Taiwan → LV5 Textbook vs Real. 8 questions per level generated live from the data, instant feedback + explanation, score, progress bar, result card with rank, share, best score per level (`localStorage: malpop_zh_quiz_v1`) |
| 🔁 3x Loop | Cake-style repeat play on every **Survival**, **Pattern example** and **Rizz** card: `🔁 3x` speaks the phrase 3 times in a row (`1.0x → 0.8x → 1.0x`) |
| Honest gating | `SAMPLE`: 100 vocab (10/category) · 10 vibe · 6 rizz · 63 patterns (21/level) · 48 survival (6/category) · 35 regional (10 TW, 5 in every other region) · 20 textbook cards. Everything else shows `👑 PRO` and blurs reading/tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Pinyin chart and all 5 quiz levels are open |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime, CTA says “Pro opens at Google Play launch” — no payment on the website. QA link “QA preview: unlock everything on this device” (also `window.MalPopZH._setPro(true)`) |
| SEO / production polish | `link rel=canonical` → https://cn.malpop.com/ · Open Graph + Twitter Card tags (`og:image` = `assets/og-card.png`, 1200×630, v1.3 counts) · live label `cn.malpop.com · v1.3` · every count in the UI (hero subtitle, tab labels, headings, Pro notes, pills) computed live from the data files (thousands formatted with commas) |
| Extras | 🔥 streak badge, Pinyin on/off switch (persisted), light + **dark** theme via `prefers-color-scheme`, touch targets ≥ 44px, 8 tabs (4×2 grid on mobile, 8 columns ≥ 900px), desktop 2-column card grids, 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live bar `cn.malpop.com · v1.3`, brand header (Global Search + Pro), language switch, hero, Daily Quest bar, pinyin toggle, 8 tabs (Pinyin · Vocab · Vibe · Patterns · Survival · Regional · Textbook · Quiz), 8 panels, footer, Global Search sheet, Pro sheet, toast, canonical + OG/Twitter meta. Loads every data pack in order before `app.js` |
| `styles.css` | All styling — design tokens (light + dark), components, region colour tokens (tw / cantonese / shanghai / beijing / **sichuan / dongbei**), responsive (mobile-first 390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages), live count engine (comma-formatted thousands), data merge (packs for vocab / patterns / survival / vibe / rizz), TTS (zh-CN / zh-TW / zh-HK), tabs, global search index + renderer, renderers, 🔁 3x loop, Daily Quest, quiz engine, bookmarks, Pro gating, events, `window.MalPopZH` QA hook |
| `data-vocab.js` | `window.MALPOP_ZH_VOCAB = { version, packId:'core-500', counts, categories[10], items[500] }` — item: `id(vc-<cat>-01…50), cat, zh, pinyin, t{en,ko,es,ja}, ex{zh,pinyin,t{}}, tier` |
| **`data-vocab-pack2.js`** | **+500 words** pushed to `window.MALPOP_ZH_VOCAB_PACKS` (`pack2-500`, ids `vc-<cat>-51…100`, 50 SAMPLE) → **1,000** |
| `data-vibe.js` · `data-rizz.js` | 50 politeness trios (`vb-001…050`) · 30 rizz lines (`rz-01…30`) with pack arrays ready |
| `data-pinyin.js` | `window.MALPOP_ZH_PINYIN = { tones:[5], syllables:[40] }` |
| `data-patterns.js` | `window.MALPOP_ZH_PATTERNS = { packId:'core-120', levels[3], items[120] }` |
| `data-patterns-pack2.js` · `data-patterns-pack3.js` | +60 (`pt-*-41…60`) · +120 (`pt-*-61…100`) |
| **`data-patterns-pack4.js`** | **+300** (`pack4-300`, `pt-b/t/d-101…200`, 18 SAMPLE) → **600** |
| `data-survival.js` | `window.MALPOP_ZH_SURVIVAL = { packId:'core-120', categories[6], items[120] }` |
| `data-survival-pack2.js` · **`data-survival-pack3.js`** | +120 (`sv2-*`) · **+160** (`pack3-160`, +10 for each of the 6 categories + new categories **airport ✈️ 50** and **hospital 🏥 50**, 12 SAMPLE) → **400** |
| `data-dialects.js` | `window.MALPOP_ZH_DIALECTS = { counts:{total:160,sample:35,pro:125}, regions[6], items[160] }` — `tw 70 · cantonese 30 · shanghai 20 · beijing 20 · sichuan 10 · dongbei 10` |
| `data-textbook.js` | `window.MALPOP_ZH_TEXTBOOK = { counts:{total:100,sample:20,pro:80}, items[100] }` — `tb-01…100` |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 日本語, Onvia Trading Inc. · onviatrading365@gmail.com · v1.3 |
| `assets/` | `malpop-logo.webp`, `malpop-mascot.webp`, `og-card.png` (1200×630, v1.3, regenerated), icons |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest (v1.3 description) + Capacitor 6 Android-ready config (`appId: com.onvia.malpopchinese`, `webDir: "."`) · version `1.3.0` |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `cn.malpop.com` (Gabia DNS CNAME `cn` → `yguyakorea-netizen.github.io.`) |
| `qa/verify_site.py` | Self-contained Playwright QA (90 checks, mobile 390×844 + desktop 1280×900) + stitched preview `downloads/malpop-chinese-v1-3-preview-2026-12-28.png` |
| `qa/verify_live.py` | Live-site verification on https://cn.malpop.com/ + stitched live screenshot `downloads/malpop-cn-v1-3-live-2026-12-28.png` |

## Scaling the packs (no UI refactor)

- **Vocab 1,000 → 2,000**: push `{ packId, categories?, items[] }` to `window.MALPOP_ZH_VOCAB_PACKS` from another `data-vocab-packN.js` loaded after pack2.
- **Patterns 600 → 1,000+**: push `{ packId, levels?, items }` to `window.MALPOP_ZH_PATTERNS_PACKS`.
- **Survival 400 → 800+**: push `{ packId, categories?, items }` to `window.MALPOP_ZH_SURVIVAL_PACKS` (categories merge by id; new ones are appended).
- **Vibe / Rizz**: push to `window.MALPOP_ZH_VIBE_PACKS` / `window.MALPOP_ZH_RIZZ_PACKS`.
- **Regional / Textbook**: add items (and a region object for a new dialect) to `data-dialects.js` / `data-textbook.js`.

`app.js` merges packs, recomputes every pill count, SAMPLE/PRO hint, hero/tab/heading number, Pro note and the global search index automatically.

## QA

```bash
cd repos/malpop-chinese-web
python3 qa/verify_site.py              # 90 local checks + preview → downloads/malpop-chinese-v1-3-preview-2026-12-28.png
python3 qa/verify_site.py --no-preview
python3 qa/verify_live.py              # live checks on https://cn.malpop.com/ + live evidence screenshot
```

Local QA (`verify_site.py`, **90/90 PASS**):

- data: 5 tones + 40 syllables · Vocab 1,000 (10×100; 100 SAMPLE / 900 PRO; unique ids/Hanzi/examples) · Vibe 50 · Rizz 30 ·
  Patterns 600 (200/200/200 = 120+60+120+300; 63 SAMPLE / 537 PRO; unique formulas 600; unique examples 1,200) ·
  Survival 400 (8×50 = 120+120+160; 48/352; airport + hospital 50 each) · Regional 160 (70/30/20/20/10/10; 35/125; 6 regions) ·
  Textbook 100 (20/80) · global search index 2,340
- SEO/labels: canonical cn.malpop.com · OG/Twitter · og-card 1200×630 · live bar `cn.malpop.com · v1.3` · footer v1.3 · meta description counts ·
  manifest + package v1.3
- UX: 8 tabs · Quest · Vocab pills (12) + search new words (烤鸭, 打喷嚏 Hanzi + pinyin) + bookmark persistence + locked card → Pro sheet ·
  Patterns pills (4) + level filters 200 each + search new pack4 examples (往右拐 → pt-b-148, 有需要的话 → pt-d-149) + 🔁 3x toggle ·
  Survival pills (10) + airport/hospital 50 cards + search 美团 (sv3-food-01) / 打点滴 (sv3-hospital-19) ·
  Regional pills (7) + Sichuanese 10 (5 SAMPLE) + 巴适 expand + Dongbei 10 + TW 70 ·
  Textbook 100 cards (tb-86 回来啦, tb-96 包在我身上) ·
  Global Search modal: 巴适 → dl-sichuan-02 · 烤鸭 → vc-food-51 · 往右拐 → pt-b-148 · 登机口 → sv3-airport-10 + vc-place-56 · 包在我身上 → tb-96 + pt-d-100 ·
  Open tab jump · 4-language switch (html lang, v1.3 label, counts) · QA unlock (0 locked) / lock back (80 locked textbook) · quiz 5 levels / 8 questions ·
  zero FREE/무료/gratis/無料 claim text (4 languages × 8 tabs) · mobile 390 + desktop 1280 no horizontal overflow on all 8 tabs + Rizz + search sheet ·
  zero console errors · zero page errors · zero failed requests · zero broken images · privacy 4 languages v1.3

Live QA (`verify_live.py`): HTTP 200, v1.3 HTML + every pack file reachable (HTTP 200), live JS data counts, live labels, new tabs/search,
4 languages, banned-claim scan, overflow mobile/desktop, zero errors, privacy.html — then stitches the live evidence screenshot.

## Live deployment

- GitHub repo: `yguyakorea-netizen/malpop-chinese-web` (public, `main` → GitHub Pages `/`)
- Custom domain: `cn.malpop.com` (Gabia DNS: CNAME `cn` → `yguyakorea-netizen.github.io.`, TTL 3600)
- HTTPS: Let's Encrypt certificate, **Enforce HTTPS ON**
