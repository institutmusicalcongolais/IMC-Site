document.addEventListener("DOMContentLoaded", function () {

// MENU MOBILE
const menuButton = document.querySelector(".menu-btn");
const mainMenu = document.querySelector(".main-menu");

if (menuButton && mainMenu) {
    menuButton.addEventListener("click", function () {
        mainMenu.classList.toggle("open");

        const isOpen = mainMenu.classList.contains("open");
        menuButton.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".main-menu a").forEach(function (link) {
        link.addEventListener("click", function () {
            mainMenu.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function (event) {
        if (
            !mainMenu.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            mainMenu.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
}

// ANIMATION DES SECTIONS AU DÉFILEMENT
const sections = document.querySelectorAll(
    ".cert-section, .cert-reminder"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });

} else {
    sections.forEach(function (section) {
        section.classList.add("visible");
    });
}

// APPARITION PROGRESSIVE DES CARTES
const cards = document.querySelectorAll(
    ".platform-card, .equivalence-card, .threshold-card"
);

cards.forEach(function (card, index) {
    card.style.animationDelay = (index % 8) * 0.08 + "s";
});

// ANNÉE AUTOMATIQUE DANS LE FOOTER
const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.innerHTML = copyright.innerHTML.replace(
        /©\s*\d{4}/,
        "© " + new Date().getFullYear()
    );
}

});