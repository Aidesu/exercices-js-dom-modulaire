export function nmbLetters() {

    const divTitle = document.createElement("div");
    const titleNmb = document.createElement("h2");
    const inputNmb = document.createElement("input");
    const doneNmb = document.createElement("button");
    const pNmb = document.createElement("p");

    document.body.appendChild(divTitle);
    divTitle.append(titleNmb,inputNmb, doneNmb,pNmb);

    titleNmb.textContent = "Entrez un nombre entre 0 et 5";
    doneNmb.textContent = "Done";
    inputNmb.placeholder = "Entrez un nombre ici";
    inputNmb.type = "number";

    const NUMBERS_LETTERS = ["zero", "un", "deux", "trois", "quatre", "cinq"];
    doneNmb.addEventListener("click", () => {
        if (inputNmb.value == 0){
            pNmb.textContent = `Vous avez selectionnez le ${NUMBERS_LETTERS[0]}`
        }else if (inputNmb.value == 1){
            pNmb.textContent = `Vous avez selectionnez le ${NUMBERS_LETTERS[1]}`
        }
        else if (inputNmb.value == 2){
            pNmb.textContent = `Vous avez selectionnez le ${NUMBERS_LETTERS[2]}`
        }
        else if (inputNmb.value == 3){
            pNmb.textContent = `Vous avez selectionnez le ${NUMBERS_LETTERS[3]}`
        }
        else if (inputNmb.value == 4){
            pNmb.textContent = `Vous avez selectionnez le ${NUMBERS_LETTERS[4]}`
        }
        else if (inputNmb.value == 5){
            pNmb.textContent = `Vous avez selectionnez le ${NUMBERS_LETTERS[5]}`
        } else {
            alert ("Le nombres que vous avez entrez est invalide");
        }
    })
}