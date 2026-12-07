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

    const drawWires = () => {
        if (!stage || !wireSvg || !heroBox || !pwcCard || !rollingCard) return;
        if (window.innerWidth <= 768) {
            wireSvg.innerHTML = "";
            return;
        }

        const sRect = stage.getBoundingClientRect();
        const hRect = heroBox.getBoundingClientRect();
        const pRect = pwcCard.getBoundingClientRect();
        const rRect = rollingCard.getBoundingClientRect();

        const w = Math.max(1, Math.round(sRect.width));
        const h = Math.max(1, Math.round(sRect.height));
        wireSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);

        const topEntryX = Math.round(hRect.left - sRect.left + hRect.width * 0.28);
        const heroTopY = Math.round(hRect.top - sRect.top);
        const heroBotY = Math.round(hRect.bottom - sRect.top);
        const busSplitX = Math.round(hRect.left - sRect.left + hRect.width * 0.5);
        const pwcTopY = Math.round(pRect.top - sRect.top);
        const pwcMidX = Math.round(pRect.left - sRect.left + pRect.width * 0.5);
        const rollTopY = Math.round(rRect.top - sRect.top);
        const rollMidX = Math.round(rRect.left - sRect.left + rRect.width * 0.5);

        const midGapY = Math.round(heroBotY + (pwcTopY - heroBotY) * 0.5);

        const paths = [
            `M ${topEntryX} -28 V ${heroTopY}`,
            `M ${busSplitX} ${heroBotY} V ${midGapY} H ${pwcMidX} V ${pwcTopY}`,
            `M ${busSplitX} ${midGapY} H ${rollMidX} V ${rollTopY}`,
        ];

        wireSvg.innerHTML = paths
            .map(
                (d) =>
                    `<path class="wire-trace" d="${d}" /><path class="wire-trace--pulse" d="${d}" />`
            )
            .join("");
    };

    drawWires();
    window.addEventListener("resize", () => window.requestAnimationFrame(drawWires));
});
