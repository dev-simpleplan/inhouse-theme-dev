/*
 * Endless horizontal strip. Markup:
 *   <sp-marquee style="--sp-marquee-duration: 40s">
 *     <div class="sp-marquee__track">
 *       <ul class="sp-marquee__group">…items…</ul>
 *       <ul class="sp-marquee__group" aria-hidden="true">…the same items…</ul>
 *     </div>
 *   </sp-marquee>
 * The script repeats the items in both groups until one group is wider than the strip, so there is
 * never an empty gap. The CSS animation moves the track by exactly one group.
 */
if (!customElements.get('sp-marquee')) {
  customElements.define(
    'sp-marquee',
    class extends HTMLElement {
      connectedCallback() {
        this.groups = [...this.querySelectorAll('.sp-marquee__group')];
        if (this.groups.length < 2) return;
        this.originals = [...this.groups[0].children].map((node) => node.cloneNode(true));
        if (!this.originals.length) return;
        this.fill();
        this.observer = new ResizeObserver(() => this.fill());
        this.observer.observe(this);
        this.addEventListener('load', () => this.fill(), { capture: true });
      }

      disconnectedCallback() {
        this.observer?.disconnect();
      }

      fill() {
        const [first, second] = this.groups;
        // Reset to the original items, then add copies until the group is wider than the strip
        first.replaceChildren(...this.originals.map((node) => node.cloneNode(true)));
        let guard = 0;
        while (first.scrollWidth < this.clientWidth && guard < 20) {
          this.originals.forEach((node) => first.append(node.cloneNode(true)));
          guard += 1;
        }
        second.replaceChildren(...[...first.children].map((node) => node.cloneNode(true)));
        second.querySelectorAll('a, button').forEach((node) => node.setAttribute('tabindex', '-1'));
      }
    }
  );
}
