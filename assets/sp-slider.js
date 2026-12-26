/*
 * Shared horizontal slider (scroll-snap). Markup:
 *   <sp-slider [data-center]>
 *     <ul data-sp-track>…<li data-sp-item>…</li></ul>
 *     <button data-sp-prev>, <button data-sp-next>
 *   </sp-slider>
 * data-center marks the item nearest the middle with .is-active.
 * data-loop makes it endless: the items are repeated either side, and after scrolling stops the
 * position is silently moved back to the real set, so there is no first or last item.
 */
if (!customElements.get('sp-slider')) {
  customElements.define(
    'sp-slider',
    class extends HTMLElement {
      connectedCallback() {
        this.track = this.querySelector('[data-sp-track]');
        if (!this.track) return;
        this.abort = new AbortController();
        const { signal } = this.abort;
        this.previous = this.querySelector('[data-sp-prev]');
        this.next = this.querySelector('[data-sp-next]');
        this.center = this.hasAttribute('data-center');
        this.loop = this.hasAttribute('data-loop');

        this.previous?.addEventListener('click', () => this.move(-1), { signal });
        this.next?.addEventListener('click', () => this.move(1), { signal });
        this.track.addEventListener(
          'scroll',
          () => {
            this.queueUpdate();
            if (this.loop) {
              clearTimeout(this.settle);
              this.settle = setTimeout(() => this.normalizeLoop(), 140);
            }
          },
          { passive: true, signal }
        );
        this.track.addEventListener(
          'click',
          (event) => {
            if (!this.center) return;
            const item = event.target.closest('[data-sp-item]');
            if (item && !item.classList.contains('is-active')) {
              event.preventDefault();
              this.goTo(item);
            }
          },
          { signal }
        );
        this.addEventListener(
          'shopify:block:select',
          (event) => {
            const item = event.target.closest('[data-sp-item]');
            if (item) this.goTo(item);
          },
          { signal }
        );

        // A slider inside a hidden tab has no width yet: set up once it is shown
        this.ready = false;
        this.setup();

        this.observer = new ResizeObserver(() => {
          this.setup();
          this.queueUpdate();
        });
        this.observer.observe(this.track);
        this.update();
      }

      setup() {
        if (this.ready || !this.track.clientWidth) return;
        this.ready = true;
        if (this.loop) this.setupLoop();

        // Start on the middle item (fan layout) without animating
        if (this.dataset.start === 'middle') {
          requestAnimationFrame(() => {
            const items = this.realItems || this.items;
            const middle = items[Math.floor((items.length - 1) / 2)];
            if (middle) {
              const left = middle.offsetLeft - (this.track.clientWidth - middle.offsetWidth) / 2;
              this.track.scrollTo({ left, behavior: 'instant' });
              this.update();
            }
          });
        }
      }

      // Repeat the items before and after the real set so there is always a card to reveal
      setupLoop() {
        const originals = this.items;
        const overflows = this.track.scrollWidth - this.track.clientWidth > 2;
        if (this.track.querySelector('[data-sp-clone]')) return;
        if (originals.length < 2 || (!this.center && !overflows)) {
          this.loop = false;
          return;
        }
        this.realItems = originals;
        const copy = (item) => {
          const clone = item.cloneNode(true);
          clone.removeAttribute('id');
          clone.setAttribute('data-sp-clone', '');
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
          clone.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach((node) => node.setAttribute('tabindex', '-1'));
          return clone;
        };
        const before = originals.map(copy);
        const after = originals.map(copy);
        before.forEach((clone) => this.track.insertBefore(clone, originals[0]));
        after.forEach((clone) => this.track.append(clone));
        this.loopFirst = originals[0];
        this.loopNext = after[0];
        this.loopStart = originals[0].offsetLeft;
        this.track.scrollTo({ left: this.loopStart - (this.center ? (this.track.clientWidth - originals[0].offsetWidth) / 2 : 0), behavior: 'instant' });
      }

      // Once scrolling has stopped, move back into the real set (looks identical, so nothing visibly jumps)
      normalizeLoop() {
        if (!this.loop || !this.loopFirst) return;
        const width = this.loopNext.offsetLeft - this.loopFirst.offsetLeft;
        if (width <= 0) return;
        const anchor = this.loopFirst.offsetLeft - (this.center ? (this.track.clientWidth - this.loopFirst.offsetWidth) / 2 : 0);
        const offset = this.track.scrollLeft - anchor;
        const wrapped = ((offset % width) + width) % width;
        if (Math.abs(wrapped - offset) > 2) this.track.scrollTo({ left: anchor + wrapped, behavior: 'instant' });
      }

      disconnectedCallback() {
        clearTimeout(this.settle);
        this.abort?.abort();
        this.observer?.disconnect();
        cancelAnimationFrame(this.frame);
      }

      get behavior() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      }

      get items() {
        return [...this.track.querySelectorAll('[data-sp-item]')];
      }

      // Scroll by one item (item width plus the gap)
      move(direction) {
        const items = this.items;
        if (items.length < 2) return;
        if (this.center) {
          const index = items.findIndex((item) => item.classList.contains('is-active'));
          const target = items[Math.min(items.length - 1, Math.max(0, index + direction))];
          if (target) this.goTo(target);
          return;
        }
        const step = items[1].offsetLeft - items[0].offsetLeft;
        this.track.scrollBy({ left: direction * step * (this.isRtl ? -1 : 1), behavior: this.behavior });
      }

      get isRtl() {
        return getComputedStyle(this.track).direction === 'rtl';
      }

      goTo(item) {
        const left = item.offsetLeft - (this.track.clientWidth - item.offsetWidth) / 2;
        this.track.scrollTo({ left, behavior: this.behavior });
      }

      queueUpdate() {
        cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => this.update());
      }

      update() {
        const track = this.track;
        const max = track.scrollWidth - track.clientWidth;
        const position = Math.abs(track.scrollLeft);
        const scrollable = max > 2;
        this.toggleAttribute('data-static', !scrollable);

        if (this.center) {
          const middle = track.scrollLeft + track.clientWidth / 2;
          let closest = null;
          let distance = Infinity;
          this.items.forEach((item) => {
            const gap = Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle);
            if (gap < distance) {
              distance = gap;
              closest = item;
            }
          });
          this.items.forEach((item) => item.classList.toggle('is-active', item === closest));

          // Fan layout: how far each item sits from the middle, in item widths
          if (this.hasAttribute('data-fan')) {
            this.items.forEach((item) => {
              const pitch = item.offsetWidth || 1;
              const offset = (item.offsetLeft + item.offsetWidth / 2 - middle) / pitch;
              const clamped = Math.max(-3, Math.min(3, offset));
              item.style.setProperty('--sp-o', clamped.toFixed(3));
              item.style.setProperty('--sp-abs', Math.abs(clamped).toFixed(3));
            });
          }
        }

        this.setDisabled(this.previous, !this.loop && position <= 2);
        this.setDisabled(this.next, !this.loop && position >= max - 2);
      }

      setDisabled(button, disabled) {
        if (!button) return;
        button.disabled = disabled;
      }
    }
  );
}
