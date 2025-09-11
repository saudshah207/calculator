function setUpCalculator(calculator) {
  const display = calculator.querySelector(".display");

  function operate(operator, firstOperand, secondOperand) {
    let result;

    switch (operator) {
      case "+":
        result = add(firstOperand, secondOperand);
        break;

      case "-":
        result = subtract(firstOperand, secondOperand);
        break;

      case "*":
        result = multiply(firstOperand, secondOperand);
        break;

      case "/":
        result = divide(firstOperand, secondOperand);
        break;

      default:
        console.log("Invalid operator entered:", operator);
        break;
    }

    function add(x, y) {
      return x + y;
    }

    function subtract(x, y) {
      return x - y;
    }

    function multiply(x, y) {
      return x * y;
    }

    function divide(x, y) {
      return x / y;
    }

    return result;
  }

  let firstOperand = null,
    secondOperand = null,
    operator = null,
    result = null;

  const operators = ["+", "-", "*", "/", "="];

  function getUserInput(event) {
    if (!event.target.matches(".input-buttons > button")) return;

    const userInput = event.target.textContent;

    if (userInput === "CLEAR") {
      populateDisplayWith("0");
      resetExpression();
      return;
    }

    function resetExpression() {
      firstOperand = null;
      secondOperand = null;
      operator = null;
      result = null;
    }

    const displayContentString = display.textContent;

    if (
      (displayContentString === "0" ||
        displayContentString.includes("Error")) &&
      !isNaN(+userInput)
    ) {
      populateDisplayWith("");
    }

    if (isInputValidOperator()) {
      if (isPreviousInputOperator() && !isInputEqualsTo(userInput)) {
        const expressionWithoutPrevOperator = chopPreviousOperator();
        populateDisplayWith(expressionWithoutPrevOperator);
        operator = null;
      }

      if (firstOperand === null && !isInputEqualsTo(userInput)) {
        operator = userInput;
        firstOperand = getFirstOperand(displayContentString);
        if (firstOperand === null) return;
      } else if (operator !== null) {
        secondOperand = getSecondOperand(displayContentString);
      } else {
        operator = isInputEqualsTo(userInput) ? null : userInput;
      }
    } else if (+displayContentString === result) {
      populateDisplayWith("");
      firstOperand = null;
    }

    function isInputValidOperator() {
      return isNaN(+userInput) && operators.includes(userInput);
    }

    function isPreviousInputOperator() {
      const perviousInput = displayContentString.slice(-2).trimEnd();

      return operators.includes(perviousInput);
    }

    function chopPreviousOperator() {
      return displayContentString.slice(0, -3);
    }

    function getFirstOperand(displayString) {
      const firstOperand = +displayString;

      return isNaN(firstOperand) ? null : firstOperand;
    }

    function getSecondOperand(displayString) {
      const secondOperandString = displayString.slice(
        displayString.indexOf(" ") + 3
      );

      return secondOperandString === "" || isNaN(+secondOperandString)
        ? null
        : +secondOperandString;
    }

    if (firstOperand !== null && secondOperand !== null) {
      if (isTryingToDivideByZero()) {
        populateDisplayWith("Error: Can't divide by zero mate");
        resetExpression();
        return;
      }

      result = operate(operator, firstOperand, secondOperand);

      populateDisplayWith(result);

      firstOperand = result;
      operator = isInputEqualsTo(userInput) ? null : userInput;
      secondOperand = null;
    }

    function isTryingToDivideByZero() {
      return operator === "/" && secondOperand === 0;
    }

    appendToDisplay(userInput);
  }

  function isInputEqualsTo(input) {
    return input === "=";
  }

  function appendToDisplay(input) {
    if (!isInputEqualsTo(input))
      display.textContent += isNaN(+input) ? ` ${input} ` : input;
  }

  function populateDisplayWith(input) {
    display.textContent = input;
  }

  document.addEventListener("click", getUserInput);
}

setUpCalculator(document.querySelector(".calculator"));
