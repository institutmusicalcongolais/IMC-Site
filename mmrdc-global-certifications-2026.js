document.addEventListener("DOMContentLoaded", function () {

// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");

if (menuToggle) {

    menuToggle.addEventListener("click", function () {

        const isOpen = menuToggle.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


// ANIMATIONS AU DÉFILEMENT

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}


// ANIMATION DES CHIFFRES

const counters = document.querySelectorAll(".overview-number");

function animateCounter(element) {

    const target = Number(element.dataset.count);

    if (!Number.isFinite(target)) return;

    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue = Math.floor(
            target * easedProgress
        );

        element.textContent = currentValue.toLocaleString("fr-FR");

        if (progress < 1) {

            requestAnimationFrame(updateCounter);

        } else {

            element.textContent = target.toLocaleString("fr-FR");

        }

    }

    requestAnimationFrame(updateCounter);

}


if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });

} else {

    counters.forEach(function (counter) {
        animateCounter(counter);
    });

}

});