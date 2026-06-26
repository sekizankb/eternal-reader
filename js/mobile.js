const Mobile = {

    startX: 0,
    startY: 0,

    lastScroll: 0,

    reader: null,

    init() {

        this.reader = $("#reader");

        this.bindTouch();

        this.bindResize();

        this.fixViewport();

    },

    bindTouch() {

        document.addEventListener("touchstart", e => {

            this.startX = e.touches[0].clientX;
            this.startY = e.touches[0].clientY;

        }, { passive:true });

        document.addEventListener("touchend", e => {

            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;

            const dx = endX - this.startX;
            const dy = endY - this.startY;

            if(Math.abs(dx) < 80) return;
            if(Math.abs(dx) < Math.abs(dy)) return;

            if(dx > 80){

                Sidebar.open();

            }

            if(dx < -80){

                Sidebar.close();

            }

        }, { passive:true });

    },

    bindResize(){

        window.addEventListener("resize",()=>{

            this.fixViewport();

        });

    },

    fixViewport(){

        const vh = window.innerHeight * 0.01;

        document.documentElement
            .style
            .setProperty("--vh",`${vh}px`);

    },

    bindReader(){

        const iframe = $("#reader");

        iframe.onload=()=>{

            try{

                const win=iframe.contentWindow;

                win.addEventListener("scroll",()=>{

                    this.handleScroll(win.scrollY);

                },{passive:true});

            }
            catch(e){}

        };

    },

    handleScroll(scroll){

        const topbar=document.querySelector(".topbar");

        if(!isMobile()) return;

        if(scroll>this.lastScroll+20){

            topbar.style.transform="translateY(-100%)";

        }

        if(scroll<this.lastScroll-20){

            topbar.style.transform="translateY(0)";

        }

        this.lastScroll=scroll;

    }

};