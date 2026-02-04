import "./styles.css";

import { menuDiv } from "./menu.js";
import { homeDiv } from "./home.js";
import { aboutDiv } from "./about.js";

const content = document.querySelector("#content");
const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const aboutBtn = document.querySelector("#about");



content.append(homeDiv);

homeBtn.addEventListener("click", () => { addDiv(homeDiv) });
menuBtn.addEventListener("click", () => { addDiv(menuDiv) });
aboutBtn.addEventListener("click", () => { addDiv(aboutDiv) });



function addDiv(div) {
    while (content.firstChild) {
        content.removeChild(content.firstChild);
    }

    content.append(div);
}

