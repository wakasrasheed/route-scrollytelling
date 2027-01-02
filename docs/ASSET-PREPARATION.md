# Preparing maps, routes and artwork

This guide explains the only part of building a route guide that is not simply editing text settings. The engine uses a fixed background image with aligned vector route paths. It does not fetch live maps, geocode addresses, import GPX files, calculate distances or align routes automatically.

## 1. Choose a background map

Use a map you created yourself, or one whose terms allow your intended display and redistribution. Keep required attribution visible on the map. Credit in Resources or an asset credits file does not replace permission or required on-map notices. If a map provider has restrictions, check those before using its imagery in a public repository.

Use a PNG or SVG for the first attempt. Choose the final crop and orientation before preparing routes. Leave quiet space for the title, meeting details and legend. The map is shown in full with its original aspect ratio; it is not cropped to fill the screen.

For a PNG, record its pixel width and height (for example, from image properties). For an SVG, use a viewBox starting at `0 0` and set its width and height to match that coordinate system. Riverside is 800 × 800; Woodland is 1000 × 750. The Portland example uses a 1322 × 2312 SVG on a 661 × 1156 route canvas. Both dimensions are scaled by the same factor, so the map and routes keep the same proportions. When changing the map, compare the route overlays against known landmarks. Matching proportions alone cannot guarantee alignment.

Save it in a folder such as `assets/maps/my-map/background.png`. In `maps`, set `image`, `width`, `height` and a positive `designWidth` (start with 520 as in Riverside). `designWidth` is a reference for sizing overlay text and icons, not the actual map width.

## 2. Prepare an aligned SVG route

SVG stands for Scalable Vector Graphics. Unlike a flattened PNG line, an SVG path stores the route geometry that the engine can progressively reveal.

A vector drawing tool that can export SVG paths is needed (for example, Inkscape, Illustrator or another editor with equivalent controls). The following is a tool-independent workflow; menu names and export behavior differ by application.

1. Create a drawing document with the exact same width, height and aspect ratio as the map.
2. Place the map at the document origin (0, 0), at full document size, and lock its layer if possible.
3. On a separate layer, draw a continuous line following the intended route. Start at the meeting point and trace in the intended direction. Use a visible stroke, no fill. For a loop, close the path at the start. For an out-and-back route, include the return geometry if it should animate.
4. Hide or remove the map layer before exporting. The route file must contain the route, not the underlying map image. Export the **entire document/page**, not just the selected path's bounding box. Preserve the full map-sized viewBox.
5. Open the exported SVG in a text editor. Check that it contains a drawable `<path>` with a stroke, `fill="none"`, and the correct viewBox. Avoid outlined strokes, filled shapes, embedded raster images and extra decorative paths. The engine animates every drawable path in parallel, so a single continuous path is the easiest way to get a sequential route.
6. Save the SVG as `assets/routes/my-route/path.svg`, then point the route's `path` setting at it. Preview it over the map using Live Server.

Here is the actual Wednesday route file from Riverside:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <path d="M 180 280 L 180 235 Q 180 210 205 210 H 430 Q 455 210 455 235 V 540 Q 455 565 430 565 H 205 Q 180 565 180 540 Z" fill="none" stroke="#b83e28" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

You do not need to learn the path commands. The important parts are the `viewBox`, the visible `stroke`, the `stroke-width` (in map units) and the first point (`M 180 280`). The line starts at x = 180, y = 280. The SVG itself controls the drawing direction. If two runs share the same loop but start at different points or go in opposite directions, export two appropriately ordered paths. Changing a meeting label or start marker does not change the drawing direction.

### Alignment checklist

| Problem | Likely fix |
| --- | --- |
| Route shifted or scaled | Match the map dimensions and full SVG viewBox; check for transforms or export cropping. |
| Entire route appears as a filled shape | Export a stroked centerline, not a filled outline. |
| Route starts at the wrong place | Change the path's starting node in the vector editor or redraw from the correct point. |
| Route draws backwards | Reverse the path in the vector editor or retrace in the desired direction. |
| Several segments draw at once | Join them into one continuous path in the intended order. |
| Only the title thumbnail is clipped | Adjust title icon crop settings, not the route SVG's map alignment. |

Do not stretch a route to fit a different map. If you change the map's crop, scale or orientation, realign its SVGs and markers too. Do not use untrusted SVGs: the engine imports their contents into the page.

## 3. Prepare images for markers and landmarks

Use transparent PNG or SVG images so the map can show through around them. Trim unnecessary transparent padding (it affects where the apparent center of the image sits). A small simple start marker is often more useful than a large illustration. Use a consistent style and avoid covering the route or map labels.

Store reusable markers in `assets/markers/`, landmarks in `assets/landmarks/`, and a logo in `assets/site/`. Register each image in the `assets` group of `site-config.js`. The same registered image can be used at different positions in different routes or legends.

### Convert map coordinates into percentages

The origin is the top-left corner of the **map**, not the browser window. X increases to the right and Y increases downwards. For a map of width W and height H, a marker centered at (x, y), with a desired image width w, uses:

```text
left  = x / W × 100%
top   = y / H × 100%
width = w / W × 100%
```

Riverside's start marker is centered at (180, 280) on an 800 × 800 map. Its width is 40 map units:

```text
left  = 180 / 800 × 100 = 22.5%
top   = 280 / 800 × 100 = 35%
width =  40 / 800 × 100 = 5%
```

```js
"position": {
  "left": "22.5%",
  "top": "35%",
  "width": "5%",
  "anchor": "center",
  "zIndex": 7
}
```

Woodland's trailhead is (135, 525) on a 1000 × 750 map, giving `left: "13.5%"` and `top: "70%"`. Notice that the vertical calculation uses the height, not the width. If `anchor` is `top-left`, the coordinates instead identify the image's upper-left corner. Use `bottom-center` for a pin with its tip at the bottom-center of the SVG viewBox, so the tip identifies the exact map location. Image height follows its own aspect ratio. The legend is also positioned using percentages, but its coordinates refer to the top-left of the legend panel.

If you cannot read coordinates from your drawing tool, estimate percentages and preview small changes. This is suitable for illustrations; verify the actual route geometry separately.

## 4. Titles and route thumbnails

The title text is generated from the configuration, not baked into a PNG. By default its thumbnail reuses the full map-sized route SVG and crops/scales it into a small icon. Different route shapes may require different crop settings. Keep the original aligned SVG intact; adjust `--svg-scale`, `--svg-left`, `--svg-top`, `--icon-width` and `--icon-height` in `title.layout`. Alternatively, `title.icon` can point to a separately prepared image; the same icon sizing/crop rules still apply.

## 5. Asset checklist

Before publishing, verify that each background, route, logo, landmark, marker and PDF exists at its configured path, is readable at mobile sizes and can legally be used and redistributed as intended. Keep a record of source, author, permission/license and required attribution. Use original or appropriately licensed assets for a public starter example. Do not assume that a third-party logo, screenshot or map is MIT-licensed just because the software is.
