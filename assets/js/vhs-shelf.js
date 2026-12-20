(() => {
    const shelf = document.querySelector(".vhs-shelf");
    const filters = shelf.querySelector(".vhs-filters");
    const search = shelf.querySelector("#vhs-search");
    const season = shelf.querySelector("#vhs-season");
    const decade = shelf.querySelector("#vhs-decade");
    const count = shelf.querySelector("#vhs-count");
    const mystery = shelf.querySelector("#vhs-mystery");
    const tapes = [...shelf.querySelectorAll(".vhs-tape")];
    const drawer = shelf.querySelector(".vhs-drawer");
    const drawerBody = drawer.querySelector(".vhs-drawer-body");
    const desktop = window.matchMedia("(min-width: 1200px)");
    const tapeDetails = tapes.map(tape => tape.querySelector("details"));
    let active;
    let previousPick;

    function closeTrailer(container) {
        const trailer = container.querySelector(".movie-trailer[open]");
        if (trailer) trailer.open = false;
    }

    tapeDetails.forEach(details => {
        details.addEventListener("toggle", () => {
            if (!details.open) closeTrailer(details);
        });
    });

    const normalize = value => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
    const searchIndex = tapes.map(tape => normalize(tape.dataset.search));
    const filter = () => {
        const words = normalize(search.value).trim().split(/\s+/);
        let visible = 0;
        tapes.forEach((tape, index) => {
            tape.hidden = !words.every(word => searchIndex[index].includes(word))
                || (season.value !== "" && !tape.dataset.seasons.split(" ").includes(season.value))
                || (decade.value !== "" && tape.dataset.decade !== decade.value);
            if (tape.hidden) {
                tapeDetails[index].open = false;
            } else {
                visible++;
            }
        });
        count.textContent = visible ? `${visible} ${visible === 1 ? "movie" : "movies"}` : "No movies match your filters.";
        mystery.disabled = visible === 0;
    };

    function openDrawer(details) {
        const content = details.querySelector(".vhs-details");
        active = { details, content };
        drawerBody.append(content);
        drawer.setAttribute("aria-label", content.querySelector("h2").textContent);
        drawer.showModal();
        drawer.scrollTop = 0;
    }

    if (typeof drawer.showModal === "function") {
        tapeDetails.forEach(details => {
            details.querySelector("summary").addEventListener("click", event => {
                if (!desktop.matches || details.open) return;
                event.preventDefault();
                openDrawer(details);
            });
        });
        drawer.addEventListener("close", () => {
            closeTrailer(active.content);
            active.details.append(active.content);
            active = undefined;
        });
        drawer.addEventListener("keydown", event => {
            if (event.key === "Escape" && drawer.open) {
                event.preventDefault();
                drawer.close();
            }
        });
        desktop.addEventListener("change", () => {
            if (drawer.open) drawer.close();
        });
    }

    mystery.addEventListener("click", () => {
        const visible = tapes.filter(tape => !tape.hidden);
        const pool = visible.length > 1 ? visible.filter(tape => tape !== previousPick) : visible;
        if (!pool.length) return;
        previousPick = pool[Math.floor(Math.random() * pool.length)];
        const details = previousPick.querySelector("details");
        if (desktop.matches && typeof drawer.showModal === "function") {
            details.open = false;
            openDrawer(details);
        } else {
            details.open = true;
            const cover = details.querySelector("summary");
            cover.focus({ preventScroll: true });
            cover.scrollIntoView({ block: "nearest" });
        }
    });

    search.addEventListener("input", filter);
    season.addEventListener("change", filter);
    decade.addEventListener("change", filter);
    window.addEventListener("pageshow", filter);
    filters.hidden = false;
    mystery.hidden = false;
})();
