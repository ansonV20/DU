const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "visual-guides.js"), "utf8");
const {makePeakTrace, heapGuideSteps} = vm.runInNewContext(`${source}\n({makePeakTrace, heapGuideSteps})`);

test("peak trace finds a valid local peak including ties and empty input", () => {
  const empty = makePeakTrace([]);
  assert.match(empty.at(-1).traceValues, /return -1/);
  const local = makePeakTrace([1, 3, 2, 1, 5]).at(-1);
  assert.equal(local.done[0], 1);
  for (let n = 1; n <= 6; n++) {
    for (let code = 0; code < 3 ** n; code++) {
      let value = code;
      const input = Array.from({length:n}, () => {const digit = value % 3; value = Math.floor(value / 3); return digit;});
      const frames = makePeakTrace(input);
      const index = frames.at(-1).done[0];
      assert.ok(index >= 0 && index < n);
      assert.ok(index === 0 || input[index] >= input[index - 1]);
      assert.ok(index === n - 1 || input[index] >= input[index + 1]);
      assert.ok(frames.filter(frame => frame.traceCode === "if (a[mid] < a[mid + 1])").length <= Math.ceil(Math.log2(n)));
    }
  }
});

test("heap insertion and deletion show the correct final heap", () => {
  assert.deepEqual([...heapGuideSteps("insert").at(-1).heap], [10, 7, 9, 2, 5, 3, 8]);
  const deletion = heapGuideSteps("delete").at(-1);
  assert.deepEqual([...deletion.heap], [8, 7, 3, 2, 5]);
  assert.deepEqual([...deletion.removed], [9]);
});

test("both lecture methods find the fifth smallest and preserve heap order", () => {
  const minFrames = heapGuideSteps("fifth-min");
  assert.deepEqual([...minFrames.at(-1).removed], [17, 18, 38, 45, 48]);
  for (const {heap} of minFrames) {
    for (let i = 1; i < heap.length; i++) assert.ok(heap[Math.floor((i - 1) / 2)] <= heap[i]);
  }
  const maxFrames = heapGuideSteps("fifth-max");
  for (const {heap} of maxFrames) {
    assert.equal(heap.length, 5);
    for (let i = 1; i < heap.length; i++) assert.ok(heap[Math.floor((i - 1) / 2)] >= heap[i]);
  }
  assert.equal(maxFrames.at(-1).heap[0], 48);
  assert.deepEqual([...maxFrames.at(-1).heap].sort((a, b) => a - b), [17, 18, 38, 45, 48]);
});
