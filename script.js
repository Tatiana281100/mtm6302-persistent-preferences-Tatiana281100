// LIST OF APOD ITEMS
const favorites = [
    {
        title: "Twin Horizons",
        date: "2026-07-18",
        image: "./Images/Planetas.jpg",
        description:
            "A breathtaking cosmic alignment showcasing two distant planetary bodies rising beyond a frozen horizon, captured through deep-space observation technology."
    },
    {
        title: "Distant Planet",
        date: "2026-07-17",
        image: "./Images/Planeta.jpeg",
        description:
            "A distant planet shines through the darkness of space, surrounded by stars and mysterious cosmic light."
    },
    {
        title: "Orbital Satellite",
        date: "2026-07-16",
        image: "./Images/Satelite.webp",
        description:
            "A satellite travels through orbit while collecting valuable information about Earth and the surrounding universe."
    },
    {
        title: "Spiral Galaxy",
        date: "2026-07-15",
        image: "./Images/Galaxia.jpg",
        description:
            "A bright spiral galaxy reveals millions of stars arranged across its glowing arms and colorful center."
    },
    {
        title: "Planet Earth",
        date: "2026-07-14",
        image: "./Images/Tierra.jpg",
        description:
            "Planet Earth appears from space as a vibrant world covered by oceans, clouds, land and atmospheric light."
    }
];

// DOM ELEMENTS
const favoritesList = document.querySelector("#favorites-list");
const themeSelect = document.querySelector("#theme-select");
const listStyleSelect = document.querySelector("#list-style-select");

const dateSearch = document.querySelector("#date-search");
const searchButton = document.querySelector("#search-btn");

const mainImage = document.querySelector("#main-image");
const apodTitle = document.querySelector("#apod-title");
const apodDescription = document.querySelector("#apod-description");
const favoriteButton = document.querySelector("#favorite-btn");


// FAVORITES LIST
function displayFavorites() {
    favoritesList.innerHTML = "";

    favorites.forEach(function (favorite, index) {
        const favoriteItem = document.createElement("article");
        favoriteItem.classList.add("favorite-item");

        const favoriteImage = document.createElement("img");
        favoriteImage.src = favorite.image;
        favoriteImage.alt = favorite.title;

        const favoriteInformation = document.createElement("div");

        const favoriteTitle = document.createElement("h3");
        favoriteTitle.textContent = favorite.title;

        const favoriteDate = document.createElement("p");
        favoriteDate.textContent = `📅 ${favorite.date}`;

        const trashButton = document.createElement("button");
        trashButton.classList.add("trash");
        trashButton.type = "button";
        trashButton.textContent = "🗑";
        trashButton.setAttribute(
            "aria-label",
            `Remove ${favorite.title} from favorites`
        );

        favoriteInformation.appendChild(favoriteTitle);
        favoriteInformation.appendChild(favoriteDate);

        favoriteItem.appendChild(favoriteImage);
        favoriteItem.appendChild(favoriteInformation);
        favoriteItem.appendChild(trashButton);

        // Clicking the image or information displays that item
        // in the main APOD section.
        favoriteImage.addEventListener("click", function () {
            displaySelectedAPOD(favorite);
        });

        favoriteInformation.addEventListener("click", function () {
            displaySelectedAPOD(favorite);
        });

        // The trash button removes the selected item from
        // the array and redraws the list.
        trashButton.addEventListener("click", function () {
            removeFavorite(index);
        });

        favoritesList.appendChild(favoriteItem);
    });
}


// SELECTED APOD
function displaySelectedAPOD(apod) {
    mainImage.src = apod.image;
    mainImage.alt = apod.title;
    apodTitle.textContent = apod.title;
    apodDescription.textContent = apod.description;

    dateSearch.value = apod.date;
}


// REMOVE A FAVORITE
function removeFavorite(index) {
    favorites.splice(index, 1);
    displayFavorites();
}


// SEARCH BY DATE
function searchByDate() {
    const selectedDate = dateSearch.value;

    if (selectedDate === "") {
        alert("Please select a date.");
        return;
    }

    const matchingAPOD = favorites.find(function (favorite) {
        return favorite.date === selectedDate;
    });

    if (matchingAPOD) {
        displaySelectedAPOD(matchingAPOD);
    } else {
        alert("No APOD was found for that date.");
    }
}


// THEME PREFERENCES
function applyTheme(theme) {
    document.body.classList.remove(
        "theme-light",
        "theme-dark",
        "theme-cosmic"
    );

    document.body.classList.add(`theme-${theme}`);
}


// LIST STYLE PREFERENCES
function applyListStyle(listStyle) {
    favoritesList.classList.remove(
        "list-expanded",
        "list-compact",
        "list-grid"
    );

    favoritesList.classList.add(`list-${listStyle}`);
}


// SAVE PREFERENCES
function savePreferences() {
    localStorage.setItem("apodTheme", themeSelect.value);
    localStorage.setItem("apodListStyle", listStyleSelect.value);
}


// LOAD PREFERENCES
function loadPreferences() {
    const savedTheme = localStorage.getItem("apodTheme") || "light";

    const savedListStyle =
        localStorage.getItem("apodListStyle") || "expanded";

    themeSelect.value = savedTheme;
    listStyleSelect.value = savedListStyle;

    applyTheme(savedTheme);
    applyListStyle(savedListStyle);
}


// EVENT LISTENERS
searchButton.addEventListener("click", function () {
    searchByDate();
});

// Pressing Enter while using the date field also runs the search.
dateSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchByDate();
    }
});

// When the theme changes, the new theme is applied and saved.
themeSelect.addEventListener("change", function () {
    applyTheme(themeSelect.value);
    savePreferences();
});

// When the list style changes, the new style is applied and saved.
listStyleSelect.addEventListener("change", function () {
    applyListStyle(listStyleSelect.value);
    savePreferences();
});

// The Add to Favorites button provides feedback.
// The page already begins with five dynamically generated favorites.
favoriteButton.addEventListener("click", function () {
    favoriteButton.textContent = "★ Added to Favorites";

    setTimeout(function () {
        favoriteButton.textContent = "★ Add to Favorites";
    }, 1500);
});


// INITIAL PAGE SETUP
displayFavorites();
loadPreferences();