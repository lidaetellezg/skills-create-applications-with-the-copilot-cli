// Supported operations: + (addition), - (subtraction), * (multiplication),
// / (division), % (modulo), ^ (exponentiation), and sqrt (square root).
function add(left, right) {
  return left + right;
}

function subtract(left, right) {
  return left - right;
}

function multiply(left, right) {
  return left * right;
}

function divide(left, right) {
  if (right === 0) {
    throw new RangeError("Cannot divide by zero.");
  }

  return left / right;
}

function modulo(left, right) {
  if (right === 0) {
    throw new RangeError("Cannot modulo by zero.");
  }

  return left % right;
}

function exponentiate(base, exponent) {
  return base ** exponent;
}

function squareRoot(value) {
  if (value < 0) {
    throw new RangeError("Cannot take the square root of a negative number.");
  }

  return Math.sqrt(value);
}

function calculate(left, operator, right) {
  switch (operator) {
    case "+":
      return add(left, right);
    case "-":
      return subtract(left, right);
    case "*":
      return multiply(left, right);
    case "/":
      return divide(left, right);
    case "%":
      return modulo(left, right);
    case "^":
      return exponentiate(left, right);
    case "sqrt":
    case "√":
      if (right !== undefined) {
        throw new Error("Square root accepts one operand.");
      }

      return squareRoot(left);
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

function runCli(args) {
  if (args.length === 2 && (args[0] === "sqrt" || args[0] === "√")) {
    const value = Number(args[1]);

    if (!Number.isFinite(value)) {
      throw new Error("The square root operand must be a valid number.");
    }

    return calculate(value, args[0]);
  }

  if (args.length !== 3) {
    throw new Error(
      "Usage: node src/calculator.js <number> <+|-|*|/|%|^> <number> | sqrt <number>",
    );
  }

  const [leftInput, operator, rightInput] = args;
  const left = Number(leftInput);
  const right = Number(rightInput);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be valid numbers.");
  }

  return calculate(left, operator, right);
}

if (require.main === module) {
  try {
    console.log(runCli(process.argv.slice(2)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  exponentiate,
  squareRoot,
  calculate,
};
