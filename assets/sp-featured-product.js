/*
 * Pinned background of the featured product section: <sp-pin-bg> sits inside .sp-fp--pinned.
 * The photo is held on screen by CSS (position: sticky). This element only drifts the photo upward a little
 * while the section scrolls past, by setting --sp-fp-p (0 at the start, 1 at the end of the pinned stretch).
 * Does nothing for shoppers who prefer reduced motion.
 */
if (!customElements.get('sp-pin-bg')) {
  customElements.define(
    'sp-pin-bg',
    class extends HTMLElement {
      connectedCallback() {
        const section = this.closest('.sp-fp');
        if (!section || !section.classList.contains('sp-fp--pinned')) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        this.onScroll = () => {
          if (this.frame) return;
          this.frame = requestAnimationFrame(() => {
            this.frame = 0;
            this.update();
          });
        };
        this.observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            window.addEventListener('scroll', this.onScroll, { passive: true });
            window.addEventListener('resize', this.onScroll, { passive: true });
            this.update();
          } else {
            window.removeEventListener('scroll', this.onScroll);
            window.removeEventListener('resize', this.onScroll);
          }
        });
        this.observer.observe(this);
      }

      disconnectedCallback() {
        this.observer?.disconnect();
        window.removeEventListener('scroll', this.onScroll);
        window.removeEventListener('resize', this.onScroll);
        if (this.frame) cancelAnimationFrame(this.frame);
      }

      update() {
        const rect = this.getBoundingClientRect();
        const travel = rect.height - window.innerHeight;
        const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
        this.style.setProperty('--sp-fp-p', progress.toFixed(3));
      }
    }
  );
}
