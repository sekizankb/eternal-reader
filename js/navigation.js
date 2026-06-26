const Navigation = {

    prevButton: null,

    nextButton: null,

    initialized: false,

    init() {

        this.prevButton = $("#prevButton");
        this.nextButton = $("#nextButton");

        if (!this.initialized) {

            this.bind();

            this.initialized = true;

        }

    },

    bind() {

        this.prevButton.addEventListener("click", () => {

            Reader.prev();

        });

        this.nextButton.addEventListener("click", () => {

            Reader.next();

        });

        document.addEventListener("keydown", (e) => {

            if (isMobile()) return;

            const active = document.activeElement;

            if (
                active &&
                (
                    active.tagName === "INPUT" ||
                    active.tagName === "TEXTAREA" ||
                    active.isContentEditable
                )
            ) return;

            if (e.key === "ArrowLeft") {

                e.preventDefault();

                Reader.prev();

            }

            if (e.key === "ArrowRight") {

                e.preventDefault();

                Reader.next();

            }

        });

    },

    update() {

        this.prevButton.disabled =
            Reader.currentIndex <= 0;

        this.nextButton.disabled =
            Reader.currentIndex >=
            Reader.chapters.length - 1;

    }

};