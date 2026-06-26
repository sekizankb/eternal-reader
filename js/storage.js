const Storage = {

    keys: {

        chapter: "reader.chapter",

        scroll: "reader.scroll",

        theme: "reader.theme",

        font: "reader.font"

    },

    saveChapter(file) {

        save(this.keys.chapter, file);

    },

    getChapter() {

        return load(this.keys.chapter, null);

    },

    saveScroll(file, scroll) {

        const data = load(this.keys.scroll, {});

        data[file] = scroll;

        save(this.keys.scroll, data);

    },

    getScroll(file) {

        const data = load(this.keys.scroll, {});

        return data[file] ?? 0;

    },

    saveTheme(theme) {

        save(this.keys.theme, theme);

    },

    getTheme() {

        return load(this.keys.theme, "light");

    },

    saveFont(size) {

        size = Math.max(16, Math.min(40, Number(size)));

        save(this.keys.font, size);

    },

    getFont() {

        let size = Number(load(this.keys.font, 24));

        if (isNaN(size)) size = 24;

        return Math.max(16, Math.min(40, size));

    },

    increaseFont() {

        const size = this.getFont() + 2;

        this.saveFont(size);

        return this.getFont();

    },

    decreaseFont() {

        const size = this.getFont() - 2;

        this.saveFont(size);

        return this.getFont();

    },

    clear() {

        Object.values(this.keys).forEach(key => {

            localStorage.removeItem(key);

        });

    }

};