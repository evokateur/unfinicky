# Unfinicky

A Chromium extension ginned up to uncouple PWAs from the browser that created them.

It sends ordinary clicks on external HTTP and HTTPS links in installed PWA windows to [Finicky](https://github.com/johnste/finicky) on macOS.  [Internal links](./content.js), modified clicks, and regular browser tabs[^2] keep their usual behavior.

[^2]: The extension checks the window's display mode before intercepting clicks. It only activates for standalone, minimal-ui, and window-controls-overlay modes, so you can continue using Brave, Vivaldi, and Chromium as regular browsers without Unfinicky interfering.

## Install

Install Finicky 4.1 or later and configure your routing rules. Then repeat these steps once per browser profile that hosts PWAs.

1. Open `brave://extensions`, `vivaldi://extensions`, or `chrome://extensions` (Chromium).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `unfinicky` directory[^3] containing `manifest.json`.
4. Reopen existing PWAs in their own windows. Allow the browser to open Finicky if prompted.

[^3]: Cloned repository root or otherwise.
