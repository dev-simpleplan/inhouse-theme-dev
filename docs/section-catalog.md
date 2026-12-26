# Section catalog

Prefix `sp-` everywhere. Status: **Built** = code complete and passes Theme Check, **Needs editor QA** = still to be tried in the theme editor with real images and products. The Inventory sheet Status column is not updated by Claude (see `docs/audit.md`, item D-1).

## Sections

| Section | What it does | Settings / blocks | Variant IDs covered | Status |
|---|---|---|---|---|
| `sp-header` | Header with logo, menu, search, account, cart, country and language. Mega menu, mobile drawer or inline menu, optional side panels. | 47 settings. Block `mega_menu` (15 settings, max 6). 5 presets. | HDR-01 to HDR-08 (layouts: logo left, logo centre, menu below logo, split; desktop menu inline, button or both; drawer or panels) | Built, needs editor QA |
| `sp-footer` | Footer with layout select, optional image, wordmark, social links, bottom bar. Built from theme blocks: a **Menu columns wrapper** holds menu and text blocks; brand, newsletter and feature blocks sit beside it. Menu heading and link typography are settings of the wrapper block. | Section settings (about 36). Blocks: `sp-footer-links` (wrapper: columns, mobile columns, gaps, heading and link typography) containing `sp-footer-menu` and `sp-footer-text`; `sp-footer-brand`, `sp-footer-newsletter`, `sp-footer-feature`. 1 preset. | FTR-01 to FTR-09 | Built, needs editor QA |
| `sp-announcement-bar` | Rotating or marquee announcement text. Used in header and footer groups. | 6 settings. Block `announcement` (max 8). | Announcement bar (no inventory ID) | Built |
| `sp-hero` | Hero with 4 layouts: `full_media`, `behind`, `floating`, `split`. | 45 settings. Blocks `product_card` (8 settings), `card` (6), max 12. 5 presets. | HERO-01, 02, 03, 05, 08 (`full_media`), HERO-04 (`behind`), HERO-07 (`floating`), HERO-06 (`split`) | Built, needs editor QA |
| `sp-best-sellers` | Product collection as grid, slider, heading-on-the-side slider, or spotlight (centered product with description and button). | 33 settings (heading, collection, layout, columns, card, tags, button, style) + optional `tab` blocks (max 6, each with its own collection; one tab block or none = single collection). 6 presets. | BEST-01 to BEST-08, SHOPBY-07 (tabs) (grid: 01; slider: 02, 04, 05; side heading: 06; spotlight: 08; fan: 03; 07 not matched, see docs/sections/sp-best-sellers.md) | Built, needs editor QA |
| `sp-shop-by` | Collection tiles as a grid or slider; text on the image (top, middle, bottom) or below it. | 34 settings + `collection` blocks (max 12: collection, image override, title, short text, link). 5 presets (big tiles, slider, label boxes, round images, text below). | SHOPBY-01 to SHOPBY-07 (01/02 big tiles, 03/05 text below or slider, 04 slider; 06/07 not compared in detail) | Built, needs editor QA |
| `sp-hover-list` | Big text list of collections with a stack of images; hovering a row shows its image (behind the list or beside it). Image goes below the list on mobile. | 22 settings + `item` blocks (max 12: collection, title, image, link). 2 presets (image behind, image on the side). | SHOPBY-04 or the luxethemedemotwo "House Collections" list | Built, needs editor QA |
| `sp-spacer` | Empty space between sections. Own height for desktop and mobile, optional background colour. Usable on any template. | 4 settings. No blocks. 1 preset. | Utility (no inventory ID) | Built |

## Snippets

| Snippet | Job | Used by |
|---|---|---|
| `sp-button` | Button with style variants | hero, header |
| `sp-icon` | Line icons (menu, close, search, account, cart, chevron, pause, play, arrow) | header, footer, hero |
| `sp-localization` | Country and language selectors | header, footer |
| `sp-social-links` | Social icons from theme settings | footer |
| `sp-mega-promos`, `sp-mega-cards`, `sp-mega-list` | Mega menu content layouts | header |
| `sp-product-card` | Product card: image ratio, vendor, sale / sold out / percent badge, second image on hover, text alignment | best sellers |
| `css-variables` | Theme settings to CSS custom properties | layout |

## Theme blocks (`blocks/`)

`sp-footer-links`, `sp-footer-menu`, `sp-footer-text`, `sp-footer-brand`, `sp-footer-newsletter`, `sp-footer-feature`. Only usable inside `sp-footer`. Skeleton's `group` and `text` blocks are unused leftovers.

## Assets

`sp-base.css` (tokens, scheme classes, skip link, `.sp-heading--*` sizes), `sp-tabs.js` (tab switching element), `sp-slider.js` (shared scroll-snap slider element `sp-slider`), `sp-best-sellers.css`, `sp-shop-by.css`, `sp-hover-list.css/js`, `sp-header.css/js`, `sp-footer.css/js`, `sp-announcement.css/js`, `sp-hero.css/js`.

## Skeleton leftovers (not ours)

`sections/custom-section.liquid`, `sections/hello-world.liquid`, `blocks/group.liquid`, `blocks/text.liquid`, `assets/icon-account.svg`, `assets/icon-cart.svg`, `sections/collections.liquid`. See audit item B-3.

## Not started

All Phase 3 homepage sections other than hero (BEST, FEAT, SHOPBY, INFO, JOIN, REV, FAQ), collection (PLP), product (PDP), About, FAQ page, Contact, Blog.
