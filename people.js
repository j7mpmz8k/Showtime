setupNavbar("people");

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
const peopleRow = document.getElementById("people-row");
const pageIndicator = document.getElementById("page-indicator");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageTitle = document.getElementById("people-title");

let currentPage = 1;
let totalPages = 1;
let currentSearchTerm = initialQuery;

// handle id search lookup
findBtn.addEventListener("click", e => {
    e.preventDefault();
    const idVal = idInput.value.trim();
    if (idVal) {
        window.location.href = `person.html?id=${idVal}`;
    }
});

// handle keyword search
searchBtn.addEventListener("click", () => {
    currentSearchTerm = searchInput.value.trim();
    currentPage = 1;
    loadPeople();
});



// handle page pagination
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        loadPeople();
    }
});
nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
        currentPage++;
        loadPeople();
    }
});

async function fetchPeopleData() {
    if (currentSearchTerm) {
        pageTitle.textContent = `People Search: "${currentSearchTerm}"`;
        searchInput.value = currentSearchTerm;
        return await peopleSearch(currentSearchTerm, currentPage);
    }
    pageTitle.textContent = "Popular People";
    searchInput.value = "";
    return await peoplePopular(currentPage);
}

function updatePageButtons(totalPages) {
    pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
    prevBtn.disabled = (currentPage === 1);
    nextBtn.disabled = (currentPage === totalPages || totalPages === 0);
}

function renderPeopleGrid(peopleList) {
    // clear container and verify results
    peopleRow.innerHTML = "";
    if (!peopleList || peopleList.length === 0) {
        peopleRow.innerHTML = `<div class="details-placeholder">No people found.</div>`;
        return;
    }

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

async function loadPeople() {
    try {
        const data = await fetchPeopleData();
        totalPages = data.total_pages || 1;
        updatePageButtons(totalPages);
        renderPeopleGrid(data.results);
    } catch (err) {
        console.error("Error loading people:", err);
    }
}

loadPeople();
