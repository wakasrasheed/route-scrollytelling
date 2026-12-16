/*
 * Route Scrollytelling — reusable scrollytelling engine.
 * Edit data/site-config.js to change maps, routes, images, positions, or timing.
 * The SVG drawing direction is encoded in each route's SVG path.
 */
(() => {
    "use strict";

    const config = window.ROUTE_GUIDES_CONFIG;
    if (!config || !Array.isArray(config.maps) || !Array.isArray(config.routes)) {
        console.error("Route Guides: data/site-config.js is missing or invalid.");
        return;
    }
    const introMapId = config.site?.introMapId ?? config.maps[0]?.id;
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
                        !["center", "top-left"].includes(position.anchor)) {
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

    function create(tag, className, parent, text) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined) el.textContent = text;
        if (parent) parent.appendChild(el);
        return el;
    }

    // Resources use plain text and ordinary links from the site configuration.
    // Missing or invalid resource entries do not interrupt the route engine.
    function initializeResources() {
        const grid = byId("resources-grid");
        const heading = byId("resources-heading");
        if (!grid || !heading) return;
        const resources = config.site.resources;
        const aboutButton = byId("resources-open"), pdf = byId("guide-pdf");
        const pageHeading = resources?.heading || "About this Guide";
        heading.textContent = pageHeading;
        aboutButton.firstChild.textContent = (resources?.navLabel || pageHeading) + " ";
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

    function applyCustomProperties(el, properties = {}) {
        Object.entries(properties).forEach(([key, value]) => {
            if (key.startsWith("--")) el.style.setProperty(key, String(value));
        });
    }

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
            const meetingText = [route.meeting.day, route.meeting.time,
            textFromHtml(route.meeting.locationHtml)].filter(Boolean).join(". ");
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
        scene.setAttribute("aria-hidden", "true"); // Screen-reader text lives in the route section.
        const routeLayer = create("div", "route-layer", scene);
        const svgContainer = create("div", "route-svg", routeLayer);
        svgContainer.id = `${route.id}-svg`;
        svgContainer.dataset.svgSrc = route.path;
        svgContainer.setAttribute("role", "img");
        svgContainer.setAttribute("aria-label", route.pathAlt || route.navLabel || route.id);

        let title = null;
        if (route.title) {
            title = create("div", "route-title-layer", scene);
            title.id = `${route.id}-title`;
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

        let meeting = null;
        if (route.meeting) {
            meeting = create("div", "meeting-info-layer", scene);
            meeting.id = `${route.id}-text`;
            applyCustomProperties(meeting, route.meeting.layout);
            const content = create("div", "meeting-text-content", meeting);
            create("div", "meeting-day", content, route.meeting.day || "");
            create("div", "meeting-time", content, route.meeting.time || "");
            create("div", "meeting-location", content).innerHTML = route.meeting.locationHtml || "";
        }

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
            }
            if (position.zIndex !== undefined) layer.style.zIndex = String(position.zIndex);

            const image = create("img", "landmark-image", layer);

            image.alt = item.alt || asset.alt || "";

            image.addEventListener("error", () => {
                console.warn(
                    `Route Guides: image file failed to load '${asset.image}' ` +
                    `for '${layer.id}' in route '${route.id}'.`
                );

                layer.style.display = "none";
            }, { once: true });

            image.src = asset.image;

            elements.push({ item, layer });
        }

        const record = { route, section, scene, svgContainer, title, meeting, elements };
        routeRecords.push(record);
        record.ready = loadRouteSVG(record);
    }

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
            buildMenuIcon(record);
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

    function setRouteProgress(routeId, progress) {
        for (const { element, length } of routeAnimations.get(routeId) || []) {
            element.style.strokeDashoffset = length * (1 - progress);
        }
    }

    // Both playback modes feed the same normalized route timeline.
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
        for (const { item, layer } of elements) {
            const fade = item.fade || { basis: "section", start: 0, end: 0.10 };
            const basis = fade.basis === "drawing" ? drawingProgress : progress;
            layer.style.opacity = String(opacityBetween(basis, fade.start, fade.end));
        }
        scene.style.opacity = "1";
    }

    const stage = byId("map-stage"), menu = byId("explore-menu"), toggle = byId("explore-toggle");
    const controls = byId("playback-controls"), play = byId("play-toggle"),
        status = byId("playback-status"), routeList = byId("explore-route-list");
    let active = null, progress = 0, mode = "home", frame = 0, hintTimer = 0, hintSwapTimer = 0, generation = 0;
    let currentMap = null, lastTime = null;
    let hintActive = false, hoverTimer = 0, exploreTimer = 0;
    let playHovered = false, playFocused = false;
    const hoverQuery = matchMedia("(hover: hover) and (pointer: fine)");
    const wantsPlaybackHover = () => active && mode !== "loading" && (playHovered || playFocused);
    function fillHint(heading, instruction) {
        status.replaceChildren();
        create("strong", "", status, heading);
        if (instruction) {
            create("span", "desktop-prompt", status, instruction.replace("{gesture}", "Scroll"));
            create("span", "mobile-prompt", status, instruction.replace("{gesture}", "Swipe"));
        }
    }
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
    function introduceExplore() {
        clearTimeout(exploreTimer);
        toggle.classList.add("is-introduced");
        exploreTimer = setTimeout(() => toggle.classList.remove("is-introduced"), 2150);
    }

    const buttons = new Map();
    const DEFAULT_AUTOPLAY_DURATION = 10; // seconds; individual routes may override with autoplayDuration
    const duration = record => (Number.isFinite(record.route.autoplayDuration) && record.route.autoplayDuration > 0
        ? record.route.autoplayDuration : DEFAULT_AUTOPLAY_DURATION) * 1000;
    const scrollRange = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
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
    function render(value) {
        if (!active) return;
        progress = clamp(value);
        updateRoute(active, progress);
        if (progress >= 1 && mode !== "complete") {
            stopFrame(); mode = "complete"; updateControls(); showHint("", "", 2);
        }
    }
    function stopFrame() { cancelAnimationFrame(frame); frame = 0; lastTime = null; }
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
    function tick(now) {
        if (mode !== "auto") return;
        if (lastTime !== null) render(advanceAuto(Math.min(now - lastTime, 100) / duration(active)));
        lastTime = now;
        syncScroll();
        if (mode === "auto") frame = requestAnimationFrame(tick);
    }
    function startAuto() {
        if (!active || mode === "loading") return;
        stopFrame();
        if (reducedMotionQuery.matches) { hideHint(); render(1); syncScroll(); return; }
        if (progress >= 1) { mode = "manual"; render(0); syncScroll(); }
        mode = "auto"; updateControls();
        showHint("Playing automatically", "{gesture} to take over");
        frame = requestAnimationFrame(tick);
    }
    function manual() {
        if (!active || mode !== "auto") return;
        stopFrame(); syncScroll(); mode = "manual"; updateControls();
        showHint("Manual exploration", "{gesture} to explore the route");
    }
    function clearRoute() {
        playHovered = false; playFocused = false;
        clearTimeout(exploreTimer); toggle.classList.remove("is-introduced");
        stopFrame(); hideHint();
        for (const record of routeRecords) { record.scene.style.opacity = "0"; record.section.hidden = true; }
        active = null; controls.hidden = true; progress = 0;
        document.body.classList.remove("route-active");
        window.scrollTo({ top: 0, behavior: "instant" });
    }
    function setOverlay(el, visible) {
        el.classList.toggle("is-visible", visible); el.inert = !visible;
        el.setAttribute("aria-hidden", String(!visible));
    }
    function setMap(id, legendVisible) {
        const changed = currentMap !== id;
        currentMap = id;
        for (const [key, map] of mapElements) {
            map.canvas.style.opacity = key === id ? "1" : "0";
            if (map.legend) map.legend.style.opacity = key === id && legendVisible ? "1" : "0";
        }
        return changed;
    }
    function writeHash(id) {
        const target = `#${id}`;
        if (location.hash !== target) history.pushState(null, "", target);
    }
    function showHome(push = true, focus = true) {
        generation++; clearRoute(); mode = "home";
        setMap(introMapId, false); setOverlay(menu, true); setAbout(false);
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
    async function selectRoute(record, push = true) {
        const token = ++generation; clearRoute(); mode = "loading"; active = record;
        setOverlay(menu, false);
        toggle.hidden = false; toggle.setAttribute("aria-expanded", "false");
        const changed = setMap(record.route.mapId, true);
        record.section.hidden = false; document.body.classList.add("route-active");
        controls.hidden = false; updateControls();
        if (push) writeHash(record.route.id);
        toggle.focus({ preventScroll: true });
        const background = mapElements.get(record.route.mapId).background;
        await Promise.all([record.ready, background.decode?.().catch(() => { }) || Promise.resolve(),
        new Promise(resolve => setTimeout(resolve, reducedMotionQuery.matches ? 0 : changed ? 500 : 400))]);
        if (token !== generation) return;
        mode = "manual"; render(0); syncScroll(); startAuto(); introduceExplore();
    }
    function buildMenuIcon(record) {
        const target = buttons.get(record.route.id)?.querySelector(".menu-route-icon");
        const source = record.svgContainer.querySelector("svg");
        if (!target || !source || record.route.title?.icon) return;
        const paths = [...source.querySelectorAll("path")];
        if (!paths.length) return;
        // Crop the original map-sized SVG to the actual route geometry.
        const boxes = paths.map(path => path.getBBox());
        const left = Math.min(...boxes.map(b => b.x)), top = Math.min(...boxes.map(b => b.y));
        const width = Math.max(...boxes.map(b => b.x + b.width)) - left, height = Math.max(...boxes.map(b => b.y + b.height)) - top;
        const pad = Math.max(width, height) * 0.09 || 1;
        const icon = source.cloneNode(true);
        icon.setAttribute("viewBox", `${left - pad} ${top - pad} ${width + 2 * pad} ${height + 2 * pad}`);
        icon.setAttribute("aria-hidden", "true"); icon.removeAttribute("id");
        icon.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
        icon.querySelectorAll("path").forEach(path => {
            path.style.strokeDasharray = "none"; path.style.strokeDashoffset = "0";
            path.style.stroke = record.route.color || "#60766b"; path.style.strokeWidth = Math.max(width, height) * 0.035;
        });
        target.replaceChildren(icon);
    }
    function initializeNavigation() {
        const grid = create("div", "menu-route-grid", routeList);
        for (const record of routeRecords) {
            const route = record.route;
            const button = create("button", "menu-route-button", grid); button.type = "button";
            const icon = create("span", "menu-route-icon", button); icon.setAttribute("aria-hidden", "true");
            const img = create("img", "", icon); img.src = route.title?.icon || route.path; img.alt = "";
            const label = create("span", "menu-route-label", button);
            if (route.color) label.style.setProperty("--menu-route-color", route.color);
            const lines = String(route.navLabel || route.id).split(/\r?\n/);
            const meetingTime = typeof route.meeting?.time === "string" ? route.meeting.time.trim() : "";
            // Keep the season or other qualifier in the full meeting information.
            // When a conventional clock time is present, show that compactly here.
            const clock = meetingTime.match(/\b\d{1,2}:\d{2}\s*(?:am|pm)\b/i);
            const shortTime = clock ? clock[0].toUpperCase() : meetingTime;
            lines.forEach((line, i) => {
                const className = lines.length > 1 && i === 0 ? "menu-label-first" :
                    lines.length > 2 && i === 1 ? "menu-label-line menu-label-distance" : "menu-label-line";
                const row = create("span", className, label, line);
                if (i === 0 && shortTime && lines.length > 1 && !line.toLowerCase().includes(shortTime.toLowerCase())) {
                    row.append(document.createTextNode(" · "));
                    const time = create("span", "menu-label-time", row, shortTime);
                    time.title = meetingTime;
                }
            });
            if (lines.length === 1 && shortTime && !lines[0].toLowerCase().includes(shortTime.toLowerCase())) {
                const time = create("span", "menu-label-time", label, shortTime);
                time.title = meetingTime;
            }
            buttons.set(route.id, button); buildMenuIcon(record);
            button.addEventListener("click", () => selectRoute(record));
        }
    }
    function followHash() {
        let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ""; }
        const record = routeRecords.find(r => r.route.id === id);
        if (record) selectRoute(record, false);
        else if (id === "resources") showResources(false);
        else showHome(false, false);
    }
    for (const map of config.maps) createMap(map);
    for (const route of config.routes) createRoute(route);
    const logo = byId("intro-logo"), title = byId("intro-title");
    const summary = byId("intro-summary");
    summary.textContent = config.site.introSummary || "Select a route to start automatic playback, or scroll to explore manually.";
    title.textContent = config.site.title || "Route Guides"; document.title = title.textContent;
    if (config.site.logo) { logo.src = config.site.logo; logo.alt = config.site.logoAlt || ""; logo.hidden = false; }
    logo.addEventListener("error", () => logo.hidden = true);
    initializeResources(); initializeNavigation();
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
    const onMap = event => !event.composedPath().some(node => node instanceof Element && node.matches("button, a, input, #explore-menu, #playback-controls"));
    stage.addEventListener("click", event => { if (onMap(event) && mode === "auto") manual(); });
    window.addEventListener("wheel", event => { if (mode === "auto" && onMap(event) && !event.ctrlKey && event.deltaY !== 0) manual(); }, { passive: true });
    stage.addEventListener("touchmove", event => { if (mode === "auto" && onMap(event)) manual(); }, { passive: true });
    window.addEventListener("keydown", event => {
        if (event.key === "Escape" && mode !== "home") { showHome(); return; }
        if (active && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key) && !event.target.closest("button,a,input")) {
            if (mode === "auto") manual();
        }
    });
    window.addEventListener("scroll", () => {
        if (!active || mode === "loading") return;
        // Autoplay generates native scroll events; these are not user takeover.
        if (mode === "auto") return;
        if (mode === "complete" && window.scrollY < scrollRange() - 2) { mode = "manual"; hideHint(); updateControls(); }
        if (mode === "manual") render(window.scrollY / scrollRange());
    }, { passive: true });
    window.addEventListener("resize", () => { if (active) syncScroll(); });
    window.addEventListener("hashchange", followHash);
    reducedMotionQuery.addEventListener?.("change", () => { if (active && reducedMotionQuery.matches) { stopFrame(); render(1); syncScroll(); } });
    history.scrollRestoration = "manual";
    // Reveal the landing menu only after its map is ready. Failed images still allow navigation.
    setMap(introMapId, false);
    const initialMap = mapElements.get(introMapId).background;
    Promise.race([initialMap.decode?.().catch(() => { }) || Promise.resolve(), new Promise(r => setTimeout(r, 1500))]).then(() => {
        if (generation === 0) followHash();
    });
})();
