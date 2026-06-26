const Reader = {

    iframe: null,
    title: null,

    chapters: [],
    currentIndex: -1,

    scrollHandler: null,

    init(chapters) {

        this.iframe = $("#reader");
        this.title = $("#chapterTitle");

        this.chapters = chapters;

        if (typeof ReaderUI !== "undefined") {

            ReaderUI.init();

        }

    },

    open(index) {

        if (index < 0) return;
        if (index >= this.chapters.length) return;
        if (this.currentIndex === index) return;

        if (typeof ReaderUI !== "undefined") {

            ReaderUI.show();

        }

        this.currentIndex = index;

        const chapter = this.chapters[index];

        this.title.textContent = chapter.title;

        Storage.saveChapter(chapter.file);

        this.highlight(index);

        Navigation.update();

        this.iframe.onload = () => {

            this.onLoaded(chapter);

        };

        this.iframe.src = chapterURL(chapter.file);

    },

    onLoaded(chapter) {

        const doc =
            this.iframe.contentDocument ||
            this.iframe.contentWindow.document;

        if (!doc) return;

        const body = doc.body;

        body.style.paddingBottom = "100px";
        body.style.fontSize = Storage.getFont() + "px";
        body.style.lineHeight = "2";
        body.style.maxWidth = "900px";
        body.style.margin = "0 auto";
        body.style.paddingLeft = "22px";
        body.style.paddingRight = "22px";
        body.style.boxSizing = "border-box";

        Theme.applyToIframe();

        const win = this.iframe.contentWindow;

        win.scrollTo({
            top: Storage.getScroll(chapter.file),
            behavior: "instant"
        });

        if (this.scrollHandler) {

            win.removeEventListener(
                "scroll",
                this.scrollHandler
            );

        }

        this.scrollHandler = () => {

            Storage.saveScroll(
                chapter.file,
                win.scrollY
            );

        };

        win.addEventListener(
            "scroll",
            this.scrollHandler,
            {
                passive: true
            }
        );

        if (typeof ReaderUI !== "undefined") {

            ReaderUI.bind(win);

        }

    },

    applyFontSize() {

        const doc =
            this.iframe.contentDocument ||
            this.iframe.contentWindow.document;

        if (!doc) return;

        doc.body.style.fontSize =
            Storage.getFont() + "px";

    },

    increaseFont() {

        Storage.increaseFont();

        this.applyFontSize();

    },

    decreaseFont() {

        Storage.decreaseFont();

        this.applyFontSize();

    },

    highlight(index) {

        if (typeof Sidebar.highlight === "function") {

            Sidebar.highlight(index);

            return;

        }

        $$(".chapter").forEach((item, i) => {

            item.classList.toggle(
                "active",
                i === index
            );

        });

    },

    next() {

        this.open(
            this.currentIndex + 1
        );

    },

    prev() {

        this.open(
            this.currentIndex - 1
        );

    },

    current() {

        return this.chapters[
            this.currentIndex
        ];

    }

};