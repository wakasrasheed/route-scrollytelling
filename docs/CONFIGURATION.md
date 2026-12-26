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
| `landing` | Optional visible welcome, description, instruction and static welcome colors | See below |
| `introMapId` | ID of the opening map | `"riverside"`; first map if omitted |
| `resources` | Optional About text and links | See below |
| `routeGroups` | Optional list of menu groups | See below |

`site.resources` has `heading`, `navLabel` and `cards`. The default heading and button label are About this Guide. Each card has a nonempty `heading` (an internal label), optional `paragraphs` (plain-text strings) and optional `link` (one per card). The heading is not shown in the compact About text. A link needs `label` and `href`; optional `download: true` requests a browser download, and `newTab: true` opens a new tab. Use relative paths or HTTP(S) URLs. The first PDF link is promoted to the Explore footer; other links appear in About. If a paragraph contains the link label, that phrase becomes the hyperlink. Omit `resources` if you have no About text or downloads. Download behavior depends on the browser and server.

### Optional visible landing copy

`site.landing` can supply plain-text `welcome`, `description` and `instruction`. Empty strings hide their lines; omitted settings preserve the example HTML. An optional `welcomeColors` array of six-digit hex colors cycles through non-space characters in the welcome text. Leave it out for a plain, single-color heading. The colors are static and do not affect screen-reader text. Configure these only if desired; no changes to the core are required.

### Optional grouped Explore menu

Leave out `site.routeGroups` to show the original flat menu. To enable groups, add entries such as:

```js
"routeGroups": [
  { "id": "saturday", "label": "SATURDAY", "location": "EASTBANK ESPLANADE" }
]
```

Add `"groupId": "saturday"` to each route in that group. Groups appear in their defined order, with routes inside each group in the route-array order. A shared meeting time is derived from the routes' `meeting.time` fields; if times differ, each route displays its own. Use the optional short `location` summary for the common start point. Even single-route groups expand the same way. Only one group opens at a time, all groups start closed, and Explore returns to the collapsed menu. Routes without a matching group stay visible in a flat grid. No extra SVG thumbnail files are needed. Optionally set `"thumbnailReferenceRouteId": "saturday-4-mile"` on a group to show that route as a light-gray underlay in its other route thumbnails. It must refer to a route on the same map; it never affects the animated route, and explicit title icons stay unchanged.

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

For an HTML legend, an optional `layout` object accepts CSS custom properties. For example, set `"--legend-border": "none"`, `"--legend-shadow": "none"` and `"--legend-font": "Arial, Helvetica, sans-serif"` for a minimal legend. Portland retains the shared original appearance and overrides placement only. Other supported keys are `--legend-background`, `--legend-radius`, `--legend-padding`, `--legend-gap`, `--legend-color`, `--legend-heading-size`, `--legend-heading-align`, `--legend-heading-spacing`, `--legend-heading-margin`, `--legend-label-size`, `--legend-label-weight`, `--legend-icon-size` and `--legend-entry-gap`. Omitted properties retain the shared CSS defaults; image legends use only the position and width.

## `assets` — reusable images

An object keyed by image names. Each entry contains `image` (file path) and optionally `alt` (default description). For example:

```js
"footbridge": {
  "image": "assets/landmarks/footbridge.svg",
  "alt": "Pedestrian bridge"
}
```

Names can be reused across routes and legends. They are not filenames or positions. Missing/unknown asset references produce warnings and are skipped; register the image before referencing it.

### Optional links on markers and landmarks

Add a `link` object to an asset once, and every route using that asset will inherit it:

```js
"footbridge": {
  "image": "assets/landmarks/footbridge.svg",
  "link": {
    "url": "https://en.wikipedia.org/wiki/Footbridge",
    "label": "Learn about footbridges"
  }
}
```

URLs must be absolute HTTP(S) links. The optional label describes the destination for keyboard and screen-reader users; it falls back to the element's description. Invalid URLs warn in the console and leave the artwork unlinked. Links open in a new tab, never interrupt autoplay on a tap/click, and only become interactive as the artwork becomes visible. Wheel or swipe over the artwork still takes over playback. There is no persistent link icon. On desktop, hover or keyboard focus reveals a custom caption near the upper-right edge of the artwork after a short delay, with an external-link icon inside it and the same styling as the playback/Explore notices. Touch-only devices show neither icon nor caption; tapping the artwork opens the destination immediately. The optional `caption` field in the link object overrides the visible caption without changing its accessible label. Set `"indicator": false` inside a link object to retain the plain native link without a hover caption. Map legends remain noninteractive.

For different locations using the same artwork, register distinct asset names with the same `image` path, but different links. For example, Portland's `saturday-start` and `tuesday-start` use the same flag image. All Saturday routes share the same asset entry. No image copies or repeated URLs are needed. Google Maps coordinate links use `https://www.google.com/maps/search/?api=1&query=LATITUDE,LONGITUDE` (replace the placeholders with decimal coordinates). These link to pins, not the full animated route.

If a particular occurrence needs a different destination, specify its own `link: { "url": "...", "label": "..." }` in the element object. Use `"link": false` there to suppress the inherited link. Otherwise omit the field to reuse the asset's link. Existing configurations without links remain valid.

## `routes` — routes in menu order

The order of the objects in this list is the scroll and navigation order. Each route selects one map. The engine creates the corresponding chapter and visual scene.

| Setting | Purpose | Example / fallback |
| --- | --- | --- |
| `id` | **Required** unique route name and URL fragment | `"wednesday-riverside"` |
| `mapId` | **Required** existing map ID | `"riverside"` |
| `groupId` | Optional group ID from `site.routeGroups` | Omit for the flat menu |
| `path` | **Required** aligned SVG file | `"assets/routes/wednesday-riverside/path.svg"` |
| `navLabel` | Menu label and accessible route heading | `"WED\n3 miles\nRiverside Loop"`; falls back to ID |
| `pathAlt` | Plain-text route description for SVG container | Falls back to navigation label or ID |
| `color` | Navigation accent color | `"#b83e28"`; default `#60766b` |
| `title` | Optional route title, distance and thumbnail | See below |
| `meeting` | Optional meeting information | See below |
| `elements` | Optional list of markers/landmarks | `[]` for none |
| `draw` | Route drawing interval | `{ "start": 0.42, "end": 0.88 }` (default) |
| `autoplayDuration` | Optional playback duration in seconds | `10` by default; positive number |

The engine does not compute the route stroke color from `color`. Set the SVG's `stroke` separately. For accessibility, supply descriptive `navLabel`, meeting text and landmark `alt` values: these form the readable route text. Noninteractive visual layers are hidden from assistive technology; visible landmark links are keyboard-accessible, so `pathAlt` alone is not a complete nonvisual route guide. Provide meaningful directions in accessible text (e.g. Resources) when needed.

The flat menu uses the route array order. In grouped menus the group order takes precedence. Use `\n` in `navLabel` for separate lines; the three-line convention is schedule label, distance, route name. The engine appends the compact `meeting.time` to the first line (or below a single-line label). There is no need to repeat the time. The distance line uses the route color. In a group with a shared meeting time, the standard three-line label drops its redundant day line. Route thumbnails share a padded square viewBox computed from the union of route geometry on the same map. This keeps each route at the same relative geographic scale and position, with a consistent stroke weight. Only the route for that button is drawn unless its group opts into a gray reference underlay. Different maps use independent frames. Set the instruction above the route grid in the example’s `index.html`.

### `title` — route title

`headingHtml` is the visible name, `distanceHtml` the distance line. Both accept trusted local HTML, including `<br/>` for a line break. `icon` optionally points to a different thumbnail image; otherwise the route SVG is reused. `fade` defaults to `{ "start": 0, "end": 0.1 }`. `layout` contains optional CSS custom properties, described below. Omit the entire title object if no title is wanted.

### `meeting` — meeting details

`day`, `time` and `locationHtml` supply the three visible text lines. Day and time are plain text; location supports trusted local HTML and `<br/>`. Alternatively, set plain-text `place` (meeting place heading), optional `placeLabel` (e.g. "Meet at"), and optional `detail` (street or extra directions). When a nonempty `place` is set, the structured format replaces `locationHtml`; omitted fields are not rendered. Keep the season and time together in `time` (e.g. "Year-round · 9:00 AM"), or provide only a time. Optionally set `timeInHeading: true` to combine `day` and `time` with a middle dot; use a separate optional `season` field for the supporting line. The same `time` continues to supply the menu schedule. The visual schedule and place label use uppercase styling while accessible text retains the configured case. `fade` defaults to `{ "start": 0.2, "end": 0.28 }`. `layout` is optional. Omit the entire meeting object if not relevant.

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
| `link` | Optional destination override; omit to inherit the asset link, or set to `false` to disable it |
| `position.left`, `top`, `width` | Required CSS values for position and width; use quoted percentages for responsive alignment |
| `position.anchor` | `center` centers the image; `top-left` (or omission) uses the upper-left corner; `bottom-center` pins the bottom middle to the coordinates |
| `entrance` | Optional `"bounce"` with `bottom-center`; scales the artwork from 200% at the start of its fade, then gently settles over 1.2 seconds with a fixed pin tip |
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
| `--meeting-align`, `--meeting-color`, `--meeting-location-color`, `--meeting-glow-rgb`, `--meeting-shadow` | Text alignment (`"right"`, `"left"`, `"center"`), color, optional location-specific color, RGB glow color (same strength as route title), and CSS text shadow (or `"none"`) |
| `--meeting-font`, `--meeting-font-size`, `--meeting-font-weight`, `--meeting-font-style` | General text typography |
| `--meeting-line-height`, `--meeting-letter-spacing`, `--meeting-white-space` | Text spacing and wrapping |
| `--meeting-day-font`, `--meeting-day-size`, `--meeting-day-weight`, `--meeting-day-style`, `--meeting-day-decoration`, `--meeting-day-letter-spacing` | Day line typography |
| `--meeting-time-margin-top`, `--meeting-time-size`, `--meeting-time-weight`, `--meeting-time-style`, `--meeting-time-letter-spacing`, `--meeting-time-transform` | Time line spacing and typography |
| `--meeting-place-gap`, `--meeting-place-font`, `--meeting-place-size`, `--meeting-place-weight`, `--meeting-place-label-size`, `--meeting-place-label-letter-spacing`, `--meeting-place-label-transform`, `--meeting-detail-size` | Optional structured place typography and whitespace |
| `--meeting-location-margin-top`, `--meeting-location-size`, `--meeting-location-weight`, `--meeting-location-style` | Location line spacing and typography |

Leave responsive `clamp(...)` values as copied unless you need to adjust typography. Test all changes on a narrow phone. The engine does not automatically avoid overlaps between labels, routes and legends.

## What is not a configuration setting?

The shared CSS controls the manual scroll range, menu layout, typography and visual transitions. The shared JavaScript controls playback guidance and the default autoplay duration. The example HTML may override `--route-scroll-length` for manual scroll distance and contains the menu instruction. No category settings, introductory scroll chapters, route exit fades or scroll-based map transition settings are needed. Leave the core unchanged when creating a new guide unless you intentionally want to develop the engine.

A pin entrance plays once per route selection or Replay, not on reverse scrolling or Pause/Play. The entrance starts with the configured fade rather than at the clickable-opacity threshold. The engine attempts to decode pin assets before playback. Reduced-motion preferences disable the bounce. Use an external SVG file with the pin tip at the bottom-center of its viewBox.
