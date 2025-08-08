export function nmbDevinette() {

    const divNmbDevine = document.createElement("div");
    const titleNmbDevine = document.createElement("h2");
    const inputNmbDevine = document.createElement("input");
    const doneNmbDevine = document.createElement("button");
    const pNmbDevine = document.createElement("p");

    document.body.appendChild(divNmbDevine);
    divNmbDevine.append(
        titleNmbDevine,
        inputNmbDevine,
        doneNmbDevine,
        pNmbDevine
    );

    titleNmbDevine.textContent = "Jeu du nombre à deviner";
    doneNmbDevine.textContent = "Done";
    inputNmbDevine.placeholder = "Un nombre entre 0 et 200";
    inputNmbDevine.type = "number";

    let nmbToDevine = Math.floor(Math.random()* 200);;

    doneNmbDevine.addEventListener("click", () => {
         if (inputNmbDevine.value < nmbToDevine){
            pNmbDevine.textContent = "Le nombre est plus haut";
         } else if (inputNmbDevine.value > nmbToDevine) {
            pNmbDevine.textContent = "Le nombre est plus bas";
         } else if (inputNmbDevine.value == nmbToDevine){
            pNmbDevine.textContent = `Bravo le nombre etait ${nmbToDevine}`;
         }
         
    })


}