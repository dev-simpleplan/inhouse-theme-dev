if (!customElements.get('sp-hero')) {
  customElements.define(
    'sp-hero',
    class extends HTMLElement {
      connectedCallback() {
        this.abort = new AbortController();
        const { signal } = this.abort;

        this.video = this.querySelector('video');
        this.slides = this.querySelector('[data-sp-slides]');
        this.dots = [...this.querySelectorAll('[data-sp-dot]')];
        this.button = this.querySelector('[data-sp-toggle]');
        this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.playing = true;

        if (this.video) this.setupVideo();
        if (this.slides) this.setupSlider(signal);

        this.button?.addEventListener('click', () => this.setPlaying(!this.playing), { signal });
      }

      disconnectedCallback() {
        this.abort?.abort();
        clearInterval(this.timer);
      }

      setupVideo() {
        this.video.playsInline = true;
        // The video is decoration; the text next to it carries the message
        this.video.setAttribute('aria-hidden', 'true');
        this.video.tabIndex = -1;
        // Visitors who asked for less motion see the poster until they press play
        if (this.reduced.matches) this.setPlaying(false);
      }

      setupSlider(signal) {
        const slides = [...this.slides.querySelectorAll('[data-sp-slide]')];
        let frame;

        this.slides.addEventListener(
          'scroll',
          () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => this.markActive());
          },
          { signal, passive: true }
        );

        this.dots.forEach((dot, index) =>
          dot.addEventListener('click', () => this.goTo(index), { signal })
        );

        // Open the slide of the block selected in the theme editor
        this.addEventListener(
          'shopify:block:select',
          (event) => {
            const slide = event.target.closest('[data-sp-slide]');
            if (slide) this.goTo(slides.indexOf(slide), false);
          },
          { signal }
        );

        // Stop moving while someone is reading or pointing at the slider
        const pause = () => (this.hovering = true);
        const resume = () => (this.hovering = false);
        this.slides.addEventListener('pointerenter', pause, { signal });
        this.slides.addEventListener('pointerleave', resume, { signal });
        this.slides.addEventListener('focusin', pause, { signal });
        this.slides.addEventListener('focusout', resume, { signal });

        this.markActive();
        if (this.dataset.autoplay === 'true' && !this.reduced.matches) this.startTimer();
        else if (this.dataset.autoplay === 'true') this.setPlaying(false);
      }

      startTimer() {
        clearInterval(this.timer);
        const seconds = Number(this.dataset.interval) || 5;
        this.timer = setInterval(() => {
          if (this.hovering || document.hidden || !this.playing) return;
          const count = this.dots.length;
          this.goTo((this.current + 1) % count);
        }, seconds * 1000);
      }

      goTo(index, smooth = true) {
        const slide = this.slides.children[index];
        if (!slide) return;
        this.slides.scrollTo({ left: slide.offsetLeft - this.slides.offsetLeft, behavior: smooth && !this.reduced.matches ? 'smooth' : 'auto' });
      }

      markActive() {
        this.current = Math.round(this.slides.scrollLeft / this.slides.clientWidth) || 0;
        this.dots.forEach((dot, index) => {
          if (index === this.current) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      }

      setPlaying(playing) {
        this.playing = playing;
        if (this.video) {
          if (playing) this.video.play().catch(() => {});
          else this.video.pause();
        }
        this.button?.setAttribute('aria-pressed', String(!playing));
      }
    }
  );
}
