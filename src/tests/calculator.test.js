const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const test = require("node:test");

const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  exponentiate,
  squareRoot,
  calculate,
} = require("../calculator");
const calculatorPath = path.join(__dirname, "..", "calculator.js");

test("addition handles the example and decimal operands", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2.5, 1), -1.5);
});

test("subtraction handles the example and negative results", () => {
  assert.equal(subtract(10, 4), 6);
  assert.equal(subtract(3, 5), -2);
});

test("multiplication handles the example and negative operands", () => {
  assert.equal(multiply(45, 2), 90);
  assert.equal(multiply(-3, 4), -12);
});

test("division handles the example and fractional results", () => {
  assert.equal(divide(20, 5), 4);
  assert.equal(divide(7, 2), 3.5);
});

test("division by zero throws a RangeError", () => {
  assert.throws(() => divide(1, 0), {
    name: "RangeError",
    message: "Cannot divide by zero.",
  });
});

test("modulo handles the example and negative operands", () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(modulo(-5, 2), -1);
});

test("modulo by zero throws a RangeError", () => {
  assert.throws(() => modulo(5, 0), {
    name: "RangeError",
    message: "Cannot modulo by zero.",
  });
});

test("exponentiation handles the example and zero or negative exponents", () => {
  assert.equal(exponentiate(2, 3), 8);
  assert.equal(exponentiate(5, 0), 1);
  assert.equal(exponentiate(2, -2), 0.25);
});

test("square root handles the example and zero", () => {
  assert.equal(squareRoot(16), 4);
  assert.equal(squareRoot(0), 0);
});

test("square root of a negative number throws a RangeError", () => {
  assert.throws(() => squareRoot(-1), {
    name: "RangeError",
    message: "Cannot take the square root of a negative number.",
  });
});

test("calculate dispatches each supported operator", () => {
  assert.equal(calculate(2, "+", 3), 5);
  assert.equal(calculate(10, "-", 4), 6);
  assert.equal(calculate(45, "*", 2), 90);
  assert.equal(calculate(20, "/", 5), 4);
  assert.equal(calculate(5, "%", 2), 1);
  assert.equal(calculate(2, "^", 3), 8);
  assert.equal(calculate(16, "sqrt"), 4);
  assert.equal(calculate(16, "√"), 4);
});

test("calculate requires exactly one operand for square root", () => {
  assert.throws(() => calculate(16, "sqrt", 2), /accepts one operand/);
});

test("calculate rejects unsupported operators", () => {
  assert.throws(() => calculate(2, "&", 3), /Unsupported operator: &/);
});

test("CLI prints results for the example operations", () => {
  const examples = [
    { args: ["2", "+", "3"], expected: "5\n" },
    { args: ["10", "-", "4"], expected: "6\n" },
    { args: ["45", "*", "2"], expected: "90\n" },
    { args: ["20", "/", "5"], expected: "4\n" },
    { args: ["5", "%", "2"], expected: "1\n" },
    { args: ["2", "^", "3"], expected: "8\n" },
    { args: ["sqrt", "16"], expected: "4\n" },
    { args: ["√", "16"], expected: "4\n" },
  ];

  for (const { args, expected } of examples) {
    const result = spawnSync(process.execPath, [calculatorPath, ...args], {
      encoding: "utf8",
    });

    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, expected);
    assert.equal(result.stderr, "");
  }
});

test("CLI reports invalid input and division by zero", () => {
  const cases = [
    {
      args: ["2", "&", "3"],
      expectedError: "Unsupported operator: &",
    },
    {
      args: ["2", "+", "nope"],
      expectedError: "Both operands must be valid numbers.",
    },
    {
      args: ["2", "/", "0"],
      expectedError: "Cannot divide by zero.",
    },
    {
      args: ["5", "%", "0"],
      expectedError: "Cannot modulo by zero.",
    },
    {
      args: ["sqrt", "-1"],
      expectedError: "Cannot take the square root of a negative number.",
    },
    {
      args: ["2", "+"],
      expectedError: "Usage:",
    },
  ];

  for (const { args, expectedError } of cases) {
    const result = spawnSync(process.execPath, [calculatorPath, ...args], {
      encoding: "utf8",
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, new RegExp(expectedError));
    assert.equal(result.stdout, "");
  }
});
