# Section catalog

Prefix `sp-` everywhere. Status: **Built** = code complete and passes Theme Check, **Needs editor QA** = still to be tried in the theme editor with real images and products. The Inventory sheet Status column is not updated by Claude (see `docs/audit.md`, item D-1).

## Picker names (2026-12-28)

The Add section list is alphabetical, so every name starts with its family and sections of one kind sit together. Section names are 25 characters or fewer (Shopify limit). Preset names read `<name> – <variant>`.

| Family | Sections |
|---|---|
| Banner | Banner: Hero, Banner: Title and photo |
| Products | Products: Best sellers, Products: Single product |
| Collections | Collections: Shop by, Collections: Hover list |
| Info | Info: Image with text, Info: Text cards, Info: Statement banner, Info: Blog posts |
| Layout | Layout: Spacer |

Header, footer and announcement bar keep their `SP` names; they live in section groups, not the picker. Only display names changed, never a setting ID or file name.

## Sections

| Section | What it does | Settings / blocks | Variant IDs covered | Status |
|---|---|---|---|---|
| `sp-header` | Header with logo, menu, search, account, cart, country and language. Mega menu, mobile drawer or inline menu, optional side panels. | 47 settings. Block `mega_menu` (15 settings, max 6). 5 presets. | HDR-01 to HDR-08 (layouts: logo left, logo centre, menu below logo, split; desktop menu inline, button or both; drawer or panels) | Built, needs editor QA |
| `sp-footer` | Footer with layout select, optional image, wordmark, social links, bottom bar. Built from theme blocks: a **Menu columns wrapper** holds menu and text blocks; brand, newsletter and feature blocks sit beside it. Menu heading and link typography are settings of the wrapper block. | Section settings (about 36). Blocks: `sp-footer-links` (wrapper: columns, mobile columns, gaps, heading and link typography) containing `sp-footer-menu` and `sp-footer-text`; `sp-footer-brand`, `sp-footer-newsletter`, `sp-footer-feature`. 1 preset. | FTR-01 to FTR-09 | Built, needs editor QA |
| `sp-announcement-bar` | Rotating or marquee announcement text. Used in header and footer groups. | 6 settings. Block `announcement` (max 8). | Announcement bar (no inventory ID) | Built |
| `sp-hero` | Hero with 4 layouts: `full_media`, `behind`, `floating`, `split`. | 45 settings. Blocks `product_card` (8 settings), `card` (6), max 12. 5 presets. | HERO-01, 02, 03, 05, 08 (`full_media`), HERO-04 (`behind`), HERO-07 (`floating`), HERO-06 (`split`) | Built, needs editor QA |
| `sp-best-sellers` | Product collection as grid, slider, heading-on-the-side slider, or spotlight (centered product with description and button). | 33 settings (heading, collection, layout, columns, card, tags, button, style) + optional `tab` blocks (max 6, each with its own collection; one tab block or none = single collection). 6 presets. | BEST-01 to BEST-08, SHOPBY-07 (tabs) (grid: 01; slider: 02, 04, 05; side heading: 06; spotlight: 08; fan: 03; 07 not matched, see docs/sections/sp-best-sellers.md) | Built, needs editor QA |
| `sp-shop-by` | Collection tiles as a grid or slider; text on the image (top, middle, bottom) or below it. | 33 settings + `collection` blocks (max 12: collection, image override, title, short text, link). 6 presets (big tiles, slider, image columns with button, label boxes, round images, text below). | SHOPBY-01 to SHOPBY-07 (01/02 big tiles, 03/05 text below or slider, 04 slider; 06/07 not compared in detail) | Built, needs editor QA |
| `sp-hover-list` | Big text list of collections with a stack of images; hovering a row shows its image (behind the list or beside it). Image goes below the list on mobile. | 22 settings + `item` blocks (max 12: collection, title, image, link). 2 presets (image behind, image on the side). | SHOPBY-04 or the luxethemedemotwo "House Collections" list | Built, needs editor QA |
| `sp-image-text` | Image beside text. Image either framed (border, radius, caption) or filling its half, with an optional smaller photo and cut-out on top; four corner labels on the text side. Image on mobile is always first. | 31 settings (no blocks). 3 presets (framed, corner labels, photo on photo). | INFO-01 (honey), INFO-03 (monaco), INFO-07/10 (milan: photo on photo) | Built, needs editor QA |
| `sp-text-cards` | Columns of cards with heading and text; border, radius, hard offset shadow, optional pattern background. | 20 settings + `card` blocks (max 8: icon, heading, text, button). 2 presets. | INFO-09 (shapes "Why Billy's") | Built, needs editor QA |
| `sp-statement` | Big statement with a shaped top edge (scallop, wave, zigzag) over a photo strip, a tilted sticker and an endlessly scrolling strip of icons and labels. | 22 settings + `item` blocks (max 10: icon, label). 1 preset. | INFO-05/07 (shapes "Chocolate for the best of times") | Built, needs editor QA |
| `sp-blog-posts` | Latest posts of one blog as a grid or slider, heading and "View all" side by side. | 25 settings. No blocks. 2 presets. | INFO-11 (xo "Our journals") | Built, needs a blog with posts to check |
| `sp-featured-product` | One product in full: gallery (swipe, thumbnails, arrows), price with sale tag, option buttons or dropdown, quantity, Add to cart, Buy it now, stock label, benefit icons. Optional photo background and card. Add to cart works without leaving the page. | 40 settings including group headers. Pinned background option. Block `benefit` (icon, label, max 6). 3 presets. | FEAT-01 (seventh), FEAT-07 (shapes soda), FEAT-08 (honey maravella) | Built, needs editor QA with real product images |
| `sp-photo-title` | A tall photo with a huge title across it. On desktop the title stays at the bottom of the screen while the photo scrolls past, then leaves with it; the title color can invert over the photo. Pure CSS. | 19 settings including group headers. No blocks. 1 preset. | FEAT-03 (etheryx "The Nail Ring") | Built, needs editor QA with a real cut-out photo |
| `sp-lookbook` | Two-column category block: a photo or video half with a centered heading and sub-line, and a one-card-at-a-time minimal product slider with edge arrows and line pagination. Place two of them for Women / Men; set Photo side to End on the second. | 25 settings including group headers. No blocks. 1 preset. | FEAT-05 (luxethemedemotwo Women / Men) | Built, needs editor QA with real photos |
| `sp-product-showcase` | A photo or video background with a product slider on top. Layout "row": heading on top, wide cards (photo left, text right, round + quick add) along the bottom, next card peeking, optional autoplay, loop and arrows. Layout "side": heading at the bottom left, one tall card on the right with Quick add and View buttons, lines under it. Background drifts slower than the page. | 37 settings including group headers. No blocks. 2 presets (row, side). | FEAT-04 (xo-futurer Soundwave collection), FEAT-10 (san-francisco-radiant Featured products) | Built, needs editor QA with a real video and photo |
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

`sp-base.css` (tokens, scheme classes, skip link, `.sp-heading--*` sizes), `sp-tabs.js` (tab switching element), `sp-slider.js` (shared scroll-snap slider element `sp-slider`), `sp-best-sellers.css`, `sp-shop-by.css`, `sp-hover-list.css/js`, `sp-image-text.css`, `sp-text-cards.css`, `sp-statement.css`, `sp-marquee.js` (generic endless strip element), `sp-tabs.js`, `sp-header.css/js`, `sp-footer.css/js`, `sp-announcement.css/js`, `sp-hero.css/js`.

## Skeleton leftovers (not ours)

`sections/custom-section.liquid`, `sections/hello-world.liquid`, `blocks/group.liquid`, `blocks/text.liquid`, `assets/icon-account.svg`, `assets/icon-cart.svg`, `sections/collections.liquid`. See audit item B-3.

## Not started

All Phase 3 homepage sections other than hero (BEST, FEAT, SHOPBY, INFO, JOIN, REV, FAQ), collection (PLP), product (PDP), About, FAQ page, Contact, Blog.
