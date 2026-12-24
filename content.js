const appWindow = matchMedia(
  "(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)"
);

// A link opens a new browsing context unless it targets this window or one of its ancestors.
function opensNewContext(link) {
  const target = (link.target || document.querySelector("base[target]")?.target || "").toLowerCase();
  return !["", "_self", "_parent", "_top"].includes(target);
}

// The page's manifest approximates the scope the browser stored at install.
// Until it loads, or without one, the page's origin stands in.
let appScope = null;

function within(url, scope) {
  return url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
}

function scopeFrom(manifest, manifestUrl) {
  const documentUrl = new URL(location.href);
  let start = documentUrl;
  if (typeof manifest.start_url === "string") {
    const declared = new URL(manifest.start_url, manifestUrl);
    if (declared.origin === documentUrl.origin) start = declared;
  }
  const fallback = new URL(".", start);
  if (typeof manifest.scope !== "string") return fallback;
  const declared = new URL(manifest.scope, manifestUrl);
  return within(start, declared) ? declared : fallback;
}

async function loadAppScope() {
  const link = document.querySelector('link[rel~="manifest"]');
  if (!link?.href) return;
  try {
    const response = await fetch(link.href, { credentials: "omit" });
    if (response.ok) appScope = scopeFrom(await response.json(), new URL(link.href));
  } catch {
    // Keep the origin fallback.
  }
}

if (appWindow.matches) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAppScope, { once: true });
  } else {
    loadAppScope();
  }
}

function inAppScope(url) {
  return appScope ? within(url, appScope) : url.origin === location.origin;
}

window.addEventListener("click", (event) => {
  if (!appWindow.matches || !event.isTrusted || event.defaultPrevented) return;
  if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const link = event.composedPath().find(node => node instanceof HTMLAnchorElement);
  if (!link || link.hasAttribute("download")) return;
  if (link.protocol !== "https:" && link.protocol !== "http:") return;

  // The browser keeps same-window navigations in the app window and opens in-scope
  // new windows as app windows. Only the remainder would land in a regular browser tab.
  if (!opensNewContext(link) || inAppScope(new URL(link.href))) return;

  // Handle the click before the app's router can open a second window.
  event.preventDefault();
  event.stopImmediatePropagation();
  location.assign("finicky://open/" + btoa(link.href));
}, { capture: true });
