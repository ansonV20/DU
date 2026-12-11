"use strict";

// Each event snapshots the state immediately after the displayed operation.
function makeLineTrace(id, input, target, traversal = "inorder") {
  const supported = ["quick", "merge", "bubble", "selection", "insertion", "linear", "binary", "recursion", "heapSort", "heap", "stack", "queue", "list", "hash", "bst", "inorder"];
  if (!supported.includes(id)) return null;
  const a = input.map((value, i) => ({value, id:i}));
  const out = [], stack = [];
  let active = [], done = [], kind = "array", nodes = null, extra = "", heapSize = a.length;
  const values = () => `[${a.map(item => item ? item.value : "empty").join(", ")}]`;
  const emit = (code, info, message = code) => {
    const label = id === "hash" ? "table" : ["stack", "queue", "list"].includes(id) ? id : kind === "tree" ? "Tree values" : id === "recursion" ? "Active calls" : "a";
    out.push({message, traceCode:code, traceValues:`${info}\n${label} = ${values()}${stack.length ? `\nCall stack: ${stack.join(" → ")}` : ""}`, active:[...active], done:[...done], kind, nodes:nodes && nodes.map(node=>({...node})), extra, heapSize, items:a.map(item=>item && {...item})});
  };
  const swap = (i,j) => { [a[i],a[j]] = [a[j],a[i]]; };
  const range = (start,end) => Array.from({length:Math.max(0,end-start)},(_,i)=>start+i);

  if (id === "quick") {
    function sort(lo,hi) {
      stack.push(`sort(${lo}, ${hi})`); active=range(lo,hi+1);
      emit("void sort(int[] a, int lo, int hi) {", `Enter sort: lo = ${lo}, hi = ${hi}`, "Enter the sort method.");
      emit("if (lo >= hi) return;", `lo = ${lo}, hi = ${hi}\n${lo} >= ${hi} → ${lo>=hi}`, lo>=hi ? "Base case: return to the caller." : "The range needs sorting.");
      if (lo>=hi) {stack.pop();return;}
      const p=a[hi].value;let next=lo;
      emit("int p = a[hi], next = lo;", `hi = ${hi}, p = a[${hi}] = ${p}, next = ${next}`, "Choose the pivot.");
      let scan=lo;
      emit("for (int scan = lo; scan < hi; scan++)", `Initialize scan = lo = ${scan}`);
      for (;scan<hi;scan++) {
        active=[scan,hi];emit("scan < hi", `scan = ${scan}, hi = ${hi}\n${scan} < ${hi} → true`, "The loop continues.");
        emit("if (a[scan] <= p) swap(a, next++, scan);", `scan = ${scan}, next = ${next}, a[scan] = ${a[scan].value}, p = ${p}\n${a[scan].value} <= ${p} → ${a[scan].value<=p}`, "Compare the current value with the pivot.");
        if(a[scan].value<=p){const oldNext=next,left=a[next].value,right=a[scan].value;swap(next++,scan);active=[oldNext,scan];emit("swap(a, next++, scan);", `Swap indices ${oldNext} and ${scan}: ${left}, ${right}\nnext = ${next}`, "Move the value into the left group.");}
        emit("scan++", `scan: ${scan} → ${scan+1}`);
      }
      emit("scan < hi", `scan = ${scan}, hi = ${hi}\n${scan} < ${hi} → false`, "The scan loop ends.");
      const left=a[next].value;swap(next,hi);active=[next,hi];
      emit("swap(a, next, hi);", `next = ${next}, hi = ${hi}\nSwap ${left} and pivot ${p}.`, "Place the pivot.");
      emit("sort(a, lo, next - 1);", `Call sort(${lo}, ${next-1}).`, "Sort the left range.");sort(lo,next-1);
      emit("sort(a, next + 1, hi);", `Call sort(${next+1}, ${hi}).`, "Sort the right range.");sort(next+1,hi);
      active=[];emit("} // return from sort", `Return from sort(${lo}, ${hi}).`);stack.pop();
    }
    sort(0,a.length-1);done=range(0,a.length);active=[];emit("sort(a, 0, a.length - 1); // complete", "The whole array is sorted.", "Sorting is complete.");return out;
  }
  if (id === "merge") {
    function sort(lo,hi) {
      stack.push(`sort(${lo}, ${hi})`);active=range(lo,hi+1);
      emit("void sort(int[] a, int lo, int hi) {", `lo = ${lo}, hi = ${hi}`, "Enter sort.");
      emit("if (lo >= hi) return;", `${lo} >= ${hi} → ${lo>=hi}`, lo>=hi?"Base case: return.":"Split this range.");
      if(lo>=hi){stack.pop();return;}
      const mid=lo+Math.floor((hi-lo)/2);
      emit("int mid = lo + (hi - lo) / 2;", `lo = ${lo}, hi = ${hi}, mid = ${mid}`);
      emit("sort(a, lo, mid);", `Call sort(${lo}, ${mid}).`);sort(lo,mid);
      emit("sort(a, mid + 1, hi);", `Call sort(${mid+1}, ${hi}).`);sort(mid+1,hi);
      emit("merge(a, lo, mid, hi); // left first on ties", `Call merge(${lo}, ${mid}, ${hi}).`);merge(lo,mid,hi);
      emit("} // return from sort", `Return from sort(${lo}, ${hi}).`);stack.pop();
    }
    function merge(lo,mid,hi) {
      stack.push(`merge(${lo}, ${mid}, ${hi})`);
      emit("void merge(int[] a, int lo, int mid, int hi) {", `lo = ${lo}, mid = ${mid}, hi = ${hi}`);
      const left=a.slice(lo,mid+1), right=a.slice(mid+1,hi+1);
      emit("int[] left = Arrays.copyOfRange(a, lo, mid + 1);", `left = [${left.map(x=>x.value).join(", ")}]`);
      emit("int[] right = Arrays.copyOfRange(a, mid + 1, hi + 1);", `right = [${right.map(x=>x.value).join(", ")}]`);
      let i=0,j=0,k=lo;
      const vars=()=>`i = ${i}, j = ${j}, k = ${k}\nleft = [${left.map(x=>x.value).join(", ")}], right = [${right.map(x=>x.value).join(", ")}]`;
      emit("int i = 0, j = 0, k = lo;", vars());
      function put(item) { a[k]={id:k,value:item.value}; }
      while(true) {
        const ok=i<left.length&&j<right.length;
        emit("while (i < left.length && j < right.length)", `${vars()}\n${i} < ${left.length} && ${j} < ${right.length} → ${ok}`);
        if(!ok)break;
        const take=left[i].value<=right[j].value, l=left[i].value,r=right[j].value;
        emit("a[k++] = left[i] <= right[j] ? left[i++] : right[j++];", `${vars()}\n${l} <= ${r} → ${take}; choose ${take?"left":"right"}.`);
        const item=take?left[i++]:right[j++];put(item);active=[k];k++;
        emit("a[k++] = ...; // assignment", `Write ${item.value}; ${vars()}`, "Write one value from the temporary arrays.");
      }
      while(true) {
        emit("while (i < left.length) a[k++] = left[i++];", `${vars()}\n${i} < ${left.length} → ${i<left.length}`);
        if(i>=left.length)break;const item=left[i++];put(item);active=[k++];emit("a[k++] = left[i++];", `Write ${item.value}; ${vars()}`);
      }
      while(true) {
        emit("while (j < right.length) a[k++] = right[j++];", `${vars()}\n${j} < ${right.length} → ${j<right.length}`);
        if(j>=right.length)break;const item=right[j++];put(item);active=[k++];emit("a[k++] = right[j++];", `Write ${item.value}; ${vars()}`);
      }
      emit("} // return from merge", `Merged range ${lo}–${hi}.`);stack.pop();
    }
    sort(0,a.length-1);active=[];done=range(0,a.length);emit("sort(a, 0, a.length - 1); // complete","The whole array is sorted.");return out;
  }
  if (id === "bubble") {
    let end=a.length-1; emit("for (int end = a.length - 1; end > 0; end--)", `Initialize end = ${end}`);
    while(true) {
      emit("end > 0", `end = ${end}; ${end} > 0 → ${end>0}`);
      if(end<=0)break;
      let changed=false;emit("boolean changed = false;", `changed = ${changed}, end = ${end}`);
      let j=0;emit("for (int j = 0; j < end; j++)", `Initialize j = ${j}, end = ${end}`);
      while(true){
        emit("j < end", `j = ${j}, end = ${end}; ${j} < ${end} → ${j<end}`);if(j>=end)break;
        active=[j,j+1];const left=a[j].value,right=a[j+1].value;
        emit("if (a[j] > a[j + 1]) {", `j = ${j}, a[j] = ${left}, a[j + 1] = ${right}\n${left} > ${right} → ${left>right}`);
        if(left>right){swap(j,j+1);emit("swap(a, j, j + 1);", `Swap indices ${j} and ${j+1}.`);changed=true;emit("changed = true;", `changed = ${changed}`);}
        emit("j++", `j: ${j} → ${j+1}`);j++;
      }
      done=range(end,a.length);active=[];emit("if (!changed) break;", `changed = ${changed}; !changed → ${!changed}`);
      if(!changed)break;emit("end--", `end: ${end} → ${end-1}`);end--;
    }
    done=range(0,a.length);active=[];emit("} // sort complete", "The array is sorted.");return out;
  }
  if (id === "selection") {
    let i=0;emit("for (int i = 0; i < a.length; i++) {", `Initialize i = ${i}`);
    while(true) {
      emit("i < a.length", `${i} < ${a.length} → ${i<a.length}`);if(i>=a.length)break;
      let min=i;emit("int min = i;", `i = ${i}, min = ${min}`);
      let j=i+1;emit("for (int j = i + 1; j < a.length; j++)", `j = ${j}`);
      while(true){emit("j < a.length", `${j} < ${a.length} → ${j<a.length}`);if(j>=a.length)break;
        active=[j,min];emit("if (a[j] < a[min]) min = j;", `j = ${j}, min = ${min}, a[j] = ${a[j].value}, a[min] = ${a[min].value}\n${a[j].value} < ${a[min].value} → ${a[j].value<a[min].value}`);
        if(a[j].value<a[min].value){min=j;emit("min = j;", `min = ${min}`);}
        emit("j++", `j: ${j} → ${j+1}`);j++;
      }
      swap(i,min);active=[i,min];done=range(0,i);emit("swap(a, i, min);", `i = ${i}, min = ${min}.`);emit("i++", `i: ${i} → ${i+1}`);i++;
    }
    active=[];done=range(0,a.length);emit("} // sort complete", "The array is sorted.");return out;
  }
  if (id === "insertion") {
    let i=1;emit("for (int i = 1; i < a.length; i++) {", `Initialize i = ${i}`);
    while(true){
      emit("i < a.length", `${i} < ${a.length} → ${i<a.length}`);if(i>=a.length)break;
      let j=i;emit("int j = i;", `i = ${i}, j = ${j}`);
      while(true){
        const ok=j>0&&a[j-1].value>a[j].value;active=j>0?[j-1,j]:[j];
        emit("while (j > 0 && a[j - 1] > a[j]) {", `j = ${j}; ${j>0?`${a[j-1].value} > ${a[j].value} → ${ok}`:"j > 0 → false; comparison skipped."}`);
        if(!ok)break;swap(j-1,j);emit("swap(a, j - 1, j);", `Swapped indices ${j-1} and ${j}.`);emit("j--;", `j: ${j} → ${j-1}`);j--;
      }
      done=range(0,i+1);emit("i++", `i: ${i} → ${i+1}`);i++;
    }
    active=[];done=range(0,a.length);emit("} // sort complete", "The array is sorted.");return out;
  }
  if (id === "linear") {
    let i=0;emit("for (int i = 0; i < a.length; i++) {", `i = ${i}, target = ${target}`);
    while(true) {
      emit("i < a.length", `${i} < ${a.length} → ${i<a.length}`);if(i>=a.length)break;
      active=[i];emit("if (a[i] == target) return i;", `i = ${i}, a[i] = ${a[i].value}, target = ${target}\n${a[i].value} == ${target} → ${a[i].value===target}`);
      if(a[i].value===target){done=[i];active=[];emit("return i;", `Return ${i}.`);return out;}
      emit("i++", `i: ${i} → ${i+1}`);i++;
    }
    active=[];emit("return -1;", "No match; return -1.");return out;
  }
  if (id === "binary") {
    a.sort((x,y)=>x.value-y.value);let lo=0,hi=a.length-1;
    emit("int lo = 0, hi = a.length - 1;", `The example is sorted before searching.\nlo = ${lo}, hi = ${hi}, target = ${target}`);
    while(true){
      emit("while (lo <= hi) {", `lo = ${lo}, hi = ${hi}; ${lo} <= ${hi} → ${lo<=hi}`);if(lo>hi)break;
      const mid=lo+Math.floor((hi-lo)/2);active=[mid];emit("int mid = lo + (hi - lo) / 2;", `lo = ${lo}, hi = ${hi}, mid = ${mid}, a[mid] = ${a[mid].value}`);
      emit("if (a[mid] == target) return mid;", `${a[mid].value} == ${target} → ${a[mid].value===target}`);
      if(a[mid].value===target){done=[mid];active=[];emit("return mid;", `Return ${mid}.`);return out;}
      emit("if (a[mid] < target) lo = mid + 1;", `${a[mid].value} < ${target} → ${a[mid].value<target}`);
      if(a[mid].value<target){lo=mid+1;emit("lo = mid + 1;", `lo = ${lo}`);}else{hi=mid-1;emit("else hi = mid - 1;", `hi = ${hi}`);}
    }
    active=[];emit("return -1;", "No match; return -1.");return out;
  }
  if (id === "recursion") {
    a.length=0;const n=input.length;
    function count(n) {
      stack.push(`count(${n})`);if(n>0)a.push({id:n,value:n});
      emit("void count(int n) {", `Enter count: n = ${n}`, "Enter the method.");
      emit("if (n <= 0) return;", `${n} <= 0 → ${n<=0}`, n<=0?"Base case: return.":"Continue to the recursive call.");
      if(n<=0){stack.pop();return;}
      emit("count(n - 1);", `Call count(${n-1}).`);count(n-1);
      emit("visit(n);", `Visit ${n}.`);a.pop();emit("} // return from count", `Return from count(${n}).`);stack.pop();
    }
    count(n);emit("count(n); // complete", "The call stack is empty.");return out;
  }
  if (id === "heapSort") {
    let i=Math.floor(a.length/2)-1;
    emit("for (int i = n / 2 - 1; i >= 0; i--)", `n = ${a.length}; initialize i = ${i}`);
    while(true) {
      emit("i >= 0", `i = ${i}; ${i} >= 0 → ${i>=0}`);if(i<0)break;
      emit("siftDown(a, n, i);", `Call siftDown(size = ${a.length}, i = ${i}).`);sift(a.length,i);
      emit("i--", `i: ${i} → ${i-1}`);i--;
    }
    let end=a.length-1;emit("for (int end = n - 1; end > 0; end--) {", `Initialize end = ${end}`);
    while(true) {
      emit("end > 0", `end = ${end}; ${end} > 0 → ${end>0}`);if(end<=0)break;
      swap(0,end);active=[0,end];emit("swap(a, 0, end);", `Swap the root with index ${end}.`);
      heapSize=end;done=range(end,a.length);
      emit("siftDown(a, end, 0);", `Call siftDown(size = ${end}, i = 0). The sorted suffix is outside the heap.`);sift(end,0);
      emit("end--", `end: ${end} → ${end-1}`);end--;
    }
    heapSize=0;done=range(0,a.length);active=[];emit("} // sort complete", "The array is sorted.");return out;
    function sift(size,i) {
      stack.push(`siftDown(${size}, ${i})`);
      emit("void siftDown(int[] a, int size, int i) {", `Enter siftDown: size = ${size}, i = ${i}`);
      while(true) {
        emit("while (true) {", "true → true");
        let largest=i;const l=2*i+1,r=l+1;
        emit("int largest = i, l = 2 * i + 1, r = l + 1;", `i = ${i}, largest = ${largest}, l = ${l}, r = ${r}`);
        const left=l<size && a[l].value>a[largest].value;
        emit("if (l < size && a[l] > a[largest]) largest = l;", `l = ${l}, size = ${size}; ${l<size?`${a[l].value} > ${a[largest].value} → ${left}`:"l < size → false; comparison skipped."}`);
        if(left){largest=l;emit("largest = l;", `largest = ${largest}`);}
        const right=r<size && a[r].value>a[largest].value;
        emit("if (r < size && a[r] > a[largest]) largest = r;", `r = ${r}, size = ${size}; ${r<size?`${a[r].value} > ${a[largest].value} → ${right}`:"r < size → false; comparison skipped."}`);
        if(right){largest=r;emit("largest = r;", `largest = ${largest}`);}
        emit("if (largest == i) break;", `largest = ${largest}, i = ${i}; ${largest} == ${i} → ${largest===i}`);
        if(largest===i)break;
        swap(i,largest);active=[i,largest];emit("swap(a, i, largest);", `Swap indices ${i} and ${largest}.`);
        i=largest;emit("i = largest;", `i = ${i}`);
      }
      emit("} // return from siftDown", `Return from siftDown.`);stack.pop();
    }
  }
  if (id === "stack" || id === "queue" || id === "list") {
    const inputItems=a.splice(0);kind=id;
    emit(`for (int value : input)${id==="list"?" {":""}`, `Begin with empty ${id}; input = [${input.join(", ")}].`);
    for (const item of inputItems) {
      emit("for (int value : input)", `Next value = ${item.value}.`);
      if(id==="stack" || id==="queue"){
        a.push(item);active=[a.length-1];
        emit(id==="stack"?"stack.push(value);":"queue.add(value); // enqueue", `value = ${item.value}; ${id} = ${values()}.`);
      } else {
        emit("Node added = new Node(value);", `added.value = ${item.value}, added.next = null.`);
        const empty=a.length===0;emit("if (head == null) head = added;", `head == null → ${empty}`);
        const previous=empty?null:a.at(-1).value;a.push(item);active=[a.length-1];
        if(empty)emit("head = added;", `head points to ${item.value}.`);
        else emit("else tail.next = added;", `Connect ${previous}.next to ${item.value}.`);
        emit("tail = added;", `tail points to ${item.value}.`);
      }
    }
    emit("for (int value : input) // finished", "No more input values.");
    if(id!=="list") {
      const item=id==="stack"?a.pop():a.shift();active=[];
      emit(id==="stack"?"int top = stack.pop();":"int front = queue.remove();", `${id==="stack"?"top":"front"} = ${item.value}; remaining = ${values()}.`);
    }
    emit("} // complete", `Finished ${id} example.`);return out;
  }
  if (id === "hash") {
    const inputItems=a.splice(0);a.push(...Array(11).fill(null));
    emit("for (int key : input) {", `Start with 11 empty slots; input = [${input.join(", ")}].`);
    for(const item of inputItems) {
      emit("for (int key : input)", `key = ${item.value}`);
      let i=((item.value%11)+11)%11;const start=i;
      emit("int i = Math.floorMod(key, table.length), start = i;", `key = ${item.value}; i = ${i}, start = ${start}`);
      while(true){
        active=[i];const occupied=!!a[i],different=occupied&&a[i].value!==item.value;
        emit("while (table[i] != EMPTY && table[i] != key)", `i = ${i}, key = ${item.value}; ${occupied?`${a[i].value} != ${item.value} → ${different}`:"table[i] != EMPTY → false; second condition skipped."}`);
        if(!different)break;i=(i+1)%11;emit("i = (i + 1) % table.length;", `i = ${i}`);
        emit("if (i == start) throw new IllegalStateException(\"Table full\");", `i = ${i}, start = ${start}; ${i} == ${start} → ${i===start}${i===start?"; table is full. Remaining keys are not inserted.":""}`);
        if(i===start)return out;
      }
      if(!a[i])a[i]=item;
      emit("table[i] = key;", `table[${i}] = ${item.value}${a[i].id!==item.id?"; existing key stays in this slot":""}.`);
    }
    active=[];emit("} // insertion complete", "All input keys have been processed.");return out;
  }
  if (id === "heap") {
    const inputItems=a.splice(0);kind="tree";
    function sync() {
      nodes=a.map((item,i)=>({id:item.id,value:item.value,parent:i?a[Math.floor((i-1)/2)].id:null,side:i%2?"left":"right",path:(()=>{let p="",n=i;while(n>0){p=(n%2?"L":"R")+p;n=Math.floor((n-1)/2);}return p;})()}));
    }
    sync();emit("for (int value : input) {", `Start with an empty heap; input = [${input.join(", ")}].`);
    for (const item of inputItems) {
      emit("for (int value : input)", `value = ${item.value}, size = ${a.length}`);
      let i=a.length;a.push(item);sync();active=[item.id];
      emit("a[size] = value;", `a[${i}] = ${item.value}.`);
      emit("int i = size++;", `i = ${i}, size = ${a.length}.`);
      while(true) {
        const p=Math.floor((i-1)/2),ok=i>0&&a[i].value>a[p].value;
        emit("while (i > 0 && a[i] > a[(i - 1) / 2]) {", `i = ${i}; ${i>0?`${a[i].value} > ${a[p].value} → ${ok}`:"i > 0 → false; comparison skipped."}`);
        if(!ok)break;
        emit("int parent = (i - 1) / 2;", `i = ${i}, parent = ${p}`);
        swap(i,p);sync();emit("swap(a, i, parent);", `Swapped indices ${i} and ${p}.`);
        i=p;emit("i = parent;", `i = ${i}`);
      }
    }
    active=[];done=a.map(item=>item.id);emit("} // insertion complete", "The max-heap is complete.");return out;
  }
  if (id === "bst" || id === "inorder") {
    const inputItems=a.splice(0);kind="tree";nodes=[];let root=null;
    const nodeName=node=>node?String(node.value):"null";
    function insert(node,item,parent,side,path) {
      stack.push(`insert(${nodeName(node)}, ${item.value})`);active=node?[node.id]:[];
      emit("Node insert(Node node, int key) {", `node = ${nodeName(node)}, key = ${item.value}`);
      emit("if (node == null) return new Node(key);", `node == null → ${node===null}`);
      if(node===null){
        const added={id:item.id,value:item.value,parent:parent?parent.id:null,side,path,left:null,right:null};
        nodes.push(added);a.push(item);active=[item.id];
        emit("return new Node(key);", `Create and return node ${item.value}.`);stack.pop();return added;
      }
      emit("if (key < node.key)", `key = ${item.value}, node.key = ${node.value}\n${item.value} < ${node.value} → ${item.value<node.value}`);
      if(item.value<node.value) {
        emit("node.left = insert(node.left, key);", `Call insert(${nodeName(node.left)}, ${item.value}).`);
        node.left=insert(node.left,item,node,"left",path+"L");
        active=[node.id];emit("node.left = insert(node.left, key); // assignment", `node.left = ${nodeName(node.left)}.`);
      } else {
        emit("else if (key > node.key)", `${item.value} > ${node.value} → ${item.value>node.value}`);
        if(item.value>node.value) {
          emit("node.right = insert(node.right, key);", `Call insert(${nodeName(node.right)}, ${item.value}).`);
          node.right=insert(node.right,item,node,"right",path+"R");
          active=[node.id];emit("node.right = insert(node.right, key); // assignment", `node.right = ${nodeName(node.right)}.`);
        }
      }
      emit("return node; // duplicate: no change", `Return node ${node.value}.`);stack.pop();return node;
    }
    emit("Node root = null;", "Start with an empty tree.");
    emit("for (int key : input)", `input = [${input.join(", ")}]`);
    for(const item of inputItems) {
      emit("for (int key : input)", `key = ${item.value}`);
      emit("root = insert(root, key);", `Call insert(${nodeName(root)}, ${item.value}).`);
      root=insert(root,item,null,"","");
      emit("root = insert(root, key); // assignment", `root = ${nodeName(root)}.`);
    }
    emit("for (int key : input) // finished", "No more input keys.");
    if(id==="inorder"){
      const visited=[],output=[];
      function walk(node){
        stack.push(`${traversal}(${nodeName(node)})`);active=node?[node.id]:[];
        emit(`void ${traversal}(Node node) {`, `node = ${nodeName(node)}`);
        emit("if (node == null) return;", `node == null → ${node===null}`);
        if(node===null){stack.pop();return;}
        const visit=()=>{active=[node.id];visited.push(node.id);output.push(node.value);done=[...visited];extra=output.join(", ");emit("visit(node);", `Visit ${node.value}; output = [${output.join(", ")}].`);};
        const child=side=>{active=[node.id];emit(`${traversal}(node.${side});`, `Call ${traversal}(${nodeName(node[side])}).`);walk(node[side]);};
        if(traversal==="preorder")visit();
        child("left");
        if(traversal==="inorder")visit();
        child("right");
        if(traversal==="postorder")visit();
        active=[node.id];emit(`} // return from ${traversal}`, `Return from ${traversal}(${node.value}).`);stack.pop();
      }
      emit(`${traversal}(root);`, `Call ${traversal}(${nodeName(root)}).`);walk(root);
    } else done=nodes.map(node=>node.id);
    active=[];emit("} // complete", id==="inorder"?`${traversal} output = [${extra}].`:"Tree construction complete.");return out;
  }
  return null;
}
