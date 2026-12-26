# How Route Scrollytelling works

This is a reading guide for developers and curious customizers. If you simply want to make your own guide, start with [Customization](CUSTOMIZATION.md) and the annotated [Riverside configuration](../examples/generic-demo/data/site-config.js). No build process, framework or package installation is required.

## 1. Where to start

| File | Responsibility | Who normally edits it? |
| --- | --- | --- |
| `examples/generic-demo/data/site-config.js` | Site identity, maps, assets, routes, layout and timing | Guide authors |
| `examples/generic-demo/index.html` | HTML shell and control containers | Authors changing fixed interface wording; maintainers |
| `core/style.css` | Shared layout, responsive sizing, visual states and transitions | Maintainers |
| `core/script.js` | Validation, DOM creation, SVG drawing, playback and navigation | Maintainers |
| `examples/*/assets/` | Local map and illustration files | Guide authors |

The Portland example uses the same engine, with its own configuration and artwork. Paths in a configuration are relative to the example's HTML page, not the configuration file. Use an HTTP server rather than opening the HTML as a `file://` URL, because the engine fetches SVGs.

## 2. Initialization and data flow

```text
index.html
  loads site-config.js -> window.ROUTE_GUIDES_CONFIG
  loads core/script.js
    validate configuration
    createMap() for each map
    createRoute() for each route -> loadRouteSVG() asynchronously
    initializeResources() and initializeNavigation()
    attach control, input and history listeners
    reveal landing map and followHash()
```

The shared stylesheet applies throughout this process. The engine builds the DOM once and keeps references to the generated elements; playback updates their styles rather than rebuilding them each frame. The initial map is decoded before showing the landing menu, with a timeout so a failed image does not block navigation indefinitely.

`validateRouteDefinitions()` checks map and route IDs, map dimensions, route paths, element positions and normalized timing intervals. It does not validate every possible field. Missing assets are separately reported as warnings. Consult the browser console and [configuration reference](CONFIGURATION.md) when troubleshooting.

## 3. Maps, scenes and coordinates

Each map has a `.map-canvas`, a background image and an optional legend. CSS fits the canvas inside the viewport, preserving its configured aspect ratio. Route SVGs must use the same coordinate extent as their background map. Alignment belongs in the source artwork, not in arbitrary path offsets. The shared Explore and playback controls use the active canvas bounds relative to the stage; map changes, viewport resizing and ResizeObserver updates maintain their position. Their notices are limited to the available map width, moving below the buttons when the map is narrow.

Each route has a visual `.route-scene` on its map and a separate scroll section containing accessible descriptions. Its title, meeting details, SVG and landmark layers belong to that scene. Routes may reference the same asset or map, but they never share mutable placement or animation state.

The `mapElements` registry holds canvas, background and legend references by map ID. `routeRecords` stores each route definition with its DOM references. `routeAnimations` stores measured SVG paths by route ID.

Position percentages refer to the map canvas, not the browser window. A center anchor uses a translation of half the element's own width and height; a top-left anchor does not. A bottom-center anchor translates by half the width and the full height, supporting location pins. `zIndex` controls stacking. CSS custom properties in title/meeting layout objects override defaults for that route. `designWidth` is an overlay sizing reference, not a route coordinate transformation.

## 4. One timeline, two ways to control it

The engine uses an overall progress value `p` between 0 and 1. Both manual and automatic playback reach `render()`, which calls `updateRoute()`.

For example, Riverside's Wednesday route draws from 0.36 to 0.86. Its drawing progress is `clamp((p - 0.36) / (0.86 - 0.36))`. At overall progress 0.61 the stroke is halfway drawn. A landmark with a drawing-relative fade from 0.16 to 0.22 becomes fully visible at overall progress 0.47 (0.36 + 0.22 × 0.50). A section-relative fade instead uses overall progress directly.

| Overall progress | Drawing progress | Meaning |
| --- | --- | --- |
| 0.00 | 0% | Route begins |
| 0.36 | 0% | Stroke starts |
| 0.61 | 50% | Half the stroke is drawn |
| 0.86 | 100% | Stroke finishes |
| 1.00 | 100% | Completed scene remains visible |

`loadRouteSVG()` measures each path with `getTotalLength()`. A dash and offset equal to that length hide the stroke initially; `setRouteProgress()` reduces the offset as drawing proceeds. If the SVG contains multiple paths they advance together, not sequentially. Start point and drawing direction are properties of the SVG geometry.

Manual mode maps `window.scrollY / scrollRange()` to overall progress. Auto mode uses `requestAnimationFrame`, with an optional per-route `autoplayDuration` in seconds (default 10). `advanceAuto()` maps configured drawing boundaries onto roughly 15–90% of autoplay time for ordinary intervals, then converts back to the original timeline. Thus a drawing-relative landmark still appears at the same fraction of the stroke in either mode. Frame stalls can extend elapsed playback time. `syncScroll()` keeps native scroll position aligned for takeover. Reverse scrolling recomputes visibility instead of trying to undo prior animations.

## 5. Playback and navigation state

| State | Meaning | Typical next state |
| --- | --- | --- |
| `home` | Explore menu open | `loading` after route selection |
| `loading` | Waiting for SVG, background and transition | `auto` (or completed with reduced motion) |
| `auto` | Frame loop drives progress | `manual` on takeover; `complete` at end |
| `manual` | Native scrolling drives progress | `auto` on Play; `complete` at end |
| `complete` | Final scene stays visible | `manual` on reverse scroll; `auto` on Replay |

Explore or Escape returns to home from an active route. `selectRoute()` resets progress and increments a generation token; if another route is chosen before loading finishes, the older selection cannot start playback. `clearRoute()` cancels playback and hides all route scenes. `setMap()` selects the canvas and legend. The URL fragment identifies a route or the landing view; `followHash()` supports direct links and browser history.

The control button derives its icon and accessible action label from state. Clicks on controls are not map takeover; wheel, touch movement, map click and supported scrolling keys can switch auto to manual. Native scroll events generated by autoplay are ignored by the manual handler. `showHint()` and the hover helpers manage independent notification timers; these do not affect the route timeline.

## 6. CSS and accessibility

Read the numbered layout sections first, then the explorer/playback blocks near the bottom. Later refinements intentionally override earlier rules. Do not move selectors casually: the cascade and media query ordering matter. Shared typography and map scaling are defined in CSS; per-route layout comes from configuration. Desktop notices normally sit beside controls, while narrow touch screens and very narrow windows use below-button placement.

The page includes a keyboard skip link, named controls, a live playback status and text descriptions in each route section. Noninteractive visual layers remain hidden from assistive technology in favor of these descriptions. Visible linked landmarks expose named native anchors; hidden scenes are inert and hidden from assistive technology. Hidden navigation panels use `inert` and `aria-hidden`; reduced-motion preferences suppress or simplify animation. These measures are not a substitute for accessibility testing.

Only use trusted local configuration and SVG files. Some heading/location fields accept HTML and SVG content is imported into the DOM; do not feed arbitrary external user input into them. Resource URLs are restricted to HTTP(S) and relative website paths. Landmark links require absolute HTTP(S) URLs and inherit from the asset unless overridden on the occurrence. Per-element visibility and optional pin entrance state reset on route selection or Replay, not on Pause/Play. The pin animation scales the image around its bottom-center anchor, starting at the first nonzero fade opacity; it does not change the layer position. Link visibility is independent of the animation; one shared, pointer-transparent caption with an embedded external-link icon appears near available links only on desktop hover or keyboard focus; touch devices display neither a caption nor a cue. Pin images are decoded ahead of playback with a bounded wait. Menu thumbnails are built after the paths for each map have loaded, using their combined geographic extent; optional group-level gray reference traces are cloned into thumbnails only. Optional route groups are built from site.routeGroups; their accordion panels are inert when closed. The map gesture handler excludes link clicks but still accepts wheel and touch movement over them.

## 7. Trace a small change

Open the Riverside configuration, find `wednesday-riverside`, then find its footbridge element. Change `position.left` from `41.875%` to `45%` in a disposable copy. Save, reload the local example and select Wednesday. The bridge moves independently of the route SVG. Restore the value afterward. Then try changing the element's drawing-relative fade; its position remains unchanged. This illustrates the separation between geometry, placement and timing.

See [Contributing](../CONTRIBUTING.md) for change boundaries and [Local testing](LOCAL-TESTING.md) for the release checklist.
