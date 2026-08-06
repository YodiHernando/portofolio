# DESIGN.md — victoreke.com
> Source: https://victoreke.com/
> Victor Eke is a Software Developer and Technical Writer who is passionate about building solutions and contributing to open source communities
## Colors
### Primary
- `#33E092` — used 4×
- `#3B82F6` — used 3×
- `#0CCE6B` — used 3×
- `#E6D14F` — used 2×
- `#FFDD00` — used 2×
- `#BDDAFD` — used 1×
- `#0077AA` — used 1×
- `#669900` — used 1×
### Neutral
- `#FFFFFF` — used 12×
- `#000000` — used 12×
- `#27272A` — used 8×
- `#E4E4E7` — used 7×
- `#18181B` — used 5×
- `#3F3F46` — used 5×
- `#9CA3AF` — used 3×
- `#F4F4F5` — used 3×
- `#D4D4D8` — used 3×
- `#71717A` — used 3×
## Typography Scale
Fonts: __Inter_d65c78, __incognito_1a39c7, __gitlabmono_44f51c, 700 65%/1.5 sans-serif, ui-sans-serif, ui-monospace
### __Inter_d65c78
| element | size | weight | line-height | uses |
| --- | --- | --- | --- | --- |
| button | 100% | — | — | 1 |
| input | 100% | — | — | 1 |
## Radii
- `.3em`
- `999px`
- `1rem`
- `9999px`
## Extraction Audit
- Method: Static parse of the page's real HTML, <style> blocks, style attributes and linked stylesheets. Values are as declared in CSS — not browser-computed, and cascade/media-query overrides are approximated by preferring concrete values.
- Stylesheets: 1/1 fetched · 523 rules · 34 KB CSS
- Color accuracy: 76% (high) — 109 literal color declarations parsed from 1 stylesheet(s) + inline CSS.
- Typography accuracy: 33% (low) — 2/6 type fields resolved to concrete declared values (size · weight · line-height).
### CSS sources
- `inline` <style> blocks in HTML — 0 KB · 0 rules · 0 colors · 0 type hits (unavailable)
- `style-attr` inline style="…" attributes — 1 KB · 20 rules · 0 colors · 0 type hits
- `stylesheet` https://victoreke.com/_next/static/css/d1199bd028975371.css — 33 KB · 503 rules · 109 colors · 11 type hits