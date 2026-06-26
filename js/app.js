let chapters = [];

async function loadChapters() {

    const response = await fetch("chapters.json");

    chapters = await response.json();

}

async function start() {

    await loadChapters();

    Reader.init(chapters);

    Sidebar.init(chapters);

    Search.init();

    Navigation.init();

    Mobile.init();

    Theme.init();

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