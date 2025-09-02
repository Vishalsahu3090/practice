// script.js
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.value;

    if (button.id === "clear") {
      currentInput = "";
      display.value = "";
    } else if (button.id === "equals") {
        currentInput = eval(currentInput).toString(); 
        display.value = currentInput;
      } else if (error) {
        display.value = "Error";
        currentInput = "";
      }
     else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});
