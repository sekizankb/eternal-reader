const Search = {

    input: null,

    initialized: false,

    init() {

        this.input = $("#search");

        if (!this.initialized) {

            this.bind();

            this.initialized = true;

        }

    },

    bind() {

        this.input.addEventListener(

            "input",

            debounce(() => {

                this.filter();

            }, 120)

        );

        this.input.addEventListener(

            "keydown",

            (e) => {

                if (e.key === "Escape") {

                    this.clear();

                }

            }

        );

    },

    filter() {

        const keyword = this.input.value
            .trim()
            .toLowerCase();

        const items = $$(".chapter");

        items.forEach(item => {

            const visible = item.textContent
                .toLowerCase()
                .includes(keyword);

            item.style.display = visible
                ? ""
                : "none";

        });

    },

    clear() {

        this.input.value = "";

        this.filter();

    },

    focus() {

        this.input.focus();

    }

};