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
const welcomeDialog = document.querySelector(".welcome");
const welcomeDismissalKey = "funko-welcome-dismissed";
let hasDismissedWelcome = false;
try {
    hasDismissedWelcome = window.localStorage.getItem(welcomeDismissalKey) === "true";
} catch (error) {
    console.error("Could not read the welcome message dismissal.", error);
}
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
    { name: "Jennifer", number: "1128", set: "She-Hulk: Attorney at Law", image: "She-Hulk - Jennifer - 1128.png" },
    { name: "Najma", number: "1081", set: "Ms Marvel", image: "Ms Marvel - Najma - 1081.png" },
    { name: "Red Dagger", number: "1080", set: "Ms Marvel", image: "Ms Marvel - Red Dagger - 1080.png" },
    { name: "Bruno", number: "1079", set: "Ms Marvel", image: "Ms Marvel - Bruno - 1079.png" },
    { name: "Kamala Khan", number: "1078", set: "Ms Marvel", image: "Ms Marvel - Kamala Khan - 1078.png" },
    { name: "Ms Marvel", number: "1077", set: "Ms Marvel", image: "Ms Marvel - Ms Marvel - 1077.png" },
    { name: "Aisha", number: "1082", set: "Ms Marvel", image: "Ms Marvel - Aisha - 1082.png" },
    { name: "Mighty Thor", number: "1076", set: "Thor: Love and Thunder", image: "Thor Love and Thunder - Mighty Thor - 1076.png" },
    { name: "Doctor Strange", number: "1000", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Doctor Strange - 1000.png" },
    { name: "Wong", number: "1001", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Wong - 1001.png" },
    { name: "America Chavez", number: "1002", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - America Chavez - 1002.png" },
    { name: "Master Mordo", number: "1003", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Master Mordo - 1003.png" },
    { name: "Supreme Strange", number: "1005", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Supreme Strange - 1005.png" },
    { name: "Hawkeye", number: "1211", set: "Hawkeye", image: "Hawkeye - Hawkeye - 1211.png" },
    { name: "Kate Bishop", number: "1212", set: "Hawkeye", image: "Hawkeye - Kate Bishop - 1212.png" },
    { name: "Yelena", number: "1213", set: "Hawkeye", image: "Hawkeye - Yelena - 1213.png" },
    { name: "Maya Lopez", number: "1214", set: "Hawkeye", image: "Hawkeye - Maya Lopez - 1214.png" },
    { name: "Ikaris", number: "727", set: "Eternals", image: "Eternals - Ikaris - 727.png" },
    { name: "Sersi", number: "728", set: "Eternals", image: "Eternals - Sersi - 728.png" },
    { name: "Thena", number: "729", set: "Eternals", image: "Eternals - Thena - 729.png" },
    { name: "T'Challa Star-Lord", number: "871", set: "What If...?", image: "What If - TChalla Star-Lord - 871.png" },
    { name: "Captain Carter", number: "870", set: "What If...?", image: "What If - Captain Carter - 870.png" },
    { name: "Gamora", number: "873", set: "What If...?", image: "What If - Gamora - 873.png" },
    { name: "Doctor Strange Supreme", number: "874", set: "What If...?", image: "What If - Doctor Strange Supreme - 874.png" },
    { name: "The Watcher", number: "928", set: "What If...?", image: "What If - The Watcher - 928.png" },
    { name: "Zombie Falcon", number: "942", set: "What If...?", image: "What If - Zombie Falcon - 942.png" },
    { name: "Zombie Scarlet Witch", number: "943", set: "What If...?", image: "What If - Zombie Scarlet Witch - 943.png" },
    { name: "Zombie Strange", number: "946", set: "What If...?", image: "What If - Zombie Strange - 946.png" },
    { name: "Katy", number: "852", set: "Shang-Chi and the Legend of the Ten Rings", image: "Shang-Chi and the Legend of the Ten Rings - Katy - 852.png" },
    { name: "Wenwu", number: "851", set: "Shang-Chi and the Legend of the Ten Rings", image: "Shang-Chi and the Legend of the Ten Rings - Wenwu - 851.png" },
    { name: "Jiang Li", number: "848", set: "Shang-Chi and the Legend of the Ten Rings", image: "Shang-Chi and the Legend of the Ten Rings - Jiang Li - 848.png" },
    { name: "Shang-Chi", number: "844", set: "Shang-Chi and the Legend of the Ten Rings", image: "Shang-Chi and the Legend of the Ten Rings - Shang-Chi - 844.png" },
    { name: "Green Goblin", number: "1165", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - Green Goblin - 1165.png" },
    { name: "Electro", number: "1164", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - Electro - 1164.png" },
    { name: "Doctor Strange", number: "1162", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - Doctor Strange - 1162.png" },
    { name: "Ned", number: "925", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - Ned - 925.png" },
    { name: "MJ", number: "924", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - MJ - 924.png" },
    { name: "Miek", number: "1045", set: "Thor: Love and Thunder", image: "Thor Love and Thunder - Miek - 1045.png" },
    { name: "Korg", number: "1044", set: "Thor: Love and Thunder", image: "Thor Love and Thunder - Korg - 1044.png" },
    { name: "Gorr", number: "1043", set: "Thor: Love and Thunder", image: "Thor Love and Thunder - Gorr - 1043.png" },
    { name: "Mighty Thor", number: "1041", set: "Thor: Love and Thunder", image: "Thor Love and Thunder - Mighty Thor - 1041.png" },
    { name: "Thor", number: "1040", set: "Thor: Love and Thunder", image: "Thor Love and Thunder - Thor - 1040.png" },
    { name: "Sara", number: "1006", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Sara - 1006.png" },
    { name: "Defender Strange", number: "1009", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Defender Strange - 1009.png" },
    { name: "Sinister Strange", number: "1030", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Sinister Strange - 1030.png" },
    { name: "America Chavez", number: "1031", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - America Chavez - 1031.png" },
    { name: "Spider-Man (Integrated Suit)", number: "913", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - Spider-Man (Integrated Suit) - 913.png" },
    { name: "Doctor Strange", number: "912", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - Doctor Strange - 912.png" },
    { name: "Spider-Man (Black & Gold Suit)", number: "911", set: "Spider-Man: No Way Home", image: "Spider-Man No Way Home - Spider-Man (Black & Gold Suit) - 911.png" },
    { name: "Arthur Harrow", number: "1051", set: "Moon Knight", image: "Moon Knight - Arthur Harrow - 1051.png" },
    { name: "Dead Strange", number: "1032", set: "Doctor Strange in the Multiverse of Madness", image: "Doctor Strange Multiverse of Madness - Dead Strange - 1032.png" },
    { name: "Gilgamesh", number: "730", set: "Eternals", image: "Eternals - Gilgamesh - 730.png" },
    { name: "Kingo", number: "731", set: "Eternals", image: "Eternals - Kingo - 731.png" },
    { name: "Sprite", number: "732", set: "Eternals", image: "Eternals - Sprite - 732.png" },
    { name: "Ajak", number: "735", set: "Eternals", image: "Eternals - Ajak - 735.png" },
    { name: "Phastos", number: "736", set: "Eternals", image: "Eternals - Phastos - 736.png" },
    { name: "Shang-Chi", number: "843", set: "Shang-Chi and the Legend of the Ten Rings", image: "Shang-Chi and the Legend of the Ten Rings - Shang-Chi - 843.png" },
    { name: "Sprite", number: "742", set: "Eternals", image: "Eternals - Sprite - 742.png" },
    { name: "Sersi", number: "741", set: "Eternals", image: "Eternals - Sersi - 741.png" },
    { name: "Dane Whitman", number: "738", set: "Eternals", image: "Eternals - Dane Whitman - 738.png" },
    { name: "Kro", number: "737", set: "Eternals", image: "Eternals - Kro - 737.png" },
    { name: "Zombie Hunter Spidey", number: "947", set: "What If...?", image: "What If - Zombie Hunter Spidey - 947.png" },
    { name: "Zombie Captain America", number: "948", set: "What If...?", image: "What If - Zombie Captain America - 948.png" },
    { name: "Captain Carter", number: "968", set: "What If...?", image: "What If - Captain Carter - 968.png" },
    { name: "Infinity Killmonger", number: "969", set: "What If...?", image: "What If - Infinity Killmonger - 969.png" },
    { name: "Queen General Ramonda", number: "971", set: "What If...?", image: "What If - Queen General Ramonda - 971.png" },
    { name: "Mobius", number: "896", set: "Loki", image: "Loki - Mobius - 896.png" },
    { name: "Loki", number: "895", set: "Loki", image: "Loki - Loki - 895.png" },
    { name: "President Loki", number: "898", set: "Loki", image: "Loki - President Loki - 898.png" },
    { name: "Ravonna Renslayer", number: "899", set: "Loki", image: "Loki - Ravonna Renslayer - 899.png" },
    { name: "Kid Loki", number: "900", set: "Loki", image: "Loki - Kid Loki - 900.png" },
    { name: "Boastful Loki", number: "984", set: "Loki", image: "Loki - Boastful Loki - 984.png" },
    { name: "Taskmaster", number: "605", set: "Black Widow", image: "Black Widow - Taskmaster - 605.png" },
    { name: "Natasha Romanoff", number: "603", set: "Black Widow", image: "Black Widow - Natasha Romanoff - 603.png" },
    { name: "Happy Hogan", number: "472", set: "Spider-Man: Far From Home", image: "Spider-Man Far From Home - Happy Hogan - 472.png" },
    { name: "MJ", number: "471", set: "Spider-Man: Far From Home", image: "Spider-Man Far From Home - MJ - 471.png" },
    { name: "Monica Rambeau", number: "825", set: "WandaVision", image: "WandaVision - Monica Rambeau - 825.png" },
    { name: "Mysterio", number: "473", set: "Spider-Man: Far From Home", image: "Spider-Man Far From Home - Mysterio - 473.png" },
    { name: "Molten Man", number: "474", set: "Spider-Man: Far From Home", image: "Spider-Man Far From Home - Molten Man - 474.png" },
    { name: "Hydro-Man", number: "475", set: "Spider-Man: Far From Home", image: "Spider-Man Far From Home - Hydro-Man - 475.png" },
    { name: "J. Jonah Jameson", number: "621", set: "Spider-Man: Far From Home", image: "Spider-Man Far From Home - J. Jonah Jameson - 621.png" },
    { name: "Captain Marvel", number: "516", set: "Captain Marvel", image: "Captain Marvel - Captain Marvel - 516.png" },
    { name: "Minn-Erva", number: "487", set: "Captain Marvel", image: "Captain Marvel - Minn-Erva - 487.png" },
    { name: "Ronan", number: "448", set: "Captain Marvel", image: "Captain Marvel - Ronan - 448.png" },
    { name: "Korath", number: "437", set: "Captain Marvel", image: "Captain Marvel - Korath - 437.png" },
    { name: "Ant-Man", number: "340", set: "Ant-Man and the Wasp", image: "Ant-Man and the Wasp - Ant-Man - 340.png" },
    { name: "Iron Man", number: "285", set: "Avengers: Infinity War", image: "Avengers Infinity War - Iron Man - 285.png" },
    { name: "Thor", number: "286", set: "Avengers: Infinity War", image: "Avengers Infinity War - Thor - 286.png" },
    { name: "Iron Spider", number: "287", set: "Avengers: Infinity War", image: "Avengers Infinity War - Iron Spider - 287.png" },
    { name: "Hulkbuster", number: "294", set: "Avengers: Infinity War", image: "Avengers Infinity War - Hulkbuster - 294.png", type: "Super Pop!" },
    { name: "Hulk", number: "478", set: "Avengers: Endgame", image: "Avengers Endgame - Hulk - 478.png", type: "Super Pop!" },
    { name: "Bruce Banner", number: "755", set: "The Avengers", image: "Avengers - Bruce Banner - 755.png", type: "Super Pop!" },
    { name: "Tony Stark", number: "756", set: "The Avengers", image: "Avengers - Tony Stark - 756.png", type: "Super Pop!" }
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
let shouldFillLastRow = hasDismissedWelcome;
let activeSuggestionIndex = -1;
let popupFunkos = [];
let currentFunkoIndex = -1;
let shouldAnimateInitialLoad = hasDismissedWelcome;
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

if (hasDismissedWelcome) {
    renderCollection();
}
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

welcomeDialog.addEventListener("close", () => {
    const wasFirstWelcome = !hasDismissedWelcome;
    hasDismissedWelcome = true;

    try {
        window.localStorage.setItem(welcomeDismissalKey, "true");
    } catch (error) {
        console.error("Could not save the welcome message dismissal.", error);
    }

    if (wasFirstWelcome) {
        renderCollection();
        animateInitialFunkoLoad();
    }
});

welcomeDialog.querySelector(".welcome__close").addEventListener("click", () => {
    welcomeDialog.close();
});

welcomeDialog.querySelector(".welcome__continue").addEventListener("click", () => {
    welcomeDialog.close();
});

welcomeDialog.addEventListener("click", event => {
    if (event.target === welcomeDialog) {
        welcomeDialog.close();
    }
});

if (!hasDismissedWelcome) {
    welcomeDialog.showModal();
}

function showFunkoDetails(box) {
    const hasImage = Boolean(box.dataset.image);
    detailsTitle.textContent = box.dataset.name === "N/A"
        ? "Unassigned Funko"
        : box.dataset.name;
    detailFields.name.textContent = box.dataset.name;
    detailFields.number.textContent = box.dataset.number;
    detailFields.set.textContent = box.dataset.set;
    detailFields.type.textContent = box.dataset.type;
    detailFields.set.disabled = box.dataset.set === "N/A";
    detailFields.type.disabled = box.dataset.type === "N/A";
    detailsImage.hidden = !hasImage;

    if (hasImage) {
        detailsImage.src = box.dataset.image;
        detailsImage.alt = `${box.dataset.name} in its box`;
    } else {
        detailsImage.removeAttribute("src");
        detailsImage.alt = "";
    }
}

function filterByDetail(filterButton) {
    const filterType = filterButton.dataset.detailFilter;
    const value = filterButton.textContent.trim();

    if ((filterType !== "set" && filterType !== "type") || !value || value === "N/A") {
        return;
    }

    detailsDialog.close();
    collectionSearch.value = "";
    selectedSeries.clear();
    selectedTypes.clear();

    const selectedValues = filterType === "set" ? selectedSeries : selectedTypes;
    const selectedOptions = filterType === "set" ? seriesOptions : typeOptions;
    selectedValues.add(value);
    selectedOptions.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = selectedValues.has(checkbox.value);
    });
    (filterType === "set" ? typeOptions : seriesOptions)
        .querySelectorAll('input[type="checkbox"]')
        .forEach(checkbox => {
            checkbox.checked = false;
        });

    closeSearchSuggestions();
    renderCollection();

    const firstResult = collection.querySelector(".box[data-image]");
    if (firstResult) {
        firstResult.focus({ preventScroll: true });
    }
    collection.scrollIntoView({ block: "start" });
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
detailsDialog.querySelector(".details__list").addEventListener("click", event => {
    const filterButton = event.target.closest("[data-detail-filter]");
    if (filterButton) {
        filterByDetail(filterButton);
    }
});