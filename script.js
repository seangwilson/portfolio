// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#primary-menu");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        // Sync aria-expanded state with menu visibility for assistive technologies
        const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!isExpanded));
        navMenu.classList.toggle("is-open");
    });

    // Collapse the mobile menu after selecting an in-page navigation link
    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navToggle.setAttribute("aria-expanded", "false");
            navMenu.classList.remove("is-open");
        });
    });
}