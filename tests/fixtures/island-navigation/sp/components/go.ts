export const go = (href: string) => {
  if (document.dispatchEvent(new CustomEvent("sp:navigate", { cancelable: true, detail: { href } }))) window.location.assign(href);
};
