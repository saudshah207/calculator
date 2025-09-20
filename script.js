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

  const operators = ["+", "-", "*", "/", "="],
    decimalPointButton = calculator.querySelector(".point-button");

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

    if (isInputValidOperator(input)) {
      if (isPreviousInputDecimalPoint()) appendToDisplay("0");

      if (isPreviousInputOperator() && !isInputEqualsTo()) {
        const expressionWithoutPrevOperator = chopPreviousOperator();
        populateDisplayWith(expressionWithoutPrevOperator);
        setOperator();
      }

      if (firstOperand === null && !isInputEqualsTo()) {
        operator = input;
        firstOperand = getFirstOperand(displayContentString);

        if (firstOperand === null) return;
      } else if (operator !== null) {
        secondOperand = getSecondOperand(displayContentString);
      } else {
        setOperator();
      }

      enableDecimalPointButton();
    } else if (+displayContentString === result) {
      if (isInputDecimalPoint()) {
        disableDecimalPointButton();
        if (displayContentString.includes(".")) populateDisplayWith("0");
      } else if (!isInputDecimalPoint()) {
        populateDisplayWith("");
      }

      firstOperand = null;
      result = null;
    } else if (isInputDecimalPoint()) {
      if (displayContentString.includes("Error")) populateDisplayWith("0");

      if (
        firstOperand !== null &&
        getSecondOperand(displayContentString) === null
      )
        appendToDisplay("0");

      disableDecimalPointButton();
    }

    function isPreviousInputDecimalPoint() {
      return displayContentString.slice(-1) === ".";
    }

    function isPreviousInputOperator() {
      const perviousInput = displayContentString.slice(-2).trimEnd();

      return operators.includes(perviousInput);
    }

    function chopPreviousOperator() {
      return displayContentString.slice(0, -3);
    }

    function isInputEqualsTo() {
      return input === "=";
    }

    function setOperator() {
      operator = isInputEqualsTo() ? null : input;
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

    function isInputDecimalPoint() {
      return input === ".";
    }

    if (firstOperand !== null && secondOperand !== null) {
      result = calculateResult();

      if (result === undefined) return;
      else populateDisplayWith(result);

      prepareForNextExpression();
    }

    function prepareForNextExpression() {
      firstOperand = result;
      setOperator();
      secondOperand = null;
    }

    if (!isInputEqualsTo()) appendToDisplay(input);
  }

  function resetExpression() {
    firstOperand = null;
    secondOperand = null;
    operator = null;
    result = null;

    enableDecimalPointButton();
  }

  function isInputValidOperator(input) {
    return operators.includes(input);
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

  function enableDecimalPointButton() {
    decimalPointButton.removeAttribute("disabled");
  }

  function disableDecimalPointButton() {
    decimalPointButton.setAttribute("disabled", "");
  }

  function appendToDisplay(input) {
    display.textContent += isInputValidOperator(input) ? ` ${input} ` : input;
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
