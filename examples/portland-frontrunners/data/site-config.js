// Real-world showcase. For a guided starter configuration, see examples/generic-demo/data/site-config.js.
// Shared artwork does not imply shared route placement or timing.
/* Edit this file to customize maps, routes, images, positions, timing, and Resources. */
window.ROUTE_GUIDES_CONFIG = {
  // 01 | SITE: club identity, landing map and About/PDF resources.
  "site": {
    "title": "Portland Frontrunners Route Guides",
    "logo": "assets/site/pfr-logo.png",
    "logoAlt": "Portland Frontrunners Logo",
    "introSummary": "All are welcome! Explore our walking and running routes, meeting points and social hangouts. Choose a day and select a route to watch it unfold, or scroll to explore manually.",
    // Optional visible landing copy. Omit colors to use the default single text color.
    "landing": {
      "welcome": "ALL ARE WELCOME!",
      "welcomeColors": ["#BE303B", "#A94B10", "#856400", "#287B47", "#275EAA", "#773DA0"],
      "description": "Explore our walking and running routes, meeting points and social hangouts.",
      "instruction": "Choose a day and select a route to watch it unfold."
    },
    // Must match one maps[].id; selects the background on the landing menu.
    "introMapId": "portland-central",
    // Optional grouped Explore menu. Each route below uses groupId to join a group.
    // The common meeting time is automatically read from that group's routes.
    "routeGroups": [
      { "id": "saturday", "label": "SATURDAY", "location": "EASTBANK ESPLANADE", "thumbnailReferenceRouteId": "saturday-4-mile" },
      { "id": "tuesday", "label": "TUESDAY", "location": "BATTLESHIP OREGON MEMORIAL" }
    ],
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
            "Powered by the open-source Route Scrollytelling framework. Special thanks to Portland Frontrunners, Water Avenue Coffee and Pine Street Market for permission to use their logos."
          ],
          "link": {
            "label": "Route Scrollytelling",
            "href": "https://github.com/wakasrasheed/route-scrollytelling",
            "newTab": true
          }
        },
        {
          "heading": "Map credits",
          "paragraphs": [
            "Map data © OpenStreetMap contributors, available under the Open Database License (ODbL). Map styling and labels customized for Portland Frontrunners."
          ],
          "link": {
            "label": "OpenStreetMap contributors",
            "href": "https://www.openstreetmap.org/copyright",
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
      "image": "assets/maps/portland-central/background.svg",
      // The SVG is twice this size. Keep the existing route canvas for all five paths.
      "width": 661,
      "height": 1156,
      // Overlay sizing reference, not the SVG coordinate width. Start with 520 for a new map.
      "designWidth": 515,

// Legend placement uses percentages of this map; items reference names from assets below.
"legend": {
  "left": "70%",
  "top": "81%",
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
  // 03 | ASSETS: reusable artwork and optional links. One link per actual destination.
  // Generic start/finish and hangout icons stay unlinked in the legend.
  // The four location-specific entries reuse the same two marker images with different map pins.
  "assets": {
    "start-finish": {
      "image": "assets/markers/start-finish-pin.svg"
    },
    "hangout": {
      "image": "assets/markers/social-hangout-pin.svg"
    },
    "saturday-start": {
      "image": "assets/markers/start-finish-pin.svg",
      "link": {
        "url": "https://www.google.com/maps/search/?api=1&query=45.514580,-122.667794",
        "label": "Saturday start / finish in Google Maps",
        "caption": "View meeting location"
      }
    },
    "saturday-hangout": {
      "image": "assets/markers/social-hangout-pin.svg",
      "link": {
        "url": "https://www.google.com/maps/search/?api=1&query=45.5152956,-122.6655476",
        "label": "Saturday social hangout in Google Maps",
        "caption": "View social hangout location"
      }
    },
    "tuesday-start": {
      "image": "assets/markers/start-finish-pin.svg",
      "link": {
        "url": "https://www.google.com/maps/search/?api=1&query=45.5203913,-122.6706965",
        "label": "Tuesday start / finish in Google Maps",
        "caption": "View meeting location"
      }
    },
    "tuesday-hangout": {
      "image": "assets/markers/social-hangout-pin.svg",
      "link": {
        "url": "https://www.google.com/maps/search/?api=1&query=45.5213258,-122.6723426",
        "label": "Tuesday social hangout in Google Maps",
        "caption": "View social hangout location"
      }
    },
    "vera-katz": {
      "image": "assets/landmarks/vera-katz.png",
      "link": {
        "url": "https://en.wikipedia.org/wiki/Eastbank_Esplanade",
        "label": "About the Eastbank Esplanade"
      }
    },
    "battleship": {
      "image": "assets/landmarks/battleship.png",
      "link": {
        "url": "https://www.legion.org/memorials/united-states/oregon/united-states-oregon-battleship-oregon",
        "label": "About the Battleship Oregon Memorial"
      }
    },
    "water-ave-coffee": {
      "image": "assets/landmarks/water-ave-coffee.png",
      "link": {
        "url": "https://wateravenuecoffee.com/pages/about-us",
        "label": "Water Avenue Coffee website",
        "caption": "Visit Water Avenue Coffee"
      }
    },
    "pine-street-market": {
      "image": "assets/landmarks/pine-street-market.png",
      "link": {
        "url": "https://www.pinestreetpdx.com",
        "label": "Pine Street Market website",
        "caption": "Visit Pine Street Market"
      }
    },
    "steel-bridge": {
      "image": "assets/landmarks/steel.png",
      "link": {
        "url": "https://en.wikipedia.org/wiki/Steel_Bridge",
        "label": "About the Steel Bridge"
      }
    },
    "tilikum-bridge": {
      "image": "assets/landmarks/tilikum.png",
      "link": {
        "url": "https://trimet.org/tilikum/",
        "label": "About Tilikum Crossing"
      }
    },
    "hawthorne-bridge": {
      "image": "assets/landmarks/hawthorne.png",
      "link": {
        "url": "https://multco.us/info/hawthorne-bridge",
        "label": "About the Hawthorne Bridge"
      }
    }
  },
  // 04 | ROUTES: independent route definitions in Explore menu order. Duplicate a complete route as a starting point, then give it and its elements unique IDs.
  "routes": [
    {
      // ROUTE 1 | saturday-4-mile — independent map, text, path, positions and timing.
      "id": "saturday-4-mile",
      "groupId": "saturday",
      "mapId": "portland-central",
      "navLabel": "SAT\n4 miles\nSteel to Tilikum Loop",
      "color": "#FF2600",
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
          "--title-color": "#FF2600",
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
        "day": "Saturdays",
        "time": "9:00 AM",
        "season": "Year-round",
        "timeInHeading": true,
        "placeLabel": "Meet at",
        "place": "Eastbank Esplanade",
        "detail": "End of SE Salmon Street",
        "layout": {
          "--meeting-top": "57%",
          "--meeting-width": "43%",
          "--meeting-font-size": "clamp(0.625rem, calc(13 * var(--map-unit)), 0.92rem)",
          "--meeting-day-size": "clamp(0.65rem, calc(18 * var(--map-unit)), 1.25rem)",
          "--meeting-place-size": "clamp(0.7rem, calc(17 * var(--map-unit)), 1.2rem)",
          "--meeting-color": "#24342C",
          "--meeting-glow-rgb": "36, 52, 44",
          "--meeting-day-letter-spacing": "normal",
          "--meeting-day-decoration": "none",
          "--meeting-time-style": "normal",
          "--meeting-time-weight": "500",
          "--meeting-line-height": "1.12",
          "--meeting-time-letter-spacing": "0.06em",
          "--meeting-place-label-letter-spacing": "0.10em"
        },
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
            "top": "44.7%",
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
          "asset": "saturday-start",
          "role": "start-marker",
          "alt": "Saturday 4-mile route starting point",
          "entrance": "bounce",
          "position": {
            "left": "40.66%",
            "top": "56.68%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
          "asset": "saturday-hangout",
          "role": "hangout-marker",
          "alt": "Portland Frontrunners post-run hangout",
          "entrance": "bounce",
          "position": {
            "left": "51.5%",
            "top": "52.7%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
            "left": "66%",
            "top": "48.7%",
            "width": "28%",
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
      "groupId": "saturday",
      "mapId": "portland-central",
      "navLabel": "SAT\n2 ½ miles\nHawthorne to Tilikum Loop",
      "color": "#FF2600",
      "path": "assets/routes/saturday-2-5-mile-tilikum/path.svg",
      "pathAlt": "Saturday 2.5-mile Hawthorne–Tilikum running route",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Hawthorne Bridge<br/>\n                                    to Tilikum Crossing",
        "distanceHtml": "2 ½-MILE SHORT LOOP",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "10%",
          "--title-color": "#FF2600",
          "--title-glow-rgb": "255, 38, 0",
          "--icon-margin-right": "35",
          "--icon-margin-bottom": "5",
          "--svg-left": "10",
          "--svg-top": "-12",
          "--svg-scale": "0.17"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "Saturdays",
        "time": "9:00 AM",
        "season": "Year-round",
        "timeInHeading": true,
        "placeLabel": "Meet at",
        "place": "Eastbank Esplanade",
        "detail": "End of SE Salmon Street",
        "layout": {
          "--meeting-top": "57%",
          "--meeting-width": "43%",
          "--meeting-font-size": "clamp(0.625rem, calc(13 * var(--map-unit)), 0.92rem)",
          "--meeting-day-size": "clamp(0.65rem, calc(18 * var(--map-unit)), 1.25rem)",
          "--meeting-place-size": "clamp(0.7rem, calc(17 * var(--map-unit)), 1.2rem)",
          "--meeting-color": "#24342C",
          "--meeting-glow-rgb": "36, 52, 44",
          "--meeting-day-letter-spacing": "normal",
          "--meeting-day-decoration": "none",
          "--meeting-time-style": "normal",
          "--meeting-time-weight": "500",
          "--meeting-line-height": "1.12",
          "--meeting-time-letter-spacing": "0.06em",
          "--meeting-place-label-letter-spacing": "0.10em"
        },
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
            "top": "44.7%",
            "width": "20%",
            "anchor": "top-left",
            "zIndex": 7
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
          "asset": "saturday-start",
          "role": "start-marker",
          "alt": "Saturday starting point",
          "entrance": "bounce",
          "position": {
            "left": "41.55%",
            "top": "57.30%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
          "asset": "saturday-hangout",
          "role": "hangout-marker",
          "alt": "Saturday post-run hangout",
          "entrance": "bounce",
          "position": {
            "left": "51.5%",
            "top": "52.7%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
            "left": "66%",
            "top": "48.7%",
            "width": "28%",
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
      "groupId": "saturday",
      "mapId": "portland-central",
      "navLabel": "SAT\n5 or 6 miles\nSteel to Tilikum Loop",
      "color": "#FF2600",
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
          "--title-color": "#FF2600",
          "--title-glow-rgb": "255, 38, 0",
          "--icon-margin-right": "20",
          "--icon-margin-bottom": "10",
          "--svg-left": "3",
          "--svg-top": "3",
          "--svg-scale": "0.15"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "Saturdays",
        "time": "9:00 AM",
        "season": "Year-round",
        "timeInHeading": true,
        "placeLabel": "Meet at",
        "place": "Eastbank Esplanade",
        "detail": "End of SE Salmon Street",
        "layout": {
          "--meeting-top": "57%",
          "--meeting-width": "43%",
          "--meeting-font-size": "clamp(0.625rem, calc(13 * var(--map-unit)), 0.92rem)",
          "--meeting-day-size": "clamp(0.65rem, calc(18 * var(--map-unit)), 1.25rem)",
          "--meeting-place-size": "clamp(0.7rem, calc(17 * var(--map-unit)), 1.2rem)",
          "--meeting-color": "#24342C",
          "--meeting-glow-rgb": "36, 52, 44",
          "--meeting-day-letter-spacing": "normal",
          "--meeting-day-decoration": "none",
          "--meeting-time-style": "normal",
          "--meeting-time-weight": "500",
          "--meeting-line-height": "1.12",
          "--meeting-time-letter-spacing": "0.06em",
          "--meeting-place-label-letter-spacing": "0.10em"
        },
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
            "top": "44.7%",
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
          "asset": "saturday-start",
          "role": "start-marker",
          "alt": "Saturday starting point",
          "entrance": "bounce",
          "position": {
            "left": "41.43%",
            "top": "56.75%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
          "asset": "saturday-hangout",
          "role": "hangout-marker",
          "alt": "Post-run hangout",
          "entrance": "bounce",
          "position": {
            "left": "51.5%",
            "top": "52.7%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
            "left": "66%",
            "top": "48.7%",
            "width": "28%",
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
      "groupId": "saturday",
      "mapId": "portland-central",
      "navLabel": "SAT\n2 ½ miles\nHawthorne to Steel Loop",
      "color": "#FF2600",
      "path": "assets/routes/saturday-2-5-mile-steel/path.svg",
      "pathAlt": "Saturday 2.5-mile Hawthorne–Steel running route",
      // Route heading, distance, thumbnail layout and fade.
      "title": {
        "headingHtml": "Hawthorne Bridge<br/>\n                                    to Steel Bridge",
        "distanceHtml": "2 ½-MILE SHORT LOOP",
        "fade": {
          "start": 0,
          "end": 0.1
        },
        "layout": {
          "--title-top": "10%",
          "--title-color": "#FF2600",
          "--title-glow-rgb": "255, 38, 0",
          "--icon-margin-right": "35",
          "--icon-margin-bottom": "10",
          "--svg-left": "-1",
          "--svg-top": "-1",
          "--svg-scale": "0.25"
        }
      },
      // Meeting information; time also supplies the compact menu schedule.
      "meeting": {
        "day": "Saturdays",
        "time": "9:00 AM",
        "season": "Year-round",
        "timeInHeading": true,
        "placeLabel": "Meet at",
        "place": "Eastbank Esplanade",
        "detail": "End of SE Salmon Street",
        "layout": {
          "--meeting-top": "57%",
          "--meeting-width": "43%",
          "--meeting-font-size": "clamp(0.625rem, calc(13 * var(--map-unit)), 0.92rem)",
          "--meeting-day-size": "clamp(0.65rem, calc(18 * var(--map-unit)), 1.25rem)",
          "--meeting-place-size": "clamp(0.7rem, calc(17 * var(--map-unit)), 1.2rem)",
          "--meeting-color": "#24342C",
          "--meeting-glow-rgb": "36, 52, 44",
          "--meeting-day-letter-spacing": "normal",
          "--meeting-day-decoration": "none",
          "--meeting-time-style": "normal",
          "--meeting-time-weight": "500",
          "--meeting-line-height": "1.12",
          "--meeting-time-letter-spacing": "0.06em",
          "--meeting-place-label-letter-spacing": "0.10em"
        },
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
            "top": "44.7%",
            "width": "20%",
            "anchor": "top-left",
            "zIndex": 7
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
          "asset": "saturday-start",
          "role": "start-marker",
          "alt": "Saturday starting point",
          "entrance": "bounce",
          "position": {
            "left": "40.39%",
            "top": "56.67%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
          "asset": "saturday-hangout",
          "role": "hangout-marker",
          "alt": "Post-run hangout",
          "entrance": "bounce",
          "position": {
            "left": "51.5%",
            "top": "52.7%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
            "left": "66%",
            "top": "48.7%",
            "width": "28%",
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
      "groupId": "tuesday",
      "mapId": "portland-central",
      "navLabel": "TUE\n4 miles\nSteel to Tilikum Loop",
      "color": "#FF2600",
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
          "--title-color": "#FF2600",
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
        "day": "Tuesdays",
        "time": "6:00 PM",
        "season": "Fall to Spring",
        "timeInHeading": true,
        "placeLabel": "Meet at",
        "place": "Battleship Oregon Memorial",
        "detail": "End of SW Pine Street",
        "layout": {
          "--meeting-top": "57%",
          "--meeting-width": "43%",
          "--meeting-font-size": "clamp(0.625rem, calc(13 * var(--map-unit)), 0.92rem)",
          "--meeting-day-size": "clamp(0.65rem, calc(18 * var(--map-unit)), 1.25rem)",
          "--meeting-place-size": "clamp(0.7rem, calc(17 * var(--map-unit)), 1.2rem)",
          "--meeting-color": "#24342C",
          "--meeting-glow-rgb": "36, 52, 44",
          "--meeting-day-letter-spacing": "normal",
          "--meeting-day-decoration": "none",
          "--meeting-time-style": "normal",
          "--meeting-time-weight": "500",
          "--meeting-line-height": "1.12",
          "--meeting-time-letter-spacing": "0.06em",
          "--meeting-place-label-letter-spacing": "0.10em"
        },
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
          "asset": "tuesday-start",
          "role": "start-marker",
          "alt": "Tuesday starting point",
          "entrance": "bounce",
          "position": {
            "left": "29.3%",
            "top": "35.1%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
          "asset": "tuesday-hangout",
          "role": "hangout-marker",
          "alt": "Tuesday social hangout location",
          "entrance": "bounce",
          "position": {
            "left": "24.5%",
            "top": "31.9%",
            "width": "5.5%",
            "anchor": "bottom-center",
            "zIndex": 8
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
            "top": "22.9%",
            "width": "17%",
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
