let currentInput = "";
let previousInput = "";
let operator = null;

const display = document.getElementById("display");
const numbers = document.querySelectorAll(".number");
const otherButtons1 = document.querySelectorAll(".other-buttons1");
const plusMinus = document.querySelector(".other-buttons2");
const otherButtons3 = document.querySelectorAll(".other-buttons3");
const symbols = document.querySelectorAll(".symbols");
const dot = document.querySelector(".dot");
const calculate = document.querySelector(".symbols1");

const keyboard = document.addEventListener("keydown", (event) => {
  if (event.key >= "0" && event.key <= "9") {
    appendNumber(event.key);
  } else if (event.key === "Backspace") {
    deleteNumber(event.key);
  } else if (
    event.key === "/" ||
    event.key === "*" ||
    event.key === "-" ||
    event.key === "+"
  ) {
    setOperator(event.key);
  } else if (event.key === ".") {
    appendNumber(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    calculateResult(event.key);
  } else if (event.key === "Escape") {
    clearDisplay(event.key);
  } else if (event.key === "±") {
    plusOrMinus(event.key);
  }
});

dot.addEventListener("click", () => {
  appendNumber(dot.textContent);
});

plusMinus.addEventListener("click", () => {
  plusOrMinus(plusMinus.textContent);
});

numbers.forEach((button) => {
  button.addEventListener("click", () => {
    appendNumber(button.textContent);
  });
});

otherButtons1.forEach((button) => {
  button.addEventListener("click", () => {
    clearDisplay(button.textContent);
  });
});

otherButtons3.forEach((button) => {
  button.addEventListener("click", () => {
    deleteNumber(button.textContent);
  });
});

symbols.forEach((button) => {
  button.addEventListener("click", () => {
    setOperator(button.textContent);
  });
});

calculate.addEventListener("click", () => {
  calculateResult(calculate.textContent);
});

function appendNumber(number) {
  if (number === "." && currentInput.includes(".")) {
    display.value = "Error: Cannot Calculate";
    return;
  }
  currentInput += number;
  if (operator !== null) {
    display.value = `${previousInput} ${operator} ${currentInput}`;
  } else {
    display.value = currentInput;
  }
}

function clearDisplay(ac) {
  currentInput = "";
  previousInput = "";
  operator = null;
  display.value = "";
}

function setOperator(op) {
  if (currentInput === "" && operator !== null) {
    display.value = "Error: Cannot Calculate!";
    return;
  }
  previousInput = currentInput;
  operator = op;
  currentInput = "";
  display.value = `${previousInput} ${operator}`;
}

function plusOrMinus(plusOrMinus) {
  if (currentInput.startsWith("-")) {
    currentInput = currentInput.slice(1);
  } else {
    currentInput = `-${currentInput}`;
  }
  if (operator !== null) {
    display.value = `${previousInput} ${operator} ${currentInput}`;
  } else {
    display.value = currentInput;
  }
}

function deleteNumber(del) {
  if (currentInput === "" && operator !== null) {
    operator = null;
    display.value = previousInput;
    return;
  }
  currentInput = currentInput.slice(0, -1);
  if (operator !== null) {
    display.value = `${previousInput} ${operator}${currentInput}`;
  } else {
    display.value = currentInput;
  }
}

function calculateResult(eq) {
  let result;

  if (operator === null) {
    result = currentInput;
    return;
  } else if (currentInput === "" && operator !== null) {
    display.value = "Error: Cannot Calculate";
    return;
  }
  previousInput = parseFloat(previousInput);
  currentInput = parseFloat(currentInput);

  if (currentInput === 0 && operator === "/") {
    display.value = "Error: Cannot Divide by Zero";
    return;
  }

  switch (operator) {
    case "+":
      result = previousInput + currentInput;
      break;
    case "-":
      result = previousInput - currentInput;
      break;
    case "*":
      result = previousInput * currentInput;
      break;
    case "/":
      result = previousInput / currentInput;
      break;
  }
  display.value = result;
  currentInput = String(result);
  previousInput = "";
  operator = null;
}
