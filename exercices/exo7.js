export function yearTarget() {
    
    const divDayTarget = document.createElement("div");
    const titleDayTarget = document.createElement("h2");
    const inputYearTarget = document.createElement("input");
    const inputYearCurrent = document.createElement("input");
    const doneDayTarget = document.createElement("button");
    const resultDayP = document.createElement("p");


    document.body.appendChild(divDayTarget);
    divDayTarget.append(titleDayTarget, inputYearCurrent, inputYearTarget, doneDayTarget)

    titleDayTarget.textContent = "Âge actuel vs âge visé";
    inputYearCurrent.placeholder = "Votre age actuelle";
    inputYearTarget.placeholder = "Votre age viser";
    doneDayTarget.textContent = "Done";
inputYearCurrent.type = "number";
inputYearTarget.type = "number";

  doneDayTarget.addEventListener("click", () => {
        
    if (inputYearCurrent.value > 0 && inputYearCurrent.value < 120 && inputYearTarget.value > inputYearCurrent.value && inputYearTarget.value < 150){
        const resultDayAll = inputYearTarget.value * 365;
        const resultDayCurrent = inputYearCurrent.value * 365;
        const resultDayNeed = resultDayAll - resultDayCurrent;
        resultDayP.textContent = `Vous avez vécu ${resultDayCurrent} jours. Il y a encore ${resultDayNeed} jours avant vos ${inputYearTarget.value} ans.`;
        divDayTarget.appendChild(resultDayP);
    } else if (inputYearCurrent.value > 120 || inputYearTarget.value > 150){
        resultDayP.textContent = "Mmh...  etes vous sur humain ?";
        divDayTarget.appendChild(resultDayP);
    }else {
        resultDayP.textContent = "Veuillez verifier les valeurs entrer";
        divDayTarget.appendChild(resultDayP);
    }

    })
}