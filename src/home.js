const homeDiv = document.createElement("div");
homeDiv.setAttribute("id", "homeDiv");
homeDiv.classList = "contentDiv";


const restName = document.createElement("h1");

restName.textContent = "Peanut's Cozy Kitchen";
restName.setAttribute("id", "restName");

const restPres = document.createElement("p");
restPres.textContent = "Peanut's first and only restaurant will " +
    "introduce you into the finest and most delicious cuisine that" +
    " cat chef Peanut could ever come up with!";
restPres.setAttribute("id", "restPres");

const restInfo = document.createElement("div");
restInfo.setAttribute("id", "restInfo");


const hoursText = document.createElement("h2");
hoursText.textContent = "Hours";


const openHours = document.createElement("div");

const hours1 = document.createElement("p");
hours1.textContent = "Monday: 10 am - 10 pm";
const hours2 = document.createElement("p");
hours2.textContent = "Tuesday: Closed";
const hours3 = document.createElement("p");
hours3.textContent = "Wednesday: 10 am - 10 pm";
const hours4 = document.createElement("p");
hours4.textContent = "Thursday: 10 am - 10 pm";
const hours5 = document.createElement("p");
hours5.textContent = "Friday: 10 am - 12 pm";
const hours6 = document.createElement("p");
hours6.textContent = "Saturday: 10 am - 12 pm";
const hours7 = document.createElement("p");
hours7.textContent = "Sunday: Closed";


openHours.append(hours1, hours2, hours3, hours4, hours5, hours6, hours7);
restInfo.append(hoursText, openHours);


homeDiv.append(restName, restPres, restInfo);



export { homeDiv };