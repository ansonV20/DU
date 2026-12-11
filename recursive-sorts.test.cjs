const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "recursive-sorts.js"), "utf8");
const {makeRecursiveSortTrace, recursiveSorts} = vm.runInNewContext(`${source}\n({makeRecursiveSortTrace, recursiveSorts})`);

test("recursive sorts handle empty, one-value, duplicates, negatives and reverse order", () => {
  for (const id of ["bubble","selection","insertion","heapSort"]) {
    for (const input of [[],[5],[1,2,3],[3,2,1],[3,-1,3,0],Array.from({length:9},(_,i)=>9-i)]) {
      const frames=makeRecursiveSortTrace(id,input);
      assert.equal(frames.at(-1).items.map(x=>x.value).join(","), [...input].sort((a,b)=>a-b).join(","), `${id}: ${input}`);
      assert.ok(frames.every(frame=>frame.traceCode && frame.traceValues));
    }
    assert.ok(recursiveSorts[id].code.includes("siftDown(") || recursiveSorts[id].code.includes("sort(a,"));
  }
});

test("bubble traces passes, comparisons, early return and call stack", () => {
  const frames=makeRecursiveSortTrace("bubble",[3,2,1]);
  assert.match(frames[0].traceValues,/end = 2/);
  assert.ok(frames.some(f=>f.traceValues.includes("3 > 2 → true")));
  assert.ok(frames.some(f=>f.traceValues.includes("sort(2) → sort(1)")));
  assert.ok(frames.some(f=>f.traceCode==="if (end <= 0) return;" && f.traceValues.includes("0 <= 0 → true")));
  const sorted=makeRecursiveSortTrace("bubble",[1,2,3]);
  assert.ok(sorted.some(f=>f.traceCode==="if (!changed) return;" && f.traceValues.includes("!changed → true")));
  assert.equal(sorted.filter(f=>f.traceCode==="void sort(int[] a, int end) {").length,1);
});

test("selection follows base case and recursive calls", () => {
  const frames=makeRecursiveSortTrace("selection",[3,1,2]);
  assert.ok(frames.some(f=>f.traceValues.includes("1 < 3 → true")));
  assert.ok(frames.some(f=>f.traceCode==="i < a.length" && f.traceValues.includes("3 < 3 → false")));
  assert.ok(frames.some(f=>f.traceCode==="if (begin >= a.length - 1) return;" && f.traceValues.includes("2 >= 2 → true")));
  assert.ok(frames.some(f=>f.traceValues.includes("sort(0) → sort(1) → sort(2)")));
});

test("insertion sorts smaller prefix before inserting while unwinding", () => {
  const frames=makeRecursiveSortTrace("insertion",[3,2,1]);
  const base=frames.findIndex(f=>f.traceCode==="if (n <= 1) return;" && f.traceValues.includes("1 <= 1 → true"));
  const firstInsert=frames.findIndex(f=>f.traceCode==="int j = n - 1;");
  assert.ok(base < firstInsert);
  assert.ok(frames.some(f=>f.traceValues.includes("sort(3) → sort(2) → sort(1)")));
  assert.ok(frames.some(f=>f.traceValues.includes("j > 0 → false; comparison skipped.")));
});

test("recursive heap repair has call stack, base case and synchronized heap suffix", () => {
  const frames=makeRecursiveSortTrace("heapSort",[1,2,3,4,5,6,7]);
  assert.ok(frames.some(f=>f.traceValues.includes("siftDown(7, 0) → siftDown(7,")));
  assert.ok(frames.some(f=>f.traceCode==="if (largest == i) return;" && f.traceValues.includes("→ true")));
  for(const frame of frames){
    assert.equal(frame.done.length,frame.items.length-frame.heapSize);
    assert.ok(frame.done.every(index=>index>=frame.heapSize));
  }
});

test("invalid recursive sort is rejected", () => {
  assert.throws(()=>makeRecursiveSortTrace("merge",[1]),/Unknown recursive sort/);
});
