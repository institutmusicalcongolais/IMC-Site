document.addEventListener("DOMContentLoaded", function () {

/* MENU MOBILE */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

    });

    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            navigation.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
        });

    });

    document.addEventListener("click", function (event) {

        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navigation.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

}

/* ANIMATION DES LIGNES DU CLASSEMENT */

const rows = document.querySelectorAll(".ranking-table tbody tr");

if ("IntersectionObserver" in window) {

    const rowObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
    });

    rows.forEach(function (row, index) {
        row.style.transitionDelay = (index % 5) * 70 + "ms";
        rowObserver.observe(row);
    });

} else {

    rows.forEach(function (row) {
        row.classList.add("visible");
    });

}

/* ANIMATION DES TITRES DE SECTION */

const revealElements = document.querySelectorAll(
    ".ranking-heading, .ranking-period, .ranking-legend"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}

/* ANIMATION DES POCHETTES */

document.querySelectorAll(".ranking-table td img").forEach(function (image) {

    image.addEventListener("error", function () {
        image.style.visibility = "hidden";
    });

});

/* ANNÉE AUTOMATIQUE */

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {
    footerText.innerHTML =
        "© " + new Date().getFullYear() +
        " Institut Musical Congolais. Tous droits réservés.";
}

});