# COMP2011 Data Structures: learning and revision notes

These notes explain the main ideas in the supplied lecture PDFs and selected Java files. Examples in these notes are new teaching examples, not necessarily examples from the slides. The interactive [study lab](./index.html) provides step-by-step traces for selected topics. Its Java snippets are illustrations; the browser executes a separate JavaScript trace, not Java.

For detailed explanations of every supplied tutorial, see the formatted [tutorial study guide](./tutorials.html). The editable [tutorial notes source](./tutorials.md) includes source locations, worked examples and boundary cases.

## Source map and limitations

The supplied folder contains 12 files named `lec*.pdf`: lessons 1–7, two overlapping sorting PDFs, trees, heaps, applications, and hashing. There is **no separately named lecture 8 PDF**. The tree PDF is named `lec9-trees-1.pdf`, while later slides call the tree material “Lecture 8”; use the topic and filename rather than assuming a numbering scheme. The two sorting PDFs overlap substantially, so they are treated as one topic, not two unrelated lessons.

The study lab accepts up to 20 input values, each from -999 to 999. Its hash example still has 11 slots: if a twelfth distinct key cannot fit, the trace reports that the table is full and stops.

PDF text was extracted locally for a slide-topic inventory. These notes are a topic-level synthesis, not a slide-by-slide transcription. Diagrams and equations may not survive extraction; consult the originals for exact lecture examples, figures and notation. Not every Java file or every slide has been individually audited, and this document does not claim exhaustive coverage. The laboratory illustrates selected methods and does not cover every example or algorithm in the PDFs.

| Topic | Main source | Related code |
|---|---|---|
| Introduction and basic sorting | [lec1-introduction.pdf](../lec1-introduction.pdf) | [Warmup.java](../code/Warmup.java) |
| Analysis | [lec2.pdf](../lec2.pdf) | [Analysis.java](../code/Analysis.java) |
| Search, arrays and stacks | [lec3-stacks-1.pdf](../lec3-stacks-1.pdf) | [StacksHomework.java](../code/StacksHomework.java) |
| Queues and singly linked lists | [lec4-queues-1.pdf](../lec4-queues-1.pdf) | [MyQueue.java](../code/lec4/comp2011/lec4/MyQueue.java) |
| Doubly linked lists and recursion | [lec5-lists.pdf](../lec5-lists.pdf) | [Recursion.java](../code/lec6/comp2011/lec5/Recursion.java) |
| Divide and conquer | [lec6-techniques-2.pdf](../lec6-techniques-2.pdf) | [DivideAndConquer.java](../code/A6/DivideAndConquer.java) |
| Merge sort, quicksort and stability | [lec7-sorting-1.pdf](../lec7-sorting-1.pdf), [lec7-sorting-2.pdf](../lec7-sorting-2.pdf) | [Mergesort.java](../code/lec7/comp2011/lec7/Mergesort.java), [Quicksort.java](../code/lec7/comp2011/lec7/Quicksort.java) |
| Trees and binary search trees | [lec9-trees-1.pdf](../lec9-trees-1.pdf) | [tree.java](../code/tree.java), [TreeAlgorithms.java](../code/TreeAlgorithms.java) |
| Binary heaps and heap sort | [lec10-heaps-1.pdf](../lec10-heaps-1.pdf), [lecture10_binary_heaps_revised.pdf](../lecture10_binary_heaps_revised.pdf) | [Heap.java](../code/lec10/comp2011/lec10/Heap.java), [HeapSort.java](../code/lec10/comp2011/lec10/HeapSort.java) |
| Heap applications | [lec11-applications-1.pdf](../lec11-applications-1.pdf) | [lec11.java](../code/lec11.java) |
| Hashing | [lec12-hashing.pdf](../lec12-hashing.pdf) | [lec12.java](../code/lec12.java) |

`lec12.java` contains duplicate-removal exercises for already sorted data; it is not presented here as a hash-table implementation. The course folder also contains other exercises that have not all been individually audited. The expanded heap section additionally uses selected pages of the revised heaps PDF.

## 1. Data structures, algorithms and basic sorting

A **data structure** organizes data; an **algorithm** is a precise sequence of steps that solves a problem. Choosing a representation affects which operations are cheap. An array makes indexed access easy, while a linked list makes relinking easy once you have the right node. Before choosing an algorithm, state its input, output, assumptions and edge cases.

- An **array** stores a fixed number of elements and supports indexed access in O(1); Java arrays use zero-based indices.
- **Bubble sort:** compare neighbors and swap if out of order. After one pass, the largest remaining value reaches the end. With an early-stop flag, an already sorted array takes O(n); worst case O(n²). Swapping only when `>` makes this version stable.
- **Selection sort:** find the smallest unsorted value and swap it into the next position. It makes Θ(n²) comparisons even on sorted input. The usual distant-swap version is not stable.
- **Insertion sort:** maintain a sorted prefix; move the next value left past larger values. Worst case O(n²), best case O(n). If equal keys are not moved past each other, it is stable.

**Example:** insertion sort on `[4, 2, 3]`: insert 2 into `[4]` to get `[2, 4, 3]`; insert 3 between 2 and 4 to get `[2, 3, 4]`.

**Recursive versions:** bubble sort can perform one pass, then recurse on the shorter prefix; selection sort can place the minimum, then recurse on the remaining suffix. Recursive insertion sort first sorts a shorter prefix, then inserts the next value while calls return. These versions can use O(n) call-stack space. In heap sort, recursive `siftDown` repairs one subtree at a time and uses O(log n) stack space; its outer loops may remain iterative. Merge sort and quicksort already use recursion in the lab. See [lecture 5](../lec5-lists.pdf) for recursive selection and exercises.

### Sorting running times

These are for the implementations shown in the lab. Average cases assume uniformly random permutations of distinct values. Θ gives a tight growth rate.

| Sort | Best | Average | Worst | Why |
|---|---|---|---|---|
| Bubble, with early stop | Θ(n) | Θ(n²) | Θ(n²) | A sorted input stops after one pass. |
| Selection | Θ(n²) | Θ(n²) | Θ(n²) | It scans each remaining suffix even when sorted. |
| Insertion | Θ(n) | Θ(n²) | Θ(n²) | Sorted values need no swaps; reverse order needs many. |
| Merge | Θ(n log n) | Θ(n log n) | Θ(n log n) | Each level copies and merges the input. |
| Quicksort, last-element pivot | Θ(n log n) | Θ(n log n) | Θ(n²) | Balanced partitions are best; sorted or all-equal inputs make unbalanced partitions here. |
| Heap sort | Θ(n) | Θ(n log n) | Θ(n log n) | In this implementation, all equal values stop each sift immediately. Distinct random values give the stated average. |

Average-case bounds require a distribution. For resizable stacks and queues, amortized O(1) insertion describes the cost across a sequence, not a probability-based average; an individual resize may cost Θ(n).

### What inputs cause the best, average, and worst cases?

The examples use ascending order and the **specific implementations in the table above**. Let `n` be the array length. A *case* is a pattern of inputs, not merely a time bound. An average is calculated across a specified distribution of inputs: a single “mixed-up” array is only an illustration, not proof of an average. Here the average assumes all permutations of `n` distinct values are equally likely.

| Sort | Best-case pattern | Average-case model | Worst-case pattern |
|---|---|---|---|
| Bubble, with early stop | Already sorted, e.g. `[1, 2, 3, 4]`: one pass without swaps, Θ(n). | Random permutation of distinct values: Θ(n²). | Reverse sorted, e.g. `[4, 3, 2, 1]`: many passes and swaps, Θ(n²). |
| Selection | Any input, e.g. `[1, 2, 3, 4]`: Θ(n²) comparisons. | Random permutation: Θ(n²). | Any input, e.g. `[4, 3, 2, 1]`: the same number of comparisons, Θ(n²). |
| Insertion | Already sorted, e.g. `[1, 2, 3, 4]`: no elements move left, Θ(n). | Random permutation: Θ(n²). | Reverse sorted, e.g. `[4, 3, 2, 1]`: each new item moves across the entire prefix, Θ(n²). |
| Merge | For total running time, all input orders take Θ(n log n); e.g. `[1, 2, 3, 4]`. | Random permutation: Θ(n log n). | For total running time, all input orders take Θ(n log n); e.g. `[4, 3, 2, 1]`. |
| Last-pivot Lomuto quicksort | Balanced or near-balanced partitions at every level: Θ(n log n). Example: `[1, 3, 2, 6, 7, 5, 4]`. | Random permutation of distinct values: Θ(n log n) on average. | Repeatedly extreme pivots, e.g. sorted, reverse-sorted, or all equal: Θ(n²). |
| Lab heap sort | All equal, e.g. `[5, 5, 5, 5]`: each sift stops immediately, Θ(n). | Random permutation of distinct values: Θ(n log n) on average. | Inputs causing many long downward repairs yield Θ(n log n); exact worst examples depend on the implementation and operation counted. |

#### Why the cases occur

- **Bubble:** on `[1, 2, 3, 4]`, the early-stop version compares the 3 neighboring pairs, makes no swaps, and stops. On `[4, 3, 2, 1]`, the shrinking passes make `3 + 2 + 1 = 6` value comparisons and 6 swaps. Without early stopping, sorted input would still take Θ(n²) comparisons.
- **Selection:** a sorted array does **not** make this implementation stop early. For four items it always scans 3, then 2, then 1 remaining candidates: 6 value comparisons. Best and worst refer to that comparison count; the number of actual swaps can differ.
- **Insertion:** `[1, 2, 3, 4]` performs 3 value comparisons and 0 moves across earlier items. On `[4, 3, 2, 1]`, the successive insertions move across 1, 2, and 3 items, for 6 value comparisons and 6 shifts in the standard shift-based version. Nearly sorted inputs can be much faster than reverse-sorted ones.
- **Merge:** the standard method divides and merges regardless of input order. For `[1, 2, 3, 4]`, the two length-2 merges use 1 comparison each and the final merge uses 2: 4 value comparisons. For `[1, 3, 2, 4]`, the final merge uses 3, so there are 5 total. Comparison counts can differ even though copying and merging take Θ(n log n) time for both. An optimized version that skips a merge when already ordered can behave differently.
- **Quicksort:** for the balanced example, last pivot 4 splits the other 6 values into 3 smaller and 3 larger; the following partitions are balanced too. If a pivot is always the smallest or largest, one side has `n - 1` elements and the other has none, producing quadratic work.
- **Heap sort:** `[5, 5, 5, 5]` needs no downward swaps in the lab's strict-`>` sift, although the build and extraction loops still run. With `[7, 6, 5, 4, 3, 2, 1]`, the first extraction moves 1 to the root and it sifts down two levels; repeated long repairs are what permit O(n log n) worst-case work. This small example illustrates a costly repair; it alone does not establish a worst-case family.

#### Worked question: why is all-equal quicksort quadratic?

Use the lab's **last-element pivot** and two-way Lomuto partition: compare each non-pivot item with the pivot and put values `<= pivot` on its left. For `[5, 5, 5, 5]`, all three other values satisfy `<= 5`. The pivot finishes at the last index, leaving a left subarray of 3 values and an empty right subarray. The next partitions have sizes 3, then 2.

| Partition size | Pivot comparisons | Recursive sizes |
|---:|---:|---|
| 4 | 3 | 3 and 0 |
| 3 | 2 | 2 and 0 |
| 2 | 1 | 1 and 0 |

The total is `3 + 2 + 1 = 6` comparisons. In general it is `(n - 1) + (n - 2) + ... + 1 = n(n - 1)/2`, giving **Θ(n²)** time and O(n) stack depth for this recursive implementation. Choosing a random pivot alone does not help when all values are equal: every pivot has the same value. A three-way partition that groups all equal values is a different implementation and can avoid this problem.

**Cantonese:** 每個值都等於 pivot，所以這個版本每次只排好一個位置，剩下 `n - 1` 個繼續處理；比較次數加起來是 `n(n - 1)/2`。

**Stability** means equal-key records preserve their original relative order. It matters when, for example, records were already sorted by name and are then sorted by grade.

### How to trace basic sorts

The examples below use ascending order. Write the array after each **pass** and mark the part that is already settled. A comparison is a test of two values; a swap moves values and is a different operation. Exact counts depend on the particular implementation.

**Bubble sort — neighbors exchange places.** Start with `[4, 2, 3, 1]`. Compare adjacent values from left to right, swapping only when the left is larger.

| Pass | Array after pass | Settled at the right |
|---|---|---|
| 1 | `[2, 3, 1, 4]` | 4 |
| 2 | `[2, 1, 3, 4]` | 3, 4 |
| 3 | `[1, 2, 3, 4]` | 2, 3, 4 |

This version checks the shrinking unsorted prefix: `3 + 2 + 1 = 6` value comparisons and 5 swaps. The largest remaining value “bubbles” to the right each pass. For `n` elements, at most `(n - 1) + ... + 1 = n(n - 1)/2` comparisons. If a whole pass performs no swap, an early-stop implementation can stop; an already sorted array takes `n - 1` comparisons for `n >= 2`.

**Selection sort — choose the smallest remaining value.** Start with `[4, 2, 3, 1]`. Find 1 among all four values and swap it with 4: `[1, 2, 3, 4]`. Then find the smallest of positions 1–3, then positions 2–3. The comparisons are `3 + 2 + 1 = 6`, even though the array was already sorted after the first pass. In general the usual version always makes `n(n - 1)/2` comparisons and at most `n - 1` swaps. It can be unstable: sorting `[2A, 2B, 1]` by key swaps 1 with 2A, producing `[1, 2B, 2A]`.

**Insertion sort — insert into the sorted prefix.** Starting with `[4, 2, 3, 1]`, the prefix `[4]` is already sorted. Insert 2 to get `[2, 4, 3, 1]`; insert 3 to get `[2, 3, 4, 1]`; insert 1 to get `[1, 2, 3, 4]`. As with arranging playing cards, move larger entries right to make room. Shifting only entries **strictly greater** than the inserted key preserves the order of equals. Already sorted input needs Θ(n) time; reverse order needs Θ(n²).

For the shift-based version of this insertion example, the element-comparison counts are 1 for inserting 2, 2 for inserting 3, and 3 for inserting 1: **6 total**. It shifts 1, 1 and 3 elements respectively: **5 shifts**. A loop's failed index-bound test is not a comparison between input values. A different implementation can count operations differently.

**When would you choose one?** All three use O(1) auxiliary array space in ordinary iterative implementations. Insertion sort can work well when data is already nearly sorted; selection sort limits swaps but still scans all remaining items; bubble sort can stop early if a full pass swaps nothing. These are properties of the specified versions, not a universal performance ranking for every implementation.

**Exam checklist:** Is the question asking for comparisons, swaps, passes, the final array, or the array after a particular pass? State the precise loop and stopping rule before giving an exact count. Empty and one-element arrays require no sorting comparisons.

## 2. Analysis of algorithms

We analyze how cost grows with input size `n`, rather than treating one measured run as the whole story. Count a relevant primitive operation, such as comparisons, and specify whether you discuss best, worst or expected cost. Big-O ignores fixed constants and lower-order terms; it does not mean every algorithm with that bound takes identical time.

- `O(f(n))` is an asymptotic upper bound; `Ω(f(n))` is a lower bound; `Θ(f(n))` is a tight bound.
- Common growth classes: `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`, `O(2ⁿ)`.
- A loop running `n` times is O(n); two nested loops each running up to `n` times are O(n²). Bounds must be derived from the actual loop.
- Halving a problem repeatedly gives O(log n) levels. The course convention in the slides uses base 2 for an omitted logarithm base.
- The cost of `1 + 2 + … + (n - 1)` is Θ(n²), not Θ(n).
- Space includes auxiliary arrays and the call stack. “In-place” does not automatically mean recursive stack usage is O(1).

**Example:** a worst-case linear search checks `n` entries, so its time is Θ(n). Binary search checks O(log n) entries only when the array is sorted and random indexing is available.

### From code to a running time

1. Define `n`: array length, number of nodes, or another input measure.
2. Select the operation to count, and determine how many times it runs.
3. If the count depends on input order, specify best, worst, or an average under a stated input distribution.
4. Simplify the exact expression to a growth class, then consider extra space separately.

| Code pattern | Number of body executions | Tight time if body is Θ(1) |
|---|---:|---|
| `for (i = 0; i < n; i++)` | `n` | Θ(n) |
| Two consecutive `n`-iteration loops | `2n` | Θ(n) |
| Nested loops, both `n` iterations | `n²` | Θ(n²) |
| For each `i = 0..n-1`, do `i` steps | `n(n - 1)/2` | Θ(n²) |
| Repeatedly halve a positive size until 1 | `floor(log₂ n)` halvings | Θ(log n) for `n >= 2` |

**Worked question:** A nested loop does `i` comparisons for each `i` from 0 to 4. How many comparisons? `0 + 1 + 2 + 3 + 4 = 10`. For general `n`, the count is `n(n - 1)/2`, hence Θ(n²). Counting only the outer loop would miss the changing inner loop.

### Upper bound, lower bound and tight bound

For sufficiently large `n`, `O(f(n))` bounds growth from above, `Ω(f(n))` from below, and `Θ(f(n))` from both sides, allowing positive constant factors. For example `3n² + 2n + 1` is Θ(n²), and therefore also O(n²) and O(n³); O(n³) is correct but less informative. A worst-case O(n²) claim is not the same as saying every input requires Θ(n²).

**Best/worst/average:** for linear search in a nonempty array, the first item matching gives 1 value comparison; a missing target gives `n`; an average requires a distribution of target positions and misses. If every index is equally likely and the target is guaranteed present, the mean is `(n + 1)/2` comparisons.

**Space:** an iterative scan uses O(1) extra variables. A recursive call chain of depth `n` can use O(n) stack space even when no new array is created. Input and output storage should be distinguished from **auxiliary** space. For dynamic arrays, occasional resizing is expensive, but a sequence of appends can have O(1) amortized cost per append.

### Worked growth questions

**Doubling loop:** start `i = 1`, execute a constant-time body while `i < 16`, and double `i` after each iteration. The body sees `1, 2, 4, 8`: 4 executions. For positive `n`, the count is `ceil(log₂ n)` when `n > 1`; growth is O(log n). The number of iterations is not `n` because `i` grows multiplicatively.

**Combination:** if one loop performs `n²` operations and a later loop performs `100n`, add their costs: `n² + 100n = Θ(n²)`. If the `n`-step loop is instead *inside* the `n²`-step loop, multiply to get Θ(n³), assuming all iterations run and each body costs Θ(1).

**Recurrence example:** for power-of-two `n`, if `T(n) = T(n/2) + 1` and `T(1) = 0`, there is one unit of work at each halving. With `n = 8`, `T(8) = T(4) + 1 = T(2) + 2 = T(1) + 3 = 3`. For two half-size calls plus linear combine work, as in merge sort, the recurrence and answer are different: `T(n) = 2T(n/2) + Θ(n) = Θ(n log n)`.

**Cantonese:** `Θ(n²)` 代表增長級別，不是說每次剛好做 `n²` 次；要答實際次數就要逐個數迴圈。

## 3. Searching, arrays and stacks

Searching finds an item with a desired **key**. Linear search checks entries one at a time; it needs no order. Binary search works on sorted, indexable data. It compares with the middle and removes an impossible half. Track inclusive bounds consistently: with `lo <= hi`, update to `mid + 1` or `mid - 1` to avoid getting stuck.

**Binary-search example:** search 8 in `[1, 3, 5, 8, 9]`. Check 5, discard the left portion; check 8, and return its index 3. When duplicates exist, ordinary binary search may find any matching index; finding the first occurrence needs modified bounds.

A **stack** is last-in, first-out (LIFO): `push` adds to the top, `pop` removes it, and `peek` reads it without removal. Empty-stack behavior depends on the implementation.

- For Java `Stack`, `pop()` and `peek()` throw `EmptyStackException` when empty. A fixed-size stack must handle overflow; a resizable one can grow.
- Example: push 4, then 7; `peek()` returns 7 without changing `[4, 7]`; `pop()` returns 7 and leaves `[4]`.
- Bracket matching: push opening brackets. When a closing bracket appears, it must match the top; reject an unmatched close or any leftover openings.
- Postfix example `3 2 - 1 -`: push 3 and 2, pop right operand 2 then left operand 3, compute 1; then compute `1 - 1 = 0`. Operand order matters for subtraction and division.
- Java object variables hold references. Assigning a reference does not copy the referenced object.
- Generic collections avoid hard-coding one element type; Java generics use reference types rather than primitive types directly.

### Search traces and cost

**Linear search:** inspect entries from left to right until the target is found or the array ends. Searching 8 in `[4, 2, 8, 1]` checks 4, 2, then 8: 3 value comparisons and index 2. A missing target needs 4 comparisons. No sorted order is required. Best time O(1), worst Θ(n), extra space O(1).

**Binary search:** the input must be sorted in the comparison order. On `[1, 3, 5, 8, 9]`, search for 7 using inclusive bounds:

| `lo` | `hi` | `mid` | Compared value | Next bounds |
|---:|---:|---:|---:|---|
| 0 | 4 | 2 | 5 | 3–4 |
| 3 | 4 | 3 | 8 | 3–2, empty |

The target is absent after 2 middle-value probes. When `lo > hi`, stop; the empty array starts in that state. Each probe removes roughly half the candidates, giving O(log n) worst-case time and O(1) space for the iterative version. The precise number of Java relational tests depends on whether equality and ordering are checked separately: do not automatically equate one probe with one language-level comparison.

### Stack operations and applications

Treat the right side as the top: starting empty, `push(3)`, `push(8)`, `peek()`, `pop()` gives `[3, 8]`, returns 8 without removal, then returns 8 and leaves `[3]`. For an array or linked stack with a top reference, push, pop and peek are O(1), except an individual resizing operation can be Θ(n).

**Bracket trace:** scan `{[()]}`. Push `{`, `[`, `(`; on `)` pop `(`; on `]` pop `[`; on `}` pop `{`. Accept because the stack is empty at the end. Reject immediately if a closing symbol has no matching top; reject leftover openings at the end. Merely counting opening and closing brackets does not detect `([)]`.

**Postfix trace:** evaluate `8 3 - 2 *`. Push 8, push 3; `-` pops right operand 3 and left operand 8, pushes 5; push 2; `*` pops 2 and 5, pushes 10. A valid expression finishes with exactly one value. A missing operand or extra values is invalid; subtraction and division require the correct operand order.

### Array and search question patterns

An array of length `n` has valid Java indices `0` through `n - 1`. Access by a valid index is O(1). Inserting into a fixed-size array requires spare capacity or a new array; inserting at index `i` while preserving order shifts the existing suffix. Removing index `i` similarly shifts later items, so a worst-case insertion or removal is O(n). These costs are separate from the cost of finding `i`.

For iterative binary search using the inclusive lower-middle convention, a nonempty array of length `n` needs at most `floor(log₂ n) + 1` **middle probes** in the worst case. For `n = 7`, that is 3 probes; for `n = 8`, it is 4. A probe can involve more than one relational test in a particular code listing. To find the first occurrence among duplicates, keep searching left after finding a match instead of immediately returning it.

**Common mistake:** binary search on `[4, 1, 8, 3]` cannot safely discard half, because the values are not sorted. Sorting first has a cost and can change indices; do not silently include or ignore that step.

**Cantonese:** stack 像一疊碟：最後放上去的，最先拿走。排隊的 queue 則相反。

## 4. Queues and singly linked lists

A **queue** is first-in, first-out (FIFO): enqueue at the back and dequeue at the front. A circular array reuses freed positions: advance an index with `(index + 1) % capacity`. An implementation must distinguish empty from full, for example with a separate size counter. Java's `%` can be negative for a negative left operand; use `Math.floorMod` when needed.

- Java `offer(value)` adds at the back and may return `false` for a full bounded queue; `poll()` removes the front or returns `null` if empty; `peek()` reads the front or returns `null` without removing it. Unlike `poll`, `remove()` throws when empty. These examples use an unbounded queue and do not insert null values.

**Example:** enqueue 7, 3, 8; dequeue returns 7 and leaves 3, 8. This differs from a stack, where pop returns 8.

A singly linked node holds a value and a `next` reference. Starting from `head`, follow `next` until `null`. Finding the `i`th node is O(i), unlike an array index.

- Insert after a known node: first set `new.next = current.next`; then set `current.next = new`. Reversing this order can lose the old successor.
- Insert at index 0 by updating `head`; insert at `size` by linking from `tail` and updating `tail`. At a middle index, find the predecessor before relinking. With a maintained tail, insertion at the end can be O(1); the study lab's index-based example traverses from the head.
- Remove at the front by advancing `head`; remove in the middle by bypassing the node; remove at the end by making its predecessor the new `tail`. Removing the only node sets both `head` and `tail` to `null`. Finding a predecessor in a singly linked list takes O(n).
- Reverse iteratively using `prev`, `cur` and `next`: save `cur.next`, point `cur.next` to `prev`, then advance. Finally set `head = prev` and make the old head the new tail. Empty and single-node lists remain valid. Time O(n), auxiliary space O(1).
- A doubly linked list also stores `prev`. When inserting or removing, repair both neighboring links. When reversing, exchange each node's `next` and `prev`, and exchange head and tail. A known-node removal is O(1), but finding a node by index remains O(n).
- Insert at the head by setting `new.next = head`, then `head = new`.
- If maintaining a tail, handle an empty list and deletion of the last node; update both head and tail as appropriate.
- A **priority queue** removes an item of highest (or lowest) priority, not necessarily the earliest arrival. Its tie behavior depends on implementation.

### Circular queue: wrapping without moving all elements

For one implementation, let `front` be the index of the first item and `size` the number stored; capacity `m` must be positive. The next insertion index is `(front + size) % m`. After removal, set `front = (front + 1) % m` and decrease `size`. Empty means `size == 0`; full means `size == m`. Other queue implementations can use different conventions, so identify the one given in a question.

**Trace, capacity 4:** start `front = 0, size = 0`. Enqueue A, B, C into indices 0, 1, 2. Dequeue A: `front = 1, size = 2`. Enqueue D at index 3, then E at `(1 + 3) % 4 = 0`. Physical array slots now hold E, B, C, D, but queue order is **B, C, D, E**. The next enqueue must report full or resize; it must not overwrite B.

Enqueue and dequeue are O(1) with a fixed circular array or linked queue with a tail pointer. A resizing array has occasional Θ(n) copies; its enqueue can still be O(1) amortized.

### Linked-list pointer trace

Insert node X between A and B in `A -> B -> null`: first `X.next = A.next`, giving X a reference to B; then `A.next = X`, giving `A -> X -> B -> null`. If `A.next = X` is done first without saving B, the old link may be lost.

Remove X when its predecessor A is known: `A.next = X.next`. If X was the tail, update tail to A. If removing the head, update `head`; when the last node is removed, both head and tail become null. In a singly linked list, finding an unknown predecessor can require Θ(n) traversal even though the actual relinking is O(1).

**Reverse trace:** for `1 -> 2 -> 3 -> null`, maintain `prev = null`, `cur = 1`. Save `next = cur.next`, set `cur.next = prev`, then advance `prev = cur; cur = next`. Repeat: after three iterations, `prev` is the new head of `3 -> 2 -> 1 -> null`. Save `next` **before** changing the link. Θ(n) time, O(1) auxiliary space.

| Question | Answer with stated representation |
|---|---|
| Insert at head of a singly linked list | O(1): link new node to old head, then change head. |
| Insert at tail with a maintained tail pointer | O(1): link old tail to the new node; update tail. Handle the empty list. |
| Delete tail in a singly linked list | O(n) worst case: find the predecessor, even if tail is known. |
| Delete a known middle node when its predecessor is known | O(1) relinking, excluding how the predecessor was found. |
| Read index `i` | O(i + 1) from head; O(n) worst case. |

**Worked queue question:** using a linked queue with head and tail, enqueue 4, enqueue 7, dequeue twice. The return values are 4 then 7, and both head and tail must be null. Dequeuing again must follow the chosen empty-queue behavior; it cannot return a removed value.

**Exam checklist:** draw every arrow, mark head and tail, and handle empty, one-node, first-node and last-node cases. An array index is O(1), but finding index `i` in a linked list takes O(i + 1) from the head.

## 5. Doubly linked lists and recursion

Each doubly linked node has both `prev` and `next`. This permits movement in both directions and deletion of a known node without searching for its predecessor. The extra references consume space and create more links to maintain. Check the first node, last node, empty list, and one-node list separately unless sentinel nodes simplify the boundaries.

In a **circular doubly linked list**, the last node's `next` points to the first, and the first node's `prev` points to the last. For a one-node list both references point to that node. With no sentinel, an empty list has a null head. A traversal must stop when it returns to the head rather than waiting for null. The lab demonstrates traversal; the lecture also shows sentinel-based variants.

**Recursion** means a method calls itself on a smaller problem. A correct recursive design needs:

1. A base case that stops without another recursive call.
2. A recursive case that makes progress toward the base case.
3. A way to combine the returned result, if needed.

Example: Euclid's algorithm uses `gcd(a, b) = gcd(b, a % b)` until `b == 0`, when the answer is `a` (for nonnegative inputs, excluding the undefined `gcd(0, 0)` convention). Each call waits on the call stack. Deep recursion can exhaust stack space.

For Towers of Hanoi, moving `n` disks requires `T(n) = 2T(n-1) + 1` moves, with `T(0) = 0`; hence `2ⁿ - 1`. The larger disk cannot be moved until the smaller ones are moved away.

### Doubly linked and circular lists

Each node has both `prev` and `next`. For `A <-> B <-> C`, to remove a known middle node B, set `A.next = C` and `C.prev = A`. With explicit head and tail, update them when B is first or last. A circular list has `tail.next = head` and `head.prev = tail`; it has no null end in a nonempty list. A sentinel-based design uses an extra node, so follow the specific representation in the question.

For a known node, local insertion or deletion is O(1); finding a value or index still takes O(n). Extra backward references use O(n) total storage. When traversing a nonempty circular list, stop upon returning to the starting node, not on `null`.

### How to trace recursion

Each call has its own parameters and local variables. A call pauses while a smaller call is running; results return in the reverse order. For `sum(n) = n + sum(n - 1)` with `sum(0) = 0`:

```text
sum(3) -> 3 + sum(2) -> 3 + 2 + sum(1) -> 3 + 2 + 1 + sum(0)
       -> 3 + 2 + 1 + 0 = 6
```

The base case is essential: `sum(0)` stops. For nonnegative `n`, there are `n + 1` calls, Θ(n) time and Θ(n) stack space. A recursion with *two* calls is not automatically Θ(n): inspect its whole call tree and any repeated subproblems.

**Euclid example:** `gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = gcd(6, 0) = 6`. At each step, the remainder is smaller than the positive divisor. For nonnegative inputs with at least one positive value, the algorithm terminates in O(log max(a, b)) arithmetic steps under a constant-time arithmetic model.

**Hanoi example:** to move 3 disks, first move the top 2, then move the largest, then move the 2 again. The count is `T(3) = 2T(2) + 1 = 2 × 3 + 1 = 7`. General `T(n) = 2ⁿ - 1` counts moves, not the number of disks; recursion depth is O(n).

### Count calls separately from stack depth

For `sum(3)` above, the calls are `sum(3)`, `sum(2)`, `sum(1)`, `sum(0)`: 4 calls, with at most 4 active at once. In Hanoi, two recursive calls occur sequentially. The total work grows exponentially, but the longest chain only reduces `n` by 1 at each step, so stack depth remains O(n).

For Hanoi, expand the recurrence once more: `T(n) = 2(2T(n-2) + 1) + 1 = 4T(n-2) + 3`. Substituting `T(0) = 0` eventually gives `2ⁿ - 1`; for `n = 4` the answer is 15 moves. Do not count only the largest disk's move and forget the two smaller subproblems.

**Pointer question:** in a circular list with one node X and no sentinel, `X.next = X` and `X.prev = X`; neither points to null. Removing X must instead set the list's head and tail to null under the no-sentinel convention.

**Exam checklist:** state base case and progress, draw calls in order, then trace returns in reverse order. Distinguish the total number of calls from the maximum stack depth.

## 6. Divide and conquer

Divide and conquer solves a problem by breaking it into smaller problems, solving those problems, and combining their answers. A **base case** is small enough to solve directly. Some algorithms solve both halves; peak finding needs only one. To answer a question, identify how many subproblems remain, their sizes, and the work outside the recursive calls. This section follows [Lecture 6](../lec6-techniques-2.pdf), slides 9–37; the numerical examples below are teaching examples.

### First: comparisons versus running time

Let `n` be the number of input elements. An **element comparison** compares two input values, for example `a[i] < a[j]`. Do not count `i < n`, array indexing, assignments, or a loop test when a question asks only for element comparisons. Those other operations still contribute to **running time**.

`C(n)` below is a count of element comparisons; `T(n)` is total running time under the usual assumption that each basic operation, including comparing two values, takes constant time. An exact count such as `9` answers “how many comparisons for seven values?”; `Θ(n)` describes growth as `n` increases. Algorithms with different exact counts can both be Θ(n).

**Cantonese:** 比較次數只數「兩個資料值」的比較；執行時間還包括迴圈、索引和指派。

### Finding a peak: discard one half

A **peak** is at least as large as each existing neighbor. An endpoint has only one neighbor; a single element is a peak. A peak is not necessarily the global maximum. For example, in `[1, 3, 2, 4, 5]`, both 3 and 5 are peaks.

For a nonempty array, keep an inclusive interval `[low, high]` and repeat while `low < high`:

1. Set `mid = low + (high - low) / 2`, using integer division.
2. Compare `a[mid]` with `a[mid + 1]`. If the right value is larger, set `low = mid + 1`; otherwise set `high = mid`.
3. When `low == high`, return that index. For an empty array, return `-1`.

The chosen half contains a peak of the original array: moving toward a larger neighbor eventually reaches a peak or an endpoint; in the other case the left side also contains a peak. Equal values are allowed. The array does **not** need to be sorted.

**Trace:** `[1, 3, 2, 4, 5]`, indices 0–4: compare 2 with 4, so keep indices 3–4. Compare 4 with 5, so keep index 4. Return 4, whose value is 5. This run uses **2 element comparisons**; the algorithm was not required to find the global maximum.

Each comparison leaves at most `ceil(n/2)` candidates. Thus the worst-case recurrence is `C(n) <= C(ceil(n/2)) + 1`, with `C(1) = 0`, giving at most `ceil(log₂ n)` comparisons for `n >= 1`. The loop takes O(log n) time and O(1) extra space. The lecture's linear scan takes at most `n - 1` element comparisons and O(n) time. For one element both methods use zero element comparisons; the empty case has no peak.

### Finding one maximum: solve both halves

For a nonempty array, split into two nonempty parts, find a maximum in each part, then compare the two winners. A one-element part needs no comparison. Let the part sizes be `p` and `q`, where `p + q = n`:

```text
C(1) = 0
C(p + q) = C(p) + C(q) + 1
           = (p - 1) + (q - 1) + 1 = n - 1
```

For example, seven values require exactly **6** element comparisons. A direct scan also uses `n - 1`. On arbitrary distinct values, every non-maximum must lose at least one comparison, and each comparison has only one loser, so fewer cannot always suffice. This lower bound assumes no special prior knowledge about the values. Balanced recursive maximum takes Θ(n) time and O(log n) call-stack space; a simple iterative scan takes Θ(n) time and O(1) extra space.

### Finding both maximum and minimum: pairing

The key saving: one comparison inside a pair tells us **both** which value might improve the maximum and which might improve the minimum. The smaller value cannot be greater than its pair's larger value, and the larger value cannot be less than its pair's smaller value. Ties can be assigned consistently to either side.

**Method:**

- **Odd `n`:** initialize both `min` and `max` to the one unpaired value, without a comparison. For each remaining pair, compare the two values, compare the smaller with `min`, and compare the larger with `max`: **3 comparisons per pair**.
- **Even `n`:** compare the first pair once to initialize `min` and `max`; process each remaining pair using 3 comparisons.
- **Empty array:** neither answer exists; the lecture exercise asks you to state a convention. For example, return `[-1, -1]` for indices. With one value, both indices are 0 and no element comparison is needed.

#### Worked question: seven values

**How many element comparisons find both the maximum and minimum of seven values by pairing?**

Use the teaching example `[10, 20, 15, 2, 23, 90, 45]`. Start with the unpaired 10, so `min = max = 10`. There are `(7 - 1) / 2 = 3` pairs.

| Pair | Compare within pair | Compare smaller with current min | Compare larger with current max | New min, max |
|---|---|---|---|---|
| 20, 15 | 20 vs 15 | 15 vs 10 | 20 vs 10 | 10, 20 |
| 2, 23 | 2 vs 23 | 2 vs 10 | 23 vs 20 | 2, 23 |
| 90, 45 | 90 vs 45 | 45 vs 2 | 90 vs 23 | 2, 90 |

Each row uses 3 comparisons, so the answer is **3 × 3 = 9 comparisons**. The values themselves do not change the count for this method. Do not count setting the initial min and max as value comparisons.

**Cantonese:** 七個數先留下 1 個做初始最大、最小值；其餘 6 個分成 3 對。每對比較 3 次，所以共 9 次。

#### Formulas and exam method

For `n >= 1`, with `ceil` meaning “round up”:

| Input size | Exact element comparisons using pairing | Why |
|---|---|---|
| Odd `n` | `3(n - 1) / 2` | One unpaired initializer; `(n - 1) / 2` pairs, 3 comparisons each. |
| Even `n` | `3n / 2 - 2` | First pair costs 1; each of the `n / 2 - 1` other pairs costs 3. |
| Either | `ceil(3n / 2) - 2` | Same result, covering both cases for `n >= 1`. |

For seven, `ceil(3 × 7 / 2) - 2 = ceil(10.5) - 2 = 9`. For eight, `1 + 3 × 3 = 10`. For one, the formula gives 0. For zero, handle the empty case separately rather than applying the formula.

Pairing takes Θ(n) time and O(1) extra space in the iterative method. Two independent scans use `2n - 2` comparisons for `n >= 1`: 12 for seven. The lecture's single scan that first compares the first pair and then tests every remaining value against both extremes uses `2n - 3` for `n >= 2`: 11 for seven. Neither is the pairing count.

**Exam checklist:** identify odd or even `n`; account for initialization; count 3 per remaining pair; give the exact total and, if asked, Θ(n) time. Do not mistake `n - 1`, the count for only one extreme, for the count for both.

### Recursive maximum and minimum: do not assume every split is optimal

The lecture's recursive method returns both extremes from each part. A one-element base case costs 0 comparisons; a two-element base case costs 1. Combining two results costs 2: compare the two maxima and compare the two minima.

For `n` a power of two and `n >= 2`, `C(2) = 1`, `C(n) = 2C(n/2) + 2`, giving `C(n) = 3n/2 - 2` comparisons and Θ(n) time. For other sizes, the exact count depends on the splits. In particular, splitting 6 as 3 + 3 costs `3 + 3 + 2 = 8`, while pairing first costs 7. So use the recurrence of the **specified method**; do not automatically apply the pairing formula to every recursive split.

### Second largest: reuse a tournament

Here “second largest” counts **occurrences**, including duplicates: `[9, 9, 6]` has second-largest value 9, at a different index from the selected maximum. This differs from the second-largest *distinct* value. The task requires at least two elements.

Build a balanced tournament, recording each opponent that loses directly to the final winner. Finding the maximum takes exactly `n - 1` matches. The second-largest occurrence must be the largest of those direct opponents: anything losing to somebody else has that winner and the final winner ahead of it. With ties, use a consistent index-based tie rule to order occurrences.

**Example with eight values:** in a balanced tournament, suppose 49 directly defeats 34, 19, then 35. The maximum uses 7 comparisons; finding the largest of its three direct opponents uses 2 more. Thus the second largest is 35 and the total is **9** comparisons. The full eight values could be `[49, 34, 19, 1, 35, 12, 10, 1]`, paired in order.

For a balanced tournament with `n >= 2`, the winner has at most `ceil(log₂ n)` direct opponents, so the total is at most `n - 1 + ceil(log₂ n) - 1 = n + ceil(log₂ n) - 2` element comparisons. The actual count can be smaller if the winner receives a bye. Recording the tournament tree takes O(n) extra space; finding the two results takes Θ(n) time with constant-time comparisons. By contrast, finding a maximum and then scanning the other `n - 1` elements takes `2n - 3` comparisons.

**Revision note:** Lecture 6 was expanded with comparison counts, running times, and worked pairing and tournament examples.

## 7. Merge sort, partitioning and quicksort

Merge sort splits the array, sorts each half, and merges the sorted halves. Two pointers compare the next unused values. Copy the smaller value; on a tie, choosing the left value preserves stability. The standard array implementation takes Θ(n log n) time and O(n) auxiliary space. Bottom-up merge sort merges runs of size 1, 2, 4, and so on.

**Example:** merge `[2, 5]` and `[1, 4]`. Choose 1, then 2, then 4, then the remaining 5. Output: `[1, 2, 4, 5]`. Don't forget leftover elements.

Partitioning divides values by a condition. A threshold divides **values**, not necessarily equal-sized index ranges. Quicksort chooses a pivot, partitions, then recursively sorts both sides:

- Balanced partitions give Θ(n log n); repeatedly highly unbalanced partitions can give Θ(n²).
- The lab uses **Lomuto**, with the last element as pivot and `<=` on the left. The provided [Quicksort.java](../code/lec7/comp2011/lec7/Quicksort.java) also demonstrates an auxiliary-array version and Hoare partitioning. Their partition boundaries and pivot placement differ.
- Lomuto's returned pivot index is in its final position. A Hoare split is a boundary and does **not** necessarily put the pivot there.
- In-place partitioning does not remove recursive stack cost. The usual in-place quicksort is not stable.
- Stability is a property of the concrete implementation and tie rule, not just an algorithm name.

### Merge sort: follow the split and merge

Start with `[5, 2, 4, 1]`. Split into `[5, 2]` and `[4, 1]`; split again into single-element arrays. Merge `[5]` and `[2]` to get `[2, 5]`, and merge `[4]` and `[1]` to get `[1, 4]`. Finally merge:

| Compare current heads | Copy | Output so far |
|---|---:|---|
| 2 and 1 | 1 | `[1]` |
| 2 and 4 | 2 | `[1, 2]` |
| 5 and 4 | 4 | `[1, 2, 4]` |
| Leftover 5 | 5 | `[1, 2, 4, 5]` |

This final merge uses 3 value comparisons, not 4: copying a leftover does not compare two values. In general merging nonempty sorted runs of lengths `p` and `q` takes at most `p + q - 1` value comparisons and Θ(p + q) time including copying. For stable merging, take the left item first on equal keys.

For `n` a power of 2, `T(n) = 2T(n/2) + Θ(n)` and `T(1) = Θ(1)`. There are `log₂ n` merge levels, each doing Θ(n) total work, giving Θ(n log n) time. Standard array merge sort uses O(n) auxiliary array space plus O(log n) recursion depth. For arbitrary `n`, the halves can differ in size by one and the same asymptotic bounds hold.

### Partition and quicksort

Partition rearranges items around a **pivot**; it does not necessarily sort either side. For the lab's Lomuto version use the last item as pivot, and move values `<= pivot` to the left. With `[4, 1, 3, 2]`, pivot 2:

1. Compare 4 with 2: it stays in the greater-than region.
2. Compare 1 with 2: swap it into the left region: `[1, 4, 3, 2]`.
3. Compare 3 with 2: it stays in the greater-than region.
4. Swap pivot 2 into the boundary: `[1, 2, 3, 4]`; pivot index is 1.

This partition makes 3 pivot-value comparisons. The example happens to be fully sorted after partition, but that is not guaranteed. Recurse on indices before and after the pivot; do not include the pivot again. Other partition schemes use different boundaries and may produce a different array.

Balanced splits give `T(n) = 2T(n/2) + Θ(n) = Θ(n log n)`. If the last-element pivot is always an extreme, `T(n) = T(n - 1) + Θ(n) = Θ(n²)`; a sorted array is a worst case for this particular pivot rule. Its partition uses O(1) extra array space, but the recursive stack uses O(log n) for balanced partitions and O(n) in the worst case.

**Counting question:** Lomuto partition of a subarray of length 7 compares each of the first 6 values to the last-value pivot once, so it makes 6 pivot comparisons. This is just **one partition**, not the total count for the complete quicksort. Add comparisons from every recursive partition to find the full count.

**Stability check:** label equal records `2A`, `2B`. A stable sort must leave A before B. Merge can be stable with left-first ties; a distant quicksort swap can reverse equal records. Do not decide stability by looking only at the numeric output.

## 8–9. Trees and binary search trees

A tree is a connected hierarchy of nodes. The **root** has no parent; a **leaf** has no children. A node's depth counts edges from the root, while height conventions can count edges or nodes; always state which convention you use. A binary tree has at most two children per node. A perfect tree has all levels full; a complete binary tree fills each level from left to right, except possibly the last.

Depth-first traversals of a binary tree:

- **Preorder:** node, left, right.
- **Inorder:** left, node, right.
- **Postorder:** left, right, node.
- **Level order:** visit level by level using a queue.

For root 4 with children 2 and 6, preorder is `4, 2, 6`; inorder is `2, 4, 6`; postorder is `2, 6, 4`. A tree's inorder traversal is sorted **only if** the tree satisfies the binary-search-tree ordering property.

A BST puts smaller keys in the left subtree and larger keys in the right subtree, under a distinct-key convention. Search and insert follow comparisons; cost is O(h), where `h` is tree height. A balanced tree has O(log n) height, while an unfavorable insertion order can produce O(n) height.

Deletion: remove a leaf directly; replace a node with one child by that child; for two children, replace its key with its inorder successor (minimum in right subtree) or predecessor, then remove that replacement from its old location. Maintain all links. AVL trees use height balance and rotations; red-black trees use color rules to maintain logarithmic height. A heap is not a BST.

For the lecture's AVL convention, **balance factor = right height − left height**; every node must have a factor from −1 to 1. Insertion can create LL, RR, LR, or RL imbalance. A single rotation repairs LL or RR; LR and RL require two rotations. For example, insert `3, 1, 2`: rotate left at `1`, then right at `3`, giving root `2` with children `1` and `3`. Rotations preserve the inorder order. The lab demonstrates insertion, not AVL deletion.

Red-black trees are another self-balancing BST: the root and NIL leaves are black, red nodes have black children, and each path from a node to a descendant NIL leaf has the same number of black nodes. The lab explains these rules but does not simulate red-black updates.

### Tree vocabulary and traversal

Use the following teaching tree, where each line slopes down to children:

```text
        8
      /   \
     3     10
    / \    / \
   1   6  9  14
```

The root is 8; its children are 3 and 10; the leaves are 1, 6, 9 and 14. The depth of 6 is 2 edges. With height measured in edges, this tree's height is 2, a leaf's height is 0, and a convention is needed for an empty tree. At most `2^d` nodes can occur at depth `d`; a binary tree of edge-height `h` has at most `2^(h+1) - 1` nodes.

Traversal means visiting each node once. Apply the same rule recursively inside each subtree:

| Traversal | Rule | Order for the tree above |
|---|---|---|
| Preorder | node, left, right | `8, 3, 1, 6, 10, 9, 14` |
| Inorder | left, node, right | `1, 3, 6, 8, 9, 10, 14` |
| Postorder | left, right, node | `1, 6, 3, 9, 14, 10, 8` |
| Level order | each level, left to right | `8, 3, 10, 1, 6, 9, 14` |

Each traversal takes Θ(n) time because it visits all `n` nodes. A recursive depth-first traversal uses O(h + 1) stack space for edge-height `h`; level order uses a queue that may contain O(n) nodes. Inorder is sorted here because the example is a BST, not because every binary tree has sorted inorder.

### BST search, insertion and deletion

For distinct keys, **every** key in a node's left subtree is smaller than the node, and every key in the right subtree is larger. This is stronger than checking only immediate children. Search for 6 above: compare with 8, go left to 3, then right to 6. To insert 5, follow `8 -> 3 -> 6`, then attach 5 as 6's left child.

Delete by cases:

1. **Leaf:** delete 1 by changing its parent's left link to null.
2. **One child:** link the parent to that child instead, including updating the root if needed.
3. **Two children:** replace the key with its inorder successor, the smallest key in its right subtree, then delete that successor from its original location. In the original example deleting 8 replaces it with 9, then removes the original 9 from under 10. The predecessor, the maximum of the left subtree, is also a valid alternative.

Search, insert, and delete follow paths of O(h + 1) nodes. Balanced height is O(log n); inserting already sorted keys into a plain BST can form a chain, making operations O(n). A complete tree is not necessarily a BST.

**Successor question:** the inorder successor of a node is the next node in inorder. If it has a right subtree, go right once and then as far left as possible. If it has no right subtree, move upward to the first ancestor whose left subtree contains the node; there may be no successor. In the example, successor(8) is 9; successor(14) does not exist.

**Reconstruction question:** with distinct keys, preorder `[2, 1, 3]` and inorder `[1, 2, 3]` identify root 2 from the first preorder item. In inorder, 1 lies left of 2 and 3 lies right, so the tree has children 1 and 3. Repeat this partition on each subtree. Duplicate keys can make reconstruction ambiguous unless more information or a tie rule is supplied.

### AVL rotations

The lecture uses balance factor `height(right) - height(left)`. A valid AVL node has factor −1, 0 or +1. For insertion, find the first unbalanced ancestor and the direction of the extra height:

| Pattern | Example inserted in order | Repair |
|---|---|---|
| LL | `3, 2, 1` | Right rotation at 3 |
| RR | `1, 2, 3` | Left rotation at 1 |
| LR | `3, 1, 2` | Left at 1, then right at 3 |
| RL | `1, 3, 2` | Right at 3, then left at 1 |

All four examples finish with 2 as root and children 1 and 3. A rotation changes links, not inorder key order. AVL search, insertion and deletion are O(log n) when balancing is maintained; the number and order of repairs in deletion can differ from insertion.

**Cantonese:** BST 規則要看整棵左、右子樹，不只是看左右兩個直接子節點。

## 10. Binary heaps and heap sort

A max-heap is a **complete binary tree** where every parent is at least as large as each child. The root is a maximum, but the rest is not generally sorted. In a zero-based array, parent of `i > 0` is `(i - 1) / 2`, children are `2i + 1` and `2i + 2`, if those indices exist.

- **Insert:** put the new item at the next array position, then sift it up while it is larger than its parent. O(log n).
- **Remove maximum:** save the root, move the last item to the root, shrink the heap, then sift down by swapping with the larger child as needed. O(log n); peek is O(1).
- **Build heap:** sift down internal nodes from the last parent to the root. Bottom-up heap construction is O(n), not O(n log n).
- **Heap sort:** build a max-heap; swap root with the last unsorted entry; shrink the heap and sift down. O(n log n) worst-case time. The ordinary in-place array version is not stable.

The explanations below follow the [revised Lecture 10 slides](../lecture10_binary_heaps_revised.pdf), particularly PDF pages 12–14, 35–40, 48–61 and 110–119. Unless identified as a slide example, the numerical traces are teaching examples. A heap is useful for repeatedly taking the largest or smallest item, such as a priority queue.

### What are max-heaps and min-heaps?

Think of a heap as a tree of numbers. A valid **binary heap** must obey **both** rules:

1. **Shape:** it is a complete binary tree. Every level is full except possibly the last, and the last level is filled from left to right with no gaps.
2. **Order:** every parent is ordered relative to its immediate children. Which direction depends on the type.

| | Max-heap | Min-heap |
|---|---|---|
| Parent and child | Parent `>=` each existing child | Parent `<=` each existing child |
| Root | A largest value | A smallest value |
| Remove root | Remove maximum | Remove minimum |
| Sift down | Choose the larger child | Choose the smaller child |

Equal values are allowed. A value is at least as large as **all** its descendants in a max-heap, because the parent-child rule also applies on every step down the path. In a min-heap the direction is reversed. The order rule says nothing about whether the left child is larger than the right child.

```text
Max-heap:                   Min-heap:
        9                           1
      /   \                       /   \
     7     8                     3     2
    / \   /                     / \   /
   2   5 3                     7   5 4
Array: [9, 7, 8, 2, 5, 3]  Array: [1, 3, 2, 7, 5, 4]
```

In the max-heap, 9 is at least both 7 and 8; 7 is at least 2 and 5; 8 is at least 3. In the min-heap, 1 is at most 3 and 2, and so on. Both trees are complete: 3 and 4 respectively are left children in the last level; there is no gap before them.

**Heap is not a sorted array or a BST.** `[9, 7, 8, 2, 5, 3]` is a valid max-heap although 7 is smaller than the next array value 8. It is not a BST: the right child 8 is smaller than root 9. A max-heap gives its maximum at the root in O(1), but finding a minimum can require scanning the leaves, O(n) worst case. A min-heap has the opposite guarantee. Different valid heap layouts can contain the same values.

**Cantonese:** max-heap 是「每個父節點都不小於子節點」；min-heap 則相反。兩者都要滿足由左至右填滿的 complete tree 形狀。

### Shape, order and array indices

The **shape property** says the tree is complete: levels are full except possibly the last, filled left to right. The **max-heap property** says each parent is at least as large as its children. Both are required; neither means that the entire array is sorted.

For `[9, 7, 8, 2, 5, 3]`, index 0 is 9; its children are indices 1 and 2, values 7 and 8. The children of index 1 are indices 3 and 4, values 2 and 5. The value 3 at index 5 is the left child of 8. For zero-based arrays, `left = 2i + 1`, `right = 2i + 2`, `parent = floor((i - 1)/2)` for `i > 0`; ignore children beyond the heap size.

### Zero-based heap: find parents, children and leaves

**Zero-based** means the root is at index 0, not index 1. Store the complete tree in level order: read each level from left to right. Let `n` be the number of items in the **active heap**, which occupies indices `0` through `n - 1`.

| What to find for index `i` | Formula | Condition |
|---|---|---|
| Left child | `2i + 1` | Exists only if `2i + 1 < n`. |
| Right child | `2i + 2` | Exists only if `2i + 2 < n`. |
| Parent | `floor((i - 1)/2)` | Only for `i > 0`; the root has no parent. |
| Leaf | — | `i >= floor(n/2)` for a valid index. |
| Last internal node | `floor(n/2) - 1` | For `n >= 2`; none exists for 0 or 1 items. |

For `[9, 7, 8, 2, 5, 3]`, `n = 6`:

```text
Index:       0  1  2  3  4  5
Value:       9  7  8  2  5  3

                9 (0)
              /       \
          7 (1)       8 (2)
         /    \       /
      2 (3)  5 (4)  3 (5)
```

**Worked index questions:**

- Children of index 1: `2(1) + 1 = 3` and `2(1) + 2 = 4`, so their values are 2 and 5.
- Parent of index 5: `floor((5 - 1)/2) = 2`, whose value is 8.
- Index 2 has left child 5 but no right child: `2(2) + 2 = 6` is **not less than** `n = 6`.
- Leaves start at `floor(6/2) = 3`, so indices 3, 4 and 5 are leaves. The last parent is index 2.

Do not use the index formulas for a one-based heap without adjusting them. In Java, check `i > 0` before calculating a parent: `(-1) / 2` evaluates to 0 due to integer division toward zero, but the root still has no parent. For heapsort, do not treat the sorted suffix as part of the active heap.

**How to check an array:** its level-order representation already has the complete shape. For each index `i` from 1 to `n - 1`, compare the value with its parent; for a max-heap reject if `a[i] > a[(i - 1)/2]`, and reverse the inequality for a min-heap. `[9, 7, 8, 2, 5, 3]` passes the max-heap test. `[9, 7, 8, 2, 10, 3]` fails: index 4 contains 10, greater than its parent 7 at index 1. Checking takes O(n) time and O(1) extra space.

### Insert and remove: worked traces

**Insert 10** into `[9, 7, 8, 2, 5, 3]`:

1. Append 10 at index 6: `[9, 7, 8, 2, 5, 3, 10]`. Shape stays complete.
2. Compare with parent 8 at index 2; swap: `[9, 7, 10, 2, 5, 3, 8]`.
3. Compare with parent 9 at index 0; swap: `[10, 7, 9, 2, 5, 3, 8]`. Stop at root.

**Remove maximum** from the original `[9, 7, 8, 2, 5, 3]`: save 9, move last value 3 to the root and shrink to `[3, 7, 8, 2, 5]`. Compare its children 7 and 8; swap with the larger child 8: `[8, 7, 3, 2, 5]`. Index 2 has no child in the new heap. Choosing 7 instead would leave 8 above the wrong parent and violate heap order.

Both operations follow a single root-to-leaf path, so worst-case time is O(log n); peek at the root is O(1). A loop needs O(1) auxiliary space, while recursive sift-down can use O(log n) call-stack space.

### Min-heap operations and changing a key

Use the **same shape and indices**, but reverse the comparisons. Start with `[1, 3, 2, 7, 5, 4]`.

- **Insert 0:** append at index 6: `[1, 3, 2, 7, 5, 4, 0]`. Swap with parent 2 at index 2, then with parent 1 at index 0: `[0, 3, 1, 7, 5, 4, 2]`.
- **Remove minimum from the original:** save 1; put the last item 4 at the root and shrink to `[4, 3, 2, 7, 5]`. The smaller child is 2, so swap to get `[2, 3, 4, 7, 5]`. Return 1.

For an existing **max-heap**, if a known item's key increases, it may violate the relationship with its parent: sift it up. If its key decreases, it may violate the relationship with its children: sift it down. For a min-heap, increase can require down and decrease can require up. These repairs cost O(log n) when the item's index is already known; locating an arbitrary value first can cost O(n).

**Boundary cases:** on an empty heap there is no root to remove or peek; the method must report that condition according to its interface. On a one-item heap, removal returns that item and leaves an empty heap; there is no child to sift against. A fixed-capacity heap also needs a full-capacity policy.

### Build heap and heapsort

For `n >= 2`, the last internal node is `floor((n - 2)/2)`. Sift each internal node down from there to the root. Bottom-up construction is O(n): most nodes are near the bottom and can move only a little, so charging every node the full height O(log n) is a loose upper bound.

**Build example:** starting with `[3, 1, 4, 2]`, the last parent is index 1. Sift 1 down against its child 2 to obtain `[3, 2, 4, 1]`. Then sift root 3 against the larger child 4 to get `[4, 2, 3, 1]`. This is a valid max-heap even though the array is not fully sorted.

#### Bottom-up heap construction: complete worked example

**Question:** build a max-heap from `[4, 10, 3, 5, 1, 2, 8]` using bottom-up construction. What is the array after each call to sift down?

The array has `n = 7` items. Leaves start at `floor(7/2) = 3`: indices 3, 4, 5 and 6 are already one-node heaps. The last parent is `floor(7/2) - 1 = 2`. Process **indices 2, 1, 0**, not every value from left to right:

| Parent index | Action | Array after this sift |
|---:|---|---|
| Start | No repair yet | `[4, 10, 3, 5, 1, 2, 8]` |
| 2 | 3 has children 2 and 8; swap with 8. | `[4, 10, 8, 5, 1, 2, 3]` |
| 1 | 10 is already at least both 5 and 1; stop. | `[4, 10, 8, 5, 1, 2, 3]` |
| 0 | Swap 4 with larger child 10; then swap 4 with larger child 5. | `[10, 5, 8, 4, 1, 2, 3]` |

**Answer:** `[10, 5, 8, 4, 1, 2, 3]` is a valid max-heap. It is not the only possible valid arrangement, and it is not fully sorted. Using the lab's sift that tests each existing child against the current largest, these sifts use 2 + 2 + 4 = **8 value comparisons**. Different sift code or a different tie rule can change exact counts.

Why work upward? When processing an index, its child subtrees have already been repaired; the only potential violation is at that subtree's root. Sifting that root down makes the entire subtree a heap. By the time index 0 is repaired, the whole array is a heap. A single sift-down assumes its child subtrees already satisfy heap order; calling it on the root of an arbitrary unrepaired array is not generally enough.

The revised slides use this construction loop, where `down(a, i, n)` repairs the subtree within the active range:

```java
for (int i = a.length / 2 - 1; i >= 0; i--)
    down(a, i, a.length);
```

For an empty or one-item array, the initial index is `-1`, so the loop does nothing. The lab's heap-sort trace uses bottom-up construction; the provided [HeapSort.java](../code/lec10/comp2011/lec10/HeapSort.java) instead builds by repeated insertion and sifting up. Both can yield valid heaps, but their intermediate arrays and construction costs can differ.

#### Why bottom-up build is Θ(n), not Θ(n log n)

A single root sift can move O(log n) levels, but **most nodes are close to the leaves** and cannot move that far. The slides bound the number of nodes that can move down at least `h` levels by `floor(n / 2^h)`. Summing the possible downward steps over all `h >= 1` gives less than `n/2 + n/4 + n/8 + ... < n`. Each sift also has constant starting overhead, and there are O(n) calls. Therefore bottom-up construction takes **Θ(n)** time. This does not imply the complete heapsort is linear.

By contrast, building a heap by inserting `n` items one at a time has O(n log n) worst-case construction time; each item may travel up a path. Both methods have a linear best case on all-equal input when comparisons stop on equality, but their construction methods are different.

After building a max-heap, swap its root with the last heap element; the maximum is now at the end. Decrease heap size and sift the new root down. Repeat. The suffix is sorted and is **outside** the heap. Building costs O(n), and at most `n - 1` repairs cost O(log n) each, so worst-case time is O(n log n). The lab's equal-key early-stopping implementation can have Θ(n) best-case time; ordinary in-place heapsort is unstable.

#### Heapsort: keep heap and sorted suffix separate

For the max-heap `[4, 2, 3, 1]`, use `|` to separate the active heap from the sorted suffix:

| Step | After root/end swap and heap repair | Heap size |
|---|---|---:|
| Start | `[4, 2, 3, 1]` | 4 |
| Extract 4 | `[3, 2, 1 | 4]` | 3 |
| Extract 3 | `[2, 1 | 3, 4]` | 2 |
| Extract 2 | `[1 | 2, 3, 4]` | 1 |

At each step, the left portion is a max-heap, the right portion is sorted, and every value on the left is no greater than any value on the right. The final result is `[1, 2, 3, 4]`. The last remaining value needs no extraction. This is **in-place heapsort** when the same array holds the heap and sorted suffix. Building a separate heap and repeatedly removing the maximum is a related heap-based sort but uses additional heap storage.

**Stability example from the revised slides:** let `2A` and `2B` have equal numeric keys but be distinguishable records. Start with max-heap `[2A, 2B, 1]`. Swap root and last: `[1, 2B | 2A]`; repair to `[2B, 1 | 2A]`; extract 2B: `[1 | 2B, 2A]`. The equal records have reversed order, so ordinary heapsort is not stable.

| Operation | Worst-case time | Notes |
|---|---|---|
| Peek max/min | O(1) | Nonempty heap; extreme is at root. |
| Insert | O(log n) | Sift up; a resizing array may occasionally copy. |
| Remove root | O(log n) | Sift down; choose the appropriate child. |
| Build bottom-up | Θ(n) | Sift internal nodes from last parent to root. |
| Build by repeated insertion | O(n log n) | Worst case; different construction method. |
| Heapsort | O(n log n) | Worst case; iterative repair uses O(1) auxiliary space. |

**Exam checklist:** write the current heap size, distinguish the heap from the sorted suffix, select the larger child for a max-heap, and use the index convention stated in the question.

## 11. Heap applications

A priority queue can be built with a heap when repeated access to an extreme value is needed. The Java standard `PriorityQueue` is a min-priority queue by default; a comparator can change its order.

- **Top k largest values:** maintain a min-heap of at most `k` values. If the next value exceeds the minimum, replace that minimum. Time O(n log(k + 1)), with O(k) heap space for `1 <= k <= n`; decide how ties are handled.
- **Merge k sorted arrays:** keep the next unconsumed item from each nonempty array in a min-heap. Remove the minimum and insert the next item from the same array. For `N` total items, heap work is O(N log(k + 1)), plus examining the inputs and initialization.
- Selection and sorting solve related but different problems. Sorting everything can be unnecessary when only a few extremes are required.

### Top k: why use a min-heap for the largest values?

To keep the largest `k`, the easiest retained value to discard must be visible. A min-heap puts the **smallest among the current winners** at its root. If a new value is no larger, it cannot improve the chosen `k`; if larger, replace the root and repair the heap.

**Example:** retain the largest 3 of `[5, 1, 8, 3, 9, 2]`. After the first three, the min-heap contains `{1, 5, 8}` with root 1. Compare 3 to 1 and replace 1: `{3, 5, 8}`. Compare 9 to 3 and replace 3: `{5, 8, 9}`. Compare 2 to 5; discard 2. Answer: 5, 8, 9; the heap's internal array is not necessarily sorted.

For `1 <= k <= n`, processing takes O(n log(k + 1)) time and O(k) heap space, including the `k = 1` case. If output must be sorted, sorting the retained items adds up to O(k log k). For `k = 0`, return an empty result; define behavior for `k > n` and ties according to the question.

### Merge sorted lists with a min-heap

For `[1, 4, 7]`, `[2, 5]`, and `[3, 6]`, put each first item in a min-heap with its list identity. Remove 1, output it, then insert 4 from the same list. Next remove 2 and insert 5; then 3 and insert 6. Continue until the heap is empty: `1, 2, 3, 4, 5, 6, 7`.

The heap holds at most one current item per list, so its root is the smallest among all remaining items. Let `N` be the total number of items and `k` the number of input lists. Heap work is O(N log(k + 1)), plus examining the `k` lists and initialization; auxiliary heap space is O(k), excluding output. The `+ 1` formulation covers `k = 1` without suggesting zero work.

### Finding the kth smallest without sorting everything

**Quickselect** partitions around a pivot as quicksort does, but continues only in the side containing the desired rank. With zero-based rank `r`, if pivot index is `q`, return it when `r == q`; otherwise continue left if `r < q` or right if `r > q`. The selection problem asks for a value or occurrence, not necessarily a sorted prefix.

For `[7, 2, 5, 1, 4]`, the 3rd smallest has zero-based rank 2. If a partition places pivot 4 at index 2, the answer is 4 without sorting either side. Good partitions give Θ(n) total work by `n + n/2 + n/4 + ...`; repeatedly extreme pivots can lead to Θ(n²). Average O(n) requires an appropriate randomized-pivot or input-distribution assumption.

Using the lab's last-pivot Lomuto rule on that example, partition produces `[2, 1, 4, 7, 5]`: 4 is at rank 2, so stop. In contrast, if the desired rank were 0, continue only in `[2, 1]`. If the question asks for the first 3 values **sorted**, finding rank 2 alone does not sort them.

**Exam checklist:** distinguish kth smallest from k largest items; specify whether ranks start at 0 or 1 and how duplicate occurrences count. A priority queue does not provide globally sorted iteration.

## 12. Hashing

A hash table maps a key to an array slot using a hash function. Different keys can map to the same slot: this is a **collision**, not necessarily an error. A good hash function spreads the keys; hashing does not promise collision-free or worst-case constant-time operations.

Let `n` be the number of stored keys and `m` the number of slots. The **load factor** is `α = n / m`.

- **Separate chaining:** each slot owns a list (or another collection) of keys. Multiple keys may share a slot; α can exceed 1.
- **Open addressing:** keys occupy table slots. Linear probing tests consecutive slots, wrapping around. A table must retain a free slot or detect a full probe cycle.
- For deletion in open addressing, use a **tombstone** rather than treating the deleted slot as never used. Otherwise a search might stop before reaching a key displaced by a collision.
- Quadratic probing may not visit every slot, depending on the table size and probe rule. Double hashing uses a second hash to choose the step; the step and table size must permit the desired coverage.
- Under suitable hashing and load assumptions, lookup, insertion and deletion are expected O(1); worst case can be O(n). Resizing and rehashing have a cost.

**Example:** with 11 slots, `h(k) = k mod 11`, insert 7, 18, 29. All hash to 7. Linear probing places them at slots 7, 8, 9. To search 29, follow the same probe sequence. For negative Java keys, `Math.floorMod(k, 11)` produces a nonnegative slot.

**Applications:** membership and duplicates, counts with a map, grouping, and set disjointness. A hash set alone does not preserve input order unless the chosen implementation explicitly does so.

### How a hash table finds a key

Think of the hash function as selecting a **starting bucket**, not proving a key is unique. For a table of `m` slots, `h(k)` must be a valid index in `0..m-1`. After finding the bucket or probe position, compare actual keys for equality: two different keys can share a hash. In Java, equal objects used as keys must have consistent `equals` and `hashCode`.

With `m = 5` and `h(k) = k mod 5` for nonnegative integers, 7, 12 and 17 all start at slot 2. Their shared hash is a **collision**. The load factor `α = n/m` measures stored keys per slot: with 3 keys and 5 slots, `α = 3/5 = 0.6`. In chaining α may exceed 1; in ordinary open addressing, at most one live key occupies each slot.

### Separate chaining versus linear probing

**Chaining:** slot 2 holds a chain such as `7 -> 12 -> 17`. To search 17, inspect that bucket and compare along the chain until the key is found or the chain ends. With good distribution, expected lookup is O(1 + α); a single long chain can require Θ(n). Deleting 12 unlinks it without changing where 17 is stored.

**Linear probing:** test `h(k), (h(k)+1) % m, (h(k)+2) % m, ...`:

| Insert | Starting slot | Probe and placement |
|---|---:|---|
| 7 | 2 | 2 empty, place 7 |
| 12 | 2 | 2 occupied, place at 3 |
| 17 | 2 | 2 and 3 occupied, place at 4 |

Searching 17 checks slots 2, 3, 4. Searching 22 checks 2, 3, 4, then wraps to 0; if 0 was never occupied, the search stops as absent. The occupied run is a **cluster**; long clusters increase probe work.

### Deletion, probing, and cost

Suppose 12 is removed from slot 3. If slot 3 becomes “never used,” a search for 17 could stop there and incorrectly report absent. Mark slot 3 **deleted** (a tombstone): search continues past it. During insertion, a tombstone may be reused, but when duplicates are not allowed, continue searching as required to ensure the key is not already later in the probe sequence. A full table or a probe sequence that does not cover every slot must be detected to avoid an infinite loop.

Quadratic probing changes the probe offsets according to a quadratic rule; it does not necessarily visit all slots. Double hashing uses `(h(k) + i * step(k)) % m`, for `i = 0, 1, ...`; a step relatively prime to `m` visits every slot. For example, with `m = 5`, starting at 2 and step 2 gives 2, 4, 1, 3, 0.

**Load-factor question:** if a table has 11 slots and contains 7 live keys, `α = 7/11 ≈ 0.636`. Tombstones are not live keys, but they still affect the length of probe sequences. A high load factor does not identify any particular key's slot; use the stated hash function and collision rule for that.

Under suitable hashing and load assumptions, operations have expected O(1) time; in a bad collision pattern they can take O(n). Resizing requires rehashing entries into a new table, so one resize can take Θ(n), even when amortized insertion is expected O(1). Do not confuse expected, amortized and worst-case bounds.

**Cantonese:** 碰撞即兩個不同 key 去同一個位置；刪除 open addressing 的資料時，不能隨便把位置當成「從未用過」。

**Exam checklist:** write table size and hash function, show every probe including wraparound, calculate α, and specify whether deleted slots are tombstones.

**Revision note:** The remaining course topics were expanded with worked traces, running-time reasoning, boundary cases and exam checklists.

## Quick comparison

| Operation / method | Time | Important condition |
|---|---:|---|
| Array index | O(1) | Valid index |
| Linked-list search | O(n) | Must follow links |
| Linear search | O(n) | No ordering needed |
| Binary search | O(log n) | Sorted, random-access array |
| Stack push/pop, queue enqueue/dequeue | O(1) | Suitable implementation; resizable array push is amortized |
| BST search/insert | O(h) | Worst O(n); balanced height O(log n) |
| Heap insert/remove extreme | O(log n) | Complete heap with order property |
| Hash-table lookup | Expected O(1) | Suitable hashing/load assumptions; worst O(n) |
| Bubble, insertion, selection | O(n²) worst | Bubble and insertion may be O(n) on sorted input |
| Merge sort | Θ(n log n) | Standard merge, O(n) extra array space |
| Quicksort | O(n log n) average; O(n²) worst | Depends on partition behavior |
| Heap sort | O(n log n) | Standard in-place heap implementation |

`n` is the number of items, `h` is tree height, and `k` is the number of selected items or input runs where stated. O(1) amortized means occasional expensive resizing is averaged over a sequence of operations; it is not a guarantee that every individual operation is constant-time.
