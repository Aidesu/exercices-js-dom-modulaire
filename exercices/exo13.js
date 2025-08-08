export function fakePopupSatis(){

    const divSatisfaction = document.createElement("div");
    const imgSatisfaction = document.createElement("img");
    const titleSatis = document.createElement("h2");
    const pSatis = document.createElement("p")
    const yesBtnSatis = document.createElement("button")
    const noBtnSatis = document.createElement("button")
    
    document.body.appendChild(divSatisfaction);
    divSatisfaction.append(
        titleSatis,
        pSatis,
        yesBtnSatis,
        noBtnSatis
    )

    titleSatis.textContent = "Satisfaction";
    pSatis.textContent = "Etes vous de bonne humeur ?";
    yesBtnSatis.textContent = "Oui";
    noBtnSatis.textContent = "No";

    yesBtnSatis.addEventListener("click", () => {
        imgSatisfaction.src = "https://wallpapers-clan.com/wp-content/uploads/2022/07/kuromi-pfp-29.jpg";
        divSatisfaction.appendChild(imgSatisfaction);
        divSatisfaction.removeChild(titleSatis);
        divSatisfaction.removeChild(pSatis);
        divSatisfaction.removeChild(yesBtnSatis);
        divSatisfaction.removeChild(noBtnSatis);
    })
    noBtnSatis.addEventListener("click", () => {
        imgSatisfaction.src = "https://cdn.pfps.gg/pfps/8453-kuromi-10.png";
        divSatisfaction.appendChild(imgSatisfaction);
        divSatisfaction.removeChild(titleSatis);
        divSatisfaction.removeChild(pSatis);
        divSatisfaction.removeChild(yesBtnSatis);
        divSatisfaction.removeChild(noBtnSatis);
    })
}