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
          'shopify:block:select',
          (event) => {
            const menu = event.target.querySelector('[data-sp-accordion]');
            if (menu) menu.open = true;
          },
          { signal }
        );
        update();

        // Keep the scrolling wordmark longer than the screen so no gap shows
        const marquee = this.querySelector('.sp-footer__marquee');
        if (marquee) {
          this.observer = new ResizeObserver(() => this.fillMarquee(marquee));
          this.observer.observe(marquee);
          this.querySelectorAll('.sp-footer__track img').forEach((image) =>
            image.addEventListener('load', () => this.fillMarquee(marquee), { signal })
          );
          this.fillMarquee(marquee);
        }
      }

      disconnectedCallback() {
        this.observer?.disconnect();
        this.abort.abort();
      }

      fillMarquee(marquee) {
        const groups = [...marquee.querySelectorAll('.sp-footer__group')];
        const first = groups[0]?.querySelector('.sp-footer__wordmark:not([data-clone])');
        const width = first?.getBoundingClientRect().width;
        if (!width) return;
        // Two copies per group at least; more when one copy is narrow
        const count = Math.max(2, Math.ceil(marquee.clientWidth / width) + 1);
        groups.forEach((group) => {
          const items = group.querySelectorAll('.sp-footer__wordmark');
          for (let i = items.length; i < count; i++) {
            const copy = items[0].cloneNode(true);
            copy.dataset.clone = '';
            group.append(copy);
          }
          for (let i = items.length; i > count; i--) {
            if (items[i - 1].hasAttribute('data-clone')) items[i - 1].remove();
          }
        });
      }
    }
  );
}
