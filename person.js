setupNavbar("people");

// parse search params to a json obj
const queryObj = queryStringToJson(window.location.search);
const personId = queryObj.id;

const personProfile = document.getElementById("person-profile");
const creditsRow = document.getElementById("credits-row");

async function loadPersonDetails() {
    if (!personId) {
        personProfile.innerHTML = `<div class="details-placeholder">No Person ID provided.</div>`;
        return;
    }

    try {
        const person = await personDetails(personId);
        document.title = person.name + " - Showtime!!!";
        renderPersonProfile(person);

        // fetch person appearance history
        const creditsData = await personCombinedCredits(personId);
        renderPersonCredits(creditsData.cast || []);

    } catch (err) {
        console.error("Error loading person details page:", err);
    }
}

function renderPersonProfile(person) {
    let profileSrc;
    if (person.profile_path) {
        profileSrc = imgUrl + "h632" + person.profile_path;
    } else {
        profileSrc = "https://placehold.co/300x450?text=No+Image";
    }

    let lifespan = "Born: " + (person.birthday || "N/A");
    if (person.deathday) {
        lifespan = lifespan + " - Died: " + person.deathday;
    }

    let birthplace = "Birthplace: " + (person.place_of_birth || "N/A");

    personProfile.innerHTML = "";
    const profileHTML = elementFromHTML(`
        <div class="profile-header">
            <div class="profile-poster-container">
                <img class="profile-poster" src="${profileSrc}" alt="${person.name}" />
            </div>
            <div class="profile-details">
                <h1 class="profile-title">${person.name}</h1>
                <div class="profile-meta-vertical">
                    <span>${lifespan}</span>
                    <span>${birthplace}</span>
                </div>
                <p class="profile-overview">${person.biography || "No biography available."}</p>
            </div>
        </div>
    `);
    personProfile.appendChild(profileHTML);
}

function renderPersonCredits(cast) {
    // filter out non-movie and non-tv credits
    const filteredCredits = cast.filter(credit => {
        return credit.media_type === "movie" || credit.media_type === "tv";
    });

    // sort credits
    filteredCredits.sort((a, b) => {
        return b.popularity - a.popularity;
    });
    const displayCredits = filteredCredits.slice(0, 20);

    // clear grid and verify
    creditsRow.innerHTML = "";
    if (displayCredits.length > 0) {
        for (const credit of displayCredits) {
            // resolve image path
            let imgPath = credit.poster_path;
            let creditImg;
            if (imgPath) {
                creditImg = imgUrl + "w185" + imgPath;
            } else {
                creditImg = "https://placehold.co/185x278?text=No+Image";
            }

            // resolve fields
            let title = "";
            let releaseYear = "N/A";
            let targetPage = "";

            if (credit.media_type === "movie") {
                title = credit.title || "Untitled Movie";
                if (credit.release_date) {
                    releaseYear = credit.release_date.split("-")[0];
                }
                targetPage = "movie.html";
            } else {
                title = credit.name || "Untitled Show";
                if (credit.first_air_date) {
                    releaseYear = credit.first_air_date.split("-")[0];
                }
                targetPage = "series.html";
            }

            // format character name
            let charPlayed = credit.character || "N/A";
            let displayChar = "as " + charPlayed;

            // build card element
            const card = elementFromHTML(`
                <div class="card">
                    <div class="card-img-wrapper">
                        <img class="card-img" src="${creditImg}" alt="${title}" />
                    </div>
                    <div class="card-info">
                        <div class="card-title">${title}</div>
                        <div class="card-meta">
                            <span class="card-rating">${releaseYear}</span>
                        </div>
                        <div class="card-character">${displayChar}</div>
                    </div>
                </div>
            `);

            // handle click redirect
            card.addEventListener("click", () => {
                window.location.href = `${targetPage}?id=${credit.id}`;
            });
            creditsRow.appendChild(card);
        }
    } else {
        // empty fallback
        creditsRow.innerHTML = `<div class="details-placeholder">No credits found.</div>`;
    }
}

loadPersonDetails();