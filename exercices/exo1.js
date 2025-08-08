export function multiply(){

    const divCalcul = document.createElement("div");
    const titleCalcul = document.createElement("h2");
    const input1 = document.createElement("input");
    const input2 = document.createElement("input")
    const doneBtn = document.createElement("button")
    const resultP = document.createElement("p");

    document.body.appendChild(divCalcul);
    divCalcul.append(titleCalcul,
        input1,
        input2,
        doneBtn,
        resultP
    );

    titleCalcul.textContent = "Multiplier deux nombres";
    doneBtn.textContent = "Done";
    resultP.textContent = "Resultat : ";
    input1.type = "number";
    input2.type = "number";
    input1.placeholder = "Entrez le premier nombre ici";
    input2.placeholder = "Entrez le deuxieme nombre ici";

    doneBtn.addEventListener("click", () => {
        console.log("je suis le boutton feur coubeh")
        const nmb1 = input1.value;
        const nmb2 = input2.value;
        const result = nmb1 * nmb2;

        resultP.textContent = `Resultat : ${result}`;


    })

}