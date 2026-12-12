// Article positions come from the document. Scrolling only paints the scenery and progress line.
class Journey extends HTMLElement {
  connectedCallback() {
    this.chapters = [...this.querySelectorAll(".journey-chapter")];
    this.links = [...this.querySelectorAll(".journey-route a")];
    this.launch = this.chapters.findIndex((chapter) => chapter.id === "jobs");
    this.active = -1;
    this.progress = -1;
    this.addEventListener("click", this.keepFocus);
    window.addEventListener("scroll", this.schedule, { passive: true });
    window.addEventListener("resize", this.schedule);
    this.schedule();
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.keepFocus);
    window.removeEventListener("scroll", this.schedule);
    window.removeEventListener("resize", this.schedule);
    cancelAnimationFrame(this.frame);
    this.frame = null;
  }

  keepFocus = (event) => {
    if (event.detail === 0 && this.links.includes(event.target)) {
      requestAnimationFrame(() => event.target.focus({ preventScroll: true }));
    }
  };

  schedule = () => {
    this.frame ??= requestAnimationFrame(this.draw);
  };

  draw = () => {
    this.frame = null;
    const last = this.chapters.length - 1;
    const center = (chapter) => {
      const rect = chapter.getBoundingClientRect();
      return rect.top + rect.height / 2;
    };
    const middle = innerHeight / 2;
    const centers = this.chapters.map(center);
    const next = centers.findIndex((y) => y > middle);
    const progress = next < 0 ? last : next === 0 ? 0 :
      next - 1 + (middle - centers[next - 1]) / (centers[next] - centers[next - 1]);
    if (progress === this.progress) return;
    this.progress = progress;

    const active = Math.round(progress);
    if (this.active !== active) {
      this.active = active;
      this.links.forEach((link, i) => {
        if (i === active) link.setAttribute("aria-current", "step");
        else link.removeAttribute("aria-current");
      });
    }
    this.style.setProperty("--travel", progress);
    this.style.setProperty("--fraction", progress / last);
    this.style.setProperty("--ascent", Math.max(0, Math.min(1, progress - this.launch)));
  };
}

if (!customElements.get("sp-journey")) customElements.define("sp-journey", Journey);
