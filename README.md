# MalPop Chinese v1.0 — web app (chinese.malpop.com-ready)

Standalone, mobile-first Mandarin Chinese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`chinese.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.0 local build** — not pushed, not deployed, DNS / GitHub Pages untouched.

## What's inside (v1.0 MVP)

| Area | Content |
| --- | --- |
| Learner UI languages | **4**: `en` English (default) · `ko` 한국어 · `es` Español · `ja` 日本語 — switcher at top, persisted (`localStorage: malpop_zh_lang_v1`), `<html lang>` updated, every UI string + every card translated |
| 🔤 **Pinyin & Tones** | Visual **5-tone contour guide** (1st–4th + neutral) with SVG pitch curves, tap-to-hear `mā / má / mǎ / mà / ma`, sample word + pronunciation tip (4 languages) — plus a **40-syllable starter grid** (initials & finals with sample Hanzi word, meaning, tip, `Listen` / `Slow 0.8x` / `Hear word` TTS). Filter pills `All · 45 / Tones · 5 / Syllables · 40` |
| 🧩 **Core Patterns (120)** | **3 levels × 40**: 🌱 Beginner 40 · 🧳 Travel/Daily 40 · 🗣️ Polite/Natural 40. Each card: pattern formula with slot chips (`[Noun] + 在哪儿？ / [Verb] + 一下`) + tone-marked pinyin + localized **SLOT** hint + **NUANCE** note (4 languages) + **2 plug-and-play examples** (Hanzi + pinyin + 4-language translation + `Listen 1.0x` / `Slow 0.8x` TTS `zh-CN`). Level pills (`All · 120`, 3 levels), instant search (Hanzi · tone-stripped pinyin · active UI language), `SAMPLE` 18 (6 per level) / `PRO` 102 gating, modular `window.MALPOP_ZH_PATTERNS_PACKS` schema for 500/1,000+ |
| 🧳 **Travel Survival (120)** | 6 categories × 20: Food & Ordering · Taxi & Subway · Shopping & Alipay / WeChat Pay · Hotel & Check-in · Cafe & Bubble Tea · Greetings & Emergency. Each card: Simplified Hanzi + tone-marked pinyin + UI translation + practical China/Taiwan tip + `Listen 1.0x` / `Slow 0.8x` TTS + bookmark ⭐ + `SAMPLE` / `PRO` badge (24 / 96). Category pills, instant search (Hanzi · tone-stripped pinyin · active UI language), pagination, empty states. Modular `window.MALPOP_ZH_SURVIVAL_PACKS` schema ready to scale to 800+ |
| 🌏 **Mainland vs Taiwan & Regional (60)** | **Mainland vs Taiwan 30** (出租车/計程車, 土豆/馬鈴薯, 地铁/捷運, 软件/軟體, 早上好/早安, 酸奶/優格, 垃圾 lājī/lèsè …) + **Cantonese 10 · Shanghainese 10 · Beijing 10** — accordion cards with both sides (Hanzi / pinyin or jyutping / TTS `zh-CN` · `zh-TW` · `zh-HK`), meaning, `VIBE` note, region filter pills. 20 SAMPLE / 40 PRO |
| 📚 **Textbook vs Real (40)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line (Hanzi / pinyin / TTS `zh-CN`), meaning + politeness `NOTE`. 100% original lines — no textbook quotes. 8 SAMPLE / 32 PRO |
| 🎮 **5-Level Quiz** | LV1 Tones & Pinyin → LV2 Ordering & Payments → LV3 Travel & Directions → LV4 Mainland vs Taiwan → LV5 Textbook vs Real. 8 questions per level generated live from the data, instant feedback + explanation, score, progress bar, result card with rank, share (Web Share / clipboard), best score per level (`localStorage: malpop_zh_quiz_v1`) |
| Honest gating | `SAMPLE`: 18 patterns (6/level) · 24 survival (4/category) · 20 regional (5/region) · 8 textbook cards. Everything else shows `👑 PRO` and blurs reading/tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Pinyin chart and all 5 quiz levels are open in v1.0 |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime (same as MalPop Korean / Japanese), CTA says “Pro opens at Google Play launch” — no payment in the web preview. QA link “QA preview: unlock everything on this device” (also `window.MalPopZH._setPro(true)`) |
| Extras | 🔥 streak badge, Pinyin on/off switch (persisted), light + **dark** theme via `prefers-color-scheme`, touch targets ≥ 44px, 6 tabs (3×2 grid on mobile, 6 columns ≥ 900px), desktop 2-column card grids, 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — web-preview bar, brand header, language switch, hero, pinyin toggle, 6 tabs, 6 panels, footer, Pro sheet, toast |
| `styles.css` | All styling — design tokens (light + dark), components, tone curves, pattern cards, responsive (mobile-first 390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages), data merge, TTS (zh-CN / zh-TW / zh-HK), tabs, pinyin / patterns / survival / regional / textbook renderers, quiz engine, bookmarks, Pro gating, events, `window.MalPopZH` QA hook |
| `data-pinyin.js` | `window.MALPOP_ZH_PINYIN = { tones:[5], syllables:[40] }` — tone: `id, tone, mark, pitch, svg, name{}, example{hanzi,pinyin}, meaning{}, tip{}`; syllable: `id, pinyin, hanzi, word, wordPinyin, tone, meaning{}, tip{}` |
| `data-patterns.js` | `window.MALPOP_ZH_PATTERNS = { version, packId:'core-120', counts, levels[3], items[120] }` — item: `id, level(beginner|travel|daily), formula, pinyin, slot{}, nuance{}, ex[2]{h,p,t{}}, tier(sample|pro)` |
| `data-survival.js` | `window.MALPOP_ZH_SURVIVAL = { version, packId:'core-120', counts, categories[6], items[120] }` — item: `id, cat, packId, hanzi, pinyin, t{}, tip{}, tier` |
| `data-dialects.js` | `window.MALPOP_ZH_DIALECTS = { counts, regions[4], items[60] }` — `id, region(tw|cantonese|shanghai|beijing), scene{}, a{hanzi,pinyin,lang}, b{hanzi,pinyin,lang}, meaning{}, note{}, tier` |
| `data-textbook.js` | `window.MALPOP_ZH_TEXTBOOK = { counts, items[40] }` — `id, scene{}, textbook{hanzi,pinyin,lang}, real{hanzi,pinyin,lang}, meaning{}, note{}, tier` |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 日本語, Onvia Trading Inc. · onviatrading365@gmail.com |
| `assets/` | `malpop-logo.webp` (brand icon), `malpop-mascot.webp` (3D Malpopi mascot), `icon-192/512`, `icon-maskable-512`, `apple-touch-icon` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest + Capacitor 6 Android-ready config (`appId: com.onvia.malpopchinese`, `webDir: "."`) |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages ready for `chinese.malpop.com` (not deployed yet) |
| `qa/verify_site.py` | Self-contained Playwright QA (**113 checks**) + stitched preview (`downloads/malpop-chinese-v1-preview-2026-12-28.png`) |

## Scaling the packs (no UI refactor)

- **Patterns 120 → 500/1,000**: append a pack object to `window.MALPOP_ZH_PATTERNS_PACKS`
  (`{ packId, levels?, items }`) from a new `data-patterns-pack2.js` loaded after `data-patterns.js`.
  `app.js` merges levels by id, concatenates items and recomputes every pill count, SAMPLE/PRO
  hint, search index and gating automatically.
- **Survival 120 → 800+**: same pattern with `window.MALPOP_ZH_SURVIVAL_PACKS`
  (`{ packId, categories?, items }`).
- **Regional / Textbook**: add items to `items` in the data file (regions are data-driven — add a
  region object and its items and the filter pills follow).

```js
// data-patterns-pack2.js (loaded right after data-patterns.js)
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
python3 qa/verify_site.py            # 113 checks + preview stitched to downloads/
python3 qa/verify_site.py --no-preview
```

Latest run: **113/113 PASS** — mobile 390×844 + desktop 1280×800, zero horizontal overflow on all 6
tabs, zero console/page errors, all 4 languages, all counts verified (5 tones + 40 syllables, 120
patterns 18/102, 120 survival 24/96, 60 regional 20/40, 40 textbook 8/32), search (Hanzi ·
tone-stripped pinyin · UI language), bookmark persistence, quiz scoring on all 5 levels, Pro
toggle unlocking every gated card, and zero `FREE` / `무료` / `gratis` / `無料` / `免費` claims.

## Run locally

```bash
python3 -m http.server 8788   # then open http://127.0.0.1:8788/
```
