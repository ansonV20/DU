const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const extras=vm.runInNewContext(`${fs.readFileSync(path.join(__dirname,"tree-extras.js"),"utf8")}\n({makeAvlTrace,makeCircularTrace,traversalCode})`);
const trace=vm.runInNewContext(`${fs.readFileSync(path.join(__dirname,"line-traces.js"),"utf8")}\nmakeLineTrace`);

test("three traversal orders show every visit and null base case",()=>{
  for(const [order,expected] of [["inorder","1, 2, 3"],["preorder","2, 1, 3"],["postorder","1, 3, 2"]]){
    const frames=trace("inorder",[2,1,3],0,order);
    assert.equal(frames.at(-1).extra,expected);
    assert.equal(frames.filter(frame=>frame.traceCode==="visit(node);").length,3);
    assert.equal(frames.filter(frame=>frame.traceCode==="if (node == null) return;"&&frame.traceValues.includes("→ true")).length,4);
    assert.ok(extras.traversalCode(order).includes(`void ${order}`));
  }
});

function inspectAvl(nodes){
  const children=(parent,side)=>nodes.find(n=>n.parent===parent.id&&n.side===side);
  const root=nodes.find(n=>n.parent===null);
  const keys=[];
  function walk(n){
    if(!n)return 0;
    const l=walk(children(n,"left"));keys.push(n.value);const r=walk(children(n,"right"));
    assert.ok(Math.abs(r-l)<=1,`unbalanced at ${n.value}`);
    return 1+Math.max(l,r);
  }
  walk(root);return keys.join(",");
}
test("AVL handles LL RR LR RL and duplicates",()=>{
  for(const input of [[3,2,1],[1,2,3],[3,1,2],[1,3,2],[5,3,7,2,4,6,8,1,9,5]]){
    const frames=extras.makeAvlTrace(input),last=frames.at(-1);
    assert.equal(inspectAvl(last.nodes),[...new Set(input)].sort((a,b)=>a-b).join(","));
    assert.ok(frames.every(frame=>frame.traceCode && frame.traceValues));
    if(input.length===3)assert.equal(last.nodes.find(n=>n.parent===null).value,2);
  }
});
test("circular traversal handles empty, single, and multiple nodes",()=>{
  for(const input of [[],[5],[3,1,2]]){
    const frames=extras.makeCircularTrace(input),last=frames.at(-1);
    assert.equal(frames.filter(f=>f.traceCode==="visit(cur);").length,input.length);
    if(input.length){
      assert.equal(last.linkNodes.at(-1).next,`N0(${input[0]})`);
      assert.equal(last.linkNodes[0].prev,`N${input.length-1}(${input.at(-1)})`);
      assert.match(last.traceValues,/stop after one cycle|output =/);
    }else assert.match(last.traceValues,/head == null → true/);
  }
});
