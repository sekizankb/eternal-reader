const ReaderUI = {

    topbar: null,
    menu: null,
    reader: null,

    lastY: 0,
    hidden: false,

    init() {

        this.topbar = document.querySelector(".topbar");
        this.menu = document.getElementById("menuButton");
        this.reader = document.getElementById("reader");

    },

    bind(win) {

        this.lastY = win.scrollY;

        win.addEventListener(
            "scroll",
            () => this.onScroll(win),
            { passive: true }
        );

    },

    onScroll(win) {

        const y = win.scrollY;

        if (y < 40) {

            this.show();

            this.lastY = y;

            return;

        }

        if (y > this.lastY + 12) {

            this.hide();

        }

        else if (y < this.lastY - 12) {

            this.show();

        }

        this.lastY = y;

    },

    hide() {

        if (this.hidden) return;

        this.hidden = true;

        this.topbar.classList.add("reading");

        if (this.menu) {

            this.menu.classList.add("reading");

        }

    },

    show() {

        if (!this.hidden) return;

        this.hidden = false;

        this.topbar.classList.remove("reading");

        if (this.menu) {

            this.menu.classList.remove("reading");

        }

    }

};