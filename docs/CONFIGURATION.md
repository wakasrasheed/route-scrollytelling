# Configuration reference

**You do not need to read this file from beginning to end.** Start with [Create your own route guide](CUSTOMIZATION.md). This is a lookup reference for when you want to change something specific. It describes the shared engine for the independent route explorer.

All settings live in the example's `data/site-config.js`, which assigns an object to `window.ROUTE_GUIDES_CONFIG`. Paths are relative to that example's `index.html`. The file is JavaScript, not a standalone JSON document. Use the working example as a template.

## Essential vs optional

- **Required by engine**: keep the four top-level groups `site`, `maps`, `assets`, `routes`; use valid map IDs, dimensions, route IDs and paths. The `assets` object can be empty if you use no registered artwork. For each element you include, supply valid `left`, `top` and `width` position values.
- **Content to customize**: title, labels, actual route distances, meeting information, descriptions, images, legends and Resources. Some are optional to the engine but important to a useful guide.
- **Fine-tuning**: leave the copied timing and layout settings in place until you have a working guide. Optional does not mean you should delete all the settings; copied values are often better for your initial layout than the engine's defaults.

Use unique lowercase hyphenated IDs for maps, routes and elements. Avoid IDs already used by the page (`intro`, `resources`, etc.) and collisions with generated element IDs. The engine checks many, but not all, configuration errors.

## `site` — club-wide settings

| Setting | Purpose | Example / fallback |
| --- | --- | --- |
| `title` | Club title and browser tab | `"Riverside Running Club"`; template title if absent |
| `logo` | Optional logo image path | `"assets/site/logo.svg"`; empty or omitted hides it |
| `logoAlt` | Plain-text logo alternative | Empty by default |
| `introSummary` | Plain-text accessible menu description | Generic playback guidance if omitted |
| `introMapId` | ID of the opening map | `"riverside"`; first map if omitted |
| `resources` | Optional About text and links | See below |

`site.resources` has `heading`, `navLabel` and `cards`. The default heading and button label are About this Guide. Each card has a nonempty `heading` (an internal label), optional `paragraphs` (plain-text strings) and optional `link` (one per card). The heading is not shown in the compact About text. A link needs `label` and `href`; optional `download: true` requests a browser download, and `newTab: true` opens a new tab. Use relative paths or HTTP(S) URLs. The first PDF link is promoted to the Explore footer; other links appear in About. If a paragraph contains the link label, that phrase becomes the hyperlink. Omit `resources` if you have no About text or downloads. Download behavior depends on the browser and server.

## `maps` — background maps

Each map is one object in the `maps` list.

| Setting | Purpose | Example |
| --- | --- | --- |
| `id` | **Required** unique map name | `"woodland-park"` |
| `image` | **Required** background file path | `"assets/maps/woodland-park/background.svg"` |
| `width` | **Required** map width, positive whole number | `1000` |
| `height` | **Required** map height, positive whole number | `750` |
| `designWidth` | **Required** positive whole number; overlay sizing reference | `520` |
| `legend` | Optional map-specific legend | See below |

For raster maps, use actual pixel dimensions. For SVG maps, use the corresponding map coordinate dimensions. Keep `designWidth` at 520 initially; larger values reduce the reference unit used for some overlay sizing at smaller displayed widths. It does not resize the background or alter the route coordinates.

A map's `legend` can contain `left`, `top` and `width` (CSS lengths, preferably percentages), and `items` (list of `{ "asset": "start-finish", "label": "Trailhead" }` entries). The `asset` must be a registered image name. Default placement is left 62.5%, top 68.2%, width 37.5%; the demo overrides these. Alternatively, use `image` (path to a pre-rendered legend) and `alt` (description); nonempty `items` take precedence. Omit the legend object if not needed.

## `assets` — reusable images

An object keyed by image names. Each entry contains `image` (file path) and optionally `alt` (default description). For example:

```js
"footbridge": {
  "image": "assets/landmarks/footbridge.svg",
  "alt": "Pedestrian bridge"
}
```

Names can be reused across routes and legends. They are not filenames or positions. Missing/unknown asset references produce warnings and are skipped; register the image before referencing it.

## `routes` — routes in menu order

The order of the objects in this list is the scroll and navigation order. Each route selects one map. The engine creates the corresponding chapter and visual scene.

| Setting | Purpose | Example / fallback |
| --- | --- | --- |
| `id` | **Required** unique route name and URL fragment | `"wednesday-riverside"` |
| `mapId` | **Required** existing map ID | `"riverside"` |
| `path` | **Required** aligned SVG file | `"assets/routes/wednesday-riverside/path.svg"` |
| `navLabel` | Menu label and accessible route heading | `"WED\n3 miles\nRiverside Loop"`; falls back to ID |
| `pathAlt` | Plain-text route description for SVG container | Falls back to navigation label or ID |
| `color` | Navigation accent color | `"#b83e28"`; default `#60766b` |
| `title` | Optional route title, distance and thumbnail | See below |
| `meeting` | Optional meeting information | See below |
| `elements` | Optional list of markers/landmarks | `[]` for none |
| `draw` | Route drawing interval | `{ "start": 0.42, "end": 0.88 }` (default) |
| `autoplayDuration` | Optional playback duration in seconds | `10` by default; positive number |

The engine does not compute the route stroke color from `color`. Set the SVG's `stroke` separately. For accessibility, supply descriptive `navLabel`, meeting text and landmark `alt` values: these form the readable route text. The visual scene is hidden from assistive technology, so `pathAlt` alone is not a complete nonvisual route guide. Provide meaningful directions in accessible text (e.g. Resources) when needed.

The menu uses the route array order without groups. Use `\n` in `navLabel` for separate lines; the three-line convention is schedule label, distance, route name. The engine appends the compact `meeting.time` to the first line (or below a single-line label). There is no need to repeat the time. The distance line uses the route color. Set the instruction above the route grid in the example’s `index.html`.

### `title` — route title

`headingHtml` is the visible name, `distanceHtml` the distance line. Both accept trusted local HTML, including `<br/>` for a line break. `icon` optionally points to a different thumbnail image; otherwise the route SVG is reused. `fade` defaults to `{ "start": 0, "end": 0.1 }`. `layout` contains optional CSS custom properties, described below. Omit the entire title object if no title is wanted.

### `meeting` — meeting details

`day`, `time` and `locationHtml` supply the three visible text lines. Day and time are plain text; location supports trusted local HTML and `<br/>`. `fade` defaults to `{ "start": 0.2, "end": 0.28 }`. `layout` is optional. Omit the entire meeting object if not relevant.

### `elements` — markers and landmarks

Each element references an image registered in `assets`. For example:

```js
{
  "id": "wednesday-riverside-footbridge",
  "asset": "footbridge",
  "role": "en-route-landmark",
  "alt": "Pedestrian bridge",
  "position": {
    "left": "41.875%",
    "top": "21.875%",
    "width": "10.625%",
    "anchor": "center",
    "zIndex": 6
  },
  "fade": {
    "basis": "drawing",
    "start": 0.16,
    "end": 0.22
  }
}
```

| Setting | Purpose |
| --- | --- |
| `id` | Unique element name; if omitted, engine combines route ID and asset name. Explicit unique IDs are recommended. |
| `asset` | Registered image name |
| `role` | Descriptive category stored as a data attribute, e.g. `start-marker`, `en-route-landmark`, `hangout-marker`; default `landmark`. Not a special animation mode. |
| `alt` | Image/landmark description; falls back to asset alt or empty |
| `position.left`, `top`, `width` | Required CSS values for position and width; use quoted percentages for responsive alignment |
| `position.anchor` | `center` centers the image on its coordinates; `top-left` (or omission) uses its upper-left corner |
| `position.zIndex` | Optional integer layer order; default CSS value 6; larger values put the element above others in its scene |
| `fade` | Optional timing object; default `{ "basis": "section", "start": 0, "end": 0.1 }` |

## Optional timing adjustments

Timings are fractions from 0 to 1, **not seconds**. Every explicit timing object needs `0 <= start < end <= 1`. Both playback modes use one normalized route timeline. Manual scrolling advances or reverses that timeline; automatic playback compresses the introduction and finish while preserving drawing-relative landmark synchronization. A completed route remains visible until another route is selected or Replay is pressed.

For an element, `basis: "section"` (default) measures the selected route's progress. `basis: "drawing"` measures how much of its path has been drawn. Use drawing basis for landmarks that should appear as the line reaches them. With `draw.start: 0.36` and `draw.end: 0.86`, drawing progress 0.5 occurs at route progress 0.61. Adjust fade start/end together.

`autoplayDuration` is in seconds, unlike normalized fade and draw intervals. If omitted, the engine uses 10 seconds. For routes with ordinary draw intervals, autoplay targets roughly 15% introduction, 75% drawing and 10% finish; meeting information starts around 4% of playback when its configured fade starts before drawing. Manual timing remains independent. To change the shared default, maintainers can edit `DEFAULT_AUTOPLAY_DURATION` in `core/script.js`.

### Multiple maps

`site.introMapId` selects the opening map. Each route has a `mapId`. When the selected map changes, the engine crossfades the backgrounds over 500 ms before playback; same-map selections wait for the 400 ms menu fade. Returning to Explore restores the opening map and hides the route legend. Reverse scrolling changes only the selected route, never the map. Reduced-motion preferences bypass animated transitions and autoplay.

## Optional layout adjustments

These values belong in `title.layout` or `meeting.layout` in a route. Names begin with two hyphens. Keep the existing keys and change their values; unknown custom properties have no visible effect unless the CSS uses them. The map's coordinate system stays unchanged.

### Title and icon

| Key | What it changes |
| --- | --- |
| `--title-top`, `--title-right`, `--title-width` | Position from top/right and width of title block (use percentages) |
| `--title-height`, `--title-justify` | Optional block height and vertical flex alignment, e.g. `"auto"`, `"flex-start"` |
| `--title-color` | Text color, e.g. `"#b83e28"` |
| `--title-glow-rgb` | RGB components without `rgb()` wrapper, e.g. `"184, 62, 40"` |
| `--icon-width`, `--icon-height` | Thumbnail crop box dimensions in reference units; numeric strings without `px` |
| `--icon-margin-right`, `--icon-margin-bottom` | Thumbnail spacing in reference units; numeric strings |
| `--svg-scale` | Thumbnail scale factor, e.g. `"0.17"` |
| `--svg-left`, `--svg-top` | Thumbnail image offsets in reference units, e.g. `"-20"`; not the route's map position |
| `--icon-color` | Thumbnail outline/shadow color; defaults to title color |
| `--icon-glow-near`, `--icon-glow-far` | Additional glow colors; `"transparent"` disables those glows |

### Meeting text

| Key(s) | What they change |
| --- | --- |
| `--meeting-top`, `--meeting-right`, `--meeting-left`, `--meeting-width` | Position and width; use `"auto"` for right if positioning from left instead |
| `--meeting-align`, `--meeting-color` | Text alignment (`"right"`, `"left"`, `"center"`) and color |
| `--meeting-font`, `--meeting-font-size`, `--meeting-font-weight`, `--meeting-font-style` | General text typography |
| `--meeting-line-height`, `--meeting-letter-spacing`, `--meeting-white-space` | Text spacing and wrapping |
| `--meeting-day-font`, `--meeting-day-size`, `--meeting-day-weight`, `--meeting-day-style`, `--meeting-day-decoration` | Day line typography |
| `--meeting-time-margin-top`, `--meeting-time-size`, `--meeting-time-weight`, `--meeting-time-style` | Time line spacing and typography |
| `--meeting-location-margin-top`, `--meeting-location-size`, `--meeting-location-weight`, `--meeting-location-style` | Location line spacing and typography |

Leave responsive `clamp(...)` values as copied unless you need to adjust typography. Test all changes on a narrow phone. The engine does not automatically avoid overlaps between labels, routes and legends.

## What is not a configuration setting?

The shared CSS controls the manual scroll range, menu layout, typography and visual transitions. The shared JavaScript controls playback guidance and the default autoplay duration. The example HTML may override `--route-scroll-length` for manual scroll distance and contains the menu instruction. No category settings, introductory scroll chapters, route exit fades or scroll-based map transition settings are needed. Leave the core unchanged when creating a new guide unless you intentionally want to develop the engine.
