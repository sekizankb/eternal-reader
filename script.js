const chapterList = document.getElementById("chapterList");
const reader = document.getElementById("reader");
const search = document.getElementById("search");

let chapters = [];

fetch("chapters.json")
  .then(r => r.json())
  .then(data => {
    chapters = data;
    render(data);
  });

function render(list) {

  chapterList.innerHTML = "";

  list.forEach(file => {

    const div = document.createElement("div");

    div.className = "chapter";

    div.textContent = file
      .replace(".xhtml","")
      .replace(".html","");

    div.onclick = () => {
      reader.src = "chapters/" + encodeURIComponent(file);
      localStorage.setItem("lastChapter", file);
    };

    chapterList.appendChild(div);

  });

  const last = localStorage.getItem("lastChapter");

  if(last){

      reader.src="chapters/"+encodeURIComponent(last);

  }

}

search.addEventListener("input",e=>{

    const q=e.target.value.toLowerCase();

    render(

        chapters.filter(c=>

            c.toLowerCase().includes(q)

        )

    );

});