const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => [...document.querySelectorAll(selector)];

function isMobile() {
    return window.innerWidth <= 900;
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function debounce(callback, delay = 250) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

}

function save(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}

function load(key, fallback = null) {

    const value = localStorage.getItem(key);

    if (value === null)
        return fallback;

    try {

        return JSON.parse(value);

    } catch {

        return fallback;

    }

}

function chapterURL(file) {

    return "web_chapters/" + file;

}

function clamp(value, min, max) {

    return Math.min(
        Math.max(value, min),
        max
    );

}