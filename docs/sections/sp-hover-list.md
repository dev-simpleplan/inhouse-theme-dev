# sp-hover-list

A list of big text links with a stack of images. Hovering (or focusing with the keyboard) a row shows that row's image and brightens the row.

**Blocks (`item`, max 12):** collection, title (optional), image (optional, falls back to the collection image), link (optional, falls back to the collection URL).

**Settings:** heading group; list (text size, UPPERCASE, alignment, width, lines between rows, dim other rows); image (position middle / start / end, size, shape, dark overlay, image on mobile); style (color scheme, section width, padding).

**States:** no blocks shows a hint in the editor only. A block without collection or image uses the theme placeholder. A block without a link renders plain text. Selecting a block in the editor shows its image.

**Accessibility:** the links are the real content; images are decorative (`aria-hidden`, empty alt). Keyboard focus shows the image too. Fade is off with reduced motion.

**Mobile:** list on top, image below (max 28rem wide). It shows the first row's image because touch has no hover.
