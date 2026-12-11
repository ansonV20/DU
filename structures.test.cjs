const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "structures.js"), "utf8");
const {makeStructureTrace, listCode} = vm.runInNewContext(`${source}\n({makeStructureTrace, listCode})`);

function linkedValues(frame, doubly) {
  const nodes = frame.linkNodes;
  const head = nodes.find(node => node.isHead);
  const tail = nodes.find(node => node.isTail);
  const out = [], seen = new Set();
  let node = head, previous = "null";
  while (node) {
    assert.ok(!seen.has(node.id), "no cycle");
    seen.add(node.id);
    if (doubly) assert.equal(node.prev, previous);
    out.push(node.value);
    previous = `N${node.id}(${node.value})`;
    node = nodes.find(next => `N${next.id}(${next.value})` === node.next);
  }
  assert.equal(tail ? `N${tail.id}(${tail.value})` : "null", previous);
  return out.join(",");
}

for (const type of ["list", "doubly"]) {
  test(`${type}: insert front, middle, end and empty`, () => {
    for (const [input,index,expected] of [
      [[],0,"9"], [[1,2,3],0,"9,1,2,3"], [[1,2,3],1,"1,9,2,3"],
      [[1,2,3],3,"1,2,3,9"], [[1,1],1,"1,9,1"]
    ]) {
      const frames=makeStructureTrace(type,"insert",input,9,index);
      assert.equal(linkedValues(frames.at(-1),type==="doubly"),expected);
      assert.ok(frames.every(frame=>frame.traceCode && frame.traceValues));
    }
  });
  test(`${type}: remove front, middle, end and only node`, () => {
    for (const [input,index,expected] of [
      [[1,2,3],0,"2,3"], [[1,2,3],1,"1,3"], [[1,2,3],2,"1,2"], [[1],0,""]
    ]) {
      const frames=makeStructureTrace(type,"remove",input,9,index);
      assert.equal(linkedValues(frames.at(-1),type==="doubly"),expected);
      assert.ok(frames.some(frame=>frame.traceCode==="return cur.value;" && frame.traceValues.includes(`return ${input[index]}`)));
    }
  });
  test(`${type}: reverse empty, single and multiple nodes`, () => {
    for(const input of [[],[5],[1,2,3,1]]) {
      const frames=makeStructureTrace(type,"reverse",input,0,0);
      assert.equal(linkedValues(frames.at(-1),type==="doubly"),[...input].reverse().join(","));
      assert.equal(frames.filter(frame=>frame.traceCode==="cur.next = prev;").length,input.length);
      if(type==="doubly") assert.equal(frames.filter(frame=>frame.traceCode==="cur.prev = next;").length,input.length);
    }
  });
  test(`${type}: invalid indices throw without mutating`, () => {
    for(const [operation,input,index] of [["remove",[],0],["remove",[1],1],["insert",[1],2],["insert",[1],-1]]) {
      const frames=makeStructureTrace(type,operation,input,9,index);
      assert.match(frames.at(-1).traceValues,/throw IndexOutOfBoundsException/);
      assert.equal(linkedValues(frames.at(-1),type==="doubly"),input.join(","));
    }
    assert.match(listCode(type,"insert"),/index > size/);
  });
}

test("stack and queue expose operation results and empty behavior", () => {
  for (const [type,op,input,value,expected,result] of [
    ["stack","push",[1,2],3,"1,2,3","value = 3"],
    ["stack","pop",[1,2],0,"1","result = 2"],
    ["stack","peek",[1,2],0,"1,2","result = 2"],
    ["stack","pop",[],0,"","throws EmptyStackException"],
    ["stack","peek",[],0,"","throws EmptyStackException"],
    ["queue","offer",[1,2],3,"1,2,3","result = true"],
    ["queue","poll",[1,2],0,"2","result = 1"],
    ["queue","peek",[1,2],0,"1,2","result = 1"],
    ["queue","poll",[],0,"","returns null"],
    ["queue","peek",[],0,"","returns null"]
  ]) {
    const last=makeStructureTrace(type,op,input,value,0).at(-1);
    assert.equal(last.items.map(item=>item.value).join(","),expected);
    assert.ok(last.traceValues.includes(result), `${type}/${op}`);
  }
});
