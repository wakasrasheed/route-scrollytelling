# Route Scrollytelling

**Turn a map into an interactive route guide with automatic playback and manual scrollytelling.**

Route Scrollytelling is a lightweight, configuration-driven framework for presenting running, walking, cycling and other routes as visual stories. Visitors select a route from an illustrated menu and watch its path draw automatically. They can pause, scroll or swipe to explore at their own pace, resume playback, or replay the route. Temporary corner hints explain the controls, with additional descriptions on desktop hover and keyboard focus. Landmarks and meeting information appear along the way.

Built with plain HTML, CSS and JavaScript. No framework, package manager, build step, backend or map API is required by the engine. Supply your own map and artwork, prepare aligned SVG route paths, and customize a configuration file.

## Live Examples

Explore two working implementations of Route Scrollytelling, both publicly hosted on GitHub Pages. No installation is needed to try either website.

### Portland Frontrunners — real-world showcase

[**Explore the live Portland Frontrunners route guide**](https://wakasrasheed.github.io/route-scrollytelling/examples/portland-frontrunners/) · [View example source on GitHub](https://github.com/wakasrasheed/route-scrollytelling/tree/main/examples/portland-frontrunners)

The project originated as a route guide for the Portland Frontrunners running community in Portland, Oregon. Its first implementation presents five running routes, animated paths, bridge illustrations, meeting points, post-run gathering places, a map legend and downloadable route information.

The interactive guide and downloadable PDF use map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License (ODbL). Portland-specific assets are subject to separate rights and limitations described in [ASSET_CREDITS.md](ASSET_CREDITS.md).

### Riverside Running Club — starter example

[**Explore the live Riverside Running Club demo**](https://wakasrasheed.github.io/route-scrollytelling/examples/generic-demo/) · [View example source on GitHub](https://github.com/wakasrasheed/route-scrollytelling/tree/main/examples/generic-demo) · [Example notes](examples/generic-demo/README.md)

A fictional community with three routes on two schematic maps. Wednesday and Sunday share an 800 × 800 riverside map; Friday uses a 1000 × 750 woodland map. The example demonstrates map-specific legends, different aspect ratios, route markers and transitions between maps. All locations, distances and meeting times are illustrative, not real running directions.

## Start here — no coding experience required

You do not need to write a website from scratch. Copy the working starter example, change its settings and supply your own map and route artwork. You will need a vector drawing tool (or assistance) to prepare aligned SVG paths.

1. Open the [GitHub repository](https://github.com/wakasrasheed/route-scrollytelling), select **Code → Download ZIP**, and extract the complete project.
2. Install [Visual Studio Code](https://code.visualstudio.com/) (VS Code), a free code editor, and open it.
3. In VS Code, select **Extensions** in the left sidebar (or press Cmd+Shift+X on Mac / Ctrl+Shift+X on Windows). Search for **Live Server** by **Ritwick Dey** and select **Install**. Live Server is a separate, free extension; it is not installed automatically with VS Code. [View the extension in the VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).
4. Choose **File → Open Folder** and open the entire extracted project folder (the folder containing `core/`, `examples/` and `docs/`).
5. In the Explorer sidebar, find `examples/generic-demo/index.html`, right-click it and select **Open with Live Server**. Your browser should open the demo.
6. Select a route, try automatic playback, then pause and scroll or swipe. Use the hamburger button to return to Explore. Then follow the [beginner customization guide](docs/CUSTOMIZATION.md) to make your own copy.

Use a local HTTP server, not a double-click on the HTML file. Browsers can block SVG fetching when a page is opened as `file://`. Serve the repository root so the shared engine is accessible.

## Features

- Automatic SVG route drawing with seamless forward/reverse manual scrolling and a single Play/Pause/Replay button.
- Multiple routes sharing one map, or multiple maps with different dimensions and independent legends.
- Smooth map crossfades when selecting a route on another map; the configured opening map returns when Explore opens.
- Optional clickable landmarks and meeting pins with reusable asset-level links and optional desktop-only hover captions.
- Configurable route titles, colors, meeting details, landmarks, markers and animation timing.
- Automatically scaled route thumbnails with a shared geographic frame per map, optional reference-route traces and expandable route groups, compact schedules and direct route links.
- Optional pin entrance animation with a geographic bottom-center anchor.
- Expandable About this Guide text and optional direct PDF link.
- Responsive map layout for desktop and mobile screens.
- Keyboard navigation, screen-reader descriptions and reduced-motion support.
- Configuration checks and fallback messages for missing route or map files.

## Documentation

| Guide | Read it when… |
| --- | --- |
| [Create your own route guide](docs/CUSTOMIZATION.md) | You are starting from scratch. Follow the steps, beginning with a single map and route. |
| [Preparing maps and artwork](docs/ASSET-PREPARATION.md) | You need to create or align an SVG route, prepare an image, or calculate marker positions. |
| [Configuration reference](docs/CONFIGURATION.md) | You want to look up a specific setting or fine-tune the animation. You do not need to read it all. |
| [Local testing](docs/LOCAL-TESTING.md) | You want to verify a local copy before sharing it. |
| [Engine architecture](docs/ARCHITECTURE.md) | You want to understand how the shared JavaScript, CSS and route timeline work. |
| [Contributing](CONTRIBUTING.md) | You want to propose a fix, documentation update or feature. |
| [Asset credits and licensing](ASSET_CREDITS.md) | You need to check the software license, example assets or attribution. |

## Project structure

```text
route-scrollytelling/
├── core/                       Shared engine — leave unchanged
│   ├── script.js
│   └── style.css
├── examples/
│   ├── generic-demo/           Fictional starter example
│   │   ├── index.html          Page template
│   │   ├── data/
│   │   │   └── site-config.js  Content and settings
│   │   └── assets/             Maps, routes and artwork
│   └── portland-frontrunners/  Real-world showcase
├── docs/
├── README.md
├── LICENSE
├── ASSET_CREDITS.md
└── .gitignore
```

Each example has its own page, configuration and assets. Both use the same shared CSS and JavaScript. To create a new guide, copy `generic-demo` to a new folder under `examples/`. Keep the core files unchanged. Change the short menu instruction in `index.html` if needed. Most customization happens in `data/site-config.js` and `assets/`.

The four configuration groups are `site` (club-wide content), `maps` (backgrounds and legends), `assets` (reusable images) and `routes` (routes in menu order). The engine does not calculate routes, distances or alignment; prepare those before publication.

## Alternative local server (optional)

If Python 3 is installed, open a terminal in the project root and run:

```sh
python3 -m http.server 8000
```

On Windows, `py -m http.server 8000` may be appropriate instead. Open `http://localhost:8000/examples/generic-demo/` in your browser. Stop the server with Ctrl+C when finished.

## Hosting

A completed example can be served by a static web host. Preserve the relative directory structure, including `core/`, when deploying. The example's URL is the path to its folder or `index.html`. Both examples are publicly hosted on GitHub Pages, using the repository root on the `main` branch. The [project landing page](https://wakasrasheed.github.io/route-scrollytelling/) is generated from this README. See the Live Examples section above for direct links to both route guides.

## Troubleshooting

| Problem | Check |
| --- | --- |
| Blank page after editing | Undo the last change, save and refresh. Check for missing quotes, commas or brackets. |
| Missing styling or animation | Serve the project root and check the `../../core/` references in the example HTML. |
| Missing map, image or route | Check exact file paths, capitalization and HTTP responses. |
| Route misaligned with map | Match the SVG coordinate system, map dimensions and viewBox; correct the SVG itself. |
| Route draws backwards | Correct the start node and direction in the SVG. |
| Landmark appears at the wrong time | Check its fade basis and normalized start/end values. |
| PDF or external link fails | Check the configured URL, file location and access permissions. |

For more detail, open your browser's developer tools and look in the Console for `Route Guides` configuration errors or warnings. See [Local testing](docs/LOCAL-TESTING.md).

## Security and accessibility

Use only trusted configuration files and SVGs. The current engine renders HTML in some route text fields and imports SVG content into the document; it does not sanitize arbitrary user uploads. It is intended for static sites maintained by trusted authors, not for accepting untrusted public submissions.

The engine includes accessibility features, but each implementation must supply meaningful text alternatives, readable styling and accessible directions where appropriate. Test with keyboard navigation, reduced motion and assistive technology. These features are not a claim of formal accessibility certification.

## License and asset credits

The original software (including the shared engine, original HTML template and configuration code), original software documentation and original Riverside starter artwork are licensed under the [MIT License](LICENSE), to the extent the maintainer holds the necessary rights. You may modify and reuse the complete Riverside starter example subject to the license terms.

The MIT License does **not** grant rights to third-party maps, logos, trademarks, illustrations, PDFs or other example content. Example assets are outside the software license unless expressly identified as licensed for reuse. See [ASSET_CREDITS.md](ASSET_CREDITS.md) for attribution and asset-specific status.

## Project status

The v1.1.2 update brings the OpenStreetMap background and revised PDF to the Portland example. The live examples linked above use the version currently deployed on GitHub Pages. Before publishing an update, run the [local release checklist](docs/LOCAL-TESTING.md) on both examples. The open-source framework is independent of the official Portland Frontrunners website. See [GitHub Releases](https://github.com/wakasrasheed/route-scrollytelling/releases) for versioned releases.

## Acknowledgments

Designed and developed by Waqas Rasheed, originally for the Portland Frontrunners community. Thanks to the running community and its local gathering places. Detailed map, artwork and branding credits are recorded in [ASSET_CREDITS.md](ASSET_CREDITS.md).
