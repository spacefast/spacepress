// Match the shared navigation links to the current route after a router swap.
function syncActiveNav() {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  for (const link of document.querySelectorAll(".sp-nav a, .sp-mobile-drawer a")) {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) continue;
    let url;
    try {
      url = new URL(href, location.origin);
    } catch {
      continue;
    }
    if (url.origin !== location.origin) continue;
    const targetPath = url.pathname.replace(/\/+$/, "") || "/";
    const active = targetPath === "/" ? path === "/" : path === targetPath || path.startsWith(`${targetPath}/`);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

syncActiveNav();
window.addEventListener("popstate", syncActiveNav);
const region = document.querySelector("[data-wp-router-region='sp/main']");
if (region) {
  let path = location.pathname;
  const navigation = new MutationObserver(() => {
    if (location.pathname === path) return;
    path = location.pathname;
    syncActiveNav();
  });
  navigation.observe(region, { childList: true, subtree: true });
}
