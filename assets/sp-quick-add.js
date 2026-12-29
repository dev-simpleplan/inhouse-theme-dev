/*
 * Quick add button of the product card: <sp-quick-add> wraps a form with the variant id.
 * - Adds one item through the cart add endpoint, then refreshes the number on the header cart link.
 * - Tells screen readers "Added to your cart" (or the error) through its status element.
 * - Fires `sp:cart-add` on document with { items }.
 * Without JavaScript the form posts to /cart/add as usual.
 * Only used for products with one variant; products with options link to their page instead.
 */
if (!customElements.get('sp-quick-add')) {
  customElements.define(
    'sp-quick-add',
    class extends HTMLElement {
      connectedCallback() {
        this.form = this.querySelector('form');
        this.status = this.querySelector('[data-sp-quick-status]');
        if (!this.form) return;
        this.onSubmit = (event) => {
          event.preventDefault();
          this.add();
        };
        this.form.addEventListener('submit', this.onSubmit);
      }

      disconnectedCallback() {
        this.form?.removeEventListener('submit', this.onSubmit);
        clearTimeout(this.reset);
      }

      async add() {
        if (this.busy) return;
        this.busy = true;
        this.classList.add('is-busy');
        try {
          const response = await fetch(this.dataset.addUrl, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: new FormData(this.form)
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.description || data.message || this.dataset.errorLabel);

          this.classList.add('is-added');
          if (this.status) this.status.textContent = this.dataset.addedLabel;
          clearTimeout(this.reset);
          this.reset = setTimeout(() => {
            this.classList.remove('is-added');
            if (this.status) this.status.textContent = '';
          }, 2500);
          await this.updateCartCount();
          document.dispatchEvent(new CustomEvent('sp:cart-add', { detail: { items: data.items || [data] } }));
        } catch (error) {
          if (this.status) this.status.textContent = error.message || this.dataset.errorLabel;
        } finally {
          this.busy = false;
          this.classList.remove('is-busy');
        }
      }

      /* Keeps the header cart count in step without reloading the page. */
      async updateCartCount() {
        try {
          const cart = await (await fetch(this.dataset.cartJsUrl, { headers: { Accept: 'application/json' } })).json();
          document.querySelectorAll('.sp-header__cart').forEach((link) => {
            let count = link.querySelector('.sp-header__count');
            if (!count) {
              count = document.createElement('span');
              count.className = 'sp-header__count';
              count.setAttribute('aria-hidden', 'true');
              link.appendChild(count);
            }
            count.textContent = cart.item_count;
          });
        } catch (error) {
          /* The item is in the cart even if the count could not refresh. */
        }
      }
    }
  );
}
