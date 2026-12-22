// script.js – Simple Calculator logic

function getNumbers() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  return { num1, num2 };
}

function displayResult(value) {
  const resultEl = document.getElementById("result");
  if (Number.isNaN(value)) {
    resultEl.textContent = "Please enter valid numbers.";
  } else {
    resultEl.textContent = "Result: " + value;
  }
}

function add() {
  const { num1, num2 } = getNumbers();
  displayResult(num1 + num2);
}

function subtract() {
  const { num1, num2 } = getNumbers();
  displayResult(num1 - num2);
}

function multiply() {
  const { num1, num2 } = getNumbers();
  displayResult(num1 * num2);
}

function divide() {
  const { num1, num2 } = getNumbers();
  if (num2 === 0) {
    displayResult(NaN);
    document.getElementById("result").textContent = "Cannot divide by zero.";
  } else {
    displayResult(num1 / num2);
  }
}