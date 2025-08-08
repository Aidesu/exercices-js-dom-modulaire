export function filtreBook() {

    const divBook = document.createElement("div");
    const titleBook = document.createElement("h2");
    const cssBtnBook = document.createElement("button");
    const jsBtnBook = document.createElement("button");
    const listBook = document.createElement("ul");

    document.body.appendChild(divBook);
    divBook.append(
        titleBook,
        cssBtnBook,
        jsBtnBook,
        listBook
    )

    titleBook.textContent = "Liste de livres avec filtre"
    cssBtnBook.textContent = "css";
    jsBtnBook.textContent = "js";


    let books = [
{ title: 'CSS: The Definitive Guide', author: 'Eric Meyer', image: 'https://covers.oreillystatic.com/images/0636920012726/lrg.jpg', type: 'css' },
{ title: 'CSS Development with CSS3', author: 'Zachary Kingston', image: 'https://covers.oreillystatic.com/images/0636920057970/lrg.jpg', type: 'css' },
{ title: "You Don't Know JS: Up & Going", author: 'Kyle Simpson', image: 'https://covers.oreillystatic.com/images/0636920039303/lrg.jpg', type: 'js' },
{ title: 'Programming JavaScript Applications', author: 'Eric Elliott', image: 'https://covers.oreillystatic.com/images/0636920033141/lrg.jpg', type: 'js' },
{ title: 'Modern JavaScript Develop and Design', author: 'Ullman Larry', image: 'https://m.media-amazon.com/images/I/4163Hk5xdlL.jpg', type: 'js' }

];

    const cssBooks = books.filter(element => element.type === "css")
    const jsBooks = books.filter(element => element.type === "js")

    cssBtnBook.addEventListener("click", () => {
         listBook.innerHTML = "";
        cssBooks.forEach(element => {
            const liBook = document.createElement("li");
            const divBook = document.createElement("div");
            const imgBook = document.createElement("img")
            const pBook = document.createElement("p");
            pBook.innerHTML = `Titre : ${element.title} <br> Auteur : ${element.author}`;
            listBook.appendChild(liBook);
            imgBook.src = element.image;
            liBook.append(divBook,pBook);
            divBook.appendChild(imgBook);
        });
    })

    jsBtnBook.addEventListener("click", () => {
         listBook.innerHTML = "";
        jsBooks.forEach(element => {
            const liBook = document.createElement("li");
            const divBook = document.createElement("div");
            const imgBook = document.createElement("img");
            const pBook = document.createElement("p");
            pBook.innerHTML = `Titre : ${element.title} <br> Auteur : ${element.author}`;
            listBook.appendChild(liBook);
            imgBook.src = element.image;
            liBook.append(divBook,pBook);
            divBook.appendChild(imgBook);
        })
    })


}