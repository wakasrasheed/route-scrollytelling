// Start with the Riverside example and docs/CUSTOMIZATION.md.
// Edit quoted values first; preserve brackets, commas and unique IDs.
// This is JavaScript, not strict JSON: comments are allowed.
// Test through a local HTTP server after each small change.
/* Riverside Running Club — fictional multi-map starter example.
 * Asset paths are relative to index.html. Each route selects a map with mapId.
 * Route SVG viewBox must match its map; positions are percentages of that map.
 * Timings are fractions from 0 to 1, relative to the chapter or route drawing.
 */
window.ROUTE_GUIDES_CONFIG = {
  // 01 | SITE: club identity, landing map and About/PDF resources.
  "site": {
    "title": "Riverside Running Club",
    "logo": "assets/site/logo.svg",
    // Accessible text for the logo. Paths are relative to index.html, not this JS file.
    "logoAlt": "Riverside Running Club fictional example logo",
    "introSummary": "Explore three fictional running routes across two maps. Select a route to start automatic playback, or scroll to explore manually. Distances and meeting details are illustrative only.",
    // Must match one maps[].id; selects the background on the landing menu.
    "introMapId": "riverside",
    // Optional About cards and links. A PDF link can appear separately in the footer.
    "resources": {
      "heading": "About this Guide",
      "navLabel": "About this Guide",
      "cards": [
        {
          "heading": "About this Guide",
          "paragraphs": [
            "Riverside Running Club is a fictional example with three routes across two schematic maps. Distances and meeting details are illustrative, not real directions. Customize the maps, SVG routes and data/site-config.js using the open-source Route Scrollytelling framework."
          ],
          "link": {
            "label": "Route Scrollytelling",
            "href": "https://github.com/wakasrasheed/route-scrollytelling",
            "newTab": true
          }
        }
      ]
    }
  },
  // 02 | MAPS: define the coordinate canvas, background artwork and optional legend for each map.
  "maps": [
    {
      "id": "riverside",
      "image": "assets/maps/riverside/background.svg",
      // Original map dimensions (pixels or SVG coordinate units); match the route SVG viewBox.
      "width": 800,
      "height": 800,
      // Overlay sizing reference, not the SVG coordinate width. Start with 520 for a new map.
      "designWidth": 520,
      // Legend placement uses percentages of this map; items reference names from assets below.
      "legend": {
        "left": "73%",
        "top": "73%",
        "width": "25%",
        "items": [
          {
            "asset": "start-finish",
            "label": "Start / Finish"
          },
          {
            "asset": "hangout",
            "label": "Social Hangout"
          }
        ]
      }
    },
    {
      "id": "woodland-park",
      "image": "assets/maps/woodland-park/background.svg",
      // Original map dimensions (pixels or SVG coordinate units); match the route SVG viewBox.
      "width": 1000,
      "height": 750,
      // Overlay sizing reference, not the SVG coordinate width. Start with 520 for a new map.
      "designWidth": 520,
      // Legend placement uses percentages of this map; items reference names from assets below.
      "legend": {
        "left": "72%",
        "top": "72%",
        "width": "26%",
        "items": [
          {
            "asset": "start-finish",
            "label": "Trailhead"
          },
          {
            "asset": "scenic-overlook",
            "label": "Scenic stop"
          }
        ]
      }
    }
  ],
  // 03 | ASSETS: reusable named images and optional links. A link is shared by every route occurrence.
  // Fictional places have no real map pins. The bridge and café link to general information only.
  "assets": {
    "start-finish": {
      "image": "assets/markers/start-finish.svg"
    },
    "hangout": {
      "image": "assets/markers/hangout.svg"
    },
    "footbridge": {
      "image": "assets/landmarks/footbridge.svg",
      "link": {
        "url": "https://en.wikipedia.org/wiki/Footbridge",
        "label": "Learn about footbridges (illustrative)"
      }
    },
    "park": {
      "image": "assets/landmarks/park.svg"
    },
    "cafe": {
      "image": "assets/landmarks/cafe.svg",
      "link": {
        "url": "https://en.wikipedia.org/wiki/Coffeehouse",
        "label": "Learn about coffeehouses (illustrative)"
      }
    },
    "scenic-overlook": {
      "image": "assets/landmarks/scenic-overlook.svg"
    }
  },
  // 04 | ROUTES: independent route definitions in Explore menu order. Duplicate a complete route as a starting point, then give it and its elements unique IDs.
  "routes": [
    {
      // ROUTE 1 | wednesday-riverside — independent map, text, path, positions and timing.
      "id": "wednesday-riverside",
      // Must match the ID of the map used when preparing this route SVG.
      "mapId": "riverside",
      // Use \n to separate day, distance and route name into three menu lines.
      "navLabel": "WED\n3 miles\nRiverside Loop",
      // Menu accent and generated menu-icon color; the actual route stroke is defined in its SVG.
      "color": "#b83e28",
      "path": "assets/routes/wednesday-riverside/path.svg",
      // Short text describing the route path; keep it meaningful when replacing the SVG.
      "pathAlt": "Fictional loop crossing the river twice, starting at Westbank Trail",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        // Trusted local HTML; <br/> inserts a line break. Do not paste untrusted HTML.
        "headingHtml": "Riverside<br/>Loop",
        "distanceHtml": "3-MILE LOOP",
        // Fade from invisible at start to fully visible at end; reverse scroll reverses it.
        "fade": {
          "start": 0,
          "end": 0.1
        },
        // CSS custom properties override shared styles for this route only. See docs/CONFIGURATION.md.
        "layout": {
          "--title-top": "8%",
          "--title-right": "3%",
          "--title-width": "26%",
          "--title-color": "#b83e28",
          // RGB channels without parentheses; match the title color for its glow.
          "--title-glow-rgb": "184, 62, 40",
          "--icon-glow-near": "transparent",
          "--icon-glow-far": "transparent",
          // Thumbnail box dimensions and margins use unitless design units, stored as strings.
          "--icon-width": "100",
          "--icon-height": "110",
          "--icon-margin-right": "4",
          "--icon-margin-bottom": "4",
          // Crop/scale the title thumbnail only. These offsets never move the full map route.
          "--svg-scale": "0.17",
          "--svg-left": "-20",
          "--svg-top": "-25"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "WEDNESDAYS",
        "time": "6:00 pm",
        "locationHtml": "Meet at<br/>Westbank Trail",
        "fade": {
          "start": 0.18,
          "end": 0.27
        },
        // CSS custom properties override shared styles for this route only. See docs/CONFIGURATION.md.
        "layout": {
          "--meeting-top": "46%",
          "--meeting-right": "3%",
          "--meeting-width": "26%",
          "--meeting-align": "right",
          "--meeting-color": "#315b4b",
          // Responsive CSS font-size expression; leave unchanged initially.
          "--meeting-day-size": "clamp(0.625rem, calc(14 * var(--map-unit)), 1rem)"
        }
      },
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      // Optional autoplayDuration (a separate route property) is in seconds; default 10.
      "draw": {
        // Begin at 36% of the overall timeline; finish at 86%.
        "start": 0.36,
        "end": 0.86
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          // Unique element ID; use the route ID as a prefix.
          "id": "wednesday-riverside-start-finish",
          // References a name in assets above, not an image filename.
          "asset": "start-finish",
          // Descriptive category, not an animation mode.
          "role": "start-marker",
          "alt": "Start and finish at Westbank Trail",
          // left/top locate the anchor on the map; width is a percentage of map width.
          "entrance": "bounce",
          "position": {
            "left": "22.5%",
            "top": "35%",
            "width": "5%",
            // center places the image center at left/top; top-left uses its upper-left corner.
            "anchor": "bottom-center",
            // Larger whole numbers put this layer above lower-numbered layers.
            "zIndex": 7
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.28,
            "end": 0.34
          }
        },
        {
          // Unique element ID; use the route ID as a prefix.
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
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.16,
            "end": 0.22
          }
        },
        {
          // Unique element ID; use the route ID as a prefix.
          "id": "wednesday-riverside-hangout",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Post-run café gathering",
          "entrance": "bounce",
          "position": {
            "left": "31%",
            "top": "48.125%",
            "width": "4.25%",
            "anchor": "bottom-center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.87,
            "end": 0.9
          }
        },
        {
          // Unique element ID; use the route ID as a prefix.
          "id": "wednesday-riverside-cafe",
          "asset": "cafe",
          "role": "hangout-landmark",
          "alt": "Riverside Café",
          "position": {
            "left": "38.2%",
            "top": "51%",
            "width": "7.75%",
            "anchor": "center",
            "zIndex": 6
          },
          "fade": {
            "basis": "section",
            "start": 0.9,
            "end": 0.94
          }
        }
      ]
    },
    {
      // ROUTE 2 | sunday-park — independent map, text, path, positions and timing.
      "id": "sunday-park",
      "mapId": "riverside",
      "navLabel": "SUN\n5 miles\nPark Loop",
      "color": "#6944a3",
      "path": "assets/routes/sunday-park/path.svg",
      "pathAlt": "Fictional loop crossing the river twice, starting at Eastbank Plaza",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Park<br/>Loop",
        "distanceHtml": "5-MILE LOOP",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "8%",
          "--title-right": "3%",
          "--title-width": "26%",
          "--title-color": "#6944a3",
          "--title-glow-rgb": "105, 68, 163",
          "--icon-glow-near": "transparent",
          "--icon-glow-far": "transparent",
          "--icon-width": "100",
          "--icon-height": "110",
          "--icon-margin-right": "4",
          "--icon-margin-bottom": "4",
          "--svg-scale": "0.14",
          "--svg-left": "-3",
          "--svg-top": "-10"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "SUNDAYS",
        "time": "9:00 am",
        "locationHtml": "Meet at<br/>Eastbank Plaza",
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
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      "draw": {
        "start": 0.36,
        "end": 0.86
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          "id": "sunday-park-start-finish",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Start and finish at Eastbank Plaza",
          "entrance": "bounce",
          "position": {
            "left": "63.75%",
            "top": "81.25%",
            "width": "5%",
            "anchor": "bottom-center",
            "zIndex": 7
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.28,
            "end": 0.34
          }
        },
        {
          "id": "sunday-park-park",
          "asset": "park",
          "role": "en-route-landmark",
          "alt": "West Park",
          "position": {
            "left": "6.625%",
            "top": "43.125%",
            "width": "9.25%",
            "anchor": "center",
            "zIndex": 6
          },
          "fade": {
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.61,
            "end": 0.67
          }
        },
        {
          "id": "sunday-park-hangout",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Post-run café gathering",
          "entrance": "bounce",
          "position": {
            "left": "57.5%",
            "top": "75.125%",
            "width": "4.25%",
            "anchor": "bottom-center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.87,
            "end": 0.9
          }
        },
        {
          "id": "sunday-park-cafe",
          "asset": "cafe",
          "role": "hangout-landmark",
          "alt": "Riverside Café",
          "position": {
            "left": "64.75%",
            "top": "69.25%",
            "width": "7.75%",
            "anchor": "center",
            "zIndex": 6
          },
          "fade": {
            "basis": "section",
            "start": 0.9,
            "end": 0.94
          }
        }
      ]
    },
    {
      // ROUTE 3 | friday-woodland — independent map, text, path, positions and timing.
      "id": "friday-woodland",
      "mapId": "woodland-park",
      "navLabel": "FRI\n4 miles\nWoodland Loop",
      "color": "#237c70",
      "path": "assets/routes/friday-woodland/path.svg",
      "pathAlt": "Fictional Woodland Park loop around Willow Lake, starting at the southwest trailhead",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Woodland<br/>Loop",
        "distanceHtml": "4-MILE LOOP",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "7%",
          "--title-right": "3%",
          "--title-width": "25%",
          "--title-color": "#237c70",
          "--title-glow-rgb": "35, 124, 112",
          "--icon-glow-near": "transparent",
          "--icon-glow-far": "transparent",
          "--icon-width": "100",
          "--icon-height": "72",
          "--icon-margin-right": "4",
          "--icon-margin-bottom": "4",
          "--svg-scale": "0.14",
          "--svg-left": "-9",
          "--svg-top": "-20"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "FRIDAYS",
        "time": "6:30 pm",
        "locationHtml": "Meet at<br/>Woodland Trailhead",
        "fade": {
          "start": 0.23,
          "end": 0.3
        },
        "layout": {
          "--meeting-top": "45%",
          "--meeting-right": "3%",
          "--meeting-width": "25%",
          "--meeting-align": "right",
          "--meeting-color": "#315b4b",
          "--meeting-day-size": "clamp(0.625rem, calc(14 * var(--map-unit)), 1rem)"
        }
      },
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      "draw": {
        "start": 0.36,
        "end": 0.86
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          "id": "friday-woodland-start-finish",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Start and finish at Woodland Trailhead",
          "entrance": "bounce",
          "position": {
            "left": "13.5%",
            "top": "70%",
            "width": "4.5%",
            "anchor": "bottom-center",
            "zIndex": 7
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.31,
            "end": 0.35
          }
        },
        {
          "id": "friday-woodland-overlook",
          "asset": "scenic-overlook",
          "role": "en-route-landmark",
          "alt": "Willow Lake scenic overlook",
          "position": {
            "left": "60%",
            "top": "30%",
            "width": "7%",
            "anchor": "center",
            "zIndex": 6
          },
          "fade": {
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.42,
            "end": 0.49
          }
        }
      ]
    }
  ]
};
