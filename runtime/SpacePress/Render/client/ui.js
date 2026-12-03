// Zero-React `@wordpress/interactivity` store for `@spacepress/ui` / `spacepress/ui` Server TSX primitives:
// Tabs, Disclosure, Modal, CopyButton, and ThemeToggle.
import { store, getContext, getElement, withScope } from "@wordpress/interactivity";

const copyTimers = new WeakMap();

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
};

const { actions } = store("spacepress/ui", {
  state: {
    get isTabSelected() {
      const ctx = getContext();
      const id = getElement().ref?.dataset.spTabId;
      return ctx.active === id ? "true" : "false";
    },
    get tabIndex() {
      const ctx = getContext();
      const id = getElement().ref?.dataset.spTabId;
      return ctx.active === id ? "0" : "-1";
    },
    get isTabHidden() {
      const ctx = getContext();
      const id = getElement().ref?.dataset.spTabPanel;
      return ctx.active !== id;
    },
    get disclosureExpanded() {
      return getContext().open ? "true" : "false";
    },
    get disclosureHidden() {
      return !getContext().open;
    },
    get modalExpanded() {
      return getContext().open ? "true" : "false";
    },
    get modalHidden() {
      return !getContext().open;
    },
    get copyLabel() {
      const ctx = getContext();
      return ctx.copied ? ctx.copiedLabel : ctx.label;
    },
    get isDarkAttr() {
      return getContext().theme === "dark" ? "true" : "false";
    },
    get themeLabel() {
      const ctx = getContext();
      return ctx.theme === "dark" ? ctx.darkLabel : ctx.lightLabel;
    },
  },
  actions: {
    selectTab() {
      const ctx = getContext();
      const id = getElement().ref?.dataset.spTabId;
      if (id !== undefined) ctx.active = id;
    },
    onTabKeyDown(event) {
      const current = getElement().ref;
      const list = current?.closest('[role="tablist"]');
      if (!list) return;
      const tabs = [...list.querySelectorAll('[role="tab"]')];
      const index = tabs.indexOf(current);
      if (index < 0 || !tabs.length) return;
      let next = -1;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      if (next < 0) return;
      event.preventDefault();
      const target = tabs[next];
      const id = target?.dataset.spTabId;
      if (id !== undefined) {
        getContext().active = id;
        target.focus();
      }
    },
    toggleDisclosure() {
      const ctx = getContext();
      ctx.open = !ctx.open;
    },
    openModal() {
      const ctx = getContext();
      ctx.open = true;
    },
    closeModal() {
      const ctx = getContext();
      ctx.open = false;
      const root = getElement().ref?.closest(".sp-modal");
      root?.querySelector(".sp-modal-trigger")?.focus();
    },
    onModalBackdropClick(event) {
      if (event.target === event.currentTarget) {
        actions.closeModal();
      }
    },
    onModalKeyDown(event) {
      const ctx = getContext();
      if (event.key === "Escape" && ctx.open) {
        actions.closeModal();
      }
    },
    async copy() {
      const ctx = getContext();
      const el = getElement().ref;
      const scope = withScope;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(ctx.text);
        } else {
          const area = document.createElement("textarea");
          area.value = ctx.text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        ctx.copied = true;
        if (el) {
          const prev = copyTimers.get(el);
          if (prev) clearTimeout(prev);
          const timer = setTimeout(
            scope(() => {
              getContext().copied = false;
            }),
            ctx.timeout || 2000,
          );
          copyTimers.set(el, timer);
        }
      } catch {
        ctx.copied = false;
      }
    },
    toggleTheme() {
      const ctx = getContext();
      const next = ctx.theme === "dark" ? "light" : "dark";
      ctx.theme = next;
      applyTheme(next);
      try {
        localStorage.setItem(ctx.storageKey || "sp-theme", next);
      } catch {
        // Ignore storage restrictions (private browsing, sandboxed iframes).
      }
    },
  },
  callbacks: {
    initTheme() {
      const ctx = getContext();
      let saved = null;
      try {
        saved = localStorage.getItem(ctx.storageKey || "sp-theme");
      } catch {
        saved = null;
      }
      if (saved === "light" || saved === "dark") {
        ctx.theme = saved;
      } else if (ctx.defaultTheme === "system") {
        ctx.theme = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ? "dark" : "light";
      } else {
        ctx.theme = ctx.defaultTheme === "dark" ? "dark" : "light";
      }
      applyTheme(ctx.theme);
    },
  },
});
