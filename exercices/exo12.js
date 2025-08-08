export function nmbDevinetteEssai() {

    const divNmbDevine = document.createElement("div");
    const titleNmbDevine = document.createElement("h2");
    const inputNmbDevine = document.createElement("input");
    const doneNmbDevine = document.createElement("button");
    const pEssaie = document.createElement("p");
    const pNmbDevine = document.createElement("p");

    document.body.appendChild(divNmbDevine);
    divNmbDevine.append(
        titleNmbDevine,
        inputNmbDevine,
        doneNmbDevine,
        pEssaie,
        pNmbDevine
    );

    titleNmbDevine.textContent = "Jeu du nombre à deviner";
    doneNmbDevine.textContent = "Done";
    inputNmbDevine.placeholder = "Un nombre entre 0 et 200";
    inputNmbDevine.type = "number";

    let nmbToDevine = Math.floor(Math.random()* 200);;
    let essaie = 3;
    pEssaie.textContent = `Il vous reste ${essaie} essaie`;
    console.log(nmbToDevine)

    doneNmbDevine.addEventListener("click", () => {
         if (inputNmbDevine.value < nmbToDevine && essaie > 0){
            pNmbDevine.textContent = "Le nombre est plus haut";
            essaie--;
            pEssaie.textContent = `Il vous reste ${essaie} essaie`;
         } else if (inputNmbDevine.value > nmbToDevine && essaie > 0) {
            pNmbDevine.textContent = "Le nombre est plus bas";
            essaie--;
            pEssaie.textContent = `Il vous reste ${essaie} essaie`;
         } else if (inputNmbDevine.value == nmbToDevine){
            pNmbDevine.textContent = `Bravo le nombre etait ${nmbToDevine}`;
            return "Bravo";
         }
         if (essaie === 0){
            pNmbDevine.textContent = `Vous avez perdu le nombre etait ${nmbToDevine}`;
            pEssaie.textContent = `Perdu`;
            divNmbDevine.removeChild(doneNmbDevine);
         }
         
    })


}