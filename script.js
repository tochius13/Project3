// Task 1: Verification
console.log("Status Manager Started");
 
// Task 10: global interval variable
let flashIntervalId = null;
 
// Element selections
const mainTitle = document.getElementById("main-title");
const toggleButton = document.getElementById("toggle-button");
const statusOutput = document.getElementById("status-output");
const timerButton = document.getElementById("timer-button");
const controlPanel = document.getElementById("control-panel");
 
// Task 3: Modify content on load
mainTitle.innerHTML = "DOM Project: Ready!";
 
// Task 4: Manipulate attributes
toggleButton.setAttribute("data-action", "status-toggle");
 
// Task 8: Dynamic element creation
function createTimestamp() {
  // Remove any existing timestamp spans before adding a new one
  const existing = statusOutput.querySelectorAll("span");
  existing.forEach(function(s) { s.remove(); });
  const timeStamp = document.createElement("span");
  timeStamp.innerHTML = new Date().toLocaleTimeString();
  statusOutput.appendChild(timeStamp);
}
 
// Task 9: Loops and Node Lists
function highlightListItems() {
  const listItems = document.querySelectorAll("li");
 
  for (let i = 0; i < listItems.length; i++) {
    listItems[i].style.color = "blue";
  }
}
 
highlightListItems();
 
// Tasks 5, 6, 7: Toggle function
function toggleStatus(e) {
  e.preventDefault();
 
  statusOutput.classList.toggle("hidden");
 
  const isVisible = !statusOutput.classList.contains("hidden");
 
  if (isVisible) {
    mainTitle.style.backgroundColor = "yellow";
    createTimestamp();
  } else {
    mainTitle.style.backgroundColor = "";
  }
}
 
// Task 5: event listener for toggle button
toggleButton.addEventListener("click", toggleStatus);
 
// Task 10: Flashing timer
 
function startFlashing() {
  if (flashIntervalId !== null) return;
 
  flashIntervalId = setInterval(function () {
    controlPanel.classList.toggle("hidden");
  }, 500);
}
 
function stopFlashing() {
  clearInterval(flashIntervalId);
  flashIntervalId = null;
  controlPanel.classList.remove("hidden");
}
 
// Task 10: bind timer events
timerButton.addEventListener("click", startFlashing);
timerButton.addEventListener("dblclick", stopFlashing);
 