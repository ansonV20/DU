# Tutorial study guide

Nine tutorials · short notes · playable examples.

- Press **Play** or **Next step** to follow the logic.
- The examples are generated unless labeled “tutorial example”.
- Source links use PDF page numbers.
- For more depth: [detailed tutorial notes — Markdown source](./tutorials.md).

## Lab 2: sorting and measuring time

**Source:** [lab2-1.pdf](../tut/lab2-1.pdf), pages 2–16.

### Three sorting rules

| Sort | Action | After one pass |
|---|---|---|
| Selection | Find the smallest remaining value; swap it forward. | One more value is fixed on the left. |
| Insertion | Insert the next value into the sorted prefix. | The sorted prefix grows by one. |
| Bubble | Swap neighboring values that are out of order. | The largest remaining value reaches the right. |

- **Comparison** = check two values. **Swap** = exchange two values.
- **Bubble:** `[4,2,3,1] → [2,3,1,4] → [2,1,3,4] → [1,2,3,4]`.
- **Insertion:** `[4,2,3] → [2,4,3] → [2,3,4]`.
- **Selection:** `[4,2,3,1] → [1,2,3,4]`; later scans still run.

**Early stop:** no swaps in a bubble pass → the array is sorted. For `n ≥ 2`, sorted input then takes Θ(n); worst case is Θ(n²).

**Timing:** repeat runs with sorted, reversed and random arrays. Computer workload affects elapsed time; it does not change the algorithm's operation count.

**Next:** [merge sort](#lab-7-bottom-up-merge-sort) joins sorted runs.

## Lab 3: recursion, binary search, GCD and Hanoi

**Source:** [Lab3_Recursion-1.pdf](../tut/Lab3_Recursion-1.pdf), pages 2–9.

### Recursion = smaller problem + stopping rule

`factorial(3) → 3 × factorial(2) → 3 × 2 × factorial(1) → 6`

- **Base case:** stop at `factorial(1) = 1`.
- **Recursive step:** solve a smaller problem.
- Use nonnegative inputs for factorial; Java `long` can overflow.

### Binary search

Input must be sorted. Check the middle; keep only the possible half.

`[2, 4, 7, 9, 12]`, find `9`: check `7` → keep right → find `9`.

If the search range becomes empty, the key is absent. Time: O(log n).

### GCD and Hanoi

- **GCD** = greatest common divisor. Replace `(a, b)` by `(b, a % b)` until `b = 0`.
- `gcd(48,18) → gcd(18,12) → gcd(12,6) → gcd(6,0) = 6`.
- Why? The common divisors do not change when using the remainder.
- **Hanoi:** move `n−1` disks aside → move largest → move `n−1` disks onto it.
- Never put a larger disk on a smaller one. Moves: `2ⁿ − 1`.
- [Watch the tutorial's Hanoi visualization](https://www.youtube.com/watch?v=rf6uf3jNjbo) — external YouTube video; internet required.

**Next:** [AVL height](#lab-10-checking-bsts-and-avl-trees) combines recursive child results.

## Lab 4: a linked list inside an array

**Sources:** [lab4-listOnArray.pdf](../tut/lab4-listOnArray.pdf), pages 3–17; [ListOnArray.java](../tut/ListOnArray.java).

**Idea:** an array index acts like a pointer to the next node.

| Location | Meaning |
|---|---|
| `data[0]` | Active-list head index |
| `data[127]` | Free-list head index |
| `data[i]` | Value in node `i` |
| `data[i+1]` | Next node index; `0` means none |

- 63 usable nodes. A **value** may also be 0: only a zero **link** means “end”.
- Insert first: take one free node → link it before the active head.
- Remove first: unlink the head → return that node to the free list.
- Both front operations are O(1). Finding the last node takes O(n).
- Reverse by saving the next link, then turning each active link around.
- Empty removal and full insertion throw `IllegalStateException` in the skeleton.

**Rule:** each node belongs to exactly one chain: active **or** free.

**Next:** [doubly linked lists](#lab-5-sentinel-and-circular-doubly-linked-lists) use two directions.

## Lab 5: sentinel and circular doubly linked lists

**Sources:** [lab5dark.pdf](../tut/lab5dark.pdf), pages 2–9; [DListWithSentinels.java](../tut/DListWithSentinels.java); [CDList.java](../tut/CDList.java).

### Sentinels

- A sentinel is a dummy boundary node, not an item.
- Empty: `head ⇄ tail`.
- Insert 12: `head ⇄ 12 ⇄ tail`.
- Delete 12: join its previous and next neighbors in both directions.

**Java fragment:** insert node `x` between neighbors `a` and `b`.

```java
x.previous = a;
x.next = b;
a.next = x;
b.previous = x;
```

### Circular list

`12 ⇄ 99 ⇄ 37 ⇄ back to 12`

- `head.previous` is the last node; its `next` leads back to `head`.
- Empty: `head == null`. A single node points to itself in both directions.
- Stop traversal on returning to `head`, not at `null`.
- The slides also allow a sentinel-based circle; that has different empty rules.

**Next:** [array lists](#lab-4-a-linked-list-inside-an-array) also require correct links.

## Lab 6: median of two sorted arrays

**Source:** [Tutorial 6.pdf](../tut/Tutorial%206.pdf), pages 2–21.

**Goal:** find the middle value without merging the arrays.

### Choose the cuts

- `n`, `m` = array lengths; `k = floor((n + m + 1)/2)`.
- Take `x` values from A and `k − x` values from B.
- `l1`, `l2` = last values left of each cut; `r1`, `r2` = first values right of each cut.
- Legal `x`: `max(0, k − m)` to `min(n, k)`.
- Missing left/right boundary: use conceptual `−∞`/`+∞`.

| Check | Action |
|---|---|
| `l1 > r2` | Too many from A → move A's cut left. |
| `l2 > r1` | Too few from A → move A's cut right. |
| `l1 ≤ r2` and `l2 ≤ r1` | Valid cut: all left values ≤ all right values. |

### Read the answer

- Odd total: median = `max(l1, l2)`.
- Even total: median = `(max(l1,l2) + min(r1,r2)) / 2`.
- Tutorial example: left maximum 7, right minimum 8 → median **7.5**.
- Boundary example: `[]` and `[1,3,5]` → **3**. Two empty arrays have no median.
- Duplicates are allowed. Use `≤`, not `<`.
- Search the shorter array: O(log(min(n,m) + 1)), excluding input validation.

**Next:** [ordinary binary search](#lab-3-recursion-binary-search-gcd-and-hanoi) searches for a value; this searches for a cut.

## Lab 7: bottom-up merge sort

**Source:** [Lab7_Bottom_up_Mergesort.pdf](../tut/Lab7_Bottom_up_Mergesort.pdf), pages 2–27.

**Run** = a contiguous sorted part. One value is already a run.

`width 1 → width 2 → width 4 → …` until the whole array is sorted.

### Merge two runs

`[2, 7] + [3, 6] → [2, 3, 6, 7]`

1. Compare the two front values; copy the smaller one to `temp`.
2. Move that run's read pointer; repeat.
3. Copy the remaining values, then copy `temp` back.
4. On equal keys, take the left first to keep the merge stable.

**Java:** tutorial loop structure; `merge` writes to `temp` and copies back.

```java
int n = a.length;
int[] temp = new int[n];
for (int width = 1; width < n; width *= 2) {
    for (int left = 0; left < n - width; left += 2 * width) {
        int mid = left + width;
        int right = Math.min(left + 2 * width, n);
        merge(a, temp, left, mid, right);
    }
}
```

- Ranges are `[left, mid)` and `[mid, right)`: the right end is excluded.
- `min` handles a short tail. An unpaired run stays where it is.
- Each pass joins sorted runs → the next runs are sorted.
- Θ(n) work per pass × Θ(log n) passes = **Θ(n log n)** time; buffer = **Θ(n)** space.
- Empty or one-value array: no merge.

**Next:** [heap sort](#lab-11-heaps-and-heap-sort) sorts in place instead.

## Lab 9: binary search trees

**Source:** [lab9-searchtree-1.pdf](../tut/lab9-searchtree-1.pdf), pages 2–11.

**BST rule:** every key in the left subtree ≤ node < every key in the right subtree.

- This tutorial places duplicates on the left.
- Search: equal → found; smaller → left; larger → right; null → absent.
- Insert: follow the comparisons to a null link. Equal keys go left.
- Inorder: **left → node → right**. Output is nondecreasing.

**Tutorial example:** find 199: `214 → 83 → 115 → 199`.

**Missing key:** 336 follows `214 → 562 → 398 → null`; insert it as 398's left child.

**Cost:** O(h + 1), where `h` is height in edges. A chain can take O(n).

**Next:** [AVL checks](#lab-10-checking-bsts-and-avl-trees) also require balance.

## Lab 10: checking BSTs and AVL trees

**Source:** [lab10-avltree.pdf](../tut/lab10-avltree.pdf), pages 2–11.

**Assumptions:** distinct `int` keys; finite tree without cycles or shared nodes.

### Height

| Tree | Height |
|---|---:|
| Empty | −1 |
| One node | 0 |
| Chain of four nodes | 3 |

**Java:** use the tutorial's edge-counting convention.

```java
static int height(Node node) {
    if (node == null) return -1;
    return 1 + Math.max(height(node.leftChild), height(node.rightChild));
}
```

### BST and AVL checks

- **BST:** pass strict lower and upper bounds down to every descendant.
- Checking only parents and children misses ancestor violations.
- Use `long` bounds or absent bounds so extreme `int` keys remain valid.
- **AVL:** a BST whose child heights differ by at most 1 at **every** node.
- Postorder: obtain child heights → reject imbalance → return current height.
- Empty tree is valid. `10 → 5 → 2` is a BST but not AVL: `|1 − (−1)| = 2`.
- Both checks can take O(n). Recomputing heights at every node of a chain can take Θ(n²).

**Important:** [Lab 9](#lab-9-binary-search-trees) allows duplicates on the left; this lab assumes distinct keys.

## Lab 11: heaps and heap sort

**Source:** [lab11-heapsort.pdf](../tut/lab11-heapsort.pdf), pages 2–40.

**Max-heap:** complete tree; each parent ≥ its children. The root is a maximum.

### Array indices

| For zero-based index `i` | Index |
|---|---|
| Left child | `2i + 1` |
| Right child | `2i + 2` |
| Parent, if `i > 0` | `floor((i − 1)/2)` |

A child exists only when its index is less than heap size `n`.

**Slide correction:** no left child if `2i + 1 ≥ n`. PDF page 2's “no child” inequality is off by one.

### Operations

1. **Insert:** append → swap upward while larger than parent.
2. **Remove maximum:** move last value to root → shrink → swap downward with larger child.
3. **Heap sort:** swap root to the end → shrink heap → repair → repeat.

`[4,2,3,1] → [3,2,1 | 4] → [2,1 | 3,4] → [1 | 2,3,4]`

The bar separates the active heap from its sorted suffix. A one-item heap needs no repair.

- Insert/remove: O(log n) worst case.
- Build by repeated insertion: O(n log n) worst case; bottom-up build: O(n).
- Heap sort: O(n log n) worst case; O(1) auxiliary space for iterative repair.
- Unlike [merge sort](#lab-7-bottom-up-merge-sort), it is generally unstable.
