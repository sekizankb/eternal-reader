const chapterList = document.getElementById("chapterList");
const reader = document.getElementById("reader");
const search = document.getElementById("search");

const chapterTitle = document.getElementById("chapterTitle");

const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const menuButton = document.getElementById("menuButton");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

let chapters = [];
let currentIndex = 0;

fetch("chapters.json")
.then(r => r.json())
.then(data => {

    chapters = data;

    if(typeof chapters[0] === "string"){
        chapters = chapters.map(name => ({
            title: name
                .replace(".xhtml","")
                .replace(".html",""),
            file: name
        }));
    }

    renderList(chapters);

    let last = localStorage.getItem("lastChapter");

    if(last){

        let index = chapters.findIndex(c => c.file === last);

        if(index !== -1){
            openChapter(index);
            return;
        }

    }

    openChapter(0);

});

function renderList(list){

    chapterList.innerHTML = "";

    list.forEach(ch=>{

        let realIndex = chapters.findIndex(c=>c.file===ch.file);

        let div = document.createElement("div");

        div.className="chapter";

        if(realIndex===currentIndex)
            div.classList.add("active");

        div.innerText=ch.title;

        div.onclick=()=>{

            openChapter(realIndex);

        };

        chapterList.appendChild(div);

    });

}

function openChapter(index){

    if(index<0) return;

    if(index>=chapters.length) return;

    currentIndex=index;

    reader.src="chapters/"+encodeURIComponent(chapters[index].file);

    chapterTitle.innerText=chapters[index].title;

    localStorage.setItem("lastChapter",chapters[index].file);

    renderList(filterList());

    closeMenu();

}

function filterList(){

    const q=search.value.toLowerCase();

    if(q==="") return chapters;

    return chapters.filter(c=>
        c.title.toLowerCase().includes(q)
    );

}

search.oninput=()=>{

    renderList(filterList());

}

prevButton.onclick=()=>{

    openChapter(currentIndex-1);

}

nextButton.onclick=()=>{

    openChapter(currentIndex+1);

}

function openMenu(){

    sidebar.classList.add("open");

    overlay.classList.add("show");

}

function closeMenu(){

    sidebar.classList.remove("open");

    overlay.classList.remove("show");

}

menuButton.onclick=()=>{

    if(sidebar.classList.contains("open")){

        closeMenu();

    }else{

        openMenu();

    }

}

overlay.onclick=closeMenu;

/* Swipe */

let startX=0;

document.addEventListener("touchstart",(e)=>{

    startX=e.touches[0].clientX;

});

document.addEventListener("touchend",(e)=>{

    let endX=e.changedTouches[0].clientX;

    let diff=endX-startX;

    if(diff>80){

        openMenu();

    }

    if(diff<-80){

        closeMenu();

    }

});