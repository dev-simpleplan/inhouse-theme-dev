if (!customElements.get('sp-header')) {
  customElements.define(
    'sp-header',
    class extends HTMLElement {
      connectedCallback() {
        this.abort = new AbortController();
        const { signal } = this.abort;
        const drawer = this.querySelector('dialog');

        this.addEventListener(
          'click',
          (event) => {
            const switcher = event.target.closest('[data-sp-switch]');
            if (switcher) {
              // Move from one mega panel to another without closing the whole menu
              event.stopPropagation();
              const next = this.querySelector(`[data-sp-key="${switcher.dataset.spSwitch}"]`);
              this.querySelectorAll('[data-sp-dropdown][open]').forEach((open) => (open.open = false));
              if (next) {
                next.open = true;
                next.querySelector(`[data-sp-switch="${switcher.dataset.spSwitch}"]`)?.focus();
              }
              return;
            }
            const opener = event.target.closest('[data-sp-open]');
            if (opener) {
              drawer.showModal();
              this.showPanel(opener.dataset.spOpenPanel || null);
            }
            const panelButton = event.target.closest('[data-sp-panel]');
            if (panelButton) this.showPanel(panelButton.dataset.spPanel);
            if (event.target.closest('[data-sp-panel-back]')) this.showPanel(null, true);
            // A click on the dialog element itself is a click on the backdrop
            if (event.target.closest('[data-sp-close]') || event.target === drawer) drawer.close();
          },
          { signal }
        );

        drawer.addEventListener('close', () => this.showPanel(null), { signal });

        document.addEventListener('click', (event) => this.closeDropdowns(event.target), { signal });

        this.addEventListener(
          'keydown',
          (event) => {
            if (event.key !== 'Escape') return;
            const open = event.target.closest('[data-sp-dropdown][open]');
            if (!open) return;
            event.preventDefault();
            open.open = false;
            open.querySelector('summary').focus();
          },
          { signal }
        );

        this.addEventListener('focusout', (event) => event.relatedTarget && this.closeDropdowns(event.relatedTarget), {
          signal,
        });

        // Open the panel of the block selected in the theme editor
        this.addEventListener(
          'shopify:block:select',
          (event) => {
            const dropdown = event.target.closest('[data-sp-dropdown]');
            if (dropdown) dropdown.open = true;
            const panel = event.target.closest('[data-sp-panel-id]');
            if (panel && !drawer.open) {
              drawer.showModal();
              this.showPanel(panel.dataset.spPanelId);
            }
          },
          { signal }
        );

        // Open panels on hover where a real pointer exists. Keyboard and touch still toggle on activation.
        if (this.dataset.openOn === 'hover' && window.matchMedia('(hover: hover)').matches) {
          let timer;
          this.querySelectorAll('[data-sp-dropdown]').forEach((dropdown) => {
            dropdown.addEventListener(
              'pointerenter',
              (event) => {
                if (event.pointerType !== 'mouse') return;
                clearTimeout(timer);
                this.querySelectorAll('[data-sp-dropdown][open]').forEach((other) => {
                  if (other !== dropdown) other.open = false;
                });
                dropdown.open = true;
              },
              { signal }
            );
            dropdown.addEventListener(
              'pointerleave',
              (event) => {
                if (event.pointerType !== 'mouse') return;
                timer = setTimeout(() => (dropdown.open = false), 200);
              },
              { signal }
            );
            // A mouse click must not close a panel the hover just opened (detail 0 is the keyboard)
            dropdown.querySelector('summary').addEventListener(
              'click',
              (event) => {
                if (event.detail > 0) event.preventDefault();
              },
              { signal }
            );
          });
        }

        // The full screen panel starts right under the header bar
        this.addEventListener(
          'toggle',
          (event) => {
            if (!event.target.open || !event.target.matches('[data-sp-dropdown]')) return;
            const panel = event.target.querySelector('.sp-mega');
            if (panel) {
              // A small card keeps to the left edge of its link unless that would leave the screen
              panel.classList.remove('is-end');
              if (panel.getBoundingClientRect().right > window.innerWidth) panel.classList.add('is-end');
            }
            const bar = this.querySelector('.sp-header__bar');
            this.style.setProperty('--sp-header-bottom', `${Math.round(bar.getBoundingClientRect().bottom)}px`);
          },
          { signal, capture: true }
        );

        const onScroll = () => this.classList.toggle('is-scrolled', window.scrollY > 10);
        window.addEventListener('scroll', onScroll, { signal, passive: true });
        onScroll();
      }

      disconnectedCallback() {
        this.abort.abort();
      }

      // Show one panel of the drawer (by position in the menu), or none
      showPanel(id, focusButton = false) {
        const sheet = this.querySelector('.sp-drawer__sheet');
        if (!sheet) return;
        this.querySelectorAll('[data-sp-panel-id]').forEach((panel) => {
          panel.hidden = panel.dataset.spPanelId !== id;
        });
        this.querySelectorAll('[data-sp-panel]').forEach((button) => {
          const active = button.dataset.spPanel === id;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-expanded', String(active));
        });
        sheet.classList.toggle('has-panel', Boolean(id));

        if (id) this.querySelector(`[data-sp-panel-id="${id}"] [data-sp-panel-back]`)?.focus();
        else if (focusButton) this.querySelector('[data-sp-panel].is-active, [data-sp-panel]')?.focus();
      }

      closeDropdowns(target) {
        this.querySelectorAll('[data-sp-dropdown][open]').forEach((dropdown) => {
          if (!dropdown.contains(target)) dropdown.open = false;
        });
      }
    }
  );
}
