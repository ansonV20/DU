const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "line-traces.js"), "utf8");
const makeTrace = vm.runInNewContext(`${source}\nmakeLineTrace`);

test("sorting traces preserve results for duplicates, negatives and one value", () => {
  for (const id of ["bubble", "selection", "insertion", "merge", "quick", "heapSort"]) {
    for (const input of [[7, 3, 8, 2, 5, 1], [3, -1, 3, 0], [1]]) {
      const frames = makeTrace(id, input, 0);
      assert.equal(frames.at(-1).items.map(item => item.value).join(","), [...input].sort((a, b) => a - b).join(","), id);
    }
  }
});

test("bubble comparison records both operands and the correct boolean", () => {
  for (const [input, expected] of [[[7, 3], "7 > 3 → true"], [[3, 7], "3 > 7 → false"], [[3, 3], "3 > 3 → false"]]) {
    const frame = makeTrace("bubble", input, 0).find(item => item.traceCode?.startsWith("if (a[j]"));
    assert.match(frame.traceValues, /j = 0/);
    assert.ok(frame.traceValues.includes(expected));
  }
});

test("search, merge, heap and hash conditions report outcomes", () => {
  const checks = [
    ["linear", [5, 2], 2, ["5 == 2 → false", "2 == 2 → true"]],
    ["binary", [1, 3, 5], 5, ["3 == 5 → false", "3 < 5 → true", "5 == 5 → true"]],
    ["merge", [3, 2, 2], 0, ["3 <= 2 → false", "2 <= 2 → true"]],
    ["heap", [3, 7], 0, ["7 > 3 → true", "i > 0 → false"]],
    ["heapSort", [3, 7], 0, ["7 > 3 → true", "r < size → false"]],
    ["hash", [7, 18, 7], 0, ["7 != 18 → true", "7 != 7 → false"]]
  ];
  for (const [id, input, target, expected] of checks) {
    const text = makeTrace(id, input, target).map(frame => frame.traceValues || "").join("\n");
    for (const value of expected) assert.ok(text.includes(value), `${id}: ${value}`);
  }
});

test("every topic supplies values for its main operations", () => {
  for (const id of ["bubble", "selection", "insertion", "merge", "quick", "heapSort", "linear", "binary", "stack", "queue", "list", "bst", "inorder", "heap", "hash", "recursion"]) {
    const frames = makeTrace(id, [7, 3, 8, 2, 5, 1], 5);
    assert.ok(frames.some(frame => frame.traceCode && frame.traceValues), id);
  }
});

test("heap sort trace keeps the sorted suffix outside the heap", () => {
  for (const frame of makeTrace("heapSort", [7, 3, 8, 2, 5, 1], 0)) {
    assert.equal(frame.done.length, frame.items.length - frame.heapSize);
    assert.ok(frame.done.every(index => index >= frame.heapSize));
  }
});

test("quicksort starts at method entry, tests base cases, loops and returns", () => {
  const frames = makeTrace("quick", [7, 3, 8, 2, 5, 1], 0);
  assert.equal(frames[0].traceCode, "void sort(int[] a, int lo, int hi) {");
  assert.match(frames[0].traceValues, /lo = 0, hi = 5/);
  assert.match(frames[0].traceValues, /\[7, 3, 8, 2, 5, 1\]/);
  assert.equal(frames[1].traceCode, "if (lo >= hi) return;");
  assert.match(frames[1].traceValues, /0 >= 5 → false/);
  assert.equal(frames[2].traceCode, "int p = a[hi], next = lo;");
  assert.match(frames[2].traceValues, /p = a\[5\] = 1, next = 0/);
  assert.ok(frames.some(f => f.traceCode === "scan < hi" && f.traceValues.includes("5 < 5 → false")));
  assert.ok(frames.some(f => f.traceCode === "if (lo >= hi) return;" && f.traceValues.includes("0 >= -1 → true")));
  assert.ok(frames.some(f => f.traceCode === "if (a[scan] <= p) swap(a, next++, scan);" && f.traceValues.includes("7 <= 1 → false")));
  assert.ok(frames.some(f => f.traceCode === "} // return from sort" && f.traceValues.includes("sort(0, 5)")));
  const single = makeTrace("quick", [4], 0);
  assert.match(single[1].traceValues, /0 >= 0 → true/);
});

test("merge snapshots are real array writes, including temporary duplicates", () => {
  const frames = makeTrace("merge", [3, 1], 0);
  const assignment = frames.find(f => f.traceCode === "a[k++] = ...; // assignment");
  assert.equal(assignment.items.map(item => item.value).join(","), "1,1");
  assert.equal(frames.at(-1).items.map(item => item.value).join(","), "1,3");
  assert.ok(frames.some(f => f.traceCode === "if (lo >= hi) return;" && f.traceValues.includes("0 >= 0 → true")));
});

test("every sorting algorithm matches numeric sorting over edge cases", () => {
  for (const id of ["bubble", "selection", "insertion", "merge", "quick", "heapSort"]) {
    for (const input of [[1], [1,2,3], [3,2,1], [0,-1,0,9,-1], [4,4,4,4], [9,8,7,6,5,4,3,2,1]]) {
      const frames = makeTrace(id, input, 0);
      assert.equal(frames.at(-1).items.map(item=>item.value).join(","), [...input].sort((a,b)=>a-b).join(","), `${id}: ${input}`);
      for (const frame of frames) assert.ok(frame.traceCode && frame.traceValues, id);
    }
  }
});

test("tree traversal includes null calls, visits and returns", () => {
  const frames = makeTrace("inorder", [2,1,3,2], 0);
  assert.ok(frames.some(f => f.traceCode === "if (node == null) return;" && f.traceValues.includes("node == null → true")));
  assert.equal(frames.filter(f=>f.traceCode==="visit(node);").map(f=>f.active[0]).length, 3);
  assert.equal(frames.at(-1).extra, "1, 2, 3");
  assert.equal(frames.at(-1).nodes.length, 3);
});

test("search failures, hash collisions and stack/queue results are traced", () => {
  for (const id of ["linear","binary"]) {
    const frames=makeTrace(id,[3,1,3],9);
    assert.equal(frames.at(-1).traceCode,"return -1;");
  }
  const hash=makeTrace("hash",[-1,10,21,10],0);
  assert.equal(hash.at(-1).items.filter(Boolean).length,3);
  assert.ok(hash.some(f=>f.traceCode==="i = (i + 1) % table.length;" && f.traceValues.includes("i = 0")));
  assert.equal(makeTrace("stack",[1,2,3],0).at(-1).items.map(x=>x.value).join(","),"1,2");
  assert.equal(makeTrace("queue",[1,2,3],0).at(-1).items.map(x=>x.value).join(","),"2,3");
});

test("twenty values are traced across sorting, search, trees, and recursion", () => {
  const input = Array.from({length:20}, (_, i) => 19 - i);
  for (const id of ["bubble","selection","insertion","merge","quick","heapSort"]) {
    const frames = makeTrace(id, input, 0);
    assert.equal(frames.at(-1).items.map(item => item.value).join(","), [...input].sort((a,b)=>a-b).join(","), id);
  }
  assert.ok(makeTrace("linear",input,0).some(frame=>frame.traceValues.includes("0 == 0 → true")));
  assert.equal(makeTrace("bst",input,0).at(-1).nodes.length,20);
  assert.ok(makeTrace("recursion",input,0).some(frame=>frame.traceValues.includes("Enter count: n = 20")));
});

test("full hash table terminates for a new key and still accepts duplicates", () => {
  const full = Array.from({length:11}, (_,i)=>i);
  const duplicate = makeTrace("hash", [...full, 3], 0);
  assert.equal(duplicate.at(-1).traceCode, "} // insertion complete");
  assert.equal(duplicate.at(-1).items.filter(Boolean).length,11);
  const overflow = makeTrace("hash", [...full, 11, 12], 0);
  assert.match(overflow.at(-1).traceValues, /table is full.*Remaining keys are not inserted/);
  assert.equal(overflow.at(-1).items.filter(Boolean).length,11);
  assert.ok(overflow.length < 200);
});
