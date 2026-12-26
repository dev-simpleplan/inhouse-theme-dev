# Architecture

- **Base:** Shopify Skeleton v1.0.0. Prefix `sp-` for files, classes, CSS variables and custom elements.
- **Tokens:** `snippets/css-variables.liquid` turns theme settings into CSS variables; `assets/sp-base.css` holds colour scheme classes (`.sp-color-*`), skip link and shared heading sizes (`.sp-heading--*`).
- **Sections:** one section per section type with a `layout` select. Each loads its own CSS (`stylesheet_tag`) and JS (vanilla custom elements with `connectedCallback` and `disconnectedCallback`).
- **Theme blocks:** only the footer uses them (`blocks/sp-footer-*.liquid`). A section cannot mix theme blocks and local blocks.
- **Shared parts:** `sp-button`, `sp-icon`, `sp-product-card`, `sp-localization`, `sp-social-links`, `assets/sp-slider.js`.
- **Docs:** `docs/section-catalog.md` (what exists), `docs/decisions.md` (why), `docs/audit.md` (open issues), `docs/sections/<name>.md` (per section).
