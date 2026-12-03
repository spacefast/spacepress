"use client";

import { Icon } from "./Icon";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const current = root.dataset.theme;
    const dark = current === "dark" ||
      (current !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("sd-theme", next);
    } catch {
      // Storage can be blocked; the choice then lasts for this page.
    }
  };

  return (
    <button type="button" className="sd-theme-toggle" onClick={toggle} aria-label="Switch between light and dark">
      <span className="sd-theme-sun">
        <Icon name="sun" size={16} />
      </span>
      <span className="sd-theme-moon">
        <Icon name="moon" size={16} />
      </span>
    </button>
  );
}

/**
 * The remembered theme, applied before the page paints so it doesn't flash. Serve it as a file
 * (`sp/public/`) and list its URL in the layout's `metadata.scripts`.
 */
export const themeScript =
  'try{var t=localStorage.getItem("sd-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}';
