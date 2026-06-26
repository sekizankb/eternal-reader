const Sidebar = {

    container: null,
    sidebar: null,
    overlay: null,
    menuButton: null,

    chapters: [],

    initialized: false,

    init(chapters) {

        this.container = $("#chapterList");
        this.sidebar = $("#sidebar");
        this.overlay = $("#overlay");
        this.menuButton = $("#menuButton");

        this.chapters = chapters;

        this.render();

        if (!this.initialized) {

            this.bind();

            this.initialized = true;

        }

    },

    render() {

        this.container.innerHTML = "";

        this.chapters.forEach((chapter, index) => {

            const item = document.createElement("div");

            item.className = "chapter";

            item.textContent = chapter.title;

            item.dataset.index = index;

            item.addEventListener("click", () => {

                Reader.open(index);

                this.close();

            });

            this.container.appendChild(item);

        });

    },

    bind() {

        this.menuButton.addEventListener("click", () => {

            this.toggle();

        });

        this.overlay.addEventListener("click", () => {

            this.close();

        });

        window.addEventListener("resize", () => {

            if (!isMobile()) {

                this.close();

            }

        });

    },

    highlight(index) {

        const items = $$(".chapter");

        items.forEach(item => {

            item.classList.remove("active");

        });

        const current = items[index];

        if (!current) return;

        current.classList.add("active");

        current.scrollIntoView({

            block: "nearest",

            behavior: "smooth"

        });

    },

    open() {

        if (!isMobile()) return;

        this.sidebar.classList.add("open");

        this.overlay.classList.add("show");

    },

    close() {

        this.sidebar.classList.remove("open");

        this.overlay.classList.remove("show");

    },

    toggle() {

        if (this.sidebar.classList.contains("open")) {

            this.close();

        } else {

            this.open();

        }

    }

};