/*
 * Tabs: <sp-tabs> holds a [role=tablist] of [role=tab] buttons and the [role=tabpanel] panels.
 * Click, arrow keys, Home and End switch the tab. In the theme editor, selecting a tab block opens it.
 */
if (!customElements.get('sp-tabs')) {
  customElements.define(
    'sp-tabs',
    class extends HTMLElement {
      connectedCallback() {
        this.tabs = [...this.querySelectorAll('[role="tab"]')];
        this.panels = [...this.querySelectorAll('[role="tabpanel"]')];
        if (this.tabs.length < 2) return;
        this.abort = new AbortController();
        const { signal } = this.abort;

        this.tabs.forEach((tab, index) => {
          tab.addEventListener('click', () => this.select(index), { signal });
          tab.addEventListener('keydown', (event) => this.onKeydown(event, index), { signal });
        });

        this.addEventListener(
          'shopify:block:select',
          (event) => {
            const index = this.tabs.indexOf(event.target.closest('[role="tab"]'));
            if (index > -1) this.select(index);
          },
          { signal }
        );
      }

      disconnectedCallback() {
        this.abort?.abort();
      }

      onKeydown(event, index) {
        const last = this.tabs.length - 1;
        const rtl = getComputedStyle(this).direction === 'rtl';
        let next = null;
        if (event.key === 'ArrowRight') next = rtl ? index - 1 : index + 1;
        if (event.key === 'ArrowLeft') next = rtl ? index + 1 : index - 1;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = last;
        if (next === null) return;
        event.preventDefault();
        next = (next + this.tabs.length) % this.tabs.length;
        this.select(next);
        this.tabs[next].focus();
      }

      select(index) {
        this.tabs.forEach((tab, i) => {
          const active = i === index;
          tab.setAttribute('aria-selected', String(active));
          tab.tabIndex = active ? 0 : -1;
        });
        this.panels.forEach((panel, i) => {
          panel.hidden = i !== index;
        });
      }
    }
  );
}
