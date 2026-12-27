# MalPop Chinese v1.1 — web app (chinese.malpop.com)

Standalone, mobile-first Mandarin Chinese-learning web app built by Onvia Trading Inc. (MalPop).
Pure HTML / CSS / JS, **zero external requests, zero build step, zero CDN** — the folder can be
served as static files from GitHub Pages (`chinese.malpop.com`, see `CNAME`) or wrapped in
Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.1 LIVE** — https://chinese.malpop.com/ · GitHub Pages (`main` branch, `/` root) · HTTPS enforced (Let's Encrypt) · repo https://github.com/yguyakorea-netizen/malpop-chinese-web

## What's inside (v1.1)

| Area | Content |
| --- | --- |
| Learner UI languages | **4**: `en` English (default) · `ko` 한국어 · `es` Español · `ja` 日本語 — switcher at top, persisted (`localStorage: malpop_zh_lang_v1`), `<html lang>` updated, every UI string + every card translated |
| 🔤 **Pinyin & Tones** | Visual **5-tone contour guide** (1st–4th + neutral) with SVG pitch curves, tap-to-hear `mā / má / mǎ / mà / ma`, sample word + pronunciation tip (4 languages) — plus a **40-syllable starter grid** (initials & finals with sample Hanzi word, meaning, tip, `Listen` / `Slow 0.8x` / `Hear word` TTS). Filter pills `All · 45 / Tones · 5 / Syllables · 40` |
| 🧩 **Core Patterns (180)** | **3 levels × 60**: 🌱 Beginner 60 · 🧳 Travel/Daily 60 · 🗣️ Polite/Natural 60. Each card: pattern formula with slot chips (`[Noun] + 在哪儿？ / [Verb] + 一下`) + tone-marked pinyin + localized **SLOT** hint + **NUANCE** note (4 languages) + **2 plug-and-play examples** (Hanzi + pinyin + 4-language translation + `Listen 1.0x` / `Slow 0.8x` TTS `zh-CN`). Level pills (`All · 180`, 3 levels), instant search (Hanzi · tone-stripped pinyin · active UI language), `SAMPLE` 27 (9 per level) / `PRO` 153 gating. Pack 1 (`core-120`) + modular Pack 2 (`data-patterns-pack2.js`, +60) |
| 🧳 **Travel Survival (240)** | 6 categories × 40: Food & Ordering · Taxi & Subway · Shopping & Alipay / WeChat Pay · Hotel & Check-in · Cafe & Bubble Tea · Greetings & Emergency. Each card: Simplified Hanzi + tone-marked pinyin + UI translation + practical China/Taiwan tip + `Listen 1.0x` / `Slow 0.8x` TTS + bookmark ⭐ + `SAMPLE` / `PRO` badge (36 / 204 · 6 SAMPLE per category). Category pills, instant search (Hanzi · tone-stripped pinyin · active UI language), pagination, empty states. Pack 1 (`core-120`) + modular Pack 2 (`data-survival-pack2.js`, +120) |
| 🌏 **Mainland vs Taiwan & Regional (100)** | **Mainland vs Taiwan 50** (出租车/計程車, 土豆/馬鈴薯, 地铁/捷運, 软件/軟體, 早上好/早安, 酸奶/優格, 垃圾 lājī/lèsè …) + **Cantonese 20 · Shanghainese 15 · Beijing 15** — accordion cards with both sides (Hanzi / pinyin or jyutping / TTS `zh-CN` · `zh-TW` · `zh-HK`), meaning, `VIBE` note, region filter pills. 25 SAMPLE / 75 PRO |
| 📚 **Textbook vs Real (60)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line (Hanzi / pinyin / TTS `zh-CN`), meaning + politeness `NOTE`. 100% original lines — no textbook quotes. 12 SAMPLE / 48 PRO |
| 🎮 **5-Level Quiz** | LV1 Tones & Pinyin → LV2 Ordering & Payments → LV3 Travel & Directions → LV4 Mainland vs Taiwan → LV5 Textbook vs Real. 8 questions per level generated live from the data, instant feedback + explanation, score, progress bar, result card with rank, share (Web Share / clipboard), best score per level (`localStorage: malpop_zh_quiz_v1`) |
| Honest gating | `SAMPLE`: 27 patterns (9/level) · 36 survival (6/category) · 25 regional (10 TW, 5 in every other region) · 12 textbook cards. Everything else shows `👑 PRO` and blurs reading/tip behind `🔒 Unlock with MalPop Pro` → Pro sheet. Pinyin chart and all 5 quiz levels are open |
| Pro sheet | $6.99/mo · $49.99/yr · $24.99 launch lifetime (same as MalPop Korean / Japanese), CTA says “Pro opens at Google Play launch” — no payment on the website. QA link “QA preview: unlock everything on this device” (also `window.MalPopZH._setPro(true)`) |
| SEO / production polish | `link rel=canonical` → https://chinese.malpop.com/ · Open Graph + Twitter Card tags (`og:image` = `assets/og-card.png`, 1200×630) · clean live label `chinese.malpop.com · v1.1` · every count in the UI (hero subtitle, tab labels, headings, Pro notes) computed live from the data files |
| Extras | 🔥 streak badge, Pinyin on/off switch (persisted), light + **dark** theme via `prefers-color-scheme`, touch targets ≥ 44px, 6 tabs (3×2 grid on mobile, 6 columns ≥ 900px), desktop 2-column card grids, 4-language privacy policy, terms footer |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live bar, brand header, language switch, hero, pinyin toggle, 6 tabs, 6 panels, footer, Pro sheet, toast, canonical + OG/Twitter meta |
| `styles.css` | All styling — design tokens (light + dark), components, tone curves, pattern cards, responsive (mobile-first 390 → desktop ≥ 900) |
| `app.js` | i18n dictionary (4 languages), live count engine, data merge, TTS (zh-CN / zh-TW / zh-HK), tabs, pinyin / patterns / survival / regional / textbook renderers, quiz engine, bookmarks, Pro gating, events, `window.MalPopZH` QA hook |
| `data-pinyin.js` | `window.MALPOP_ZH_PINYIN = { tones:[5], syllables:[40] }` — tone: `id, tone, mark, pitch, svg, name{}, example{hanzi,pinyin}, meaning{}, tip{}`; syllable: `id, pinyin, hanzi, word, wordPinyin, tone, meaning{}, tip{}` |
| `data-patterns.js` | `window.MALPOP_ZH_PATTERNS = { version, packId:'core-120', counts, levels[3], items[120] }` — item: `id, level(beginner|travel|daily), formula, pinyin, slot{}, nuance{}, ex[2]{h,p,t{}}, tier(sample|pro)` |
| `data-patterns-pack2.js` | Pack 2 (+60 patterns: +20 each level) pushed to `window.MALPOP_ZH_PATTERNS_PACKS` — same item shape |
| `data-survival.js` | `window.MALPOP_ZH_SURVIVAL = { version, packId:'core-120', counts, categories[6], items[120] }` — item: `id, cat, packId, hanzi, pinyin, t{}, tip{}, tier` |
| `data-survival-pack2.js` | Pack 2 (+120 phrases: +20 per category) pushed to `window.MALPOP_ZH_SURVIVAL_PACKS` — same item shape |
| `data-dialects.js` | `window.MALPOP_ZH_DIALECTS = { counts, regions[4], items[100] }` — `id, region(tw|cantonese|shanghai|beijing), scene{}, a{hanzi,pinyin,lang}, b{hanzi,pinyin,lang}, meaning{}, note{}, tier` |
| `data-textbook.js` | `window.MALPOP_ZH_TEXTBOOK = { counts, items[60] }` — `id, scene{}, textbook{hanzi,pinyin,lang}, real{hanzi,pinyin,lang}, meaning{}, note{}, tier` |
| `privacy.html` | Privacy Policy — EN · 한국어 · ES · 日本語, Onvia Trading Inc. · onviatrading365@gmail.com |
| `assets/` | `malpop-logo.webp` (brand icon), `malpop-mascot.webp` (3D Malpopi mascot), `og-card.png` (1200×630 social card), `icon-192/512`, `icon-maskable-512`, `apple-touch-icon` |
| `manifest.json` · `capacitor.config.json` · `package.json` | PWA manifest + Capacitor 6 Android-ready config (`appId: com.onvia.malpopchinese`, `webDir: "."`) |
| `CNAME` · `robots.txt` · `sitemap.xml` · `.nojekyll` | GitHub Pages custom domain `chinese.malpop.com` (Gabia DNS CNAME `chinese` → `yguyakorea-netizen.github.io.`) |
| `qa/verify_site.py` | Self-contained Playwright QA (**127 checks**) + stitched preview (`downloads/malpop-chinese-v1-1-preview-2026-12-28.png`) |

## Scaling the packs (no UI refactor)

- **Patterns 180 → 500/1,000+**: append a pack object to `window.MALPOP_ZH_PATTERNS_PACKS`
  (`{ packId, levels?, items }`) from another `data-patterns-packN.js` loaded after the previous ones.
  `app.js` merges levels by id, concatenates items and recomputes every pill count, SAMPLE/PRO
  hint, search index and gating automatically.
- **Survival 240 → 800+**: same pattern with `window.MALPOP_ZH_SURVIVAL_PACKS`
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
python3 qa/verify_site.py            # 127 checks + preview stitched to downloads/
python3 qa/verify_site.py --no-preview
```

Latest run: **127/127 PASS** — mobile 390×844 + desktop 1280×800, zero horizontal overflow on all 6
tabs, zero console/page errors, all 4 languages, all counts verified (5 tones + 40 syllables, 180
patterns 27/153, 240 survival 36/204, 100 regional 25/75, 60 textbook 12/48), canonical + OG/Twitter
meta + `og-card.png`, live label `chinese.malpop.com · v1.1`, live hero/tab/heading counts, search
(Hanzi · tone-stripped pinyin · UI language, including pack-2 items), bookmark persistence, quiz
scoring on all 5 levels, Pro toggle unlocking every gated card, and zero `FREE` / `무료` /
`gratis` / `無料` / `免費` claims.

## Live deployment

- GitHub repo: `yguyakorea-netizen/malpop-chinese-web` (public, `main` → GitHub Pages `/`)
- Custom domain: `chinese.malpop.com` (Gabia DNS: CNAME `chinese` → `yguyakorea-netizen.github.io.`, TTL 3600)
- HTTPS: Let's Encrypt certificate, **Enforce HTTPS ON**
