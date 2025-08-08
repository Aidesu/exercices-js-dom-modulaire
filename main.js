import { multiply } from "./exercices/exo1.js";
import { hideP } from "./exercices/exo2.js";
import { changeColor } from "./exercices/exo3.js";
import { addImg } from "./exercices/exo4.js";
import { moduloCalc } from "./exercices/exo5.js";
import { dayAlive } from "./exercices/exo6.js";
import { yearTarget } from "./exercices/exo7.js";
import { confirmSatisfaction } from "./exercices/exo8.js";
import { nmbLetters } from "./exercices/exo9.js";
import { listeCourse } from "./exercices/exo10.js";
import { nmbDevinette } from "./exercices/exo11.js";
import { nmbDevinetteEssai } from "./exercices/exo12.js";
import { fakePopupSatis } from "./exercices/exo13.js";
import { filtreBook } from "./exercices/exo14.js";

const backBtn = document.createElement("button");

function mainPage() {

    const sectionMain = document.createElement("section");
    const sectionBtn = document.createElement("section");
    const titleMain = document.createElement("h2");
    const btn1 = document.createElement("button");
    const btn2 = document.createElement("button");
    const btn3 = document.createElement("button");
    const btn4 = document.createElement("button");
    const btn5 = document.createElement("button");
    const btn6 = document.createElement("button");
    const btn7 = document.createElement("button");
    const btn8 = document.createElement("button");
    const btn9 = document.createElement("button");
    const btn10 = document.createElement("button");
    const btn11= document.createElement("button");
    const btn12 = document.createElement("button");
    const btn13 = document.createElement("button");
    const btn14 = document.createElement("button");

    document.body.appendChild(backBtn);
    document.body.appendChild(sectionMain);
    sectionMain.append(titleMain,
        sectionBtn
    );
    sectionBtn.append(
        btn1,btn2,btn3,btn4,btn5,btn6,btn7,btn8,btn9,btn10,btn11,btn12,btn13,btn14);

    titleMain.textContent = "Exercices JS DOM Modulaire";
    backBtn.textContent = "Return to main menu";
    btn1.textContent = "exo 1";
    btn2.textContent = "exo 2";
    btn3.textContent = "exo 3";
    btn4.textContent = "exo 4";
    btn5.textContent = "exo 5";
    btn6.textContent = "exo 6";
    btn7.textContent = "exo 7";
    btn8.textContent = "exo 8";
    btn9.textContent = "exo 9";
    btn10.textContent = "exo 10";
    btn11.textContent = "exo 11";
    btn12.textContent = "exo 12";
    btn13.textContent = "exo 13";
    btn14.textContent = "exo 14";

        sectionBtn.classList.add("sectionBtn");

    btn1.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        multiply()
    });
    btn2.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        hideP()
    });
    btn3.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        changeColor()
    });
    btn4.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        addImg()
    });
    btn5.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        moduloCalc()
    });
    btn6.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        dayAlive()
    });
    btn7.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        yearTarget()
    });
    btn8.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        confirmSatisfaction()
    });
    btn9.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        nmbLetters()
    });
    btn10.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        listeCourse()
    });
    btn11.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        nmbDevinette()
    });
    btn12.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        nmbDevinetteEssai()
    });
    btn13.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        fakePopupSatis()
    });
    btn14.addEventListener("click", () => {
        document.body.removeChild(sectionMain);
        filtreBook()
    });
}

backBtn.addEventListener("click", () => {
        const currentDiv = document.querySelector("div");
        document.body.removeChild(currentDiv);
        mainPage()
    })

backBtn.id = "backBtn";

mainPage()