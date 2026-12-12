// Scroll the document normally. Only the scenery and the current caption move
// inside the sticky viewport. Short screens and reduced motion use the articles as-is.
class Journey extends HTMLElement {
  connectedCallback() {
    this.stage = this.querySelector(".journey-stage");
    this.chapters = [...this.querySelectorAll(".journey-chapter")];
    this.links = [...this.querySelectorAll(".journey-route a")];
    this.motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 590px)");
    this.motion.addEventListener("change", this.layout);
    this.addEventListener("click", this.keepFocus);
    window.addEventListener("scroll", this.schedule, { passive: true });
    window.addEventListener("resize", this.schedule);
    this.layout();
  }

  disconnectedCallback() {
    this.motion.removeEventListener("change", this.layout);
    this.removeEventListener("click", this.keepFocus);
    window.removeEventListener("scroll", this.schedule);
    window.removeEventListener("resize", this.schedule);
    cancelAnimationFrame(this.frame);
    this.frame = null;
    this.restoreArticles();
  }

  // Fragment navigation moves keyboard focus to the scroll marker by default.
  keepFocus = (event) => {
    if (event.detail === 0 && this.links.includes(event.target)) {
      requestAnimationFrame(() => event.target.focus({ preventScroll: true }));
    }
  };

  restoreArticles() {
    this.removeAttribute("data-moving");
    this.querySelectorAll(".journey-stop").forEach((stop, i) => {
      this.chapters[i].id = stop.id;
      stop.remove();
    });
  }

  layout = (change) => {
    // Resizing or requesting less motion can replace a full-screen chapter
    // with an article. Keep the current passage in view during that change.
    const reading = change && this.reading;
    this.restoreArticles();
    if (!this.motion.matches || !CSS.supports("height", "100svh")) {
      reading?.scrollIntoView({ block: "center", behavior: "instant" });
      this.schedule();
      return;
    }
    this.setAttribute("data-moving", "");
    this.style.setProperty("--chapters", this.chapters.length);
    // Keep fragment links and back/forward navigation tied to document positions.
    this.chapters.forEach((chapter, i) => {
      const stop = document.createElement("span");
      stop.className = "journey-stop";
      stop.id = chapter.id;
      chapter.removeAttribute("id");
      stop.style.top = `${100 * i}svh`;
      this.append(stop);
      if (chapter === reading) stop.scrollIntoView({ behavior: "instant" });
    });
    this.launch = this.links.findIndex((link) => link.hash === "#apps");
    this.active = -1;
    this.progress = -1;
    this.draw();
  };

  schedule = () => {
    this.frame ??= requestAnimationFrame(this.draw);
  };

  draw = () => {
    this.frame = null;
    const { top, height } = this.getBoundingClientRect();
    const inView = top <= innerHeight / 2 && top + height > innerHeight / 2;
    if (!this.hasAttribute("data-moving")) {
      this.reading = inView ? document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest(".journey-chapter") : null;
      return;
    }
    const last = this.chapters.length - 1;
    const progress = Math.max(0, Math.min(last, -top * this.chapters.length / height));
    const active = Math.round(progress);
    this.reading = inView ? this.chapters[active] : null;
    if (progress === this.progress) return;
    this.progress = progress;
    if (this.active !== active) {
      this.active = active;
      this.links.forEach((link, i) => {
        if (i === active) link.setAttribute("aria-current", "step");
        else link.removeAttribute("aria-current");
        this.chapters[i].toggleAttribute("data-current", i === active);
      });
    }
    const style = this.stage.style;
    style.setProperty("--travel", progress);
    style.setProperty("--fraction", progress / last);
    // The rocket leaves the ridge between the app and agent chapters.
    style.setProperty("--ascent", Math.max(0, Math.min(1, progress - this.launch)));
    this.chapters.forEach((chapter, i) => {
      const distance = Math.min(1, Math.max(-1, i - progress));
      chapter.style.setProperty("--offset", distance);
      chapter.style.setProperty("--away", Math.abs(distance));
    });
  };
}

if (!customElements.get("sp-journey")) customElements.define("sp-journey", Journey);
