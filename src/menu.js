const menuDiv = document.createElement("div");
menuDiv.setAttribute("id", "menuDiv");
menuDiv.classList = "contentDiv";


function createDiv(num) {
    for (let i = 1; i <= num; i++) {

        const container = document.createElement("div");
        container.setAttribute("id", `menu` + `${i}`);

        const textDiv = document.createElement("div");
        textDiv.setAttribute("id", `textDiv` + `${i}`);
        textDiv.classList = "textDiv";

        const title = document.createElement("h1");
        const price = document.createElement("p");
        const description = document.createElement("h2");


        textDiv.append(title, price, description);


        const imageDiv = document.createElement("div");
        imageDiv.setAttribute("id", `imageDiv` + `${i}`);
        imageDiv.classList = "imageDiv";


        container.append(textDiv, imageDiv);
        menuDiv.append(container);

    }
}

createDiv(4);

const text1 = menuDiv.querySelector("#textDiv1");
text1.childNodes[0].textContent = "Avocado Mojo Bowl";
text1.childNodes[1].textContent = "Seasoned sweet potato wedges and chicken meatballs all piled onto a plate with a punchy green avocado mojo sauce";
text1.childNodes[2].textContent = "Price: 12€";

const text2 = menuDiv.querySelector("#textDiv2");
text2.childNodes[0].textContent = "Salmon with Basil Sauce and Tomato Salad";
text2.childNodes[1].textContent = "Summery salmon with big-flavored basil sauce";
text2.childNodes[2].textContent = "Price: 8€";

const text3 = menuDiv.querySelector("#textDiv3");
text3.childNodes[0].textContent = "Sheet Pan Jambalaya";
text3.childNodes[1].textContent = "A minimal dish with sausage, peppers, onions, shrimp, and cauliflower rice.";
text3.childNodes[2].textContent = "Price: 10€";

const text4 = menuDiv.querySelector("#textDiv4");
text4.childNodes[0].textContent = "Red Curry Chicken Stir Fry";
text4.childNodes[1].textContent = "Caramelized red curry chicken with rice and steamed broccoli, topped up with spicy cashew sauce.";
text4.childNodes[2].textContent = "Price: 13€";




export { menuDiv };