export function listeCourse() {
    
    const divList = document.createElement("div");
    const titleList = document.createElement("h2");
    const inputList = document.createElement("input");
    const DoneList = document.createElement("button");
    const listList = document.createElement("ol")

    document.body.appendChild(divList);
    divList.append(titleList,inputList,DoneList,listList)

    titleList.textContent = "Liste de courses";
    inputList.placeholder = "Entrez un produits ici";
    DoneList.textContent = "Done";


    let myListe = [];

        DoneList.addEventListener("click", () => {
            if (inputList.value != ""){
                myListe.push(inputList.value);
            listList.innerHTML = "";
            inputList.value = "";
            myListe.forEach(element => {
                const elemP = document.createElement("li")
                elemP.textContent = element;
                listList.appendChild(elemP)
            });
            } else {
                return "Nothing";
            }
        })


}