"use strict";

const expressionOperators = new Set(["+", "-", "*", "/"]);
const expressionPrecedence = {"+":1, "-":1, "*":2, "/":2};
class ExpressionError extends Error {}

function expressionTokens(input, notation) {
  const text = input.trim();
  if (!text) throw new ExpressionError("Enter an expression.");
  if (text.length > 256) throw new ExpressionError("Use at most 256 characters.");
  let tokens;
  if (notation === "infix") {
    tokens = [];
    const matcher = /\s*(\d+|[()+*/-])/y;
    let position = 0;
    while (position < text.length) {
      matcher.lastIndex = position;
      const match = matcher.exec(text);
      if (!match) throw new ExpressionError("Use only whole numbers, +, -, *, / and parentheses.");
      tokens.push(match[1]);
      position = matcher.lastIndex;
    }
  } else if (notation === "prefix" || notation === "postfix") {
    tokens = text.split(/\s+/);
  } else {
    throw new ExpressionError("Choose a supported notation.");
  }
  if (tokens.length > 31) throw new ExpressionError("Use at most 31 tokens.");
  for (const token of tokens) {
    if (/^\d+$/.test(token)) {
      if (Number(token) > 999) throw new ExpressionError("Each operand must be between 0 and 999.");
    } else if (!expressionOperators.has(token) && !(notation === "infix" && (token === "(" || token === ")"))) {
      throw new ExpressionError("Invalid token. Separate prefix or postfix tokens with spaces.");
    }
  }
  return tokens;
}

function infixToPostfix(tokens, steps) {
  const output = [], operators = [];
  let expectOperand = true;
  const snapshot = message => steps.push(`${message} Output: ${output.join(" ") || "empty"}; operator stack (bottom → top): ${operators.join(" ") || "empty"}.`);
  for (const token of tokens) {
    if (/^\d+$/.test(token)) {
      if (!expectOperand) throw new ExpressionError("An operator is missing between operands.");
      output.push(token);
      expectOperand = false;
      snapshot(`Send ${token} to the output.`);
    } else if (token === "(") {
      if (!expectOperand) throw new ExpressionError("An operator is missing before '('.");
      operators.push(token);
      snapshot("Push '('.");
    } else if (token === ")") {
      if (expectOperand) throw new ExpressionError("A value is missing before ')'.");
      while (operators.length && operators.at(-1) !== "(") output.push(operators.pop());
      if (!operators.length) throw new ExpressionError("Unmatched ')'.");
      operators.pop();
      snapshot("Pop operators up to '(' and discard the parentheses.");
      expectOperand = false;
    } else {
      if (expectOperand) throw new ExpressionError("An operand is missing; unary operators are not supported.");
      while (operators.length && operators.at(-1) !== "(" && expressionPrecedence[operators.at(-1)] >= expressionPrecedence[token]) output.push(operators.pop());
      operators.push(token);
      expectOperand = true;
      snapshot(`Pop higher or equal precedence operators, then push ${token}.`);
    }
  }
  if (expectOperand) throw new ExpressionError("The expression ends before an operand.");
  while (operators.length) {
    const op = operators.pop();
    if (op === "(") throw new ExpressionError("Unmatched '('.");
    output.push(op);
  }
  snapshot("Pop the remaining operators.");
  return output;
}

function expressionTree(tokens, notation, steps) {
  const stack = [];
  const sequence = notation === "prefix" ? [...tokens].reverse() : tokens;
  for (const token of sequence) {
    if (/^\d+$/.test(token)) {
      stack.push({token});
      steps.push(`Read ${token}: push a leaf. Tree stack size: ${stack.length}.`);
    } else {
      if (stack.length < 2) throw new ExpressionError(`Operator ${token} needs two operands.`);
      const first = stack.pop(), second = stack.pop();
      const left = notation === "prefix" ? first : second;
      const right = notation === "prefix" ? second : first;
      stack.push({token, left, right});
      steps.push(`Read ${token}: join left ${expressionInfix(left)} and right ${expressionInfix(right)}. Tree stack size: ${stack.length}.`);
    }
  }
  if (stack.length !== 1) throw new ExpressionError("The expression has extra operands.");
  return stack[0];
}

function expressionInfix(node) {
  return node.left ? `(${expressionInfix(node.left)} ${node.token} ${expressionInfix(node.right)})` : node.token;
}

function expressionTraversal(node, order) {
  if (!node.left) return [node.token];
  const left = expressionTraversal(node.left, order), right = expressionTraversal(node.right, order);
  return order === "prefix" ? [node.token, ...left, ...right] : [...left, ...right, node.token];
}

function evaluateExpression(postfix) {
  const stack = [], steps = [];
  for (const token of postfix) {
    if (/^\d+$/.test(token)) {
      stack.push(Number(token));
      steps.push(`Push ${token}. Stack: [${stack.join(", ")}].`);
    } else {
      const right = stack.pop(), left = stack.pop();
      if (token === "/" && right === 0) throw new ExpressionError("Cannot evaluate division by zero.");
      const value = token === "+" ? left + right : token === "-" ? left - right : token === "*" ? left * right : left / right;
      if (!Number.isFinite(value)) throw new ExpressionError("The result is outside the supported numeric range.");
      stack.push(value);
      steps.push(`Pop right ${right}, then left ${left}: ${left} ${token} ${right} = ${value}. Push ${value}. Stack: [${stack.join(", ")}].`);
    }
  }
  return {value:stack[0], steps};
}

function convertExpression(input, notation) {
  const tokens = expressionTokens(input, notation), steps = [];
  const postfix = notation === "infix" ? infixToPostfix(tokens, steps) : tokens;
  const tree = expressionTree(postfix, notation === "prefix" ? "prefix" : "postfix", steps);
  const postorder = expressionTraversal(tree, "postfix");
  return {tree, infix:expressionInfix(tree), prefix:expressionTraversal(tree, "prefix").join(" "),
    postfix:postorder.join(" "), conversionSteps:steps, evaluation:evaluateExpression(postorder)};
}

if (typeof module !== "undefined" && module.exports) module.exports = {convertExpression};

if (typeof document !== "undefined") {
  const byId = id => document.getElementById(id);
  const sectionLinks = document.querySelectorAll(".expression-sidebar nav a");
  function updateSectionLink() {
    const active = location.hash || "#idea";
    sectionLinks.forEach(link => {
      if (link.getAttribute("href") === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("hashchange", updateSectionLink);
  updateSectionLink();
  renderConceptMap(byId("expression-map"), {
    cards:[["Expression", "Values and binary operators."], ["Expression tree", "Grouping becomes parent and children."], ["Traversal", "Visit nodes in order to produce notation."]],
    links:["becomes", "read with"]
  });
  const input = byId("expression-input"), notation = byId("notation"), error = byId("expression-error");
  function displaySteps(id, steps) {
    byId(id).replaceChildren(...steps.map(step => {
      const li = document.createElement("li"); li.textContent = step; return li;
    }));
  }
  function treeList(node, branch) {
    const li = document.createElement("li"), text = document.createElement("span");
    text.className = "tree-token";
    text.textContent = `${branch}: ${node.token}${node.left ? " (operator)" : " (operand)"}`;
    li.append(text);
    if (node.left) {
      const ul = document.createElement("ul");
      ul.append(treeList(node.left, "L"), treeList(node.right, "R"));
      li.append(ul);
    }
    return li;
  }
  function showExpression() {
    let result;
    try { result = convertExpression(input.value, notation.value); }
    catch (exception) {
      if (!(exception instanceof ExpressionError)) throw exception;
      error.textContent = exception.message;
      byId("expression-result").hidden = true;
      return;
    }
    error.textContent = "";
    byId("expression-result").hidden = false;
    byId("out-infix").textContent = result.infix;
    byId("out-prefix").textContent = result.prefix;
    byId("out-postfix").textContent = result.postfix;
    byId("out-value").textContent = String(result.evaluation.value);
    const ul = document.createElement("ul");
    ul.append(treeList(result.tree, "Root"));
    byId("expression-tree").replaceChildren(ul);
    displaySteps("conversion-steps", result.conversionSteps);
    displaySteps("evaluation-steps", result.evaluation.steps);
  }
  byId("expression-form").addEventListener("submit", event => {event.preventDefault(); showExpression();});
  document.querySelectorAll("[data-example]").forEach(button => button.addEventListener("click", () => {
    notation.value = "infix";
    input.value = button.dataset.example;
    showExpression();
  }));
  showExpression();
}
