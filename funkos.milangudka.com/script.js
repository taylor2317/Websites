if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.scrollTo(0, 0);
window.addEventListener("pageshow", () => window.scrollTo(0, 0));

const collection = document.querySelector(".collection");
const collectionSearch = document.querySelector("#collection-search");
const clearFiltersButton = document.querySelector("#clear-filters");
const searchSuggestions = document.querySelector("#collection-suggestions");
const collectionSort = document.querySelector("#collection-sort");
const filtersPanel = document.querySelector(".filters");
const menuToggle = document.querySelector("#menu-toggle");
const menuScrim = document.querySelector(".menu-scrim");
const seriesOptions = document.querySelector("#series-options");
const typeOptions = document.querySelector("#type-options");
const typeNote = document.querySelector("#type-note");
const collectionStatus = document.querySelector(".collection-status");
const detailsDialog = document.querySelector(".details");
const boxCount = 226;
const detailsTitle = document.querySelector("#details-title");
const detailsImage = document.querySelector(".details__image");
const detailsNavigation = document.querySelector(".details__navigation");
const detailsPrevious = document.querySelector(".details__previous");
const detailsNext = document.querySelector(".details__next");
const detailFields = {
    name: document.querySelector('[data-detail="name"]'),
    number: document.querySelector('[data-detail="number"]'),
    set: document.querySelector('[data-detail="set"]'),
    type: document.querySelector('[data-detail="type"]')
};
const emptyDetails = { name: "N/A", number: "N/A", set: "N/A", image: "" };
const funkoItems = [
    { name: "Human Torch", number: "1517", set: "The Fantastic Four: First Steps", image: "Fantastic Four First Steps - Human Torch - 1517.png" },
    { name: "Kingpin", number: "1336", set: "Echo", image: "Echo - Kingpin - 1336.png" },
    { name: "Echo", number: "1335", set: "Echo", image: "Echo - Echo - 1335.png" },
    { name: "Thaddeus Ross", number: "382", set: "Captain America: Brave New World", image: "Captain America Brave New World - Thaddeus Ross - 382.png" },
    { name: "The Leader", number: "1368", set: "Captain America: Brave New World", image: "Captain America Brave New World - The Leader - 1368.png" },
    { name: "Falcon", number: "1365", set: "Captain America: Brave New World", image: "Captain America Brave New World - Falcon - 1365.png" },
    { name: "Captain Marvel", number: "1249", set: "The Marvels", image: "The Marvels - Captain Marvel - 1249.png" },
    { name: "Ms Marvel", number: "1251", set: "The Marvels", image: "The Marvels - Ms Marvel - 1251.png" },
    { name: "Gravik", number: "1331", set: "Secret Invasion", image: "Secret Invasion - Gravik - 1331.png" },
    { name: "Drax", number: "1209", set: "Guardians of the Galaxy Vol 3", image: "Guardians of the Galaxy Vol 3 - Drax - 1209.png" },
    { name: "Okoye", number: "1100", set: "Black Panther: Wakanda Forever", image: "Black Panther Wakanda Forever - Okoye - 1100.png" },
    { name: "M.O.D.O.K.", number: "1140", set: "Ant-Man and The Wasp: Quantumania", image: "Ant-Man and the Wasp Quantumania - MODOK - 1140.png" },
    { name: "Kang", number: "1139", set: "Ant-Man and The Wasp: Quantumania", image: "Ant-Man and the Wasp Quantumania - Kang - 1139.png" },
    { name: "Wasp", number: "1138", set: "Ant-Man and The Wasp: Quantumania", image: "Ant-Man and the Wasp Quantumania - Wasp - 1138.png" },
    { name: "Kraglin", number: "1209", set: "Guardians of the Galaxy Vol 3", image: "Guardians of the Galaxy Vol 3 - Kraglin - 1209.png" },
    { name: "Nakia", number: "1101", set: "Black Panther: Wakanda Forever", image: "Black Panther Wakanda Forever - Nakia - 1101.png" },
    { name: "Black Panther", number: "1102", set: "Black Panther: Wakanda Forever", image: "Black Panther Wakanda Forever - Black Panther - 1102.png" },
    { name: "King Namor", number: "1175", set: "Black Panther: Wakanda Forever", image: "Black Panther Wakanda Forever - King Namor - 1175.png" },
    { name: "Ironheart MK 2", number: "1176", set: "Black Panther: Wakanda Forever", image: "Black Panther Wakanda Forever - Ironheart MK 2 - 1176.png" },
    { name: "She-Hulk", number: "1126", set: "She-Hulk: Attorney at Law", image: "She-Hulk - She-Hulk - 1126.png" },
    { name: "She-Hulk", number: "1127", set: "She-Hulk: Attorney at Law", image: "She-Hulk - She-Hulk - 1127.png" },
    { name: "Nikki", number: "1133", set: "She-Hulk: Attorney at Law", image: "She-Hulk - Nikki - 1133.png" },
    { name: "Hulk", number: "1130", set: "She-Hulk: Attorney at Law", image: "She-Hulk - Hulk - 1130.png" },
    { name: "Abomination", number: "1129", set: "She-Hulk: Attorney at Law", image: "She-Hulk - Abomination - 1129.png" },
    { name: "Jennifer", number: "1128", set: "She-Hulk: Attorney at Law", image: "She-Hulk - Jennifer - 1128.png" }
];
const releaseDatesBySeries = {
    "Iron Man": "2008-05-01",
    "The Incredible Hulk": "2008-06-01",
    "Iron Man 2": "2010-04-01",
    "Thor": "2011-04-01",
    "Captain America: The First Avenger": "2011-07-01",
    "Captain America": "2011-07-01",
    "The Avengers": "2012-04-01",
    "Avengers Assemble": "2012-04-01",
    "Iron Man 3": "2013-04-01",
    "Agents of SHIELD": "2013-09-01",
    "Thor: The Dark World": "2013-11-01",
    "Captain America: The Winter Soldier": "2014-03-01",
    "Guardians of the Galaxy": "2014-07-01",
    "Agent Carter": "2015-01-01",
    "Daredevil": "2015-04-01",
    "Avengers: Age of Ultron": "2015-04-01",
    "Ant-Man": "2015-07-01",
    "Jessica Jones": "2015-11-01",
    "Captain America: Civil War": "2016-04-01",
    "Luke Cage": "2016-09-01",
    "Doctor Strange": "2016-10-01",
    "Iron Fist": "2017-03-01",
    "Guardians of the Galaxy Vol 2": "2017-04-01",
    "Spider-Man: Homecoming": "2017-07-01",
    "The Defenders": "2017-08-01",
    "Inhumans": "2017-09-01",
    "Thor: Ragnarok": "2017-10-01",
    "The Punisher": "2017-11-01",
    "Runaways": "2017-11-01",
    "Black Panther": "2018-02-01",
    "Avengers: Infinity War": "2018-04-01",
    "Cloak & Dagger": "2018-06-01",
    "Ant-Man and the Wasp": "2018-07-01",
    "Captain Marvel": "2019-03-01",
    "Avengers: Endgame": "2019-04-01",
    "Spider-Man: Far From Home": "2019-07-01",
    "WandaVision": "2021-01-01",
    "The Falcon and the Winter Soldier": "2021-03-01",
    "Loki": "2021-06-01",
    "Black Widow": "2021-07-01",
    "What If...?": "2021-08-01",
    "What If": "2021-08-01",
    "Shang-Chi and the Legend of the Ten Rings": "2021-09-01",
    "Eternals": "2021-11-01",
    "Hawkeye": "2021-11-01",
    "Spider-Man: No Way Home": "2021-12-01",
    "Moon Knight": "2022-03-01",
    "Doctor Strange in the Multiverse of Madness": "2022-05-01",
    "Ms Marvel": "2022-06-01",
    "Thor: Love and Thunder": "2022-07-01",
    "I Am Groot": "2022-08-01",
    "She-Hulk: Attorney at Law": "2022-08-01",
    "She-Hulk": "2022-08-01",
    "Werewolf By Night": "2022-10-01",
    "Black Panther: Wakanda Forever": "2022-11-01",
    "Wakanda Forever": "2022-11-01",
    "The Guardians of the Galaxy Holiday Special": "2022-11-01",
    "Ant-Man and The Wasp: Quantumania": "2023-02-01",
    "Ant-Man and the Wasp: Quantumania": "2023-02-01",
    "Guardians of the Galaxy Vol 3": "2023-05-01",
    "Secret Invasion": "2023-06-01",
    "The Marvels": "2023-11-01",
    "Echo": "2024-01-01",
    "Deadpool & Wolverine": "2024-07-01",
    "Agatha All Along": "2024-09-01",
    "Captain America: Brave New World": "2025-02-01",
    "Daredevil: Born Again": "2025-03-01",
    "Thunderbolts*": "2025-05-01",
    "Ironheart": "2025-06-01",
    "The Fantastic Four: First Steps": "2025-07-01",
    "Fantastic Four: First Steps": "2025-07-01",
    "Eyes of Wakanda": "2025-08-01",
    "Marvel Zombies": "2025-09-01",
    "Wonder Man": "2026-01-01",
    "The Punisher: One Last Kill": "2026-05-01",
    "Spider-Man: Brand New Day": "2026-07-01",
    "VisionQuest": "2026-10-01",
    "Avengers: Doomsday": "2026-12-01"
};

funkoItems.forEach(item => {
    item.type = item.type || "Funko POP!";
    item.releaseDate = releaseDatesBySeries[item.set] || "";
});
const selectedSeries = new Set();
const selectedTypes = new Set();
let shouldFillLastRow = true;
let activeSuggestionIndex = -1;
let popupFunkos = [];
let currentFunkoIndex = -1;
let shouldAnimateInitialLoad = true;
let menuAnimationTimer;

function addFilterOptions(container, values, selectedValues) {
    container.replaceChildren();

    [...new Set(values)].sort((first, second) => first.localeCompare(second)).forEach(value => {
        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = value;
        checkbox.checked = selectedValues.has(value);
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                selectedValues.add(value);
            } else {
                selectedValues.delete(value);
            }

            renderSuggestions();
            renderCollection();
        });
        label.append(checkbox, document.createTextNode(value));
        container.append(label);
    });
}

function getMatchingItems(query) {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return funkoItems.map((item, originalIndex) => ({ ...item, originalIndex }))
        .filter(item => {
            const searchableText = [item.name, item.number, item.set].join(" ").toLocaleLowerCase();
            const matchesSearch = !normalizedQuery || searchableText.includes(normalizedQuery);
            const matchesSeries = !selectedSeries.size || selectedSeries.has(item.set);
            const matchesType = !selectedTypes.size || selectedTypes.has(item.type);

            return matchesSearch && matchesSeries && matchesType;
        });
}

function compareNumberAscending(first, second) {
    const firstNumber = Number.parseInt(first.number, 10);
    const secondNumber = Number.parseInt(second.number, 10);
    const firstHasNumber = Number.isFinite(firstNumber);
    const secondHasNumber = Number.isFinite(secondNumber);

    if (firstHasNumber !== secondHasNumber) {
        return firstHasNumber ? -1 : 1;
    }

    if (firstHasNumber && firstNumber !== secondNumber) {
        return firstNumber - secondNumber;
    }

    return first.originalIndex - second.originalIndex;
}

function closeSearchSuggestions() {
    searchSuggestions.hidden = true;
    searchSuggestions.replaceChildren();
    collectionSearch.setAttribute("aria-expanded", "false");
    collectionSearch.removeAttribute("aria-activedescendant");
    activeSuggestionIndex = -1;
}

function renderSuggestions() {
    const query = collectionSearch.value.trim();
    const matches = getMatchingItems(query);

    searchSuggestions.replaceChildren();
    activeSuggestionIndex = -1;
    collectionSearch.removeAttribute("aria-activedescendant");

    if (!query || !matches.length) {
        closeSearchSuggestions();
        return;
    }

    let optionIndex = 0;
    const addSuggestionGroup = (label, values, createOption) => {
        if (!values.length) {
            return;
        }

        const group = document.createElement("div");
        const heading = document.createElement("div");
        group.setAttribute("role", "group");
        group.setAttribute("aria-label", label);
        heading.className = "filters__suggestion-heading";
        heading.textContent = label;
        group.append(heading);
        values.forEach(value => group.append(createOption(value, optionIndex++)));
        searchSuggestions.append(group);
    };
    const createOption = (titleText, detailText, searchValue, index) => {
        const option = document.createElement("button");
        const title = document.createElement("span");
        const detail = document.createElement("span");

        option.type = "button";
        option.className = "filters__suggestion";
        option.id = `collection-suggestion-${index}`;
        option.setAttribute("role", "option");
        option.setAttribute("aria-selected", "false");
        option.tabIndex = -1;
        title.className = "filters__suggestion-title";
        title.textContent = titleText;
        detail.className = "filters__suggestion-series";
        detail.textContent = detailText;
        option.append(title, detail);
        option.addEventListener("mousedown", event => event.preventDefault());
        option.addEventListener("click", () => {
            collectionSearch.value = searchValue;
            closeSearchSuggestions();
            renderCollection();
            collectionSearch.focus();
        });
        return option;
    };
    const matchingSeries = [...new Set(matches
        .filter(item => item.set.toLocaleLowerCase().includes(query.toLocaleLowerCase()))
        .map(item => item.set))];

    addSuggestionGroup("Series", matchingSeries, (series, index) => {
        const seriesCount = matches.filter(item => item.set === series).length;
        return createOption(series, `Series · ${seriesCount} Funkos`, series, index);
    });
    addSuggestionGroup("Funkos", matches, (item, index) => (
        createOption(
            `${item.name} · #${item.number}`,
            item.set,
            `${item.name} ${item.number}`,
            index
        )
    ));

    searchSuggestions.hidden = false;
    collectionSearch.setAttribute("aria-expanded", "true");
}

function setActiveSuggestion(index) {
    const options = searchSuggestions.querySelectorAll('[role="option"]');
    options.forEach((option, optionIndex) => {
        const isActive = optionIndex === index;
        option.setAttribute("aria-selected", String(isActive));
    });
    activeSuggestionIndex = index;
    collectionSearch.setAttribute("aria-activedescendant", options[index].id);
}

function renderCollection() {
    const query = collectionSearch.value.trim().toLocaleLowerCase();
    const sortSelection = collectionSort.value;
    const sortAscending = !sortSelection.endsWith("-desc");
    const sortBy = sortSelection.replace(/-(?:asc|desc)$/, "");
    const hasFilters = Boolean(query || selectedSeries.size || selectedTypes.size);
    clearFiltersButton.disabled = !hasFilters;
    const items = getMatchingItems(query);
    const direction = sortAscending ? 1 : -1;

    items.sort((first, second) => {
        if (sortBy === "releaseDate") {
            const firstDate = Date.parse(first.releaseDate || "");
            const secondDate = Date.parse(second.releaseDate || "");
            const firstHasDate = Number.isFinite(firstDate);
            const secondHasDate = Number.isFinite(secondDate);

            if (firstHasDate !== secondHasDate) {
                return firstHasDate ? -1 : 1;
            }

            if (firstHasDate && firstDate !== secondDate) {
                return (firstDate - secondDate) * direction;
            }

            return compareNumberAscending(first, second);
        } else if (sortBy === "number") {
            const firstNumber = Number.parseInt(first.number, 10);
            const secondNumber = Number.parseInt(second.number, 10);
            const firstHasNumber = Number.isFinite(firstNumber);
            const secondHasNumber = Number.isFinite(secondNumber);

            if (firstHasNumber !== secondHasNumber) {
                return firstHasNumber ? -1 : 1;
            }

            if (firstHasNumber && firstNumber !== secondNumber) {
                return (firstNumber - secondNumber) * direction;
            }
        } else if (sortBy === "name" || sortBy === "set") {
            const comparison = first[sortBy].localeCompare(second[sortBy]);
            if (comparison) {
                return comparison * direction;
            }

            return compareNumberAscending(first, second);
        }

        return first.originalIndex - second.originalIndex;
    });

    const showUnassignedTiles = !hasFilters && sortBy === "releaseDate";
    shouldFillLastRow = showUnassignedTiles;
    const visibleItems = showUnassignedTiles
        ? items.concat(Array.from({ length: Math.max(0, boxCount - items.length) }, () => emptyDetails))
        : items;
    const boxes = document.createDocumentFragment();

    visibleItems.forEach(item => boxes.append(createBox(item)));
    collection.replaceChildren(boxes);
    if (shouldAnimateInitialLoad) {
        shouldAnimateInitialLoad = false;
        animateInitialFunkoLoad();
    }

    collectionStatus.textContent = items.length
        ? `Showing ${items.length} of ${funkoItems.length} listed Funko Pops.`
        : "No Funkos match your search and filters.";
    if (shouldFillLastRow) {
        fillLastRow();
    }
}

addFilterOptions(seriesOptions, funkoItems.map(item => item.set), selectedSeries);
const funkoTypes = funkoItems.map(item => item.type).filter(Boolean);
addFilterOptions(typeOptions, funkoTypes, selectedTypes);
typeNote.hidden = funkoTypes.length > 0;

function animateInitialFunkoLoad() {
    const canAnimate = window.matchMedia(
        "(min-width: 641px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (!canAnimate) {
        return;
    }

    const boxes = [...collection.querySelectorAll(".box[data-image]")];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    boxes.forEach((box, index) => {
        const bounds = box.getBoundingClientRect();
        const offsetX = centerX - (bounds.left + bounds.width / 2);
        const offsetY = centerY - (bounds.top + bounds.height / 2);
        const pileColumn = index % 5;
        const pileRow = Math.floor(index / 5);
        const pileRotation = (index % 7 - 3) * 1.5;

        box.style.setProperty("--burst-x", `${Math.round(offsetX)}px`);
        box.style.setProperty("--burst-y", `${Math.round(offsetY)}px`);
        box.style.setProperty("--pile-x", `${(pileColumn - 2) * 3}px`);
        box.style.setProperty("--pile-y", `${(pileRow - 2) * 3}px`);
        box.style.setProperty("--pile-rotation", `${pileRotation}deg`);
        box.classList.add("box--burst");
        box.addEventListener("animationend", () => {
            box.classList.remove("box--burst");
            box.style.removeProperty("--burst-x");
            box.style.removeProperty("--burst-y");
            box.style.removeProperty("--pile-x");
            box.style.removeProperty("--pile-y");
            box.style.removeProperty("--pile-rotation");
        }, { once: true });
    });
}

collectionSearch.addEventListener("input", () => {
    renderSuggestions();
    renderCollection();
});
collectionSearch.addEventListener("blur", closeSearchSuggestions);
collectionSearch.addEventListener("keydown", event => {
    if (searchSuggestions.hidden) {
        return;
    }

    const optionCount = searchSuggestions.querySelectorAll('[role="option"]').length;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex = (activeSuggestionIndex + direction + optionCount) % optionCount;
        setActiveSuggestion(nextIndex);
    } else if (event.key === "Enter" && activeSuggestionIndex >= 0) {
        event.preventDefault();
        searchSuggestions.querySelectorAll('[role="option"]')[activeSuggestionIndex].click();
    } else if (event.key === "Escape") {
        event.stopPropagation();
        closeSearchSuggestions();
    }
});
collectionSort.addEventListener("change", renderCollection);
clearFiltersButton.addEventListener("click", () => {
    collectionSearch.value = "";
    selectedSeries.clear();
    selectedTypes.clear();
    seriesOptions.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    typeOptions.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    closeSearchSuggestions();
    renderCollection();
});

function setMenuOpen(isOpen) {
    window.clearTimeout(menuAnimationTimer);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", `${isOpen ? "Close" : "Open"} collection menu`);
    menuToggle.textContent = isOpen ? "Close" : "Menu";

    const canAnimate = window.matchMedia(
        "(min-width: 641px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (!canAnimate) {
        filtersPanel.hidden = !isOpen;
        menuScrim.hidden = !isOpen;
        filtersPanel.classList.toggle("is-open", isOpen);
        menuScrim.classList.toggle("is-visible", isOpen);
        return;
    }

    if (isOpen) {
        filtersPanel.hidden = false;
        menuScrim.hidden = false;
        requestAnimationFrame(() => {
            if (menuToggle.getAttribute("aria-expanded") === "true") {
                filtersPanel.classList.add("is-open");
                menuScrim.classList.add("is-visible");
            }
        });
    } else {
        filtersPanel.classList.remove("is-open");
        menuScrim.classList.remove("is-visible");
        menuAnimationTimer = window.setTimeout(() => {
            if (menuToggle.getAttribute("aria-expanded") === "false") {
                filtersPanel.hidden = true;
                menuScrim.hidden = true;
            }
        }, 280);
    }
}

menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
menuScrim.addEventListener("click", () => setMenuOpen(false));
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !filtersPanel.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

function setZoomOrigin(event) {
    const box = event.currentTarget;
    const bounds = box.getBoundingClientRect();
    const scale = Number.parseFloat(
        window.getComputedStyle(document.documentElement).getPropertyValue("--zoom-scale")
    );
    const overflowX = bounds.width * (scale - 1) / 2;
    const overflowY = bounds.height * (scale - 1) / 2;
    const x = bounds.left < overflowX
        ? "left"
        : window.innerWidth - bounds.right < overflowX ? "right" : "center";
    const y = bounds.top < overflowY
        ? "top"
        : window.innerHeight - bounds.bottom < overflowY ? "bottom" : "center";

    box.style.transformOrigin = `${x} ${y}`;
}

function clearZoomOrigin(event) {
    const box = event.currentTarget;

    if (!box.matches(":hover, :focus")) {
        box.style.removeProperty("transform-origin");
    }
}

function makeZoomable(box) {
    box.type = "button";
    box.setAttribute(
        "aria-label",
        box.dataset.name === "N/A" ? "Unassigned Funko tile" : box.dataset.name
    );
    box.addEventListener("pointerenter", setZoomOrigin);
    box.addEventListener("pointerleave", clearZoomOrigin);
    box.addEventListener("focus", setZoomOrigin);
    box.addEventListener("blur", clearZoomOrigin);
}

function createBox(details, className = "box") {
    const box = document.createElement("button");
    box.className = className;
    box.dataset.name = details.name;
    box.dataset.number = details.number;
    box.dataset.set = details.set;
    box.dataset.type = details.type || "N/A";

    if (details.image) {
        const image = document.createElement("img");
        const imagePath = `Resources/${encodeURI(details.image)}`;

        box.dataset.image = imagePath;
        image.src = imagePath;
        image.alt = "";
        image.loading = "lazy";
        box.append(image);
    }

    makeZoomable(box);
    return box;
}

function fillLastRow() {
    collection.querySelectorAll(".box-filler").forEach(filler => filler.remove());

    const columnCount = window.getComputedStyle(collection).gridTemplateColumns.trim().split(/\s+/).length;
    const boxCount = collection.querySelectorAll(".box").length;
    const fillerCount = boxCount ? (columnCount - boxCount % columnCount) % columnCount : 0;
    const fillers = document.createDocumentFragment();

    for (let index = 0; index < fillerCount; index += 1) {
        fillers.append(createBox(emptyDetails, "box box-filler"));
    }

    collection.append(fillers);
}

renderCollection();
window.addEventListener("resize", () => {
    if (shouldFillLastRow) {
        fillLastRow();
    }
});

collection.addEventListener("click", event => {
    const box = event.target.closest(".box");
    if (!box) {
        return;
    }

    popupFunkos = box.dataset.name === "N/A"
        ? []
        : [...collection.querySelectorAll(".box")].filter(item => item.dataset.name !== "N/A");
    currentFunkoIndex = popupFunkos.indexOf(box);
    detailsNavigation.hidden = currentFunkoIndex < 0;
    detailsPrevious.disabled = popupFunkos.length < 2;
    detailsNext.disabled = popupFunkos.length < 2;

    showFunkoDetails(box);
    detailsDialog.showModal();
});

function showFunkoDetails(box) {
    const hasImage = Boolean(box.dataset.image);
    detailsTitle.textContent = box.dataset.name === "N/A"
        ? "Unassigned Funko"
        : box.dataset.name;
    detailFields.name.textContent = box.dataset.name;
    detailFields.number.textContent = box.dataset.number;
    detailFields.set.textContent = box.dataset.set;
    detailFields.type.textContent = box.dataset.type;
    detailsImage.hidden = !hasImage;

    if (hasImage) {
        detailsImage.src = box.dataset.image;
        detailsImage.alt = `${box.dataset.name} in its box`;
    } else {
        detailsImage.removeAttribute("src");
        detailsImage.alt = "";
    }
}

function cycleFunko(direction) {
    if (popupFunkos.length < 2 || currentFunkoIndex < 0) {
        return;
    }

    currentFunkoIndex = (currentFunkoIndex + direction + popupFunkos.length) % popupFunkos.length;
    showFunkoDetails(popupFunkos[currentFunkoIndex]);
}

detailsPrevious.addEventListener("click", () => cycleFunko(-1));
detailsNext.addEventListener("click", () => cycleFunko(1));
detailsDialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        cycleFunko(-1);
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        cycleFunko(1);
    }
});
detailsDialog.addEventListener("close", () => {
    popupFunkos = [];
    currentFunkoIndex = -1;
});

detailsDialog.querySelector(".details__close").addEventListener("click", () => {
    detailsDialog.close();
});

detailsDialog.addEventListener("click", event => {
    if (event.target === detailsDialog) {
        detailsDialog.close();
    }
});