# Local testing and release checklist

This guide applies to the shared engine, the Riverside starter example and the Portland showcase (if available in your local copy). It does not authorize publishing the Portland assets. See [asset credits](../ASSET_CREDITS.md).

## Run locally

Install VS Code and the separate Live Server extension using the [README setup instructions](../README.md#start-here--no-coding-experience-required). Open the entire project root in VS Code, then right-click `examples/generic-demo/index.html` and select **Open with Live Server**. If you have the Portland example locally, open `examples/portland-frontrunners/index.html` the same way. Do not use `file://` or serve only the example folder. For setup instructions see the [README](../README.md).

## Starter example checks

- [ ] Introduction displays the correct title, logo and opening map.
- [ ] Wednesday and Sunday draw in the correct direction and keep the same map and legend.
- [ ] Friday transitions to Woodland: Riverside disappears completely, then Woodland appears, then its legend, then the route sequence.
- [ ] Reverse scrolling reverses the map and route transitions.
- [ ] While Wednesday is partially drawn, select Friday from NAVIGATE; the outgoing scene freezes and fades out, the new map and legend appear automatically, and the new route is ready to begin.
- [ ] Repeat in the opposite direction. Jump between Wednesday and Sunday without a map switch.
- [ ] Scroll during an automatic map transition; scroll control resumes.
- [ ] Reload a direct chapter link (e.g. `#friday-woodland`); the correct map and chapter are shown.
- [ ] Resources content and links work.
- [ ] On a real phone, check portrait and landscape, legibility and alignment. Landscape maps are intentionally shorter on portrait screens.
- [ ] Use Tab, Enter and Escape to open, navigate and close the menu. Check focus and Resources links.
- [ ] Enable reduced motion in system settings and verify that transitions do not animate.
- [ ] Check the developer console for unexpected errors and warnings.

## Portland regression checks

- [ ] Introduction and all five routes appear as before.
- [ ] Route colors, start points, directions, landmarks, meeting details and legend are correct.
- [ ] NAVIGATE and Resources work, including PDF download and external links.
- [ ] Mobile and keyboard checks pass.

## Clean installation test before release

Prepare a separate clean copy of the intended public release containing only files approved for distribution. Do not use your existing working folder as proof of a clean installation. Confirm the generic example runs using only the files in the clean copy, with no Portland assets, no previous cached files and no untracked local dependencies. Repeat the starter checklist. Follow the customization guide from that clean copy, including its one-route configuration, and verify that a new example works without editing the core.

Before publishing, review the license, asset credits, README links and all files that would be committed. Git ignore rules are not a security boundary and do not remove tracked files or history. Review asset-specific rights and limitations in [ASSET_CREDITS.md](../ASSET_CREDITS.md) before distributing any example. A separate distribution may contain only the engine, documentation and cleared starter example.

## Development verification to date

The Phase 1 restructure preserved all 19 Portland assets/PDF files byte-for-byte and matched 21 sampled screenshots in in-memory Chromium. The sequential-transition update passed in-memory checks at desktop and three mobile viewport sizes, including cross-map navigation, reverse scroll, same-map jumps, reduced motion and a temporary return-to-previous-map configuration. Thirty sampled Portland route states matched the preceding engine. The maintainer reported that the restructured Portland and generic examples worked locally and that the revised transition was much better.

These development checks do not establish full cross-browser, physical-device, native download or real HTTP behavior for every new update. Clean installation and release-specific checks above are still required. Earlier Portland-only checks are not a substitute for testing the final release.
