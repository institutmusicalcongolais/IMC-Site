const certifiedArtists = [
    {
        name: "Fally Ipupa",
        page: "artistes/fally-ipupa.html"
    },
    {
        name: "Koffi Olomide",
        page: "artistes/koffi-olomide.html"
    },
    {
        name: "Gaz Mawete",
        page: "artistes/gaz-mawete.html"
    },
    {
        name: "IDPIZZLE",
        page: "artistes/idpizzle.html"
    },
    {
        name: "Heritier Wata",
        page: "artistes/heritier-wata.html"
    },
    {
        name: "Ferre Gola",
        page: "artistes/ferre-gola.html"
    },
    {
        name: "Jaguaman",
        page: "artistes/jaguaman.html"
    },
    {
        name: "The Mingongo",
        page: "artistes/the-mingongo.html"
    },
    {
        name: "Yhello Yizi",
        page: "artistes/yhello-yizi.html"
    },
    {
        name: "Fabregas",
        page: "artistes/fabregas.html"
    },
    {
        name: "Robinio Mundibu",
        page: "artistes/robinio-mundibu.html"
    },
    {
        name: "Transco Leopard",
        page: "artistes/transco-leopard.html"
    },
    {
        name: "Gally Garvey",
        page: "artistes/gally-garvey.html"
    },
    {
        name: "Rj Kanierra",
        page: "artistes/rj-kanierra.html"
    },
    {
        name: "Mac Gayver",
        page: "artistes/mac-gayver.html"
    },
    {
        name: "Zakalara",
        page: "artistes/zakalara.html"
    },
    {
        name: "Négo Dimaria",
        page: "artistes/nego-dimaria.html"
    },
    {
        name: "Babydaiz",
        page: "artistes/babydaiz.html"
    },
    {
        name: "Innoss'B",
        page: "artistes/innossb.html"
    },
    {
        name: "Samarino",
        page: "artistes/samarino.html"
    },
    {
        name: "Bantu B",
        page: "artistes/bantub.html"
    },
    {
        name: "Rebo",
        page: "artistes/rebo.html"
    },
    {
        name: "Bazzarba",
        page: "artistes/bazzarba.html"
    },
    {
        name: "Dj YT",
        page: "artistes/dj-yt.html"
    },
    {
        name: "Yuma",
        page: "artistes/yuma-yeyo.html"
    },
    {
        name: "JB Mpiana",
        page: "artistes/jb-mpiana.html"
    },
    {
        name: "Bazzarba",
        page: "artistes/bazzarba.html"
    }
];

const artistsList = document.getElementById("artistsList");
const artistSearch = document.getElementById("artistSearch");

function displayArtists(searchTerm = "") {
artistsList.innerHTML = "";

const filteredArtists = certifiedArtists.filter(artist =>
    artist.name.toLowerCase().includes(searchTerm.toLowerCase())
);

if (filteredArtists.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = searchTerm
        ? "Aucun artiste ne correspond à votre recherche."
        : "Aucune certification publiée pour le moment.";

    artistsList.appendChild(message);
    return;
}

filteredArtists.forEach(artist => {
    const link = document.createElement("a");
    link.className = "artist-link";
    link.href = artist.page;
    link.textContent = artist.name;

    artistsList.appendChild(link);
});

}

artistSearch.addEventListener("input", () => {
displayArtists(artistSearch.value);
});

displayArtists();