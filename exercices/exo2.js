export function hideP() {
    const divP = document.createElement("div");
    const showHideBtn = document.createElement("button");
    const titleP = document.createElement("h2");
    const p = document.createElement("p");

    document.body.appendChild(divP);
    divP.append(titleP,
        showHideBtn,
        p
    )

    titleP.textContent = "Afficher/Cacher un paragraphe"
    p.textContent = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sunt minima rerum beatae a magni, eius impedit accusamus dolorum voluptate ad, reprehenderit dolor, consectetur error. Iste sequi autem dolorum nobis illum."
    showHideBtn.textContent = "Show/Hide";
    
    let hide = false;

    showHideBtn.addEventListener("click", () => {
        if (hide === false) {
            p.classList.add("hide");
            hide = true
        }else if (hide === true ) {
            p.classList.remove("hide");
            hide = false
        }
    })

}