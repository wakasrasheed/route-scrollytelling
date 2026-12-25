# Create your own route guide

**Start here if you have never built a website.** You do not need to write JavaScript, HTML or CSS from scratch. You will copy a working example, supply your own images and routes, and change settings in one file. The route paths themselves need to be prepared in a drawing tool or with help from someone who can prepare SVGs.

Follow the steps in order. Save and preview after each change. Do not try to customize everything at once.

## Level 1 — Run a working example

### 1. Get the files and a local preview

Download the complete project (not just `core/` or the demo folder). If downloading a ZIP, extract it first. Install [Visual Studio Code](https://code.visualstudio.com/) (VS Code), a free code editor, then install the separate, free **Live Server** extension by Ritwick Dey. Follow the [README setup steps](../README.md#start-here--no-coding-experience-required) for instructions. You do not need Node.js, npm, a paid map API or a build step.

In VS Code, choose **File → Open Folder** and select the extracted project root, the folder containing `core`, `examples` and `docs`. In the Explorer panel, find `examples/generic-demo/index.html`, right-click it and choose **Open with Live Server**. A browser should open. Wait for Explore to appear, select Wednesday, and try pausing, scrolling and resuming. Open the hamburger menu and select Friday to see the other map.

Do not double-click the HTML file in Finder or File Explorer: the browser may block the route files when opened as `file://`. The address in the browser should begin with `http://` for local preview. If you prefer Python, the [README](../README.md) has an alternative local server command.

### 2. Make your own copy

Keep the original demo intact as a reference. In your file manager, duplicate `examples/generic-demo` and name the copy `my-club`. Your new folder should sit **beside** `generic-demo`, not inside it.

```text
route-scrollytelling/
├── core/                      Leave these two files alone
│   ├── script.js
│   └── style.css
├── examples/
│   ├── generic-demo/          Original example
│   └── my-club/               Your copy
│       ├── index.html         Page template; menu instruction text
│       ├── data/
│       │   └── site-config.js  Edit this file
│       └── assets/            Your maps, routes and artwork
└── docs/
```

Open `examples/my-club/index.html` with Live Server. It should look identical to the original. Make all edits below in **your copy**, not in `generic-demo`. Keep a backup of `site-config.js` outside the website folder before making larger edits.

### 3. Make your first change

Open `examples/my-club/data/site-config.js`. Use Find (Cmd+F on Mac, Ctrl+F on Windows) to find:

```js
"title": "Riverside Running Club",
```

Change only the text inside the second pair of quotation marks:

```js
"title": "My Running Club",
```

Save (Cmd+S or Ctrl+S). Refresh the browser if Live Server does not reload automatically. Your new title should appear on the Explore menu and browser tab. You have just customized the website.

### A few editing rules

- The file begins with `window.ROUTE_GUIDES_CONFIG = {` and ends with `};`. Keep both.
- A setting has a name, a colon and a value. Keep straight double quotes around text and file paths. Numbers such as `800` and `0.36` are not quoted; `true` and `false` are not quoted either.
- Commas separate settings and list entries. Curly braces `{ }` group settings; square brackets `[ ]` hold lists. When copying or deleting a route, copy or delete its whole object, not just its first few lines.
- If a change breaks the preview, undo it (Cmd+Z or Ctrl+Z), save and refresh. Change one thing at a time.
- Paths start from `my-club/index.html`, **not** from `data/site-config.js`. Use forward slashes and match filename capitalization exactly. Avoid spaces in new filenames.

## Level 2 — Build your own guide

### 4. Understand the four groups of settings

| Group | In plain English |
| --- | --- |
| `site` | Your club's name, logo, opening map and About content |
| `maps` | The background maps and their legends |
| `assets` | A list of images you can reuse, such as a start marker or café |
| `routes` | Your runs, in menu order |

An ID is a short internal name used to connect things. For example, `"mapId": "riverside"` means that the route belongs on the map whose `id` is `riverside`. The ID is not the visible title. Use lowercase letters, numbers and hyphens; avoid spaces. Do not use `intro` or `resources` as route IDs because the engine reserves those URL fragments.

### 5. Start with one route and one map

You do not need to start with all three demo routes. To simplify your first attempt, replace the **entire** contents of your copied `site-config.js` with the working one-route example below. It uses the existing Riverside artwork, so no new files are needed yet. It deliberately keeps the original placement and timing settings that matter for the example. It is a starting point, not a requirement to use this exact design.

```js
window.ROUTE_GUIDES_CONFIG = {
  "site": {
    "title": "My Running Club",
    "logo": "",
    "logoAlt": "",
    "introSummary": "Explore one fictional Riverside running route. Select it to play automatically or scroll manually. Meeting details and distance are illustrative only.",
    "introMapId": "riverside",
    "resources": {
      "heading": "About this Guide",
      "navLabel": "About this Guide",
      "cards": [
        {
          "heading": "About this guide",
          "paragraphs": [
            "This is a fictional practice route. Replace the map, route and meeting details before sharing."
          ]
        }
      ]
    }
  },
  "maps": [
    {
      "id": "riverside",
      "image": "assets/maps/riverside/background.svg",
      "width": 800,
      "height": 800,
      "designWidth": 520,
      "legend": {
        "left": "73%",
        "top": "73%",
        "width": "25%",
        "items": [
          {
            "asset": "start-finish",
            "label": "Start / Finish"
          }
        ]
      }
    }
  ],
  "assets": {
    "start-finish": {
      "image": "assets/markers/start-finish.svg"
    }
  },
  "routes": [
    {
      "id": "wednesday-riverside",
      "mapId": "riverside",
      "navLabel": "WED\n3 miles\nRiverside Loop",
      "color": "#b83e28",
      "path": "assets/routes/wednesday-riverside/path.svg",
      "pathAlt": "Fictional loop crossing the river twice, starting at Westbank Trail",
      "title": {
        "headingHtml": "Riverside<br/>Loop",
        "distanceHtml": "3-MILE LOOP",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "8%",
          "--title-right": "3%",
          "--title-width": "26%",
          "--title-color": "#b83e28",
          "--title-glow-rgb": "184, 62, 40",
          "--icon-glow-near": "transparent",
          "--icon-glow-far": "transparent",
          "--icon-width": "100",
          "--icon-height": "110",
          "--icon-margin-right": "4",
          "--icon-margin-bottom": "4",
          "--svg-scale": "0.17",
          "--svg-left": "-20",
          "--svg-top": "-25"
        }
      },
      "meeting": {
        "day": "WEDNESDAYS",
        "time": "6:00 pm",
        "locationHtml": "Meet at<br/>Westbank Trail",
        "fade": {
          "start": 0.18,
          "end": 0.27
        },
        "layout": {
          "--meeting-top": "46%",
          "--meeting-right": "3%",
          "--meeting-width": "26%",
          "--meeting-align": "right",
          "--meeting-color": "#315b4b",
          "--meeting-day-size": "clamp(0.625rem, calc(14 * var(--map-unit)), 1rem)"
        }
      },
      "draw": {
        "start": 0.36,
        "end": 0.86
      },
      "elements": [
        {
          "id": "wednesday-riverside-start-finish",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Start and finish at Westbank Trail",
          "position": {
            "left": "22.5%",
            "top": "35%",
            "width": "5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.28,
            "end": 0.34
          }
        }
      ]
    }
  ]
};
```

Save and refresh. Check that Explore now has one route and that playback, the marker and About this Guide still work. The unused demo files can stay in the folder during development; remove them later only after checking references. You can also keep the full three-route config if you prefer to learn from it directly.

### 6. Change the background map and route together

Read [Preparing maps and artwork](ASSET-PREPARATION.md) before replacing the map. This is the one step that needs some drawing or image preparation. The engine cannot turn a street name, a GPX file or a map screenshot into an aligned route automatically.

Prepare a background map you are allowed to use and a transparent SVG route aligned to it. For a first attempt, use a square map with an 800 × 800 coordinate system like Riverside. Save your map and route in your copy's `assets` folder. You can use the existing paths and replace their contents, or create new filenames and update the settings.

In `maps`, update `image`, `width` and `height` to match the new map. Keep `designWidth: 520` initially. In the route, update `path` to the new SVG. If you change the map ID, update both `site.introMapId` and the route's `mapId` to match. Leave the other settings alone initially.

Preview the route drawing. If the route is shifted, stretched or draws in the wrong direction, correct the SVG file itself. Do not try to fix route alignment with landmark positions or title-icon offsets. Move the start marker to the actual route start in step 8.

### 7. Replace the club and route information

Change the following settings in your copy. Use the existing values as a guide.

| Find this setting | Change it to |
| --- | --- |
| `site.title` | Your club name |
| `site.logo` | Your own logo file path, or `""` to hide the logo |
| `site.logoAlt` | A short description of your logo (or empty if redundant) |
| `site.introSummary` | A plain-text explanation of your guide for screen-reader users |
| `navLabel` | Route label in Explore; use `\n` for line breaks |
| `pathAlt` | A useful plain-text description of the route |
| `title.headingHtml` | Route name on the map |
| `title.distanceHtml` | Actual verified distance |
| `meeting.day`, `meeting.time`, `meeting.locationHtml` | Actual meeting information |

The `title` and `meeting` settings above belong to a route. They are separate from the club's `site.title`. In fields ending in `Html`, `<br/>` creates a new line. You can simply use ordinary text; do not paste arbitrary HTML or scripts from other websites. For the route color, change `color` (navigation), the SVG's `stroke` (route line) and `--title-color` (title) together. The glow can be left alone for now or matched later using `--title-glow-rgb`.

### 8. Add or move a marker

The `assets` group tells the engine which file an image name represents. For example, the demo defines `start-finish` once and uses it on several routes and in both legends.

```js
"start-finish": {
  "image": "assets/markers/start-finish.svg"
}
```

In a route's `elements` list, find the start marker and change its `position`. This example is from Wednesday's route:

```js
"position": {
  "left": "22.5%",
  "top": "35%",
  "width": "5%",
  "anchor": "center",
  "zIndex": 7
}
```

`left` moves it across the map; `top` moves it down; `width` changes its size. With `center`, the given position is the center of the marker. If you know the coordinates on your map, use the simple percentage calculation in [Preparing maps and artwork](ASSET-PREPARATION.md). Otherwise, make small changes, save and preview until the marker is aligned. Leave `zIndex` and `fade` unchanged for your first attempt.

To add a landmark, put its image in `assets/landmarks/`, register a new name in the `assets` group, then copy an existing landmark object from the full demo's `elements` list. Give it a unique `id`, set `asset` to the registered name, describe it in `alt`, and adjust its position. Keep the copied fade settings initially. To omit landmarks, use `"elements": []` or keep just the start marker. Update `map.legend.items` to describe only the markers you actually use. The legend's `asset` names must exist in `assets`.

**Optional:** make a landmark clickable by adding a `link` to its asset entry (see [marker and landmark links](CONFIGURATION.md#optional-links-on-markers-and-landmarks)). For map pins at different locations, give each location a distinct asset name, reusing the same image path. Leave route positions and timing independent. For new pin artwork, use the `bottom-center` anchor and optional `"entrance": "bounce"`. To organize routes into expandable day groups, follow the [optional grouped menu](CONFIGURATION.md#optional-grouped-explore-menu) example. The fictional demo links only to general information, not real meeting locations.


### 9. Update About this Guide and downloads

Find `site.resources.cards`. Each card has a heading, a list of paragraphs, and optionally one link. Replace the fictional demo information with your own contact information, useful links, map credits and any route-guide download you have permission to share.

For example, if you have placed a PDF named `route-guide.pdf` in `my-club/resources/`, a card can look like this:

```js
{
  "heading": "Route guide",
  "paragraphs": ["Download our running routes."],
  "link": {
    "label": "Download PDF",
    "href": "resources/route-guide.pdf",
    "download": true
  }
}
```

For a normal external website link, use an `https://` address and optionally `"newTab": true` instead of `download`. Add or remove whole cards, separated by commas. Keep at least one useful card. The engine builds the expandable About text automatically. The first PDF link appears directly in the footer. To link a phrase inside the paragraph, make the link label match that phrase.

### 10. Add a second route (same map)

Prepare a second SVG with the same viewBox as your first map. Copy the entire first route object in the `routes` list, including its opening and closing braces, and paste it after the first object, separated by a comma. Change its `id` to a new unique name, its `path` to the new SVG, and its labels, meeting details, color and descriptions. Keep `mapId` unchanged. Give every copied element a new unique ID and move its markers to the new route. You do not need to register the same image twice in `assets`.

Save and preview. The new route appears in Explore automatically. The order in the `routes` list is the menu order. Each route plays independently.

### 11. Optional: Add a route on a different map

Use the full Riverside demo's `woodland-park` map and `friday-woodland` route as examples. Copy an entire map object into the `maps` list, give it a new ID, set its background path and dimensions, and adjust its legend. Copy a route into `routes` and point `mapId` at the new map ID. Prepare its SVG and marker positions for that map, not the first map. Keep `site.introMapId` set to whichever map you want at the beginning.

The engine selects the map assigned to the route and crossfades if it differs from the current map. Returning to Explore restores `introMapId`. Scrolling backwards reverses only the selected route. No engine changes are needed. A landscape map will look shorter on a portrait phone; that is intentional to preserve alignment.

## Level 3 — Optional fine-tuning

Once your guide works, you can adjust title and meeting text positions, icon cropping, legend placement, marker sizes and animation timing. See the [configuration reference](CONFIGURATION.md). Do not change all of these at once. Leave the shared `core/` files unchanged unless you are intentionally developing the engine.

## Before sharing your website

- Check every route forward and backward, including the start point, drawing direction, markers and meeting details.
- Use Explore to select routes, including from a partially drawn route on another map. Test About this Guide and every link or PDF.
- Test on a desktop browser and a real phone in portrait and landscape. Make sure text is readable, labels do not cover important paths, and the keyboard can reach navigation and Resources links. Try reduced motion in your device's accessibility settings.
- Confirm the route distances and directions independently; the engine does not measure or verify them. Provide meaningful route descriptions and alternatives for users who cannot use the visual map.
- Keep the MIT copyright and license notice with the software. Confirm the right to publish and redistribute every asset you include, and keep required map attribution visible. Remove unused or private files from the copy you plan to publish. Never include private workout data or permission correspondence.
- Use a static web host that serves the shared `core/` directory as well as your example. The URL should point to `examples/my-club/` (or its `index.html`) within that deployment. Do not upload only the example folder without its relative dependencies.

For problems, start with the [README troubleshooting table](../README.md#troubleshooting). You can also open the browser developer console to see configuration or missing-file errors. The engine checks many settings, but it cannot check whether your route, distances, meeting information or permissions are correct.
