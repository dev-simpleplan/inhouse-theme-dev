# sp-shop-by

Collection tiles. Each tile is a `collection` block.

**Block settings:** collection, image (optional, falls back to the collection image), title (optional), short text, link (optional, falls back to the collection URL).

**Section settings:** heading group (eyebrow, heading, tag, size, text, alignment); layout (grid or slider), columns on desktop and mobile, gap, arrows, loop; tiles (image shape, text position, text alignment, title size, short text size, space around the text, overlay darkness, link text (hover / always / hide, plus label), short text, product count, hover zoom); style (color scheme, section width, padding).

**States:** no blocks gives a hint in the editor and nothing on the live page. A block without a collection or image shows the theme placeholder and "Collection title". A block without a link renders a `div`, not a link.

**Accessibility:** each tile is one link named by its title (image alt is empty on purpose). Slider has region and carousel roles, arrows with hidden labels, loop clones are hidden from screen readers. Hover zoom only when the device supports hover and motion is allowed.

**Notes:** max 12 blocks. In the grid layout, "1 and a half" columns on mobile shows as 1. Gap 0 gives square corners. Overlay darkness is hidden when text is below the image.

Link text ("Shop collection →"): it is only a visual hint inside the tile link (aria-hidden). "On hover" fades and slides it up; on touch screens and with reduced motion it stays visible or appears without movement. It needs a link, so a tile with no collection and no link shows none.

Title look: plain text, or a label box (solid section background behind the title) with optional UPPERCASE. This covers the "Amber / Neroli" ingredient tiles: preset "SP shop by: label boxes" (4 columns, landscape, centered label, no overlay).

Corner shape: theme default (square when gap is 0), custom value (0-80px slider) or full circle (forces a 1:1 image). Preset "SP shop by: round images" = circle images with the title below.
