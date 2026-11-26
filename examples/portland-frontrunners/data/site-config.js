/* Edit this file to customize maps, routes, images, positions, timing, and Resources. */
window.ROUTE_GUIDES_CONFIG = {
  "site": {
    "title": "Portland Frontrunners Route Guides",
    "logo": "assets/site/pfr-logo.png",
    "logoAlt": "Portland Frontrunners Logo",
    "introSummary": "Explore five Portland Frontrunners running routes. Use the NAVIGATE menu to jump directly to a route.",
    "introMapId": "portland-central",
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
          "heading": "Route Guide",
          
          "link": {
            "label": "Download PDF Route Guide",
            "href": "resources/portland-frontrunners-route-guide.pdf",
            "download": true
          }
        },
        {
          "heading": "Credits & Acknowledgments",
          "paragraphs": [
            "Designed and developed by Waqas Rasheed for the Portland Frontrunners community.",
            "Special thanks to our running community, Water Avenue Coffee, and Pine Street Market for being part of our running tradition.",
            "Map imagery by Google Maps, styled using Snazzy Maps."
          ]
        },
        {
          "heading": "Open Source",
          "paragraphs": [
            "Powered by Route Scrollytelling, an open-source framework for interactive route guides."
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
      "id": "portland-central",
      "image": "assets/maps/portland-central/background.png",
      "width": 661,
      "height": 1156,
      "designWidth": 515,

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
  "routes": [
    {
      "id": "saturday-4-mile",
      "mapId": "portland-central",
      "day": "Sat",
      "dayLabel": "Saturday",
      "navLabel": "4-miles Steel-Tilikum Loop",
      "color": "#ff2600",
      "path": "assets/routes/saturday-4-mile/path.svg",
      "pathAlt": "Saturday 4-mile running route",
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
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      "exit": {
        "start": 0.96,
        "end": 1
      },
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
      "id": "saturday-2-5-mile-tilikum",
      "mapId": "portland-central",
      "day": "Sat",
      "dayLabel": "Saturday",
      "navLabel": "2.5-miles Hawthorne-Tilikum Loop",
      "color": "#942192",
      "path": "assets/routes/saturday-2-5-mile-tilikum/path.svg",
      "pathAlt": "Saturday 2.5-mile Hawthorne–Tilikum running route",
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
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      "exit": {
        "start": 0.96,
        "end": 1
      },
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
      "id": "saturday-5-6-mile",
      "mapId": "portland-central",
      "day": "Sat",
      "dayLabel": "Saturday",
      "navLabel": "5- to 6-miles Steel-Tilikum Loop",
      "color": "#017100",
      "path": "assets/routes/saturday-5-6-mile/path.svg",
      "pathAlt": "Saturday 5–6-mile Steel–Tilikum running route",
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
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      "exit": {
        "start": 0.96,
        "end": 1
      },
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
      "id": "saturday-2-5-mile-steel",
      "mapId": "portland-central",
      "day": "Sat",
      "dayLabel": "Saturday",
      "navLabel": "2.5-miles Hawthorne-Steel Loop",
      "color": "#942192",
      "path": "assets/routes/saturday-2-5-mile-steel/path.svg",
      "pathAlt": "Saturday 2.5-mile Hawthorne–Steel running route",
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
      "meeting": {
        "day": "SATURDAYS",
        "time": "Year-Round — 9:00 am",
        "locationHtml": "Meet at the Eastbank<br/>\n                                Esplanade (the end of<br/>\n                                SE Salmon Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      "exit": {
        "start": 0.96,
        "end": 1
      },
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
      "id": "tuesday-4-mile",
      "mapId": "portland-central",
      "day": "Tue",
      "dayLabel": "Tuesday",
      "navLabel": "4-miles Steel-Tilikum Loop",
      "color": "#ff2600",
      "path": "assets/routes/tuesday-4-mile/path.svg",
      "pathAlt": "Tuesday 4-mile running route",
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
      "meeting": {
        "day": "TUESDAYS",
        "time": "Fall to Spring — 6:00 pm",
        "locationHtml": "Meet at the Battleship<br/>\n                                Oregon Memorial (the end<br/>\n                                of SW Pine Street)",
        "fade": {
          "start": 0.2,
          "end": 0.28
        }
      },
      "draw": {
        "start": 0.42,
        "end": 0.88
      },
      "exit": {
        "start": 0.96,
        "end": 1
      },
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
