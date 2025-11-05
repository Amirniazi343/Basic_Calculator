const expressionDisplay = document.getElementById("expression");
const liveResult = document.getElementById("live-result");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Handle button clicks
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      expressionDisplay.textContent = "";
      liveResult.textContent = "";
    } else if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
      showLiveResult();
    } else if (value === "=") {
      calculateResult();
    } else {
      currentInput += value;
      showLiveResult();
    }
  });
});

// Calculate the final result
function calculateResult() {
  try {
    const result = eval(currentInput);
    if (!isNaN(result)) {
      currentInput = result.toString();
      expressionDisplay.textContent = currentInput;
      liveResult.textContent = "";
    }
  } catch {
    expressionDisplay.textContent = "Error";
    liveResult.textContent = "";
    currentInput = "";
  }
}

// Show live result below expression
function showLiveResult() {
  try {
    expressionDisplay.textContent = currentInput;

    if (currentInput.trim() === "") {
      liveResult.textContent = "";
      return;
    }

    const result = eval(currentInput);
    if (!isNaN(result)) {
      liveResult.textContent = result;
    } else {
      liveResult.textContent = "";
    }
  } catch {
    liveResult.textContent = "";
  }
}

// Keyboard support
window.addEventListener("keydown", (e) => {
  if (
    (e.key >= "0" && e.key <= "9") ||
    ["+", "-", "*", "/", "."].includes(e.key)
  ) {
    currentInput += e.key;
    showLiveResult();

    
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    showLiveResult();
  } else if (e.key === "Enter") {
    calculateResult();
  } else if (e.key === "Escape") {
    currentInput = "";
    expressionDisplay.textContent = "";
    liveResult.textContent = "";
  }
});
