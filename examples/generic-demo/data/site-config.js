/* Riverside Running Club — fictional multi-map starter example.
 * Asset paths are relative to index.html. Each route selects a map with mapId.
 * Route SVG viewBox must match its map; positions are percentages of that map.
 * Timings are fractions from 0 to 1, relative to the chapter or route drawing.
 */
window.ROUTE_GUIDES_CONFIG = {
  "site": {
    "title": "Riverside Running Club",
    "logo": "assets/site/logo.svg",
    "logoAlt": "Riverside Running Club fictional example logo",
    "introSummary": "Explore three fictional running routes across two maps. Use the NAVIGATE menu to jump directly to a route. Distances and meeting details are illustrative only.",
    "introMapId": "riverside",
    "introFade": {
      "start": 0.2,
      "end": 0.6
    },
    "introLegendFade": {
      "start": 0.7,
      "end": 0.95
    },
    "mapTransitionFraction": 0.1,
    "resources": {
      "heading": "Resources",
      "navLabel": "RESOURCES",
      "cards": [
        {
          "heading": "About this demo",
          "paragraphs": [
            "Riverside Running Club is fictional. Three routes use two schematic maps: Riverside and Woodland Park. Distances and meeting details are illustrative, not real running directions."
          ]
        },
        {
          "heading": "Customize this example",
          "paragraphs": [
            "Replace the maps and SVG routes, then edit data/site-config.js. Each route selects its map using mapId."
          ]
        },
        {
          "heading": "Open Source",
          "paragraphs": [
            "Powered by Route Scrollytelling."
          ],
          "link": {
            "label": "View on GitHub",
            "href": "https://github.com/wakasrasheed/route-scrollytelling",
            "newTab": true
          }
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
      "width": 1000,
      "height": 750,
      "designWidth": 520,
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
  "assets": {
    "start-finish": {
      "image": "assets/markers/start-finish.svg"
    },
    "hangout": {
      "image": "assets/markers/hangout.svg"
    },
    "footbridge": {
      "image": "assets/landmarks/footbridge.svg"
    },
    "park": {
      "image": "assets/landmarks/park.svg"
    },
    "cafe": {
      "image": "assets/landmarks/cafe.svg"
    },
    "scenic-overlook": {
      "image": "assets/landmarks/scenic-overlook.svg"
    }
  },
  "routes": [
    {
      "id": "wednesday-riverside",
      "mapId": "riverside",
      "day": "Wed",
      "dayLabel": "Wednesday",
      "navLabel": "3-mile Riverside Loop",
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
      "exit": {
        "start": 0.96,
        "end": 1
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
        },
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
        },
        {
          "id": "wednesday-riverside-hangout",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Post-run café gathering",
          "position": {
            "left": "31%",
            "top": "48.125%",
            "width": "4.25%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.87,
            "end": 0.9
          }
        },
        {
          "id": "wednesday-riverside-cafe",
          "asset": "cafe",
          "role": "hangout-landmark",
          "alt": "Riverside Café",
          "position": {
            "left": "31%",
            "top": "54%",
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
      "id": "sunday-park",
      "mapId": "riverside",
      "day": "Sun",
      "dayLabel": "Sunday",
      "navLabel": "5-mile Park Loop",
      "color": "#6944a3",
      "path": "assets/routes/sunday-park/path.svg",
      "pathAlt": "Fictional loop crossing the river twice, starting at Eastbank Plaza",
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
      "draw": {
        "start": 0.36,
        "end": 0.86
      },
      "exit": {
        "start": 0.96,
        "end": 1
      },
      "elements": [
        {
          "id": "sunday-park-start-finish",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Start and finish at Eastbank Plaza",
          "position": {
            "left": "63.75%",
            "top": "81.25%",
            "width": "5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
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
          "position": {
            "left": "57.5%",
            "top": "75.125%",
            "width": "4.25%",
            "anchor": "center",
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
            "left": "57.5%",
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
      "id": "friday-woodland",
      "mapId": "woodland-park",
      "day": "Fri",
      "dayLabel": "Friday",
      "navLabel": "4-mile Woodland Loop",
      "color": "#237c70",
      "path": "assets/routes/friday-woodland/path.svg",
      "pathAlt": "Fictional Woodland Park loop around Willow Lake, starting at the southwest trailhead",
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
      "draw": {
        "start": 0.36,
        "end": 0.86
      },
      "exit": {
        "start": 0.96,
        "end": 1
      },
      "elements": [
        {
          "id": "friday-woodland-start-finish",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Start and finish at Woodland Trailhead",
          "position": {
            "left": "13.5%",
            "top": "70%",
            "width": "4.5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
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
            "basis": "drawing",
            "start": 0.42,
            "end": 0.49
          }
        }
      ]
    }
  ]
};
