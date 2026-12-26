# Theme audit

Date: 2026-12-23. Scope: everything built so far (header, footer, announcement bar, hero, snippets, base CSS, settings). No new features. Theme Check after fixes: 50 files, 1 warning (orphaned `sp-product-card`, intended).

Legend: **Fixed** = done in this audit (safe). **Approval** = breaking or a decision, not done.

## High

| ID | Finding | Plan | State |
|---|---|---|---|
| A-1 | No `<main>` landmark and no skip link. Keyboard and screen-reader users could not jump to content. | Wrap `content_for_layout` in `<main id="MainContent">`, add `.sp-skip-link` and `general.skip_to_content` string. | **Fixed** |
| A-2 | Hero slider `aria-label` fell back to the section ID (for example "sp-hero-3f2a") when no heading was set. | Fall back to translated `hero.slider_label`. | **Fixed** |
| B-1 | Padding settings are named differently: header, hero, announcement use `padding_y` and `padding_y_mobile`; footer uses `padding_top`, `padding_top_mobile`, `padding_bottom`. Future sections will copy whichever they see first. | **Approval.** Do not rename. Standard for new sections: `padding_top` and `padding_bottom` (desktop) plus `_mobile` variants. Existing sections keep their IDs. A migration (new ID, old ID as fallback, then drop) is possible but costs saved values. Recommend leave as is and document. | Approval |
| D-1 | Inventory sheet Status is "Todo" for every built row. | User updates the sheet (Claude may not, because it notifies people). Proposed: HDR-01..08, FTR-01..09, HERO-01..08 = "In review" until editor QA is done, then "Done". | Approval |

## Medium

| ID | Finding | Plan | State |
|---|---|---|---|
| C-1 | Hardcoded colours: `rgb(0 0 0 / x)` backdrops and shadows, hero overlay, pause button background, sale price `#d9534f`. | Tokens `--color-scrim` (RGB triplet) and `--color-sale`. | **Fixed** |
| C-2 | Hardcoded `#fff` (hero heading blend, pause button text). Intentional: blend mode needs white to invert. | Keep. Documented. | Accepted |
| C-3 | `--grid-gap-default` is defined but never used. `--section-spacing` is used only by `.sp-section` in base CSS; section padding sliders override it. | Both are meant for Phase 3 sections (grids, plain sections). Keep. Do not use the sliders in new sections without a link to `--section-spacing` defaults. | Accepted |
| C-4 | Font sizes and `border-radius: 999px / 50%` literals in section CSS (announcement 1, footer 3, header 5, hero 6). | Mostly relative `rem` or pill radius; there is no radius token for "pill". Add `--radius-pill` and a small type scale in a later pass when Phase 3 shows what repeats. | Approval (low risk) |
| E-1 | Hero presets: only 1 preset, no demo blocks, so the editor "add section" list showed one empty option. | 4 named presets (one per layout) with demo product cards for `behind` and `floating`. | **Fixed** |
| E-2 | Hero pause button defaulted to hidden even though autoplay is on (WCAG 2.2.2). | Default `show_pause` true. Only affects newly added sections; saved sections keep their value. | **Fixed** |
| E-3 | Footer block heading labels reused `t:sp_header.promo_heading`. | New `labels.heading`. Label text is unchanged. | **Fixed** |
| E-4 | Header has 47 settings and hero 45. Heavy for a client. Hero shows height settings for layouts where they matter less. | Needs `visible_if`. Earlier `visible_if` attempts caused confusion in the editor, so not applied now. Option: split rarely used settings (spacing, mega sizes) behind one "Advanced" checkbox. | Approval |
| E-5 | Missing client-facing settings that the brief lists: `content_alignment`, `container_width`, `heading_size` (only hero has it). | Add when Phase 3 sections are built, with the same IDs everywhere. Not retrofitted into header and footer. | Approval |
| F-1 | Hero `card_width` (percent, `behind` layout) and block `width` (px) are named alike. | Rename not allowed. Info text already explains it; keep. | Accepted |
| B-2 | Two pause and play implementations: announcement bar and hero each have their own JS. | Extract `sp-autoplay` helper only when a third slider (Phase 3) appears. Merging now risks regressions. | Approval |
| B-3 | Skeleton leftovers: `custom-section`, `hello-world` (used by `templates/index.json`), `blocks/group`, `blocks/text`, `icon-account.svg`, `icon-cart.svg` (use undefined `--icon-stroke-width`), `sections/collections.liquid` (local `--grid-gap`, `--collection-card-size`). | Deleting `hello-world` breaks the home template until sections are placed. Remove all together at the end of Phase 3. Templates are not edited now (rule). | Approval |
| B-4 | Three card implementations coming: `sp-product-card` (snippet), hero `product_card` and `card` blocks, `sp-mega-cards`. They look similar. | Hero and mega cards are different (hero cards are media-first, mega cards are links). Keep `sp-product-card` as the only product card for collection and product sections. | Accepted |

## Low

| ID | Finding | Plan | State |
|---|---|---|---|
| G-1 | Logo in the mobile drawer loaded eagerly (a second copy of the header logo). | `loading: lazy` copy for the drawer. | **Fixed** |
| G-2 | `prefers-reduced-motion` handled in announcement (1), footer (1), hero (2), not in `sp-header.css` or `sp-base.css`. | Header has only small transitions; add a single `@media` block in Phase 7 QA. | Open (low) |
| G-3 | RTL: hero vertical eyebrow uses physical `left` with an `[dir=rtl]` override; footer `translateX(-50%)` at about line 406. | Both are deliberate and centred, so fine. Check in RTL during QA. | Accepted |
| G-4 | Heading hierarchy: footer block headings are `h2`; hero heading tag option is h1 or h2 (default h2); header has no heading. | Fine. Home template needs exactly one `h1` (the hero, when merchant picks h1). | Accepted |
| G-5 | `shopify:section:load/unload` not coded by hand. | All four web components use `connectedCallback` and `disconnectedCallback` (with AbortController), which covers re-render. Verified in code, not in the editor. | Accepted |
| G-6 | Images: all use `image_tag` with `widths`, `sizes`, lazy except the header logo and the first hero media (eager and `fetchpriority`). | OK. | Accepted |
| G-7 | Hardcoded strings: none found in Liquid text nodes. Schema labels all use `t:` keys. | OK. | Accepted |

## Settings consistency table

| Setting | header | footer | announcement | hero |
|---|---|---|---|---|
| `color_scheme` | yes | yes | yes | yes |
| Padding | `padding_y`, `padding_y_mobile` | `padding_top`, `padding_bottom` and `_mobile` | `padding_y` | `padding_y`, `padding_y_mobile` |
| `heading_size` | no | no | no | yes |
| `content_alignment` | no | no | no | `content_position` (9 positions) |
| `container_width` | no | no | no | no (uses `--page-width`) |
| `layout` select | yes | yes | yes | yes |

## Fix summary

Fixed in code: A-1, A-2, C-1, E-1, E-2, E-3, G-1. Changed files: `layout/theme.liquid`, `snippets/css-variables.liquid`, `assets/sp-base.css`, `assets/sp-header.css`, `assets/sp-hero.css`, `sections/sp-hero.liquid`, `sections/sp-footer.liquid`, `sections/sp-header.liquid`, both locale files.

No setting ID was renamed or removed.
