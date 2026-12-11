const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "tutorials.js"), "utf8");
const examples = vm.runInNewContext(source.split("function renderTutorialDemo")[0] + "\ntutorialExamples");
const values = frame => frame[0].match(/\d+/g).map(Number);

test("bubble visual frames match each full pass", () => {
  const frames = examples.find(item => item.id === "lab-2-sorting-and-measuring-time").frames;
  const array = values(frames[0]);
  for (let pass = 1; pass < frames.length; pass++) {
    for (let i = 0; i < array.length - pass; i++) {
      if (array[i] > array[i + 1]) [array[i], array[i + 1]] = [array[i + 1], array[i]];
    }
    assert.deepEqual(values(frames[pass]), array);
  }
});

test("bottom-up visual frames match successive merge passes", () => {
  const frames = examples.find(item => item.id === "lab-7-bottom-up-merge-sort").frames;
  let array = values(frames[0]);
  for (let pass = 1; pass < frames.length; pass++) {
    const width = 2 ** (pass - 1);
    const next = [];
    for (let i = 0; i < array.length; i += width * 2) {
      const left = array.slice(i, i + width);
      const right = array.slice(i + width, i + 2 * width);
      while (left.length && right.length) next.push(left[0] <= right[0] ? left.shift() : right.shift());
      next.push(...left, ...right);
    }
    array = next;
    assert.deepEqual(values(frames[pass]), array);
  }
});
