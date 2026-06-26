let chapters = [];

async function loadChapters() {

    const response = await fetch("chapters.json");

    chapters = await response.json();

}

function setupSettings() {

    const panel = document.getElementById("settingsPanel");
    const overlay = document.getElementById("settingsOverlay");

    const openButton = document.getElementById("settingsButton");

    const plus = document.getElementById("fontPlus");
    const minus = document.getElementById("fontMinus");

    const value = document.getElementById("fontValue");

    function updateFontLabel() {

        value.textContent = Storage.getFont() + " px";

    }

    updateFontLabel();

    openButton.addEventListener("click", () => {

        panel.classList.add("show");
        overlay.classList.add("show");

    });

    overlay.addEventListener("click", () => {

        panel.classList.remove("show");
        overlay.classList.remove("show");

    });

    plus.addEventListener("click", () => {

        Reader.increaseFont();

        updateFontLabel();

    });

    minus.addEventListener("click", () => {

        Reader.decreaseFont();

        updateFontLabel();

    });

    document.addEventListener("keydown", e => {

        if (e.key === "Escape") {

            panel.classList.remove("show");
            overlay.classList.remove("show");

        }

    });

}

async function start() {

    await loadChapters();

    Reader.init(chapters);

    Sidebar.init(chapters);

    Search.init();

    Navigation.init();

    Mobile.init();

    Theme.init();

    setupSettings();

    const last = Storage.getChapter();

    if (last) {

        const index = chapters.findIndex(
            c => c.file === last
        );

        if (index !== -1) {

            Reader.open(index);

        } else {

            Reader.open(0);

        }

    } else {

        Reader.open(0);

    }

    Navigation.update();

}

window.addEventListener(
    "DOMContentLoaded",
    start
);