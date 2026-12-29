# sp-featured-product

Files: `sections/sp-featured-product.liquid`, `assets/sp-featured-product.css` (also the gallery styles), `assets/sp-gallery.js`, shared: `snippets/sp-product-form.liquid` (+ `assets/sp-product-form.js`, `assets/sp-product-form.css`), `snippets/sp-product-price.liquid`.

Picker name: **Products: Single product**. Covers FEAT-01 (card over a photo), FEAT-07 (gallery, offset shadow, benefit icons), FEAT-08 (framed card, thumbnails over the edge, stock label, quantity, Buy it now, View full details).

## Presets

| Preset | Looks like |
|---|---|
| Single product – gallery | Heading on top, thumbnails beside the photo, outline with offset shadow, Buy it now, three benefit labels |
| Single product – card over photo | Eyebrow and large heading over a background photo, product in a white card |
| Single product – framed card | Card on a tinted section, thumbnails over the photo edge, tagline, quantity, stock label with note, View full details |

## Settings (40 with group headers)

Product and heading: product, eyebrow, heading, heading tag, heading size, heading alignment (outer heading only).
Photos: position (first or last), share of width, photo shape, small photos (below, beside, over the edge, hidden), photo style (plain, outline, outline with offset shadow).
Background and card: background image, image darkening, pin the background photo, clean photo before the content (intro height, % of screen), card on/off, card color scheme, decoration image (PNG in the top corner). Top padding is hidden while the background is pinned (the intro height replaces it).
Product text and buttons: product text alignment (inside the card only), small line above the name, name size, sale badge, short description, option style (buttons or dropdown), quantity, Buy it now, stock label, note beside it, Add to cart label, Buy it now label, link to the product page.
Style: color scheme, width, padding.
Block `benefit` (max 6): icon (merchant uploads), label. No icons are shipped.

## Behaviour

- **Pinned background (FEAT-01 interaction):** with a background image and "Pin the background photo" on, the photo stays on screen for the whole section. The first screen shows only the clean photo (intro height, about 55% of that on mobile); the heading and the product then scroll up from below over it, and the photo is released at the end (bottom padding). The photo drifts up slightly while pinned (`sp-pin-bg` in `assets/sp-featured-product.js`, turned off for reduced motion). Needs `overflow: clip` on `.sp-fp`, not `hidden`.
- Alignment is split: heading alignment (outer) and product text alignment (inner) are separate settings.
- The Add to cart label can contain `[price]` ("Add to cart – [price]"); it follows the chosen variant.

- Picking an option finds the variant, updates price, sale tag, buttons, stock label and opens the variant's photo. Sold out and missing combinations are crossed out. Options with a swatch (product option swatches) show as round swatches in Buttons style.
- Add to cart stays on the page, shows "Added to your cart" and updates the header count. Errors from Shopify (for example not enough stock) are shown in the same line.
- Events on `document`: `sp:variant-change`, `sp:cart-add`.

## States

- No product chosen: example photo and text, disabled button, a hint in the theme editor only.
- Product with one photo: no thumbnails or arrows. One variant: no option pickers.
- Sold out variant: buttons disabled, label "Sold out". Reduced motion turns off smooth scrolling and the thumbnail fade.

## Not done / notes

- Only images are shown in the gallery (video and 3D models use their preview image).
- Needs a check in the theme editor with real product photos and a product that has several options.
