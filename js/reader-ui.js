const ReaderUI = {

    topbar: null,
    menu: null,

    hidden: false,
    win: null,

    init() {

        this.topbar = document.querySelector(".topbar");
        this.menu = document.getElementById("menuButton");

    },

    bind(win) {

        this.win = win;

        this.show();

        if (this._pointer) {

            win.removeEventListener(
                "pointerup",
                this._pointer
            );

        }

        this._pointer = (e) => {

            if (e.button !== 0) return;

            if (
                e.target.closest("a") ||
                e.target.closest("button") ||
                e.target.closest("input") ||
                e.target.closest("textarea")
            ) return;

            if (
                document
                    .getElementById("sidebar")
                    ?.classList
                    .contains("open")
            ) return;

            if (
                document
                    .getElementById("settingsPanel")
                    ?.classList
                    .contains("show")
            ) return;

            this.toggle();

        };

        win.addEventListener(
            "pointerup",
            this._pointer,
            {
                passive: true
            }
        );

    },

    toggle() {

        this.hidden
            ? this.show()
            : this.hide();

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