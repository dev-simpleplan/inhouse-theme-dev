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
