document.addEventListener("DOMContentLoaded", () => {
    const mobileMenuBtn = document.getElementById("bus-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    const navLinks = Array.from(document.querySelectorAll(".bus-nav-link, .mobile-drawer-link"));
    const trackedSections = Array.from(document.querySelectorAll("[data-nav-section]"));

    // Mobile drawer toggle
    if (mobileMenuBtn && mobileDrawer) {
        const setDrawer = (open) => {
            mobileDrawer.classList.toggle("is-open", open);
            mobileMenuBtn.setAttribute("aria-expanded", String(open));
        };

        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = mobileDrawer.classList.contains("is-open");
            setDrawer(!isOpen);
        });

        mobileDrawer.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setDrawer(false));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
                setDrawer(false);
                mobileMenuBtn.focus();
            }
        });
    }

    // Active section highlight in coordinate nav
    const setActiveNav = (sectionId) => {
        navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${sectionId}`;
            link.classList.toggle("is-active", matches);
        });
    };

    if ("IntersectionObserver" in window && trackedSections.length > 0) {
        const spy = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible.length > 0) {
                    const targetId = visible[0].target.getAttribute("data-nav-section");
                    if (targetId) setActiveNav(targetId);
                }
            },
            { rootMargin: "-20% 0px -60% 0px", threshold: 0.01 }
        );
        trackedSections.forEach((sec) => spy.observe(sec));
    }

    // Accessible image preview modal (<dialog>) replacing desktop-only hover popups
    const dialog = document.getElementById("evidence-modal");
    const dialogTitle = document.getElementById("evidence-modal-title");
    const dialogImg = document.getElementById("evidence-modal-img");
    const dialogFullLink = document.getElementById("evidence-modal-link");
    const dialogClose = document.getElementById("evidence-modal-close");

    let lastTrigger = null;

    if (dialog && dialogImg && dialogTitle && dialogFullLink && dialogClose) {
        document.querySelectorAll("[data-preview-src]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const src = btn.getAttribute("data-preview-src");
                const alt = btn.getAttribute("data-preview-alt") || "Project preview";
                lastTrigger = btn;
                dialogTitle.textContent = alt;
                dialogImg.src = src;
                dialogImg.alt = alt;
                dialogFullLink.href = src;
                if (typeof dialog.showModal === "function") {
                    dialog.showModal();
                } else {
                    window.open(src, "_blank", "noopener,noreferrer");
                }
            });
        });

        const closeDialog = () => {
            if (dialog.open) dialog.close();
            if (lastTrigger) lastTrigger.focus();
        };

        dialogClose.addEventListener("click", closeDialog);
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) closeDialog();
        });
    }

    // Smooth anchor navigation only on user clicks (keeps programmatic scroll instant)
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;
            const target = document.querySelector(href);
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
            history.pushState(null, "", href);
        });
    });

    // Orthogonal PCB connector bus wiring Hero -> Lead Experience Cards (desktop/tablet)
    const stage = document.getElementById("schematic-stage");
    const wireSvg = document.getElementById("schematic-wires");
    const heroBox = document.getElementById("hero-frame");
    const pwcCard = document.getElementById("pwc-card");
    const rollingCard = document.getElementById("rollingcards-card");
    const mobileMedia = window.matchMedia("(max-width: 768px)");

    let wireRafId = 0;
    let lastWireKey = "";

    const drawWires = () => {
        wireRafId = 0;
        if (!stage || !wireSvg || !heroBox || !pwcCard || !rollingCard) return;
        if (mobileMedia.matches) {
            if (lastWireKey !== "hidden") {
                wireSvg.innerHTML = "";
                wireSvg.removeAttribute("viewBox");
                lastWireKey = "hidden";
            }
            return;
        }

        const sRect = stage.getBoundingClientRect();
        const hRect = heroBox.getBoundingClientRect();
        const pRect = pwcCard.getBoundingClientRect();
        const rRect = rollingCard.getBoundingClientRect();

        const w = Math.max(1, Math.round(sRect.width));
        const h = Math.max(1, Math.round(sRect.height));

        const topEntryX = Math.round(hRect.left - sRect.left + hRect.width * 0.28);
        const heroTopY = Math.round(hRect.top - sRect.top);
        const heroBotY = Math.round(hRect.bottom - sRect.top);
        const busSplitX = Math.round(hRect.left - sRect.left + hRect.width * 0.5);
        const pwcTopY = Math.round(pRect.top - sRect.top);
        const pwcBotY = Math.round(pRect.bottom - sRect.top);
        const pwcMidX = Math.round(pRect.left - sRect.left + pRect.width * 0.5);
        const rollTopY = Math.round(rRect.top - sRect.top);
        const rollMidX = Math.round(rRect.left - sRect.left + rRect.width * 0.5);

        const isStacked = rRect.top >= pRect.bottom - 4;
        const midGapY = Math.round(heroBotY + (pwcTopY - heroBotY) * 0.5);

        const heroToPwc =
            Math.abs(busSplitX - pwcMidX) <= 1
                ? `M ${busSplitX} ${heroBotY} V ${pwcTopY}`
                : `M ${busSplitX} ${heroBotY} V ${midGapY} H ${pwcMidX} V ${pwcTopY}`;

        const paths = [`M ${topEntryX} -28 V ${heroTopY}`, heroToPwc];

        if (isStacked) {
            const stackGapY = Math.round(pwcBotY + (rollTopY - pwcBotY) * 0.5);
            paths.push(
                Math.abs(pwcMidX - rollMidX) <= 1
                    ? `M ${pwcMidX} ${pwcBotY} V ${rollTopY}`
                    : `M ${pwcMidX} ${pwcBotY} V ${stackGapY} H ${rollMidX} V ${rollTopY}`
            );
        } else {
            paths.push(`M ${busSplitX} ${midGapY} H ${rollMidX} V ${rollTopY}`);
        }

        const wireKey = `${w}x${h}:${paths.join("|")}`;
        if (wireKey === lastWireKey) return;
        lastWireKey = wireKey;

        wireSvg.setAttribute("preserveAspectRatio", "xMinYMin meet");
        wireSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        wireSvg.innerHTML = paths
            .map(
                (d) =>
                    `<path class="wire-trace" d="${d}" /><path class="wire-trace--pulse" d="${d}" />`
            )
            .join("");
    };

    const scheduleDrawWires = () => {
        if (wireRafId) return;
        wireRafId = window.requestAnimationFrame(drawWires);
    };

    drawWires();
    window.addEventListener("resize", scheduleDrawWires);
    window.addEventListener("load", scheduleDrawWires);
    if (typeof mobileMedia.addEventListener === "function") {
        mobileMedia.addEventListener("change", scheduleDrawWires);
    }
    if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", scheduleDrawWires);
    }
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(scheduleDrawWires);
    }
    if ("ResizeObserver" in window && stage && heroBox && pwcCard && rollingCard) {
        const wireObserver = new ResizeObserver(scheduleDrawWires);
        wireObserver.observe(stage);
        wireObserver.observe(heroBox);
        wireObserver.observe(pwcCard);
        wireObserver.observe(rollingCard);
    }

    // Lazy-render expandable Mermaid diagrams only when opened so SVG sizing is accurate
    let mermaidInitialized = false;
    const ensureMermaid = () => {
        if (window.mermaid) {
            if (!mermaidInitialized) {
                window.mermaid.initialize({
                    startOnLoad: false,
                    theme: "base",
                    themeVariables: {
                        darkMode: true,
                        background: "#0B0E11",
                        primaryColor: "#14191F",
                        primaryTextColor: "#E6EDF3",
                        primaryBorderColor: "#00BCD4",
                        lineColor: "#00BCD4",
                        secondaryColor: "#1A2028",
                        tertiaryColor: "#0B0E11",
                        fontFamily: '"Work Sans", sans-serif',
                    },
                });
                mermaidInitialized = true;
            }
            return Promise.resolve(window.mermaid);
        }
        return new Promise((resolve, reject) => {
            const existing = document.querySelector('script[data-mermaid-cdn="true"]');
            if (existing) {
                existing.addEventListener("load", () => ensureMermaid().then(resolve, reject), { once: true });
                existing.addEventListener("error", reject, { once: true });
                return;
            }
            const s = document.createElement("script");
            s.src = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";
            s.dataset.mermaidCdn = "true";
            s.onload = () => ensureMermaid().then(resolve, reject);
            s.onerror = reject;
            document.head.appendChild(s);
        });
    };

    const renderMermaidDetails = async (details, idx) => {
        if (!details.open || details.dataset.mermaidRendered) return;
        const wrap = details.querySelector(".mermaid-wrap");
        const source = details.querySelector(".mermaid-source");
        if (!wrap || !source) return;
        const code = source.textContent.trim();
        if (!code) return;
        try {
            const mermaid = await ensureMermaid();
            const { svg } = await mermaid.render(`mermaid-diagram-${idx}`, code);
            wrap.innerHTML = svg;
            details.dataset.mermaidRendered = "true";
        } catch (err) {
            console.error("Mermaid render failed:", err);
        }
    };

    document.querySelectorAll("details[data-mermaid-diagram]").forEach((details, idx) => {
        if (details.open) {
            renderMermaidDetails(details, idx);
        }
        details.addEventListener("toggle", () => {
            renderMermaidDetails(details, idx);
        });
    });
});
