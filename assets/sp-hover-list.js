/*
 * Hover list: a list of links and a stack of images. Hovering or focusing a row shows its image.
 * The first row is active at the start. On touch screens nothing changes by hovering,
 * the image of the active row stays.
 */
if (!customElements.get('sp-hover-list')) {
  customElements.define(
    'sp-hover-list',
    class extends HTMLElement {
      connectedCallback() {
        this.rows = [...this.querySelectorAll('[data-sp-hl-row]')];
        this.images = [...this.querySelectorAll('[data-sp-hl-image]')];
        if (this.rows.length < 2) return;
        this.abort = new AbortController();
        const { signal } = this.abort;

        this.rows.forEach((row, index) => {
          row.addEventListener('mouseenter', () => this.activate(index), { signal });
          row.addEventListener('focusin', () => this.activate(index), { signal });
        });

        // Theme editor: selecting a block shows its image
        this.addEventListener(
          'shopify:block:select',
          (event) => {
            const index = this.rows.indexOf(event.target.closest('[data-sp-hl-row]'));
            if (index > -1) this.activate(index);
          },
          { signal }
        );
      }

      disconnectedCallback() {
        this.abort?.abort();
      }

      activate(index) {
        this.rows.forEach((row, i) => row.classList.toggle('is-active', i === index));
        this.images.forEach((image, i) => image.classList.toggle('is-active', i === index));
      }
    }
  );
}
