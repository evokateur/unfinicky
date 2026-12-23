const appWindow = matchMedia(
  "(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)"
);

// Experimental: treats every subdomain of the last two labels as internal.
// Naive about multi-part public suffixes such as co.uk.
function siteOf(hostname) {
  if (/^[\d.]+$/.test(hostname) || hostname.startsWith("[")) return hostname;
  return hostname.split(".").slice(-2).join(".");
}

window.addEventListener("click", (event) => {
  if (!appWindow.matches || !event.isTrusted || event.defaultPrevented) return;
  if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const link = event.composedPath().find(node => node instanceof HTMLAnchorElement);
  if (!link || link.hasAttribute("download")) return;
  if (link.protocol !== "https:" && link.protocol !== "http:") return;
  if (siteOf(link.hostname) === siteOf(location.hostname)) return;

  // Handle the click before the app's router can open a second window.
  event.preventDefault();
  event.stopImmediatePropagation();
  location.assign("finicky://open/" + btoa(link.href));
}, { capture: true });
