// @ts-check

document.addEventListener("DOMContentLoaded", function () {

/**
 * @typedef {Object} Certification
 * @property {string} artist
 * @property {string} title
 * @property {string} type
 * @property {string} level
 * @property {string} date
 */

/** @type {Certification[]} */
const certifications = [

    {
        artist: "Gally",
        title: "AMOUR & MOI",
        type: "Album",
        level: "OR",
        date: "20/12/2026"
    },
  
    {
        artist: "Koffi Olomide",
        title: "LOI",
        type: "Single",
        level: "DIAMANT",
        date: "20/12/2026"
    },

    {
        artist: "IDPizzle",
        title: "BILLIE JIN",
        type: "Single",
        level: "DIAMANT",
        date: "20/12/2026"
    },
  
    {
        artist: "Fally Ipupa",
        title: "LOST",
        type: "Single",
        level: "PLATINE",
        date: "20/12/2026"
    },

    {
        artist: "Robinio Mundibu",
        title: "MISU NA MISU",
        type: "Single",
        level: "PLATINE",
        date: "20/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "JUGEMENT",
        type: "Single",
        level: "PLATINE",
        date: "20/12/2026"
    },

    {
        artist: "Gaz Mawete feat Yhello Yizi",
        title: "LOKETO",
        type: "Single",
        level: "OR",
        date: "20/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "LE BARON",
        type: "Single",
        level: "OR",
        date: "20/12/2026"
    },

    {
        artist: "Jaguaman & The Mingongo",
        title: "AU CLAIR DE LA LUNE",
        type: "Single",
        level: "OR",
        date: "20/12/2026"
    },

    {
        artist: "Fabregas",
        title: "MASCARA",
        type: "Single",
        level: "OR",
        date: "20/12/2026"
    },

    {
        artist: "Transco Léopard",
        title: "GRAND MONDE",
        type: "Single",
        level: "OR",
        date: "20/12/2026"
    },

    {
        artist: "Gaz Mawete",
        title: "PUZZLE",
        type: "Album",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete",
        title: "GAZ MAWETE",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "LOI",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "MONDE ARABE",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "DROIT DE VÉTO",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "ABRACADABRA",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "CHEMIN DE LA GLOIRE (DELUXE)",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "MI-ANGE",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "DYNASTIE",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "DYNASTIE VOL 2 I",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "DYNASTIE VOL 2 II",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "QQJD VOL 1",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Babydaiz",
        title: "KINDOKI",
        type: "Album",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Babydaiz feat Kvng Vinci",
        title: "ALLONSY",
        type: "Single",
        level: "3× DIAMANT",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete feat Chily",
        title: "500",
        type: "Single",
        level: "2× DIAMANT",
        date: "27/12/2026"
    },

    {
        artist: "Rj Kanierra",
        title: "TIA",
        type: "Single",
        level: "2× DIAMANT",
        date: "27/12/2026"
    },

    {
        artist: "InnossB feat Diamond Platnumz",
        title: "YO PE REMIX",
        type: "Single",
        level: "2× DIAMANT",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete feat Ya Levis",
        title: "K.O",
        type: "Single",
        level: "DIAMANT",
        date: "27/12/2026"
    },

    {
        artist: "InnossB",
        title: "YO PE",
        type: "Single",
        level: "DIAMANT",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "MICKO",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "HÉROS NATIONAL",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "ÉTOILE D'ÉTAT",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "JEUNE PATO",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "ASPIRIN",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "FOUTA DJALLON",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide feat Naza & Keblack",
        title: "PI PI PI",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Gally",
        title: "JE T'AIME",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Gally",
        title: "IYO",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete",
        title: "OLINGI NINI",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "B.M",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "MARATHON",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "CARTE ROSE",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "SECONDE CHANCE",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "InnossB feat Damso",
        title: "BEST",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Dj YT feat Ave Le Roi & Master Virus",
        title: "QUE DU SAL COMMENCE - PONGI (INSTRUMENTAL)",
        type: "Single",
        level: "PLATINE",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "RESPECT",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "EPUTSHA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "ROND POINT",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "SENS INVERSE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "DROIT DE VÉTO",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "ANDRADA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "ALIDOR",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Koffi Olomide",
        title: "PHARMACIEN",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "The Mingongo",
        title: "SUBLIME",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Transco Léopard",
        title: "BILOLO",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Transco Léopard",
        title: "AUDITORAT DIABO",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Transco Léopard",
        title: "OYO BISO BINZA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gally feat Koffi Olomide",
        title: "AMOUR",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gally",
        title: "NA MOTEMA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gally",
        title: "TU ME MANQUES",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gally",
        title: "NAZALI",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gally feat Héritier Wata",
        title: "TOUT SEUL",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete feat Keblack",
        title: "MIAM MIAM",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete feat Vegedream",
        title: "TIKA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete",
        title: "NANI",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete",
        title: "GAME OVER",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete",
        title: "KIBOKOLO",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete feat Fally Ipupa",
        title: "C'EST RATÉ",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Gaz Mawete feat Niska",
        title: "DENDISA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "DÉSOLÉ",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "GOMBE NA GOMBE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "RACŒUR",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Héritier Wata",
        title: "AMOUR VÉRITABLE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "TOC TOC",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola feat Mulange Lungendo",
        title: "OURAGAN",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "HÉRITIER DU TRÔNE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "ÉCOLOGIE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "DOUBLE TAUX",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "PIGEON VOYAGEUR",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola feat JDT",
        title: "MARTYRISÉ",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "MEA CULPA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "DIKI DIKI",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Ferre Gola",
        title: "KAMASUTRA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Rj Kanierra",
        title: "CHAMPAGNE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Mac Gayver",
        title: "OUBLIE TON EX",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Zakalara",
        title: "MAMAN",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Zakalara",
        title: "PRIX DE LA VIE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Zakalara",
        title: "ENNEMIS",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Zakalara feat Gaz Mawete",
        title: "JAMAIQUE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Sins feat Zakalara",
        title: "SONGI SONGI",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Négo Dimaria",
        title: "KOSA KOSA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Babydaiz feat Tiakola",
        title: "EL CLASSICO",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "InnossB",
        title: "LOVE YA RS",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "InnossB feat Zakalara",
        title: "ZANDO",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "InnossB feat Awilo Longomba",
        title: "MABOKO MILAYI",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "InnossB",
        title: "OLANDI",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "InnossB",
        title: "OZO BETA MABE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "InnossB",
        title: "MPIAKA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Samarino",
        title: "EBEBA",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Bantu B",
        title: "MESSAGE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Bantu B feat V.A",
        title: "HISTOIRE REMIX",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Rebo",
        title: "MUKAJI INTERNATIONALE",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Jules Ysok feat Rebo",
        title: "MATA KUNA YO",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Bazzarba",
        title: "JAMAIS",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Yuma Yeyo",
        title: "NA LOBA NINI?",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    },

    {
        artist: "Jb Mpiana feat Papa Wemba",
        title: "FEUX DE L'AMOUR",
        type: "Single",
        level: "OR",
        date: "27/12/2026"
    }

];


const tableBody = document.getElementById("certificationsBody");
const searchInput = document.getElementById("certificationSearch");
const resultsCount = document.getElementById("resultsCount");
const totalCount = document.getElementById("totalCount");
const emptyResults = document.getElementById("emptyResults");
const clearSearch = document.getElementById("clearSearch");


// COULEURS DES CERTIFICATIONS

/**
 * @param {string} level
 * @returns {string}
 */
function getBadgeClass(level) {

    if (level === "OR") return "gold";

    if (level === "PLATINE") return "platinum";

    if (level === "DIAMANT") return "diamond";

    return "";

}


// AFFICHAGE DU TABLEAU

/**
 * @param {Certification[]} data
 */
function displayCertifications(data) {

    tableBody.innerHTML = "";

    data.forEach(function (item) {

        const row = document.createElement("tr");

        const artistCell = document.createElement("td");
        artistCell.className = "artist-name";
        artistCell.textContent = item.artist;

        const titleCell = document.createElement("td");
        titleCell.className = "work-name";
        titleCell.textContent = item.title;

        const typeCell = document.createElement("td");
        typeCell.className = "work-type";
        typeCell.textContent = item.type;

        const levelCell = document.createElement("td");

        const badge = document.createElement("span");
        badge.className = "cert-badge " + getBadgeClass(item.level);
        badge.textContent = item.level;

        levelCell.appendChild(badge);

        const dateCell = document.createElement("td");
        dateCell.className = "cert-date";
        dateCell.textContent = item.date;

        row.appendChild(artistCell);
        row.appendChild(titleCell);
        row.appendChild(typeCell);
        row.appendChild(levelCell);
        row.appendChild(dateCell);

        tableBody.appendChild(row);

    });

    resultsCount.textContent =
        data.length + (data.length > 1 ? " résultats" : " résultat");

    emptyResults.hidden = data.length !== 0;

}


// RECHERCHE INSTANTANÉE

function searchCertifications() {

    const query = searchInput.value
        .trim()
        .toLocaleLowerCase("fr");

    const filtered = certifications.filter(function (item) {

        const searchableText = [
            item.artist,
            item.title,
            item.type,
            item.level,
            item.date
        ].join(" ").toLocaleLowerCase("fr");

        return searchableText.includes(query);

    });

    displayCertifications(filtered);

    clearSearch.classList.toggle("visible", query.length > 0);

}


// EFFACER LA RECHERCHE

searchInput.addEventListener("input", searchCertifications);

clearSearch.addEventListener("click", function () {

    searchInput.value = "";

    searchCertifications();

    searchInput.focus();

});


// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");

if (menuToggle) {

    menuToggle.addEventListener("click", function () {

        const isOpen = menuToggle.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

}


// INITIALISATION

totalCount.textContent = String(certifications.length);

displayCertifications(certifications);

});