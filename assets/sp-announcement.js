if (!customElements.get('sp-announcement')) {
  customElements.define(
    'sp-announcement',
    class extends HTMLElement {
      connectedCallback() {
        this.abort = new AbortController();
        const { signal } = this.abort;

        this.addEventListener(
          'click',
          (event) => {
            if (event.target.closest('[data-sp-toggle]')) this.classList.toggle('is-paused');
            if (event.target.closest('[data-sp-previous]')) this.show(this.index - 1);
            if (event.target.closest('[data-sp-next]')) this.show(this.index + 1);
          },
          { signal }
        );

        this.addEventListener(
          'shopify:block:select',
          (event) => {
            const index = this.items?.indexOf(event.target) ?? -1;
            this.stop();
            if (index >= 0) this.show(index);
            else this.classList.add('is-paused');
          },
          { signal }
        );
        this.addEventListener(
          'shopify:block:deselect',
          () => {
            this.classList.remove('is-paused');
            this.start();
          },
          { signal }
        );

        if (this.dataset.layout !== 'rotate') return;

        this.items = [...this.querySelectorAll('[data-sp-item]')];
        this.show(0);
        ['mouseenter', 'focusin'].forEach((type) => this.addEventListener(type, () => this.stop(), { signal }));
        ['mouseleave', 'focusout'].forEach((type) => this.addEventListener(type, () => this.start(), { signal }));
        this.start();
      }

      disconnectedCallback() {
        this.stop();
        this.abort.abort();
      }

      show(index) {
        this.index = (index + this.items.length) % this.items.length;
        this.items.forEach((item, i) => (item.hidden = i !== this.index));
      }

      start() {
        this.stop();
        if (!this.items || this.items.length < 2) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        this.timer = setInterval(() => this.show(this.index + 1), Number(this.dataset.interval) * 1000);
      }

      stop() {
        clearInterval(this.timer);
      }
    }
  );
}
