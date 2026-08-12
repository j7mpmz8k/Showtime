//main fn for global access on each page
function setupNavbar(activePageName) {

    // build the navbar, overlay, and menu elements
    const nav = elementFromHTML(`
        <div class="navbar">
            <a href="index.html" class="nav-logo">SHOWTIME!!!</a>
            <button class="menu-toggle" id="hamburger-menu" data-open="false">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <div id="sidebar" class="sidebar" data-open="false"></div>
        </div>
    `);
    const mask = elementFromHTML(`<div id="mask" class="mask" data-open="false"></div>`);

    // add the elements to the body of the page
    document.body.appendChild(mask);
    document.body.prepend(nav);

    const sidebar = nav.querySelector("#sidebar");

    // populate menu items
    const menuItems = [
        { name: "Dashboard/Home", icon: "home", file: "index.html", key: "home" },
        { name: "Movies", icon: "movie", file: "movies.html", key: "movies" },
        { name: "Television", icon: "tv", file: "tv.html", key: "tv" },
        { name: "People", icon: "group", file: "people.html", key: "people" }
    ];

    for (const item of menuItems) {
        const itemContent = `<span class="material-symbols-outlined">${item.icon}</span> ${item.name}`;
        let navItem;
        if (item.key === activePageName) {
            // disable active page item
            navItem = elementFromHTML(`<span class="nav-item disabled">${itemContent}</span>`);
        } else {
            // render normal clickable link
            navItem = elementFromHTML(`<a href="${item.file}" class="nav-item">${itemContent}</a>`);
        }
        sidebar.appendChild(navItem);
    }

    // add click listeners to toggle menu
    const navBtn = nav.querySelector("#hamburger-menu");
    navBtn.addEventListener("click", toggleMenu);
    mask.addEventListener("click", toggleMenu);
}

function elementFromHTML(htmlString) {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = htmlString.trim();
    return wrapper.firstElementChild;
}


function toggleMenu() {
    const sidebar = document.getElementById("sidebar");
    const mask = document.getElementById("mask");
    const navBtn = document.getElementById("hamburger-menu");
    
    // toggle the open state
    const isOpen = sidebar.dataset.open === "true";
    const nextState = !isOpen;
    
    sidebar.dataset.open = `${nextState}`;
    mask.dataset.open = `${nextState}`;
    navBtn.dataset.open = `${nextState}`;
    
    if (nextState) {
        navBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
    } else {
        navBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
    }
}
