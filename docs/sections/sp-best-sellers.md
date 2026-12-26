# sp-best-sellers

Files: `sections/sp-best-sellers.liquid`, `assets/sp-best-sellers.css`, `assets/sp-slider.js` (not loaded for the grid layout), `snippets/sp-product-card.liquid`.

## Layouts

| Layout | Looks like | Variants |
|---|---|---|
| `grid` | Centered heading, products in rows | BEST-01 (luxethemedemoone), BEST-03 |
| `slider` | Heading above, sideways scroll, arrows on the images or below | BEST-02 (taiga-demo-hehku), BEST-04, BEST-05 |
| `side_heading` | Heading, text and button in a left column, slider on the right | BEST-06 (cascade-preset-2) |
| `arc` | Fan: centered product, side cards tilt outwards and drop toward the edges. Arrows with the View all button between them. Opens on the middle product. | BEST-03 (beautify-theme-cosmetics, "Loved by you") |
| `spotlight` | Middle product is larger and shows description and a Shop now button | BEST-08 (shapes-theme-chocolate-2) |

BEST-07 (maker-theme-bloom) showed an image-led banner, not a product list. Needs a decision (see audit of this task).
BEST-03 to BEST-05 were mapped from section names only: the sites had popups or lazy images in the headless check.

## Settings

Heading: eyebrow, heading, heading tag, heading size, text, button label and link (empty link goes to the collection), heading alignment.
Products: collection, number of products.
Layout: layout, products per row (desktop, mobile: 1, 1.5, 2), gap, arrows, arrows position.
Cards: image shape, text alignment, vendor, badges, percentage badge, second image on hover, card style (plain or tinted card with the product rising above it), star rating (reviews.rating metafield), subtitle (descriptors.subtitle metafield).
Style: color scheme, content width, padding top and bottom.

## States

- No collection or empty collection: placeholder cards, and a hint in the theme editor only.
- Fewer products than columns: slider arrows hide when nothing scrolls.
- Slider is keyboard accessible through the product links; arrows are real buttons with labels. Reduced motion turns off smooth scrolling and the spotlight transition.

## Tabs, shapes, tags, button (added 2026-12-24)

- `tab` blocks (max 6): tab name (falls back to the collection title) and a collection. 2+ tabs show tab pills; each panel is its own slider/grid. One tab block replaces the section collection.
- Round badge; product tags (3); card button text (empty = no button).
- The first tab is open at the start; in the editor, selecting a tab block opens it.
