# sp-product-showcase (Products: Showcase)

A photo or video background with a product slider on top. One section, two layouts.

## Layout (setting `layout`)
- **Row of cards along the bottom** (FEAT-04): heading and arrows on top, wide white cards at the bottom. Each card has the photo on the left; name, short description, price and a round + button on the right. The next card peeks in at the edge. Phones show one tall card with the next one peeking.
- **One card on the side** (FEAT-10): heading and button at the bottom left, one tall card on the right with Quick add and View product buttons inside it. Name and price sit under the card on the photo. One thin line per product under it. On phones the heading is first, then the card.

## Settings
- **Collection and heading:** collection, products_count (3–12), eyebrow, heading, heading_tag, heading_size, button_label, button_link (empty = collection page).
- **Background:** image, video (loops, no sound, paused under reduced motion), overlay_opacity, parallax.
- **Layout:** layout, min_height, columns_desktop (row only), card_width (side only), container_width.
- **Product cards:** card_color_scheme, show_description (row), show_stock (side), show_quick_add, quick_add_label (side), view_label (side).
- **Slider:** autoplay, autoplay_seconds, loop (row), show_arrows (row), show_dots (side).
- **Style:** color_scheme, padding_top, padding_bottom.
- Settings that only apply to one layout are hidden in the other.

## Behaviour
- Autoplay moves one card after the wait. It waits again after a swipe, stops while the pointer or keyboard focus is inside, off screen or in a hidden tab, and does not run for shoppers who prefer reduced motion. A pause button appears when autoplay is on.
- Loop (row only) needs more products than cards in view. The side layout never loops so the lines always match the card.
- Quick add adds in place when the product has one variant (header cart count updates, screen readers hear "Added to your cart"). Products with options show the same + that links to the product page. Sold out products show no button.
- Parallax: the background moves a little slower than the page. Off with reduced motion or when the setting is off.
- Empty state: placeholder background and placeholder cards, with a hint in the theme editor.

## Notes
- No blocks. 2 presets: row (video-style, cards at the bottom) and side (one card).
- Reuses `sp-slider`, `sp-product-card`, `sp-button`, `sp-icon`, `sp-autoplay-toggle`. New: `sp-quick-add.js`, `sp-product-showcase.js` (`sp-showcase-bg`).
- Not built: Quick view popup, color swatches under the card.
- Strings live in the `sp_product_showcase` locale groups and `products.card` / `general.autoplay`.
