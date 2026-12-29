# sp-photo-title

Files: `sections/sp-photo-title.liquid`, `assets/sp-photo-title.css`. No script. Picker name: **Banner: Title and photo**. Covers FEAT-03 (etheryx "The Nail Ring").

## Interaction (checked on the live site, desktop and mobile)

- The photo is taller than the screen (minimum height above 100%). The title is `position: sticky` at the bottom of the photo area, so it stays at the bottom of the screen while the photo scrolls past, then leaves with the photo at the end of the section.
- Blend on: `mix-blend-mode: difference` with white text. The title is black on the white page and takes the opposite color over the photo, so the photo shows through the letters.
- Mobile: the section is 60% of the desktop minimum height, the photo fills the width and the title sits at the top (or the bottom, setting). Sticky only applies to the bottom position there.

## Settings (19 with group headers)

Photo: photo, photo position (start, center, end; desktop), photo width, minimum height (60 to 160% of the screen), link (whole photo and title).
Title: small text above, title, heading tag, title size, title position, title stays at the bottom of the screen, color inverts over the photo, title position on mobile.
Style: color scheme, padding top and bottom.

## States

- No photo: placeholder with the title over it. No title and no small text: only the photo.
- With a link the stage is one `<a>`; the title text is its accessible name.
- Blend needs a light page: on a dark scheme the white text stays light.

## Not done

- Not tested in the theme editor with a real cut-out photo (the test used a store photo, so the inverted colors over a busy photo look strong, as on the reference).
