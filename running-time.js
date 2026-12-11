"use strict";

const runningTimes = {
  bubble: {
    scope:"Sort the whole array",
    best:"Θ(n)", average:"Θ(n²)", worst:"Θ(n²)",
    note:"Best: already sorted; the first pass makes no swaps. Average: uniformly random permutations of distinct values. Worst: reverse order. Both versions stop early."
  },
  selection: {
    scope:"Sort the whole array",
    best:"Θ(n²)", average:"Θ(n²)", worst:"Θ(n²)",
    note:"Every version scans the remaining suffix even when the input is sorted. Average assumes uniformly random permutations of distinct values."
  },
  insertion: {
    scope:"Sort the whole array",
    best:"Θ(n)", average:"Θ(n²)", worst:"Θ(n²)",
    note:"Best: already sorted. Average: uniformly random permutations of distinct values. Worst: reverse order."
  },
  merge: {
    scope:"Sort the whole array",
    best:"Θ(n log n)", average:"Θ(n log n)", worst:"Θ(n log n)",
    note:"Every level copies and merges the values, regardless of their order. Average assumes uniformly random permutations of distinct values."
  },
  quick: {
    scope:"Sort the whole array",
    best:"Θ(n log n)", average:"Θ(n log n)", worst:"Θ(n²)",
    note:"Best: balanced partitions. Average: uniformly random permutations of distinct values with this last-element pivot. Sorted, reverse-sorted, or all-equal inputs produce quadratic behavior here."
  },
  heapSort: {
    scope:"Sort the whole array",
    best:"Θ(n)", average:"Θ(n log n)", worst:"Θ(n log n)",
    note:"For this exact implementation, all equal values stop every sift immediately, so the best case is linear. Average assumes uniformly random permutations of distinct values."
  },
  linear: {
    scope:"One search",
    best:"Θ(1)", average:"Θ(n)", worst:"Θ(n)",
    note:"Best: the first value matches. Average assumes the target is equally likely at any index. Worst: the last value matches or the target is absent."
  },
  binary: {
    scope:"One search of an already sorted array",
    best:"Θ(1)", average:"Θ(log n)", worst:"Θ(log n)",
    note:"Best: the middle value matches. Average assumes a target equally likely at each index in an array of distinct values. The lab sorts the input before searching; that setup is excluded."
  },
  bst: {
    scope:"One insertion",
    best:"Θ(1)", average:"Θ(log n)", worst:"Θ(n)",
    note:"Best: insert into an empty tree or find a duplicate at the root. Average assumes distinct keys inserted in uniformly random order and a random insertion rank. A skewed tree can require n comparisons."
  },
  inorder: {
    scope:"One depth-first traversal",
    best:"Θ(n)", average:"Θ(n)", worst:"Θ(n)",
    note:"Every node is visited once, regardless of tree shape. Building the BST first is not included."
  },
  avl: {
    scope:"One AVL insertion",
    best:"Θ(1)", average:"Depends", worst:"O(log n)",
    note:"A duplicate at the root is constant time. AVL height is O(log n), so insertion takes O(log n) worst case. Average depends on the key and tree distribution."
  },
  circular: {
    scope:"Traverse the circular list once",
    best:"Θ(n)", average:"Θ(n)", worst:"Θ(n)",
    note:"Visit each of n nodes once, then stop when the next reference returns to head. An empty list returns immediately."
  },
  heap: {
    scope:"One max-heap insertion",
    best:"Θ(1)", average:"Depends", worst:"Θ(log n)",
    note:"Best: the new value is no larger than its parent. Worst: it rises to the root. Average depends on how values are distributed. Assumes spare array capacity; a resize can cost Θ(n)."
  },
  hash: {
    scope:"One insertion with linear probing",
    best:"Θ(1)", average:"Expected O(1)", worst:"O(n)",
    note:"Expected cost assumes suitable hashing and a load factor bounded below 1. Worst: a long cluster requires probing up to n slots. Here n is table capacity; the lab uses exactly 11 slots and stops with an error when a new key cannot fit."
  },
  recursion: {
    scope:"count(n)",
    best:"Θ(n)", average:"Θ(n)", worst:"Θ(n)",
    note:"For n ≥ 0, the method makes n + 1 calls and visits n values. The input length sets n."
  },
  peak: {
    scope:"Find a peak in an unsorted array",
    best:"Θ(log n)", average:"Θ(log n)", worst:"Θ(log n)",
    note:"For n ≥ 2, this implementation repeatedly keeps about half the candidates. One element is already a peak; an empty input returns −1. Equal values are allowed."
  }
};

function getRunningTime(id, operation) {
  if (id === "stack" || id === "queue") {
    const add = operation === "push" || operation === "offer";
    return add
      ? {scope:`One ${operation} operation`, best:"Θ(1)", average:"Depends", worst:"Θ(n)",
         note:"For a resizable array, an insertion with spare capacity is constant time; resizing can copy n values. A sequence of insertions costs amortized O(1) each. Amortized cost is not an average-case probability."}
      : {scope:`One ${operation} operation`, best:"Θ(1)", average:"Θ(1)", worst:"Θ(1)",
         note:"For the usual array-backed implementation, reading or removing an end element takes constant time, including the empty check."};
  }
  if (id === "list" || id === "doubly") {
    if (operation === "reverse") return {
      scope:"Reverse the whole list", best:"Θ(n)", average:"Θ(n)", worst:"Θ(n)",
      note:"Every node is visited once. This includes both singly and doubly linked versions."
    };
    return {
      scope:`${operation === "insert" ? "Insert" : "Remove"} by index`,
      best:"Θ(1)", average:"Θ(n)", worst:"Θ(n)",
      note:"The shown code traverses from head. Best: index 0. Average assumes a uniformly chosen valid index. Worst: an index near the end. Relinking a known node is O(1); finding it is not."
    };
  }
  if (!runningTimes[id]) throw new Error(`Missing running time for ${id}`);
  return runningTimes[id];
}
