setupNavbar("home");

const searchInput = document.getElementById("search-text");
const searchMode = document.getElementById("search-mode");
const searchBtn = document.getElementById("search-button");

const movieRow = document.getElementById("movie-row");
const tvRow = document.getElementById("tv-row");
const peopleRow = document.getElementById("people-row");

const movieTitle = document.getElementById("movie-title");
const tvTitle = document.getElementById("tv-title");
const peopleTitle = document.getElementById("people-title");

loadPopularData();

// handle search button click
searchBtn.addEventListener("click", () => {
    const term = searchInput.value.trim();
    const mode = searchMode.value;

    if (term === "") {
        loadPopularData();
        return;
    }

    if (mode === "all") {
        runLocalSearch(term);
    } else if (mode === "movies") {
        window.location.href = `movies.html?query=${term}`;
    } else if (mode === "tv") {
        window.location.href = `tv.html?query=${term}`;
    } else if (mode === "people") {
        window.location.href = `people.html?query=${term}`;
    }
});

async function loadPopularData() {
    movieTitle.textContent = "Popular Movies";
    tvTitle.textContent = "Popular TV Shows";
    peopleTitle.textContent = "Popular People";

    try {
        const moviesData = await moviePopular();
        renderMovies(moviesData.results.slice(0, 5));

        const tvData = await tvPopular();
        renderTV(tvData.results.slice(0, 5));

        const peopleData = await peoplePopular();
        renderPeople(peopleData.results.slice(0, 5));
    } catch (error) {
        console.error("Error loading popular data:", error);
    }
}

async function runLocalSearch(term) {
    movieTitle.textContent = `Movie Search: "${term}"`;
    tvTitle.textContent = `TV Search: "${term}"`;
    peopleTitle.textContent = `People Search: "${term}"`;

    try {
        const moviesData = await movieSearch(term);
        renderMovies(moviesData.results.slice(0, 5));

        const tvData = await tvSearch(term);
        renderTV(tvData.results.slice(0, 5));

        const peopleData = await peopleSearch(term);
        renderPeople(peopleData.results.slice(0, 5));
    } catch (error) {
        console.error("Error running search:", error);
    }
}

function renderMovies(moviesList) {
    movieRow.innerHTML = "";
    for (const movie of moviesList) {
        // resolve poster image source
        let imageSrc = "https://placehold.co/342x513?text=No+Poster";
        if (movie.poster_path) {
            imageSrc = `${imgUrl}w342${movie.poster_path}`;
        }
        // parse release year
        let releaseYear = "N/A";
        if (movie.release_date) {
            releaseYear = movie.release_date.split("-")[0];
        }
        const rating = formatRating(movie.vote_average);
        const card = elementFromHTML(`
            <div class="card">
                <div class="card-img-wrapper">
                    <img class="card-img" src="${imageSrc}" alt="${movie.title}" />
                </div>
                <div class="card-info">
                    <div class="card-title">${movie.title}</div>
                    <div class="card-meta">
                        <span>${releaseYear}</span>
                        <span class="card-rating">${rating}</span>
                    </div>
                </div>
            </div>
        `);
        card.addEventListener("click", () => window.location.href = `movie.html?id=${movie.id}`);
        movieRow.appendChild(card);
    }
}

function renderTV(tvList) {
    tvRow.innerHTML = "";
    for (const tv of tvList) {
        // resolve poster image source
        let imageSrc = "https://placehold.co/342x513?text=No+Poster";
        if (tv.poster_path) {
            imageSrc = `${imgUrl}w342${tv.poster_path}`;
        }
        // parse air year
        let airYear = "N/A";
        if (tv.first_air_date) {
            airYear = tv.first_air_date.split("-")[0];
        }
        const rating = formatRating(tv.vote_average);
        const card = elementFromHTML(`
            <div class="card">
                <div class="card-img-wrapper">
                    <img class="card-img" src="${imageSrc}" alt="${tv.name}" />
                </div>
                <div class="card-info">
                    <div class="card-title">${tv.name}</div>
                    <div class="card-meta">
                        <span>${airYear}</span>
                        <span class="card-rating">${rating}</span>
                    </div>
                </div>
            </div>
        `);
        card.addEventListener("click", () => window.location.href = `series.html?id=${tv.id}`);
        tvRow.appendChild(card);
    }
}

function renderPeople(peopleList) {
    peopleRow.innerHTML = "";
    for (const person of peopleList) {
        // resolve profile image source
        let imageSrc = "https://placehold.co/185x278?text=No+Image";
        if (person.profile_path) {
            imageSrc = `${imgUrl}w185${person.profile_path}`;
        }
        const card = elementFromHTML(`
            <div class="card">
                <div class="card-img-wrapper">
                    <img class="card-img" src="${imageSrc}" alt="${person.name}" />
                </div>
                <div class="card-info">
                    <div class="card-title">${person.name}</div>
                </div>
            </div>
        `);
        card.addEventListener("click", () => window.location.href = `person.html?id=${person.id}`);
        peopleRow.appendChild(card);
    }
}