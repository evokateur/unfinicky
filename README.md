# Unfinicky

Unfinicky is a Chromium extension for macOS that uncouples progressive web apps (PWAs) from the browser that installed them.

Links that stay in the app work as usual. When a link would open a regular browser tab or window, Unfinicky sends it to [Finicky](https://github.com/johnste/finicky). Finicky opens it in your configured default browser unless a routing rule selects another one.

## Which links go to Finicky?

For ordinary clicks on HTTP and HTTPS links in a PWA, Unfinicky checks where the link opens and whether its destination falls within the app's scope.

| Where the link opens | What Unfinicky does |
| --- | --- |
| In the current window, even on another site | Leaves navigation to the app |
| In a new tab or window, within the app's scope | Leaves navigation to the app |
| In a new tab or window, outside the app's scope | Sends the link to Finicky |

For example, following a link from Bandcamp to an artist's subdomain in the same window keeps you in the Bandcamp app. If the artist links to an external store in a new tab, Finicky chooses the browser.

Unfinicky [estimates the app's scope](./content.js) from the current page's web app manifest. Until it loads, or if it's unavailable, Unfinicky uses the page's origin. This estimate can differ from the scope the browser recorded when you installed the app.

Unfinicky only intercepts clicks in `standalone`, `minimal-ui`, and `window-controls-overlay` display modes. Regular browser tabs, modified clicks, and links marked for download keep their usual behavior. Scripts that open windows without a link click bypass Unfinicky.

## Install

Install Finicky 4.1 or later and configure your routing rules. Then repeat these steps once per browser profile that hosts PWAs.

1. Open `brave://extensions`, `vivaldi://extensions`, or `chrome://extensions` (Chromium).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `unfinicky` directory containing `manifest.json`.
4. Reopen existing PWAs in their own windows. Allow the browser to open Finicky if prompted.
