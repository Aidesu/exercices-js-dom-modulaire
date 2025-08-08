export function addImg() {
    
    const divAddImg = document.createElement("div");
    const titleAddImg = document.createElement("h2");
    const inputAddImg = document.createElement("input");
    const doneBtnImg = document.createElement("button");
    const imgAddFromUrl = document.createElement("img")

    document.body.appendChild(divAddImg);
    divAddImg.append(titleAddImg,
        inputAddImg,
        doneBtnImg,
        imgAddFromUrl
    )

    titleAddImg.textContent = "Ajouter une image à la page";
    doneBtnImg.textContent = "Done";
    inputAddImg.setAttribute("placeholder", "Url image");

    doneBtnImg.addEventListener("click", () => {
        imgAddFromUrl.setAttribute("src", inputAddImg.value);
    })
}