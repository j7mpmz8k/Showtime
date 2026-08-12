setupNavbar("tv");

// parse search params to a json obj
const queryObj = queryStringToJson(window.location.search);
const seriesId = queryObj.id;

const tvProfile = document.getElementById("tv-profile");
const sliderWrapper = document.getElementById("slider-wrapper");
const sliderPrev = document.getElementById("slider-prev");
const sliderNext = document.getElementById("slider-next");
const castRow = document.getElementById("cast-row");

let posters = [];
let currentImageIndex = 0;

async function loadTVDetails() {
    if (!seriesId) {
        tvProfile.innerHTML = `<div class="details-placeholder">No TV ID provided.</div>`;
        return;
    }

    try {
        const tv = await tvDetails(seriesId);
        document.title = tv.name + " - Showtime!!!";
        renderTVProfile(tv);

        // build interactive image slider
        const imageData = await tvImages(seriesId);
        renderTVGallery(imageData.posters || []);

        // fetch and render cast credits
        const creditsData = await tvCredits(seriesId);
        renderTVCast(creditsData.cast || []);

    } catch (err) {
        console.error("Error loading TV series details page:", err);
    }
}

function renderTVProfile(tv) {
    // resolve poster path
    let posterSrc;
    if (tv.poster_path) {
        posterSrc = imgUrl + "w500" + tv.poster_path;
    } else {
        posterSrc = "https://placehold.co/500x750?text=No+Poster";
    }

    // calculate years running
    let startYear = "N/A";
    if (tv.first_air_date) {
        startYear = tv.first_air_date.split("-")[0];
    }

    let endYear = "Present";
    if (tv.status === "Ended" || tv.status === "Canceled") {
        if (tv.last_air_date) {
            endYear = tv.last_air_date.split("-")[0];
        }
    }
    const yearsRunning = startYear + " - " + endYear;

    const rating = formatRating(tv.vote_average);

    // build details profile
    tvProfile.innerHTML = "";
    const profileHTML = elementFromHTML(`
        <div class="profile-header">
            <div class="profile-poster-container">
                <img class="profile-poster" src="${posterSrc}" alt="${tv.name}" />
            </div>
            <div class="profile-details">
                <h1 class="profile-title">${tv.name}</h1>
                <div class="profile-meta">
                    <span>Running: ${yearsRunning}</span>
                    <span class="profile-meta-dot">|</span>
                    <span>Seasons: ${tv.number_of_seasons || "N/A"}</span>
                    <span class="profile-meta-dot">|</span>
                    <span>Episodes: ${tv.number_of_episodes || "N/A"}</span>
                    <span class="profile-meta-dot">|</span>
                    <span class="card-rating">${rating}</span>
                </div>
                <p class="profile-overview">${tv.overview || "No overview available."}</p>
            </div>
        </div>
    `);
    tvProfile.appendChild(profileHTML);
}

function renderTVGallery(rawPosters) {
    // limit posters
    if (rawPosters.length > 20) {
        posters = rawPosters.slice(0, 20);
    } else {
        posters = rawPosters;
    }

    // append slider images
    sliderWrapper.innerHTML = "";
    if (posters.length > 0) {
        for (const poster of posters) {
            const img = elementFromHTML(`<img class="slider-img" src="${imgUrl}w500${poster.file_path}" alt="TV Series Poster" />`);
            sliderWrapper.appendChild(img);
        }

        // set initial active slide
        if (sliderWrapper.firstElementChild) {
            sliderWrapper.firstElementChild.classList.add("active");
        }

        currentImageIndex = 0;
        sliderPrev.disabled = true;
        
        let isLast = (posters.length <= 1);
        sliderNext.disabled = isLast;
        
        // bind slider controls
        sliderPrev.addEventListener("click", () => {
            if (currentImageIndex > 0) {
                updateSlide(currentImageIndex - 1);
            }
        });
        
        sliderNext.addEventListener("click", () => {
            if (currentImageIndex < posters.length - 1) {
                updateSlide(currentImageIndex + 1);
            }
        });
    } else {
        // empty fallback
        const noImg = elementFromHTML('<img class="slider-img active" src="https://placehold.co/500x750?text=No+Gallery+Images" alt="No Gallery Images" />');
        sliderWrapper.appendChild(noImg);
        sliderPrev.disabled = true;
        sliderNext.disabled = true;
    }
}

function renderTVCast(cast) {
    castRow.innerHTML = "";
    if (cast.length > 0) {
        const displayedCast = cast.slice(0, 10);
        for (const member of displayedCast) {
            let profileSrc;
            if (member.profile_path) {
                profileSrc = imgUrl + "w185" + member.profile_path;
            } else {
                profileSrc = "https://placehold.co/185x278?text=No+Image";
            }

            let charName = "as " + (member.character || "N/A");
            const card = elementFromHTML(`
                <div class="card">
                    <div class="card-img-wrapper">
                        <img class="card-img" src="${profileSrc}" alt="${member.name}" />
                    </div>
                    <div class="card-info">
                        <div class="card-title">${member.name}</div>
                        <div class="card-character">${charName}</div>
                    </div>
                </div>
            `);
            card.addEventListener("click", () => window.location.href = `person.html?id=${member.id}`);
            castRow.appendChild(card);
        }
    } else {
        castRow.innerHTML = `<div class="details-placeholder">No cast credits found.</div>`;
    }
}

function updateSlide(targetIndex) {
    const images = sliderWrapper.querySelectorAll(".slider-img");
    images[currentImageIndex].classList.remove("active");
    currentImageIndex = targetIndex;
    images[currentImageIndex].classList.add("active");
    
    sliderPrev.disabled = (currentImageIndex === 0);
    sliderNext.disabled = (currentImageIndex === posters.length - 1);
}

loadTVDetails();