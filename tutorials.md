# Tutorial study guide

These notes cover the nine tutorial PDFs and three Java exercise files in `tut/`. Start with the idea, then follow the worked examples and the interactive steps on this page. Examples marked **generated** are teaching examples, not claims about the slides. The tutorial files contain exercises, not a confirmed exam syllabus.

The original PDF links below use actual PDF page numbers, which can differ from the printed slide numbers. The Java files contain TODOs; their method contracts are useful for learning, but the incomplete methods do not yet implement the operations. See also the [interactive study lab](./index.html) and [course notes](./notes.html).

## Lab 2: sorting and measuring time

**Source:** [lab2-1.pdf](../tut/lab2-1.pdf), PDF pages 2–16.

Sorting puts items in order. Imagine arranging numbered cards: there are different rules for choosing which cards to compare and move. The tutorial illustrates selection, insertion and bubble sort, then asks you to write and time them. A **comparison** checks values; a **swap** moves two values. Counting one is not the same as counting the other.

### Three ways to sort

- **Selection:** find the smallest value in the unsorted suffix and swap it into the next position. After each pass the prefix is settled. On `[4, 2, 3, 1]`, the first minimum is 1, so swapping gives `[1, 2, 3, 4]`. The remaining scans still happen. The usual algorithm makes `n(n − 1)/2` comparisons.
- **Insertion:** keep the prefix sorted. Take the next value and move larger prefix values right until there is room. For `[4, 2, 3]`, insert 2 to get `[2, 4, 3]`, then insert 3 to get `[2, 3, 4]`. An already sorted input needs no shifts; reverse order needs many.
- **Bubble:** compare neighbors and swap when the left value is greater. One left-to-right pass moves the largest remaining value to the right end. On `[4, 2, 3, 1]`, the first pass gives `[2, 3, 1, 4]`; the second gives `[2, 1, 3, 4]`; the third gives `[1, 2, 3, 4]`.

**Why can bubble stop early?** Reset `swapped` to false at the start of each pass; set it true whenever a swap occurs. If a whole pass has no swaps, every adjacent pair examined is ordered and the remaining suffix was already settled. With this flag, sorted input takes Θ(n) time for `n ≥ 2`; without it, the standard fixed-pass version still does Θ(n²) comparisons. Selection and insertion have Θ(n²) worst-case time. Insertion has Θ(n) best-case time for a standard implementation.

**Measuring:** the tutorial asks for increasing, decreasing and random arrays at growing sizes, with and without the bubble flag. Use the same input for each comparison, repeat runs, and distinguish elapsed time from comparison counts. Other work on a computer can change measured time; one run is not proof of an asymptotic bound. Large quadratic experiments can take a long time.

**Related:** [bottom-up merge sort](#lab-7-bottom-up-merge-sort) merges ordered runs instead of repeatedly exchanging neighbors. Try the lab's bubble, insertion and selection traces from the [main lab](./index.html).

## Lab 3: recursion, binary search, GCD and Hanoi

**Source:** [Lab3_Recursion-1.pdf](../tut/Lab3_Recursion-1.pdf), PDF pages 2–9. Pages 2, 3 and 5 are image-based; their diagrams were inspected visually.

A recursive method solves a smaller version of the same problem. Each call waits for its smaller call to return, like stacking notes and then reading them backwards. A **base case** stops the chain. For example, `factorial(3)` calls `factorial(2)`, then `factorial(1)` returns 1; the waiting calls return 2 and then 6. The usual factorial domain is nonnegative integers; the slide's `a <= 1` alone does not reject negative inputs, and Java `long` eventually overflows.

### Binary search

The input must be sorted. Keep inclusive bounds `l` and `h`. If `l > h`, return not found. Otherwise use `m = l + (h − l) / 2`; compare the key to `a[m]` and recurse on the appropriate half. On `[2, 4, 7, 9, 12]`, searching for 9 checks 7, then 9. Searching for 5 ends with an empty interval. Each step discards approximately half the candidates: O(log n) time, and O(log n) recursive stack space. Iteration can use O(1) extra space.

### Greatest common divisor

The GCD is the largest positive integer dividing both numbers. Euclid's rule is `gcd(a, b) = gcd(b, a % b)` until `b = 0`. Why? Any common divisor of `a` and `b` also divides their remainder, and vice versa. The slide's example: `(48, 18) → (18, 12) → (12, 6) → (6, 0)`, so the GCD is 6. Its exercise `gcd(162, 216)` is 54; `gcd(2021, 2494)` is 43. For `(0, 0)` there is no largest positive common divisor; implementations often choose a convention instead. In Java, `Math.abs(Integer.MIN_VALUE)` remains negative because its positive magnitude does not fit in an `int`.

### Tower of Hanoi

Move `n` disks from source A to destination C using B, never placing a larger disk on a smaller one. First move `n − 1` from A to B, then move the largest from A to C, then move `n − 1` from B to C. For three disks the seven moves are `A→C, A→B, C→B, A→C, B→A, B→C, A→C`. With `T(0) = 0`, `T(n) = 2T(n − 1) + 1 = 2ⁿ − 1` moves. The tutorial recommends [Towers of Hanoi: A Complete Recursive Visualization](https://www.youtube.com/watch?v=rf6uf3jNjbo) (external video; internet required).

**Related:** recursion's base case and combining results are also essential for [tree height and AVL validation](#lab-10-checking-bsts-and-avl-trees).

## Lab 4: a linked list inside an array

**Sources:** [lab4-listOnArray.pdf](../tut/lab4-listOnArray.pdf), PDF pages 3–17; [ListOnArray.java](../tut/ListOnArray.java).

An array can act like a row of numbered lockers. Instead of storing a Java object reference, a node stores the array index of the next node. The active list and the free list share the array but must never share a node. **Free** means the locker can be reused; it does not mean the stored value is zero.

### Layout and operations

In the supplied Java skeleton, `data[0]` stores the active head, `data[127]` stores the free-list head, and an odd index `i` starts a node: `data[i]` is its value and `data[i + 1]` is its next index. Link `0` means no next node. There are 63 usable nodes. All integer **values**, including 0 and −1, are allowed because the special 0 applies to links, not values.

1. **Initialize:** active head = 0; free links are `1 → 3 → 5 → … → 125 → 0`. Linking all free nodes takes Θ(capacity).
2. **Insert first:** check for a full list; save the free head `p`; advance free head to `data[p+1]`; write the value at `p`; set `data[p+1]` to the old active head; set active head to `p`. Each step is O(1).
3. **Remove first:** check for empty; save the active head and its value; advance the active head; set the removed node's link to the old free head; make the removed node the new free head. Return the saved value. This is O(1).
4. **Insert/remove last:** without a tail pointer, walk from the active head; these are O(n), including handling the empty/singleton cases.
5. **Reverse:** keep `previous`, `current` and saved `next`; redirect each active link toward `previous`, then advance. Update the head at the end. This is O(n) time and O(1) extra space; do not touch the free list.

**Generated example:** with free `1→3→5→0` and empty active list, inserting 75 then 99 at the front gives active `3(99)→1(75)→0` and free `5→0`. Removing 99 gives active `1(75)→0` and free `3→5→0`. The removed position can be used again.

**Check boundaries:** an empty list cannot be removed from; a full list cannot accept an insertion. The skeleton throws `IllegalStateException` for these operations. The two chains must be disjoint and every usable node must occur in exactly one. Do not lose the old next link before saving it. The PDF asks for the same free-list idea; the precise constants and exception contract above are from the supplied Java file.

**Related:** [sentinels and circular lists](#lab-5-sentinel-and-circular-doubly-linked-lists) use actual node references rather than array indices.

## Lab 5: sentinel and circular doubly linked lists

**Sources:** [lab5dark.pdf](../tut/lab5dark.pdf), PDF pages 2–9; [DListWithSentinels.java](../tut/DListWithSentinels.java); [CDList.java](../tut/CDList.java).

A doubly linked node has both `previous` and `next`. A **sentinel** is a dummy node that marks a boundary but is not a list element. It makes the same linking rule work even when no real elements exist. In the provided sentinel skeleton, an empty list is `head ⇄ tail`: `head.next == tail` and `tail.previous == head`.

### Linking and unlinking

To insert new node `x` between neighbors `a` and `b`, set `x.previous = a`, `x.next = b`, `a.next = x`, and `b.previous = x`. For example, inserting 12 into an empty list changes `head ⇄ tail` to `head ⇄ 12 ⇄ tail`. To delete a real node `x`, save its value and connect `x.previous.next` to `x.next`, and `x.next.previous` to `x.previous`. For a known real node this is O(1); finding a node can take O(n).

The tutorial also asks for merging two sentinel lists and recursively reversing one. For a merge by concatenation, connect the first list's last real node to the second list's first real node and repair both end sentinels, handling empty inputs and avoiding shared ownership. If “merge” means merging *sorted* lists, compare their current elements instead; the PDF does not specify which meaning. Reversing swaps the direction of each node's links and must also restore correct sentinel roles; be explicit about whether sentinel references themselves change.

### Circular version

The supplied circular skeleton has no sentinel: an empty list has `head == null`; a singleton's `next` and `previous` point to itself. For a nonempty list, `head.previous` is the last node and the last node's `next` is `head`. In `12 ⇄ 99 ⇄ 37 ⇄ (back to 12)`, traversal must stop when it returns to `head`, not when it reaches null. Inserting into an empty list and removing the sole node need special handling. The PDF also permits a different design with one sentinel; do not mix the two designs' empty-list rules.

**Related:** compare with the index-based [free-list representation](#lab-4-a-linked-list-inside-an-array); try circular operations in the [main lab](./index.html).

## Lab 6: median of two sorted arrays

**Source:** [Tutorial 6.pdf](../tut/Tutorial%206.pdf), PDF pages 2–21.

The median is the middle value after combining the numbers in order; for an even total, average the two middle values. We can find it without physically merging the arrays. The essential idea is to cut each sorted array into a left and right part so that the combined left side has the correct number of elements and no left value is greater than a right value.

### Partition method

Let array lengths be `n` and `m`, and `k = floor((n + m + 1)/2)`. Take `x` elements from A and `k − x` from B. For zero-based arrays, `l1 = A[x−1]`, `r1 = A[x]`, `l2 = B[k−x−1]`, `r2 = B[k−x]`, when those indices exist. At an empty left edge use conceptual `−∞`; at an empty right edge use `+∞`. These are boundary markers, not actual inserted values.

Search only legal cuts: `max(0, k − m) ≤ x ≤ min(n, k)`. A cut is valid if `l1 ≤ r2` **and** `l2 ≤ r1`. Each array is internally sorted, so these two cross-checks ensure all left values are no greater than all right values. If `l1 > r2`, reduce `x`; if `l2 > r1`, increase `x`. Binary search uses the fact that increasing `x` moves A's cut right and B's cut left.

**Tutorial example:** A = `[2, 8, 9, 15]`, B = `[1, 3, 4, 7, 10, 12]`. Total = 10, `k = 5`. At `x = 2`, `l1 = 8`, `r2 = 7`: 8 > 7, so A contributed too many. At `x = 1`, B contributes 4: `l1 = 2, r1 = 8, l2 = 7, r2 = 10`. Both checks hold. The middle values are `max(2, 7) = 7` and `min(8, 10) = 8`, giving median **7.5**.

If the total is odd, the median is `max(l1, l2)`. For generated example A = `[]`, B = `[1, 3, 5]`, `x = 0`, `k = 2`: the median is 3. Both arrays empty have no median and must be rejected. Duplicates are allowed: use `≤`, not `<`. Choosing the shorter array gives O(log(min(n,m) + 1)) partition-search work; reading input or validating that it is sorted costs additional time. The slides' “upper half > median” wording is too strict when values repeat: equal values can appear on both sides.

**Related:** ordinary [binary search](#lab-3-recursion-binary-search-gcd-and-hanoi) searches for a value; here it searches for a valid *cut*.

## Lab 7: bottom-up merge sort

**Source:** [Lab7_Bottom_up_Mergesort.pdf](../tut/Lab7_Bottom_up_Mergesort.pdf), PDF pages 2–27.

A **run** is a contiguous sorted part of an array. A one-item run is already sorted. Bottom-up merge sort starts with these tiny runs and joins neighboring runs into larger sorted runs, without recursion. Each pass doubles the maximum run width: 1, 2, 4, and so on. The lecture's `merge` writes to one reusable temporary array and then copies only the merged range back.

### How one merge works

Merge `[2, 7]` and `[3, 6]`: compare their front values 2 and 3, write 2; compare 7 and 3, write 3; compare 7 and 6, write 6; the right run is empty, so append 7. The result is `[2, 3, 6, 7]`. The read pointers `i` and `j` advance only in the run chosen; the write pointer `k` advances after every write. If equal keys are taken from the left first, this merge is stable.

### The tutorial loops

`width` starts at 1 and doubles; `left` starts at 0 and increases by `2 * width`; `mid = left + width`; `right = min(left + 2 * width, n)`. Runs are half-open: `[left, mid)` and `[mid, right)`, so `right` is excluded. The tutorial loops only while `left < n − width`; an unpaired final run remains in `a`, already sorted. `min` keeps a short right run within the array.

**Tutorial example, length 7:** `[7, 2, 6, 3, 5, 1, 4]` becomes `[2, 7, 3, 6, 1, 5, 4]` after width 1; `[2, 3, 6, 7, 1, 4, 5]` after width 2; and `[1, 2, 3, 4, 5, 6, 7]` after width 4. At width 2, `left = 4`, `mid = 6`, `right = min(8, 7) = 7`. Empty and singleton arrays need no merge.

**Why it works:** before width `w`, each aligned run of at most `w` is sorted. This holds for `w = 1`. Merging neighboring sorted runs makes a sorted run of at most `2w`; an unpaired run remains sorted. When the width reaches or exceeds `n`, one run covers the array. Each pass does Θ(n) work and there are Θ(log n) passes for `n ≥ 2`: Θ(n log n) time and Θ(n) auxiliary space for the reusable buffer.

**Related:** contrast with recursive merge sort in the [main lab](./index.html); both use the same merging idea, but their order of creating runs differs.

## Lab 9: binary search trees

**Source:** [lab9-searchtree-1.pdf](../tut/lab9-searchtree-1.pdf), PDF pages 2–11.

A binary search tree (BST) is a tree where each node has at most two children, and the key ordering applies to the **whole** left and right subtrees, not only the immediate children. This tutorial's convention is **left ≤ node < right**, so equal keys are inserted on the left. Other implementations may choose a different consistent convention.

### Search, insert, traversal

Start at the root. If the key equals the current key, search succeeds. If smaller, go left; if larger, go right; reaching null means not found. Insert by following comparisons until a null child is found, taking the left branch on equality under this tutorial's rule. Inorder traversal visits left subtree, node, then right subtree, producing nondecreasing keys.

**Tutorial example:** searching 199 follows `214 → 83 → 115 → 199`. Searching for 336 follows `214 → 562 → 398 → null`, so inserting it places it as 398's left child. If 367 is inserted after 336, it follows that path and becomes 336's right child. In a one-node tree, searching for its root finishes immediately; a missing key eventually reaches null.

Time is O(h + 1), where `h` is height in edges: O(log n) for a balanced tree but O(n) in a chain. Inserting sorted values can produce a chain in an ordinary BST. **Cantonese:** 每次比較只決定去左或右；若樹變成一條長鏈，搜尋就可能要逐個看。

**Related:** [AVL validation](#lab-10-checking-bsts-and-avl-trees) checks both ordering and height balance; that tutorial separately assumes distinct keys.

## Lab 10: checking BSTs and AVL trees

**Source:** [lab10-avltree.pdf](../tut/lab10-avltree.pdf), PDF pages 2–11.

This lab asks you to inspect a tree, not rotate or modify it. It assumes distinct `int` keys and a finite tree without cycles or shared nodes. Height counts edges: an empty tree has height −1, a leaf height 0. An AVL tree is a BST whose left and right subtree heights differ by at most 1 **at every node**.

### Height

If the node is null, return −1; otherwise return `1 + max(height(left), height(right))`. A four-node chain has height 3, not 4. Each node is processed once: O(n) time, with O(h + 1) recursion stack. For the PDF page 5 tree, root 8 has left-subtree height 1 and right-subtree height 0, so its height is 2.

### Validate all BST bounds

Checking only each node against its immediate children is insufficient. In the tutorial's page 6, 15 sits in the left subtree of 10 even though 15 is greater than 10. Pass an allowed range down recursively: the left subtree inherits the ancestor's lower bound and gains the current key as an exclusive upper bound; the right inherits the upper bound and gains the current key as an exclusive lower bound. Null is valid. Use `long` bounds outside the `int` range or explicit absent bounds so `Integer.MIN_VALUE` and `Integer.MAX_VALUE` remain legal. This lab's bounds are strict because its keys are distinct.

### Validate AVL balance

First validate BST ordering. Then use postorder: get each child's height or an “unbalanced” result; propagate failure from either child; if their heights differ by more than 1, fail; otherwise return `1 + max(left, right)`. A separate linear BST pass plus a linear balance pass is still O(n). A naive method that recalculates height at every node of a chain does `n + (n−1) + … + 1 = Θ(n²)` work. The empty tree is both a BST and AVL.

**Generated contrast:** root 10 with left child 5 and right child 15 is AVL. A chain `10 → 5 → 2` is ordered but not AVL: at 10, subtree heights are 1 and −1, difference 2. A balanced-looking tree can still fail BST ordering, so check both requirements. Checking balance only at the root can miss a deeper violation.

**Related:** [Lab 9](#lab-9-binary-search-trees) allows duplicates on the left; this lab deliberately assumes distinct keys.

## Lab 11: heaps and heap sort

**Source:** [lab11-heapsort.pdf](../tut/lab11-heapsort.pdf), PDF pages 2–40.

A max-heap is a complete binary tree where every parent is at least as large as its children. **Complete** means levels are filled left to right with no gaps before the last item. It is not necessarily a fully sorted array. The root is a maximum because the parent rule holds along every path.

### Array and heap operations

With zero-based indices, left child of `i` is `2i + 1`, right child is `2i + 2`, and parent of `k > 0` is `floor((k − 1)/2)`. A child exists only if its index is strictly less than heap size `n`. **Correction to PDF page 2:** there is no left child when `2i + 1 ≥ n`; exactly one left child when `2i + 1 < n` and `2i + 2 ≥ n`. The slide's “no child” inequality is off by one.

To insert, append at the next complete-tree position, then **sift up** while the new value is greater than its parent. Generated example: `[9, 7, 8, 2, 5, 3]` plus 10 → `[9, 7, 8, 2, 5, 3, 10]` → `[9, 7, 10, 2, 5, 3, 8]` → `[10, 7, 9, 2, 5, 3, 8]`.

To remove the maximum, save the root, put the last active value at the root, shrink the heap, and **sift down** by swapping with the larger child when necessary. A one-element heap becomes empty without a sift. Insertion and removal take O(log n) worst-case time; construction by repeated insertion is O(n log n) worst-case. Bottom-up heap construction is a different method with O(n) worst-case build time.

### Sort in place

Build a max-heap. Swap its root with the last active element; this puts the maximum in its final position. Reduce the active heap size and sift the new root down. Repeat until the heap has at most one element. The suffix is sorted and is no longer part of the heap. For generated `[4, 1, 3, 2]`, one possible max-heap is `[4, 2, 3, 1]`; extract 4 and repair to get `[3, 2, 1 | 4]`, then `[2, 1 | 3, 4]`, then `[1 | 2, 3, 4]`.

Worst-case sorting time is O(n log n); iterative in-place heap sort uses O(1) auxiliary space, excluding the input array. It is generally unstable. Recursive sift-down instead uses stack space. The PDF shows construction by adding cards one by one, then extraction; do not confuse that construction with bottom-up heapify.

**Related:** try the synchronized tree and array in the [heap-sort lab](./index.html); compare with [merge sort](#lab-7-bottom-up-merge-sort), which normally uses a temporary array.
