/*
 * Route Scrollytelling — reusable scrollytelling engine.
 * Edit data/site-config.js to change maps, routes, images, positions, or timing.
 * The SVG drawing direction is encoded in each route's SVG path.
 */
(() => {
    "use strict";

    // 01 | Read and validate the local configuration before building any interface.
    const config = window.ROUTE_GUIDES_CONFIG;
    if (!config || !Array.isArray(config.maps) || !Array.isArray(config.routes)) {
        console.error("Route Guides: data/site-config.js is missing or invalid.");
        return;
    }
    const introMapId = config.site?.introMapId ?? config.maps[0]?.id;
    // Reject invalid IDs, map references, positions and timing ranges. Missing image assets are
    // warned about separately; this is not a complete schema validator.
    function validateRouteDefinitions() {
        const errors = [];
        const mapIds = new Set(config.maps.map(map => map?.id));
        const routeIds = new Set();
        const elementIds = new Set();
        if (!config.site || typeof config.site !== "object" || Array.isArray(config.site)) {
            errors.push("The site configuration is missing or invalid.");
        } else if (typeof introMapId !== "string" ||
            !mapIds.has(introMapId)) {
            errors.push(
                `Site introMapId '${String(introMapId)}' does not match a configured map.`
            );
        }
        if (!config.assets || typeof config.assets !== "object" || Array.isArray(config.assets)) {
            errors.push("The assets dictionary is missing or invalid.");
        } else {
            for (const [assetName, asset] of Object.entries(config.assets)) {
                if (!asset || typeof asset.image !== "string" || !asset.image.trim()) {
                    console.warn(
                        "Route Guides configuration: asset '" + assetName +
                        "' needs a non-empty image path."
                    );
                }
            }
        }
        const seenMapIds = new Set();

        for (const map of config.maps) {
            if (!map || typeof map.id !== "string" || !map.id.trim()) {
                errors.push("A map is missing a valid ID.");
                continue;
            }

            if (seenMapIds.has(map.id)) {
                errors.push("Duplicate map ID: " + map.id);
            }
            seenMapIds.add(map.id);

            for (const field of ["width", "height", "designWidth"]) {
                if (!Number.isInteger(map[field]) || map[field] <= 0) {
                    errors.push(
                        "Map '" + map.id + "' needs a positive whole number for '" + field + "'."
                    );
                }
            }

            if (typeof map.image !== "string" || !map.image.trim()) {
                errors.push("Map '" + map.id + "' has no background image path.");
            }
        }
        for (const route of config.routes) {
            if (!route?.id) {
                errors.push("A route is missing its ID.");
                continue;
            }

            if (routeIds.has(route.id)) {
                errors.push(`Duplicate route ID: ${route.id}`);
            }
            routeIds.add(route.id);

            if (!mapIds.has(route.mapId)) {
                errors.push(`Route '${route.id}' uses unknown map '${route.mapId}'.`);
            }

            if (typeof route.path !== "string" || !route.path.trim()) {
                errors.push(`Route '${route.id}' has no SVG path.`);
            }

            if (route.elements != null && !Array.isArray(route.elements)) {
                errors.push(`Route '${route.id}' has an invalid elements list.`);
            }

            for (const item of Array.isArray(route.elements) ? route.elements : []) {
                const elementId = item?.id || `${route.id}-${item?.asset}`;

                if (elementIds.has(elementId)) {
                    errors.push(`Duplicate element ID: ${elementId}`);
                }
                elementIds.add(elementId);
                const position = item?.position;

                if (!position || typeof position !== "object" || Array.isArray(position)) {
                    errors.push(`Element '${elementId}' needs a position object.`);
                } else {
                    for (const property of ["left", "top", "width"]) {
                        const value = position[property];
                        if (typeof value !== "string" ||
                            !value.trim() ||
                            !CSS.supports(property, value)) {
                            errors.push(
                                `Element '${elementId}' has an invalid position.${property}: '${String(value)}'.`
                            );
                        }
                    }

                    if (position.anchor !== undefined &&
                        !["center", "top-left", "bottom-center"].includes(position.anchor)) {
                        errors.push(
                            `Element '${elementId}' has an unknown position.anchor: '${position.anchor}'.`
                        );
                    }

                    if (position.zIndex !== undefined &&
                        !Number.isInteger(position.zIndex)) {
                        errors.push(
                            `Element '${elementId}' needs a whole number for position.zIndex.`
                        );
                    }
                }
            }
        }
        function checkTiming(label, timing) {
            if (timing === undefined) return; // Optional timings use engine defaults.

            if (!timing || typeof timing !== "object" || Array.isArray(timing) ||
                !Number.isFinite(timing.start) || !Number.isFinite(timing.end) ||
                timing.start < 0 || timing.end > 1 || timing.start >= timing.end) {
                errors.push(`${label}: expected 0 <= start < end <= 1.`);
            }
        }

        for (const route of config.routes) {
            if (!route || !route.id) continue;

            checkTiming(`Route '${route.id}' draw`, route.draw);

            checkTiming(`Route '${route.id}' title.fade`, route.title?.fade);
            checkTiming(`Route '${route.id}' meeting.fade`, route.meeting?.fade);

            for (const item of Array.isArray(route.elements) ? route.elements : []) {
                if (!item || typeof item !== "object") continue;
                const itemId = item.id || `${route.id}-${item.asset}`;
                checkTiming(`Element '${itemId}' fade`, item.fade);

                if (item.fade?.basis !== undefined &&
                    !["section", "drawing"].includes(item.fade.basis)) {
                    errors.push(
                        `Element '${itemId}' fade.basis must be 'section' or 'drawing'.`
                    );
                }
            }
        }

        if (errors.length) {
            errors.forEach(error => {
                console.error(`Route Guides configuration: ${error}`);
            });
            return false;
        }

        return true;
    }

    if (!validateRouteDefinitions()) return;

    // Warn when a route or map legend refers to an undefined image asset.
    const assetNames = new Set(Object.keys(config.assets || {}));

    for (const map of config.maps) {
        if (!Array.isArray(map?.legend?.items)) continue;

        for (const entry of map.legend.items) {
            if (!assetNames.has(entry?.asset)) {
                console.warn(
                    `Route Guides configuration: map '${map.id}' legend ` +
                    `refers to unknown asset '${String(entry?.asset)}'.`
                );
            }
        }
    }

    for (const route of config.routes) {
        if (!Array.isArray(route?.elements)) continue;

        for (const item of route.elements) {
            if (!assetNames.has(item?.asset)) {
                console.warn(
                    `Route Guides configuration: route '${route.id}' element ` +
                    `'${item?.id || "(no ID)"}' refers to unknown asset ` +
                    `'${String(item?.asset)}'.`
                );
            }
        }
    }
    // 02 | Shared DOM helpers and registries. Maps are keyed by ID; route records own their
    // scene and scroll section; animations hold measured SVG paths.
    const byId = id => document.getElementById(id);
    const clamp = value => Math.max(0, Math.min(1, value));
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mapHost = byId("map-host");
    const storySections = document.querySelector(".story-sections");
    const mapElements = new Map();
    const routeRecords = [];
    const routeAnimations = new Map();
    if (!mapHost || !storySections) {
        console.error("Route Guides: the page shell is incomplete.");
        return;
    }

    // Convert a fade interval into opacity 0–1. Reduced motion uses a discrete reveal at the end
    // of the interval.
    function opacityBetween(progress, start, end) {
        if (reducedMotionQuery.matches) {
            return progress >= end ? 1 : 0;
        }
        return clamp((progress - start) / (end - start));
    }

    // Only the site's trusted local HTML fields are parsed here; the result is
    // always assigned as plain text to accessible descriptions.
    function textFromHtml(html) {
        const template = document.createElement("template");
        template.innerHTML = String(html || "").replace(/<br\s*\/?>/gi, " ");
        return (template.content.textContent || "").replace(/\s+/g, " ").trim();
    }

    // Small DOM factory: optional class, parent and plain-text content. Returns the new element
    // for further configuration.
    function create(tag, className, parent, text) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined) el.textContent = text;
        if (parent) parent.appendChild(el);
        return el;
    }

    // Resources use plain text and ordinary links from the site configuration.
    // Missing or invalid resource entries do not interrupt the route engine.
    // 03 | Build the About panel from resource cards. The first PDF link is promoted to the
    // landing footer; other links remain in the panel.
    function initializeResources() {
        const grid = byId("resources-grid");
        const heading = byId("resources-heading");
        if (!grid || !heading) return;
        const resources = config.site.resources;
        const aboutButton = byId("resources-open"), pdf = byId("guide-pdf");
        const pageHeading = resources?.heading || "About this Guide";
        heading.textContent = pageHeading;
        // Underline just the label, not the trailing space or caret. Upgrade older
        // example HTML gracefully when its label is still a plain text node.
        let aboutLabel = aboutButton.querySelector(".about-label");
        if (!aboutLabel) {
            aboutLabel = document.createElement("span");
            aboutLabel.className = "about-label";
            const first = aboutButton.firstChild;
            if (first?.nodeType === Node.TEXT_NODE) first.replaceWith(aboutLabel);
            else aboutButton.prepend(aboutLabel);
        }
        aboutLabel.textContent = (resources?.navLabel || pageHeading).trim();
        grid.replaceChildren();
        if (!Array.isArray(resources?.cards)) { byId("landing-footer").hidden = true; return; }
        for (const item of resources.cards) {
            if (typeof item?.heading !== "string" || !item.heading.trim()) continue;
            const card = create("section", "resources-card", grid);
            // Heading is retained in configuration; the compact About view uses plain text.
            for (const paragraph of Array.isArray(item.paragraphs) ? item.paragraphs : []) {
                if (typeof paragraph === "string" && paragraph.trim()) {
                    create("p", "", card, paragraph);
                }
            }
            const link = item.link;
            if (typeof link?.href !== "string" || !link.href.trim() ||
                typeof link.label !== "string" || !link.label.trim()) continue;

            // Accept relative website paths and HTTP(S) URLs only.
            let url;
            try {
                url = new URL(link.href, document.baseURI);
            } catch {
                console.warn("Route Guides: invalid resource link:", link.href);
                continue;
            }
            if (!["http:", "https:"].includes(url.protocol)) {
                console.warn("Route Guides: unsupported resource link:", link.href);
                continue;
            }
            if (pdf.hidden && /\.pdf$/i.test(url.pathname)) {
                pdf.href = link.href; pdf.textContent = link.label;
                if (link.download === true) pdf.setAttribute("download", "");
                if (link.newTab === true) { pdf.target = "_blank"; pdf.rel = "noopener noreferrer"; }
                pdf.hidden = false;
                if (!card.querySelector("p")) card.remove();
                continue;
            }
            const inline = [...card.querySelectorAll("p")].find(p => p.textContent.includes(link.label));
            const paragraph = inline || create("p", "resources-link", card);
            let tail = "";
            if (inline) {
                const text = inline.textContent, index = text.indexOf(link.label);
                inline.textContent = text.slice(0, index);
                tail = text.slice(index + link.label.length);
            }
            const anchor = create("a", "", paragraph, link.label);
            anchor.href = link.href;
            if (link.download === true) anchor.setAttribute("download", "");
            if (link.newTab === true) {
                anchor.target = "_blank";
                anchor.rel = "noopener noreferrer";
                create("span", "sr-only", anchor, " (opens in a new tab)");
            }
            if (tail) paragraph.append(document.createTextNode(tail));
        }
        aboutButton.hidden = !grid.children.length;
        byId("footer-separator").hidden = aboutButton.hidden || pdf.hidden;
        byId("landing-footer").hidden = aboutButton.hidden && pdf.hidden;
    }

    // Pass only CSS custom properties (names beginning with --) from configuration to an
    // individual layer. CSS supplies defaults for omitted properties.
    function applyCustomProperties(el, properties = {}) {
        Object.entries(properties).forEach(([key, value]) => {
            if (key.startsWith("--")) el.style.setProperty(key, String(value));
        });
    }

    // 04 | Create one responsive canvas per map. Its background, legend and route scenes share
    // the same local coordinate system.
    function createMap(map) {
        if (!map.id || mapElements.has(map.id)) {
            throw new Error(`Duplicate or invalid map id: ${map.id}`);
        }
        if (!(map.width > 0 && map.height > 0 && map.designWidth > 0)) {
            throw new Error(`Map ${map.id} requires width, height, and designWidth.`);
        }

        const canvas = create("div", "map-canvas", mapHost);
        canvas.dataset.mapId = map.id;
        canvas.style.setProperty("--map-base-width", map.width);
        canvas.style.setProperty("--map-base-height", map.height);
        canvas.style.setProperty("--map-design-width", map.designWidth);
        canvas.style.opacity = "0";

        const background = create("img", "map-background", canvas);

        background.alt = ""; // The route descriptions provide the text alternative.

        background.addEventListener("error", () => {
            console.error(
                `Route Guides: background map failed to load '${map.image}' ` +
                `for map '${map.id}'.`
            );

            background.style.display = "none";

            const fallback = create(
                "div",
                "map-load-error",
                canvas,
                `Map unavailable: ${map.id}. Please check the background image file.`
            );

            fallback.setAttribute("role", "alert");
        }, { once: true });

        background.src = map.image;


        let legend = null;

        if (map.legend && (map.legend.image || map.legend.items?.length)) {
            legend = create("div", "legend-layer", canvas);
            legend.id = `legend-${map.id}`;

            legend.style.setProperty("--legend-top", map.legend.top || "68.2%");
            legend.style.setProperty("--legend-left", map.legend.left || "62.5%");
            legend.style.setProperty("--legend-width", map.legend.width || "37.5%");
            // Optional per-map visual styling; placement remains independently configurable.
            applyCustomProperties(legend, map.legend.layout || {});

            if (map.legend.items?.length) {
                // HTML legend with reusable image icons
                const panel = create("div", "legend-panel", legend);

                panel.setAttribute("role", "group");
                panel.setAttribute("aria-label", "Map legend");
                create("div", "legend-heading", panel, "LEGEND");
                for (const entry of map.legend.items) {
                    const asset = config.assets[entry.asset];

                    if (!asset?.image) {
                        console.warn(`Route Guides: unknown legend asset '${entry.asset}'`);
                        continue;
                    }

                    const row = create("div", "legend-entry", panel);

                    const icon = create("img", "legend-entry-icon", row);

                    icon.alt = "";

                    icon.addEventListener("error", () => {
                        console.warn(
                            `Route Guides: legend icon '${entry.asset}' failed to load ` +
                            `from '${asset.image}' on map '${map.id}'.`
                        );

                        icon.remove();
                    }, { once: true });

                    icon.src = asset.image;

                    create(
                        "span",
                        "legend-entry-label",
                        row,
                        entry.label || entry.asset
                    );
                }

            } else {
                // Optional pre-rendered legend
                const img = create("img", "legend-image", legend);
                img.src = map.legend.image;
                img.alt = map.legend.alt || "Route map legend";
            }
        }

        mapElements.set(map.id, { canvas, legend, background });
    }

    // Optional landmark links inherit the asset default. An occurrence can override it
    // or explicitly disable it with link: false. Only absolute HTTP(S) URLs are accepted.
    function resolveLandmarkLink(item, asset) {
        const link = item.link === undefined ? asset.link : item.link;
        if (link === undefined || link === false) return null;
        try {
            if (typeof link?.url !== "string" || !link.url.trim()) throw new Error();
            const url = new URL(link.url);
            if (!["http:", "https:"].includes(url.protocol)) throw new Error();
            return {
                url: url.href,
                label: link.label || item.alt || asset.alt || item.asset,
                caption: typeof link.caption === "string" && link.caption.trim() ? link.caption.trim() :
                    (link.label || item.alt || asset.alt || item.asset),
                indicator: link.indicator !== false
            };
        } catch {
            console.warn("Route Guides: invalid HTTP(S) link for '" + (item.id || item.asset) + "'.");
            return null;
        }
    }

    // Native links become interactive only once sufficiently visible. This state
    // must not start or cancel the pin entrance; the animation begins with the fade.
    function setLandmarkVisibility(element, visible) {
        if (element.visible === visible) return;
        element.visible = visible;
        if (element.anchor) {
            element.anchor.classList.toggle("is-available", visible);
            element.anchor.tabIndex = visible ? 0 : -1;
            element.anchor.setAttribute("aria-hidden", String(!visible));
            if (!visible) hideLandmarkNotice(element.anchor);
            if (!visible && document.activeElement === element.anchor) {
                byId("play-toggle").focus({ preventScroll: true });
            }
        }
    }

    // Scale the pin image around its bottom tip as soon as the route fade starts,
    // not when the link becomes clickable. Reverse scrolling never restarts it.
    function updatePinEntrance(element, opacity) {
        if (!element.bounce) return;
        if (opacity <= 0 || element.failed) {
            element.layer.classList.remove("pin-enter");
        } else if (!element.introduced) {
            element.introduced = true;
            if (!reducedMotionQuery.matches) element.layer.classList.add("pin-enter");
        }
    }

    function resetLandmarkElements(record) {
        for (const element of record.elements) {
            setLandmarkVisibility(element, false);
            element.layer.classList.remove("pin-enter");
            element.introduced = false;
        }
    }

    // 05 | Build a separate visual scene and accessible scroll section for each route, even when
    // routes share a map or artwork.
    function createRoute(route) {
        const map = mapElements.get(route.mapId);
        if (!map) throw new Error(`Route ${route.id} uses unknown map: ${route.mapId}`);
        if (routeRecords.some(record => record.route.id === route.id)) {
            throw new Error(`Duplicate route id: ${route.id}`);
        }

        // Build the manual scroll range and matching scene from one route definition.
        const section = create("section", "story-section route-section");
        section.id = route.id;
        section.hidden = true;

        // Keep a readable alternative to the visual route animation in the
        // route section itself. This remains available throughout playback.
        const accessibleHeading = create(
            "h2", "sr-only", section,
            route.navLabel || route.id
        );
        accessibleHeading.id = `${route.id}-heading`;
        section.setAttribute("aria-labelledby", accessibleHeading.id);

        if (route.meeting) {
            const info = route.meeting;
            // Structured fields are optional; legacy locationHtml still works unchanged.
            const structured = typeof info.place === "string" && info.place.trim();
            const locationText = structured
                ? [info.placeLabel, info.place].filter(Boolean).join(" ")
                : textFromHtml(info.locationHtml);
            const meetingText = [info.day, info.time, info.season, locationText,
                structured ? info.detail : ""].filter(Boolean).join(". ");
            if (meetingText) {
                const description = create("p", "sr-only", section, meetingText);
                description.id = `${route.id}-meeting-description`;
                section.setAttribute("aria-describedby", description.id);
            }
        }

        const landmarkLabels = (route.elements || [])
            .map(item => item.alt || config.assets[item.asset]?.alt || "")
            .filter(Boolean);
        if (landmarkLabels.length) {
            create("p", "sr-only", section,
                `Route landmarks and markers: ${[...new Set(landmarkLabels)].join("; ")}.`);
        }
        storySections.appendChild(section);

        const scene = create("div", "route-scene", map.canvas);
        scene.id = `${route.id}-scene`;
        scene.setAttribute("aria-hidden", "true"); // Only the active scene exposes its visible links.
        scene.inert = true;
        const routeLayer = create("div", "route-layer", scene);
        routeLayer.setAttribute("aria-hidden", "true");
        const svgContainer = create("div", "route-svg", routeLayer);
        svgContainer.id = `${route.id}-svg`;
        svgContainer.dataset.svgSrc = route.path;
        svgContainer.setAttribute("role", "img");
        svgContainer.setAttribute("aria-label", route.pathAlt || route.navLabel || route.id);

        // The title thumbnail uses the route SVG unless an explicit title icon is provided. The
        // route-specific layout controls its crop and appearance.
        let title = null;
        if (route.title) {
            title = create("div", "route-title-layer", scene);
            title.id = `${route.id}-title`;
            title.setAttribute("aria-hidden", "true");
            applyCustomProperties(title, route.title.layout);
            const content = create("div", "route-title-content", title);
            const icon = create("div", "route-title-icon", content);
            icon.setAttribute("aria-hidden", "true");
            const iconImage = create("img", "route-icon-image", icon);

            iconImage.alt = "";

            iconImage.addEventListener("error", () => {
                console.warn(
                    `Route Guides: title icon failed to load for route '${route.id}'. ` +
                    `Image: '${iconImage.src}'.`
                );

                iconImage.style.visibility = "hidden";
            }, { once: true });

            iconImage.src = route.title.icon || route.path;
            const text = create("div", "route-title-text", content);
            // HTML comes from the trusted, local site configuration, allowing
            // intentional line breaks and <sup> in the original route titles.
            create("div", "route-title-heading", text).innerHTML = route.title.headingHtml || "";
            create("div", "route-title-distance", text).innerHTML = route.title.distanceHtml || "";
        }

        // Meeting details are separate from the route title; layout and fade timing can differ
        // for every route.
        let meeting = null;
        if (route.meeting) {
            meeting = create("div", "meeting-info-layer", scene);
            meeting.id = `${route.id}-text`;
            meeting.setAttribute("aria-hidden", "true");
            applyCustomProperties(meeting, route.meeting.layout);
            const info = route.meeting;
            const content = create("div", "meeting-text-content", meeting);
            const structured = typeof info.place === "string" && info.place.trim();
            if (structured) content.classList.add("is-structured");
            // Optional day + time heading, with season on its own line.
            // Keep meeting.time as the single source of the menu's schedule.
            const dayTime = info.timeInHeading === true;
            const heading = dayTime ? [info.day, info.time].filter(Boolean).join(" · ") : info.day;
            if (heading) create("div", "meeting-day", content, heading);
            if (!dayTime && info.time) create("div", "meeting-time", content, info.time);
            if (info.season) create("div", "meeting-time meeting-season", content, info.season);
            if (structured) {
                const location = create("div", "meeting-place-group", content);
                if (info.placeLabel) create("div", "meeting-place-label", location, info.placeLabel);
                create("div", "meeting-place", location, info.place);
                if (info.detail) create("div", "meeting-detail", location, info.detail);
            } else if (info.locationHtml) {
                create("div", "meeting-location", content).innerHTML = info.locationHtml;
            }
        }

        // Each marker or landmark gets its own DOM layer, position and fade settings. Asset
        // names reuse image files, not placement or timing.
        const elements = [];
        for (const item of (route.elements || [])) {
            const asset = config.assets[item.asset];
            if (!asset || !asset.image) {
                console.warn(`Route Guides: unknown image asset '${item.asset}' in ${route.id}`);
                continue;
            }
            const layer = create("div", "landmark-layer", scene);
            layer.id = item.id || `${route.id}-${item.asset}`;
            layer.dataset.role = item.role || "landmark";
            layer.style.opacity = "0";
            const position = item.position || {};
            for (const prop of ["left", "top", "width"]) {
                if (position[prop] !== undefined) layer.style[prop] = position[prop];
            }
            if (position.anchor === "center") {
                layer.style.transform = "translate(-50%, -50%)";
            } else if (position.anchor === "bottom-center") {
                layer.style.transform = "translate(-50%, -100%)";
            }
            if (position.zIndex !== undefined) layer.style.zIndex = String(position.zIndex);

            const link = resolveLandmarkLink(item, asset);
            let anchor = null;
            if (link) {
                anchor = create("a", "landmark-link", layer);
                anchor.href = link.url;
                anchor.target = "_blank";
                anchor.rel = "noopener noreferrer";
                anchor.setAttribute("aria-label", link.label + " (opens in a new tab)");
                anchor.setAttribute("aria-hidden", "true");
                anchor.tabIndex = -1;
            } else {
                layer.setAttribute("aria-hidden", "true");
            }

            const image = create("img", "landmark-image", anchor || layer);
            image.alt = item.alt || asset.alt || "";
            image.draggable = false;
            if (anchor && link.indicator) {
                attachLandmarkNotice(anchor, link.caption);
            }

            const element = {
                item, layer, anchor, image, visible: false, introduced: false, failed: false,
                bounce: item.entrance === "bounce" && position.anchor === "bottom-center"
            };

            image.addEventListener("error", () => {
                console.warn(
                    `Route Guides: image file failed to load '${asset.image}' ` +
                    `for '${layer.id}' in route '${route.id}'.`
                );

                layer.style.display = "none";
                element.failed = true;
                setLandmarkVisibility(element, false);
                updatePinEntrance(element, 0);
            }, { once: true });

            image.src = asset.image;

            elements.push(element);
        }

        // Keep the configuration and generated elements together so rendering does not need to
        // rebuild the scene on each frame.
        const record = { route, section, scene, svgContainer, title, meeting, elements };
        routeRecords.push(record);
        record.ready = loadRouteSVG(record);
        // Decode the tiny SVG pin images before playback where supported. A timeout
        // on selection protects the guide from a missing or slow image.
        record.pinsReady = Promise.all(elements.filter(el => el.bounce).map(({image}) =>
            typeof image.decode === "function" ? image.decode().catch(() => {}) :
                image.complete ? Promise.resolve() : new Promise(resolve => {
                    image.addEventListener("load", resolve, { once: true });
                    image.addEventListener("error", resolve, { once: true });
                })
        ));
    }

    // 06 | Fetch trusted local SVG artwork and insert it into the scene. Measure each drawable
    // path so its stroke can be progressively revealed. This requires an HTTP server for local
    // testing.
    async function loadRouteSVG(record) {
        const { route, svgContainer } = record;
        try {
            const response = await fetch(route.path);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const svgText = await response.text();
            const parsed = new DOMParser().parseFromString(svgText, "image/svg+xml");
            const svg = parsed.documentElement;
            if (svg.localName !== "svg" || parsed.querySelector("parsererror")) {
                throw new Error("Invalid SVG file");
            }
            svg.setAttribute("width", "100%");
            svg.setAttribute("height", "100%");
            svgContainer.replaceChildren(document.importNode(svg, true));
            // A dash equal to the path length, offset by that same length, initially hides the
            // stroke. Each path in a multi-path SVG is animated simultaneously.
            const paths = [];
            svgContainer.querySelectorAll("path").forEach(path => {
                const length = path.getTotalLength();
                if (length <= 0) return;
                path.style.strokeDasharray = length;
                path.style.strokeDashoffset = length;
                paths.push({ element: path, length });
            });
            if (paths.length === 0) {
                throw new Error("SVG contains no drawable paths");
            }
            routeAnimations.set(route.id, paths);
            const bounds = svgContainer.querySelector("svg").getBBox();
            record.menuBounds = { x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height };
            if (active === record) render(progress);
        } catch (error) {
            console.error(
                `Route Guides: could not load SVG '${route.path}' ` +
                `for route '${route.id}'.`,
                error
            );

            svgContainer.setAttribute(
                "aria-label",
                "Route path unavailable"
            );

            const errorMessage = `Route path unavailable for ${route.navLabel || route.id}.`;
            create("div", "route-svg-error", record.scene, errorMessage);
            // The visual scene is aria-hidden; announce the error in its text chapter.
            const announcement = create("p", "sr-only", record.section, errorMessage);
            announcement.setAttribute("role", "alert");
        }
    }

    // Move the dash offset from full length to zero. Geometry and drawing direction come from
    // the SVG itself, not from the map or marker position.
    function setRouteProgress(routeId, progress) {
        for (const { element, length } of routeAnimations.get(routeId) || []) {
            element.style.strokeDashoffset = length * (1 - progress);
        }
    }

    // Both playback modes feed the same normalized route timeline.
    // Convert overall route progress into drawing progress using draw.start/end. Titles and
    // meetings use overall progress; landmarks choose section or drawing as their fade basis.
    // Recalculating from progress allows reverse scrolling.
    function updateRoute(record, progress) {
        const { route, scene, title, meeting, elements } = record;
        const draw = route.draw || { start: 0.42, end: 0.88 };
        const drawingProgress = clamp((progress - draw.start) / (draw.end - draw.start));
        setRouteProgress(
            route.id,
            reducedMotionQuery.matches
                ? (progress >= draw.start ? 1 : 0)
                : drawingProgress
        );

        if (title) {
            const timing = route.title.fade || { start: 0, end: 0.10 };
            title.style.opacity = String(opacityBetween(
                progress, timing.start, timing.end
            ));
        }
        if (meeting) {
            const timing = route.meeting.fade || { start: 0.20, end: 0.28 };
            meeting.style.opacity = String(opacityBetween(progress, timing.start, timing.end));
        }
        for (const element of elements) {
            const { item, layer } = element;
            const fade = item.fade || { basis: "section", start: 0, end: 0.10 };
            const basis = fade.basis === "drawing" ? drawingProgress : progress;
            const opacity = opacityBetween(basis, fade.start, fade.end);
            updatePinEntrance(element, opacity);
            layer.style.opacity = String(opacity);
            // No invisible hit targets: link becomes interactive once sufficiently visible.
            setLandmarkVisibility(element, opacity >= 0.65 && !element.failed);
        }
        scene.style.opacity = "1";
    }

    // 07 | Playback state. home = menu; loading = awaiting assets/transition; auto = animation
    // frames; manual = scroll-driven; complete = end of route. active identifies the selected
    // record; progress stays between 0 and 1.
    const stage = byId("map-stage"), menu = byId("explore-menu"), toggle = byId("explore-toggle");
    const controls = byId("playback-controls"), play = byId("play-toggle"),
        status = byId("playback-status"), routeList = byId("explore-route-list");
    let active = null, progress = 0, mode = "home", frame = 0, hintTimer = 0, hintSwapTimer = 0, generation = 0;
    // generation invalidates unfinished route selections. frame and lastTime track the autoplay
    // loop; the other timers belong to interface hints, not route timing.
    let currentMap = null, lastTime = null;
    let hintActive = false, hoverTimer = 0, exploreTimer = 0;
    let playHovered = false, playFocused = false;
    const hoverQuery = matchMedia("(hover: hover) and (pointer: fine)");
    // One custom caption lives above the scenes, not inside an artwork's stacking
    // context. It shares the control notices' appearance and never intercepts input.
    const landmarkNotice = create("div", "playback-notice landmark-notice", stage);
    landmarkNotice.setAttribute("aria-hidden", "true");
    let landmarkNoticeAnchor = null, landmarkNoticeTimer = 0;

    function hideLandmarkNotice(anchor = null) {
        if (anchor && landmarkNoticeAnchor !== anchor) return;
        clearTimeout(landmarkNoticeTimer);
        landmarkNoticeAnchor = null;
        landmarkNotice.classList.remove("is-visible");
    }

    function placeLandmarkNotice(anchor) {
        const stageBox = stage.getBoundingClientRect();
        const box = anchor.getBoundingClientRect();
        const caption = landmarkNotice.getBoundingClientRect();
        const gap = 4, edge = 8;
        const width = caption.width, height = caption.height;
        // Keep the caption beside the artwork's upper-right corner rather than
        // floating beside its vertical center. Fall below only at the top edge.
        const x = box.right - stageBox.left - width;
        let y = box.top - stageBox.top - height - gap;
        if (y < edge) y = box.bottom - stageBox.top + gap;
        landmarkNotice.style.left = Math.max(edge, Math.min(x, stageBox.width - width - edge)) + "px";
        landmarkNotice.style.top = Math.max(edge, Math.min(y, stageBox.height - height - edge)) + "px";
    }

    function scheduleLandmarkNotice(anchor, caption) {
        if (!hoverQuery.matches) return;
        hideLandmarkNotice();
        landmarkNoticeAnchor = anchor;
        landmarkNoticeTimer = setTimeout(() => {
            if (!hoverQuery.matches || landmarkNoticeAnchor !== anchor || !anchor.classList.contains("is-available")) return;
            landmarkNotice.textContent = caption;
            placeLandmarkNotice(anchor);
            landmarkNotice.classList.add("is-visible");
        }, reducedMotionQuery.matches ? 0 : 300);
    }

    // Touch devices have plain native links, with no persistent icon or caption.
    hoverQuery.addEventListener?.("change", () => {
        if (!hoverQuery.matches) hideLandmarkNotice();
    });

    function attachLandmarkNotice(anchor, caption) {
        anchor.addEventListener("pointerenter", event => {
            if (hoverQuery.matches && event.pointerType !== "touch") scheduleLandmarkNotice(anchor, caption);
        });
        anchor.addEventListener("pointerleave", () => {
            if (!anchor.matches(":focus-visible")) hideLandmarkNotice(anchor);
        });
        anchor.addEventListener("focus", () => {
            if (anchor.matches(":focus-visible")) scheduleLandmarkNotice(anchor, caption);
        });
        anchor.addEventListener("blur", () => {
            if (!(hoverQuery.matches && anchor.matches(":hover"))) hideLandmarkNotice(anchor);
        });
        anchor.addEventListener("click", () => hideLandmarkNotice(anchor));
    }

    const wantsPlaybackHover = () => active && mode !== "loading" && (playHovered || playFocused);
    // Build separate desktop and mobile instruction text; CSS chooses which gesture wording is
    // visible.
    function fillHint(heading, instruction) {
        status.replaceChildren();
        create("strong", "", status, heading);
        if (instruction) {
            create("span", "desktop-prompt", status, instruction.replace("{gesture}", "Scroll"));
            create("span", "mobile-prompt", status, instruction.replace("{gesture}", "Swipe"));
        }
    }
    // Delay action hints for pointer hover or keyboard focus. Temporary playback notifications
    // take priority.
    function schedulePlaybackHover(delay = 300) {
        clearTimeout(hoverTimer);
        if (hintActive || !wantsPlaybackHover()) return;
        hoverTimer = setTimeout(() => {
            if (hintActive || !wantsPlaybackHover()) return;
            const [heading, instruction] = mode === "auto"
                ? ["Pause", "Switch to manual exploration"]
                : mode === "complete" ? ["Replay", "Start the route again"]
                    : ["Play", "Resume automatic playback"];
            fillHint(heading, instruction);
            status.classList.remove("is-switching");
            status.classList.add("is-visible");
            controls.classList.add("is-highlighted");
        }, delay);
    }
    function leavePlaybackHover() {
        if (wantsPlaybackHover()) return;
        clearTimeout(hoverTimer);
        if (!hintActive) {
            status.classList.remove("is-visible", "is-switching");
            controls.classList.remove("is-highlighted");
        }
    }
    // Briefly reveal Explore guidance after route selection. Its position and fade are
    // controlled by CSS.
    function introduceExplore() {
        clearTimeout(exploreTimer);
        toggle.classList.add("is-introduced");
        exploreTimer = setTimeout(() => toggle.classList.remove("is-introduced"), 2150);
    }

    // 08 | Timeline and playback controls. Autoplay duration is measured in seconds in
    // configuration and converted to milliseconds here.
    const buttons = new Map();
    const DEFAULT_AUTOPLAY_DURATION = 10; // seconds; individual routes may override with autoplayDuration
    const duration = record => (Number.isFinite(record.route.autoplayDuration) && record.route.autoplayDuration > 0
        ? record.route.autoplayDuration : DEFAULT_AUTOPLAY_DURATION) * 1000;
    const scrollRange = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    // Translate normalized progress into a native scroll position. This keeps manual takeover at
    // the same point in the story.
    function syncScroll() {
        window.scrollTo({ top: Math.round(progress * scrollRange()), behavior: "instant" });
    }
    function hideHint() {
        hintActive = false;
        clearTimeout(hintTimer); clearTimeout(hintSwapTimer);
        status.classList.remove("is-visible", "is-switching");
        controls.classList.remove("is-highlighted");
        schedulePlaybackHover(reducedMotionQuery.matches ? 0 : 400);
    }
    // Notifications are independent of route progress. Only the newest message
    // survives rapid Play/Pause/Replay interactions.
    function showHint(heading, instruction = "", seconds = 2) {
        hintActive = true;
        clearTimeout(hoverTimer);
        clearTimeout(hintTimer); clearTimeout(hintSwapTimer);
        controls.classList.add("is-highlighted");
        if (!heading) {
            status.classList.remove("is-visible", "is-switching");
            hintTimer = setTimeout(hideHint, seconds * 1000);
            return;
        }
        const reveal = () => {
            fillHint(heading, instruction);
            status.classList.remove("is-switching");
            status.classList.add("is-visible");
            hintTimer = setTimeout(hideHint, seconds * 1000 + (reducedMotionQuery.matches ? 0 : 150));
        };
        if (!reducedMotionQuery.matches && Number(getComputedStyle(status).opacity) > 0) {
            status.classList.add("is-switching");
            status.classList.remove("is-visible");
            hintSwapTimer = setTimeout(reveal, 150);
        } else {
            reveal();
        }
    }
    // Single rendering entry point for both playback modes. Reaching 1 stops the animation and
    // switches the control to Replay.
    function render(value) {
        if (!active) return;
        progress = clamp(value);
        updateRoute(active, progress);
        if (progress >= 1 && mode !== "complete") {
            stopFrame(); mode = "complete"; updateControls(); showHint("", "", 2);
        }
    }
    function stopFrame() { cancelAnimationFrame(frame); frame = 0; lastTime = null; }
    // Derive the icon and accessible action label from mode. Disable the button while a route is
    // loading.
    function updateControls() {
        const label = mode === "auto" ? "Pause" : mode === "complete" ? "Replay" : "Play";
        const paths = { Pause: '<path d="M9 5v14M15 5v14"/>', Play: '<path d="M8 5l12 7-12 7z" fill="currentColor" stroke="none"/>', Replay: '<path d="M4.2 14.8A8.5 8.5 0 1 0 5.9 6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/>' };
        play.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[label]}</svg>`;
        play.setAttribute("aria-label", label);
        play.disabled = mode === "loading";
        schedulePlaybackHover();
    }
    // Compress introductory and closing time in autoplay only. The configured
    // route timeline, including drawing-relative landmark fades, is unchanged.
    // The points array pairs configured timeline positions with autoplay fractions. Interpolate
    // into autoplay time, advance by elapsed time, then interpolate back; the manual timeline
    // stays unchanged.
    function advanceAuto(delta) {
        const draw = active.route.draw || { start: .42, end: .88 };
        const a = draw.start, b = draw.end;
        if (!(a > 0 && b > a && b < 1)) return progress + delta;
        // Map the original timeline onto shorter autoplay intro timing.
        const meeting = active.route.meeting?.fade?.start ?? .20;
        const points = [[0, 0]];
        if (meeting > 0 && meeting < a) points.push([meeting, .04]);
        points.push([a, .15], [b, .90], [1, 1]);
        const interpolate = (value, from, to) => {
            for (let i = 1; i < points.length; i++) {
                const lo = points[i - 1], hi = points[i];
                if (value <= hi[from]) return lo[to] + (value - lo[from]) / (hi[from] - lo[from]) * (hi[to] - lo[to]);
            }
            return 1;
        };
        return interpolate(clamp(interpolate(progress, 0, 1) + delta), 1, 0);
    }
    // Advance on animation frames. Cap elapsed time per frame to avoid a large jump after a
    // stall; synchronize native scroll without treating it as user takeover.
    function tick(now) {
        if (mode !== "auto") return;
        if (lastTime !== null) render(advanceAuto(Math.min(now - lastTime, 100) / duration(active)));
        lastTime = now;
        syncScroll();
        if (mode === "auto") frame = requestAnimationFrame(tick);
    }
    // Resume from current progress, or reset to zero when replaying a completed route. Reduced-
    // motion preference skips to the final state.
    function startAuto() {
        if (!active || mode === "loading") return;
        stopFrame();
        if (reducedMotionQuery.matches) { hideHint(); render(1); syncScroll(); return; }
        if (progress >= 1) { resetLandmarkElements(active); mode = "manual"; render(0); syncScroll(); }
        mode = "auto"; updateControls();
        showHint("Playing automatically", "{gesture} to take over");
        frame = requestAnimationFrame(tick);
    }
    // Cancel the frame loop and synchronize the scroll position before switching to manual mode.
    // Do not restart the route.
    function manual() {
        if (!active || mode !== "auto") return;
        stopFrame(); syncScroll(); mode = "manual"; updateControls();
        showHint("Manual exploration", "{gesture} to explore the route");
    }
    // 09 | Navigation and scene lifecycle. Stop playback, clear transient UI, hide all scenes
    // and reset scroll before selecting another route or returning home.
    function clearRoute() {
        playHovered = false; playFocused = false;
        clearTimeout(exploreTimer); toggle.classList.remove("is-introduced");
        stopFrame(); hideHint(); hideLandmarkNotice();
        for (const record of routeRecords) {
            record.scene.inert = true;
            record.scene.setAttribute("aria-hidden", "true");
            resetLandmarkElements(record);
            record.scene.style.opacity = "0";
            record.section.hidden = true;
        }
        active = null; controls.hidden = true; progress = 0;
        document.body.classList.remove("route-active");
        window.scrollTo({ top: 0, behavior: "instant" });
    }
    // Keep visual visibility, keyboard interaction (inert) and accessibility state in sync.
    function setOverlay(el, visible) {
        el.classList.toggle("is-visible", visible); el.inert = !visible;
        el.setAttribute("aria-hidden", String(!visible));
    }
    // Corner controls follow the visible map, not the width of the browser.
    // A wide/landscape display or different map aspect ratio can leave margins on
    // either axis. Recalculate on map switches and actual layout-size changes.
    function alignMapControls() {
        const canvas = mapElements.get(currentMap)?.canvas;
        if (!canvas) return;
        const frame = stage.getBoundingClientRect();
        const map = canvas.getBoundingClientRect();
        if (!map.width || !map.height) return;
        stage.style.setProperty("--controls-map-left", Math.max(0, map.left - frame.left) + "px");
        stage.style.setProperty("--controls-map-right", Math.max(0, frame.right - map.right) + "px");
        stage.style.setProperty("--controls-map-top", Math.max(0, map.top - frame.top) + "px");
        stage.style.setProperty("--controls-map-width", map.width + "px");
        stage.classList.toggle("map-controls-narrow", map.width <= 420);
    }
    // Only the selected canvas is visible. Its legend is shown during route exploration, not on
    // the landing menu.
    function setMap(id, legendVisible) {
        const changed = currentMap !== id;
        currentMap = id;
        for (const [key, map] of mapElements) {
            map.canvas.style.opacity = key === id ? "1" : "0";
            if (map.legend) map.legend.style.opacity = key === id && legendVisible ? "1" : "0";
        }
        alignMapControls();
        return changed;
    }
    // Store the selected route in the URL fragment for direct links and browser history.
    function writeHash(id) {
        const target = `#${id}`;
        if (location.hash !== target) history.pushState(null, "", target);
    }
    function showHome(push = true, focus = true) {
        generation++; clearRoute(); mode = "home";
        setMap(introMapId, false); setRouteGroup(null); setOverlay(menu, true); setAbout(false);
        menu.scrollTop = 0;
        toggle.setAttribute("aria-expanded", "true"); toggle.hidden = true;
        if (push) writeHash("intro");
        if (focus) byId("intro-title").focus({ preventScroll: true });
    }
    function setAbout(open) {
        const content = byId("about-content");
        content.classList.toggle("is-open", open);
        content.inert = !open;
        content.setAttribute("aria-hidden", String(!open));
        byId("resources-open").setAttribute("aria-expanded", String(open));
    }
    function showResources() { showHome(false); if (!byId("resources-open").hidden) setAbout(true); }
    // Start a fresh selection, wait for SVG loading, background decoding and the visual
    // transition. The generation token prevents an older asynchronous selection from overriding
    // a newer one.
    async function selectRoute(record, push = true) {
        const token = ++generation; clearRoute(); mode = "loading"; active = record;
        setOverlay(menu, false);
        toggle.hidden = false; toggle.setAttribute("aria-expanded", "false");
        const changed = setMap(record.route.mapId, true);
        record.section.hidden = false; document.body.classList.add("route-active");
        controls.hidden = false; alignMapControls(); updateControls();
        if (push) writeHash(record.route.id);
        toggle.focus({ preventScroll: true });
        const background = mapElements.get(record.route.mapId).background;
        await Promise.all([record.ready, Promise.race([record.pinsReady, new Promise(resolve => setTimeout(resolve, 1500))]), background.decode?.().catch(() => { }) || Promise.resolve(),
        new Promise(resolve => setTimeout(resolve, reducedMotionQuery.matches ? 0 : changed ? 500 : 400))]);
        if (token !== generation) return;
        record.scene.inert = false;
        record.scene.removeAttribute("aria-hidden");
        mode = "manual"; render(0); syncScroll(); startAuto(); introduceExplore();
    }
    // All routes sharing a map use the same square viewBox. Union the geometry
    // bounds in map coordinates so shorter routes keep their true relative size.
    function sharedThumbnailFrame(records) {
        const boxes = records.map(record => record.menuBounds).filter(b =>
            b && [b.x, b.y, b.width, b.height].every(Number.isFinite) && Math.max(b.width, b.height) > 0);
        if (!boxes.length) return null;
        const left = Math.min(...boxes.map(b => b.x));
        const top = Math.min(...boxes.map(b => b.y));
        const right = Math.max(...boxes.map(b => b.x + b.width));
        const bottom = Math.max(...boxes.map(b => b.y + b.height));
        const side = Math.max(right - left, bottom - top) * 1.18;
        return { x: (left + right - side) / 2, y: (top + bottom - side) / 2, side };
    }

    // Clone the route; each trace shares the map's thumbnail frame, never
    // modifies the animated map SVG, and retains the original geographic geometry.
    function createMenuTrace(record, frame, color) {
        const source = record.svgContainer.querySelector("svg");
        if (!source || !frame || !record.menuBounds) return null;
        const {x, y, side} = frame;
        const icon = source.cloneNode(true);
        icon.setAttribute("viewBox", `${x} ${y} ${side} ${side}`);
        icon.setAttribute("preserveAspectRatio", "xMidYMid meet");
        icon.setAttribute("aria-hidden", "true"); icon.removeAttribute("id");
        icon.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
        icon.querySelectorAll("path").forEach(path => {
            path.style.strokeDasharray = "none"; path.style.strokeDashoffset = "0";
            path.style.stroke = color;
            path.style.strokeWidth = side * 0.032;
        });
        return icon;
    }

    // An optional reference is scoped to the route's configured group and must
    // share its map. It is drawn beneath the selected route, only in the menu.
    function thumbnailReference(record, records, groups) {
        const group = groups.find(group => group?.id === record.route.groupId);
        const referenceId = group?.thumbnailReferenceRouteId;
        if (!referenceId || referenceId === record.route.id) return null;
        return records.find(candidate => candidate.route.id === referenceId &&
            candidate.route.mapId === record.route.mapId) || null;
    }

    function buildMenuIcon(record, frame, reference = null) {
        const target = buttons.get(record.route.id)?.querySelector(".menu-route-icon");
        if (!target || record.route.title?.icon) return;
        const icon = createMenuTrace(record, frame, record.route.color || "#60766b");
        if (!icon) return;
        const underlay = reference ? createMenuTrace(reference, frame, "#C6CAC7") : null;
        target.replaceChildren(...(underlay ? [underlay, icon] : [icon]));
    }

    // Wait for every route on each map, then update its thumbnails together.
    // Another map can finish independently. Explicit custom icons remain unchanged.
    function initializeMenuThumbnails() {
        const groups = Array.isArray(config.site.routeGroups) ? config.site.routeGroups : [];
        for (const map of config.maps) {
            const records = routeRecords.filter(record => record.route.mapId === map.id);
            Promise.all(records.map(record => record.ready)).then(() => {
                const frame = sharedThumbnailFrame(records);
                for (const record of records) {
                    buildMenuIcon(record, frame, thumbnailReference(record, records, groups));
                }
            });
        }
    }

    // Optional accordion groups use the same disclosure styling as About this Guide.
    // A route without a valid group stays in the flat menu; no routes are lost.
    const routeGroupPanels = new Map();

    function setRouteGroup(id) {
        for (const [key, { button, panel }] of routeGroupPanels) {
            const open = key === id;
            button.setAttribute("aria-expanded", String(open));
            panel.classList.toggle("is-open", open);
            panel.inert = !open;
            panel.setAttribute("aria-hidden", String(!open));
        }
    }

    function shortMeetingTime(route) {
        const time = typeof route.meeting?.time === "string" ? route.meeting.time.trim() : "";
        const clock = time.match(/\b\d{1,2}:\d{2}\s*(?:am|pm)\b/i);
        return clock ? clock[0].toUpperCase() : time;
    }

    function createRouteButton(record, grid, sharedSchedule = false) {
        const route = record.route;
        const button = create("button", "menu-route-button", grid); button.type = "button";
        const icon = create("span", "menu-route-icon", button); icon.setAttribute("aria-hidden", "true");
        const img = create("img", "", icon); img.src = route.title?.icon || route.path; img.alt = "";
        const label = create("span", "menu-route-label", button);
        if (route.color) label.style.setProperty("--menu-route-color", route.color);
        const lines = String(route.navLabel || route.id).split(/\r?\n/);
        const shortTime = shortMeetingTime(route);
        // The group's header already gives the meeting schedule; the standard three-line
        // day/distance/name label can omit its first line inside that group.
        lines.forEach((line, i) => {
            if (sharedSchedule && lines.length > 2 && i === 0) return;
            const className = lines.length > 1 && i === 0 ? "menu-label-first" :
                lines.length > 2 && i === 1 ? "menu-label-line menu-label-distance" : "menu-label-line";
            const row = create("span", className, label, line);
            if (!sharedSchedule && i === 0 && shortTime && lines.length > 1 && !line.toLowerCase().includes(shortTime.toLowerCase())) {
                row.append(document.createTextNode(" · "));
                const time = create("span", "menu-label-time", row, shortTime);
                time.title = route.meeting.time;
            }
        });
        if (!sharedSchedule && lines.length === 1 && shortTime && !lines[0].toLowerCase().includes(shortTime.toLowerCase())) {
            const time = create("span", "menu-label-time", label, shortTime);
            time.title = route.meeting.time;
        }
        button.setAttribute("aria-label", [route.navLabel || route.id, shortTime].filter(Boolean).join(" ").replace(/\n/g, " "));
        buttons.set(route.id, button);
        button.addEventListener("click", () => selectRoute(record));
    }

    function initializeNavigation() {
        const used = new Set();
        const groups = Array.isArray(config.site.routeGroups) ? config.site.routeGroups : [];
        for (const group of groups) {
            if (!group?.id || !group.label || routeGroupPanels.has(group.id)) continue;
            const records = routeRecords.filter(r => r.route.groupId === group.id);
            if (!records.length) continue;
            const times = [...new Set(records.map(r => shortMeetingTime(r.route)))];
            const sharedSchedule = times.length === 1 && Boolean(times[0]);
            const wrapper = create("div", "menu-route-group", routeList);
            const button = create("button", "menu-group-toggle", wrapper);
            button.type = "button";
            const text = create("span", "menu-group-text", button);
            create("span", "menu-group-heading", text, group.label + (sharedSchedule ? " · " + times[0] : ""));
            if (group.location) create("span", "menu-group-location", text, group.location);
            const caret = create("span", "about-caret", button);
            caret.setAttribute("aria-hidden", "true");
            const panel = create("div", "menu-group-panel", wrapper);
            panel.id = "menu-group-panel-" + routeGroupPanels.size;
            button.setAttribute("aria-controls", panel.id);
            const inner = create("div", "menu-group-inner", panel);
            const grid = create("div", "menu-route-grid", inner);
            routeGroupPanels.set(group.id, {button, panel});
            button.addEventListener("click", () => {
                setRouteGroup(button.getAttribute("aria-expanded") === "true" ? null : group.id);
            });
            for (const record of records) {
                createRouteButton(record, grid, sharedSchedule);
                used.add(record);
            }
        }
        const remaining = routeRecords.filter(r => !used.has(r));
        if (remaining.length) {
            const grid = create("div", "menu-route-grid", routeList);
            for (const record of remaining) createRouteButton(record, grid);
        }
        setRouteGroup(null);
    }
    // Resolve the URL fragment to a route, About panel or home. Unknown or malformed fragments
    // return to home.
    function followHash() {
        let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ""; }
        const record = routeRecords.find(r => r.route.id === id);
        if (record) selectRoute(record, false);
        else if (id === "resources") showResources(false);
        else showHome(false, false);
    }
    // Optional visible landing copy. Existing example HTML remains the fallback
    // when no setting is supplied. Color is decorative; screen readers receive
    // the unbroken heading, not separately announced characters.
    function initializeLandingCopy() {
        const copy = config.site.landing;
        if (!copy || typeof copy !== "object") return;
        function setLine(key, className) {
            if (typeof copy[key] !== "string") return null;
            let line = menu.querySelector("." + className);
            if (!line) {
                line = document.createElement("p");
                line.className = className;
                const before = className === "landing-kicker"
                    ? menu.querySelector(".landing-description, .landing-instruction, #explore-route-list")
                    : className === "landing-description"
                        ? menu.querySelector(".landing-instruction, #explore-route-list")
                        : routeList;
                before.before(line);
            }
            line.textContent = copy[key];
            line.hidden = !copy[key].trim();
            return line;
        }
        const welcome = setLine("welcome", "landing-kicker");
        setLine("description", "landing-description");
        setLine("instruction", "landing-instruction");
        if (!welcome || welcome.hidden) return;
        const colors = Array.isArray(copy.welcomeColors)
            ? copy.welcomeColors.filter(c => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c))
            : [];
        welcome.classList.toggle("has-instruction",
            !!menu.querySelector(".landing-description:not([hidden]), .landing-instruction:not([hidden])"));
        if (!colors.length) return;
        welcome.replaceChildren();
        create("span", "sr-only", welcome, copy.welcome);
        const visual = create("span", "landing-welcome-colors", welcome);
        visual.setAttribute("aria-hidden", "true");
        let index = 0;
        for (const character of Array.from(copy.welcome)) {
            if (/\s/u.test(character)) visual.append(document.createTextNode(character));
            else {
                const letter = create("span", "", visual, character);
                letter.style.color = colors[index++ % colors.length];
            }
        }
    }
    // 10 | Bootstrap: create maps first, then routes, then the landing menu and input listeners.
    // SVG loading continues asynchronously.
    for (const map of config.maps) createMap(map);
    for (const route of config.routes) createRoute(route);
    const logo = byId("intro-logo"), title = byId("intro-title");
    const summary = byId("intro-summary");
    summary.textContent = config.site.introSummary || "Select a route to start automatic playback, or scroll to explore manually.";
    title.textContent = config.site.title || "Route Guides"; document.title = title.textContent;
    if (config.site.logo) { logo.src = config.site.logo; logo.alt = config.site.logoAlt || ""; logo.hidden = false; }
    logo.addEventListener("error", () => logo.hidden = true);
    initializeLandingCopy(); initializeResources(); initializeNavigation(); initializeMenuThumbnails();
    toggle.addEventListener("click", () => showHome());
    byId("resources-open").addEventListener("click", () => setAbout(byId("resources-open").getAttribute("aria-expanded") !== "true"));
    play.addEventListener("click", event => {
        event.stopPropagation(); // SVG replacement must not turn a control click into map takeover.
        if (mode === "auto") manual();
        else startAuto();
    });
    play.addEventListener("pointerenter", event => {
        if (!hoverQuery.matches || event.pointerType === "touch") return;
        playHovered = true; schedulePlaybackHover();
    });
    play.addEventListener("pointerleave", () => { playHovered = false; leavePlaybackHover(); });
    play.addEventListener("focus", () => {
        playFocused = play.matches(":focus-visible"); schedulePlaybackHover();
    });
    play.addEventListener("blur", () => { playFocused = false; leavePlaybackHover(); });
    // Distinguish map gestures from controls and links. Only deliberate input on the map
    // interrupts automatic playback.
    const onMap = (event, gesture = false) => !event.composedPath().some(node =>
        node instanceof Element && node.matches(gesture
            ? "button, a:not(.landmark-link), input, #explore-menu, #playback-controls"
            : "button, a, input, #explore-menu, #playback-controls"));
    // A swipe or wheel over a landmark still takes over; a tap/click opens its link.
    stage.addEventListener("click", event => { if (onMap(event) && mode === "auto") manual(); });
    window.addEventListener("wheel", event => { if (mode === "auto" && onMap(event, true) && !event.ctrlKey && event.deltaY !== 0) manual(); }, { passive: true });
    stage.addEventListener("touchmove", event => { if (mode === "auto" && onMap(event, true)) manual(); }, { passive: true });
    window.addEventListener("keydown", event => {
        if (event.key === "Escape" && mode !== "home") { showHome(); return; }
        if (active && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key) && !event.target.closest("button,a,input")) {
            if (mode === "auto") manual();
        }
    });
    // In manual mode, native scroll is the source of progress. Ignore scroll events generated by
    // autoplay; scrolling back from completion re-enters manual mode.
    window.addEventListener("scroll", () => {
        if (!active || mode === "loading") return;
        // Autoplay generates native scroll events; these are not user takeover.
        if (mode === "auto") return;
        if (mode === "complete" && window.scrollY < scrollRange() - 2) { mode = "manual"; hideHint(); updateControls(); }
        if (mode === "manual") render(window.scrollY / scrollRange());
    }, { passive: true });
    // Keep progress aligned with scroll after resizing; handle direct links and changes to the
    // system motion preference.
    window.addEventListener("resize", () => {
        if (active) syncScroll();
        alignMapControls();
        if (landmarkNoticeAnchor && landmarkNotice.classList.contains("is-visible")) placeLandmarkNotice(landmarkNoticeAnchor);
    });
    window.addEventListener("hashchange", followHash);
    reducedMotionQuery.addEventListener?.("change", () => { if (active && reducedMotionQuery.matches) { stopFrame(); render(1); syncScroll(); } });
    history.scrollRestoration = "manual";
    // Reveal the landing menu only after its map is ready. Failed images still allow navigation.
    setMap(introMapId, false);
    // Observe the stage and every map's canvas (including image load, scrollbar
    // changes, browser orientation, and embedded viewport resizing).
    if (typeof ResizeObserver !== "undefined") {
        const controlObserver = new ResizeObserver(alignMapControls);
        controlObserver.observe(stage);
        for (const { canvas } of mapElements.values()) controlObserver.observe(canvas);
    }
    const initialMap = mapElements.get(introMapId).background;
    Promise.race([initialMap.decode?.().catch(() => { }) || Promise.resolve(), new Promise(r => setTimeout(r, 1500))]).then(() => {
        if (generation === 0) followHash();
    });
})();
