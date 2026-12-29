/*
 * Shared horizontal slider (scroll-snap). Markup:
 *   <sp-slider [data-center]>
 *     <ul data-sp-track>…<li data-sp-item>…</li></ul>
 *     <button data-sp-prev>, <button data-sp-next>
 *   </sp-slider>
 * data-center marks the item nearest the middle with .is-active.
 * Optional progress lines or dots: <button data-sp-dot> elements (one per item) inside the element. The one for the
 * item at the start of the track gets .is-active and aria-current; clicking one scrolls to its item.
 * data-autoplay="3000" moves one item every 3 seconds (the number is the wait in milliseconds). It stops while the pointer or
 * keyboard focus is inside, while the slider is off screen or the tab is hidden, and never starts for shoppers who prefer
 * reduced motion. An optional <button data-sp-autoplay-toggle aria-pressed="false"> lets shoppers pause it (data-label-pause and
 * data-label-play hold the two accessible names). The last item returns to the first one unless data-loop is set.
 * A track with padding-inline (and the same scroll-padding-inline) keeps that space beside the first item (also when looping).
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
        this.dots = [...this.querySelectorAll('[data-sp-dot]')];
        this.dots.forEach((dot, index) =>
          dot.addEventListener('click', () => {
            const items = this.items;
            if (items[index]) this.track.scrollTo({ left: (items[index].offsetLeft - items[0].offsetLeft) * (this.isRtl ? -1 : 1), behavior: this.behavior });
          }, { signal })
        );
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
        this.setupAutoplay(signal);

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

      setupAutoplay(signal) {
        const delay = Number(this.dataset.autoplay);
        if (!delay || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          this.querySelector('[data-sp-autoplay-toggle]')?.setAttribute('hidden', '');
          return;
        }
        this.autoplayDelay = delay;
        this.paused = { user: false, pointer: false, focus: false, hidden: false, offscreen: true };
        this.toggle = this.querySelector('[data-sp-autoplay-toggle]');
        const set = (key, value) => {
          this.paused[key] = value;
          this.scheduleAutoplay();
        };
        this.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && set('pointer', true), { signal });
        this.addEventListener('pointerleave', (event) => event.pointerType === 'mouse' && set('pointer', false), { signal });
        this.addEventListener('focusin', () => set('focus', true), { signal });
        this.addEventListener('focusout', () => set('focus', false), { signal });
        document.addEventListener('visibilitychange', () => set('hidden', document.hidden), { signal });
        this.visibility = new IntersectionObserver(([entry]) => set('offscreen', !entry.isIntersecting));
        this.visibility.observe(this);
        this.track.addEventListener('scroll', () => this.scheduleAutoplay(), { passive: true, signal });
        this.toggle?.addEventListener(
          'click',
          () => {
            const pause = this.toggle.getAttribute('aria-pressed') !== 'true';
            this.toggle.setAttribute('aria-pressed', String(pause));
            this.toggle.setAttribute('aria-label', pause ? this.toggle.dataset.labelPlay : this.toggle.dataset.labelPause);
            set('user', pause);
          },
          { signal }
        );
      }

      // Waits the full delay after the last movement (also a swipe), then moves one item
      scheduleAutoplay() {
        clearTimeout(this.autoplayTimer);
        if (!this.autoplayDelay || Object.values(this.paused).some(Boolean)) return;
        this.autoplayTimer = setTimeout(() => {
          const max = this.track.scrollWidth - this.track.clientWidth;
          if (!this.loop && Math.abs(this.track.scrollLeft) >= max - 2) this.track.scrollTo({ left: 0, behavior: this.behavior });
          else this.move(1);
          this.scheduleAutoplay();
        }, this.autoplayDelay);
      }

      get padStart() {
        // The track's padding and scroll-padding match, and padding is resolved to pixels
        return parseFloat(getComputedStyle(this.track).paddingInlineStart) || 0;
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
        this.track.scrollTo({ left: this.loopStart - (this.center ? (this.track.clientWidth - originals[0].offsetWidth) / 2 : this.padStart), behavior: 'instant' });
      }

      // Once scrolling has stopped, move back into the real set (looks identical, so nothing visibly jumps)
      normalizeLoop() {
        if (!this.loop || !this.loopFirst) return;
        const width = this.loopNext.offsetLeft - this.loopFirst.offsetLeft;
        if (width <= 0) return;
        const anchor = this.loopFirst.offsetLeft - (this.center ? (this.track.clientWidth - this.loopFirst.offsetWidth) / 2 : this.padStart);
        const offset = this.track.scrollLeft - anchor;
        const wrapped = ((offset % width) + width) % width;
        if (Math.abs(wrapped - offset) > 2) this.track.scrollTo({ left: anchor + wrapped, behavior: 'instant' });
      }

      disconnectedCallback() {
        clearTimeout(this.settle);
        clearTimeout(this.autoplayTimer);
        this.visibility?.disconnect();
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

        if (this.dots.length && !this.loop) {
          const items = this.items;
          const origin = items[0] ? items[0].offsetLeft : 0;
          let current = 0;
          let nearest = Infinity;
          items.forEach((item, index) => {
            const gap = Math.abs(item.offsetLeft - origin - position);
            if (gap < nearest) {
              nearest = gap;
              current = index;
            }
          });
          this.dots.forEach((dot, index) => {
            dot.classList.toggle('is-active', index === current);
            if (index === current) dot.setAttribute('aria-current', 'true');
            else dot.removeAttribute('aria-current');
          });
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
