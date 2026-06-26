const Theme = {

    current: "light",

    switchButton: null,

    init() {

        this.switchButton = document.getElementById("themeSwitch");

        this.current = Storage.getTheme();

        this.apply(this.current);

        this.bind();

    },

    bind() {

        if (!this.switchButton) return;

        this.switchButton.addEventListener("click", () => {

            if (typeof ReaderUI !== "undefined") {

                ReaderUI.show();

            }

            this.toggle();

        });

    },

    toggle() {

        this.apply(
            this.current === "light"
                ? "dark"
                : "light"
        );

    },

    apply(theme) {

        this.current = theme;

        Storage.saveTheme(theme);

        document.body.classList.toggle(
            "dark",
            theme === "dark"
        );

        if (this.switchButton) {

            this.switchButton.classList.toggle(
                "active",
                theme === "dark"
            );

        }

        this.applyInterface();

        this.applyToIframe();

    },

    applyInterface() {

        const dark = this.current === "dark";

        document.documentElement.style.setProperty(
            "--topbar",
            dark ? "#1f1f1f" : "#fafafa"
        );

        document.documentElement.style.setProperty(
            "--sidebar",
            dark ? "#111111" : "#1f1f1f"
        );

        document.documentElement.style.setProperty(
            "--sidebar-hover",
            dark ? "#1d1d1d" : "#2f2f2f"
        );

        document.body.style.background =
            dark ? "#101010" : "#181818";

    },

    applyToIframe() {

        const iframe = document.getElementById("reader");

        if (!iframe) return;

        try {

            const doc =
                iframe.contentDocument ||
                iframe.contentWindow.document;

            if (!doc) return;

            const body = doc.body;

            body.style.background =
                this.current === "dark"
                    ? "#111111"
                    : "#ffffff";

            body.style.color =
                this.current === "dark"
                    ? "#efefef"
                    : "#222222";

            body.style.transition =
                "background .2s,color .2s";

            doc.querySelectorAll("a").forEach(a => {

                a.style.color =
                    this.current === "dark"
                        ? "#6ab4ff"
                        : "";

            });

        } catch (e) {}

    }

};