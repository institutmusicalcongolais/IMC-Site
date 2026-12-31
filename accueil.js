/* ========================================
   INSTITUT MUSICAL CONGOLAIS
   ACCUEIL - JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MENU MOBILE
    // =====================================

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

        });

        // Fermer le menu après avoir choisi une page

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navigation.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Ouvrir le menu"
                );

            });

        });

        // Fermer en cliquant à l'extérieur

        document.addEventListener("click", function (event) {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navigation.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Ouvrir le menu"
                );

            }

        });

    }


    // =====================================
    // 2. ANIMATIONS AU DÉFILEMENT
    // =====================================

    const animatedElements = document.querySelectorAll(
        ".section-heading, .ranking-card, " +
        ".certification-content, .vinyl-link, " +
        ".news-placeholder, .footer-brand, " +
        ".footer-navigation, .footer-contact"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion && "IntersectionObserver" in window) {

        animatedElements.forEach(element => {

            element.classList.add("scroll-hidden");

        });

        const observer = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("scroll-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        animatedElements.forEach(element => {

            observer.observe(element);

        });

    }


    // =====================================
    // 3. ANIMATION DES CARTES
    // =====================================

    const rankingCards = document.querySelectorAll(".ranking-card");

    rankingCards.forEach(card => {

        card.addEventListener("mouseenter", function () {

            card.classList.add("card-hover");

        });

        card.addEventListener("mouseleave", function () {

            card.classList.remove("card-hover");

        });

    });


    // =====================================
    // 4. DISQUE VINYLE
    // =====================================

    const vinyl = document.querySelector(".vinyl");

    if (vinyl) {

        const vinylLink = vinyl.closest(".vinyl-link");

        if (vinylLink) {

            vinylLink.addEventListener("mouseenter", function () {

                vinyl.style.animationDuration = "3s";

            });

            vinylLink.addEventListener("mouseleave", function () {

                vinyl.style.animationDuration = "8s";

            });

        }

    }


    // =====================================
    // 5. ANNÉE AUTOMATIQUE DU FOOTER
    // =====================================

    const footerText = document.querySelector(".footer-bottom p");

    if (footerText) {

        footerText.textContent =
            `© ${new Date().getFullYear()} Institut Musical Congolais. Tous droits réservés.`;

    }


    // =====================================
    // 6. APPARITION INITIALE
    // =====================================

    document.body.classList.add("page-loaded");


});