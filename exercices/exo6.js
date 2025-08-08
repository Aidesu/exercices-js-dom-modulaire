export function dayAlive() {

    const divDayAlive = document.createElement("div");
    const titleDayAlive = document.createElement("h2");
    const inputDayAlive = document.createElement("input");
    const doneDayAlive = document.createElement("button");
    const resultDayP = document.createElement("p");

    document.body.appendChild(divDayAlive);
    divDayAlive.append(
        titleDayAlive,
        inputDayAlive,
        doneDayAlive
    )

    titleDayAlive.textContent = "Calcul jours vécus";
    inputDayAlive.placeholder = "Entrez votre age";
    doneDayAlive.textContent = "Done";
    inputDayAlive.type = "number";

        doneDayAlive.addEventListener("click", () => {
        if (inputDayAlive.value < 150 && inputDayAlive.value >0){
        const resultDayAlive = inputDayAlive.value * 365;
        resultDayP.textContent = `Vous avez vécu(e) ${resultDayAlive} jours.`;
        divDayAlive.appendChild(resultDayP);
        } else if (inputDayAlive.value < 0) {
        resultDayP.textContent = "Veuillez verifier la valeur entrer";
        divDayAlive.appendChild(resultDayP);
    } else if (inputDayAlive.value > 150) {
        resultDayP.textContent = "Mmh...  etes vous sur humain ?";
        divDayAlive.appendChild(resultDayP);
    }
    })
    
    
}