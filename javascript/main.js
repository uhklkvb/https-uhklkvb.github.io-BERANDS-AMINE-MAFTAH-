document.addEventListener("DOMContentLoaded", () => {
    try {
        const menuBtn = document.getElementById("menu__btn");
        const navLinks = document.getElementById("nav-links");
        const menuBtnIcon = menuBtn?.querySelector("i") ?? null;

        const setIcon = (open) => {
            if (!menuBtnIcon) return;
            try {
                if (open) {
                    if (typeof menuBtnIcon.classList.replace === "function") {
                        menuBtnIcon.classList.replace("ri-menu-line", "ri-close-line");
                    } else {
                        menuBtnIcon.classList.remove("ri-menu-line");
                        menuBtnIcon.classList.add("ri-close-line");
                    }
                    if (!menuBtnIcon.classList.contains("ri-close-line")) {
                        menuBtnIcon.classList.add("ri-close-line");
                    }
                } else {
                    if (typeof menuBtnIcon.classList.replace === "function") {
                        menuBtnIcon.classList.replace("ri-close-line", "ri-menu-line");
                    } else {
                        menuBtnIcon.classList.remove("ri-close-line");
                        menuBtnIcon.classList.add("ri-menu-line");
                    }
                    if (!menuBtnIcon.classList.contains("ri-menu-line")) {
                        menuBtnIcon.classList.add("ri-menu-line");
                    }
                }
            } catch (err) {
                console.error("Icon toggle failed:", err);
            }
        };

        if (menuBtn && navLinks) {
            menuBtn.addEventListener("click", () => {
                const isOpen = navLinks.classList.toggle("open");
                setIcon(isOpen);
            });

            navLinks.addEventListener("click", (e) => {
                const actionable = e.target.closest("a, button");
                if (actionable) {
                    navLinks.classList.remove("open");
                    setIcon(false);
                }
            });
        } else {
            console.warn("Menu elements not found in DOM.");
        }

        const scrollRevealOption = {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
        };

        if (typeof ScrollReveal === "function") {
            try {
                const sr = ScrollReveal();

                // Header
                sr.reveal(".header__image img", { ...scrollRevealOption, origin: "right" });
                sr.reveal(".header__content h1", { ...scrollRevealOption, delay: 500 });
                sr.reveal(".header__content p", { ...scrollRevealOption, delay: 1000 });
                sr.reveal(".header__btns", { ...scrollRevealOption, delay: 1500 });

                // Arrivals & sale
                sr.reveal(".arrival__card", { ...scrollRevealOption, interval: 500 });
                sr.reveal(".sale__image img", { ...scrollRevealOption, origin: "left" });
                sr.reveal(".sale__content h2", { ...scrollRevealOption, delay: 500 });
                sr.reveal(".sale__content p", { ...scrollRevealOption, delay: 1000 });
                sr.reveal(".sale__content h4", { ...scrollRevealOption, delay: 1000 });
                sr.reveal(".sale__btn", { ...scrollRevealOption, delay: 1000 });

                // Favourite section
                // sr.reveal(".favourite__card", { ...scrollRevealOption, origin: "right" });
                // sr.reveal(".favourite__image img", { ...scrollRevealOption, delay: 500 });
                // sr.reveal(".favourite__content h4", { ...scrollRevealOption, delay: 1000 });
                // sr.reveal(".favourite__content a", { ...scrollRevealOption, delay: 1500 });
                // sr.reveal(".favourite__content span", { ...scrollRevealOption, delay: 1500 });
            } catch (err) {
                console.error("ScrollReveal initialization failed:", err);
            }
        } else {
            console.warn("ScrollReveal library not loaded.");
        }

        const banner = document.querySelector(".banner__container");
        if (banner && !banner.dataset.cloned) {
            const originals = Array.from(banner.children);
            const count = originals.length;
            for (let i = 0; i < count; i++) {
                const item = originals[i];
                const duplicateNode = item.cloneNode(true);
                duplicateNode.setAttribute("aria-hidden", "true");
                banner.appendChild(duplicateNode);
            }
            banner.dataset.cloned = "true";
        } else if (!banner) {
            console.warn("Banner container not found.");
        }
    } catch (err) {
        console.error("Unexpected error in main.js:", err);
    }
});

