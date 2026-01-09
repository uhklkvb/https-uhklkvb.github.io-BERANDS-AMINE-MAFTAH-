document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menu__btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn?.querySelector("i") ?? null;

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            if (menuBtnIcon) {
                if (isOpen) {
                    menuBtnIcon.classList.replace("ri-menu-line", "ri-close-line");
                    if (!menuBtnIcon.classList.contains("ri-close-line")) {
                        menuBtnIcon.classList.add("ri-close-line");
                    }
                } else {
                    menuBtnIcon.classList.replace("ri-close-line", "ri-menu-line");
                    if (!menuBtnIcon.classList.contains("ri-menu-line")) {
                        menuBtnIcon.classList.add("ri-menu-line");
                    }
                }
            }
        });

        navLinks.addEventListener("click", (e) => {
            const actionable = e.target.closest("a, button");
            if (actionable) {
                navLinks.classList.remove("open");
                if (menuBtnIcon) {
                    menuBtnIcon.classList.replace("ri-close-line", "ri-menu-line");
                }
            }
        });
    } else {
        console.warn("Menu elements not found in DOM.");
    }
});