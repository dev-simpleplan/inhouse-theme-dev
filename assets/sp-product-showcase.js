/*
 * Background of the product showcase: <sp-showcase-bg> holds the photo or looping video.
 * - With data-parallax it drifts the photo slower than the page while the section scrolls past, by setting --sp-ps-p
 *   (-1 when the section is below the screen, 0 in the middle, 1 above). Skipped for shoppers who prefer reduced motion.
 * - The video is decoration (the heading carries the message): hidden from screen readers and paused under reduced motion.
 */
if (!customElements.get('sp-showcase-bg')) {
  customElements.define(
    'sp-showcase-bg',
    class extends HTMLElement {
      connectedCallback() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const video = this.querySelector('video');
        if (video) {
          video.setAttribute('aria-hidden', 'true');
          video.tabIndex = -1;
          if (reduced) video.pause();
        }
        if (reduced || !this.hasAttribute('data-parallax')) return;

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
        const travel = window.innerHeight / 2 + rect.height / 2;
        const offset = (window.innerHeight / 2 - (rect.top + rect.height / 2)) / travel;
        this.style.setProperty('--sp-ps-p', Math.max(-1, Math.min(1, offset)).toFixed(3));
      }
    }
  );
}
