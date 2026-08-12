setupNavbar("movies");

// parse search params to a json obj
const queryObj = queryStringToJson(window.location.search);
const movieId = queryObj.id;

const movieProfile = document.getElementById("movie-profile");
const carouselTrack = document.getElementById("carousel-track");
const castRow = document.getElementById("cast-row");

async function loadMovieDetails() {
    if (!movieId) {
        movieProfile.innerHTML = `<div class="details-placeholder">No Movie ID provided.</div>`;
        return;
    }
    
    try {
        const movie = await movieDetails(movieId);
        document.title = movie.title + " - Showtime!!!";
        renderMovieProfile(movie);
        
        // build infinite scrolling gallery
        const imageData = await movieImages(movieId);
        renderMovieGallery(imageData.posters || []);

        // fetch and render cast credits
        const creditsData = await movieCredits(movieId);
        renderMovieCast(creditsData.cast || []);
        
    } catch (err) {
        console.error("Error loading movie details page:", err);
    }
}

function renderMovieProfile(movie) {
    let posterSrc;
    if (movie.poster_path) {
        posterSrc = imgUrl + "w500" + movie.poster_path;
    } else {
        posterSrc = "https://placehold.co/500x750?text=No+Poster";
    }

    let releaseYear;
    if (movie.release_date) {
        releaseYear = movie.release_date.split("-")[0];
    } else {
        releaseYear = "N/A";
    }

    let runtimeText;
    if (movie.runtime) {
        runtimeText = movie.runtime + " min";
    } else {
        runtimeText = "N/A";
    }

    const rating = formatRating(movie.vote_average);

    movieProfile.innerHTML = "";
    const profileHTML = elementFromHTML(`
        <div class="profile-header">
            <div class="profile-poster-container">
                <img class="profile-poster" src="${posterSrc}" alt="${movie.title}" />
            </div>
            <div class="profile-details">
                <h1 class="profile-title">${movie.title}</h1>
                <div class="profile-meta">
                    <span>Released: ${releaseYear}</span>
                    <span class="profile-meta-dot">|</span>
                    <span>Runtime: ${runtimeText}</span>
                    <span class="profile-meta-dot">|</span>
                    <span class="card-rating">${rating}</span>
                </div>
                <p class="profile-overview">${movie.overview || "No overview available."}</p>
            </div>
        </div>
    `);
    movieProfile.appendChild(profileHTML);
}

function renderMovieGallery(posters) {
    if (posters.length > 0) {
        // clear track container
        carouselTrack.innerHTML = "";

        // render 16 posters, wrapping around if there are fewer
        const totalToDisplay = 16;
        for (let i = 0; i < totalToDisplay; i++) {
            const index = i % posters.length;
            const imgObj = posters[index];
            const img = elementFromHTML(`<img src="${imgUrl}w342${imgObj.file_path}" alt="Movie Poster" />`);
            carouselTrack.appendChild(img);
        }
    } else {
        // show placeholder message if no posters exist
        carouselTrack.innerHTML = `<div class="details-placeholder">No gallery posters available.</div>`;
    }
}

function renderMovieCast(cast) {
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
            
            let charName;
            if (member.character) {
                charName = "as " + member.character;
            } else {
                charName = "N/A";
            }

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

loadMovieDetails();
