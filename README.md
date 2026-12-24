# Unfinicky

A Chromium extension for macOS that uncouples PWAs from the browser that created them by sending (ordinary) clicks on links that would open in a browser to [Finicky](https://github.com/johnste/finicky). Links that open in the PWA, modified clicks, and links in regular browser tabs are unaffected.

## Install

Requires Finicky 4.1 or later. Repeat these steps for each browser profile that hosts PWAs.

1. Open `brave://extensions`, `vivaldi://extensions`, or `chrome://extensions` (Chromium).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `unfinicky` directory containing `manifest.json`.
4. Reopen existing PWAs in their own windows. Allow the browser to open Finicky if prompted.
