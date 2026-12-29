# sp-lookbook (Collections: Lookbook)

Photo or video half plus a one-card-at-a-time product slider. Add the section twice for a Women / Men pair. For the second one, change **Photo side** to "End" (photo on the right). There is only one preset on purpose; the side is a setting, not a separate section type.

## Settings
- **Content:** collection, products_count (2–10), heading, heading_tag, heading_size, text, link_to_collection.
- **Media:** image, video (autoplay, muted, loop; paused under reduced motion), media_position (start/end), media_width (40/50/60), min_height (medium/large/screen), overlay_opacity, content_position (center/end).
- **Slider:** image_ratio, card_width (200–420), show_arrows, show_dots (line pagination).
- **Layout:** color_scheme, padding_top, padding_bottom.

## Behaviour
- Slider is `sp-slider` (scroll-snap). Arrows disable at the ends. Lines are clickable and follow the scroll.
- Mobile: media on top (4:5), slider below, arrows hidden, name above price.
- Empty state: placeholder media and example cards, so the section can be styled before a collection is chosen.

## Notes
- No blocks. 1 preset. Strings live in the `sp_lookbook` locale groups.
- Reference: FEAT-05 (luxethemedemotwo).
