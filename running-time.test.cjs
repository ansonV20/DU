const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "running-time.js"), "utf8");
const getRunningTime = vm.runInNewContext(`${source}\ngetRunningTime`);

test("every topic and selectable structure operation has all three cases and assumptions", () => {
  for (const [id, operations] of Object.entries({
    bubble:[""],selection:[""],insertion:[""],merge:[""],quick:[""],heapSort:[""],
    linear:[""],binary:[""],bst:[""],inorder:[""],avl:[""],circular:[""],heap:[""],hash:[""],recursion:[""],
    stack:["push","pop","peek"],queue:["offer","poll","peek"],
    list:["insert","remove","reverse"],doubly:["insert","remove","reverse"]
  })) for (const operation of operations) {
    const time=getRunningTime(id,operation);
    for (const field of ["scope","best","average","worst","note"]) assert.ok(time[field], `${id}/${operation}: ${field}`);
  }
});

test("selected operation determines complexity and explains assumptions", () => {
  assert.equal(getRunningTime("list","insert").worst,"Θ(n)");
  assert.equal(getRunningTime("doubly","reverse").best,"Θ(n)");
  assert.equal(getRunningTime("stack","push").worst,"Θ(n)");
  assert.equal(getRunningTime("stack","peek").worst,"Θ(1)");
  assert.match(getRunningTime("stack","push").note,/Amortized cost is not an average/);
  assert.match(getRunningTime("binary","").note,/setup is excluded/);
  assert.match(getRunningTime("hash","").note,/exactly 11 slots/);
  assert.equal(getRunningTime("heapSort","").best,"Θ(n)");
  assert.throws(()=>getRunningTime("unknown",""),/Missing running time/);
});
