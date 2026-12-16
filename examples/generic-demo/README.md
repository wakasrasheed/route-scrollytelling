# Riverside Running Club — starter example

A fictional three-route, two-map guide for Route Scrollytelling. No real map data, business logos, third-party images or external map API are used. The distances, meeting times and locations are illustrative, not navigational advice.

## Run locally

Install VS Code and the separate Live Server extension using the [main README setup instructions](../../README.md#start-here--no-coding-experience-required). Open the **whole route-scrollytelling project root** in VS Code and open `examples/generic-demo/index.html` with Live Server. The example references `../../core/style.css` and `../../core/script.js`; it is not standalone. Do not open with `file://` because the engine fetches SVGs.

## What to edit

- `data/site-config.js`: title, map dimensions, route colors, labels, meeting details, legend, marker positions, animation timing and About content.
- `assets/maps/riverside/background.svg`: original square schematic map (800 × 800).
- `assets/maps/woodland-park/background.svg`: original landscape schematic map (1000 × 750).
- `assets/routes/*/path.svg`: one continuous stroked path per route, with the same viewBox as the map. The first path coordinate is the starting point. The route SVG stroke color and the config color should match.
- `assets/markers/`, `assets/landmarks/`, `assets/site/`: original transparent SVG artwork.

A marker at coordinate (180, 280) on an 800 × 800 map has `left: "22.5%"` and `top: "35%"`. A width of 40 map units is `"5%"`. The right side of the map is intentionally quiet for title, meeting information and legend. The title icon reuses the route SVG with configured crop and scale.

The HTML shell is shared in structure with the Portland example. Both examples use the same shared engine; no example-specific JavaScript or CSS is required. All demo assets are original schematic SVGs prepared for this example and licensed under the [MIT License](../../LICENSE), to the extent the maintainer holds the necessary rights. You may copy, modify and redistribute them subject to the license terms. See the [asset credits](../../ASSET_CREDITS.md) for details.


## Multiple maps

Wednesday and Sunday use Riverside; Friday uses Woodland Park. `site.introMapId` selects the map behind Explore. Each route selects its map with `mapId`; its SVG viewBox and marker positions must match that map. Choosing Friday crossfades to Woodland before playback starts. Returning to Explore restores Riverside. Reverse scrolling changes only the active route, not the map.

The route array controls the order of the menu, not an automatic sequence of routes. Each route is independent. The single Play/Pause/Replay button and temporary scroll/swipe guidance work in both maps. A landscape map occupies less vertical space on a portrait phone because the engine preserves its aspect ratio.

## Local testing

Follow the [shared local testing checklist](../../docs/LOCAL-TESTING.md), especially the multiple-map and playback checks. The demo has About text and a GitHub link, but no configured PDF, so the footer omits the PDF link.
