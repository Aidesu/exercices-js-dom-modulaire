export function changeColor(){

    const divChangeC = document.createElement("div");
    const titleChangeC = document.createElement("h2");
    const inputHexa = document.createElement("input");
    const inputColor = document.createElement("input");

    document.body.appendChild(divChangeC)
    divChangeC.append(titleChangeC, inputHexa, inputColor);

    titleChangeC.textContent = "Changer la couleur de fond";
    inputColor.type = "color";
    inputColor.value = "#ff00ff";
    inputHexa.setAttribute("placeholder", "#ffffff");
    inputHexa.setAttribute("maxlength", "7");
    inputHexa.value = "#";
    

    inputHexa.addEventListener("input", () => {
        document.body.style.backgroundColor = inputHexa.value;
    })

    inputColor.addEventListener("input", () => {
        document.body.style.backgroundColor = inputColor.value;
    })

}