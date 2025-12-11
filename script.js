// Task 1: Verification Log
console.log("Status Manager Started");

// Global variable setup (required for Task 10 using setInterval/clearInterval)
let intervalId = null;

// Use const to target required elements for easier access later in the script
// We use querySelector or getElementById to retrieve specific DOM nodes [3].
const mainTitle = document.querySelector("#main-title");
const toggleButton = document.getElementById("toggle-button");
const statusOutput = document.querySelector("#status-output");
const timerButton = document.getElementById("timer-button");
const controlPanel = document.getElementById("control-panel");
const itemList = document.getElementById("item-list");

/* ======================================= */
// --- Task 3: Selecting and Changing Inner HTML ---
// Write the code here to select the mainTitle and update its innerHTML:
// Example: mainTitle.innerHTML = "New Title";
mainTitle.innerHTML = "DOM Project: Ready!";

/* ======================================= */
// --- Task 4: Attribute Modification ---
// Write the code here to use setAttribute() on the toggleButton element
// to add the required 'data-action' attribute.
toggleButton.setAttribute("data-action", "status-toggle");

/* ======================================= */
// --- Task 9: Looping and Applying Changes ---
// Define and call the highlightListItems() function here so it runs on load.
// You will need to use document.querySelectorAll('li') and a loop structure
// (like a 'for' loop or 'forEach') to iterate over all list items [3-5].
function highlightListItems() {
    // Select all <li> inside #item-list
    const items = document.querySelectorAll("#item-list li"); 

    //Loop through each item and change the color to blue 
    for (let i = 0; i < items.length; i++) {
    items[i].style.color = "blue";
}
}

highlightListItems();

/* ======================================= */
// --- Tasks 5, 6, 7 & 8: Toggle Functionality ---
// Define the functions (e.g., toggleStatus, createTimestamp) and event listeners
// here to handle the click event on the toggleButton [6, 7].

// Task 5:
function toggleStatus(e) {
    // Stop the anchor link from refreshing or jumping the page. Task 6;
    e.preventDefault();
    // Toggle the "hidden" class on status-output div
    statusOutput.classList.toggle("hidden");

    // Task 7: Apply direct CSS styling via JavaScript.
    if (!statusOutput.classList.contains("hidden")) {
        // If visible
        mainTitle.style.backgroundColor = "yellow";
        // task 8
        createTimestamp();
    } else {
        // If hidden
        mainTitle.style.backgroundColor = "";
    }
}


function createTimestamp() {
    // 1. Create <span>
    const timeStamp = document.createElement("span");        
    // 2. Set time as content
    timeStamp.innerHTML = " " +new Date().toLocaleTimeString();     
    // 3. Append inside status-output
    statusOutput.appendChild(timeStamp);     
}

// Add event listener to toggle-button
toggleButton.addEventListener("click", toggleStatus);


/* ======================================= */
// --- Task 10: Timed Animation ---
// Define the startFlashing() and stopFlashing() functions using
// setInterval() and clearInterval() [8, 9], and bind them to the
// timerButton using addEventListener for 'click' and 'dblclick' [10].

function startFlashing(){

    // Prevent multiple intervals
    if (intervalId !== null) return;

    intervalId = setInterval(() => {
        controlPanel.classList.toggle("hidden");
    }, 500);
}

function stopFlashing(){
    clearInterval(intervalId);
    // Allow starting again
    intervalId = null;
}

timerButton.addEventListener("click", startFlashing);
timerButton.addEventListener("dblclick", stopFlashing);


