"use strict";

const structureOperations = {
  stack: {
    push: {label:"push(value)", code:"stack.push(value);", explain:"Add a value to the top. The top is on the right."},
    pop: {label:"pop()", code:"int result = stack.pop();", explain:"Remove and return the top value. Java Stack.pop() throws EmptyStackException when empty."},
    peek: {label:"peek()", code:"int result = stack.peek();", explain:"Read the top value without removing it. Java Stack.peek() throws EmptyStackException when empty."}
  },
  queue: {
    offer: {label:"offer(value)", code:"boolean result = queue.offer(value);", explain:"Add at the back. A bounded queue may return false when full; this example is unbounded."},
    poll: {label:"poll()", code:"Integer result = queue.poll();", explain:"Remove and return the front value. On an empty queue, poll() returns null."},
    peek: {label:"peek()", code:"Integer result = queue.peek();", explain:"Read the front without removing it. On an empty queue, peek() returns null."}
  },
  list: {
    insert: {label:"Insert at index", explain:"Insert before the node at index. Index 0 is the front; index size is the end."},
    remove: {label:"Remove at index", explain:"Remove the node at index. Index 0 is the front; index size − 1 is the end."},
    reverse: {label:"Reverse", explain:"Reverse each next reference while keeping the next node safe."}
  }
};
structureOperations.doubly = structureOperations.list;

function listCode(type, operation) {
  const doubly = type === "doubly";
  if (operation === "insert") return `void insert(int index, int value) {
  if (index < 0 || index > size) throw new IndexOutOfBoundsException();
  Node prev = null, cur = head;
  for (int i = 0; i < index; i++) {
    prev = cur;
    cur = cur.next;
  }
  Node added = new Node(value);
  added.next = cur;
${doubly ? "  added.prev = prev;\n" : ""}  if (prev == null) head = added;
  else prev.next = added;
${doubly ? "  if (cur != null) cur.prev = added;\n" : ""}  if (cur == null) tail = added;
  size++;
}`;
  if (operation === "remove") return `int remove(int index) {
  if (index < 0 || index >= size) throw new IndexOutOfBoundsException();
  Node prev = null, cur = head;
  for (int i = 0; i < index; i++) {
    prev = cur;
    cur = cur.next;
  }
  if (prev == null) head = cur.next;
  else prev.next = cur.next;
${doubly ? "  if (cur.next != null) cur.next.prev = prev;\n" : ""}  if (cur == tail) tail = prev;
  size--;
  return cur.value;
}`;
  return `void reverse() {
  Node prev = null, cur = head;
  tail = head;
  while (cur != null) {
    Node next = cur.next;
    cur.next = prev;
${doubly ? "    cur.prev = next;\n" : ""}    prev = cur;
    cur = next;
  }
  head = prev;
}`;
}

function makeStructureTrace(type, operation, input, value, index) {
  const config = structureOperations[type]?.[operation];
  if (!config) throw new Error(`Unknown structure operation: ${type}/${operation}`);
  const frames = [];
  if (type === "stack" || type === "queue") {
    const items = input.map((v,id)=>({id,value:v}));
    const snapshot = (code, info, message) => frames.push({
      message, traceCode:code, traceValues:`${info}\n${type} = [${items.map(x=>x.value).join(", ")}]`,
      kind:type, items:items.map(x=>({...x})), active:[], done:[], nodes:null, extra:"", heapSize:items.length
    });
    snapshot("// Initial state", `Initial ${type} = [${input.join(", ")}].`, config.explain);
    if (operation === "push" || operation === "offer") {
      items.push({id:input.length,value});
      snapshot(config.code, `value = ${value}${operation==="offer" ? "; result = true" : ""}.`, `Add ${value} at the ${type==="stack"?"top":"back"}.`);
    } else if (!items.length) {
      const result = type==="stack" ? "throws EmptyStackException" : "returns null";
      snapshot(config.code, `The ${type} is empty: ${result}.`, "The empty case does not change the structure.");
    } else {
      const item=type==="stack" ? items[items.length-1] : items[0];
      if (operation !== "peek") type==="stack" ? items.pop() : items.shift();
      snapshot(config.code, `result = ${item.value}.`, operation==="peek"?"Read without removing.":`Remove and return ${item.value}.`);
    }
    return frames;
  }

  const doubly=type==="doubly", nodes=input.map((v,id)=>({id,value:v,next:null,prev:null}));
  for(let i=0;i<nodes.length;i++){
    nodes[i].next=nodes[i+1]||null;
    nodes[i].prev=nodes[i-1]||null;
  }
  let head=nodes[0]||null, tail=nodes[nodes.length-1]||null, size=nodes.length;
  let prev=null,cur=null,next=null,added=null, localsReady=false, nextReady=false;
  const name=n=>n ? `N${n.id}(${n.value})` : "null";
  const snapshot=(code, info, message=code) => frames.push({
    message, traceCode:code,
    traceValues:`${info}\nhead = ${name(head)}, tail = ${name(tail)}, size = ${size}${localsReady?`\nprev = ${name(prev)}, cur = ${name(cur)}${nextReady?`, next = ${name(next)}`:""}`:""}`,
    kind:"links", items:[], active:[], done:[], extra:"", heapSize:0,
    linkNodes:nodes.map(n=>({id:n.id,value:n.value,next:name(n.next),prev:name(n.prev),isHead:n===head,isTail:n===tail,current:n===cur})),
    doubly
  });
  const entry=operation==="reverse"?"void reverse() {":operation==="insert"?"void insert(int index, int value) {":"int remove(int index) {";
  snapshot(entry, `${operation==="reverse"?"":`index = ${index}${operation==="insert"?`, value = ${value}`:""}`}`, config.explain);
  if(operation!=="reverse"){
    const valid=index>=0&&(operation==="insert"?index<=size:index<size);
    const guard=operation==="insert"?"if (index < 0 || index > size) throw new IndexOutOfBoundsException();":"if (index < 0 || index >= size) throw new IndexOutOfBoundsException();";
    snapshot(guard, `index = ${index}, size = ${size}; invalid → ${!valid}${valid?"":"; throw IndexOutOfBoundsException."}`);
    if(!valid)return frames;
    cur=head;localsReady=true;snapshot("Node prev = null, cur = head;", `prev = null, cur = ${name(cur)}.`);
    let i=0;snapshot("for (int i = 0; i < index; i++) {", `Initialize i = ${i}.`);
    while(true){
      snapshot("i < index", `i = ${i}, index = ${index}; ${i} < ${index} → ${i<index}`);
      if(i>=index)break;
      prev=cur;snapshot("prev = cur;", `prev = ${name(prev)}.`);
      cur=cur.next;snapshot("cur = cur.next;", `cur = ${name(cur)}.`);
      snapshot("i++", `i: ${i} → ${i+1}`);i++;
    }
    if(operation==="insert"){
      added={id:nodes.length,value,next:null,prev:null};nodes.push(added);
      snapshot("Node added = new Node(value);", `added = ${name(added)}; next${doubly?" and prev":""} = null.`);
      added.next=cur;snapshot("added.next = cur;", `${name(added)}.next = ${name(cur)}.`);
      if(doubly){added.prev=prev;snapshot("added.prev = prev;", `${name(added)}.prev = ${name(prev)}.`);}
      snapshot("if (prev == null) head = added;", `prev == null → ${prev===null}`);
      if(prev===null){head=added;snapshot("head = added;", `head = ${name(head)}.`);}
      else {prev.next=added;snapshot("else prev.next = added;", `${name(prev)}.next = ${name(added)}.`);}
      if(doubly){
        snapshot("if (cur != null) cur.prev = added;", `cur != null → ${cur!==null}`);
        if(cur){cur.prev=added;snapshot("cur.prev = added;", `${name(cur)}.prev = ${name(added)}.`);}
      }
      snapshot("if (cur == null) tail = added;", `cur == null → ${cur===null}`);
      if(cur===null){tail=added;snapshot("tail = added;", `tail = ${name(tail)}.`);}
      size++;snapshot("size++;", `size = ${size}.`);
    } else {
      snapshot("if (prev == null) head = cur.next;", `prev == null → ${prev===null}`);
      if(prev===null){head=cur.next;snapshot("head = cur.next;", `head = ${name(head)}.`);}
      else {prev.next=cur.next;snapshot("else prev.next = cur.next;", `${name(prev)}.next = ${name(prev.next)}.`);}
      if(doubly){
        snapshot("if (cur.next != null) cur.next.prev = prev;", `cur.next != null → ${cur.next!==null}`);
        if(cur.next){cur.next.prev=prev;snapshot("cur.next.prev = prev;", `${name(cur.next)}.prev = ${name(prev)}.`);}
      }
      snapshot("if (cur == tail) tail = prev;", `cur == tail → ${cur===tail}`);
      if(cur===tail){tail=prev;snapshot("tail = prev;", `tail = ${name(tail)}.`);}
      size--;snapshot("size--;", `size = ${size}.`);
      snapshot("return cur.value;", `return ${cur.value}.`);
    }
  } else {
    cur=head;localsReady=true;snapshot("Node prev = null, cur = head;", `prev = null, cur = ${name(cur)}.`);
    tail=head;snapshot("tail = head;", `tail = ${name(tail)}.`);
    while(true){
      snapshot("while (cur != null) {", `cur != null → ${cur!==null}`);
      if(!cur)break;
      next=cur.next;nextReady=true;snapshot("Node next = cur.next;", `next = ${name(next)}.`);
      cur.next=prev;snapshot("cur.next = prev;", `${name(cur)}.next = ${name(prev)}.`);
      if(doubly){cur.prev=next;snapshot("cur.prev = next;", `${name(cur)}.prev = ${name(next)}.`);}
      prev=cur;snapshot("prev = cur;", `prev = ${name(prev)}.`);
      cur=next;snapshot("cur = next;", `cur = ${name(cur)}.`);nextReady=false;
    }
    head=prev;snapshot("head = prev;", `head = ${name(head)}.`);
  }
  snapshot("} // return", "Operation complete.");
  return frames;
}
