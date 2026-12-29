/*
 * Product form: <sp-product-form> wraps the product <form> (see snippets/sp-product-form.liquid).
 * - Picking an option finds the matching variant in the JSON inside the element, then updates the hidden id,
 *   prices ([data-sp-price]), sale badges, buttons, stock pill and sold out marks on option buttons.
 * - Submitting adds to the cart through /cart/add.js and updates the header count. "Buy it now" goes to checkout.
 * - Events on document: `sp:variant-change` { sectionId, variant } and `sp:cart-add` { sectionId, items }.
 * Without JavaScript the form posts to /cart/add as usual.
 */
(() => {
  if (customElements.get('sp-product-form')) return;

  /* Formats cents with the shop's money format, e.g. "${{amount}}" or "{{amount_with_comma_separator}} EUR". */
  function formatMoney(cents, format) {
    const group = (value, decimals, thousands, decimal) => {
      const [whole, fraction] = (value / 100).toFixed(decimals).split('.');
      return whole.replace(/(\d)(?=(\d{3})+(?!\d))/g, `$1${thousands}`) + (fraction ? decimal + fraction : '');
    };
    const token = /\{\{\s*(\w+)\s*\}\}/.exec(format || '{{amount}}');
    if (!token) return group(cents, 2, ',', '.');
    const kinds = {
      amount: [2, ',', '.'],
      amount_no_decimals: [0, ',', '.'],
      amount_with_comma_separator: [2, '.', ','],
      amount_no_decimals_with_comma_separator: [0, '.', ','],
      amount_with_space_separator: [2, ' ', ','],
      amount_no_decimals_with_space_separator: [0, ' ', ','],
      amount_with_apostrophe_separator: [2, "'", '.'],
      amount_with_period_and_space_separator: [2, ' ', '.'],
    };
    const [decimals, thousands, decimal] = kinds[token[1]] || kinds.amount;
    return format.replace(token[0], group(cents, decimals, thousands, decimal));
  }

  customElements.define(
    'sp-product-form',
    class extends HTMLElement {
      connectedCallback() {
        this.form = this.querySelector('form');
        const json = this.querySelector('[data-sp-variants]');
        if (!this.form || !json) return;
        try {
          this.variants = JSON.parse(json.textContent);
        } catch (error) {
          return;
        }
        this.sectionId = this.dataset.section;
        this.idInput = this.form.querySelector('[data-sp-variant-id]');
        this.qty = this.form.querySelector('[data-sp-qty]');
        this.message = this.form.querySelector('[data-sp-message]');
        this.abort = new AbortController();
        const { signal } = this.abort;

        this.form.addEventListener('change', (event) => {
          if (event.target.matches('[data-sp-input]')) this.onOptionChange();
        }, { signal });
        this.form.addEventListener('submit', (event) => this.onSubmit(event), { signal });
        this.form.querySelector('[data-sp-qty-minus]')?.addEventListener('click', () => this.step(-1), { signal });
        this.form.querySelector('[data-sp-qty-plus]')?.addEventListener('click', () => this.step(1), { signal });

        this.markOptions();
      }

      disconnectedCallback() {
        this.abort?.abort();
      }

      selectedOptions() {
        return [...this.form.querySelectorAll('[data-sp-option]')].map((fieldset) => {
          const checked = fieldset.querySelector('input:checked');
          if (checked) return checked.value;
          return fieldset.querySelector('select')?.value;
        });
      }

      findVariant(options) {
        return this.variants.find((variant) => variant.options.every((value, index) => value === options[index]));
      }

      /* Marks option buttons whose combination is sold out or does not exist. */
      markOptions() {
        const selected = this.selectedOptions();
        this.form.querySelectorAll('[data-sp-option]').forEach((fieldset, position) => {
          fieldset.querySelectorAll('input[type="radio"]').forEach((input) => {
            const match = this.variants.find(
              (variant) =>
                variant.options[position] === input.value &&
                variant.options.every((value, index) => index === position || value === selected[index])
            );
            input.dataset.state = !match ? 'unavailable' : match.available ? '' : 'soldout';
          });
        });
      }

      onOptionChange() {
        const options = this.selectedOptions();
        const variant = this.findVariant(options);
        this.variant = variant;
        this.form.querySelectorAll('[data-sp-option]').forEach((fieldset, index) => {
          const chosen = fieldset.querySelector('[data-sp-chosen]');
          if (chosen) chosen.textContent = options[index];
        });
        this.markOptions();
        if (variant) {
          this.idInput.value = variant.id;
          if ('updateUrl' in this.dataset) {
            const url = new URL(window.location.href);
            url.searchParams.set('variant', variant.id);
            window.history.replaceState({}, '', url);
          }
        }
        this.renderState(variant);
        document.dispatchEvent(new CustomEvent('sp:variant-change', { detail: { sectionId: this.sectionId, variant } }));
      }

      renderState(variant) {
        const available = Boolean(variant && variant.available);
        const label = !variant
          ? this.dataset.unavailableLabel
          : available
            ? this.dataset.addLabel.replace('[price]', formatMoney(variant.price, this.dataset.moneyFormat))
            : this.dataset.soldOutLabel;
        const addLabel = this.form.querySelector('[data-sp-add-label]');
        if (addLabel) addLabel.textContent = label;
        this.form.querySelectorAll('[data-sp-add], [data-sp-buy]').forEach((button) => {
          button.disabled = !available;
        });
        const stock = this.form.querySelector('[data-sp-stock]');
        if (stock) {
          stock.textContent = available ? this.dataset.inStockLabel : variant ? this.dataset.soldOutLabel : this.dataset.unavailableLabel;
          stock.classList.toggle('sp-pf__stock--out', !available);
        }
        this.renderPrice(variant);
      }

      renderPrice(variant) {
        if (!variant) return;
        const format = this.dataset.moneyFormat;
        const onSale = variant.compare_at_price > variant.price;
        const saved = onSale ? variant.compare_at_price - variant.price : 0;
        const percent = onSale ? Math.round((saved / variant.compare_at_price) * 100) : 0;
        document.querySelectorAll(`[data-sp-price="${this.sectionId}"]`).forEach((block) => {
          const now = block.querySelector('[data-sp-price-now]');
          now.textContent = formatMoney(variant.price, format);
          now.classList.toggle('sp-price__now--sale', onSale);
          const was = block.querySelector('[data-sp-price-was]');
          if (was) {
            was.hidden = !onSale;
            was.querySelector('[data-sp-price-compare]').textContent = onSale ? formatMoney(variant.compare_at_price, format) : '';
          }
          const save = block.querySelector('[data-sp-price-save]');
          if (save) {
            save.hidden = !onSale;
            save.textContent = this.dataset.saveTemplate.replace('[amount]', formatMoney(saved, format)).replace('[percent]', percent);
          }
        });
        document.querySelectorAll(`[data-sp-sale-badge="${this.sectionId}"]`).forEach((badge) => {
          badge.hidden = !onSale;
        });
      }

      step(direction) {
        if (!this.qty) return;
        const next = Math.max(1, (parseInt(this.qty.value, 10) || 1) + direction);
        this.qty.value = next;
      }

      showMessage(text, isError = false) {
        if (!this.message) return;
        this.message.textContent = text;
        this.message.classList.toggle('sp-pf__message--error', isError);
      }

      async onSubmit(event) {
        if (!window.fetch) return;
        event.preventDefault();
        if (this.busy) return;
        const variantId = this.idInput.value;
        const variant = this.variants.find((item) => String(item.id) === String(variantId));
        if (!variant || !variant.available) return;
        const buyNow = Boolean(event.submitter && event.submitter.hasAttribute('data-sp-buy'));
        const quantity = Math.max(1, parseInt(this.qty?.value, 10) || 1);

        this.busy = true;
        this.classList.add('is-busy');
        this.showMessage('');
        try {
          const response = await fetch(this.dataset.addUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ items: [{ id: variant.id, quantity }] }),
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.description || data.message || this.dataset.errorLabel);

          if (buyNow) {
            window.location.href = this.dataset.checkoutUrl;
            return;
          }
          if (this.dataset.afterAdd === 'cart') {
            window.location.href = this.dataset.cartUrl;
            return;
          }
          await this.updateCartCount();
          this.showMessage(this.dataset.addedLabel);
          document.dispatchEvent(new CustomEvent('sp:cart-add', { detail: { sectionId: this.sectionId, items: data.items } }));
        } catch (error) {
          this.showMessage(error.message || this.dataset.errorLabel, true);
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
})();
