const Theme = {

    current: "light",

    init() {

        this.current = Storage.getTheme();

        this.apply(this.current);

    },

    toggle() {

        if (this.current === "light") {

            this.apply("dark");

        } else {

            this.apply("light");

        }

    },

    apply(theme) {

        this.current = theme;

        Storage.saveTheme(theme);

        document.body.classList.toggle(
            "dark",
            theme === "dark"
        );

        this.applyToIframe();

    },

    applyToIframe() {

        const iframe = $("#reader");

        if (!iframe) return;

        try {

            const doc =
                iframe.contentDocument ||
                iframe.contentWindow.document;

            if (!doc) return;

            const body = doc.body;

            if (this.current === "dark") {

                body.style.background = "#111";
                body.style.color = "#eee";

                doc.querySelectorAll("a").forEach(a => {

                    a.style.color = "#6ab4ff";

                });

            } else {

                body.style.background = "#fff";
                body.style.color = "#222";

                doc.querySelectorAll("a").forEach(a => {

                    a.style.color = "";

                });

            }

        } catch (e) {

            console.error(e);

        }

    }

};