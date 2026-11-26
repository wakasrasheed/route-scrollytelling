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
    function validateRouteDefinitions() {
    const errors = [];
    const mapIds = new Set(config.maps.map(map => map?.id));
    const routeIds = new Set();
    const elementIds = new Set();
    if (!config.site || typeof config.site !== "object" || Array.isArray(config.site)) {
        errors.push("The site configuration is missing or invalid.");
    } else if (typeof config.site.introMapId !== "string" ||
               !mapIds.has(config.site.introMapId)) {
        errors.push(
            `Site introMapId '${String(config.site.introMapId)}' does not match a configured map.`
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

    checkTiming("Site introFade", config.site?.introFade);
    checkTiming("Site introLegendFade", config.site?.introLegendFade);

    for (const route of config.routes) {
        if (!route || !route.id) continue;

        checkTiming(`Route '${route.id}' draw`, route.draw);
        checkTiming(`Route '${route.id}' exit`, route.exit);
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

    const mapTransition = config.site?.mapTransitionFraction;
    if (mapTransition !== undefined &&
        (!Number.isFinite(mapTransition) || mapTransition <= 0 || mapTransition >= 1)) {
        errors.push("Site mapTransitionFraction must be greater than 0 and less than 1.");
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
    const introSection = byId("intro");
    const introContent = byId("intro-content");
    const resourcesSection = byId("resources");
    const resourcesOverlay = byId("resources-overlay");
    const mapElements = new Map();
    const routeRecords = [];
    const routeAnimations = new Map();
    const screenAssets = document.querySelector(".screen-assets");
    // Three non-overlapping phases, shared by scrolling and menu navigation.
    const mapTransitionDuration = 900; // milliseconds for a NAVIGATE jump
    let navigationTransition = null;

    if (!mapHost || !storySections || !introSection || !resourcesSection) {
        console.error("Route Guides: the page shell is incomplete.");
        return;
    }

    function sectionProgress(section) {
        const rect = section.getBoundingClientRect();
        const distance = rect.height - window.innerHeight;
        return distance <= 0 ? 0 : clamp(-rect.top / distance);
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
        const navLabel = byId("resources-nav-label");
        if (!grid || !heading) return;

        const resources = config.site.resources;
        const pageHeading = typeof resources?.heading === "string" && resources.heading.trim()
            ? resources.heading : "Resources";
        heading.textContent = pageHeading;
        if (navLabel) navLabel.textContent = resources?.navLabel || pageHeading.toUpperCase();
        resourcesSection.dataset.navLabel = pageHeading;
        resourcesSection.setAttribute("aria-label", pageHeading);
        grid.replaceChildren();

        if (!Array.isArray(resources?.cards) || !resources.cards.length) {
            create("p", "resources-note", grid, "Resources have not been configured.");
            return;
        }

        for (const item of resources.cards) {
            if (typeof item?.heading !== "string" || !item.heading.trim()) continue;
            const card = create("section", "resources-card", grid);
            create("h3", "", card, item.heading);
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
            const paragraph = create("p", "resources-link", card);
            const anchor = create("a", "", paragraph, link.label);
            anchor.href = link.href;
            if (link.download === true) anchor.setAttribute("download", "");
            if (link.newTab === true) {
                anchor.target = "_blank";
                anchor.rel = "noopener noreferrer";
                create("span", "sr-only", anchor, " (opens in a new tab)");
            }
        }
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
// Only the introduction map needs the startup animation. Other maps fade
// through their canvas, so their background must be ready before the legend.
if (map.id !== config.site.introMapId) {
    background.style.animation = "none";
    background.style.opacity = "1";
}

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
        // HTML legend with reusable PNG icons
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
        // Keep supporting the original PNG legend
        const img = create("img", "legend-image", legend);
        img.src = map.legend.image;
        img.alt = map.legend.alt || "Route map legend";
    }
}


        mapElements.set(map.id, { canvas, legend });
    }

    function createRoute(route) {
        const map = mapElements.get(route.mapId);
        if (!map) throw new Error(`Route ${route.id} uses unknown map: ${route.mapId}`);
        if (routeRecords.some(record => record.route.id === route.id)) {
            throw new Error(`Duplicate route id: ${route.id}`);
        }

        // Build the scroll chapter and the matching scene from one definition.
        const section = create("section", "story-section route-section");
        section.id = route.id;
        section.dataset.navGroup = "Routes";
        section.dataset.navLabel = route.navLabel || route.id;
        section.dataset.navDay = route.day || "";
        section.dataset.navColor = route.color || "#60766b";

        // Keep a readable alternative to the visual route animation in the
        // scroll chapter itself. This remains available even when the scene fades.
        const accessibleHeading = create(
            "h2", "sr-only", section,
            [route.dayLabel || route.day,
             route.navLabel || route.id].filter(Boolean).join(" — ")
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
        storySections.insertBefore(section, resourcesSection);

        const scene = create("div", "route-scene", map.canvas);
        scene.id = `${route.id}-scene`;
        scene.setAttribute("aria-hidden", "true"); // Screen-reader text lives in the chapter.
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

        const record = { index: routeRecords.length, route, section, scene, svgContainer, title, meeting, elements };
        routeRecords.push(record);
        loadRouteSVG(record);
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
            scheduleUpdate();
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

    function updateIntroduction() {
        if (!introContent) return;
        const timing = config.site.introFade || { start: 0.20, end: 0.60 };
        introContent.style.opacity = String(1 - opacityBetween(
            sectionProgress(introSection), timing.start, timing.end
        ));
    }

    function previousMapId(record) {
        return record.index === 0
            ? config.site.introMapId
            : routeRecords[record.index - 1].route.mapId;
    }

    function transitionFraction(record) {
        return previousMapId(record) === record.route.mapId
            ? 0 : (config.site.mapTransitionFraction ?? 0.10);
    }

    function transitionPhases(progress) {
        return {
            outgoing: 1 - clamp(progress * 3),
            incoming: clamp(progress * 3 - 1),
            legend: clamp(progress * 3 - 2)
        };
    }

    function updateRoute(record) {
        const { route, section, scene, title, meeting, elements } = record;
        const rawProgress = sectionProgress(section);
        const transition = transitionFraction(record);
        // Reserve the transition interval for the map and legend only. All
        // route timings use the remaining chapter, including early markers.
        const progress = clamp((rawProgress - transition) / (1 - transition));
        const draw = route.draw || { start: 0.42, end: 0.88 };
        const exit = route.exit || { start: 0.96, end: 1.00 };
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
        const hasStarted = section.getBoundingClientRect().top <= 0;
        scene.style.opacity = hasStarted && rawProgress >= transition
            ? String(1 - opacityBetween(progress, exit.start, exit.end))
            : "0";
    }

    function updateMapVisibility() {
        let activeIndex = -1;
        for (let i = 0; i < routeRecords.length; i++) {
            if (routeRecords[i].section.getBoundingClientRect().top <= 0) {
                activeIndex = i;
            } else break;
        }
        const opacities = new Map();
        const legends = new Map();
        const introMapId = config.site.introMapId;
        const introTiming = config.site.introLegendFade || { start: 0.70, end: 0.95 };
        if (activeIndex === -1) {
            opacities.set(introMapId, 1);
            legends.set(introMapId, opacityBetween(
                sectionProgress(introSection), introTiming.start, introTiming.end
            ));
        } else {
            const current = routeRecords[activeIndex];
            const previousId = previousMapId(current);
            const currentId = current.route.mapId;
            const fraction = transitionFraction(current);
            if (!fraction) {
                opacities.set(currentId, 1);
                legends.set(currentId, 1);
            } else {
                const progress = clamp(sectionProgress(current.section) / fraction);
                const phases = transitionPhases(reducedMotionQuery.matches
                    ? (progress >= 1 ? 1 : 0) : progress);
                opacities.set(previousId, phases.outgoing);
                legends.set(previousId, 1);
                opacities.set(currentId, phases.incoming);
                legends.set(currentId, phases.legend);
            }
        }
        for (const [id, map] of mapElements) {
            map.canvas.style.opacity = String(opacities.get(id) || 0);
            if (map.legend) {
                map.legend.style.opacity = String(legends.get(id) || 0);
            }
        }
    }

    function updateResourcesOverlay() {
        if (!resourcesOverlay) return;
        const rect = resourcesSection.getBoundingClientRect();
        const active = rect.top <= window.innerHeight * 0.05 && rect.bottom > 0;
        if (!active && resourcesOverlay.contains(document.activeElement)) {
            toggle?.focus({ preventScroll: true });
        }
        resourcesOverlay.inert = !active;
        resourcesOverlay.classList.toggle("is-visible", active);
        resourcesOverlay.setAttribute("aria-hidden", String(!active));
    }

    let updateScheduled = false;
    function scheduleUpdate() {
        if (updateScheduled) return;
        updateScheduled = true;
        requestAnimationFrame(() => {
            updateScheduled = false;
            if (navigationTransition) {
                // A real scroll during the timed jump hands control back to
                // the visitor. Ignore the scroll event from our own jump.
                if (Math.abs(window.scrollY - navigationTransition.expectedY) <= 2) return;
                stopNavigationTransition();
            }
            updateAll();
        });
    }

    function updateAll() {
        updateIntroduction();
        for (const record of routeRecords) updateRoute(record);
        updateMapVisibility();
        updateResourcesOverlay();
        updateActiveChapter();
    }

    // Explore navigation is still generated automatically from the route chapters.
    const navigation = document.querySelector(".explore-nav");
    const toggle = byId("explore-toggle");
    const menu = byId("explore-menu");
    const routeList = byId("explore-route-list");
    let chapterLinks = [];

    function setMenuOpen(open, restoreFocus = false) {
        if (!menu || !toggle) return;
        menu.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
                if (open) {
            menu.querySelector('a[href]')?.focus({ preventScroll: true });
        }
        if (!open && restoreFocus) toggle.focus({ preventScroll: true });
    }

    // Navigation must fade the actual visible scene, not the map belonging
    // to the chapter immediately before the destination.
    function stopNavigationTransition() {
        if (navigationTransition) cancelAnimationFrame(navigationTransition.frame);
        navigationTransition = null;
        mapHost.style.removeProperty("opacity");
        screenAssets?.style.removeProperty("opacity");
        resourcesOverlay?.style.removeProperty("opacity");
        resourcesOverlay?.style.removeProperty("transition");
    }

    function destinationMapId(target) {
        if (target === introSection) return config.site.introMapId;
        if (target === resourcesSection) {
            return routeRecords[routeRecords.length - 1]?.route.mapId || config.site.introMapId;
        }
        return routeRecords.find(record => record.section === target)?.route.mapId;
    }

    function destinationScrollY(target) {
        const record = routeRecords.find(record => record.section === target);
        const fraction = record ? transitionFraction(record) : 0;
        const distance = Math.max(0, target.getBoundingClientRect().height - window.innerHeight);
        // Round up so the scroll-controlled transition is fully complete.
        return Math.ceil(target.getBoundingClientRect().top + window.scrollY + distance * fraction);
    }

    function focusChapter(target) {
        const focusTarget = target === resourcesSection
            ? byId("resources-heading") || target : target;
        focusTarget.tabIndex = -1;
        focusTarget.focus({ preventScroll: true });
        updateActiveChapter();
    }

    function jumpToChapter(target) {
        const hash = `#${target.id}`;
        if (location.hash !== hash) history.pushState(null, "", hash);
        window.scrollTo({ top: destinationScrollY(target), behavior: "instant" });
        updateAll();
    }

    function animateChapterJump(target, targetMapId) {
        // Keep the current rendered state frozen until it is fully invisible.
        // If another navigation is selected mid-transition, start from the
        // actual opacity currently on screen rather than resurrecting a map.
        const initialOpacity = Number(getComputedStyle(mapHost).opacity);
        const initialIntroOpacity = screenAssets ? Number(getComputedStyle(screenAssets).opacity) : 0;
        const initialResourcesOpacity = resourcesOverlay ? Number(getComputedStyle(resourcesOverlay).opacity) : 0;
        stopNavigationTransition();
        mapHost.style.opacity = String(initialOpacity);
        if (screenAssets) screenAssets.style.opacity = String(initialIntroOpacity);
        if (resourcesOverlay) resourcesOverlay.style.opacity = String(initialResourcesOpacity);
        const state = { expectedY: window.scrollY, frame: 0, jumped: false, start: null };
        navigationTransition = state;
        const targetMap = mapElements.get(targetMapId);
        const targetRecord = routeRecords.find(record => record.section === target);
        let finalLegend = 0;
        if (resourcesOverlay) resourcesOverlay.style.transition = "none";

        function frame(now) {
            if (navigationTransition !== state) return;
            if (Math.abs(window.scrollY - state.expectedY) > 2) {
                stopNavigationTransition();
                updateAll();
                return;
            }
            if (state.start === null) state.start = now;
            const progress = reducedMotionQuery.matches ? 1 : clamp((now - state.start) / mapTransitionDuration);
            const phases = transitionPhases(progress);
            if (progress < 1 / 3) {
                mapHost.style.opacity = String(initialOpacity * phases.outgoing);
                if (screenAssets) screenAssets.style.opacity = String(initialIntroOpacity * phases.outgoing);
                if (resourcesOverlay) resourcesOverlay.style.opacity = String(initialResourcesOpacity * phases.outgoing);
            } else {
                if (!state.jumped) {
                    mapHost.style.opacity = "0";
                    if (screenAssets) screenAssets.style.opacity = "0";
                    if (resourcesOverlay) resourcesOverlay.style.opacity = "0";
                    jumpToChapter(target);
                    state.expectedY = window.scrollY;
                    state.jumped = true;
                    finalLegend = Number(targetMap?.legend?.style.opacity || 0);
                }
                mapHost.style.opacity = String(phases.incoming);
                if (targetMap?.legend) targetMap.legend.style.opacity = String(finalLegend * phases.legend);
                if (targetRecord) targetRecord.scene.style.opacity = "0";
                if (screenAssets) screenAssets.style.opacity = String(phases.legend);
                if (resourcesOverlay) resourcesOverlay.style.opacity = String(target === resourcesSection ? phases.legend : 0);
            }
            if (progress >= 1) {
                stopNavigationTransition();
                updateAll();
                focusChapter(target);
            } else {
                state.frame = requestAnimationFrame(frame);
            }
        }
        state.frame = requestAnimationFrame(frame);
    }

    function initializeNavigation() {
        if (!navigation || !toggle || !menu || !routeList) return;
        const fragment = document.createDocumentFragment();
        for (const record of routeRecords) {
            const { route, section } = record;
            const item = create("li");
            const link = create("a", "explore-route-link", item);
            link.href = `#${section.id}`;
            const dot = create("span", "explore-route-dot", link);
            dot.setAttribute("aria-hidden", "true");
            dot.style.setProperty("--route-accent", route.color || "#60766b");
            create("span", "explore-route-name", link, route.navLabel || route.id);
            if (route.day) create("span", "explore-route-day", link, route.day);
            fragment.append(item);
        }
        routeList.replaceChildren(fragment);
        chapterLinks = Array.from(menu.querySelectorAll('a[href^="#"]'));

        toggle.addEventListener("click", () => setMenuOpen(menu.hidden));
                menu.addEventListener("click", event => {
            const link = event.target.closest('a[href^="#"]');
            if (!link || !menu.contains(link)) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const targetId = link.getAttribute("href").slice(1);
            const target = document.getElementById(targetId);
            setMenuOpen(false);

            if (target) {
                target.tabIndex = -1;
                if (!target.hasAttribute("aria-label") &&
                    !target.hasAttribute("aria-labelledby")) {
                    target.setAttribute(
                        "aria-label",
                        target.dataset.navLabel || link.textContent.trim()
                    );
                }
                // Single-map guides and ordinary same-map jumps keep their
                // native anchor behavior. A map-changing chapter needs a jump
                // beyond its reserved transition, even when already on that map.
                const targetMapId = destinationMapId(target);
                const targetRecord = routeRecords.find(record => record.section === target);
                const visibleMap = mapElements.get(targetMapId);
                const alreadyVisible = Number(visibleMap?.canvas.style.opacity) === 1 &&
                    (sectionProgress(introSection) < 1 || !visibleMap?.legend ||
                     Number(visibleMap.legend.style.opacity) === 1 || target === introSection);
                const crossMap = mapElements.size > 1 && targetMapId &&
                    (!alreadyVisible || navigationTransition);
                if (crossMap || (targetRecord && transitionFraction(targetRecord))) {
                    event.preventDefault();
                    if (crossMap && !reducedMotionQuery.matches) {
                        animateChapterJump(target, targetMapId);
                    } else {
                        stopNavigationTransition();
                        jumpToChapter(target);
                        focusChapter(target);
                    }
                    return;
                }
                requestAnimationFrame(() => {
                    // Resources live in the sticky overlay, not in the scroll
                    // spacer. Focus its heading so users can read the cards.
                    if (targetId === "resources") updateResourcesOverlay();
                    const focusTarget = targetId === "resources"
                        ? byId("resources-heading") || target
                        : target;
                    focusTarget.tabIndex = -1;
                    if (targetId === "resources") {
                        // Let the overlay become visible before moving focus.
                        requestAnimationFrame(() => {
                            focusTarget.focus({ preventScroll: true });
                        });
                    } else {
                        focusTarget.focus({ preventScroll: true });
                    }
                    updateActiveChapter();
                });
            } else {
                requestAnimationFrame(updateActiveChapter);
            }
        });
        document.addEventListener("pointerdown", event => {
            if (!menu.hidden && !navigation.contains(event.target)) setMenuOpen(false);
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !menu.hidden) {
                event.preventDefault();
                setMenuOpen(false, true);
            }
        });
    }

    function updateActiveChapter() {
        if (!chapterLinks.length) return;
        const chapters = Array.from(storySections.querySelectorAll(":scope > .story-section[id]"));
        let activeChapter = chapters[0] || null;
        for (const chapter of chapters) {
            if (chapter.getBoundingClientRect().top <= 1) activeChapter = chapter;
            else break;
        }
        for (const link of chapterLinks) {
            const active = activeChapter && link.getAttribute("href") === `#${activeChapter.id}`;
            link.classList.toggle("is-active", Boolean(active));
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        }
    }

    // Build the map library first, then scenes in their configured scroll order.
    try {
        for (const map of config.maps) createMap(map);
        if (!mapElements.has(config.site.introMapId)) {
            throw new Error(`Unknown intro map: ${config.site.introMapId}`);
        }
        for (const route of config.routes) createRoute(route);
    } catch (error) {
        console.error("Route Guides configuration error:", error);
        return;
    }

    const logo = byId("intro-logo");
    const title = byId("intro-title");
    const introSummary = byId("intro-summary");
    if (introSummary && config.site.introSummary) {
        introSummary.textContent = config.site.introSummary;
    }
    if (logo) {
        logo.addEventListener("error", () => {
            console.warn(
                `Route Guides: site logo failed to load '${logo.src}'.`
            );
            logo.hidden = true;
        }, { once: true });

        if (typeof config.site.logo === "string" && config.site.logo.trim()) {
            logo.alt = typeof config.site.logoAlt === "string" ? config.site.logoAlt : "";
            logo.hidden = false;
            logo.src = config.site.logo;
        } else {
            logo.hidden = true;
        }
    }
    if (title && config.site.title) title.textContent = config.site.title;
    document.title = config.site.title || document.title;

    initializeResources();
    initializeNavigation();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", () => {
        if (navigationTransition) stopNavigationTransition();
        scheduleUpdate();
    });
    window.addEventListener("pageshow", scheduleUpdate);
    window.addEventListener("hashchange", () => {
        if (navigationTransition) stopNavigationTransition();
        scheduleUpdate();
    });
    window.addEventListener("popstate", () => {
        if (navigationTransition) stopNavigationTransition();
        scheduleUpdate();
    });
    // Respond when the visitor changes their system motion preference live.
    if (reducedMotionQuery.addEventListener) {
        reducedMotionQuery.addEventListener("change", scheduleUpdate);
    } else if (reducedMotionQuery.addListener) {
        reducedMotionQuery.addListener(scheduleUpdate);
    }
    updateAll();

    // Chapters are created at runtime; honor direct links on initial load.
    if (location.hash) {
        requestAnimationFrame(() => {
            const target = byId(decodeURIComponent(location.hash.slice(1)));
            if (target) {
                const record = routeRecords.find(item => item.section === target);
                if (record && transitionFraction(record)) {
                    window.scrollTo({ top: destinationScrollY(target), behavior: "instant" });
                } else target.scrollIntoView();
            }
            scheduleUpdate();
        });
    }
})();
