function setUpCalculator() {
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
        console.log("Invalid operator entered!");
        break;
    }

    if (result !== undefined) outputToConsole(result);

    function outputToConsole(result) {
      console.log(result);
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
  }

  operate("/", 5, 2);
}

setUpCalculator();
