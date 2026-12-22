let isHighContrastEnabled = localStorage.getItem('highContrastEnabled') === 'true';

if (typeof toggleHighContrast !== 'function') {
    function toggleHighContrast() {
        isHighContrastEnabled = !isHighContrastEnabled;
        localStorage.setItem('highContrastEnabled', String(isHighContrastEnabled));
        if (isHighContrastEnabled) {
            enableHighContrast();
        } else {
            disableHighContrast();
        }
    }
}

if (typeof enableHighContrast !== 'function') {
    function enableHighContrast() {
        document.body.classList.add('high-contrast');
    }
}

if (typeof disableHighContrast !== 'function') {
    function disableHighContrast() {
        document.body.classList.remove('high-contrast');
    }
}

let gcse = false;
let alevel = false;
let i = 0;

const GCSE = [
    "https://milangudka.com/Resources/Coursework/GCSE%20DT/GCSE%20DT%20Front%20Cover.png",
    "https://milangudka.com/Resources/Coursework/GCSE%20DT/GCSE%20DT%20Contextual%20Problem.png",
    "https://milangudka.com/Resources/Coursework/GCSE%20DT/GCSE%20DT%20Product%20Analysis.png",
    "https://milangudka.com/Resources/Coursework/GCSE%20DT/GCSE%20DT%20Design%20Ideas.png",
    "https://milangudka.com/Resources/Coursework/GCSE%20DT/GCSE%20DT%20Developed%20Ideas.png",
    "https://milangudka.com/Resources/Coursework/GCSE%20DT/GCSE%20DT%20Orthographic.png"
];

const ALevel = [
    "https://milangudka.com/Resources/Coursework/A-Level%20DT/A-Level%20DT%20Front%20Cover.png",
    "https://milangudka.com/Resources/Coursework/A-Level%20DT/A-Level%20DT%20Secondary%20Research.png",
    "https://milangudka.com/Resources/Coursework/A-Level%20DT/A-Level%20DT%20Design%20Concepts.png",
    "https://milangudka.com/Resources/Coursework/A-Level%20DT/A-Level%20DT%20Client%20Feedback.png",
    "https://milangudka.com/Resources/Coursework/A-Level%20DT/A-Level%20DT%20Assessing%20Feedback.png",
    "https://milangudka.com/Resources/Coursework/A-Level%20DT/A-Level%20DT%20Health%20%26%20Safety.png"
];

function GCSEDTPopup() {
    gcse = true;
    alevel = false;
    i = 0;
    popups();
}

function ALevelDTPopup() {
    alevel = true;
    gcse = false;
    i = 0;
    popups();
}

function popups() {
    const popup = document.querySelector('.popup');
    if (!popup) return;
    popup.style.display = 'block';
    generateDots();
    updateImage();
}

function popupClose() {
    const popup = document.querySelector('.popup');
    if (!popup) return;
    popup.style.display = 'none';
    gcse = false;
    alevel = false;
}

function next() {
    i = (i + 1) % getCurrentArray().length;
    updateImage();
}

function prev() {
    i = (i - 1 + getCurrentArray().length) % getCurrentArray().length;
    updateImage();
}

function updateImage() {
    const img = document.getElementById('popupImg');
    const array = getCurrentArray();
    if (img && array.length > 0) {
        img.src = array[i];
        updateDots();
    }
}

function getCurrentArray() {
    if (gcse) return GCSE;
    if (alevel) return ALevel;
    return [];
}

function generateDots() {
    const array = getCurrentArray();
    const dotsContainer = document.querySelector('.dots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    array.forEach((_, index) => {
        const dot = document.createElement('i');
        dot.classList.add('fa-solid', 'fa-circle');
        if (index === i) dot.classList.add('active');
        dot.addEventListener('click', () => {
            i = index;
            updateImage();
        });
        dotsContainer.appendChild(dot);
    });
}

function updateDots() {
    const dots = document.querySelectorAll('.dots i');
    dots.forEach((dot, index) => {
        if (index === i) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

if (isHighContrastEnabled) {
    enableHighContrast();
}
