document.addEventListener("DOMContentLoaded", function () {

// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("mm-navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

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


// RECHERCHE DES ARTISTES

const artistSearch = document.getElementById("artistSearch");
const artistsList = document.getElementById("artistsList");

if (artistSearch && artistsList) {

    artistSearch.addEventListener("input", function () {

        const searchValue = artistSearch.value.trim().toLowerCase();

        const artists = artistsList.querySelectorAll(".artist-card");

        let visibleCount = 0;

        artists.forEach(function (artist) {

            const artistName = artist.textContent.toLowerCase();

            if (artistName.includes(searchValue)) {

                artist.style.display = "";

                visibleCount++;

            } else {

                artist.style.display = "none";

            }

        });

        const existingMessage = artistsList.querySelector(".search-empty");

        if (existingMessage) {
            existingMessage.remove();
        }

        if (artists.length > 0 && visibleCount === 0) {

            const message = document.createElement("p");

            message.className = "empty-state search-empty";
            message.textContent = "Aucun artiste ne correspond à votre recherche.";

            artistsList.appendChild(message);

        }

    });

}

});