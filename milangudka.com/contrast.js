document.addEventListener('DOMContentLoaded', () => {
    const savedContrastSetting = localStorage.getItem('highContrastEnabled') === 'true';
    if (savedContrastSetting) {
        enableHighContrast();
    } else {
        disableHighContrast();
    }
});

function menu() {
    const menuList = document.querySelector('.menuList');
    if (!menuList) return;
    menuList.classList.toggle('open');
}

function enableHighContrast() {
    document.body.classList.add('high-contrast');
    document.body.setAttribute('data-contrast', 'on');
    localStorage.setItem('highContrastEnabled', 'true');
}

function disableHighContrast() {
    document.body.classList.remove('high-contrast');
    document.body.setAttribute('data-contrast', 'off');
    localStorage.setItem('highContrastEnabled', 'false');
}

function toggleHighContrast() {
    const isEnabled = document.body.classList.toggle('high-contrast');
    if (isEnabled) {
        enableHighContrast();
    } else {
        disableHighContrast();
    }
}
