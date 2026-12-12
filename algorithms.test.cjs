"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadAlgorithms() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const p1 = fs.readFileSync(path.join(__dirname, "algorithms-data.js"), "utf8");
  const p2 = fs.readFileSync(path.join(__dirname, "algorithms-data-2.js"), "utf8");
  vm.runInContext(p1, ctx);
  vm.runInContext(p2, ctx);
  return ctx.window.COMP2011_ALGORITHMS;
}

test("all algorithm entries have Cantonese story, logic, example, and zero-import Java code", () => {
  const algos = loadAlgorithms();
  assert.ok(Array.isArray(algos) && algos.length >= 30, "expected >= 30 algorithms");

  const ids = new Set();
  for (const algo of algos) {
    assert.ok(algo.id && !ids.has(algo.id), `duplicate or missing id: ${algo.id}`);
    ids.add(algo.id);
    assert.ok(algo.group && algo.lec && algo.title, `missing metadata on ${algo.id}`);
    assert.ok(typeof algo.story === "string" && algo.story.length > 20, `missing story on ${algo.id}`);
    assert.ok(Array.isArray(algo.logic) && algo.logic.length >= 2, `missing logic steps on ${algo.id}`);
    assert.ok(typeof algo.example === "string" && algo.example.length > 10, `missing example on ${algo.id}`);
    assert.ok(typeof algo.code === "string" && algo.code.length > 20, `missing code on ${algo.id}`);
    assert.ok(!/\bimport\s+/.test(algo.code), `Java code must not use import statements in ${algo.id}`);
    assert.ok(!/java\.util\./.test(algo.code), `Java code must not reference java.util in ${algo.id}`);
    assert.ok(!/\bArrays\./.test(algo.code), `Java code must not use Arrays.* in ${algo.id}`);
    assert.ok(!/1000003/.test(algo.code), `Java code must not use magic hash constants in ${algo.id}`);
  }

  for (const requiredId of [
    "two-heaps",
    "count-inversions",
    "top-k-heap",
    "avl-rotations",
    "validate-bst",
    "hashing-chaining-probing",
    "hashing-applications",
    "peak-finding",
    "median-two-sorted",
  ]) {
    assert.ok(ids.has(requiredId), `expected required algorithm ${requiredId}`);
  }
});

test("all past exam entries (2023-2026) have Cantonese logic, examples, and zero-import Java", () => {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const raw = fs.readFileSync(path.join(__dirname, "past-exams-data.js"), "utf8");
  vm.runInContext(raw, ctx);
  const exams = ctx.window.COMP2011_ALGORITHMS;
  assert.ok(Array.isArray(exams) && exams.length >= 13, "expected >= 13 past exam questions");

  for (const item of exams) {
    assert.ok(item.id && item.group && item.title && item.story);
    assert.ok(Array.isArray(item.logic) && item.logic.length >= 2);
    assert.ok(typeof item.example === "string" && item.example.length > 10);
    assert.ok(!/\bimport\s+/.test(item.code), `no import allowed in ${item.id}`);
    assert.ok(!/java\.util\./.test(item.code), `no java.util allowed in ${item.id}`);
    assert.ok(!/\bArrays\./.test(item.code), `no Arrays.* allowed in ${item.id}`);
    assert.ok(!/1000003/.test(item.code), `no magic hash constants allowed in ${item.id}`);
  }
});
