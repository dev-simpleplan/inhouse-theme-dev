/*
 * Product gallery: <sp-gallery data-section="…"> holds a scroll-snap track of slides ([data-sp-slide], each with
 * data-media-id), optional thumbnails ([data-sp-thumb]) and prev/next buttons ([data-sp-prev], [data-sp-next]).
 * Swiping, thumbnails and arrows all move the same track. When a shopper picks a variant whose image is in the
 * gallery (event `sp:variant-change` from sp-product-form.js), that image opens.
 */
if (!customElements.get('sp-gallery')) {
  customElements.define(
    'sp-gallery',
    class extends HTMLElement {
      connectedCallback() {
        this.track = this.querySelector('[data-sp-track]');
        this.slides = [...this.querySelectorAll('[data-sp-slide]')];
        this.thumbs = [...this.querySelectorAll('[data-sp-thumb]')];
        this.prev = this.querySelector('[data-sp-prev]');
        this.next = this.querySelector('[data-sp-next]');
        if (!this.track || this.slides.length < 2) return;
        this.abort = new AbortController();
        const { signal } = this.abort;

        this.thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => this.go(index), { signal }));
        this.prev?.addEventListener('click', () => this.go(this.index() - 1), { signal });
        this.next?.addEventListener('click', () => this.go(this.index() + 1), { signal });
        this.track.addEventListener('scroll', () => {
          clearTimeout(this.timer);
          this.timer = setTimeout(() => this.sync(), 80);
        }, { passive: true, signal });
        document.addEventListener('sp:variant-change', (event) => this.onVariant(event), { signal });
        this.sync();
      }

      disconnectedCallback() {
        this.abort?.abort();
        clearTimeout(this.timer);
      }

      index() {
        const width = this.track.clientWidth || 1;
        return Math.max(0, Math.min(this.slides.length - 1, Math.round(Math.abs(this.track.scrollLeft) / width)));
      }

      go(index) {
        const target = this.slides[Math.max(0, Math.min(this.slides.length - 1, index))];
        if (!target) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const left = target.offsetLeft - this.track.offsetLeft;
        const rtl = getComputedStyle(this.track).direction === 'rtl';
        this.track.scrollTo({ left: rtl ? -left : left, behavior: reduce ? 'auto' : 'smooth' });
      }

      sync() {
        const current = this.index();
        this.thumbs.forEach((thumb, index) => {
          const active = index === current;
          thumb.classList.toggle('is-active', active);
          if (active) thumb.setAttribute('aria-current', 'true');
          else thumb.removeAttribute('aria-current');
        });
        if (this.prev) this.prev.disabled = current === 0;
        if (this.next) this.next.disabled = current === this.slides.length - 1;
      }

      onVariant(event) {
        const { sectionId, variant } = event.detail || {};
        if (sectionId !== this.dataset.section || !variant || !variant.featured_media) return;
        const index = this.slides.findIndex((slide) => String(slide.dataset.mediaId) === String(variant.featured_media.id));
        if (index > -1) this.go(index);
      }
    }
  );
}
