document.addEventListener("DOMContentLoaded", () => {
    const mobileMenuBtn = document.getElementById("bus-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    const navLinks = Array.from(document.querySelectorAll(".bus-nav-link, .mobile-drawer-link"));
    const trackedSections = Array.from(document.querySelectorAll("[data-nav-section]"));
    const headerEl = document.querySelector(".bus-header");
    const telemetryEl = document.getElementById("bus-telemetry");
    const replayIntroBtn = document.getElementById("replay-intro-btn");

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const mobileMedia = window.matchMedia("(max-width: 768px)");
    const prefersReducedMotion = reducedMotionQuery.matches;
    const isTouch = coarsePointerQuery.matches;

    const gsap = window.gsap || null;
    const ScrollTrigger = window.ScrollTrigger || null;
    const hasGsap = Boolean(gsap && ScrollTrigger);

    let lenis = null;

    if (hasGsap) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.defaults({ ease: "power3.out", duration: 0.8 });
    }

    if (hasGsap && window.Lenis && !prefersReducedMotion && !isTouch) {
        lenis = new window.Lenis({
            lerp: 0.085,
            smoothWheel: true,
            wheelMultiplier: 0.95,
        });
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    }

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

    // Active section highlight in coordinate nav (scroll-spy + bottom-of-page Contact support)
    const setActiveNav = (sectionId) => {
        navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${sectionId}`;
            link.classList.toggle("is-active", matches);
            if (matches) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    let scheduleSpy = () => {};
    if (trackedSections.length > 0) {
        let spyRafId = 0;

        const updateActiveSection = () => {
            spyRafId = 0;
            const docEl = document.documentElement;
            const atPageBottom = window.innerHeight + window.scrollY >= docEl.scrollHeight - 24;
            if (atPageBottom) {
                const lastId = trackedSections[trackedSections.length - 1].getAttribute("data-nav-section");
                if (lastId) setActiveNav(lastId);
                return;
            }

            const headerOffset = headerEl ? headerEl.getBoundingClientRect().height : 64;
            const threshold = headerOffset + Math.min(180, Math.round(window.innerHeight * 0.22));
            let activeId = trackedSections[0].getAttribute("data-nav-section");

            for (const sec of trackedSections) {
                if (sec.getBoundingClientRect().top <= threshold) {
                    const id = sec.getAttribute("data-nav-section");
                    if (id) activeId = id;
                }
            }

            if (activeId) setActiveNav(activeId);
        };

        scheduleSpy = () => {
            if (spyRafId) return;
            spyRafId = window.requestAnimationFrame(updateActiveSection);
        };

        updateActiveSection();
        window.addEventListener("scroll", scheduleSpy, { passive: true });
        window.addEventListener("resize", scheduleSpy);
    }

    if (lenis) {
        lenis.on("scroll", () => {
            ScrollTrigger.update();
            scheduleSpy();
        });
    }

    // Accessible image & diagram preview modal (<dialog>) with Lenis scroll lock
    const dialog = document.getElementById("evidence-modal");
    const dialogTitle = document.getElementById("evidence-modal-title");
    const dialogStage = document.getElementById("evidence-modal-stage");
    const dialogFullLink = document.getElementById("evidence-modal-link");
    const dialogClose = document.getElementById("evidence-modal-close");
    const zoomBar = document.getElementById("evidence-modal-zoom-bar");
    const zoomOutBtn = document.getElementById("diagram-zoom-out");
    const zoomResetBtn = document.getElementById("diagram-zoom-reset");
    const zoomInBtn = document.getElementById("diagram-zoom-in");

    let lastTrigger = null;
    let currentDiagramZoom = 1;
    let activeDiagramCanvas = null;

    const applyDiagramZoom = (nextZoom) => {
        currentDiagramZoom = Math.max(0.5, Math.min(3, Number(nextZoom.toFixed(2))));
        if (activeDiagramCanvas) {
            activeDiagramCanvas.style.width = `${Math.round(currentDiagramZoom * 100)}%`;
        }
        if (zoomResetBtn) {
            zoomResetBtn.textContent = `${Math.round(currentDiagramZoom * 100)}%`;
        }
    };

    const showModal = () => {
        if (typeof dialog.showModal === "function") {
            if (lenis) lenis.stop();
            dialog.showModal();
        }
    };

    const openDiagramModal = (svgEl, title, triggerEl) => {
        if (!dialog || !dialogStage || !dialogTitle || !svgEl) return;
        lastTrigger = triggerEl || null;
        dialog.classList.add("evidence-dialog--wide");
        dialogTitle.textContent = title || "Database Schema (ER Diagram)";
        if (zoomBar) zoomBar.hidden = false;
        if (dialogFullLink) dialogFullLink.hidden = true;

        const scrollWrap = document.createElement("div");
        scrollWrap.className = "diagram-zoom-stage";
        const canvas = document.createElement("div");
        canvas.className = "diagram-zoom-canvas";
        const clonedSvg = svgEl.cloneNode(true);
        clonedSvg.removeAttribute("style");
        canvas.appendChild(clonedSvg);
        scrollWrap.appendChild(canvas);
        dialogStage.replaceChildren(scrollWrap);
        activeDiagramCanvas = canvas;
        applyDiagramZoom(1);
        showModal();
    };

    if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => applyDiagramZoom(currentDiagramZoom - 0.25));
    if (zoomInBtn) zoomInBtn.addEventListener("click", () => applyDiagramZoom(currentDiagramZoom + 0.25));
    if (zoomResetBtn) zoomResetBtn.addEventListener("click", () => applyDiagramZoom(1));

    if (dialog && dialogStage && dialogTitle && dialogFullLink && dialogClose) {
        document.querySelectorAll("[data-preview-src]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const src = btn.getAttribute("data-preview-src");
                const alt = btn.getAttribute("data-preview-alt") || "Project preview";
                lastTrigger = btn;
                dialog.classList.remove("evidence-dialog--wide");
                if (zoomBar) zoomBar.hidden = true;
                activeDiagramCanvas = null;
                dialogTitle.textContent = alt;
                const img = document.createElement("img");
                img.id = "evidence-modal-img";
                img.className = "evidence-dialog-img";
                img.src = src;
                img.alt = alt;
                dialogStage.replaceChildren(img);
                dialogFullLink.hidden = false;
                dialogFullLink.href = src;
                if (typeof dialog.showModal === "function") {
                    showModal();
                } else {
                    window.open(src, "_blank", "noopener,noreferrer");
                }
            });
        });

        const closeDialog = () => {
            if (dialog.open) dialog.close();
        };

        dialogClose.addEventListener("click", closeDialog);
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) closeDialog();
        });
        dialog.addEventListener("close", () => {
            dialogStage.replaceChildren();
            dialog.classList.remove("evidence-dialog--wide");
            if (zoomBar) zoomBar.hidden = true;
            activeDiagramCanvas = null;
            if (lenis) lenis.start();
            if (lastTrigger) {
                lastTrigger.focus();
                lastTrigger = null;
            }
        });
    }

    // Copy email to clipboard from Gmail buttons
    const copyTextToClipboard = async (text) => {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            await navigator.clipboard.writeText(text);
            return;
        }
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
    };

    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
        const labelEl = btn.querySelector("span");
        const originalText = labelEl ? labelEl.textContent : "Gmail";
        let resetTimer = 0;

        btn.addEventListener("click", async () => {
            const email = btn.getAttribute("data-copy-email");
            if (!email) return;
            try {
                await copyTextToClipboard(email);
                if (labelEl) labelEl.textContent = "Copied!";
                btn.classList.add("is-copied");
                window.clearTimeout(resetTimer);
                resetTimer = window.setTimeout(() => {
                    if (labelEl) labelEl.textContent = originalText;
                    btn.classList.remove("is-copied");
                }, 2000);
            } catch (err) {
                console.error("Clipboard copy failed:", err);
                window.location.href = `mailto:${email}`;
            }
        });
    });

    // Smooth anchor navigation (Lenis on desktop when active, native fallback otherwise)
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;
            const target = document.querySelector(href);
            if (!target) return;
            event.preventDefault();
            if (lenis && !reducedMotionQuery.matches) {
                const headerOffset = headerEl ? headerEl.getBoundingClientRect().height : 64;
                lenis.scrollTo(target, { offset: -(headerOffset + 18), duration: 1.05 });
            } else {
                target.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "start" });
            }
            history.pushState(null, "", href);
        });
    });

    // Monospace telemetry lock on SYS // AR-01 (zero layout shift)
    const runBusIdCipher = () => {
        const busIdLabel = document.querySelector(".bus-id > span:last-child");
        if (!busIdLabel || reducedMotionQuery.matches) return;
        const finalText = busIdLabel.dataset.finalText || busIdLabel.textContent.trim();
        busIdLabel.dataset.finalText = finalText;
        busIdLabel.setAttribute("aria-label", finalText);

        const glyphs = "0123456789ABCDEF/-";
        const start = performance.now();
        const duration = 420;

        const stepBusId = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const settledCount = Math.floor(progress * finalText.length);
            let next = "";
            for (let i = 0; i < finalText.length; i++) {
                const ch = finalText[i];
                if (i < settledCount || ch === " " || ch === "/") {
                    next += ch;
                } else {
                    next += glyphs[(i * 7 + Math.floor(now / 36)) % glyphs.length];
                }
            }
            busIdLabel.textContent = next;
            if (progress < 1) {
                window.requestAnimationFrame(stepBusId);
            } else {
                busIdLabel.textContent = finalText;
            }
        };
        window.requestAnimationFrame(stepBusId);
    };

    // Full-page orthogonal SVG circuit spine & scroll-scrubbed telemetry
    const mainEl = document.getElementById("main-content");
    const circuitSvg = document.getElementById("page-circuit-svg");
    const heroBox = document.getElementById("hero-frame");
    const pwcCard = document.getElementById("pwc-card");
    const rollingCard = document.querySelector(".lead-experience-grid .experience-card:nth-child(2)");
    const leadSecondKey = rollingCard ? rollingCard.getAttribute("data-circuit-node") : "rolling";
    const circuitNodes = Array.from(document.querySelectorAll("[data-circuit-node]"));

    let circuitRafId = 0;
    let lastCircuitKey = "";
    let spineEnergyEl = null;
    let circuitHeadEl = null;
    let circuitTermEl = null;
    let spineTotalLen = 0;
    let circuitNodeMeta = [];
    let spineScrollTrigger = null;

    const updateTelemetryDisplay = (progress) => {
        const clamped = Math.max(0, Math.min(1, progress));
        document.documentElement.style.setProperty("--scroll-progress", clamped.toFixed(4));
        if (telemetryEl) {
            telemetryEl.textContent = `${String(Math.round(clamped * 100)).padStart(3, "0")}%`;
        }
    };

    const syncCircuitProgress = (progress) => {
        const clamped = Math.max(0, Math.min(1, progress));
        updateTelemetryDisplay(clamped);

        if (!circuitSvg || mobileMedia.matches || !spineEnergyEl || spineTotalLen <= 0) return;

        const drawProgress = reducedMotionQuery.matches ? 1 : clamped;
        spineEnergyEl.style.strokeDashoffset = String(spineTotalLen * (1 - drawProgress));

        if (circuitHeadEl) {
            try {
                const pt = spineEnergyEl.getPointAtLength(drawProgress * spineTotalLen);
                circuitHeadEl.setAttribute("cx", pt.x.toFixed(1));
                circuitHeadEl.setAttribute("cy", pt.y.toFixed(1));
            } catch {
                // Ignore if path length is temporarily zero
            }
        }

        for (const item of circuitNodeMeta) {
            const lit = drawProgress >= item.threshold;
            if (item.viaEl) item.viaEl.classList.toggle("is-lit", lit || item.hovered);
            if (item.branchEl) item.branchEl.classList.toggle("is-energized", lit);
        }

        if (circuitTermEl) {
            circuitTermEl.classList.toggle("is-lit", drawProgress >= 0.96);
        }
    };

    const buildPageCircuit = () => {
        circuitRafId = 0;
        if (!mainEl || !circuitSvg || !heroBox || !pwcCard || !rollingCard) return;

        if (mobileMedia.matches) {
            if (lastCircuitKey !== "hidden") {
                circuitSvg.innerHTML = "";
                circuitSvg.removeAttribute("viewBox");
                lastCircuitKey = "hidden";
                spineEnergyEl = null;
                circuitHeadEl = null;
                circuitTermEl = null;
                circuitNodeMeta = [];
            }
            return;
        }

        const mRect = mainEl.getBoundingClientRect();
        const hRect = heroBox.getBoundingClientRect();
        const pRect = pwcCard.getBoundingClientRect();
        const rRect = rollingCard.getBoundingClientRect();

        const w = Math.max(1, Math.round(mRect.width));
        const h = Math.max(1, Math.round(mRect.height));

        const topEntryX = Math.round(hRect.left - mRect.left + hRect.width * 0.28);
        const heroTopY = Math.round(hRect.top - mRect.top);
        const heroBotY = Math.round(hRect.bottom - mRect.top);
        const busSplitX = Math.round(hRect.left - mRect.left + hRect.width * 0.5);
        const pwcTopY = Math.round(pRect.top - mRect.top);
        const pwcBotY = Math.round(pRect.bottom - mRect.top);
        const pwcMidX = Math.round(pRect.left - mRect.left + pRect.width * 0.5);
        const rollTopY = Math.round(rRect.top - mRect.top);
        const rollMidX = Math.round(rRect.left - mRect.left + rRect.width * 0.5);

        const isStacked = rRect.top >= pRect.bottom - 4;
        const midGapY = Math.round(heroBotY + (pwcTopY - heroBotY) * 0.5);

        const heroToPwc =
            Math.abs(busSplitX - pwcMidX) <= 1
                ? `M ${busSplitX} ${heroBotY} V ${pwcTopY}`
                : `M ${busSplitX} ${heroBotY} V ${midGapY} H ${pwcMidX} V ${pwcTopY}`;

        const heroToRoll = isStacked
            ? Math.abs(pwcMidX - rollMidX) <= 1
                ? `M ${pwcMidX} ${pwcBotY} V ${rollTopY}`
                : `M ${pwcMidX} ${pwcBotY} V ${Math.round(pwcBotY + (rollTopY - pwcBotY) * 0.5)} H ${rollMidX} V ${rollTopY}`
            : `M ${busSplitX} ${midGapY} H ${rollMidX} V ${rollTopY}`;

        const cardLeft = Math.round(pRect.left - mRect.left);
        const hasGutter = cardLeft >= 20;
        const gutterX = Math.max(10, cardLeft - 18);
        const termY = Math.max(midGapY + 80, h - 18);
        const spineD = `M ${busSplitX} ${midGapY} H ${gutterX} V ${termY}`;

        const stubs = [];
        if (hasGutter) {
            for (const nodeEl of circuitNodes) {
                const key = nodeEl.getAttribute("data-circuit-node");
                if (!key || key === "pwc" || key === leadSecondKey) continue;
                const nRect = nodeEl.getBoundingClientRect();
                const nodeLeft = Math.round(nRect.left - mRect.left);
                const tapY = Math.round(nRect.top - mRect.top + Math.min(42, Math.max(24, nRect.height * 0.14)));
                let d;
                if (key === "maze") {
                    const stepX = Math.round(gutterX + (nodeLeft - gutterX) * 0.45);
                    d = `M ${gutterX} ${tapY - 12} H ${stepX} V ${tapY} H ${nodeLeft}`;
                } else {
                    d = `M ${gutterX} ${tapY} H ${nodeLeft}`;
                }
                stubs.push({ key, d, tapY, viaY: key === "maze" ? tapY - 12 : tapY });
            }
        }

        const circuitKey = `${w}x${h}:${topEntryX}:${midGapY}:${gutterX}:${stubs.map((s) => `${s.key}@${s.tapY}`).join(",")}`;
        if (circuitKey === lastCircuitKey) return;
        lastCircuitKey = circuitKey;

        const stubSvg = stubs
            .map(
                ({ key, d, viaY }) =>
                    `<path class="circuit-branch" data-branch="${key}" d="${d}" />` +
                    `<rect class="circuit-via" data-via="${key}" x="${gutterX - 3.5}" y="${viaY - 3.5}" width="7" height="7" />`
            )
            .join("");

        const termSvg =
            `<g id="circuit-term" class="circuit-term">` +
            `<line x1="${gutterX - 11}" y1="${termY}" x2="${gutterX + 11}" y2="${termY}" />` +
            `<line x1="${gutterX - 7}" y1="${termY + 5}" x2="${gutterX + 7}" y2="${termY + 5}" />` +
            `<line x1="${gutterX - 3}" y1="${termY + 10}" x2="${gutterX + 3}" y2="${termY + 10}" />` +
            `</g>`;

        circuitSvg.setAttribute("preserveAspectRatio", "xMinYMin meet");
        circuitSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        circuitSvg.innerHTML =
            `<path class="circuit-track" d="${spineD}" />` +
            `<path id="circuit-spine-energy" class="circuit-energy" d="${spineD}" />` +
            `<path class="circuit-branch" data-branch="entry" d="M ${topEntryX} -28 V ${heroTopY}" />` +
            `<path class="circuit-branch" data-branch="pwc" d="${heroToPwc}" />` +
            `<path class="circuit-branch" data-branch="${leadSecondKey}" d="${heroToRoll}" />` +
            `<rect class="circuit-via" data-via="pwc" x="${busSplitX - 3.5}" y="${midGapY - 3.5}" width="7" height="7" />` +
            stubSvg +
            termSvg +
            `<circle id="circuit-head" class="circuit-head" cx="${busSplitX}" cy="${midGapY}" r="4" />`;

        spineEnergyEl = document.getElementById("circuit-spine-energy");
        circuitHeadEl = document.getElementById("circuit-head");
        circuitTermEl = document.getElementById("circuit-term");

        if (spineEnergyEl) {
            spineTotalLen = Math.ceil(spineEnergyEl.getTotalLength());
            spineEnergyEl.style.strokeDasharray = String(spineTotalLen);
            spineEnergyEl.style.strokeDashoffset = reducedMotionQuery.matches ? "0" : String(spineTotalLen);
        }

        circuitNodeMeta = [
            {
                key: "pwc",
                threshold: 0.02,
                viaEl: circuitSvg.querySelector('[data-via="pwc"]'),
                branchEl: circuitSvg.querySelector('[data-branch="pwc"]'),
                hovered: false,
            },
            {
                key: leadSecondKey,
                threshold: 0.02,
                viaEl: null,
                branchEl: circuitSvg.querySelector(`[data-branch="${leadSecondKey}"]`),
                hovered: false,
            },
            ...stubs.map(({ key, tapY }) => ({
                key,
                threshold: Math.max(0.05, Math.min(0.95, tapY / h)),
                viaEl: circuitSvg.querySelector(`[data-via="${key}"]`),
                branchEl: circuitSvg.querySelector(`[data-branch="${key}"]`),
                hovered: false,
            })),
        ];

        const docScrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        syncCircuitProgress(window.scrollY / docScrollable);
    };

    const scheduleCircuitRebuild = () => {
        if (circuitRafId) return;
        circuitRafId = window.requestAnimationFrame(() => {
            buildPageCircuit();
            if (hasGsap) ScrollTrigger.refresh();
        });
    };

    // Hover / focus highlight from any card to its SVG circuit branch & via node
    circuitNodes.forEach((nodeEl) => {
        const key = nodeEl.getAttribute("data-circuit-node");
        if (!key) return;

        const setCardHover = (active) => {
            if (!circuitSvg) return;
            const branch = circuitSvg.querySelector(`.circuit-branch[data-branch="${key}"]`);
            const via = circuitSvg.querySelector(`.circuit-via[data-via="${key}"]`);
            if (branch) branch.classList.toggle("is-hovered", active);
            if (via) via.classList.toggle("is-lit", active);

            const metaItem = circuitNodeMeta.find((item) => item.key === key);
            if (metaItem) metaItem.hovered = active;

            if (key === "pwc" || key === leadSecondKey) {
                const siblingKey = key === "pwc" ? leadSecondKey : "pwc";
                const siblingBranch = circuitSvg.querySelector(`.circuit-branch[data-branch="${siblingKey}"]`);
                if (siblingBranch) siblingBranch.classList.toggle("is-dimmed", active);
            }
        };

        nodeEl.addEventListener("mouseenter", () => setCardHover(true));
        nodeEl.addEventListener("mouseleave", (event) => {
            if (!nodeEl.contains(event.relatedTarget)) setCardHover(false);
        });
        nodeEl.addEventListener("focusin", () => setCardHover(true));
        nodeEl.addEventListener("focusout", (event) => {
            if (!nodeEl.contains(event.relatedTarget)) setCardHover(false);
        });
    });

    buildPageCircuit();
    window.addEventListener("resize", scheduleCircuitRebuild);
    window.addEventListener("load", scheduleCircuitRebuild);
    if (typeof mobileMedia.addEventListener === "function") {
        mobileMedia.addEventListener("change", scheduleCircuitRebuild);
    }
    if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", scheduleCircuitRebuild);
    }
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(scheduleCircuitRebuild);
    }
    if ("ResizeObserver" in window && mainEl && heroBox && pwcCard && rollingCard) {
        const circuitObserver = new ResizeObserver(scheduleCircuitRebuild);
        circuitObserver.observe(mainEl);
        circuitObserver.observe(heroBox);
        circuitObserver.observe(pwcCard);
        circuitObserver.observe(rollingCard);
    }

    // Bind full-page ScrollTrigger scrub (or lightweight native scroll fallback)
    if (hasGsap && !prefersReducedMotion && mainEl) {
        spineScrollTrigger = ScrollTrigger.create({
            trigger: mainEl,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.85,
            onUpdate: (self) => syncCircuitProgress(self.progress),
        });
    } else {
        const updateStaticProgress = () => {
            const docScrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            syncCircuitProgress(window.scrollY / docScrollable);
        };
        updateStaticProgress();
        window.addEventListener("scroll", () => window.requestAnimationFrame(updateStaticProgress), { passive: true });
    }

    // Build-from-nothing Intro Sequence (first visit per session, plus header Boot replay)
    const splitHeroWords = (el) => {
        if (!el || el.dataset.wordsSplit === "true") return;
        const text = (el.textContent || "").trim();
        const words = text.split(/\s+/);
        el.setAttribute("aria-label", text);
        el.textContent = "";
        words.forEach((word, i) => {
            const mask = document.createElement("span");
            mask.className = "motion-word-mask";
            mask.setAttribute("aria-hidden", "true");
            const inner = document.createElement("span");
            inner.className = "motion-word";
            inner.textContent = word;
            mask.appendChild(inner);
            el.appendChild(mask);
            if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
        });
        el.dataset.wordsSplit = "true";
    };

    let activeIntroTl = null;
    const playIntroTimeline = (force = false) => {
        if (!hasGsap || prefersReducedMotion) return;

        let alreadySeen = false;
        try {
            alreadySeen = sessionStorage.getItem("ar-intro-seen") === "1";
        } catch {
            alreadySeen = false;
        }

        if (!force && (alreadySeen || window.scrollY >= 80)) {
            return;
        }

        try {
            sessionStorage.setItem("ar-intro-seen", "1");
        } catch {
            // Ignore storage restrictions
        }

        if (activeIntroTl) {
            activeIntroTl.kill();
            activeIntroTl = null;
        }

        const heroTitle = document.querySelector(".hero-title");
        splitHeroWords(heroTitle);

        const navItems = gsap.utils.toArray(".bus-nav-link");
        const heroWords = gsap.utils.toArray(".hero-title .motion-word");
        const heroSub = document.querySelector(".hero-subtitle");
        const heroLead = document.querySelector(".hero-lead");
        const heroBtns = gsap.utils.toArray("#hero .action-btn");
        const heroPins = gsap.utils.toArray("#hero-frame .pin-node");
        const corners = gsap.utils.toArray(".portrait-corner");
        const profileImg = document.querySelector(".profile-img");
        const leadCards = gsap.utils.toArray(".lead-experience-grid .experience-card");
        const leadBadges = gsap.utils.toArray(".lead-experience-grid .gold-badge");
        const entryBranch = circuitSvg ? circuitSvg.querySelector('[data-branch="entry"]') : null;
        const pwcBranch = circuitSvg ? circuitSvg.querySelector('[data-branch="pwc"]') : null;
        const rollBranch = circuitSvg ? circuitSvg.querySelector(`[data-branch="${leadSecondKey}"]`) : null;

        const wirePrep = [];
        [entryBranch, pwcBranch, rollBranch].forEach((path) => {
            if (!path) return;
            const len = Math.ceil(path.getTotalLength());
            path.style.strokeDasharray = String(len);
            path.style.strokeDashoffset = String(len);
            wirePrep.push(path);
        });

        const clearTargets = [
            heroBox,
            profileImg,
            heroSub,
            heroLead,
            ...navItems,
            ...heroWords,
            ...heroBtns,
            ...heroPins,
            ...corners,
            ...leadCards,
            ...leadBadges,
        ].filter(Boolean);

        const tl = gsap.timeline({
            onComplete: () => {
                wirePrep.forEach((p) => {
                    p.style.strokeDasharray = "";
                    p.style.strokeDashoffset = "";
                });
                gsap.set(clearTargets, { clearProps: "clipPath,transform,opacity,borderColor,backgroundColor" });
                activeIntroTl = null;
                ScrollTrigger.refresh();
            },
        });
        activeIntroTl = tl;

        const skipIntro = () => {
            if (activeIntroTl && activeIntroTl.isActive()) {
                activeIntroTl.progress(1);
            }
        };
        const skipEvents = ["wheel", "touchstart", "pointerdown"];
        const onEsc = (e) => {
            if (e.key === "Escape") skipIntro();
        };
        skipEvents.forEach((evt) => window.addEventListener(evt, skipIntro, { once: true, passive: true }));
        window.addEventListener("keydown", onEsc, { once: true });

        runBusIdCipher();

        tl.from(navItems, { y: -8, opacity: 0, duration: 0.32, stagger: 0.04, ease: "power3.out" }, 0);

        if (entryBranch) {
            tl.to(entryBranch, { strokeDashoffset: 0, duration: 0.36, ease: "power2.out" }, 0.05);
        }

        if (heroBox) {
            tl.fromTo(
                heroBox,
                { clipPath: "inset(0 0 100% 0)" },
                { clipPath: "inset(0 0 0% 0)", duration: 0.56, ease: "power4.out" },
                0.18
            );
        }

        if (heroPins.length > 0) {
            tl.from(
                heroPins,
                { scale: 0, backgroundColor: "#FFD700", borderColor: "#FFD700", duration: 0.38, stagger: 0.04, ease: "power3.out" },
                0.24
            );
        }

        if (corners.length === 4) {
            const offsets = [
                { x: -12, y: -12 },
                { x: 12, y: -12 },
                { x: -12, y: 12 },
                { x: 12, y: 12 },
            ];
            corners.forEach((corner, i) => {
                tl.from(corner, { x: offsets[i].x, y: offsets[i].y, borderColor: "#FFD700", duration: 0.48, ease: "power4.out" }, 0.3);
            });
        }

        if (profileImg) {
            tl.fromTo(
                profileImg,
                { clipPath: "inset(14% 14% 14% 14%)", scale: 1.08 },
                { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.65, ease: "power4.out" },
                0.32
            );
        }

        if (heroWords.length > 0) {
            tl.from(heroWords, { yPercent: 115, duration: 0.65, stagger: 0.08, ease: "power4.out" }, 0.38);
        }

        if (heroSub) {
            tl.fromTo(
                heroSub,
                { clipPath: "inset(0 100% 0 0)", x: -8 },
                { clipPath: "inset(0 0 0% 0)", x: 0, duration: 0.45, ease: "power4.out" },
                0.52
            );
        }

        if (heroLead) {
            tl.from(heroLead, { y: 12, opacity: 0, duration: 0.48, ease: "power3.out" }, 0.62);
        }

        if (heroBtns.length > 0) {
            tl.from(heroBtns, { y: 10, opacity: 0, duration: 0.38, stagger: 0.045, ease: "power3.out" }, 0.72);
        }

        if (pwcBranch || rollBranch) {
            tl.to([pwcBranch, rollBranch].filter(Boolean), { strokeDashoffset: 0, duration: 0.45, stagger: 0.08, ease: "power2.out" }, 0.86);
        }

        if (leadCards.length > 0) {
            tl.from(leadCards, { y: 26, opacity: 0, duration: 0.62, stagger: 0.1, ease: "power4.out" }, 0.96);
        }

        if (leadBadges.length > 0) {
            tl.from(leadBadges, { y: 8, opacity: 0, duration: 0.36, stagger: 0.05, ease: "power3.out" }, 1.15);
        }
    };

    if (replayIntroBtn) {
        replayIntroBtn.addEventListener("click", () => {
            if (lenis) {
                lenis.scrollTo(0, { immediate: true });
            } else {
                window.scrollTo(0, 0);
            }
            buildPageCircuit();
            if (!prefersReducedMotion && hasGsap) {
                playIntroTimeline(true);
            } else {
                runBusIdCipher();
            }
        });
    }

    // Context-aware ScrollTrigger choreography & subtle parallax
    const initContextChoreography = () => {
        if (!hasGsap || prefersReducedMotion) return;

        // Secondary Experience cards (Nergica, PolyAI)
        gsap.utils.toArray("#experience .section-stack .experience-card").forEach((card) => {
            const bullets = card.querySelectorAll(".bullet-list > li");
            const media = card.querySelector(".media-panel");
            const tl = gsap.timeline({
                scrollTrigger: { trigger: card, start: "top 86%", once: true, fastScrollEnd: true },
                onComplete: () => gsap.set([card, ...bullets, media].filter(Boolean), { clearProps: "clipPath,transform,opacity" }),
            });
            tl.from(card, { y: 26, opacity: 0, duration: 0.72, ease: "power4.out" }, 0);
            if (bullets.length > 0) {
                tl.from(bullets, { x: -10, opacity: 0, duration: 0.42, stagger: 0.035, ease: "power3.out" }, 0.14);
            }
            if (media) {
                tl.fromTo(media, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0% 0 0% 0)", duration: 0.68, ease: "power4.out" }, 0.1);
            }
        });

        // Bio two-column narrative
        const bioCols = gsap.utils.toArray("#bio .bio-panel-grid > div");
        if (bioCols.length > 0) {
            gsap.from(bioCols, {
                y: 22,
                opacity: 0,
                duration: 0.68,
                stagger: 0.12,
                ease: "power4.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: "#bio", start: "top 85%", once: true, fastScrollEnd: true },
            });
        }

        // Skills Matrix hardware-register row sweep
        const skillRows = gsap.utils.toArray("#skills-matrix .skills-group");
        if (skillRows.length > 0) {
            const tl = gsap.timeline({
                scrollTrigger: { trigger: "#skills-matrix", start: "top 84%", once: true, fastScrollEnd: true },
                onComplete: () => gsap.set(skillRows, { clearProps: "transform,opacity" }),
            });
            tl.from(skillRows, { x: -16, opacity: 0, duration: 0.5, stagger: 0.07, ease: "power3.out" });
        }

        // Section heading underline sweep
        gsap.utils.toArray(".section-heading").forEach((heading) => {
            gsap.fromTo(
                heading,
                { "--heading-line": 0 },
                {
                    "--heading-line": 1,
                    duration: 0.65,
                    ease: "power4.out",
                    scrollTrigger: { trigger: heading, start: "top 88%", once: true, fastScrollEnd: true },
                }
            );
        });

        // Projects cards
        gsap.utils.toArray("#projects .experience-card").forEach((card) => {
            const pins = card.querySelectorAll(".pin-node");
            const media = card.querySelector(".media-panel");
            const tl = gsap.timeline({
                scrollTrigger: { trigger: card, start: "top 86%", once: true, fastScrollEnd: true },
                onComplete: () => gsap.set([card, ...pins, media].filter(Boolean), { clearProps: "clipPath,transform,opacity,backgroundColor,borderColor" }),
            });
            tl.from(card, { y: 28, opacity: 0, duration: 0.72, ease: "power4.out" }, 0);
            if (pins.length > 0) {
                tl.from(pins, { backgroundColor: "#FFD700", borderColor: "#FFD700", scale: 1.3, duration: 0.45, stagger: 0.04 }, 0.12);
            }
            if (media) {
                tl.fromTo(media, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0% 0 0% 0)", duration: 0.7, ease: "power4.out" }, 0.12);
            }
        });

        // Education cards & coursework stagger
        gsap.utils.toArray("#education .experience-card").forEach((card) => {
            const courses = card.querySelectorAll(".course-list > li");
            const tl = gsap.timeline({
                scrollTrigger: { trigger: card, start: "top 86%", once: true, fastScrollEnd: true },
                onComplete: () => gsap.set([card, ...courses].filter(Boolean), { clearProps: "transform,opacity" }),
            });
            tl.from(card, { y: 24, opacity: 0, duration: 0.68, ease: "power4.out" }, 0);
            if (courses.length > 0) {
                tl.from(courses, { y: 10, opacity: 0, duration: 0.38, stagger: 0.04, ease: "power3.out" }, 0.16);
            }
        });

        // Interests: Photography 2x2 contact-sheet shutter reveal
        const photoGrid = document.querySelector(".photography-grid");
        const photoButtons = gsap.utils.toArray(".photography-grid .photo-thumb-btn");
        if (photoGrid && photoButtons.length > 0) {
            const tl = gsap.timeline({
                scrollTrigger: { trigger: photoGrid, start: "top 86%", once: true, fastScrollEnd: true },
                onComplete: () => gsap.set(photoButtons, { clearProps: "clipPath,opacity" }),
            });
            tl.fromTo(
                photoButtons,
                { clipPath: "inset(14% 14% 14% 14%)", opacity: 0.7 },
                { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.72, stagger: 0.08, ease: "power4.out" }
            );
        }

        // Contact footer settle
        const contactEl = document.getElementById("contact");
        const footerItems = gsap.utils.toArray("#contact .footer-heading, #contact .contact-link, #contact .social-grid .action-btn");
        if (contactEl && footerItems.length > 0) {
            const tl = gsap.timeline({
                scrollTrigger: { trigger: contactEl, start: "top 90%", once: true, fastScrollEnd: true },
                onComplete: () => gsap.set(footerItems, { clearProps: "transform,opacity" }),
            });
            tl.from(footerItems, { y: 18, opacity: 0, duration: 0.56, stagger: 0.06, ease: "power3.out" });
        }

        // Keep card visuals locked cleanly in-frame without compounding GSAP scroll transforms against CSS hover transitions
    };

    // Velocity-scaled reverse-fade reveal across static blue PCB wires when sticky media panels hit top/bottom barriers
    const initMediaBarrierRipples = () => {
        if (prefersReducedMotion) return;

        const svgNS = "http://www.w3.org/2000/svg";
        let uidCounter = 0;

        const createEl = (tag, attrs) => {
            const el = document.createElementNS(svgNS, tag);
            for (const [k, v] of Object.entries(attrs)) {
                el.setAttribute(k, String(v));
            }
            return el;
        };

        const panels = Array.from(document.querySelectorAll(".card-main-split > .media-panel"))
            .map((media) => {
                const split = media.parentElement;
                const card = media.closest(".experience-card");
                if (!split || !card) return null;

                const svg = createEl("svg", { class: "media-barrier-wires", "aria-hidden": "true" });
                const defs = createEl("defs", {});
                svg.appendChild(defs);
                card.appendChild(svg);

                const idBase = `barrier-${++uidCounter}`;
                const buildZone = (zoneName) => {
                    const gradId = `${idBase}-${zoneName}-grad`;
                    const maskId = `${idBase}-${zoneName}-mask`;

                    const grad = createEl("linearGradient", {
                        id: gradId,
                        x1: "0%",
                        y1: "0%",
                        x2: "0%",
                        y2: "100%",
                    });
                    grad.appendChild(createEl("stop", { offset: "0%", "stop-color": "#ffffff", "stop-opacity": "0" }));
                    grad.appendChild(createEl("stop", { offset: "35%", "stop-color": "#ffffff", "stop-opacity": "0.95" }));
                    grad.appendChild(createEl("stop", { offset: "65%", "stop-color": "#ffffff", "stop-opacity": "0.95" }));
                    grad.appendChild(createEl("stop", { offset: "100%", "stop-color": "#ffffff", "stop-opacity": "0" }));
                    defs.appendChild(grad);

                    const mask = createEl("mask", {
                        id: maskId,
                        maskUnits: "userSpaceOnUse",
                    });
                    const maskRect = createEl("rect", {
                        x: "0",
                        y: "0",
                        width: "1",
                        height: "1",
                        fill: `url(#${gradId})`,
                        opacity: "0",
                    });
                    mask.appendChild(maskRect);
                    defs.appendChild(mask);

                    const wireGroup = createEl("g", { mask: `url(#${maskId})` });
                    svg.appendChild(wireGroup);

                    return {
                        maskRect,
                        wireGroup,
                        activeAnim: null,
                        edgeY: 0,
                        maxDist: 0,
                        lastImpactAt: 0,
                        seed: Math.floor(Math.random() * 2147483647) || 1,
                    };
                };

                return {
                    media,
                    split,
                    card,
                    svg,
                    topZone: buildZone("top"),
                    bottomZone: buildZone("bottom"),
                    prevRelTop: null,
                    prevZone: null,
                    prevTime: performance.now(),
                    smoothVel: 0,
                    lastImpactAt: 0,
                };
            })
            .filter(Boolean);

        if (panels.length === 0) return;

        // Build static connected orthogonal PCB wires in the top and bottom barrier zones of each card
        const rebuildPanelWires = (state) => {
            const cardRect = state.card.getBoundingClientRect();
            const splitRect = state.split.getBoundingClientRect();
            const mediaRect = state.media.getBoundingClientRect();

            const w = cardRect.width;
            const h = cardRect.height;
            state.svg.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);

            const left = mediaRect.left - cardRect.left;
            const mw = mediaRect.width;
            const splitTopInCard = splitRect.top - cardRect.top;
            const splitBottomInCard = splitRect.bottom - cardRect.top;

            const makeRng = (seed) => {
                let s = seed % 2147483647;
                if (s <= 0) s += 2147483646;
                return () => {
                    s = (s * 16807) % 2147483647;
                    return (s - 1) / 2147483646;
                };
            };

            const populateZone = (zoneObj, isBottom) => {
                zoneObj.wireGroup.replaceChildren();

                const edgeY = isBottom ? splitBottomInCard - 1 : splitTopInCard;
                const boundY = isBottom ? h - 2 : 2;
                const rawDist = isBottom ? boundY - edgeY : edgeY - boundY;
                const maxDist = Math.max(12, rawDist);
                const dir = isBottom ? 1 : -1;

                zoneObj.edgeY = edgeY;
                zoneObj.maxDist = maxDist;

                const rng = makeRng(zoneObj.seed);
                const randRange = (min, max) => min + rng() * (max - min);

                const paths = [`M ${left.toFixed(1)} ${edgeY.toFixed(1)} H ${(left + mw).toFixed(1)}`];
                const vias = [];

                const count = 3 + Math.floor(rng() * 3); // 3 to 5 branches per zone
                const anchors = [];
                for (let i = 0; i < count; i++) {
                    const slotStart = (i + 0.15) / count;
                    const slotEnd = (i + 0.85) / count;
                    anchors.push(left + mw * randRange(slotStart, slotEnd));
                }

                const branchEnds = [];
                for (let i = 0; i < anchors.length; i++) {
                    const x0 = anchors[i];
                    const d1 = maxDist * randRange(0.24, 0.52);
                    const d2 = maxDist * randRange(0.58, 0.94);
                    const jog = (rng() < 0.5 ? -1 : 1) * randRange(10, 26);
                    const y1 = edgeY + dir * d1;
                    const y2 = edgeY + dir * d2;

                    if (rng() < 0.55) {
                        // 45-degree PCB chamfer bend
                        const diagY = y1 + dir * Math.min(Math.abs(jog) * 0.45, maxDist - d1);
                        const xEnd = x0 + jog;
                        paths.push(
                            `M ${x0.toFixed(1)} ${edgeY.toFixed(1)} V ${y1.toFixed(1)} L ${xEnd.toFixed(1)} ${diagY.toFixed(1)} V ${y2.toFixed(1)}`
                        );
                        vias.push([x0, y1], [xEnd, y2]);
                        branchEnds.push({ x: xEnd, y: y2, yMid: diagY });
                    } else {
                        // 90-degree orthogonal jog
                        const xEnd = x0 + jog;
                        paths.push(
                            `M ${x0.toFixed(1)} ${edgeY.toFixed(1)} V ${y1.toFixed(1)} H ${xEnd.toFixed(1)} V ${y2.toFixed(1)}`
                        );
                        vias.push([x0, y1], [xEnd, y2]);
                        branchEnds.push({ x: xEnd, y: y2, yMid: y1 });
                    }
                }

                // Connect 1-2 random neighboring branches horizontally like a bus
                for (let i = 0; i < branchEnds.length - 1; i++) {
                    if (rng() < 0.6) {
                        const a = branchEnds[i];
                        const b = branchEnds[i + 1];
                        const bridgeY = rng() < 0.5 ? a.yMid : b.y;
                        paths.push(`M ${a.x.toFixed(1)} ${bridgeY.toFixed(1)} H ${b.x.toFixed(1)}`);
                        vias.push([a.x, bridgeY], [b.x, bridgeY]);
                    }
                }

                for (const d of paths) {
                    zoneObj.wireGroup.appendChild(createEl("path", { d, class: "media-barrier-wire" }));
                }

                for (const [vx, vy] of vias) {
                    zoneObj.wireGroup.appendChild(
                        createEl("rect", {
                            x: (vx - 2.5).toFixed(1),
                            y: (vy - 2.5).toFixed(1),
                            width: "5",
                            height: "5",
                            class: "media-barrier-via",
                        })
                    );
                }

                zoneObj.maskRect.setAttribute("x", String((left - 28).toFixed(1)));
                zoneObj.maskRect.setAttribute("width", String((mw + 56).toFixed(1)));
            };

            populateZone(state.topZone, false);
            populateZone(state.bottomZone, true);
        };

        const rebuildAllWires = () => {
            for (const state of panels) {
                rebuildPanelWires(state);
            }
        };

        // Pass a soft transparency-removing fade band over the static blue wires
        const triggerRevealWave = (state, zone, impactVel) => {
            const isBottom = zone === "bottom";
            const zoneObj = isBottom ? state.bottomZone : state.topZone;
            if (!zoneObj || zoneObj.maxDist <= 0) return;

            if (zoneObj.activeAnim) {
                zoneObj.activeAnim.cancel();
            }

            const intensity = Math.min(1, Math.max(0.24, (impactVel - 45) / 1400));
            const travel = zoneObj.maxDist * intensity;
            const bandH = Math.max(26, zoneObj.maxDist * 0.72);
            const startY = isBottom ? zoneObj.edgeY - bandH * 0.6 : zoneObj.edgeY - bandH * 0.4;
            const shiftY = (isBottom ? 1 : -1) * (travel + bandH * 0.35);

            zoneObj.maskRect.setAttribute("y", startY.toFixed(1));
            zoneObj.maskRect.setAttribute("height", bandH.toFixed(1));

            const duration = Math.round(1450 + intensity * 750);
            const anim = zoneObj.maskRect.animate(
                [
                    { transform: "translateY(0px)", opacity: 0 },
                    { opacity: 1, offset: 0.16 },
                    { opacity: 0.9, offset: 0.62 },
                    { transform: `translateY(${shiftY.toFixed(1)}px)`, opacity: 0 },
                ],
                {
                    duration,
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                    fill: "forwards",
                }
            );
            zoneObj.activeAnim = anim;
            anim.onfinish = () => {
                if (zoneObj.activeAnim === anim) zoneObj.activeAnim = null;
            };
        };

        let rafPending = false;
        const checkPanels = () => {
            rafPending = false;
            const now = performance.now();

            for (const state of panels) {
                if (getComputedStyle(state.media).position !== "sticky") {
                    state.prevRelTop = null;
                    state.prevZone = null;
                    state.smoothVel = 0;
                    continue;
                }

                const splitRect = state.split.getBoundingClientRect();
                const mediaRect = state.media.getBoundingClientRect();
                const maxRelTop = Math.max(0, splitRect.height - mediaRect.height);

                if (maxRelTop < 12) {
                    state.prevRelTop = null;
                    state.prevZone = null;
                    state.smoothVel = 0;
                    continue;
                }

                const relTop = mediaRect.top - splitRect.top;
                const zone = relTop <= 1.5 ? "top" : relTop >= maxRelTop - 1.5 ? "bottom" : "middle";

                if (state.prevRelTop !== null) {
                    const dt = Math.max(8, now - state.prevTime);
                    const vel = Math.abs(relTop - state.prevRelTop) / (dt / 1000);

                    if (zone === "middle") {
                        state.smoothVel = state.smoothVel * 0.55 + vel * 0.45;
                    } else if (state.prevZone === "middle") {
                        const impactVel = Math.max(vel, state.smoothVel);
                        const zoneObj = zone === "bottom" ? state.bottomZone : state.topZone;
                        if (impactVel > 45 && now - zoneObj.lastImpactAt > 220) {
                            triggerRevealWave(state, zone, impactVel);
                            zoneObj.lastImpactAt = now;
                        }
                        state.smoothVel = 0;
                    }
                }

                state.prevRelTop = relTop;
                state.prevZone = zone;
                state.prevTime = now;
            }
        };

        const scheduleCheck = () => {
            if (rafPending) return;
            rafPending = true;
            window.requestAnimationFrame(checkPanels);
        };

        rebuildAllWires();
        if (lenis) {
            lenis.on("scroll", scheduleCheck);
        }
        window.addEventListener("scroll", scheduleCheck, { passive: true });
        window.addEventListener("resize", () => {
            rebuildAllWires();
            scheduleCheck();
        }, { passive: true });
        window.addEventListener("load", rebuildAllWires);
        checkPanels();
    };

    // Pause Music equalizer when offscreen
    const musicEq = document.querySelector(".music-eq");
    if (musicEq && "IntersectionObserver" in window) {
        const eqObserver = new IntersectionObserver(
            (entries) => {
                musicEq.classList.toggle("is-offscreen", !entries[0].isIntersecting);
            },
            { threshold: 0.01 }
        );
        eqObserver.observe(musicEq);
    }

    // Micro-interactions: Magnetic controls, Skill Matrix cross-highlight, Coordinate reticle
    const initMicroInteractions = () => {
        // Skills matrix cross-card chip matching (works on hover & focus across devices)
        const allChips = Array.from(document.querySelectorAll(".skill-chip"));
        const matrixChips = Array.from(document.querySelectorAll("#skills-matrix .skill-chip"));
        const setMatchedSkill = (skillName) => {
            const target = skillName ? skillName.trim().toLowerCase() : "";
            allChips.forEach((chip) => {
                const match = Boolean(target) && chip.textContent.trim().toLowerCase() === target;
                chip.classList.toggle("is-matched", match);
            });
        };

        matrixChips.forEach((chip) => {
            chip.addEventListener("mouseenter", () => setMatchedSkill(chip.textContent));
            chip.addEventListener("mouseleave", () => setMatchedSkill(""));
        });

        if (!hasGsap || prefersReducedMotion || isTouch) return;

        // Magnetic buttons/links
        gsap.utils.toArray("[data-magnetic]").forEach((el) => {
            const strength = Number(el.getAttribute("data-magnetic") || 0.14);
            const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

            el.addEventListener("pointermove", (event) => {
                const rect = el.getBoundingClientRect();
                const dx = Math.max(-6, Math.min(6, (event.clientX - rect.left - rect.width / 2) * strength));
                const dy = Math.max(-6, Math.min(6, (event.clientY - rect.top - rect.height / 2) * strength));
                xTo(dx);
                yTo(dy);
            });

            el.addEventListener("pointerleave", () => {
                xTo(0);
                yTo(0);
            });
        });

        // Portrait image stays static in its viewfinder (no mouse-follow movement)

        // Desktop coordinate reticle cursor
        const cursorEl = document.getElementById("schematic-cursor");
        const cursorLabel = cursorEl ? cursorEl.querySelector(".schematic-cursor-label") : null;
        if (cursorEl && cursorLabel) {
            const cxTo = gsap.quickTo(cursorEl, "x", { duration: 0.22, ease: "power3.out" });
            const cyTo = gsap.quickTo(cursorEl, "y", { duration: 0.22, ease: "power3.out" });
            let cursorVisible = false;

            document.addEventListener("pointermove", (event) => {
                if (!cursorVisible) {
                    cursorVisible = true;
                    gsap.to(cursorEl, { opacity: 1, duration: 0.2 });
                }
                cxTo(event.clientX);
                cyTo(event.clientY);

                const interactive = event.target.closest("[data-cursor-label], a, button, summary");
                if (interactive) {
                    const labelText = interactive.getAttribute("data-cursor-label") || "";
                    cursorEl.classList.add("is-active");
                    if (labelText) {
                        cursorLabel.textContent = labelText;
                        cursorEl.classList.add("has-label");
                    } else {
                        cursorLabel.textContent = "";
                        cursorEl.classList.remove("has-label");
                    }
                } else {
                    cursorEl.classList.remove("is-active", "has-label");
                    cursorLabel.textContent = "";
                }
            });

            document.addEventListener("mouseleave", () => {
                cursorVisible = false;
                gsap.to(cursorEl, { opacity: 0, duration: 0.16 });
            });
        }
    };

    // Multi-plane parallax circuit depth backdrop + traveling gold square signal packets
    const initDepthParallax = () => {
        const stage = document.getElementById("circuit-depth-stage");
        if (!stage || prefersReducedMotion) return;

        const layers = [
            { el: stage.querySelector('[data-depth-layer="far"]'), factor: 0.35 },
            { el: stage.querySelector('[data-depth-layer="mid"]'), factor: 0.80 },
            { el: stage.querySelector('[data-depth-layer="near"]'), factor: 1.40 },
        ].filter((item) => Boolean(item.el));

        // Differential scroll-driven parallax across the 3 depth planes (far slowest -> near fastest)
        if (hasGsap && mainEl && !isTouch) {
            layers.forEach(({ el, factor }) => {
                gsap.fromTo(
                    el,
                    { y: 0 },
                    {
                        y: () => -Math.round(window.innerHeight * factor),
                        ease: "none",
                        scrollTrigger: {
                            trigger: mainEl,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.0,
                            invalidateOnRefresh: true,
                        },
                    }
                );
            });
        }

        // Spawn traveling gold square signal packets along orthogonal traces
        const svgNS = "http://www.w3.org/2000/svg";
        const tierConfig = {
            far: { size: 4.5, speed: 0.022, trailGap: 18, baseOpacity: 0.38 },
            mid: { size: 6, speed: 0.036, trailGap: 20, baseOpacity: 0.72 },
            near: { size: 7.5, speed: 0.054, trailGap: 22, baseOpacity: 0.96 },
        };

        const packets = [];
        const packetPaths = Array.from(stage.querySelectorAll("[data-packet-path]"));
        packetPaths.forEach((pathEl, index) => {
            const tier = pathEl.getAttribute("data-packet-path") || "mid";
            const cfg = tierConfig[tier] || tierConfig.mid;
            const totalLen = pathEl.getTotalLength();
            if (!totalLen || totalLen < 40) return;

            const svgParent = pathEl.closest("svg");
            if (!svgParent) return;

            const group = document.createElementNS(svgNS, "g");
            group.setAttribute("aria-hidden", "true");

            const makeSquare = (size, cls, opacity) => {
                const rect = document.createElementNS(svgNS, "rect");
                rect.setAttribute("width", String(size));
                rect.setAttribute("height", String(size));
                rect.setAttribute("x", String(-size / 2));
                rect.setAttribute("y", String(-size / 2));
                rect.setAttribute("class", cls);
                if (opacity !== null) rect.setAttribute("opacity", String(opacity));
                return rect;
            };

            const trail2 = makeSquare(Math.max(2.5, cfg.size - 2.5), "depth-packet-trail", (cfg.baseOpacity * 0.22).toFixed(2));
            const trail1 = makeSquare(Math.max(3, cfg.size - 1.5), "depth-packet-trail", (cfg.baseOpacity * 0.48).toFixed(2));
            const head = makeSquare(cfg.size, `depth-packet depth-packet--${tier}`, null);

            group.appendChild(trail2);
            group.appendChild(trail1);
            group.appendChild(head);
            svgParent.appendChild(group);

            packets.push({
                pathEl,
                totalLen,
                head,
                trail1,
                trail2,
                trailGap: cfg.trailGap,
                speed: cfg.speed * (index % 2 === 0 ? 1 : 0.86),
                direction: index % 3 === 1 ? -1 : 1,
                progress: (index * 0.23) % 1,
            });
        });

        if (packets.length === 0) return;

        let lastScrollY = window.scrollY;
        let scrollBoost = 0;
        let lastTs = performance.now();
        let rafId = 0;

        const positionSquare = (el, pathEl, dist, totalLen) => {
            const wrapped = ((dist % totalLen) + totalLen) % totalLen;
            const pt = pathEl.getPointAtLength(wrapped);
            el.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        };

        const tickPackets = (now) => {
            rafId = 0;
            if (document.hidden) return;

            const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
            lastTs = now;

            const currentScrollY = window.scrollY;
            const scrollDelta = Math.abs(currentScrollY - lastScrollY);
            lastScrollY = currentScrollY;

            const targetBoost = Math.min(2.6, scrollDelta * 0.045);
            scrollBoost += (targetBoost - scrollBoost) * Math.min(1, dt * 8);

            for (const p of packets) {
                p.progress = (p.progress + dt * p.speed * (1 + scrollBoost) * p.direction + 1) % 1;
                const headDist = p.progress * p.totalLen;
                positionSquare(p.head, p.pathEl, headDist, p.totalLen);
                positionSquare(p.trail1, p.pathEl, headDist - p.trailGap * p.direction, p.totalLen);
                positionSquare(p.trail2, p.pathEl, headDist - p.trailGap * 2 * p.direction, p.totalLen);
            }

            rafId = window.requestAnimationFrame(tickPackets);
        };

        const startPackets = () => {
            if (rafId || document.hidden) return;
            lastTs = performance.now();
            rafId = window.requestAnimationFrame(tickPackets);
        };

        const stopPackets = () => {
            if (!rafId) return;
            window.cancelAnimationFrame(rafId);
            rafId = 0;
        };

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                stopPackets();
            } else {
                startPackets();
            }
        });

        startPackets();
    };

    playIntroTimeline(false);
    initContextChoreography();
    initMediaBarrierRipples();
    initDepthParallax();
    initMicroInteractions();
    if (hasGsap) {
        window.addEventListener("load", () => ScrollTrigger.refresh());
    }

    // Lazy-render expandable Mermaid diagrams only when opened so SVG sizing is accurate
    let mermaidInitialized = false;
    const getCssToken = (name, fallback) => {
        const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        return value || fallback;
    };

    const ensureMermaid = () => {
        if (window.mermaid) {
            if (!mermaidInitialized) {
                const ground = getCssToken("--ground", "#0B0E11");
                const surface = getCssToken("--surface", "#14191F");
                const surfaceRaised = getCssToken("--surface-raised", "#1A2028");
                const ink = getCssToken("--ink", "#E6ECEF");
                const cyan = getCssToken("--cyan", "#00BCD4");

                window.mermaid.initialize({
                    startOnLoad: false,
                    theme: "base",
                    themeVariables: {
                        darkMode: true,
                        background: ground,
                        primaryColor: surface,
                        primaryTextColor: ink,
                        primaryBorderColor: cyan,
                        lineColor: cyan,
                        secondaryColor: surfaceRaised,
                        tertiaryColor: ground,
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
        if (!details.open || details.dataset.mermaidRendered || details.dataset.mermaidLoading === "true") return;
        const wrap = details.querySelector(".mermaid-wrap");
        const source = details.querySelector(".mermaid-source");
        if (!wrap || !source) return;
        const code = source.textContent.trim();
        if (!code) return;

        details.dataset.mermaidLoading = "true";
        let status = wrap.querySelector(".mermaid-status");
        if (!status) {
            status = document.createElement("p");
            status.className = "mermaid-status";
            wrap.prepend(status);
        }
        status.textContent = "Rendering ER diagram...";

        try {
            const mermaid = await ensureMermaid();
            const { svg } = await mermaid.render(`mermaid-diagram-${idx}`, code);
            wrap.innerHTML = "";

            const toolbar = document.createElement("div");
            toolbar.className = "mermaid-toolbar";
            const zoomBtn = document.createElement("button");
            zoomBtn.type = "button";
            zoomBtn.className = "action-btn";
            zoomBtn.textContent = "Zoom Diagram";
            zoomBtn.setAttribute("data-cursor-label", "ZOOM");
            toolbar.appendChild(zoomBtn);

            const triggerBtn = document.createElement("button");
            triggerBtn.type = "button";
            triggerBtn.className = "mermaid-zoom-trigger";
            triggerBtn.setAttribute("aria-label", "Open Database Schema ER diagram in zoomable view");
            triggerBtn.setAttribute("data-cursor-label", "ZOOM");
            triggerBtn.innerHTML = svg;

            const renderedSvg = triggerBtn.querySelector("svg");
            const modalTitle = "CodeML 2026 Database Schema (ER Diagram — 8 Tables)";
            zoomBtn.addEventListener("click", () => openDiagramModal(renderedSvg, modalTitle, zoomBtn));
            triggerBtn.addEventListener("click", () => openDiagramModal(renderedSvg, modalTitle, triggerBtn));

            wrap.appendChild(toolbar);
            wrap.appendChild(triggerBtn);
            details.dataset.mermaidRendered = "true";
            scheduleCircuitRebuild();
        } catch (err) {
            console.error("Mermaid render failed:", err);
            status.textContent = "Diagram renderer unavailable offline — showing schema source below.";
        } finally {
            delete details.dataset.mermaidLoading;
        }
    };

    document.querySelectorAll("details").forEach((details) => {
        details.addEventListener("toggle", scheduleCircuitRebuild);
    });

    document.querySelectorAll("details[data-mermaid-diagram]").forEach((details, idx) => {
        if (details.open) {
            renderMermaidDetails(details, idx);
        }
        details.addEventListener("toggle", () => {
            renderMermaidDetails(details, idx);
        });
    });
});
