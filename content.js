const appWindow = matchMedia(
  "(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)"
);

function withoutWww(hostname) {
  return hostname.replace(/^www\./, "");
}

window.addEventListener("click", (event) => {
  if (!appWindow.matches || !event.isTrusted || event.defaultPrevented) return;
  if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const link = event.composedPath().find(node => node instanceof HTMLAnchorElement);
  if (!link || link.hasAttribute("download")) return;
  if (link.protocol !== "https:" && link.protocol !== "http:") return;
  if (withoutWww(link.hostname) === withoutWww(location.hostname)) return;

  // Handle the click before the app's router can open a second window.
  event.preventDefault();
  event.stopImmediatePropagation();
  location.assign("finicky://open/" + btoa(link.href));
}, { capture: true });
