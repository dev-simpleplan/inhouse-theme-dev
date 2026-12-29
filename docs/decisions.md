# Decisions

- **Base:** Shopify Skeleton v1.0.0. All code original; references used for layout and behaviour only.
- **Prefix:** `sp-` for files, classes, CSS variables, custom elements.
- **Variants:** one section plus a layout select per section type. Sliders are separate sections.
- **Hero:** one `sp-hero` section, 4 layouts (`full_media`, `behind`, `floating`, `split`).
- **Header drawer:** one colour scheme for the drawer and its side panels. The mega block scheme applies only to header dropdown panels.
- **Mega menu:** the `list_detail` layout was removed; `show_menu_list` checkbox replaces it. Old saved value falls back to `columns_promos`.
- **Setting IDs are never renamed.** Merchant data is saved under the ID. If a rename is needed, add the new ID, read the old one as fallback, then remove the old one in a later release.
- **Git:** Claude does not run commit, push or pull. The user does.
- **Inventory sheet:** not edited by Claude. Status proposals are in `docs/audit.md`.
- **Scrim and sale colours** are theme tokens `--color-scrim` and `--color-sale` in `snippets/css-variables.liquid`.

## Audit decisions (2026-12-23)

- **Padding names (B-1):** existing IDs stay (`padding_y`, `padding_top` and so on). New sections use `padding_top`, `padding_bottom` and `_mobile` variants.
- **Inventory Status (D-1):** user sets HDR-01..08, FTR-01..09, HERO-01..08 to "In review" in the sheet, "Done" after editor QA.
- **Skeleton leftovers (B-3):** removed together at the end of Phase 3.
- **Fewer settings (E-4):** no "Advanced" checkbox and no new `visible_if` for now; revisit after editor QA.
- **Shared autoplay JS (B-2):** extract when a third slider is built.
- **Standard IDs (E-5):** `content_alignment`, `container_width`, `heading_size` in all new sections from Phase 3. Header and footer are not changed.

## Footer menu wrap (2026-12-23)

- All `menu` and `text` blocks render inside one `.sp-footer__links` grid in every footer layout. Brand and newsletter blocks stay outside it, so menu columns no longer follow the outer block gap.
- Heading and link typography (size, case, weight, font, gaps) are section-level settings applied through CSS variables, so every menu changes together. Defaults match the old look. New IDs only; no existing ID changed.
- Label of `columns_gap` changed to "Space between footer blocks" (ID unchanged).

## Footer as theme blocks (2026-12-23, replaces the CSS-only wrap above)

- Shopify does not allow theme blocks and local blocks in one section (`ValidLocalBlocks`). To get a real wrapper block in the editor, all footer blocks became theme blocks in `blocks/sp-footer-*.liquid`. Saved footer blocks of the old type names (`menu`, `text`, `brand`, `newsletter`, `feature`) are lost once; approved by the user.
- `sp-footer-links` wrapper owns the menu columns, mobile columns and gaps. The four section settings `links_columns`, `links_columns_mobile`, `links_gap`, `links_row_gap` (added the same day, never released) were removed from the section.
- Setting IDs inside the blocks are unchanged. The section renders blocks with `{% render block %}` filtered by type, so each layout still places brand, newsletter and wrapper where it needs them.
- `snippets/sp-footer-block.liquid` was removed (logic lives in the blocks).
- **Block placement:** in the dev preview `block.type` returns `@theme` for every theme block, so the footer cannot filter by type. Each footer block marks its root with `data-sp-block="brand|links|newsletter|feature"`, and the section renders each block into a capture and sorts by that marker. Do not remove the marker.
- **Footer wordmark loop:** the scrolling wordmark is two equal groups; `sp-footer.js` repeats the wordmark inside each group until a group is wider than the footer (ResizeObserver, also after the image loads). The loop moves exactly one group width, so no blank space.
- **Menu typography lives in the wrapper (2026-12-23):** menu heading and link settings (size, letter case, weight, font, gaps) moved from the footer section to the `sp-footer-links` block, so each wrapper can look different. The eight section settings were removed (added the same day, never released). The newsletter heading falls back to the CSS defaults (1rem, as typed) when its own settings are on "Theme default".

## Best sellers (2026-12-23)

- One section `sp-best-sellers` with a `layout` select: `grid`, `slider`, `side_heading`, `spotlight`. Products come from a collection picker (no blocks). Reference sites checked: luxethemedemoone (grid), taiga-demo-hehku (slider with badges), cascade-preset-2 (heading left, slider right), shapes-theme-chocolate-2 (spotlight). The Figma file could not be opened, so the frames were not compared.
- Shared parts: `sp-slider` element in `assets/sp-slider.js` (reuse it for FEAT, SHOPBY, REV), `sp-product-card` extended with new optional parameters (existing calls unchanged), `.sp-heading--small|medium|large` in `sp-base.css`.
- New naming for content sections, to follow from now on: `content_alignment`, `container_width` (`page` or `full`), `heading_size`, `heading_tag`, `padding_top`, `padding_bottom`, `color_scheme`.

- **Spacer (2026-12-23):** `sp-spacer` is a section, not a block, because it sits between sections on any page. Blocks inside a section cannot be added from outside it.

## Beautify review: fan slider and scattered hero cards (2026-12-23)

- Reference (beautify-theme-cosmetics): the product slider below the hero is a centered carousel where each card is rotated and lowered by its distance from the middle (a fan). Cards are tinted with the product image rising above the top edge, outlined badges, stars, bold title, subtitle, price. Arrows sit below with a View all button between them. Added as layout `arc` in `sp-best-sellers` (needs `data-fan` on `sp-slider`, which sets `--sp-o` and `--sp-abs` per item).
- Reference hero: full-bleed image, centered heading and two buttons, image, collection and product cards scattered at the corners. Cards overhang the bottom edge and drift at different speeds while scrolling. Added to the existing `full_media` layout instead of a new layout: the `card` block got a `product` setting (renders `sp-product-card` in cutout style), and the section got one setting `cards_motion` (fixed / drift / drift and hang below). Mobile: with "show cards on mobile" the cards stay scattered and smaller on full media.
- `sp-hero` is at 40 settings, the Theme Check limit. New hero settings need an existing one to be dropped or merged first.
- Not copied from the reference: the large rounded video card that scrolls in after the hero. It is a separate section (media with parallax), not part of the hero.

## Shop by (2026-12-24)

- One section `sp-shop-by` with local `collection` blocks (the merchant chooses which collections, in which order). `layout` grid or slider; `text_position` top, center, bottom or below; images use the collection image unless the block has its own. Reuses `sp-slider` (including `data-loop`).
- New token `--color-on-media` (255 255 255) in `css-variables.liquid` for text placed on photos; the scrim uses the existing `--color-scrim`.
- Gap 0 gives square corners (`sp-shop--flush`), so full-bleed tiles like the milan reference have no notches.
- Not built: the hover-image list from luxethemedemotwo (House Collections). It is a different pattern (text list with a floating image), kept as a possible later layout.
- Repeated CSS: the heading block and arrows now exist in both `sp-best-sellers.css` and `sp-shop-by.css`. Extract to `sp-base.css` when the next slider section (FEAT or REV) is built.
- **Shop by text controls (2026-12-24):** text position and alignment, title size (4 steps), short text size (3), space around text (8-64px, max 24 on mobile) and the hover link text (hover / always / hide) are section settings. Milan reference: text top-left, link appears on hover.
- **Reuse rule (2026-12-24, user):** when a new reference needs only small changes to an existing section, extend that section (a setting or preset) and tell the user. Build a new section only for major differences. Label-box ingredient tiles were done this way in `sp-shop-by` (2 settings + 1 preset).

## Hover list (2026-12-24)

- New section `sp-hover-list`, not a layout of `sp-shop-by`: different markup (rows, no tiles), its own hover behaviour (`sp-hover-list` element swaps the active row and image), and most `sp-shop-by` settings (columns, tile shape, overlay text, slider) would not apply. Only the data idea is shared (collection, title, image, link per block).
- Mobile follows the same layout as the reference: list first, image below. Touch screens have no hover, so the first row's image stays. `mobile_image` can hide it.
- Text over the image (image in the middle) uses the section's foreground color plus a dark overlay setting; use a dark color scheme for white text.
- **Shop by corner shape (2026-12-24):** `image_shape` (theme default / custom value 0-80px / full circle) replaces the old gap-0 CSS class; liquid computes `--sp-shop-radius`. Full circle forces a square image. Round product-style tiles (honey-maravella) use preset "round images" instead of a new section.

## Product tabs and shaped images (2026-12-24)

- SHOPBY-07 (shapes-theme-chocolate-2: "What's your flavor?") is `sp-best-sellers` with `tab` blocks, not a new section: slider, cards, arrows and layouts are the same. With 2+ tab blocks the section shows pill tabs, one panel per collection; with none the old `collection` setting is used. Existing saved sections are unchanged.
- The product list moved into the snippet `sp-best-panel` (rendered once per tab). `sp-tabs.js` is a generic tabs element (ARIA tabs, arrow keys, editor block select).
- `sp-slider` now starts up (loop clones, start position) only when it has a width, so sliders in hidden tabs work after the tab opens.
- Image shapes (oval, arch, wavy, scallop) were built and then removed on the user's request (2026-12-24): no `media_shape`, no `sp-shape-defs` snippet. Card params kept: `show_tags` (3 tag pills), `badge_round`, `cta_label`.
- Settings that cannot take effect are hidden with `visible_if` (shop-by image shape hidden for full circle, hover-list list width only with the image in the middle). Best sellers is now at 38 settings including group headers.

## Info sections (2026-12-28)

Eight references checked (desktop images from `theme-reference/info`, live sites on mobile). Reuse first:

- INFO-02/06 (luxe "Our Ingredients / Our Story", two image columns with text and button): **reused `sp-shop-by`**. Added `cta_style` (text with arrow or outlined button), the block `subtitle` became a textarea (same ID), and a preset "image columns with button".
- INFO-04 (luxe "Our Story", centered paragraph on a background photo): **reused `sp-hero` full_media** (eyebrow, heading size small for the paragraph, one outlined button). No code change.
- INFO-01, INFO-03, INFO-07 (honey framed picture, monaco corner labels, milan photo on photo): new `sp-image-text`. The hero `split` layout cannot do corner labels, a framed picture or a cut-out, and hero is at the 40-settings limit.
- INFO-09 (shapes "Why Billy's"): new `sp-text-cards`. Columns of text cards did not exist.
- INFO-05 (shapes statement with scalloped edge, sticker, icon strip): new `sp-statement`. The icon strip is a generic element `sp-marquee` (`assets/sp-marquee.js`); footer wordmark and announcement bar keep their own marquee code for now. Edge shapes are CSS masks drawn by us. Icons are uploaded by the merchant (none shipped).
- INFO-11 (xo "Our journals"): new `sp-blog-posts` with the new snippet `sp-article-card` (the blog page can reuse it in Phase 6). It uses the `sp-best-sellers.css` header, grid, slider and arrow classes; a `sp-best--header-split` modifier was added there (heading and button on one row).
- `sp-heading--xlarge` added to `sp-base.css`.
- Not covered: the second chocolate image row (floating bars at the top of INFO-05) is only a photo strip setting; the pattern background of INFO-09 is a repeating image setting, not a built-in pattern.

## Featured product section, shared product form and picker names (2026-12-28)

Ten FEAT references checked (image rows, live sites on desktop 1440 and mobile 430). Mapping:

- FEAT-01 (seventh, card over a photo), FEAT-07 (shapes soda, gallery with offset shadow), FEAT-08 (honey maravella, framed card with overlapping thumbnails): new `sp-featured-product`. One section, three presets. Background image, card, thumbnail position and photo style are independent settings, so no `layout` select is needed.
- Add to cart did not exist in the theme, so the buy box is a shared part: `snippets/sp-product-form.liquid` + `assets/sp-product-form.js/.css` and `snippets/sp-product-price.liquid`; the gallery is `assets/sp-gallery.js`. The Phase 5 product page should reuse these three, not write new ones.
- The form posts JSON to `/cart/add.js`, then refreshes `.sp-header__cart .sp-header__count` from `/cart.js`. "Buy it now" is a submit button named `checkout` (no dynamic checkout button), so it is styled like the theme. Without JavaScript the form posts normally.
- Variant prices are formatted in JavaScript from `shop.money_format`; the Liquid and JS output match for the common formats.
- Planned, not built yet: FEAT-02/09 and FEAT-05 as additions to `sp-best-sellers` (quick-add icon, quick view on hover, big percent badge, side photo panel); FEAT-04/10 as a new `sp-product-showcase` (photo/video background + product slider); FEAT-06 as `sp-hero` `floating`. Scroll-expanding card of FEAT-06 is postponed on purpose (large sticky-scroll JS, the floating preset gives the look).
- Picker names now start with a family (`Products: …`, `Collections: …`, `Info: …`, `Banner: …`, `Layout: …`) so related sections sit together in Add section. Names are 25 characters or fewer, presets are `<name> – <variant>`. Display names only; IDs and files unchanged.

### Featured product, review 2 (2026-12-28)

Live check of FEAT-01 (seventh, desktop and mobile, scrolled frame by frame): the section is about 2.2 screens tall, the background photo is `position: sticky` for the whole section with a small parallax, and the heading and the product card scroll up over it in normal flow. Added: `background_pinned`, `intro_height`, `sp-pin-bg`. `padding_top` is hidden while pinned.
- `content_alignment` used to align the outer heading and the inner text together. It now aligns the inner text only; new `heading_alignment` aligns the heading. Existing sections keep `content_alignment`; their heading falls back to `start` until set.
- `show_vendor` removed (no reference used it) to stay at 40 settings; group headers `buy_group` merged into the product text group.
- `[price]` placeholder in the Add to cart label (reference button reads "ADD TO CART - $230.00").
- Working rule from the user: when reviewing a reference, check interactions (sticky, scroll reveals, hover, sliders) on the live site, not only the static look.

### FEAT-03 photo with sticky title: new section (2026-12-28)

Live check of etheryx (desktop 1440 and mobile 430, frame by frame): the title is `position: sticky` at the bottom of its tall photo cell with `mix-blend-mode: difference`. While the photo scrolls up, the title stays at the bottom of the screen, its letters take the opposite color of what is behind them (so the photo shows through the letters), and at the end of the section it leaves with the photo. On mobile the section is about 60% of the screen height and the title sits at the top of the photo.
- Not an `sp-hero` layout: hero is at the 40 settings limit and the markup (sticky title, blend, one tall photo) shares nothing with its layouts. New `sp-photo-title`, pure CSS, no script.
- Title color is forced to white when blend is on (white gives black on a white page). Merchant info text says so.
- Earlier plan in this file that listed FEAT-03 as an `sp-hero` layout is replaced by this.

### FEAT-05 lookbook: new section (2026-12-28)

Live check of luxethemedemotwo (desktop 1440 and mobile 430): two stacked full-screen 50/50 blocks. One half is a photo (or autoplay video) with a centered white heading and sub-line, the whole half is a link. The other half shows one product card at a time (about 280px wide) in a scroll-snap slider, arrows at the far edges, and one thin line per product as pagination. No autoplay, no hover effect. The second block is the same with sides swapped. On mobile the photo is 4:5 on top, then the slider with lines and no arrows.
- New `sp-lookbook`, not a best-sellers add-on: best-sellers is at 38 of 40 settings and the markup is different.
- Reuses `sp-slider` and `sp-product-card`. `sp-slider` got optional `[data-sp-dot]` elements (click scrolls to that card, active one marked with `is-active` and `aria-current`). Other sections are not affected.
- Product card grid is overridden here so the title and price sit on one row (stacked and centered on phones).
- Picker family: "Collections: Lookbook".

### Presets rule: no duplicate pickers entries (2026-12-28)

A preset must look or behave clearly different from the others. A preset that only mirrors a side or repeats the defaults is a setting, not a preset.
- `sp-lookbook`: now 1 preset; the second block of a pair sets **Photo side** to End.
- `sp-header` and `sp-hero`: the plain default preset was identical to one named preset (`preset_logo_left`, `preset_full_media`). Merged into one entry with the descriptive name.

### FEAT-04 and FEAT-10 product showcase: one new section (2026-12-29)

Live check of xo-futurer (desktop 1440, mobile 430) and san-francisco-radiant. Both are a full-bleed photo or video with the heading and a product slider on top of it.
- FEAT-04: looping video with parallax (moves slower than the page), heading and round arrows at the top left, white horizontal cards (photo left, name, short description, price, orange "+" quick add) in a row along the bottom, 3 in view with the next ones peeking, loop, moves one card every 3 seconds, one vertical card on phones.
- FEAT-10: photo, heading and "Shop now" button at the bottom left, one tall white card on the right (stock tag, Quick add and Quick view buttons inside it, name and price under it on the photo), one thin line per product, swipe, no autoplay. Same card on phones, heading above it.
- One section `sp-product-showcase` ("Products: Showcase") with a `layout` setting (row / side). Two presets because the two looks are clearly different (see the presets rule above).
- New shared parts: `sp-product-card` got `quick_add`, `quick_add_label`, `view_label`, `show_description`, `show_stock`; `sp-quick-add.js` (add in place for one-variant products, others link to the product page); `sp-autoplay-toggle` snippet; `sp-slider` got `data-autoplay` (pauses on hover, focus, off screen, hidden tab, reduced motion; pause button) and a padded start for looping tracks.
- Quick view popup is not built. The "View product" link goes to the product page. FEAT-09 (best-sellers) can reuse `quick_add` on the card later.
- Color swatches under the card (FEAT-10) are not built; they need a decision on which option counts as the color.
