"use strict";

const recursiveSorts = {
  bubble: {
    explanation:"Each call performs one pass, placing a maximum at the end. The next call sorts a shorter prefix. A pass without swaps stops early.",
    code:`void sort(int[] a, int end) {
  if (end <= 0) return;
  boolean changed = false;
  for (int j = 0; j < end; j++) {
    if (a[j] > a[j + 1]) {
      swap(a, j, j + 1);
      changed = true;
    }
  }
  if (!changed) return;
  sort(a, end - 1);
}
// Start with sort(a, a.length - 1).`
  },
  selection: {
    explanation:"Each call places the smallest value of the remaining suffix at begin, then advances begin. The base case leaves at most one value.",
    code:`void sort(int[] a, int begin) {
  if (begin >= a.length - 1) return;
  int min = begin;
  for (int i = begin + 1; i < a.length; i++) {
    if (a[i] < a[min]) min = i;
  }
  swap(a, begin, min);
  sort(a, begin + 1);
}
// Start with sort(a, 0).`
  },
  insertion: {
    explanation:"First recursively sort the first n − 1 values. On the way back, move the last value left into the sorted prefix.",
    code:`void sort(int[] a, int n) {
  if (n <= 1) return;
  sort(a, n - 1);
  int j = n - 1;
  while (j > 0 && a[j - 1] > a[j]) {
    swap(a, j - 1, j);
    j--;
  }
}
// Start with sort(a, a.length).`
  },
  heapSort: {
    explanation:"The build and extraction loops stay iterative. siftDown is recursive: after a swap, it repairs the smaller subtree until no swap is needed.",
    code:`for (int i = n / 2 - 1; i >= 0; i--)
  siftDown(a, n, i);
for (int end = n - 1; end > 0; end--) {
  swap(a, 0, end);
  siftDown(a, end, 0);
}
void siftDown(int[] a, int size, int i) {
  int largest = i, l = 2 * i + 1, r = l + 1;
  if (l < size && a[l] > a[largest]) largest = l;
  if (r < size && a[r] > a[largest]) largest = r;
  if (largest == i) return;
  swap(a, i, largest);
  siftDown(a, size, largest);
}`
  }
};

function makeRecursiveSortTrace(id, input) {
  if (!recursiveSorts[id]) throw new Error(`Unknown recursive sort: ${id}`);
  const a=input.map((value,id)=>({value,id})), frames=[], stack=[];
  let active=[], done=[], heapSize=a.length;
  const range=(start,end)=>Array.from({length:Math.max(0,end-start)},(_,i)=>start+i);
  const emit=(code, info, message=code)=>frames.push({
    message, traceCode:code,
    traceValues:`${info}\na = [${a.map(item=>item.value).join(", ")}]${stack.length ? `\nCall stack: ${stack.join(" → ")}` : ""}`,
    active:[...active], done:[...done], kind:"array", nodes:null, extra:"", heapSize,
    items:a.map(item=>({...item}))
  });
  const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];};
  function enter(name,parameter,value) {
    stack.push(`${name}(${value})`);
    emit(`void sort(int[] a, int ${parameter}) {`, `${parameter} = ${value}`, "Enter the recursive call.");
  }
  function leave(name,value) {
    emit("} // return", `Return from ${name}(${value}).`, "Return to the previous call.");
    stack.pop();
  }
  if(id==="bubble"){
    function sort(end){
      enter("sort","end",end);
      emit("if (end <= 0) return;", `end = ${end}; ${end} <= 0 → ${end<=0}`);
      if(end<=0){stack.pop();return;}
      let changed=false;emit("boolean changed = false;", `changed = ${changed}`);
      let j=0;emit("for (int j = 0; j < end; j++) {", `Initialize j = ${j}, end = ${end}`);
      while(true){
        emit("j < end", `j = ${j}, end = ${end}; ${j} < ${end} → ${j<end}`);if(j>=end)break;
        active=[j,j+1];const left=a[j].value,right=a[j+1].value;
        emit("if (a[j] > a[j + 1]) {", `a[${j}] = ${left}, a[${j+1}] = ${right}\n${left} > ${right} → ${left>right}`);
        if(left>right){swap(j,j+1);emit("swap(a, j, j + 1);", `Swap indices ${j} and ${j+1}.`);changed=true;emit("changed = true;", "changed = true");}
        emit("j++", `j: ${j} → ${j+1}`);j++;
      }
      done=range(end,a.length);active=[];
      emit("if (!changed) return;", `changed = ${changed}; !changed → ${!changed}`);
      if(!changed){stack.pop();return;}
      emit("sort(a, end - 1);", `Call sort(${end-1}).`);sort(end-1);leave("sort",end);
    }
    sort(a.length-1);
  } else if(id==="selection"){
    function sort(begin){
      enter("sort","begin",begin);
      emit("if (begin >= a.length - 1) return;", `begin = ${begin}, a.length - 1 = ${a.length-1}; ${begin} >= ${a.length-1} → ${begin>=a.length-1}`);
      if(begin>=a.length-1){stack.pop();return;}
      let min=begin;emit("int min = begin;", `min = ${min}`);
      let i=begin+1;emit("for (int i = begin + 1; i < a.length; i++) {", `Initialize i = ${i}`);
      while(true){
        emit("i < a.length", `${i} < ${a.length} → ${i<a.length}`);if(i>=a.length)break;
        active=[i,min];const left=a[i].value,right=a[min].value;
        emit("if (a[i] < a[min]) min = i;", `i = ${i}, min = ${min}, a[i] = ${left}, a[min] = ${right}\n${left} < ${right} → ${left<right}`);
        if(left<right){min=i;emit("min = i;", `min = ${min}`);}
        emit("i++", `i: ${i} → ${i+1}`);i++;
      }
      swap(begin,min);active=[begin,min];done=range(0,begin);
      emit("swap(a, begin, min);", `Swap indices ${begin} and ${min}.`);
      emit("sort(a, begin + 1);", `Call sort(${begin+1}).`);sort(begin+1);leave("sort",begin);
    }
    sort(0);
  } else if(id==="insertion"){
    function sort(n){
      enter("sort","n",n);
      emit("if (n <= 1) return;", `n = ${n}; ${n} <= 1 → ${n<=1}`);
      if(n<=1){stack.pop();return;}
      emit("sort(a, n - 1);", `Call sort(${n-1}) before inserting a[${n-1}].`);sort(n-1);
      let j=n-1;emit("int j = n - 1;", `n = ${n}, j = ${j}`);
      while(true){
        const condition=j>0&&a[j-1].value>a[j].value;active=j>0?[j-1,j]:[j];
        emit("while (j > 0 && a[j - 1] > a[j]) {", `j = ${j}; ${j>0?`${a[j-1].value} > ${a[j].value} → ${condition}`:"j > 0 → false; comparison skipped."}`);
        if(!condition)break;
        swap(j-1,j);emit("swap(a, j - 1, j);", `Swap indices ${j-1} and ${j}.`);
        j--;emit("j--;", `j = ${j}`);
      }
      done=range(0,n);leave("sort",n);
    }
    sort(a.length);
  } else {
    function sift(size,i){
      stack.push(`siftDown(${size}, ${i})`);
      emit("void siftDown(int[] a, int size, int i) {", `size = ${size}, i = ${i}`, "Enter the recursive heap repair.");
      let largest=i;const l=2*i+1,r=l+1;
      emit("int largest = i, l = 2 * i + 1, r = l + 1;", `largest = ${largest}, l = ${l}, r = ${r}`);
      const left=l<size&&a[l].value>a[largest].value;
      emit("if (l < size && a[l] > a[largest]) largest = l;", `l = ${l}, size = ${size}; ${l<size?`${a[l].value} > ${a[largest].value} → ${left}`:"l < size → false; comparison skipped."}`);
      if(left){largest=l;emit("largest = l;", `largest = ${largest}`);}
      const right=r<size&&a[r].value>a[largest].value;
      emit("if (r < size && a[r] > a[largest]) largest = r;", `r = ${r}, size = ${size}; ${r<size?`${a[r].value} > ${a[largest].value} → ${right}`:"r < size → false; comparison skipped."}`);
      if(right){largest=r;emit("largest = r;", `largest = ${largest}`);}
      emit("if (largest == i) return;", `largest = ${largest}, i = ${i}; ${largest} == ${i} → ${largest===i}`);
      if(largest===i){stack.pop();return;}
      swap(i,largest);active=[i,largest];emit("swap(a, i, largest);", `Swap indices ${i} and ${largest}.`);
      emit("siftDown(a, size, largest);", `Call siftDown(${size}, ${largest}).`);sift(size,largest);
      emit("} // return", `Return from siftDown(${size}, ${i}).`);stack.pop();
    }
    let i=Math.floor(a.length/2)-1;
    emit("for (int i = n / 2 - 1; i >= 0; i--)", `n = ${a.length}, initialize i = ${i}`);
    while(true){
      emit("i >= 0", `i = ${i}; ${i} >= 0 → ${i>=0}`);if(i<0)break;
      emit("siftDown(a, n, i);", `Call siftDown(${a.length}, ${i}).`);sift(a.length,i);
      emit("i--", `i: ${i} → ${i-1}`);i--;
    }
    let end=a.length-1;emit("for (int end = n - 1; end > 0; end--) {", `Initialize end = ${end}`);
    while(true){
      emit("end > 0", `end = ${end}; ${end} > 0 → ${end>0}`);if(end<=0)break;
      swap(0,end);active=[0,end];emit("swap(a, 0, end);", `Swap indices 0 and ${end}.`);
      heapSize=end;done=range(end,a.length);
      emit("siftDown(a, end, 0);", `Call siftDown(${end}, 0).`);sift(end,0);
      emit("end--", `end: ${end} → ${end-1}`);end--;
    }
    heapSize=0;
  }
  active=[];done=range(0,a.length);emit("} // sort complete", "The array is sorted.", "Sorting is complete.");
  return frames;
}
