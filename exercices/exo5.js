export function moduloCalc() {

    const divModulo = document.createElement("div");
    const titleModulo = document.createElement("h2");
    const inputModulo = document.createElement("input");
    const doneModulo = document.createElement("button");
    const pModulo = document.createElement("p");

    document.body.appendChild(divModulo)
    divModulo.append(
        titleModulo,
        inputModulo,
        doneModulo
    )

    titleModulo.textContent = "Modulo par 5";
    doneModulo.textContent = "Done";
    inputModulo.placeholder = "Entrez un nombre ici";
    inputModulo.type = "number";

    doneModulo.addEventListener("click", () => {
        
        let result = inputModulo.value % 5;
        pModulo.textContent = `Si l’on divise ${inputModulo.value} par 5, le reste est de ${result}.`
        divModulo.appendChild(pModulo)

    })
}