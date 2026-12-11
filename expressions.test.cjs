const test = require("node:test");
const assert = require("node:assert/strict");
const {convertExpression} = require("./expressions.js");

test("all three input notations produce the same grouped tree and result", () => {
  for (const [notation, input] of [["infix", "(3 + 4) * 2"], ["prefix", "* + 3 4 2"], ["postfix", "3 4 + 2 *"]]) {
    const result = convertExpression(input, notation);
    assert.equal(result.infix, "((3 + 4) * 2)");
    assert.equal(result.prefix, "* + 3 4 2");
    assert.equal(result.postfix, "3 4 + 2 *");
    assert.equal(result.evaluation.value, 14);
  }
});

test("precedence, left associativity and operand order are preserved", () => {
  assert.equal(convertExpression("3 - 2 - 1", "infix").evaluation.value, 0);
  const nested = convertExpression("3 - (2 - 1)", "infix");
  assert.equal(nested.postfix, "3 2 1 - -");
  assert.equal(nested.evaluation.value, 2);
  assert.equal(convertExpression("8 / 2 * 3 + 1", "infix").evaluation.value, 13);
  assert.equal(convertExpression("/ 8 - 3 1", "prefix").evaluation.value, 4);
  assert.equal(convertExpression("42", "postfix").evaluation.value, 42);
});

test("reject malformed inputs, unsupported tokens and division by zero", () => {
  for (const [notation, input] of [["infix", "3 4"], ["infix", "3 +"], ["infix", "(3 + 4"], ["infix", "3 + 4)"], ["infix", "3(4)"], ["infix", "-2"], ["infix", "1000"], ["prefix", "+ 1"], ["postfix", "1 2"], ["postfix", "1 0 /"], ["postfix", "1 2 + <script>"]]) {
    assert.throws(() => convertExpression(input, notation), Error, `${notation}: ${input}`);
  }
});
