# Contributing to Route Scrollytelling

Thanks for exploring the project. Contributions can be as small as clarifying a comment, improving a guide or reporting an accessibility problem. You do not need to understand the entire engine to help.

## Start here

- [README](README.md): project overview and live examples.
- [Customization](docs/CUSTOMIZATION.md): build your own guide without changing the engine.
- [Annotated Riverside configuration](examples/generic-demo/data/site-config.js): a working fictional starter with three routes and two maps.
- [Architecture](docs/ARCHITECTURE.md): how the shared code works.

## Make a change locally

Fork the repository on GitHub, clone your fork and create a branch for your change. Open the folder in VS Code and use Live Server or the HTTP server described in the README. Test both example pages. Keep changes narrowly scoped; for example, separate a documentation change from a CSS refactor.

If you are customizing a guide for your own organization, start from the generic example rather than editing Portland-specific artwork. You can reuse the engine without contributing your organization's private content or branding upstream.

## Project design principles

- Keep the engine independent of a particular club, map, route or day of the week.
- Prefer configuration over hard-coded route-specific logic. Avoid introducing configuration settings that do not solve a clear need.
- Preserve independent placement and timing for each route, even when image files are shared.
- Keep SVG drawing direction and alignment in the SVG artwork. Preserve the shared normalized timeline for manual and automatic playback.
- Use descriptive names and comments that explain units, assumptions and non-obvious decisions. Avoid comments that merely repeat syntax.
- Keep the project lightweight; discuss new dependencies or architectural changes before introducing them.
- Preserve keyboard access, accessible text and reduced-motion behavior.

## Test before proposing changes

Follow [Local testing](docs/LOCAL-TESTING.md). For behavioral changes, exercise every route in both examples, including map switches, Play/Pause/Replay, manual takeover, reverse scrolling, Explore navigation, direct links, desktop hover and mobile touch. Check the browser console for unexpected errors and verify keyboard operation and reduced motion. Mention any devices or cases you could not test.

For comment-only changes, check that the executable statements, configuration values and CSS declaration order are unchanged. HTML comments should not be placed inside text content that the engine reads or modifies.

## Open a pull request or report a bug

Explain the problem, what you changed, why you chose that approach and how you tested it. Include screenshots for visual changes and reproduction steps for bugs (browser/device, example, route, expected and actual behavior). Avoid unrelated formatting changes. Report unresolved behavior rather than claiming it has been tested.

## Licensing and assets

Read [LICENSE](LICENSE) and [ASSET_CREDITS.md](ASSET_CREDITS.md). The MIT software license does not automatically apply to all example artwork, logos or maps. Only contribute material you have the right to distribute, and record necessary attribution and restrictions. Do not assume permission for website display also permits repository redistribution.
