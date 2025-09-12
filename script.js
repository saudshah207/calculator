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

    function roundFloatToFractionDigits(float, fractionDigits) {
      return +float.toFixed(fractionDigits);
    }

    if (!Number.isInteger(result)) return roundFloatToFractionDigits(result, 5);

    return result;
  }

  let firstOperand = null,
    secondOperand = null,
    operator = null,
    result = null;

  const operators = ["+", "-", "*", "/", "="];

  function getUserInput(userInput) {
    processUserInput(userInput);
  }

  function processUserInput(input) {
    if (input === "CLEAR") {
      populateDisplayWith("0");
      resetExpression();
      return;
    }

    const displayContentString = display.textContent;

    if (
      (displayContentString === "0" ||
        displayContentString.includes("Error")) &&
      !isNaN(+input)
    ) {
      populateDisplayWith("");
    }

    if (isInputValidOperator()) {
      if (isPreviousInputOperator() && !isInputEqualsTo(input)) {
        const expressionWithoutPrevOperator = chopPreviousOperator();
        populateDisplayWith(expressionWithoutPrevOperator);
        operator = null;
      }

      if (firstOperand === null && !isInputEqualsTo(input)) {
        operator = input;
        firstOperand = getFirstOperand(displayContentString);

        if (firstOperand === null) return;
      } else if (operator !== null) {
        secondOperand = getSecondOperand(displayContentString);
      } else {
        operator = isInputEqualsTo(input) ? null : input;
      }
    } else if (+displayContentString === result) {
      populateDisplayWith("");
      firstOperand = null;
    }

    function isInputValidOperator() {
      return isNaN(+input) && operators.includes(input);
    }

    function isPreviousInputOperator() {
      const perviousInput = displayContentString.slice(-2).trimEnd();

      return operators.includes(perviousInput);
    }

    function chopPreviousOperator() {
      return displayContentString.slice(0, -3);
    }

    function isInputEqualsTo(input) {
      return input === "=";
    }

    function getFirstOperand(displayString) {
      const firstOperand = +displayString;

      return isNaN(firstOperand) ? null : firstOperand;
    }

    function getSecondOperand(displayString) {
      const secondOperandString = displayString.slice(
        displayString.indexOf(" ") + 3
      );

      if (secondOperandString === "" || isNaN(+secondOperandString)) {
        return null;
      }

      return +secondOperandString;
    }

    if (firstOperand !== null && secondOperand !== null) {
      result = calculateResult();

      if (result === undefined) return;
      else populateDisplayWith(result);

      prepareForNextExpression();
    }

    function prepareForNextExpression() {
      firstOperand = result;
      operator = isInputEqualsTo(input) ? null : input;
      secondOperand = null;
    }

    if (!isInputEqualsTo(input)) appendToDisplay(input);
  }

  function resetExpression() {
    firstOperand = null;
    secondOperand = null;
    operator = null;
    result = null;
  }

  function calculateResult() {
    if (isTryingToDivideByZero()) {
      populateDisplayWith("Error: Can't divide by zero mate");
      resetExpression();
      return;
    }

    function isTryingToDivideByZero() {
      return operator === "/" && secondOperand === 0;
    }

    result = operate(operator, firstOperand, secondOperand);

    return result;
  }

  function appendToDisplay(input) {
    display.textContent += isNaN(+input) ? ` ${input} ` : input;
  }

  function populateDisplayWith(input) {
    display.textContent = input;
  }

  function toggleTheme() {
    const themeVarsCSSRule = [...document.styleSheets[0].cssRules].find(
        (rule) => rule.selectorText === ":root"
      ),
      themeVarsCSSObject = themeVarsCSSRule.style;

    const backgroundColor =
        getThemeVar("--background-color") === "#000" ? "#fff" : "#000",
      textColor = getThemeVar("--text-color") === "#fff" ? "#000" : "#fff";

    function getThemeVar(variable) {
      return themeVarsCSSObject.getPropertyValue(variable);
    }

    themeVarsCSSObject.setProperty("--background-color", backgroundColor);
    themeVarsCSSObject.setProperty("--text-color", textColor);
  }

  document.addEventListener("click", delegateClickEvent);

  function delegateClickEvent(event) {
    if (event.target.matches(".input-buttons > button"))
      getUserInput(event.target.textContent);
    else if (event.target.dataset.buttonType === "theme-toggle") toggleTheme();
  }
}

setUpCalculator(document.querySelector(".calculator"));
