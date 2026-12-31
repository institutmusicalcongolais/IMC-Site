document.addEventListener("DOMContentLoaded", function () {

/* MENU MOBILE */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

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


/* ANIMATIONS AU DÉFILEMENT */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(function (element, index) {

        element.style.transitionDelay =
            (index % 3) * 100 + "ms";

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}


/* ANNÉE AUTOMATIQUE */

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {

    footerText.innerHTML =
        "© " + new Date().getFullYear() +
        " Institut Musical Congolais. Tous droits réservés.";

}

});