const aboutDiv = document.createElement("div");
aboutDiv.setAttribute("id", "aboutDiv");
aboutDiv.classList = "contentDiv";



const addressDiv = document.createElement("div");
addressDiv.setAttribute("id", "addressDiv");

const addressText = document.createElement("h2");
addressText.textContent = "Restaurant Location: ";
const addressDirection = document.createElement("p");
addressDirection.textContent = "Kitten Paradise Street No. 9, Cat Town";


addressDiv.append(addressText, addressDirection);


const telDiv = document.createElement("div");
telDiv.setAttribute("id", "telDiv");

const telText = document.createElement("h2");
telText.textContent = "Restaurant Phone Number:";
const telNum = document.createElement("p");
telNum.textContent = "111-222-333";

telDiv.append(telText, telNum);


const attentionText = document.createElement("p");
attentionText.textContent = "!! To be called atleast one hour before close hours for home delivery !!"
attentionText.setAttribute("id", "attentionText");



aboutDiv.append(addressDiv, telDiv, attentionText);

export { aboutDiv };



