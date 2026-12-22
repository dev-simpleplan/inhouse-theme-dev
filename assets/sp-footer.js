if (!customElements.get('sp-footer')) {
  customElements.define(
    'sp-footer',
    class extends HTMLElement {
      connectedCallback() {
        this.abort = new AbortController();
        const { signal } = this.abort;
        const desktop = window.matchMedia('(min-width: 750px)');

        // Menus are open in the HTML; only the mobile accordion closes them
        const update = () => {
          const collapse = this.dataset.accordion === 'true' && !desktop.matches;
          this.querySelectorAll('[data-sp-accordion]').forEach((menu) => {
            menu.open = !collapse;
            const summary = menu.querySelector('summary');
            if (collapse) summary.removeAttribute('tabindex');
            else summary.setAttribute('tabindex', '-1');
          });
        };

        desktop.addEventListener('change', update, { signal });
        this.addEventListener(
          'click',
          (event) => {
            if (event.target.closest('[data-sp-toggle]')) this.classList.toggle('is-paused');
          },
          { signal }
        );
        this.addEventListener(
          'shopify:block:select',
          (event) => {
            const menu = event.target.querySelector('[data-sp-accordion]');
            if (menu) menu.open = true;
          },
          { signal }
        );
        update();
      }

      disconnectedCallback() {
        this.abort.abort();
      }
    }
  );
}
