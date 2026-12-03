# Figma typography + variables changelog

**File:** [Untitled](https://www.figma.com/design/4SHDnghz9bCnze6kbA4Rmt/) (`4SHDnghz9bCnze6kbA4Rmt`)  
**Date:** 2026-03-03  
**Scope:** foundations only — `primitives` + `themes` + `responsive`, Text Styles, Grid Style, Typography page. No product screens / components.

## Font tokens

| Item | Value |
|------|--------|
| Family (requested / site) | Inter Tight (Next.js `--font-body` / `--font-display`) |
| Family in Figma | **Inter** (Inter Tight unavailable in Figma font list) |
| Serif meta | Cormorant Garamond (`font/meta/font-family/serif`) — decorative; role styles bind **sans** |
| Modes | `desktop` → `laptop` → `tablet` → `mobile` (default = desktop) |
| Scale | Eskviz product table from `figma-fonts.md`; display/headings step down on tablet/mobile |

## Text styles

Leaf names (no `/` folders):  
`display-1`, `h1`–`h5`, `subtitle-1`–`subtitle-4`, `body-1`–`body-3`, `button-1`–`button-2`, `caption-1`–`caption-3`, `overline`.

Each style bound: `fontSize`, `lineHeight`, `letterSpacing`, `paragraphSpacing`, `fontFamily`, `fontWeight` → `responsive/font/<role>/<style>/*`.

## Collections

| Collection | Modes | Vars |
|------------|-------|------|
| `primitives` | Default | 240 (scopes `[]`, hiddenFromPublishing) |
| `themes` | Light, Dark | 59 (bg/text/icon/border/feedback/effects/focus/button) |
| `responsive` | desktop, laptop, tablet, mobile | 154 (breakpoint, grid, space/radius overrides, font) |

### Brand (primary) — user palette → `primitives/brand/*`

| Step | Hex |
|------|-----|
| 50 | `#faf6f6` |
| 100 | `#f5eeee` |
| 200 | `#ecdfe0` |
| 300 | `#dcc5c6` |
| 400 | `#c7a5a7` |
| 500 | `#a77479` |
| 600 | `#98666d` |
| 700 | `#7e525a` |
| 800 | `#6a474e` |
| 900 | `#5c3f46` |
| 950 | `#312024` |

Neutral warm scale derived from site `--paper` / `--ink` / `--muted`. Feedback: Tailwind-like success / warning / error. Transparent white/black/neutral alpha ramps included.

Accent mapping (themes): Light accent ← `brand/700`, Dark accent ← `brand/400` (CTA closer to site `--accent` `#874b4a` ≈ between 600–700).

## Grid

- Tokens: `responsive/grid/{count,gutter,margin,width,type,color}`
- Style: **`grid-columns`** (bound count / gutter / offset)

## CSS ↔ Figma mapping

Site today uses legacy CSS vars (`--paper`, `--ink`, `--accent`, …), **not** Eskviz `--color-*` / `--font-*` yet.

| Site / intent | Figma / future CSS |
|---------------|--------------------|
| `--paper` / `--background` | `themes/bg/elevated` → `var(--color-bg-elevated)` |
| `--paper-soft` / `--wash` | `themes/bg/default` / `bg/muted` |
| `--ink` | `themes/text/primary` |
| `--ink-soft` / `--muted` | `themes/text/secondary` / `text/muted` |
| `--line` | `themes/border/default` |
| `--accent` / `--bordeaux` | `themes/bg/accent`, `text/accent` ← `brand/700` |
| `--bordeaux-soft` | `brand/500` `#a77479` |
| `--font-body` / Inter Tight | `font/meta/font-family/sans` = Inter in Figma |
| `--font-serif` / Cormorant | `font/meta/font-family/serif` |
| Type scale classes (`.type-display`, …) | leaf Text Styles + `responsive/font/**` |

## Migration notes

1. Phase A Next UI still on ad-hoc CSS — parity with Figma tokens is a follow-up in `globals.css`.
2. Inter Tight → document Inter in Figma; swap if Inter Tight is later installed in org fonts.
3. Lucide icons: `themes/icon/*` and `button/*/icon` scoped `STROKE_COLOR` only.
4. Status-01…04 palette groups not created (optional); can add via palettes prompt.
5. `ALL_SCOPES` count = 0 on all collections after audit.

## Pages

- `Cover` (ex Page 1)
- `Typography` — specimens via Text Styles
