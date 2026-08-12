# Showtime - Media Browser

A responsive, multi-page web application to browse movies, television shows, and the casts & crews behind them using the [tmdb (the movie database) api](https://www.themoviedb.org/). The application allows users to find popular content as well as perform searches that cover multiple media types. Additionally, each individual title has its own detail page which provides information such as images, ratings, overviews and complete lists of the primary and supporting casts.

---

## Features

- **Popular Titles Dashboard:** Shows a sampling of currently popular movies, TV shows, and actors.
- **Search:** A single search query covers all three categories (movies, TV, people), with optional filtering by media type.
- **Paginated Results:** Browse through hundreds of items in any category.
- **Movie Details:** Poster, runtime, release date, ratings, overview, an image gallery, and top cast members.
- **TV Show Details:** Season/episode counts, airing dates, ratings, an interactive image slideshow, and credited cast.
- **Person Profiles:** Bio, birthdate/birthplace, and a full list of acting credits sorted by popularity.
- **Adult Content Filtering:** Automatically excludes content flagged as adult by TMDB, plus titles matching known adult-content keywords.

---

## technical details

| layer | technology |
|-------|------------|
| structuring | html5 |
| styling | custom css (vanilla) |
| logic | Vanilla JavaScript (es2017+) |
| data | tmdb REST api v3 |
| iconography | google material symbols |
| fonts | Google Fonts (Outfit) |

> No frameworks, no bundlers, no dependencies. Simply open the provided HTML files in your browser.

---

## setup information

### step one - obtain a tmdb API Key

1. Sign up for a free account on [https://www.themoviedb.org](https://www.themoviedb.org).
2. In your account Settings go to **Settings → api**
3. If you haven't done so already request an API Key. You will need to select **Developer** if you want to use the api for educational/personal purposes.
4. Once your API Key is generated copy your **API Key (v3 auth)**

### step two - update your code with your API Key

Open `api.js` and update the placeholder on line 3:

```javascript
// ⚠️ required: enter your tmdb API Key here before running the application.
// to get a free key: https://www.themoviedb.org/settings/api
const apiKey = "YOUR_TMDB_API_KEY_HERE"; // <-- paste your key here
```

### step three - open the application

This is purely a client-side application based on html/css/javascript. As such there's nothing stopping you from opening it immediately in your default web browser:

**Option A: Direct file opening (easiest)**
Open `index.html` in your browser.

**Option B: Running the server locally (recommended)**

If you're familiar with python and have it installed on your machine:
```bash
# python 3
python3 -m http.server 8080
```
Then visit: http://localhost:8080

You can do this with node.js as well:
```bash
npx serve .
```

---

## running with docker

The project includes a `Dockerfile` that uses a lightweight **nginx:alpine** image to serve the application as a static web server. No build tools or dependencies are required.

**Prerequisites:** [Docker](https://docs.docker.com/get-docker/) must be installed on your machine.

> ⚠️ **Important:** The API key is baked into the image at build time.
> Because the API key lives in `api.js` (plain client-side JavaScript), it gets copied into the Docker image when you run the build command. You **must** add your TMDB API key to `api.js` before building. Additionally, never push the resulting image to a public registry such as Docker Hub, as doing so would expose your key publicly.

### step one - build the image

Run this command from inside the project directory:

```bash
docker build -t showtime-media-browser .
```

This creates a local Docker image named `showtime-media-browser`.

### step two - run the container

```bash
docker run -p 8080:80 showtime-media-browser
```

This starts the container and maps port `8080` on your machine to port `80` inside the container.

Then visit: http://localhost:8080

### step three - stop the container

First find the container ID:

```bash
docker ps
```

Then stop it:

```bash
docker stop <container-id>
```

---

## directory layout of the project

```
showtime-media-browser/
├── index.html      # main Dashboard showing popular movies, TV, & People
├── index.js        # handles Search functionality & populates the first page
├── movies.html     # allows user to View/Search all movies
├── movies.js
├── tv.html         # user browses/searches all TV shows
├── tv.js
├── people.html     # user browses/searches all People (actors etc.)
├── people.js
├── movie.html      # detailed info about a specific movie
├── movie.js
├── series.html     # detailed info about a specific TV show
├── series.js
├── person.html     # detailed profile info about a person/actor
├── person.js
├── navigation.js   # common logic used in the header/nav section across all pages
├── api.js          # contains all api calls made to tmdb along w/ common utility functions
└── style.css       # entire custom design system including responsive styles
```

---

## pages list

| page title | url pathname | description of each page |
|------------|--------------|--------------------------|
| Home page | index.html | top 5 most popular movies, TV shows & People |
| movies | movies.html | Full catalog of all movies with keyword & ID searching |
| television | tv.html | Full catalog of all TV shows with keyword & ID searching |
| People | people.html | Full catalog of all People (actors etc.) with keyword & ID searching |
| detailed info about specific movie | movie.html | poster & metadata + scrolling image gallery + top 10 cast members |
| detailed info about specific TV show | series.html | poster & metadata + interactive slideshow of photos + top 10 cast members |
| detailed profile of actor/person | person.html | bio + top 20 acting credits across both movies & TV |

---

## final thoughts
- The TMDB API limits you to roughly 40 requests per 10 seconds.
- TMDB caps results at 500 pages.

---

## License

This project was built for educational purposes. Movie and TV data is provided by [The Movie Database (TMDB)](https://www.themoviedb.org/) and is subject to their [terms of use](https://www.themoviedb.org/documentation/api/terms-of-use).
