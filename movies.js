setupNavbar("movies");

// parse search params to a json obj
const queryObj = queryStringToJson(window.location.search);
let initialQuery = "";
if (queryObj.query) {
    initialQuery = decodeURIComponent(queryObj.query);
}

const idInput = document.getElementById("id-text");
const findBtn = document.getElementById("find-button");
const searchInput = document.getElementById("search-text");
const searchBtn = document.getElementById("search-button");
const movieRow = document.getElementById("movie-row");
const pageIndicator = document.getElementById("page-indicator");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageTitle = document.getElementById("movies-title");

let currentPage = 1;
let totalPages = 1;
let currentSearchTerm = initialQuery;

// handle id search lookup
findBtn.addEventListener("click", e => {
    e.preventDefault();
    const idVal = idInput.value.trim();
    if (idVal) {
        window.location.href = `movie.html?id=${idVal}`;
    }
});

// handle keyword search
searchBtn.addEventListener("click", () => {
    currentSearchTerm = searchInput.value.trim();
    currentPage = 1;
    loadMovies();
});



// handle page pagination
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        loadMovies();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
        currentPage++;
        loadMovies();
    }
});

async function fetchMoviesData() {
    if (currentSearchTerm) {
        pageTitle.textContent = `Movie Search: "${currentSearchTerm}"`;
        searchInput.value = currentSearchTerm;
        return await movieSearch(currentSearchTerm, currentPage);
    }
    pageTitle.textContent = "Popular Movies";
    searchInput.value = "";
    return await moviePopular(currentPage);
}

function updatePageButtons(totalPages) {
    pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
    prevBtn.disabled = (currentPage === 1);
    nextBtn.disabled = (currentPage === totalPages || totalPages === 0);
}

function renderMoviesGrid(moviesList) {
    // clear container and verify results
    movieRow.innerHTML = "";
    if (!moviesList || moviesList.length === 0) {
        movieRow.innerHTML = `<div class="details-placeholder">No movies found.</div>`;
        return;
    }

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

async function loadMovies() {
    try {
        const data = await fetchMoviesData();
        totalPages = data.total_pages || 1;
        updatePageButtons(totalPages);
        renderMoviesGrid(data.results);
    } catch (err) {
        console.error("Error loading movies:", err);
    }
}

loadMovies();
