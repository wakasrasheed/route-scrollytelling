// Real-world showcase. For a guided starter configuration, see examples/generic-demo/data/site-config.js.
// Shared artwork does not imply shared route placement or timing.
/* Edit this file to customize maps, routes, images, positions, timing, and Resources. */
window.ROUTE_GUIDES_CONFIG = {
  // 01 | SITE: club identity, landing map and About/PDF resources.
  "site": {
    "title": "Route Guides",
    "logo": "assets/site/pfr-logo.png",
    "logoAlt": "Portland Frontrunners Logo",
    "introSummary": "Explore five Portland Frontrunners running routes. Select a route to start automatic playback, or scroll to explore manually.",
    // Must match one maps[].id; selects the background on the landing menu.
    "introMapId": "portland-central",
    // Optional About cards and links. A PDF link can appear separately in the footer.
    "resources": {
      "heading": "About this Guide",
      "navLabel": "About this Guide",
      "cards": [
        {
          "heading": "Route Guide",
          "link": {
            "label": "Route Guide (PDF)",
            "href": "resources/portland-frontrunners-route-guide.pdf",
            "download": true
          }
        },
        {
          "heading": "About this Guide",
          "paragraphs": [
            "Powered by the open-source Route Scrollytelling framework. Special thanks to the Portland Frontrunners, Water Avenue Coffee and Pine Street Market for permission to use their logos. Map imagery by Google Maps, styled with Snazzy Maps."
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
      "id": "portland-central",
      "image": "assets/maps/portland-central/background.png",
      "width": 661,
      "height": 1156,
      // Overlay sizing reference, not the SVG coordinate width. Start with 520 for a new map.
      "designWidth": 515,

// Legend placement uses percentages of this map; items reference names from assets below.
"legend": {
  "left": "62.5%",
  "top": "68.2%",
  "width": "28%",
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

    }
  ],
// 03 | ASSETS: reusable named image files. Changing a file here affects every reference to that asset.
"assets": {
  "start-finish": {
    "image": "assets/markers/start-finish-flag.png"
  },
  "hangout": {
    "image": "assets/markers/social-hangout-people.png"
  },
    "vera-katz": {
      "image": "assets/landmarks/vera-katz.png"
    },
    "battleship": {
      "image": "assets/landmarks/battleship.png"
    },
    "water-ave-coffee": {
      "image": "assets/landmarks/water-ave-coffee.png"
    },
"pine-street-market": {
  "image": "assets/landmarks/pine-street-market.png"
},
    "steel-bridge": {
      "image": "assets/landmarks/steel.png"
    },
    "tilikum-bridge": {
      "image": "assets/landmarks/tilikum.png"
    },
    "hawthorne-bridge": {
      "image": "assets/landmarks/hawthorne.png"
    }
  },
  // 04 | ROUTES: independent route definitions in Explore menu order. Duplicate a complete route as a starting point, then give it and its elements unique IDs.
  "routes": [
    {
      // ROUTE 1 | saturday-4-mile — independent map, text, path, positions and timing.
      "id": "saturday-4-mile",
      "mapId": "portland-central",
      "navLabel": "SAT\n4 miles\nSteel–Tilikum Loop",
      "color": "#ff2600",
      "path": "assets/routes/saturday-4-mile/path.svg",
      "pathAlt": "Saturday 4-mile running route",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        
        "headingHtml": "Tilikum Crossing<br/>\n                                    to Steel Bridge",
        "distanceHtml": "4-MILES LONG LOOP<br/>\n                                    (SIGNATURE ROUTE)",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "20%",
          "--title-width": "41%",
          "--title-height": "24%",
          "--title-justify": "flex-end",
          "--title-color": "#ff2600",
          "--title-glow-rgb": "255, 38, 0",
          "--icon-margin-right": "10",
          "--icon-margin-bottom": "-20",
          "--svg-left": "-8.5",
          "--svg-top": "-13",
          "--svg-scale": "0.15"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          "id": "saturday-4-mile-vera-katz",
          "asset": "vera-katz",
          "role": "starting-landmark",
          "alt": "Vera Katz Eastbank Esplanade meeting point",
          "position": {
            "left": "28.1%",
            "top": "46.6%",
            "width": "20%",
            "anchor": "top-left"
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.26,
            "end": 0.33
          }
        },
        {
          "id": "saturday-4-mile-start",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Saturday 4-mile route starting point",
          "position": {
            "left": "40.5%",
            "top": "56%",
            "width": "6.5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.33,
            "end": 0.4
          }
        },
        {
          "id": "saturday-4-mile-steel",
          "asset": "steel-bridge",
          "role": "en-route-landmark",
          "alt": "Steel Bridge, Portland",
          "position": {
            "left": "37.5%",
            "top": "6.3%",
            "width": "44%",
            "anchor": "center"
          },
          "fade": {
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.7,
            "end": 0.75
          }
        },
        {
          "id": "saturday-4-mile-tilikum",
          "asset": "tilikum-bridge",
          "role": "en-route-landmark",
          "alt": "Tilikum Crossing, Portland",
          "position": {
            "left": "42%",
            "top": "91.2%",
            "width": "63%",
            "anchor": "center"
          },
          "fade": {
            "basis": "drawing",
            "start": 0.15,
            "end": 0.2
          }
        },
        {
          "id": "saturday-4-mile-hangout-marker",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Portland Frontrunners post-run hangout",
          "position": {
            "left": "51.5%",
            "top": "51.5%",
            "width": "5%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.89,
            "end": 0.92
          }
        },
        {
          "id": "saturday-4-mile-water-avenue",
          "asset": "water-ave-coffee",
          "role": "hangout-landmark",
          "alt": "Water Avenue, Portland",
          "position": {
            "left": "68%",
            "top": "48.4%",
            "width": "37%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.92,
            "end": 0.95
          }
        }
      ]
    },
    {
      // ROUTE 2 | saturday-2-5-mile-tilikum — independent map, text, path, positions and timing.
      "id": "saturday-2-5-mile-tilikum",
      "mapId": "portland-central",
      "navLabel": "SAT\n2.5 miles\nHawthorne–Tilikum Loop",
      "color": "#942192",
      "path": "assets/routes/saturday-2-5-mile-tilikum/path.svg",
      "pathAlt": "Saturday 2.5-mile Hawthorne–Tilikum running route",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Hawthorne Bridge<br/>\n                                    to Tilikum Crossing",
        "distanceHtml": "2.5-MILES SHORT LOOP",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "10%",
          "--title-color": "#942192",
          "--title-glow-rgb": "148, 33, 146",
          "--icon-margin-right": "35",
          "--icon-margin-bottom": "5",
          "--svg-left": "10",
          "--svg-top": "-12",
          "--svg-scale": "0.17"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          "id": "saturday-2-5-mile-tilikum-vera-katz",
          "asset": "vera-katz",
          "role": "starting-landmark",
          "alt": "Vera Katz Eastbank Esplanade",
          "position": {
            "left": "28.1%",
            "top": "46.6%",
            "width": "20%",
            "anchor": "top-left"
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.26,
            "end": 0.33
          }
        },
        {
          "id": "saturday-2-5-mile-tilikum-start",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Saturday starting point",
          "position": {
            "left": "41.5%",
            "top": "56%",
            "width": "6.5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.33,
            "end": 0.4
          }
        },
        {
          "id": "saturday-2-5-mile-tilikum-hawthorne",
          "asset": "hawthorne-bridge",
          "role": "en-route-landmark",
          "alt": "Hawthorne Bridge",
          "position": {
            "left": "20.2%",
            "top": "53.6%",
            "width": "47%",
            "anchor": "center",
            "zIndex": 6
          },
          "fade": {
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.85,
            "end": 0.9
          }
        },
        {
          "id": "saturday-2-5-mile-tilikum-tilikum",
          "asset": "tilikum-bridge",
          "role": "en-route-landmark",
          "alt": "Tilikum Crossing",
          "position": {
            "left": "42%",
            "top": "91.2%",
            "width": "63%",
            "anchor": "center"
          },
          "fade": {
            "basis": "drawing",
            "start": 0.29,
            "end": 0.34
          }
        },
        {
          "id": "saturday-2-5-mile-tilikum-hangout-marker",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Saturday post-run hangout",
          "position": {
            "left": "51.5%",
            "top": "51.5%",
            "width": "5%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.89,
            "end": 0.92
          }
        },
        {
          "id": "saturday-2-5-mile-tilikum-water-avenue",
          "asset": "water-ave-coffee",
          "role": "hangout-landmark",
          "alt": "Water Avenue Coffee",
          "position": {
            "left": "68%",
            "top": "48.4%",
            "width": "37%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.92,
            "end": 0.95
          }
        }
      ]
    },
    {
      // ROUTE 3 | saturday-5-6-mile — independent map, text, path, positions and timing.
      "id": "saturday-5-6-mile",
      "mapId": "portland-central",
      "navLabel": "SAT\n5–6 miles\nSteel–Tilikum Loop",
      "color": "#017100",
      "path": "assets/routes/saturday-5-6-mile/path.svg",
      "pathAlt": "Saturday 5–6-mile Steel–Tilikum running route",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Steel Bridge<br/>\n                                    to Tilikum Crossing<br/>\n                                    With Added Distance",
        "distanceHtml": "5- or 6-MILES LONG LOOP<br/>\n                                    5-MILES: Up to NW 9<sup>th</sup><br/>\n                                    6-MILES: Up to NW 15<sup>th</sup>",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "10%",
          "--title-color": "#017100",
          "--title-glow-rgb": "1, 113, 0",
          "--icon-margin-right": "20",
          "--icon-margin-bottom": "10",
          "--svg-left": "3",
          "--svg-top": "3",
          "--svg-scale": "0.15"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          "id": "saturday-5-6-mile-vera-katz",
          "asset": "vera-katz",
          "role": "starting-landmark",
          "alt": "Vera Katz Eastbank Esplanade",
          "position": {
            "left": "28.1%",
            "top": "46.6%",
            "width": "20%",
            "anchor": "top-left"
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.26,
            "end": 0.33
          }
        },
        {
          "id": "saturday-5-6-mile-start",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Saturday starting point",
          "position": {
            "left": "41.5%",
            "top": "56%",
            "width": "6.5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.33,
            "end": 0.4
          }
        },
        {
          "id": "saturday-5-6-mile-tilikum",
          "asset": "tilikum-bridge",
          "role": "en-route-landmark",
          "alt": "Tilikum Crossing",
          "position": {
            "left": "42%",
            "top": "91.2%",
            "width": "63%",
            "anchor": "center"
          },
          "fade": {
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.13,
            "end": 0.18
          }
        },
        {
          "id": "saturday-5-6-mile-steel",
          "asset": "steel-bridge",
          "role": "en-route-landmark",
          "alt": "Steel Bridge",
          "position": {
            "left": "37.5%",
            "top": "6.3%",
            "width": "44%",
            "anchor": "center"
          },
          "fade": {
            "basis": "drawing",
            "start": 0.75,
            "end": 0.8
          }
        },
        {
          "id": "saturday-5-6-mile-hangout-marker",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Post-run hangout",
          "position": {
            "left": "51.5%",
            "top": "51.5%",
            "width": "5%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.89,
            "end": 0.92
          }
        },
        {
          "id": "saturday-5-6-mile-water-avenue",
          "asset": "water-ave-coffee",
          "role": "hangout-landmark",
          "alt": "Water Avenue Coffee",
          "position": {
            "left": "68%",
            "top": "48.4%",
            "width": "37%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.92,
            "end": 0.95
          }
        }
      ]
    },
    {
      // ROUTE 4 | saturday-2-5-mile-steel — independent map, text, path, positions and timing.
      "id": "saturday-2-5-mile-steel",
      "mapId": "portland-central",
      "navLabel": "SAT\n2.5 miles\nHawthorne–Steel Loop",
      "color": "#942192",
      "path": "assets/routes/saturday-2-5-mile-steel/path.svg",
      "pathAlt": "Saturday 2.5-mile Hawthorne–Steel running route",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Hawthorne Bridge<br/>\n                                    to Steel Bridge",
        "distanceHtml": "2.5-MILES SHORT LOOP",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "10%",
          "--title-color": "#942192",
          "--title-glow-rgb": "148, 33, 146",
          "--icon-margin-right": "35",
          "--icon-margin-bottom": "10",
          "--svg-left": "-1",
          "--svg-top": "-1",
          "--svg-scale": "0.25"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          "id": "saturday-2-5-mile-steel-vera-katz",
          "asset": "vera-katz",
          "role": "starting-landmark",
          "alt": "Vera Katz Eastbank Esplanade",
          "position": {
            "left": "28.1%",
            "top": "46.6%",
            "width": "20%",
            "anchor": "top-left"
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.26,
            "end": 0.33
          }
        },
        {
          "id": "saturday-2-5-mile-steel-start",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Saturday starting point",
          "position": {
            "left": "41.5%",
            "top": "56%",
            "width": "6.5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.33,
            "end": 0.4
          }
        },
        {
          "id": "saturday-2-5-mile-steel-hawthorne",
          "asset": "hawthorne-bridge",
          "role": "en-route-landmark",
          "alt": "Hawthorne Bridge",
          "position": {
            "left": "20.2%",
            "top": "53.6%",
            "width": "47%",
            "anchor": "center",
            "zIndex": 6
          },
          "fade": {
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.04,
            "end": 0.09
          }
        },
        {
          "id": "saturday-2-5-mile-steel-steel",
          "asset": "steel-bridge",
          "role": "en-route-landmark",
          "alt": "Steel Bridge",
          "position": {
            "left": "37.5%",
            "top": "6.3%",
            "width": "44%",
            "anchor": "center"
          },
          "fade": {
            "basis": "drawing",
            "start": 0.52,
            "end": 0.57
          }
        },
        {
          "id": "saturday-2-5-mile-steel-hangout-marker",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Post-run hangout",
          "position": {
            "left": "51.5%",
            "top": "51.5%",
            "width": "5%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.89,
            "end": 0.92
          }
        },
        {
          "id": "saturday-2-5-mile-steel-water-avenue",
          "asset": "water-ave-coffee",
          "role": "hangout-landmark",
          "alt": "Water Avenue Coffee",
          "position": {
            "left": "68%",
            "top": "48.4%",
            "width": "37%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.92,
            "end": 0.95
          }
        }
      ]
    },
    {
      // ROUTE 5 | tuesday-4-mile — independent map, text, path, positions and timing.
      "id": "tuesday-4-mile",
      "mapId": "portland-central",
      "navLabel": "TUE\n4 miles\nSteel–Tilikum Loop",
      "color": "#ff2600",
      "path": "assets/routes/tuesday-4-mile/path.svg",
      "pathAlt": "Tuesday 4-mile running route",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Tilikum Crossing<br/>\n                                    to Steel Bridge",
        "distanceHtml": "4-MILES LONG LOOP<br/>\n                                    (SIGNATURE ROUTE)",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "20%",
          "--title-width": "41%",
          "--title-height": "24%",
          "--title-justify": "flex-end",
          "--title-color": "#ff2600",
          "--title-glow-rgb": "255, 38, 0",
          "--icon-margin-right": "10",
          "--icon-margin-bottom": "-20",
          "--svg-left": "-8.5",
          "--svg-top": "-13",
          "--svg-scale": "0.15"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "TUESDAYS",
        "time": "Fall to Spring — 6:00 pm",
        "locationHtml": "Meet at the Battleship<br/>\n                                Oregon Memorial (the end<br/>\n                                of SW Pine Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      // Start/end are fractions of the full route timeline (0 to 1), not seconds.
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      // Markers and landmarks: each occurrence has its own position and fade, even when artwork is shared.
      "elements": [
        {
          "id": "tuesday-4-mile-battleship",
          "asset": "battleship",
          "role": "starting-landmark",
          "alt": "Battleship Oregon Memorial",
          "position": {
            "left": "37%",
            "top": "30.45%",
            "width": "22%",
            "anchor": "center"
          },
          "fade": {
            // Section-relative: 0 = route begins, 1 = route ends. Useful for start and post-run markers.
            "basis": "section",
            "start": 0.26,
            "end": 0.33
          }
        },
        {
          "id": "tuesday-4-mile-start",
          "asset": "start-finish",
          "role": "start-marker",
          "alt": "Tuesday starting point",
          "position": {
            "left": "32.5%",
            "top": "33.9%",
            "width": "6.5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.33,
            "end": 0.4
          }
        },
        {
          "id": "tuesday-4-mile-tilikum",
          "asset": "tilikum-bridge",
          "role": "en-route-landmark",
          "alt": "Tilikum Crossing",
          "position": {
            "left": "42%",
            "top": "91.2%",
            "width": "63%",
            "anchor": "center"
          },
          "fade": {
            // Drawing-relative: 0 = stroke begins, 1 = stroke finishes. Use for landmarks along the path.
            "basis": "drawing",
            "start": 0.35,
            "end": 0.4
          }
        },
        {
          "id": "tuesday-4-mile-steel",
          "asset": "steel-bridge",
          "role": "en-route-landmark",
          "alt": "Steel Bridge",
          "position": {
            "left": "37.5%",
            "top": "6.3%",
            "width": "44%",
            "anchor": "center"
          },
          "fade": {
            "basis": "drawing",
            "start": 0.85,
            "end": 0.9
          }
        },
        {
          "id": "tuesday-4-mile-hangout-marker",
          "asset": "hangout",
          "role": "hangout-marker",
          "alt": "Tuesday social hangout location",
          "position": {
            "left": "24.5%",
            "top": "31.9%",
            "width": "5%",
            "anchor": "center",
            "zIndex": 7
          },
          "fade": {
            "basis": "section",
            "start": 0.89,
            "end": 0.92
          }
        },
        {
"id": "tuesday-4-mile-pine-street-market",
"asset": "pine-street-market",
"role": "hangout-landmark",
"alt": "Pine Street Market, Tuesday post-run social hangout",
          "position": {
            "left": "20.5%",
            "top": "23.9%",
            "width": "20%",
            "anchor": "center"
          },
          "fade": {
            "basis": "section",
            "start": 0.92,
            "end": 0.95
          }
        }
      ]
    }
  ]
};
