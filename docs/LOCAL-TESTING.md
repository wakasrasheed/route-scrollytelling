# Local testing and release checklist

Open the repository root in VS Code and launch `examples/generic-demo/index.html` or `examples/portland-frontrunners/index.html` using Live Server. Do not use `file://`. See the [README](../README.md) for installation instructions. On an iPhone connected to the same Wi-Fi, replace `127.0.0.1` in the Live Server URL with the computer's local IP address.

## Both examples

- [ ] Opening map and Explore menu fade in; branding, route icons and compact schedules are correct.
- [ ] Explore and playback buttons and captions stay aligned to the active map corners when the viewport resizes, rotates or switches maps; About this Guide underlines only the label.
- [ ] Every route starts automatic playback when selected, with the configured map, legend and route details.
- [ ] Pause, map click/tap and scroll/swipe each enable manual exploration and show the correct temporary guidance.
- [ ] Play resumes from the current position with one click/tap; repeat the transition several times.
- [ ] Reverse scrolling works; completed route stays visible; Replay starts from the beginning with one click/tap.
- [ ] Instructions fade smoothly, including rapid switches, without interfering with playback.
- [ ] Both corner hints appear at route start; on desktop, hover and keyboard focus show the current button action. Playback notifications take priority; narrow screens keep both hints separate.
- [ ] Hamburger button returns to Explore; selecting another route starts it from the beginning.
- [ ] Linked landmarks use native cursor and open the correct new tab with no permanent link icon; desktop hover/focus should show a matching control-style caption with an embedded external-link symbol near the artwork’s upper-right corner, with no native tooltip. On touch, tap opens directly without an icon or caption. Swiping/wheeling over the link still takes over. Invisible and inactive links cannot be clicked or tabbed to. Legend icons remain unlinked.
- [ ] Optional route groups begin collapsed, animate smoothly, close one another, and reset when Explore returns. Check the single-route Tuesday group. Thumbnails on the same map retain shared geographic scale, position and stroke; cards align even when labels wrap. Portland Saturday thumbnails use the 4-mile path as a light-gray reference; Tuesday and generic demo are unchanged.
- [ ] Pin entrances smoothly fade in enlarged (no mid-fade size jump), settle with the tip fixed, reset on Replay, and do not repeat on reverse scroll. Check on both laptop and phone, including a fresh uncached load. Reduced motion disables entrance animation.
- [ ] About expands/collapses smoothly; links work; optional PDF appears only if configured.
- [ ] Direct route links, browser Back/Forward, keyboard focus, Escape and reduced motion behave as intended.
- [ ] Test desktop and real mobile portrait/landscape, checking labels, route alignment and legibility; inspect the console for errors.

## Example-specific checks

- Portland: all five routes, directions, meeting details, markers, legend and PDF download are correct.
- [ ] Check the Portland map credit on the menu, in About this Guide and during playback. Open the credit link from the menu and About panel. Download the PDF and verify that the printed copyright URL is legible and clickable.
- Riverside: Wednesday/Sunday share Riverside; Friday uses Woodland Park; selecting Friday and returning to Explore crossfades correctly. Test repeated selections and reverse scrolling. No PDF link should appear.

## Release checks

Test a clean extracted copy, with no cached assets or local dependencies. Confirm the starter example can be copied and customized using [the beginner guide](CUSTOMIZATION.md). Review the exact Git diff before committing, including removed files, links, license and [asset credits](../ASSET_CREDITS.md). Do not publish assets without necessary rights; preserve provider attribution and retain permission records privately. After pushing, check GitHub Actions and both live example URLs.

Automated syntax and asset checks are useful but are not a substitute for real browser and physical-device testing.
