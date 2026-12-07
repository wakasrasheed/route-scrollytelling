# Riverside Running Club — starter example

A fictional three-route, two-map guide for Route Scrollytelling. No real map data, business logos, third-party images or external map API are used. The distances, meeting times and locations are illustrative, not navigational advice.

## Run locally

Install VS Code and the separate Live Server extension using the [main README setup instructions](../../README.md#start-here--no-coding-experience-required). Open the **whole route-scrollytelling project root** in VS Code and open `examples/generic-demo/index.html` with Live Server. The example references `../../core/style.css` and `../../core/script.js`; it is not standalone. Do not open with `file://` because the engine fetches SVGs.

## What to edit

- `data/site-config.js`: title, map dimensions, route colors, labels, meeting details, legend, marker positions, animation timing and Resources.
- `assets/maps/riverside/background.svg`: original square schematic map (800 × 800).
- `assets/maps/woodland-park/background.svg`: original landscape schematic map (1000 × 750).
- `assets/routes/*/path.svg`: one continuous stroked path per route, with the same viewBox as the map. The first path coordinate is the starting point. The route SVG stroke color and the config color should match.
- `assets/markers/`, `assets/landmarks/`, `assets/site/`: original transparent SVG artwork.

A marker at coordinate (180, 280) on an 800 × 800 map has `left: "22.5%"` and `top: "35%"`. A width of 40 map units is `"5%"`. The right side of the map is intentionally quiet for title, meeting information and legend. The title icon reuses the route SVG with configured crop and scale.

The HTML shell is identical to the Portland example. Both examples use the same shared engine; no example-specific JavaScript or CSS is required. All demo assets are original schematic SVGs prepared for this example and licensed under the [MIT License](../../LICENSE), to the extent the maintainer holds the necessary rights. You may copy, modify and redistribute them subject to the license terms. See the [asset credits](../../ASSET_CREDITS.md) for details.


## Multiple maps

The example uses Riverside for Wednesday and Sunday and Woodland Park for Friday. Both maps belong to the same club and share the introduction, navigation and Resources page. Each map defines its own image, width, height, designWidth and legend. Each route selects its map with `mapId`; its SVG viewBox and percentage-based positions must match that map. For example, the Woodland trailhead is at (135, 525) on a 1000 × 750 map, so the marker is centered at `left: "13.5%"`, `top: "70%"`.

`site.introMapId` selects the opening map. `site.mapTransitionFraction: 0.1` reserves the first 10% of the incoming route's effective scroll progress when the map changes. It must be greater than 0 and less than 1 (default 0.1). The reserved interval has three equal phases:

1. Fade out the outgoing map and its visible contents.
2. Fade in the new background without its legend or route scene.
3. Fade in the new legend, then allow the route sequence to begin.

There is no overlap between maps or legends. Reverse scrolling reverses these phases exactly. All route timings (title, meeting, drawing, landmarks and exit) are normalized to the remaining chapter after the transition, so early markers cannot appear before the legend. Consecutive routes on the same map keep their original timing and legend.

NAVIGATE plays the same sequence automatically over 900 ms when switching maps. It freezes the actual visible route during the outgoing fade, jumps while the map is invisible, then reveals the new background and legend. The destination chapter is positioned just after its reserved map transition, with the route drawing at its start. Ordinary same-map jumps remain immediate; restarting a map-changing chapter on its already-visible map skips the reserved interval. Scrolling during the timed transition cancels it and restores scroll control. Reduced-motion mode switches instantly on navigation and at the end of the reserved interval when scrolling. Initial direct links to a map-changing route also skip the reserved interval.

The route array determines chapter order, not the order of the map array. A temporary Wednesday → Friday → Sunday reorder verified returning to Riverside after Woodland. The shipped order remains Wednesday → Sunday → Friday to demonstrate both shared-map and changed-map boundaries.

## Local preview verification

The sequential-transition update passed in-memory Chromium checks at 1440 × 900, 390 × 844, 844 × 390 and 320 × 568: forward/reverse scroll phases, no simultaneous map/legend visibility, mid-route menu jumps in both directions, frozen outgoing route drawing, same-map navigation, restarting a route and interruption by scrolling. Reduced motion and a temporary A → B → A configuration passed at mobile portrait. Rapid retargeting, Resources and Introduction navigation passed. Thirty sampled Portland route states matched the preceding engine. The Portland config, HTML, artwork, PDF and shared CSS are unchanged.

These checks embed the actual local code and assets; they do not verify live HTTP delivery, Safari, native browser history across real pages or physical-device behavior. A landscape map still occupies less vertical space on a portrait phone because the engine preserves aspect ratio rather than cropping it.

### Local test steps

1. Open the entire project root in VS Code and launch this example with Live Server.
2. Scroll through Wednesday and Sunday: Riverside and its legend should remain.
3. Scroll slowly into Friday: Riverside should disappear, then Woodland should fade in, then its legend should appear, followed by the route sequence. Reverse scroll to check the reverse sequence.
4. While Wednesday's route is partially drawn, select Friday in NAVIGATE. The outgoing scene should fade without advancing the route, followed by Woodland and its legend. The new route should be ready to begin drawing as you scroll.
5. While Friday's route is partially drawn, select Wednesday or Sunday. Repeat the check in the opposite direction. Jump between Wednesday and Sunday to verify that the map remains in place.
6. Check Resources, mobile portrait/landscape and reduced motion if available.
7. Reopen Portland to confirm it is unchanged.
