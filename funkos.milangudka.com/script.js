const collection = document.querySelector(".collection");
const detailsDialog = document.querySelector(".details");
const boxCount = 226;
const detailsTitle = document.querySelector("#details-title");
const detailsImage = document.querySelector(".details__image");
const detailFields = {
    name: document.querySelector('[data-detail="name"]'),
    number: document.querySelector('[data-detail="number"]'),
    set: document.querySelector('[data-detail="set"]')
};
const emptyDetails = { name: "N/A", number: "N/A", set: "N/A", image: "" };
const funkoItems = [
    { name: "Human Torch", number: "1517", set: "Fantastic Four: First Steps", image: "Fantastic Four First Steps - Human Torch - 1517.png" },
    { name: "Kingpin", number: "1336", set: "Echo", image: "Echo - Kingpin - 1336.png" },
    { name: "Echo", number: "1335", set: "Echo", image: "Echo - Echo - 1335.png" },
    { name: "Thaddeus Ross", number: "382", set: "Captain America", image: "Captain America - Thaddeus Ross - 382.png" },
    { name: "The Leader", number: "1368", set: "Captain America", image: "Captain America - The Leader - 1368.png" },
    { name: "Falcon", number: "1365", set: "Captain America", image: "Captain America - Falcon - 1365.png" },
    { name: "Captain Marvel", number: "1249", set: "The Marvels", image: "The Marvels - Captain Marvel - 1249.png" },
    { name: "Ms Marvel", number: "1251", set: "The Marvels", image: "The Marvels - Ms Marvel - 1251.png" },
    { name: "Gravik", number: "1331", set: "Secret Invasion", image: "Secret Invasion - Gravik - 1331.png" },
    { name: "Drax", number: "1209", set: "Guardians of the Galaxy", image: "Guardians of the Galaxy - Drax - 1209.png" },
    { name: "Okoye", number: "1100", set: "Wakanda Forever", image: "Wakanda Forever - Okoye - 1100.png" },
    { name: "M.O.D.O.K.", number: "1140", set: "Ant-Man and the Wasp: Quantumania", image: "Ant-Man and the Wasp Quantumania - MODOK - 1140.png" },
    { name: "Kang", number: "1139", set: "Ant-Man and the Wasp: Quantumania", image: "Ant-Man and the Wasp Quantumania - Kang - 1139.png" },
    { name: "Wasp", number: "1138", set: "Ant-Man and the Wasp: Quantumania", image: "Ant-Man and the Wasp Quantumania - Wasp - 1138.png" },
    { name: "Kraglin", number: "1209", set: "Guardians of the Galaxy", image: "Guardians of the Galaxy - Kraglin - 1209.png" },
    { name: "Nakia", number: "1101", set: "Wakanda Forever", image: "Wakanda Forever - Nakia - 1101.png" },
    { name: "Black Panther", number: "1102", set: "Wakanda Forever", image: "Wakanda Forever - Black Panther - 1102.png" },
    { name: "King Namor", number: "1175", set: "Wakanda Forever", image: "Wakanda Forever - King Namor - 1175.png" },
    { name: "Ironheart MK 2", number: "1176", set: "Wakanda Forever", image: "Wakanda Forever - Ironheart MK 2 - 1176.png" },
    { name: "She-Hulk", number: "1126", set: "She-Hulk", image: "She-Hulk - She-Hulk - 1126.png" },
    { name: "She-Hulk", number: "1127", set: "She-Hulk", image: "She-Hulk - She-Hulk - 1127.png" },
    { name: "Nikki", number: "1133", set: "She-Hulk", image: "She-Hulk - Nikki - 1133.png" },
    { name: "Hulk", number: "1130", set: "She-Hulk", image: "She-Hulk - Hulk - 1130.png" },
    { name: "Abomination", number: "1129", set: "She-Hulk", image: "She-Hulk - Abomination - 1129.png" },
    { name: "Jennifer", number: "1128", set: "She-Hulk", image: "She-Hulk - Jennifer - 1128.png" }
];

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
        box.dataset.name === "N/A" ? "Unassigned Funko tile" : `Funko Pop! ${box.dataset.name}`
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

const boxes = document.createDocumentFragment();
for (let index = 0; index < boxCount; index += 1) {
    boxes.append(createBox(funkoItems[index] || emptyDetails));
}
collection.append(boxes);

function fillLastRow() {
    collection.querySelectorAll(".box-filler").forEach(filler => filler.remove());

    const columnCount = window.getComputedStyle(collection).gridTemplateColumns.trim().split(/\s+/).length;
    const fillerCount = (columnCount - boxCount % columnCount) % columnCount;
    const fillers = document.createDocumentFragment();

    for (let index = 0; index < fillerCount; index += 1) {
        fillers.append(createBox(emptyDetails, "box box-filler"));
    }

    collection.append(fillers);
}

fillLastRow();
window.addEventListener("resize", fillLastRow);

collection.addEventListener("click", event => {
    const box = event.target.closest(".box");
    if (!box) {
        return;
    }

    const hasImage = Boolean(box.dataset.image);
    detailsTitle.textContent = box.dataset.name === "N/A"
        ? "Unassigned Funko"
        : `Funko Pop! ${box.dataset.name}`;
    detailFields.name.textContent = box.dataset.name;
    detailFields.number.textContent = box.dataset.number;
    detailFields.set.textContent = box.dataset.set;
    detailsImage.hidden = !hasImage;

    if (hasImage) {
        detailsImage.src = box.dataset.image;
        detailsImage.alt = `Funko Pop! ${box.dataset.name} in its box`;
    } else {
        detailsImage.removeAttribute("src");
        detailsImage.alt = "";
    }

    detailsDialog.showModal();
});

detailsDialog.querySelector(".details__close").addEventListener("click", () => {
    detailsDialog.close();
});

detailsDialog.addEventListener("click", event => {
    if (event.target === detailsDialog) {
        detailsDialog.close();
    }
});