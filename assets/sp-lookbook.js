/*
 * Lookbook photo side: <sp-lookbook-media> holds the photo or looping video of sp-lookbook.
 * The video is decoration (the heading carries the message), so it is hidden from screen readers
 * and stays paused for shoppers who prefer reduced motion.
 */
if (!customElements.get('sp-lookbook-media')) {
  customElements.define(
    'sp-lookbook-media',
    class extends HTMLElement {
      connectedCallback() {
        const video = this.querySelector('video');
        if (!video) return;
        video.setAttribute('aria-hidden', 'true');
        video.tabIndex = -1;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
      }
    }
  );
}
