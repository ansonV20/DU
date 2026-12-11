"use strict";

const topics = [
  {id:"bubble", group:"SORTING", title:"Bubble sort", lead:"Neighbors swap until the largest values settle at the end.", idea:"Compare adjacent values. If the left value is bigger, swap them. Each full pass places one more maximum at the right. Stop early if a pass makes no swaps.", cost:["Worst O(n²)", "Best O(n) with early stop", "Stable"], source:"../lec1-introduction.pdf", code:`for (int end = a.length - 1; end > 0; end--) {
  boolean changed = false;
  for (int j = 0; j < end; j++) {
    if (a[j] > a[j + 1]) {
      swap(a, j, j + 1);
      changed = true;
    }
  }
  if (!changed) break;
}`},
  {id:"selection", group:"SORTING", title:"Selection sort", lead:"Find the smallest remaining value and put it next.", idea:"The left side is already sorted. Search the remaining suffix for its minimum, then swap that minimum into the next position. A distant swap can change the order of equal keys.", cost:["Time O(n²)", "Extra space O(1)", "Usually unstable"], source:"../lec1-introduction.pdf", code:`for (int i = 0; i < a.length; i++) {
  int min = i;
  for (int j = i + 1; j < a.length; j++)
    if (a[j] < a[min]) min = j;
  swap(a, i, min);
}`},
  {id:"insertion", group:"SORTING", title:"Insertion sort", lead:"Grow a sorted hand, one value at a time.", idea:"Take the next value and move it left across larger values until it reaches its place. Equal values are not swapped, so this version is stable.", cost:["Worst O(n²)", "Best O(n)", "Stable"], source:"../lec1-introduction.pdf", code:`for (int i = 1; i < a.length; i++) {
  int j = i;
  while (j > 0 && a[j - 1] > a[j]) {
    swap(a, j - 1, j);
    j--;
  }
}`},
  {id:"merge", group:"SORTING", title:"Merge sort", lead:"Split the problem, then combine sorted pieces.", idea:"Divide until each piece has at most one value. Merge neighboring sorted pieces by repeatedly taking the smaller front value. On a tie, take from the left to preserve order.", cost:["Time Θ(n log n)", "Extra space O(n)", "Stable"], source:"../lec7-sorting-2.pdf", code:`void sort(int[] a, int lo, int hi) {
  if (lo >= hi) return;
  int mid = lo + (hi - lo) / 2;
  sort(a, lo, mid);
  sort(a, mid + 1, hi);
  merge(a, lo, mid, hi); // left first on ties
}
void merge(int[] a, int lo, int mid, int hi) {
  int[] left = Arrays.copyOfRange(a, lo, mid + 1);
  int[] right = Arrays.copyOfRange(a, mid + 1, hi + 1);
  int i = 0, j = 0, k = lo;
  while (i < left.length && j < right.length)
    a[k++] = left[i] <= right[j] ? left[i++] : right[j++];
  while (i < left.length) a[k++] = left[i++];
  while (j < right.length) a[k++] = right[j++];
}`},
  {id:"quick", group:"SORTING", title:"Quicksort", lead:"Choose a pivot and partition around it.", idea:"This trace uses Lomuto partitioning: the last value is the pivot. Values at most the pivot move left; then the pivot is placed between the groups. Repeat on each side.", cost:["Average O(n log n)", "Worst O(n²)", "Usually unstable"], source:"../code/lec7/comp2011/lec7/Quicksort.java", code:`void sort(int[] a, int lo, int hi) {
  if (lo >= hi) return;
  int p = a[hi], next = lo;
  for (int scan = lo; scan < hi; scan++)
    if (a[scan] <= p) swap(a, next++, scan);
  swap(a, next, hi);
  sort(a, lo, next - 1);
  sort(a, next + 1, hi);
}`},
  {id:"heapSort", group:"SORTING", title:"Heap sort", lead:"Use a max-heap to move the largest value to the end.", idea:"Build a max-heap, swap its root with the last unsorted item, then repair the smaller heap. The heap is a complete tree; it is not a fully sorted array.", cost:["Time O(n log n)", "Extra space O(1) iterative", "Unstable"], source:"../code/lec11.java", code:`for (int i = n / 2 - 1; i >= 0; i--)
  siftDown(a, n, i);
for (int end = n - 1; end > 0; end--) {
  swap(a, 0, end);
  siftDown(a, end, 0);
}
void siftDown(int[] a, int size, int i) {
  while (true) {
    int largest = i, l = 2 * i + 1, r = l + 1;
    if (l < size && a[l] > a[largest]) largest = l;
    if (r < size && a[r] > a[largest]) largest = r;
    if (largest == i) break;
    swap(a, i, largest);
    i = largest;
  }
}`},
  {id:"linear", group:"SEARCHING", title:"Linear search", lead:"Check each item until you find the target.", idea:"Start at the first item and move right. This works even when the data is unsorted. An unsuccessful search inspects every item.", cost:["Worst O(n)", "No sorting required"], source:"../lec3-stacks-1.pdf", code:`for (int i = 0; i < a.length; i++) {
  if (a[i] == target) return i;
}
return -1;`},
  {id:"binary", group:"SEARCHING", title:"Binary search", lead:"Cut a sorted search range in half.", idea:"Binary search requires a sorted array. Compare the middle item with the target, then discard the half that cannot contain it. With duplicates, this version may return any matching index.", cost:["Worst O(log n)", "Requires sorted data"], source:"../lec3-stacks-1.pdf", code:`int lo = 0, hi = a.length - 1;
while (lo <= hi) {
  int mid = lo + (hi - lo) / 2;
  if (a[mid] == target) return mid;
  if (a[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}
return -1;`},
  {id:"stack", group:"STRUCTURES", title:"Stack", lead:"Last in, first out: like a pile of plates.", idea:"Push adds to the top; pop removes from the top. A stack can match brackets, evaluate postfix expressions, and store function calls. A resizable array has amortized O(1) push.", cost:["Push O(1) amortized", "Pop O(1)", "LIFO"], source:"../lec3-stacks-1.pdf", code:`for (int value : input)
  stack.push(value);
int top = stack.pop();
// peek reads the top without removing it`},
  {id:"queue", group:"STRUCTURES", title:"Queue", lead:"First in, first out: like a line of people.", idea:"Enqueue joins the back; dequeue removes from the front. A circular array wraps indices using modulo. A priority queue is different: removal follows priority, not arrival alone. A resizable array has amortized O(1) enqueue.", cost:["Enqueue O(1) amortized", "Dequeue O(1)", "FIFO"], source:"../lec4-queues-1.pdf", code:`for (int value : input)
  queue.add(value); // enqueue
int front = queue.remove();
// A circular array wraps its indices.`},
  {id:"list", group:"STRUCTURES", title:"Linked list", lead:"Each node points to the next node.", idea:"Unlike an array, a singly linked list reaches the next value through a reference. To insert after a node, connect the new node to the old successor before changing the old link.", cost:["Access O(n)", "Insert after known node O(1)", "Extra links"], source:"../lec5-lists.pdf", code:`for (int value : input) {
  Node added = new Node(value);
  if (head == null) head = added;
  else tail.next = added;
  tail = added;
}
// In a doubly linked list, also fix prev.`},
  {id:"bst", group:"TREES", title:"Binary search tree", lead:"Use comparisons to decide which branch to follow.", idea:"Smaller keys go left and larger keys go right. Here duplicate keys are skipped. A balanced tree is fast, but sorted insertion can make a chain. Drag the nodes to rearrange the drawing.", cost:["Insert O(h)", "Balanced O(log n)", "Worst O(n)"], source:"../lec9-trees-1.pdf", code:`Node insert(Node node, int key) {
  if (node == null) return new Node(key);
  if (key < node.key)
    node.left = insert(node.left, key);
  else if (key > node.key)
    node.right = insert(node.right, key);
  return node; // duplicate: no change
}`},
  {id:"inorder", group:"TREES", title:"Tree traversal", lead:"Visit the left subtree, node, then right subtree.", idea:"First build a BST from the input. Then inorder traversal uses recursion: finish the left subtree, visit the node, then finish the right subtree. For a BST with distinct keys, the output is sorted. Drag nodes to move them.", cost:["Traversal O(n)", "Call stack O(h)", "Inorder: left, node, right"], source:"../lec9-trees-1.pdf", code:`void inorder(Node node) {
  if (node == null) return;
  inorder(node.left);
  visit(node);
  inorder(node.right);
}`},
  {id:"heap", group:"TREES", title:"Binary max-heap", lead:"A complete tree with the maximum at its root.", idea:"Insert at the next open position, then swap upward while the child is larger than its parent. The tree is complete, but siblings and subtrees are not necessarily sorted.", cost:["Insert O(log n)", "Peek max O(1)", "Complete tree"], source:"../lec10-heaps-1.pdf", code:`a[size] = value;
int i = size++;
while (i > 0 && a[i] > a[(i - 1) / 2]) {
  int parent = (i - 1) / 2;
  swap(a, i, parent);
  i = parent;
}`},
  {id:"hash", group:"STRUCTURES", title:"Hash table", lead:"Turn a key into a slot; handle collisions.", idea:"This example uses 11 slots, h(k) = k mod 11, and linear probing. If a slot is occupied, check the next one, wrapping around. It stops with an error if all slots are occupied by different keys. A deleted slot needs a tombstone so searches can continue. Expected O(1) assumes suitable hashing and load.", cost:["Expected O(1)", "Worst O(n)", "Linear probing"], source:"../lec12-hashing.pdf", code:`int i = Math.floorMod(key, table.length), start = i;
while (table[i] != EMPTY && table[i] != key) {
  i = (i + 1) % table.length;
  if (i == start) throw new IllegalStateException("Table full");
}
table[i] = key;`},
  {id:"recursion", group:"CONCEPTS", title:"Recursion", lead:"Solve a smaller version of the same problem.", idea:"Every recursive call needs a base case and progress toward it. The call stack remembers where to return. Here the countdown unwinds in reverse order.", cost:["Time O(n)", "Call stack O(n)", "Base case required"], source:"../lec5-lists.pdf", code:`void count(int n) {
  if (n <= 0) return; // base case
  count(n - 1);       // smaller problem
  visit(n);           // on the way back
}`}
];

const listTopic = topics.find(topic => topic.id === "list");
topics.push({
  id:"peak", group:"CONCEPTS", title:"Finding a peak",
  lead:"Find a local high point by keeping one half.",
  idea:"A peak is at least as large as each existing neighbor. Compare the middle value with its right neighbor and keep a half that contains a peak. The array does not need to be sorted.",
  cost:["Worst O(log n)", "O(1) extra space", "Peak is not necessarily the maximum"],
  source:"../lec6-techniques-2.pdf", code:`int peak(int[] a) {
  if (a.length == 0) return -1;
  int low = 0, high = a.length - 1;
  while (low < high) {
    int mid = low + (high - low) / 2;
    if (a[mid] < a[mid + 1]) low = mid + 1;
    else high = mid;
  }
  return low;
}`
});
topics.splice(topics.indexOf(listTopic) + 1, 0, {
  id:"doubly", group:"STRUCTURES", title:"Doubly linked list",
  lead:"Nodes have links in both directions.",
  idea:"Each node stores next and prev references. Update both sides of each connection. This supports backward traversal and deletion of a known node without searching for its predecessor.",
  cost:["Access O(n)", "Known-node relinking O(1)", "Extra prev links"],
  source:"../lec5-lists.pdf", code:""
});
topics.splice(topics.findIndex(topic=>topic.id==="bst"),0,{
  id:"circular",group:"STRUCTURES",title:"Circular doubly linked list",
  lead:"The last node links back to the first.",
  idea:"Each node has next and prev. The tail's next is head, and head's prev is tail. The example uses no sentinel: an empty list has a null head.",
  cost:["Traversal O(n)","Two links per node","Stop when back at head"],source:"../lec5-lists.pdf",code:circularCode
});
topics.splice(topics.findIndex(topic=>topic.id==="heap"),0,{
  id:"avl",group:"TREES",title:"Self-balancing search trees",
  lead:"Keep the tree short as keys are inserted.",
  idea:"An AVL tree is a BST whose child-subtree heights differ by at most one at every node. Its balance factor is right height minus left height, as in the lecture. Rotations repair an imbalance while keeping keys in BST order.",
  cost:["Height O(log n)","Insert O(log n)","AVL rotations"],source:"../lec9-trees-1.pdf",code:avlCode
});
const traversalTopic=topics.find(topic=>topic.id==="inorder");
traversalTopic.title="Binary tree traversals";
traversalTopic.lead="Visit the same tree in different orders.";
traversalTopic.idea="A binary tree has at most two children per node. A BST is a special binary tree with ordered keys. This example first builds a BST, then traverses it. Choose when to visit the node: before, between, or after its children.";
traversalTopic.cost=["Traversal Θ(n)","Call stack O(h)","Three depth-first orders"];
const structureGuides = {
  stack: {principle:"Last in, first out (LIFO): the most recently pushed value is the first to leave. Only the top is directly accessed.", methods:["push(value): add at the top.","pop(): remove and return the top; Java Stack throws EmptyStackException when empty.","peek(): return the top without removing it; Java Stack throws EmptyStackException when empty.","A fixed-capacity stack can overflow. A resizable implementation may grow; push is amortized O(1)."]},
  queue: {principle:"First in, first out (FIFO): values join at the back and leave from the front.", methods:["offer(value): add at the back; false can indicate a full bounded queue.","poll(): remove and return the front, or null when empty.","peek(): read the front without removing it, or null when empty.","A circular array wraps indices using modulo. Track size or another invariant to distinguish full and empty."]},
  list: {principle:"A singly linked list stores a value and next reference in each node. Head points to the first node; tail points to the last.", methods:["Insert: connect the new node to its successor before changing the predecessor's next.","Remove: bypass the node; update head or tail at the boundaries.","Reverse: save next before changing cur.next, then advance prev and cur.","Empty: head and tail are null. A single-node removal must set both to null.","Reaching an index takes O(n); changing links at a known position takes O(1)."]},
  doubly: {principle:"A doubly linked list stores both next and prev. Each connection must agree in both directions.", methods:["Insert: update the new node and both adjacent nodes, plus head or tail at the ends.","Remove: connect both neighbours and update head or tail when needed.","Reverse: swap next and prev for every node, then update head and tail.","Empty: head and tail are null. Removing the only node makes both null.","Known-node insertion and removal can be O(1); finding a node by index is O(n)."]}
};
const bstInsertCode = topics.find(topic => topic.id === "bst").code;
const treeSetupCode = `Node root = null;
for (int key : input)
  root = insert(root, key);`;
topics.find(topic => topic.id === "bst").code = `${treeSetupCode}\n${bstInsertCode}`;
const traversal = topics.find(topic => topic.id === "inorder");
traversal.code = `${treeSetupCode}\ninorder(root);\n${bstInsertCode}\n${traversal.code}`;
function setTraversal(order) {
  $("traversal-description").textContent=traversalOrders[order].description;
  $("code").textContent=`${treeSetupCode}\n${order}(root);\n${bstInsertCode}\n${traversalCode(order)}`;
}
for (const id of ["heap", "hash"]) {
  const topic = topics.find(t => t.id === id);
  topic.code = `for (int ${id === "heap" ? "value" : "key"} : input) {\n${topic.code.split("\n").map(line => `  ${line}`).join("\n")}\n}`;
}

const $ = id => document.getElementById(id);
let selected = topics[0], frames = [], step = 0, timer = null, positions = {}, sortVersion = "iterative";
const defaultInput = "7, 3, 8, 2, 5, 1";
const nav = $("navigation");
const topicSelect = $("topic-select");
$("topic-count").textContent = topics.length + 1;
let lastGroup = "", optionGroup;
topics.forEach((topic, index) => {
  if (topic.group !== lastGroup) {
    const heading = document.createElement("div");
    heading.className = "nav-group"; heading.textContent = topic.group;
    nav.append(heading); lastGroup = topic.group;
    optionGroup = document.createElement("optgroup");
    optionGroup.label = topic.group;
    topicSelect.append(optionGroup);
  }
  const option = document.createElement("option");
  option.value = topic.id;
  option.textContent = topic.title;
  optionGroup.append(option);
  const button = document.createElement("button");
  button.className = "nav-button"; button.type = "button";
  button.innerHTML = `<span class="nav-index">${String(index + 1).padStart(2, "0")}</span><span></span>`;
  button.lastChild.textContent = topic.title;
  button.addEventListener("click", () => select(topic));
  nav.append(button); topic.button = button;
});
const expressionHeading = document.createElement("div");
expressionHeading.className = "nav-group";
expressionHeading.textContent = "EXPRESSIONS";
const expressionLink = document.createElement("a");
expressionLink.className = "nav-button";
expressionLink.href = "expressions.html";
expressionLink.textContent = "Infix, prefix & postfix";
nav.append(expressionHeading, expressionLink);
const expressionGroup = document.createElement("optgroup");
expressionGroup.label = "EXPRESSIONS";
expressionGroup.append(new Option("Infix, prefix & postfix", "expressions"));
topicSelect.append(expressionGroup);

function select(topic) {
  stop(); selected = topic; positions = {};
  const i = topics.indexOf(topic);
  topicSelect.value = topic.id;
  topics.forEach(t => { t.button.classList.toggle("active", t === topic); t.button.setAttribute("aria-current", t === topic ? "page" : "false"); });
  $("category").textContent = topic.group; $("lesson-index").textContent = `${String(i + 1).padStart(2,"0")} / ${topics.length}`;
  $("lab-number").textContent = String(i + 1).padStart(2,"0");
  $("lesson-title").textContent = topic.title; $("lead").textContent = topic.lead; $("idea").textContent = topic.idea;
  $("code").textContent = topic.code;
  $("traversal-control").hidden=topic.id!=="inorder";
  $("traversal-description").hidden=topic.id!=="inorder";
  if(topic.id==="inorder"){$("traversal-order").value="inorder";setTraversal("inorder");}
  const treeGuide=$("tree-guide");treeGuide.replaceChildren();treeGuide.hidden=topic.id!=="inorder"&&topic.id!=="avl";
  if(topic.id==="inorder"||topic.id==="avl"){
    const heading=document.createElement("h3");heading.textContent=topic.id==="inorder"?"Binary tree vocabulary":"AVL and red-black trees";
    const text=document.createElement("p");text.textContent=topic.id==="inorder"
      ? "Root: the node without a parent. Leaf: a node without children. Depth: edges from the root. Height: the longest downward path. Binary tree shapes include full (0 or 2 children), complete (levels filled left to right), and perfect (all internal nodes have 2 children and all leaves share a depth)."
      : "AVL: every node's right-height minus left-height is −1, 0, or 1. LL and RR use one rotation; LR and RL use two. Red-black: the root and NIL leaves are black, red nodes have black children, and every path from a node to a descendant NIL leaf has the same number of black nodes. Both guarantee O(log n) height. The example visualizes AVL insertion, not red-black insertion or deletion. Rotation helpers are shown as single steps.";
    treeGuide.append(heading,text);
  }
  sortVersion = "iterative";
  $("sort-version").value = sortVersion;
  $("sort-version-control").hidden = !recursiveSorts[topic.id];
  $("sort-version-note").hidden = topic.group !== "SORTING";
  $("sort-version-note").textContent = topic.id === "merge" || topic.id === "quick"
    ? "This version already uses recursion. Follow the call stack in each step."
    : recursiveSorts[topic.id] ? "Choose recursive to see the alternative code and trace." : "";
  const guide = structureGuides[topic.id];
  $("structure-guide").hidden = !guide;
  $("structure-controls").hidden = !guide;
  $("links-note").hidden = topic.id !== "list" && topic.id !== "doubly" && topic.id!=="circular";
  $("values-hint").textContent = guide || topic.id==="circular" || topic.id==="peak" ? "0–20 integers from -999 to 999, separated by commas; blank means empty" : "1–20 integers from -999 to 999, separated by commas";
  if (guide) {
    $("structure-principle").textContent = guide.principle;
    $("structure-methods").replaceChildren(...guide.methods.map(text => {
      const item = document.createElement("li"); item.textContent = text; return item;
    }));
    $("operation").replaceChildren(...Object.entries(structureOperations[topic.id]).map(([value, operation]) => {
      const option = document.createElement("option"); option.value = value; option.textContent = operation.label; return option;
    }));
    $("operation-value").value = "9"; $("operation-index").value = "0";
    updateStructureOperation();
  }
  $("complexity").replaceChildren(...topic.cost.map(text => { const s = document.createElement("span"); s.textContent = text; return s; }));
  updateRunningTime();
  $("source").replaceChildren(document.createTextNode("COURSE SOURCE · "), Object.assign(document.createElement("a"), {href:topic.source,textContent:topic.source.split("/").pop()}));
  const searching = topic.id === "linear" || topic.id === "binary";
  $("target-label").hidden = !searching; $("target").hidden = !searching;
  $("values").value = defaultInput; $("target").value = "5";
  apply();
  renderVisualGuide(topic.id, values => {
    $("values").value = values.join(", ");
    apply();
  });
}

function apply() {
  stop();
  const raw = $("values").value.trim();
  const structure = !!structureGuides[selected.id];
  const allowEmpty = structure || selected.id==="circular" || selected.id==="peak";
  const parts = raw ? raw.split(",").map(x => x.trim()) : [];
  const valid = (allowEmpty || parts.length > 0) && parts.length <= 20 && parts.every(x => /^-?\d+$/.test(x) && Number.isSafeInteger(Number(x)) && Math.abs(Number(x)) <= 999);
  if (!valid) { $("input-message").textContent = `Enter ${allowEmpty ? "0" : "1"}–20 comma-separated whole numbers from -999 to 999.`; $("input-message").className = "error"; return false; }
  const targetText = $("target").value.trim();
  if ((selected.id === "linear" || selected.id === "binary") && (!/^-?\d+$/.test(targetText) || !Number.isSafeInteger(Number(targetText)))) {
    $("input-message").textContent = "Enter a whole-number search target."; $("input-message").className = "error"; return false;
  }
  const operation = $("operation").value;
  const needsValue = structure && (operation === "push" || operation === "offer" || operation === "insert");
  const needsIndex = structure && (operation === "insert" || operation === "remove");
  const operationValue = $("operation-value").value.trim(), operationIndex = $("operation-index").value.trim();
  if (needsValue && (!/^-?\d+$/.test(operationValue) || !Number.isSafeInteger(Number(operationValue)) || Math.abs(Number(operationValue)) > 999)) {
    $("input-message").textContent = "Enter an insertion value from -999 to 999."; $("input-message").className = "error"; return false;
  }
  if (needsIndex && (!/^-?\d+$/.test(operationIndex) || !Number.isSafeInteger(Number(operationIndex)))) {
    $("input-message").textContent = "Enter a whole-number index."; $("input-message").className = "error"; return false;
  }
  $("input-message").className = "";
  $("input-message").textContent = selected.id === "binary" ? "Binary search sorts your example before the trace." : "Choose your own numbers, then step through the trace.";
  positions = {};
  frames = selected.id==="peak" ? makePeakTrace(parts.map(Number))
    : structure
    ? makeStructureTrace(selected.id, operation, parts.map(Number), Number(operationValue), Number(operationIndex))
    : selected.id==="avl" ? makeAvlTrace(parts.map(Number))
    : selected.id==="circular" ? makeCircularTrace(parts.map(Number))
    : recursiveSorts[selected.id] && sortVersion === "recursive"
    ? makeRecursiveSortTrace(selected.id, parts.map(Number))
    : makeLineTrace(selected.id, parts.map(Number), Number(targetText), $("traversal-order").value);
  step = 0; render();
  return true;
}

function updateStructureOperation() {
  const operation = $("operation").value, config = structureOperations[selected.id][operation];
  const needsValue = operation === "push" || operation === "offer" || operation === "insert";
  const needsIndex = operation === "insert" || operation === "remove";
  for (const id of ["operation-value-label", "operation-value"]) $(id).hidden = !needsValue;
  for (const id of ["operation-index-label", "operation-index"]) $(id).hidden = !needsIndex;
  $("operation-explanation").textContent = config.explain;
  $("code").textContent = config.code || listCode(selected.id, operation);
  updateRunningTime();
}

function updateRunningTime() {
  const runtime = getRunningTime(selected.id, $("operation").value);
  $("runtime-scope").textContent = runtime.scope;
  $("runtime-best").textContent = runtime.best;
  $("runtime-average").textContent = runtime.average;
  $("runtime-worst").textContent = runtime.worst;
  $("runtime-note").textContent = runtime.note;
}

function makeTrace(id, input, target) {
  let a = input.map((value, i) => ({value, id:i}));
  const out = [];
  let treeTraversalStarted = false;
  function record(message, active = [], done = [], kind = "array", nodes = null, extra = "", heapSize = a.length) {
    out.push({message, active:[...active], done:[...done], kind, extra, heapSize,
      items:a.map(x => x ? {...x} : null), nodes:nodes ? nodes.map(n => ({...n})) : null});
  }
  function detail(code, values) {
    const prefix = id === "inorder" && !treeTraversalStarted ? "BST setup (before traversal):\n" : "";
    Object.assign(out[out.length - 1], {traceCode:prefix + code, traceValues:values});
  }
  const state = items => `[${items.map(item => item ? item.value : "empty").join(", ")}]`;
  const swap = (i,j) => { [a[i],a[j]] = [a[j],a[i]]; };
  const range = (start,end) => Array.from({length:Math.max(0,end-start)},(_,i)=>start+i);
  if (id === "binary") a.sort((x,y)=>x.value-y.value);
  if (id === "hash") {
    const keys = a; a = Array(11).fill(null); record("Start with 11 empty slots."); detail("table = new int[11] // conceptual empty slots", `Input keys = ${state(keys)}; table has 11 empty slots.`);
    for (const item of keys) {
      let slot = ((item.value % 11) + 11) % 11, probes = 0;
      record(`Hash ${item.value}: start at slot ${slot}.`, [slot]); detail("int i = Math.floorMod(key, table.length);", `key = ${item.value}, table.length = 11\nMath.floorMod(${item.value}, 11) = ${slot}`);
      while (a[slot] && a[slot].value !== item.value && probes < 11) {
        record(`Slot ${slot} is occupied by ${a[slot].value}; probe the next slot.`, [slot]); detail("while (table[i] != EMPTY && table[i] != key)", `i = ${slot}, table[i] = ${a[slot].value}, key = ${item.value}\n${a[slot].value} != EMPTY && ${a[slot].value} != ${item.value} → true\nNext i = (${slot} + 1) % 11 = ${(slot + 1) % 11}`);
        slot = (slot + 1) % 11; probes++;
      }
      if (probes === 11) { record("The table is full; insertion stops."); break; }
      if (a[slot]) { record(`${item.value} is already present; do not insert a duplicate.`, [slot]); detail("table[i] != key", `i = ${slot}, table[i] = ${a[slot].value}, key = ${item.value}\n${a[slot].value} != ${item.value} → false; keep the existing key.`); }
      else { a[slot] = item; record(`Place ${item.value} in slot ${slot}.`, [slot]); detail("table[i] = key;", `i = ${slot}, key = ${item.value}\ntable[${slot}] was empty; it now contains ${item.value}.`); }
    }
    record("Finished inserting the keys."); return out;
  }
  if (id === "bst" || id === "inorder") {
    const nodes = [];
    record("Start with an empty tree.", [], [], "tree", nodes);
    for (const item of a) {
      if (!nodes.length) { nodes.push({id:item.id,value:item.value,parent:null,side:"",path:""}); record(`${item.value} becomes the root.`, [item.id], [], "tree", nodes); detail("if (node == null) return new Node(key);", `node = null, key = ${item.value}\nnode == null → true; create the root.`); continue; }
      let current = nodes[0];
      while (true) {
        record(`Compare ${item.value} with ${current.value}.`, [current.id], [], "tree", nodes); detail("if (key < node.key) ... else if (key > node.key)", `key = ${item.value}, node.key = ${current.value}\n${item.value} < ${current.value} → ${item.value < current.value}\n${item.value > current.value ? `${item.value} > ${current.value} → true` : item.value === current.value ? `${item.value} > ${current.value} → false` : "The first condition is true; the else-if is not evaluated."}`);
        if (item.value === current.value) { record(`${item.value} is already in this tree; skip it.`, [current.id], [], "tree", nodes); detail("return node; // duplicate: no change", `key = node.key = ${item.value}; both comparisons are false.`); break; }
        const side = item.value < current.value ? "left" : "right";
        const child = nodes.find(n=>n.parent === current.id && n.side === side);
        if (child) current = child;
        else { const node = {id:item.id,value:item.value,parent:current.id,side,path:current.path+(side==="left"?"L":"R")}; nodes.push(node); record(`Insert ${item.value} to the ${side} of ${current.value}.`,[node.id],[],"tree",nodes); detail(`node.${side} = insert(node.${side}, key);`, `node.key = ${current.value}, node.${side} = null, key = ${item.value}\nThe recursive call creates a node containing ${item.value}.`); break; }
      }
    }
    if (id === "inorder" && nodes.length) {
      treeTraversalStarted = true;
      const visited = [], values = [];
      function walk(node) {
        if (!node) return;
        record(`Enter ${node.value}; visit its left subtree first.`,[node.id],visited,"tree",nodes,values.join(", ")); detail("if (node == null) return;\ninorder(node.left);", `node.key = ${node.value}; node == null → false\nleft child = ${nodes.find(n=>n.parent===node.id && n.side==="left")?.value ?? "null"}`);
        walk(nodes.find(n=>n.parent===node.id && n.side==="left"));
        visited.push(node.id); values.push(node.value);
        record(`Visit ${node.value}. Output: ${values.join(", ")}.`,[node.id],visited,"tree",nodes,values.join(", ")); detail("visit(node);", `node.key = ${node.value}\nOutput after visit = [${values.join(", ")}]`);
        walk(nodes.find(n=>n.parent===node.id && n.side==="right"));
      }
      walk(nodes[0]); record(`Inorder output: ${values.join(", ")}.`,[],visited,"tree",nodes,values.join(", "));
    } else record("Tree construction complete. Drag a node to move it.",[],nodes.map(n=>n.id),"tree",nodes);
    return out;
  }
  if (id === "heap") {
    const items = a; a = []; const tree = () => a.map((v,i)=>({id:v.id,value:v.value,parent:i ? a[Math.floor((i-1)/2)].id : null,side:i%2?"left":"right",path:heapPath(i)}));
    record("Start with an empty heap.",[],[],"tree",tree());
    for (const item of items) {
      a.push(item); let i = a.length-1;
      record(`Add ${item.value} at the next open position.`,[item.id],[],"tree",tree()); detail("a[size] = value; int i = size++;", `value = ${item.value}, previous size = ${i}\ni = ${i}, size = ${a.length}; a[${i}] = ${item.value}`);
      while (i > 0) {
        const p = Math.floor((i-1)/2);
        record(`Compare child ${a[i].value} with parent ${a[p].value}.`,[a[i].id,a[p].id],[],"tree",tree()); detail("while (i > 0 && a[i] > a[(i - 1) / 2])", `i = ${i}, parent = (${i} - 1) / 2 = ${p}\na[i] = ${a[i].value}, a[parent] = ${a[p].value}\n${i} > 0 && ${a[i].value} > ${a[p].value} → ${a[i].value > a[p].value}`);
        if (a[i].value <= a[p].value) break;
        const oldI=i; const oldParent=a[p].value; swap(i,p); i=p; record("Swap upward to restore heap order.",[item.id],[],"tree",tree()); detail("swap(a, i, parent); i = parent;", `Before swap: a[${oldI}] = ${item.value}, a[${p}] = ${oldParent}\nAfter swap: a[${p}] = ${item.value}, a[${oldI}] = ${oldParent}; i = ${i}`);
      }
    }
    record("Max-heap complete. The root is the largest value.",[],a.map(x=>x.id),"tree",tree()); return out;
  }
  if (id === "stack" || id === "queue" || id === "list") {
    const items = a; a = []; record(`Start with an empty ${id}.`);
    for (const item of items) {
      const previous = a.length ? a[a.length - 1].value : null;
      a.push(item);
      record(id === "stack" ? `Push ${item.value} onto the top (right).` : id === "queue" ? `Enqueue ${item.value} at the back (right).` : `Link ${item.value} after the previous node.`,[a.length-1],[],id);
      if (id === "stack") detail("stack.push(value);", `value = ${item.value}\nStack after push = ${state(a)}; top is on the right.`);
      else if (id === "queue") detail("queue.add(value);", `value = ${item.value}\nQueue after enqueue = ${state(a)}; front is on the left.`);
      else detail("if (head == null) head = added;\nelse tail.next = added;\ntail = added;", `value = ${item.value}, previous tail = ${previous ?? "null"}\nhead == null → ${previous === null}; ${previous === null ? "head" : "tail.next"} points to ${item.value}.`);
    }
    if (id !== "list") {
      const removed = id === "stack" ? a.pop() : a.shift();
      record(`${id === "stack" ? "Pop" : "Dequeue"} removes ${removed.value} from the ${id === "stack" ? "top" : "front"}.`,[],[],id); detail(id === "stack" ? "int top = stack.pop();" : "int front = queue.remove();", `${id === "stack" ? "top" : "front"} = ${removed.value}\nRemaining values = ${state(a)}`);
    } else record("Each arrow is a next reference; the last node points to null.",[],[],id);
    return out;
  }
  if (id === "recursion") {
    const n = Math.min(input.length, 9); a = [];
    record(`Call count(${n}); the number of input values sets n.`); detail("count(n);", `n = ${n}; the input length determines n.`);
    for (let i=n;i>=1;i--) { a.push({id:i,value:i}); record(`Enter count(${i}); call count(${i-1}).`,[a.length-1]); detail("if (n <= 0) return;\ncount(n - 1);", `n = ${i}\n${i} <= 0 → false; call count(${i-1}).\nCall stack = ${state(a)}`); }
    record("count(0) reaches the base case and returns."); detail("if (n <= 0) return;", "n = 0\n0 <= 0 → true; return without another call.");
    while (a.length) { const item = a.pop(); record(`Return to count(${item.value}), visit ${item.value}, then return.`,[],[]); detail("visit(n);", `n = ${item.value}; visit ${item.value} and return.\nRemaining call stack = ${state(a)}`); }
    record("The call stack is empty."); return out;
  }
  record(id === "binary" ? "The input is sorted first. Begin with the whole range." : "Start with the input values.");
  if (id === "linear") {
    for (let i=0;i<a.length;i++) { record(`Compare ${a[i].value} with target ${target}.`,[i]); detail("if (a[i] == target) return i;", `i = ${i}, a[i] = ${a[i].value}, target = ${target}\n${a[i].value} == ${target} → ${a[i].value === target}`); if (a[i].value===target) { record(`Found ${target} at index ${i}.`,[],[i]); detail("return i;", `i = ${i}; return ${i}.`); return out; } }
    record(`${target} is not present.`); detail("return -1;", `No matching value was found; return -1.`); return out;
  }
  if (id === "binary") {
    let lo=0, hi=a.length-1;
    while (lo<=hi) { const m=lo+Math.floor((hi-lo)/2); record(`Range ${lo}–${hi}: compare middle ${a[m].value} with ${target}.`,[m]); detail("int mid = lo + (hi - lo) / 2;\nif (a[mid] == target) return mid;", `lo = ${lo}, hi = ${hi}, mid = ${m}, a[mid] = ${a[m].value}, target = ${target}\n${a[m].value} == ${target} → ${a[m].value===target}`);
      if(a[m].value===target){record(`Found ${target} at sorted index ${m}.`,[],[m]);detail("return mid;", `mid = ${m}; return ${m}.`);return out;}
      if(a[m].value<target){lo=m+1;record(`${a[m].value} is too small; discard the left half.`,[m]);detail("if (a[mid] < target) lo = mid + 1;", `${a[m].value} < ${target} → true\nlo = ${m} + 1 = ${lo}`);}
      else {hi=m-1;record(`${a[m].value} is too large; discard the right half.`,[m]);detail("if (a[mid] < target) ... else hi = mid - 1;", `${a[m].value} < ${target} → false\nhi = ${m} - 1 = ${hi}`);}
    }
    record(`${target} is not present; the search range is empty.`); detail("while (lo <= hi) ...\nreturn -1;", `lo = ${lo}, hi = ${hi}\n${lo} <= ${hi} → false; return -1.`); return out;
  }
  if (id === "bubble") {
    for(let end=a.length-1;end>0;end--){let changed=false;for(let j=0;j<end;j++){
      record(`Compare ${a[j].value} and ${a[j+1].value}.`,[j,j+1],range(end+1,a.length)); detail("if (a[j] > a[j + 1])", `j = ${j}, end = ${end}\na[j] = a[${j}] = ${a[j].value}\na[j + 1] = a[${j+1}] = ${a[j+1].value}\n${a[j].value} > ${a[j+1].value} → ${a[j].value>a[j+1].value}`);
      if(a[j].value>a[j+1].value){const left=a[j].value,right=a[j+1].value;swap(j,j+1);changed=true;record("The left value is larger, so swap the neighbors.",[j,j+1],range(end+1,a.length));detail("swap(a, j, j + 1);\nchanged = true;", `j = ${j}; before: ${left}, ${right}\nafter: a[${j}] = ${a[j].value}, a[${j+1}] = ${a[j+1].value}\nchanged = true`);}
    } record(`The maximum of this pass is settled at index ${end}.`,[],range(end,a.length)); detail("if (!changed) break;", `end = ${end}, changed = ${changed}\n!changed → ${!changed}; ${changed ? "continue to the next pass." : "stop early."}`); if(!changed) break;}
  } else if (id === "selection") {
    for(let i=0;i<a.length;i++){let min=i;for(let j=i+1;j<a.length;j++){record(`Compare candidate ${a[min].value} with ${a[j].value}.`,[min,j],range(0,i));detail("if (a[j] < a[min]) min = j;", `i = ${i}, j = ${j}, min = ${min}\na[j] = ${a[j].value}, a[min] = ${a[min].value}\n${a[j].value} < ${a[min].value} → ${a[j].value<a[min].value}`);if(a[j].value<a[min].value){min=j;record(`${a[min].value} is the new minimum.`,[min],range(0,i));detail("min = j;", `j = ${j}; min = ${min}, a[min] = ${a[min].value}`);}} const beforeI=a[i].value,beforeMin=a[min].value;swap(i,min);record(`Place ${a[i].value} at index ${i}.`,[i],range(0,i));detail("swap(a, i, min);", `i = ${i}, min = ${min}\nBefore: a[i] = ${beforeI}, a[min] = ${beforeMin}\nAfter: a[i] = ${a[i].value}, a[min] = ${a[min].value}`);}
  } else if (id === "insertion") {
    for(let i=1;i<a.length;i++){let j=i;while(j>0){record(`Compare ${a[j-1].value} with ${a[j].value}.`,[j-1,j],range(0,j-1));detail("while (j > 0 && a[j - 1] > a[j])", `i = ${i}, j = ${j}, a[j - 1] = ${a[j-1].value}, a[j] = ${a[j].value}\n${j} > 0 && ${a[j-1].value} > ${a[j].value} → ${a[j-1].value>a[j].value}`);if(a[j-1].value<=a[j].value)break;const left=a[j-1].value,right=a[j].value;swap(j-1,j);record("Move the smaller value one position left.",[j-1,j]);detail("swap(a, j - 1, j);\nj--;", `Before: a[${j-1}] = ${left}, a[${j}] = ${right}\nAfter: a[${j-1}] = ${a[j-1].value}, a[${j}] = ${a[j].value}\nNext j = ${j-1}`);j--;}record(`The prefix through index ${i} is sorted.`,[],range(0,i+1));detail("while (j > 0 && a[j - 1] > a[j])", `i = ${i}, j = ${j}\n${j === 0 ? "j > 0 → false; the second condition is not evaluated." : `a[j - 1] = ${a[j-1].value}, a[j] = ${a[j].value}; ${a[j-1].value} > ${a[j].value} → false.`}\nSorted prefix = ${state(a.slice(0,i+1))}`);}
  } else if (id === "merge") {
    function sort(lo,hi){if(lo>=hi)return;let mid=Math.floor((lo+hi)/2);record(`Divide indices ${lo}–${hi} into ${lo}–${mid} and ${mid+1}–${hi}.`,range(lo,hi+1));detail("if (lo >= hi) return;\nint mid = lo + (hi - lo) / 2;", `lo = ${lo}, hi = ${hi}\n${lo} >= ${hi} → false; mid = ${mid}\nRecurse on ${lo}–${mid} and ${mid+1}–${hi}.`);sort(lo,mid);sort(mid+1,hi);
      const left=a.slice(lo,mid+1),right=a.slice(mid+1,hi+1), merged=[];let i=0,j=0;
      record(`Merge the sorted ranges ${lo}–${mid} and ${mid+1}–${hi}; take left on ties.`,range(lo,hi+1));detail("merge(a, lo, mid, hi);", `lo = ${lo}, mid = ${mid}, hi = ${hi}\nleft = ${state(left)}, right = ${state(right)}`);
      while(i<left.length || j<right.length){
        const leftIndex=i, rightIndex=j;
        const leftValue=i<left.length?left[i].value:null, rightValue=j<right.length?right[j].value:null;
        const takeLeft=j===right.length || (i<left.length && leftValue<=rightValue);
        const chosen=takeLeft?left[i++]:right[j++]; const dest=lo+merged.length;
        const from=a.findIndex(item=>item.id===chosen.id);
        record(`Take ${chosen.value} from the ${takeLeft?"left":"right"} run for index ${dest}.`,[from],range(lo,dest));detail(leftValue !== null && rightValue !== null ? "a[k++] = left[i] <= right[j] ? left[i++] : right[j++];" : takeLeft ? "while (i < left.length) a[k++] = left[i++];" : "while (j < right.length) a[k++] = right[j++];", `i = ${leftIndex}, j = ${rightIndex}, k = ${dest}\nleft[i] = ${leftValue ?? "exhausted"}, right[j] = ${rightValue ?? "exhausted"}\n${leftValue !== null && rightValue !== null ? `${leftValue} <= ${rightValue} → ${leftValue <= rightValue}` : "One run is exhausted; take from the other."}\nChoose ${chosen.value} for index ${dest}.`);
        a.splice(from,1);a.splice(dest,0,chosen);merged.push(chosen);
        record(`Placed ${chosen.value} in the merged prefix.`,[dest],range(lo,dest));detail("merge: append the chosen value", `Placed ${chosen.value} at index ${dest}.\nMerged prefix = ${state(merged)}\nThe animation rearranges boxes; the Java merge uses temporary storage.`);
      }
      record(`Merged: ${merged.map(x=>x.value).join(", ")}.`,range(lo,hi+1));detail("merge(a, lo, mid, hi); // completed", `lo = ${lo}, hi = ${hi}\nMerged range = ${state(merged)}`);
    }sort(0,a.length-1);
  } else if (id === "quick") {
    function sort(lo,hi){if(lo>=hi)return;const pivot=a[hi].value;let next=lo;record(`Choose pivot ${pivot} at index ${hi}.`,[hi]);detail("int p = a[hi], next = lo;", `lo = ${lo}, hi = ${hi}, p = a[${hi}] = ${pivot}, next = ${next}`);for(let scan=lo;scan<hi;scan++){record(`Compare ${a[scan].value} with pivot ${pivot}.`,[scan,hi]);detail("if (a[scan] <= p) swap(a, next++, scan);", `scan = ${scan}, next = ${next}, a[scan] = ${a[scan].value}, p = ${pivot}\n${a[scan].value} <= ${pivot} → ${a[scan].value<=pivot}`);if(a[scan].value<=pivot){const beforeNext=a[next].value,beforeScan=a[scan].value;swap(next,scan);record(`Move ${a[next].value} into the ≤ pivot region.`,[next,hi]);detail("swap(a, next++, scan);", `next = ${next}, scan = ${scan}\nBefore: ${beforeNext}, ${beforeScan}; after: ${a[next].value}, ${a[scan].value}\nNext next = ${next+1}`);next++;}}swap(next,hi);record(`Place pivot ${pivot} at index ${next}.`,[next]);detail("swap(a, next, hi);", `next = ${next}, hi = ${hi}, pivot = ${pivot}\nPivot is now at index ${next}; recurse on both sides.`);sort(lo,next-1);sort(next+1,hi);}sort(0,a.length-1);
  } else if (id === "heapSort") {
    function sift(size,i){while(true){
      let largest=i,l=2*i+1,r=l+1;
      const left = l<size ? `${l} < ${size} && ${a[l].value} > ${a[largest].value} → ${a[l].value>a[largest].value}` : `${l} < ${size} → false; no left child`;
      if(l<size&&a[l].value>a[largest].value)largest=l;
      const right = r<size ? `${r} < ${size} && ${a[r].value} > ${a[largest].value} → ${a[r].value>a[largest].value}` : `${r} < ${size} → false; no right child`;
      if(r<size&&a[r].value>a[largest].value)largest=r;
      record(`Check heap parent at index ${i} and its children.`,[i,...(l<size?[l]:[]),...(r<size?[r]:[])],range(size,a.length),"array",null,"",size);
      detail("if (l < size && a[l] > a[largest]) largest = l;\nif (r < size && a[r] > a[largest]) largest = r;\nif (largest == i) break;", `i = ${i}, size = ${size}, l = ${l}, r = ${r}\nLeft: ${left}\nRight: ${right}\nlargest = ${largest}; ${largest} == ${i} → ${largest===i}`);
      if(largest===i)break;
      const parent=a[i].value,child=a[largest].value;swap(i,largest);record("Swap parent with its larger child.",[i,largest],range(size,a.length),"array",null,"",size);detail("swap(a, i, largest);\ni = largest;", `Before: a[${i}] = ${parent}, a[${largest}] = ${child}\nAfter: a[${i}] = ${a[i].value}, a[${largest}] = ${a[largest].value}\nNext i = ${largest}`);i=largest;
    }}
    for(let i=Math.floor(a.length/2)-1;i>=0;i--)sift(a.length,i);
    for(let end=a.length-1;end>0;end--){const root=a[0].value,last=a[end].value;swap(0,end);record(`Move maximum ${a[end].value} to index ${end}; the heap now has ${end} values.`,[0,end],range(end,a.length),"array",null,"",end);detail("swap(a, 0, end);\nsiftDown(a, end, 0);", `end = ${end}; before: a[0] = ${root}, a[end] = ${last}\nAfter: a[0] = ${a[0].value}, a[end] = ${a[end].value}\nHeap size = ${end}; the sorted suffix starts at ${end}.`);sift(end,0);}
    record("Finished: the array is sorted; no values remain in the heap.",[],range(0,a.length),"array",null,"",0);detail("for (int end = n - 1; end > 0; end--)", `end = 0; 0 > 0 → false\nSorted array = ${state(a)}; the final remaining value is already in place.`); return out;
  }
  record("Finished: the array is sorted.",[],range(0,a.length)); return out;
}

function heapPath(index) { let path=""; while(index>0){path=(index%2?"L":"R")+path;index=Math.floor((index-1)/2);}return path; }
function stop(){if(timer){clearInterval(timer);timer=null;} $("play").innerHTML="▶ <span>Play</span>";}
function updateOverflowHint() {
  const visual = $("visual");
  $("visual-overflow").hidden = visual.scrollWidth <= visual.clientWidth && visual.scrollHeight <= visual.clientHeight;
  const tree = $("heap-tree");
  $("heap-tree-overflow").hidden = tree.scrollWidth <= tree.clientWidth && tree.scrollHeight <= tree.clientHeight;
}
function render() {
  const f=frames[step], visual=$("visual");
  $("step-count").textContent=`STEP ${step+1} / ${frames.length}`; $("step-index").textContent=String(step+1).padStart(2,"0"); $("message").textContent=f.message;
  $("trace-code").textContent = f.traceCode || "Trace state (no single Java statement)";
  const treeState = f.nodes ? f.nodes.map(node => node.value).join(", ") : null;
  $("trace-values").textContent = f.traceValues || (treeState !== null ? `Tree values = [${treeState}]${f.extra ? `\nOutput = [${f.extra}]` : ""}` : `Current values = [${f.items.map(item => item ? item.value : "empty").join(", ")}]`);
  $("progress").max = frames.length - 1;
  $("progress").value = step;
  $("progress").setAttribute("aria-valuetext", `Step ${step + 1} of ${frames.length}`);
  $("visual-kind").textContent=f.kind==="tree"?"TREE VIEW":f.kind==="links"?"NODE REFERENCES":f.kind==="list"?"LINKED LIST VIEW":selected.id==="hash"?"HASH TABLE VIEW":f.kind==="stack"?"STACK VIEW":f.kind==="queue"?"QUEUE VIEW":"ARRAY VIEW";
  $("previous").disabled=step===0; $("next").disabled=step===frames.length-1; $("play").disabled=frames.length<=1;
  $("heap-tree-section").hidden = selected.id !== "heapSort";
  if (selected.id === "heapSort") {
    const items = f.items.slice(0, f.heapSize);
    const nodes = items.map((item, i) => ({id:item.id, value:item.value, parent:i ? items[Math.floor((i-1)/2)].id : null, side:i%2?"left":"right", path:heapPath(i)}));
    const active = f.active.filter(i => i < f.heapSize).map(i => f.items[i].id);
    $("heap-size").textContent = `${f.heapSize} ${f.heapSize === 1 ? "NODE" : "NODES"}`;
    renderTree({nodes, active, done:[]}, $("heap-tree"), true);
  }
  if(f.kind==="tree"){renderTree(f);updateOverflowHint();return;}
  if(f.kind==="links"){
    const old = new Map([...visual.querySelectorAll(".link-node[data-id]")].map(el=>[el.dataset.id,el.getBoundingClientRect()]));
    visual.replaceChildren();
    if(!f.linkNodes.length){
      const empty=document.createElement("p");empty.className="empty-state";empty.textContent="Empty list: head = null, tail = null.";visual.append(empty);
    }
    const name=node=>`N${node.id}(${node.value})`;
    const ordered=[], seen=new Set();
    let node=f.linkNodes.find(item=>item.isHead);
    while(node && !seen.has(node.id)){ordered.push(node);seen.add(node.id);node=f.linkNodes.find(item=>name(item)===node.next);}
    ordered.push(...f.linkNodes.filter(item=>!seen.has(item.id)));
    ordered.forEach((node, i)=>{
      const card=document.createElement("div");card.className="link-node"+(node.current?" active":"");
      card.dataset.id=String(node.id);
      const title=document.createElement("strong");title.textContent=`N${node.id} · ${node.value}`;
      const flags=document.createElement("span");flags.className="link-flags";flags.textContent=[node.isHead?"HEAD":"",node.isTail?"TAIL":""].filter(Boolean).join(" / ") || "\u00a0";
      const next=document.createElement("span");next.textContent=`next: ${node.next}`;
      card.append(flags,title,next);
      if(f.doubly){const prev=document.createElement("span");prev.textContent=`prev: ${node.prev}`;card.append(prev);}
      visual.append(card);
      const other=ordered[i+1];
      if(other){
        const forward=node.next.startsWith(`N${other.id}(`),backward=other.next.startsWith(`N${node.id}(`);
        const both=f.doubly && forward && other.prev.startsWith(`N${node.id}(`);
        const arrow=document.createElement("span");arrow.className="arrow";arrow.textContent=both?"↔":forward?"→":backward?"←":"·";visual.append(arrow);
      }
    });
    updateOverflowHint();
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
      visual.querySelectorAll(".link-node[data-id]").forEach(el=>{
        const before=old.get(el.dataset.id);if(!before)return;
        const after=el.getBoundingClientRect(),dx=before.left-after.left,dy=before.top-after.top;
        if(dx||dy)el.animate([{translate:`${dx}px ${dy}px`},{translate:"0 0"}],{duration:350,easing:"ease-out"});
      });
    }
    return;
  }
  const old = new Map([...visual.querySelectorAll(".box[data-id]")].map(el=>[el.dataset.id,el.getBoundingClientRect()]));
  visual.replaceChildren();
  if (!f.items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No values yet.";
    visual.append(empty);
  }
  f.items.forEach((item,i)=>{
    const box=document.createElement("div");box.className="box"+(f.active.includes(i)?" active":f.done.includes(i)?" done":"");
    if(item)box.dataset.id=String(item.id);box.textContent=item?item.value:"—";
    const label=document.createElement("small");label.textContent=String(i);box.append(label);visual.append(box);
    if(f.kind==="list" && i<f.items.length-1){const arrow=document.createElement("span");arrow.className="arrow";arrow.textContent="→";visual.append(arrow);}
  });
  if(f.kind==="list" && f.items.length){const end=document.createElement("span");end.className="arrow";end.textContent="→ null";visual.append(end);}
  updateOverflowHint();
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
    visual.querySelectorAll(".box[data-id]").forEach(el=>{const before=old.get(el.dataset.id);if(!before)return;const after=el.getBoundingClientRect(),dx=before.left-after.left,dy=before.top-after.top;if(dx||dy)el.animate([{translate:`${dx}px ${dy}px`},{translate:"0 0"}],{duration:350,easing:"ease-out"});});
  }
}
function renderTree(f, visual = $("visual"), animate = false) {
  const old = animate ? new Map([...visual.querySelectorAll(".tree-node[data-id]")].map(el => [el.dataset.id, el.getBoundingClientRect()])) : new Map();
  visual.replaceChildren();
  if (!f.nodes.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = animate ? "The heap is empty; all values are sorted." : "The tree is empty.";
    visual.append(empty);
    return;
  }
  const canvas=document.createElement("div");canvas.className="tree-canvas";
  const maxDepth=Math.max(0,...f.nodes.map(n=>n.path.length));
  canvas.style.width=Math.max(340,f.nodes.length*58)+"px";
  canvas.style.height=Math.max(220,(maxDepth+1)*65)+"px";
  visual.append(canvas);
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");canvas.append(svg);
  const width=canvas.clientWidth, height=canvas.clientHeight;
  const order=[];
  function rank(node){if(!node)return;rank(f.nodes.find(n=>n.parent===node.id&&n.side==="left"));order.push(node.id);rank(f.nodes.find(n=>n.parent===node.id&&n.side==="right"));}
  rank(f.nodes.find(n=>n.parent===null));
  for(const n of f.nodes) {
    if(animate || !positions[n.id] || !positions[n.id].dragged) {
      positions[n.id]={x:(order.indexOf(n.id)+1)/(order.length+1),y:(n.path.length+.5)/(maxDepth+1),dragged:false};
    }
  }
  function drawLines(){
    svg.replaceChildren();
    for(const n of f.nodes){if(n.parent===null)continue;const p=positions[n.parent],q=positions[n.id];if(!p||!q)continue;const line=document.createElementNS("http://www.w3.org/2000/svg","line");line.setAttribute("x1",p.x*width);line.setAttribute("y1",p.y*height);line.setAttribute("x2",q.x*width);line.setAttribute("y2",q.y*height);line.setAttribute("stroke-width","2");svg.append(line);}
  }
  for(const n of f.nodes){
    const el=document.createElement("div");el.className="tree-node"+(animate?" trace-node":"")+(f.active.includes(n.id)?" active":f.done.includes(n.id)?" done":"");el.dataset.id=String(n.id);el.textContent=n.value;el.title=animate?`Node ${n.value}`:`Node ${n.value}; drag to move`;el.style.left=positions[n.id].x*100+"%";el.style.top=positions[n.id].y*100+"%";canvas.append(el);
    if (!animate) {
      el.addEventListener("pointerdown",event=>{el.setPointerCapture(event.pointerId);});
      el.addEventListener("pointermove",event=>{if(!el.hasPointerCapture(event.pointerId))return;const rect=canvas.getBoundingClientRect();positions[n.id]={x:Math.max(.06,Math.min(.94,(event.clientX-rect.left)/rect.width)),y:Math.max(.1,Math.min(.9,(event.clientY-rect.top)/rect.height)),dragged:true};el.style.left=positions[n.id].x*100+"%";el.style.top=positions[n.id].y*100+"%";drawLines();});
    }
  }
  drawLines();
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    visual.querySelectorAll(".tree-node[data-id]").forEach(el => {
      const before = old.get(el.dataset.id); if (!before) return;
      const after = el.getBoundingClientRect(), dx = before.left - after.left, dy = before.top - after.top;
      if (dx || dy) el.animate([{translate:`${dx}px ${dy}px`},{translate:"0 0"}],{duration:350,easing:"ease-out"});
    });
  }
}
$("next").addEventListener("click",()=>{if(step<frames.length-1){step++;render();}if(step===frames.length-1)stop();});
$("previous").addEventListener("click",()=>{stop();if(step>0){step--;render();}});
$("reset").addEventListener("click",()=>{stop();step=0;positions={};render();});
$("play").addEventListener("click",()=>{if(timer){stop();return;}if(step===frames.length-1){step=0;render();}$("play").innerHTML="Ⅱ <span>Pause</span>";timer=setInterval(()=>{if(step<frames.length-1){step++;render();}if(step===frames.length-1)stop();},800);});
$("apply").addEventListener("click",apply);
$("sort-version").addEventListener("change",()=>{
  const previous = sortVersion;
  sortVersion = $("sort-version").value;
  if(!apply()){sortVersion=previous;$("sort-version").value=previous;return;}
  const recursive = sortVersion === "recursive";
  $("code").textContent = recursive ? recursiveSorts[selected.id].code : selected.code;
  $("sort-version-note").textContent = recursive
    ? `${recursiveSorts[selected.id].explanation} ${selected.id === "heapSort" ? "The recursive helper uses O(log n) call-stack space." : "This version can use O(n) call-stack space."}`
    : "Choose recursive to see the alternative code and trace.";
  $("complexity").replaceChildren(...selected.cost.map(text => {
    const span=document.createElement("span");
    span.textContent=recursive && selected.id==="heapSort" && text==="Extra space O(1) iterative" ? "Call stack O(log n)" : text;
    return span;
  }));
});
$("operation").addEventListener("change",()=>{updateStructureOperation();apply();});
$("traversal-order").addEventListener("change",()=>{
  const previous = $("code").textContent;
  if(!apply()){
    const match=previous.match(/\n(inorder|preorder|postorder)\(root\);/);
    if(match)$("traversal-order").value=match[1];
    return;
  }
  setTraversal($("traversal-order").value);
});
topicSelect.addEventListener("change", () => {
  if (topicSelect.value === "expressions") location.href = "expressions.html";
  else select(topics.find(topic => topic.id === topicSelect.value));
});
$("progress").addEventListener("input", () => { stop(); step = Number($("progress").value); render(); });
new ResizeObserver(updateOverflowHint).observe($("visual"));
new ResizeObserver(updateOverflowHint).observe($("heap-tree"));
select(topics[0]);
