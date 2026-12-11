const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "sorting-variants.js"), "utf8");
const {makeStabilityTrace, sortingVariants} = vm.runInNewContext(`${source}\n({makeStabilityTrace, sortingVariants})`);

test("each variant sorts duplicate keys and advertised stable variants preserve order", () => {
  const stable = new Set(["bubble/early-strict", "bubble/fixed-strict", "selection/shift",
    "insertion/strict", "merge/left", "quick/stable-three", "heapSort/indexed"]);
  for (const [sort, variants] of Object.entries(sortingVariants)) {
    for (const variant of variants) {
      for (let n = 0; n <= 5; n++) {
        for (let code = 0; code < 3 ** n; code++) {
          let value = code;
          const input = Array.from({length:n}, (_, i) => {
            const key = value % 3;
            value = Math.floor(value / 3);
            return {key, tag:String(i)};
          });
          const result = makeStabilityTrace(sort, variant.id, input).at(-1).items;
          assert.deepEqual([...result].map(item => item.key), input.map(item => item.key).sort((a, b) => a - b), `${sort}/${variant.id}`);
          if (stable.has(`${sort}/${variant.id}`)) {
            for (const key of [0, 1, 2]) {
              assert.deepEqual([...result].filter(item => item.key === key).map(item => item.tag),
                input.filter(item => item.key === key).map(item => item.tag), `${sort}/${variant.id}`);
            }
          }
        }
      }
    }
  }
});

test("tagged example demonstrates each unstable variant", () => {
  for (const [sort, variant] of [["bubble", "early-equal"], ["selection", "swap"],
    ["insertion", "equal"], ["merge", "right"], ["quick", "lomuto"], ["heapSort", "ordinary"]]) {
    const result = makeStabilityTrace(sort, variant).at(-1).items;
    assert.deepEqual([...result].filter(item => item.key === 2).map(item => item.tag), ["B", "A"], `${sort}/${variant}`);
  }
});

test("early exit and equality rules change bubble comparison counts", () => {
  const sorted = [1, 2, 3, 4].map((key, i) => ({key, tag:String(i)}));
  assert.equal(makeStabilityTrace("bubble", "early-strict", sorted).at(-1).comparisons, 3);
  assert.equal(makeStabilityTrace("bubble", "fixed-strict", sorted).at(-1).comparisons, 6);
  const equal = sorted.map(item => ({...item, key:2}));
  assert.equal(makeStabilityTrace("bubble", "early-strict", equal).at(-1).comparisons, 3);
  assert.equal(makeStabilityTrace("bubble", "early-equal", equal).at(-1).comparisons, 6);
});
