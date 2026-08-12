setupNavbar("tv");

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
const tvRow = document.getElementById("tv-row");
const pageIndicator = document.getElementById("page-indicator");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageTitle = document.getElementById("tv-title");

let currentPage = 1;
let totalPages = 1;
let currentSearchTerm = initialQuery;

// handle id search lookup
findBtn.addEventListener("click", e => {
    e.preventDefault();
    const idVal = idInput.value.trim();
    if (idVal) {
        window.location.href = `series.html?id=${idVal}`;
    }
});

// handle keyword search
searchBtn.addEventListener("click", () => {
    currentSearchTerm = searchInput.value.trim();
    currentPage = 1;
    loadTVShows();
});



// handle page pagination
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        loadTVShows();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
        currentPage++;
        loadTVShows();
    }
});

async function fetchTVData() {
    if (currentSearchTerm) {
        pageTitle.textContent = `TV Search: "${currentSearchTerm}"`;
        searchInput.value = currentSearchTerm;
        return await tvSearch(currentSearchTerm, currentPage);
    }
    pageTitle.textContent = "Popular TV Shows";
    searchInput.value = "";
    return await tvPopular(currentPage);
}

function updatePageButtons(totalPages) {
    pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
    prevBtn.disabled = (currentPage === 1);
    nextBtn.disabled = (currentPage === totalPages || totalPages === 0);
}

function renderTVGrid(tvList) {
    // clear container and verify results
    tvRow.innerHTML = "";
    if (!tvList || tvList.length === 0) {
        tvRow.innerHTML = `<div class="details-placeholder">No TV shows found.</div>`;
        return;
    }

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

async function loadTVShows() {
    try {
        const data = await fetchTVData();
        totalPages = data.total_pages || 1;
        updatePageButtons(totalPages);
        renderTVGrid(data.results);
    } catch (err) {
        console.error("Error loading TV shows:", err);
    }
}

loadTVShows();