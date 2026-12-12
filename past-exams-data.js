"use strict";

window.COMP2011_ALGORITHMS = [
  // ==================== EXAM CHEAT SHEET SUMMARY ====================
  {
    id: "exam-cheatsheet-summary",
    group: "EXAM CHEAT SHEET (必用套路總結)",
    lec: "考前必睇 · Coding + Solving Concepts",
    title: "考試必用 Coding Concepts 與 Solving Concepts 總整理",
    subtitle: "零 emoji、每個重點都附獨立 Code Box 同實際數字 Example，方便直接溫習！",
    time: "O(1) ~ O(n log n) 速查",
    space: "純 Array / Node (零 import)",
    story: "COMP2011 唔俾用任何 library，但只要記熟下面兩大類套路：(1) Coding Concepts（防負數、防溢位、哨兵數值、零 import 陣列模擬）同 (2) Solving Concepts（Sorting + Binary Search、Tree 兩種遞迴、Heap siftDown / Top-K / Two Heaps），90% 考試難題都可以直接套用！",
    logic: [
      {
        heading: "Coding Concept 1: 防負數取餘數 ((k % m) + m) % m",
        text: "喺 Java 入面，負數做 `%` 會出負數（例如 `-3 % 7 == -3`），直接用嚟做陣列 index 會 `ArrayIndexOutOfBoundsException`！先 `% m` 將範圍縮到 `(-m, m)`，加 `m` 變正數，再 `% m` 就會穩陣落喺 `[0, m - 1]`。",
        code: `int idx = ((k % m) + m) % m;`,
        example: "假設 m = 7, k = -10：\n(-10 % 7) = -3\n(-3 + 7) = 4\n4 % 7 = 4 -> 合法 index 4！"
      },
      {
        heading: "Coding Concept 2: 防溢位中點與平均值 (lo + (hi - lo) / 2 與 double 強轉)",
        text: "如果 `lo` 同 `hi` 好大，`(lo + hi)` 可能會爆 `int` 上限變負數；用 `lo + (hi - lo) / 2` 就永遠唔會溢位。計 Two Heaps 中位數 `(a + b) / 2.0` 亦一樣，要先轉 `(double)` 先加。",
        code: `int mid = lo + (hi - lo) / 2;\ndouble med = ((double) a + (double) b) / 2.0;`,
        example: "lo = 2_000_000_000, hi = 2_100_000_000：\n(lo + hi) 會溢位變負數！\nlo + (hi - lo) / 2 = 2_050_000_000（正確）。"
      },
      {
        heading: "Coding Concept 3: 樹邊界用 Long.MIN_VALUE / Long.MAX_VALUE",
        text: "做 `isBST` / `isAVLTree` / `isRedBlackTree` 時，節點嘅 `key` 係 `int`，佢自己有可能真係等於 `Integer.MIN_VALUE`。如果用 `int min = Integer.MIN_VALUE` 做起點，條件 `node.key <= min` 就會誤判！改用 `long` 邊界就完全安全。",
        code: `boolean checkBST(Node n, long min, long max) {\n    if (n == null) return true;\n    if (n.key <= min || n.key >= max) return false;\n    return checkBST(n.left, min, n.key) && checkBST(n.right, n.key, max);\n}`,
        example: "root.key = Integer.MIN_VALUE (-2147483648)：\n用 Long.MIN_VALUE (-9223372036854775808L) 時，\nroot.key > min 成立 -> 正確回傳 true！"
      },
      {
        heading: "Coding Concept 4: 負數奇數檢查 (x & 1) != 0 與 Prefix Sum +n Offset",
        text: "喺 Java 入面，`-3 % 2 == -1`，寫 `x % 2 == 1` 會漏咗負單數！用 `(x & 1) != 0` 檢查最尾一個 bit，正負單數都啱。另外，計 T/F 相等區間時 `sum` 可以係 `[-n, +n]`，開 `int[2 * n + 1]` 並用 `sum + n` 做 index 就唔會有負數 index。",
        code: `boolean isOdd = (x & 1) != 0;\nint[] first = new int[2 * n + 1]; // sum = 0 放喺 first[n]`,
        example: "x = -3: (-3 % 2) == -1 (!= 1)，但 (-3 & 1) == 1 (!= 0) -> true！\nn = 4, sum = -2 -> 存喺 first[-2 + 4] = first[2]。"
      },
      {
        heading: "Coding Concept 5: 零 import 陣列模擬 Stack 與 Queue",
        text: "考試唔准 import `Stack` 或 `Queue`。用固定大細陣列加指標就夠：",
        code: `// Array Stack (例如 nextGreater, postToPre, 括號配對)\nint[] stack = new int[n];\nint top = 0;\nstack[top++] = x;   // push\nint v = stack[--top]; // pop\n\n// Array Queue (例如 Level-Order Traversal)\nNode[] q = new Node[n];\nint head = 0, tail = 0;\nq[tail++] = root;   // enqueue\nNode cur = q[head++]; // dequeue`,
        example: "Stack 推入 10, 20 -> top=2 -> pop 出 20 (top=1)\nQueue 放入 4, 2, 6 -> head=0, tail=3 -> dequeue 先出 4 (head=1)"
      },
      {
        heading: "Solving Concept 1: Sorting + Binary Search / Two Pointers (O(n log n))",
        text: "當題目唔俾用 `HashMap` 又要求快過 `O(n^2)`（好似 `hashing.java` 同 `2026 Q4 split`），萬能解法係「先排序（用 Merge Sort 或 Heapsort）+ Binary Search / Two Pointers」。仲可以排 `order[]` index 陣列去保留原本位置！可以解決：Two Sum、搵對稱數對 `(x,y)/(y,x)`、搵距離 `<= k` 重複數、檢查兩個 Set 係咪 Disjoint、計出現次數（`upperBound - lowerBound`）。",
        code: `// 搵 target 出現次數 = upperBound - lowerBound\nint lowerBound(int[] a, int t) {\n    int lo = 0, hi = a.length;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] >= t) hi = mid;\n        else lo = mid + 1;\n    }\n    return lo;\n}`,
        example: "a = [10, 20, 20, 20, 30], t = 20\nlowerBound = 1, upperBound = 4 -> 出現 4 - 1 = 3 次。\n2026 Q4 split(a1, a2, s): Heapsort(a2) + 對每個 a1[i] binarySearch(a2, s - a1[i])。"
      },
      {
        heading: "Solving Concept 2: Tree Recursion 兩大必考套路",
        text: "第一種係 Top-Down 傳邊界：由上而下傳 `(min, max)`（如 `isBST`）。第二種係 Bottom-Up Postorder 回傳高度或哨兵 `-2`：今年考試講明「只俾分俾最優 worst-case 時間」，做 `isAVLTree` 或 `isRedBlackTree` 時千祈唔好喺每個點再呼叫 `height()`（會變 `Θ(n^2)`），要一次過回傳高度（`>= -1`）或者 `-2`（代表違規失敗）做到 `Θ(n)`！",
        code: `// Optimal Theta(n) AVL 檢查模板 (Lec 9 定義：null = -1, leaf = 0)\nint checkAVL(Node n, long min, long max) {\n    if (n == null) return -1;\n    if (n.key <= min || n.key >= max) return -2;\n    int lh = checkAVL(n.left, min, n.key);\n    if (lh == -2) return -2;\n    int rh = checkAVL(n.right, n.key, max);\n    if (rh == -2 || lh - rh > 1 || rh - lh > 1) return -2;\n    return (lh > rh ? lh : rh) + 1;\n}`,
        example: "鏈狀樹 10 -> 左 5 -> 左 2：\n2 回傳 0；5 左右高 (0, -1) 差 1 -> 回傳 1；\n10 左右高 (1, -1) 差 2 -> 即刻回傳 -2 (false)！"
      },
      {
        heading: "Solving Concept 3: Heap siftDown 邏輯、Top-K 反轉方向與 Two Heaps",
        text: "陣列 Heap 公式：老竇 `(i - 1) / 2`，左仔 `2 * i + 1`，右仔 `2 * i + 2`，最後非葉 `n / 2 - 1`。用 `while (true)` 寫 `siftDown` 可做到 `O(1)` extra space。Top-K 口訣：**搵最細 K 個 / 第 K 細 -> 用 size=K 嘅 Max-Heap**（門口放最肥嗰個，見到更細就踢走門口）；**搵最大 K 個 -> 用 size=K 嘅 Min-Heap**。Two Heaps (`MedianStream`) 就係左邊 `leftMax` 裝細嗰半、右邊 `rightMin` 裝大嗰半。",
        code: `void siftDownMax(int[] h, int size, int i) {\n    while (true) {\n        int big = i, l = 2 * i + 1, r = l + 1;\n        if (l < size && h[l] > h[big]) big = l;\n        if (r < size && h[r] > h[big]) big = r;\n        if (big == i) break;\n        int t = h[i]; h[i] = h[big]; h[big] = t;\n        i = big;\n    }\n}`,
        example: "搵 [5, 3, 8, 1, 2] 嘅第 3 細 (k=3)：\n建 Max-Heap [8, 3, 5] -> 1 < 8 換走 8 成 [5, 3, 1] -> 2 < 5 換走 5 成 [3, 2, 1]\n門口 heap[0] = 3 (第 3 細)！"
      },
      {
        heading: "Solving Concept 4: Linked List Dummy Node 與 Tail 陷阱",
        text: "重組或合併鏈表時，用 `dummy` 假頭或者分兩條鏈 (`oddH/oddT`, `evenH/evenT`) 可以避免處理「頭節點係 null」嘅麻煩。如果有 `tail` 指標，記住 `insertFirst`（空鏈時設 `tail = head`）、`removeFirst`（變空時設 `tail = null`）同駁埋兩條鏈後要 `tail.next = null`！",
        code: `Node dummy = new Node(0);\nNode tail = dummy;\n// ... 逐個駁落 tail.next = cur; tail = cur;\ntail.next = null; // 記得封尾！\nreturn dummy.next;`,
        example: "paritySort([3, 2, 4, 5])：\nodd 鏈: 3 -> 5，even 鏈: 2 -> 4\noddT.next = evenH; evenT.next = null;\n結果: 3 -> 5 -> 2 -> 4 -> null"
      }
    ],
    example: "【5 分鐘考前對照表】\n1. Optimal Θ(n) 檢查 AVL / Red-Black -> Postorder 回傳 height (>= -1) 或 -2 (失敗)\n2. O(n log k) 搵第 k 細 / 貧富差距 -> size=k 嘅 Max-Heap / Min-Heap\n3. O(log n) add + O(1) median -> Two Heaps (leftMax + rightMin)\n4. 唔准用 HashMap 做統計 / 配對 -> sortedIndices (Merge Sort) + Binary Search / Two Pointers\n5. O(n) 搵下一個更大 / 消相鄰重複 -> int[] stack + int top = 0",
    code: `// 總結：考試最常手寫嘅 3 個基礎 Helper (零 import)
private static int hashIndex(int k, int m) {
    return ((k % m) + m) % m;
}

private static void swap(int[] a, int i, int j) {
    int t = a[i]; a[i] = a[j]; a[j] = t;
}

private static int max(int a, int b) {
    return a > b ? a : b;
}`
  },
  {
    id: "sorting-stability-summary",
    group: "EXAM CHEAT SHEET (必用套路總結)",
    lec: "2023 Q2(a) · Sorting 穩定性",
    title: "各款 Sorting 穩定性總整理 (Stable vs Unstable 反例)",
    subtitle: "咩係 Stable？即係相同數值（例如 2a 同 2b）排完之後，2a 係咪仲企喺 2b 前面！",
    time: "考試概念必考",
    space: "無 emoji · 逐個對比",
    story: "Stable（穩定）嘅意思係：如果有兩個一樣大嘅數（我哋標記做 `2a` 同 `2b`，原本 `2a` 喺 `2b` 前面），排完序之後 `2a` 仲要企喺 `2b` 前面！Unstable（唔穩定）就係有機會將 `2b` 調咗去 `2a` 前面。注意：就算係 Unstable 嘅算法，喺某啲特殊輸入（例如 `[6a, 6b, 6c]` 全部一樣）都可能啱啱好冇調亂，但只要搵到**一個**調亂嘅反例，佢就係 Unstable！",
    logic: [
      {
        heading: "1. Bubble Sort — Stable（只要用 > ，唔好用 >=）",
        text: "只喺相鄰左邊嚴格大於右邊 (`a[j] > a[j + 1]`) 先交換，相等唔換，所以 `2a` 永遠唔會越過 `2b`。",
        example: "Stable: [2a, 2b, 1] -> [2a, 1, 2b] -> [1, 2a, 2b] (2a 仍在 2b 前)\nUnstable 寫法: 若錯寫 >= 會將 2a, 2b 互換變 [2b, 2a, 1]。"
      },
      {
        heading: "2. Insertion Sort — Stable（只要用 > ，唔好用 >=）",
        text: "新牌向左插入時，遇到 `a[j] == key` 就停低放喺佢右邊，保持原本順序。",
        example: "Stable: [3, 2a, 2b] -> [2a, 3, 2b] -> [2a, 2b, 3]\nUnstable 寫法: 若 while 錯寫 a[j] >= key，2b 會插到 2a 左邊。"
      },
      {
        heading: "3. Selection Sort — Unstable（遠距離交換會跳過相同值）",
        text: "雖然 `[6a, 6b, 6c]` 唔會換位睇落冇事，但只要最細嘅數喺後面，前面個 `2a` 就會被一嘢換去後面，跳過咗 `2b`！",
        example: "Unstable 反例: [2a, 2b, 1]\ni=0 搵到最細 1，同 a[0](2a) 交換 -> [1, 2b, 2a]！(2b 變咗喺 2a 前面)"
      },
      {
        heading: "4. Merge Sort — Stable（合併時相等要「左邊優先」<=）",
        text: "合併左右兩半時，寫 `a[i] <= a[j]` 先拎左邊；如果錯寫 `<` 就會先拎右邊變 Unstable。",
        example: "Stable: [2a] 同 [2b] 合併，因 <= 先拎 2a -> [2a, 2b]\nUnstable 寫法: 若錯寫 a[i] < a[j] 會先拎 2b -> [2b, 2a]。"
      },
      {
        heading: "5. Quicksort (Lomuto / Hoare) — Unstable",
        text: "Partition 過程會做遠距離交換，同一個值好易被掉去另一邊。只得「用額外陣列由左到右分組」嘅 Naive 版先可以寫到 Stable。",
        example: "Unstable 反例 (Lomuto, pivot = 尾): [2a, 2b, 1]\npivot = 1，掃描時 2a, 2b 都 > 1，最後 pivot(1) 同 a[0](2a) 互換 -> [1, 2b, 2a]！"
      },
      {
        heading: "6. Heap Sort — Unstable（2023 Q2(a) 考過！）",
        text: "Root 最大值同最後一個元素交換，再 `siftDown`，極容易將原本喺前面嘅相等值推去後面。",
        example: "Unstable 反例: [2a, 2b, 1] (已經係 Max-Heap)\n1) 2a 同 1 互換 -> [1, 2b, 2a] (2a 鎖定喺尾)\n2) siftDown(1) 同 2b 換 -> [2b, 1, 2a]\n3) 2b 同 1 互換 -> [1, 2b, 2a]！(2b 排咗喺 2a 前面)\n同樣喺 2023 Q2(a) 嘅 [2, 0, 1a, 1b] 亦會令 1b 排喺 1a 前面。"
      },
      {
        heading: "7. Counting Sort & Radix Sort — Stable（必須由右向左放回）",
        text: "Counting Sort 用前綴和計出每個數嘅最後位置後，必須由 `i = n - 1` 倒數到 `0` 放入 `out[--count[val]]` 先會 Stable；如果由 `0` 到 `n - 1` 放就會反轉順序變 Unstable！Radix Sort 亦依賴呢個穩定性。",
        example: "Stable (倒序填): [2a, 2b] -> 2b 放尾位 1，2a 放位 0 -> [2a, 2b]\nUnstable (正序填): 2a 先放去尾位 1 -> [2b, 2a]。"
      },
      {
        heading: "8. Shell Sort — Unstable",
        text: "當 `gap > 1` 時，元素會跨過中間其他元素大步跳，相等元素之間嘅前後次序會被打亂。",
        example: "Unstable 反例 (gap = 2): [2a, 3, 1, 2b]\n組 (2a, 1) 交換 -> [1, 3, 2a, 2b]；但若係 [2a, 1, 2b, 0] (gap=2)：\n(2a, 2b) 唔換，(1, 0) 換 -> [2a, 0, 2b, 1]，到 gap=1 可能無事；\n反例 [2a, 3, 1, 2b] 若改為 [2a, 3, 1, 2b] gap=2: 2a 與 1 換 -> [1,3,2a,2b]，\n試 [3, 2a, 2b, 1] gap=2: (3, 2b) 換 -> [2b, 2a, 3, 1] -> 2b 已經跳咗去 2a 前面！"
      }
    ],
    example: "考試速記口訣：\nStable (正常標準寫法): Bubble, Insertion, Merge, Counting(倒序), Radix\nUnstable (標準原地寫法): Selection, Quick, Heap, Shell\n\n記住 2023 Q2(a) 陷阱：對 [6, 6, 6] 全部一樣睇唔出唔穩定，對 [2, 0, 1, 1] 就即刻現形！",
    code: `// 決定 Stability 嘅兩條關鍵符號：
// 1. Bubble / Insertion：用嚴格大於 (>)，相等唔交換 -> Stable
if (a[j] > a[j + 1]) swap(a, j, j + 1);

// 2. Merge Sort：用小於等於 (<=)，相等先拎左邊 -> Stable
tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];`
  },

  // ==================== THIS YEAR QUIZ (2026) ====================
  {
    id: "quiz2026-q18-height",
    group: "THIS YEAR QUIZ (2026)",
    lec: "2026 Quiz Q18 · Θ(n)",
    title: "Q18: height(Node root) (計算二元樹高度)",
    subtitle: "最優時間 Θ(n)，注意「空樹 = -1 (葉 = 0)」定「空樹 = 0 (葉 = 1)」嘅定義！",
    time: "Θ(n)",
    space: "O(h) recursion stack",
    story: "量度一棵樹有幾高，其實就係問左仔有幾高、右仔有幾高，揀高啲嗰邊再加 1（自己嗰層）！考試最易失分位係 Base Case：喺 Prof. Cao 嘅 `lec9` 講義（p.18）寫住「葉高度 = 0，空樹 = -1」；但喺 `lab10` / `study/tree.java` 有時用「空樹 = 0（節點數層數）」。寫清楚自己用邊個 convention 就最穩陣！",
    logic: [
      "每個節點只訪問一次，所以時間複雜度係 Θ(n)（最優，因為一定要睇晒所有點先知邊條路最長）。",
      "Base Case：`if (root == null) return -1;`（按 Lec 9 講義：葉高度 = 0）或 `return 0;`（按 `tree.java` 層數計法）。",
      "Recursive Step：`int lh = height(root.left); int rh = height(root.right); return (lh > rh ? lh : rh) + 1;`。",
      "唔好 import `Math`，自己用三元運算子 `(lh > rh ? lh : rh)` 就夠乾淨！"
    ],
    example: "樹: 10 (左 5, 右 15), 5 (右 20)\n若 null = -1：\nleaf 20 -> 0, 15 -> 0\n5 -> max(-1, 0) + 1 = 1\n10 -> max(1, 0) + 1 = 2！",
    code: `// Lec 9 講義定義：空樹 = -1，葉 = 0 (若要節點層數定義，將 -1 改為 0)
public static int height(Node root) {
    if (root == null) return -1;
    int lh = height(root.left);
    int rh = height(root.right);
    return (lh > rh ? lh : rh) + 1;
}`
  },
  {
    id: "quiz2026-q19-isbst",
    group: "THIS YEAR QUIZ (2026)",
    lec: "2026 Quiz Q19 · Θ(n)",
    title: "Q19: isBST(Node root) (檢查係咪真 BST)",
    subtitle: "大陷阱：只檢查「左仔 < 自己 < 右仔」會錯！必須傳入 (min, max) 邊界！",
    time: "Θ(n)",
    space: "O(h) recursion stack",
    story: "題目個 Hint 特登畫一棵樹捉你：樹頂係 10，左仔係 5，5 嘅右仔係 20！雖然 20 > 5（父子啱），但 20 企喺 10 嘅左邊竟然大過 10（祖先犯規）！所以我哋要幫每個節點帶住一張「合法範圍通行證 `(min, max)`」，行左邊就收緊上限做 `root.key`，行右邊就收緊下限做 `root.key`！",
    logic: [
      "Worst-case 時間複雜度必須係 Θ(n)（每個點只睇一次，唔好喺每個點行晒成個 subtree 搵 max/min，否則變 Θ(n²) 攞零分！）。",
      "用 `long min = Long.MIN_VALUE, max = Long.MAX_VALUE` 開始（避免樹入面真係有 `Integer.MIN_VALUE` 撞邊界出 bug！）。",
      "如果 `node == null` 回傳 `true`。",
      "如果 `node.key <= min || node.key >= max` 回傳 `false`。",
      "遞迴回傳 `check(node.left, min, node.key) && check(node.right, node.key, max)`。"
    ],
    example: "10 -> 左 5 -> 右 20：\n1) 10 in (-∞, +∞) OK\n2) 5 in (-∞, 10) OK\n3) 20 in (5, 10) -> 20 >= 10 -> false！",
    code: `public static boolean isBST(Node root) {
    return checkBST(root, Long.MIN_VALUE, Long.MAX_VALUE);
}

private static boolean checkBST(Node node, long min, long max) {
    if (node == null) return true;
    if (node.key <= min || node.key >= max) return false;
    return checkBST(node.left, min, node.key)
        && checkBST(node.right, node.key, max);
}`
  },

  // ==================== 2022/2023 SEM 1 (2023-08-17_8.pdf) ====================
  {
    id: "2023-q3-inversions",
    group: "2022/23 EXAM (2023-08-17)",
    lec: "2023 Q3 · 10 pts",
    title: "Q3: Count Inversions (數逆序對)",
    subtitle: "搵出有幾多對 (i < j 但 a[i] > a[j])，必須 O(n log n)",
    time: "O(n log n)",
    space: "O(n)",
    story: "條題目即係問「條隊入面有幾多對人企錯前後（前面高過後面）」。用兩個 for loop 逐對數要 O(n²)，考試會扣分！我哋借用 Merge Sort 合併兩半排好隊嘅隊伍時，只要右邊個人 a[j] 細過左邊 a[i]，左邊剩低由 i 到 mid 嘅全部人都高過 a[j]，一嘢就可以加 (mid - i + 1) 對！",
    logic: [
      "複製一份陣列 work 做 Merge Sort，避免改壞原本 input。",
      "遞迴計左半逆序對 + 右半逆序對。",
      "合併時：如果 a[i] <= a[j]，冇逆序對，放 a[i]；如果 a[i] > a[j]，代表 a[i..mid] 全部大過 a[j]，所以 count += (mid - i + 1)。",
      "你喺 study.java 入面寫嘅 mergeSort 計法完全正確！"
    ],
    example: "a = [2, 4, 1, 3, 5]\n左半 [2,4,1] -> 產生 (2,1),(4,1) = 2 對\n右半 [3,5] -> 0 對\n合併 [1,2,4] 同 [3,5] -> (4,3) = 1 對\n總數 = 3！",
    code: `public static int inversions(int[] a) {
    if (a == null || a.length <= 1) return 0;
    int[] work = new int[a.length];
    for (int i = 0; i < a.length; i++) work[i] = a[i];
    return mergeCount(work, new int[a.length], 0, work.length - 1);
}

private static int mergeCount(int[] a, int[] temp, int lo, int hi) {
    if (hi <= lo) return 0;
    int mid = lo + (hi - lo) / 2;
    int count = mergeCount(a, temp, lo, mid) + mergeCount(a, temp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) temp[k++] = a[i++];
        else { temp[k++] = a[j++]; count += (mid - i + 1); }
    }
    while (i <= mid) temp[k++] = a[i++];
    while (j <= hi) temp[k++] = a[j++];
    for (int p = lo; p <= hi; p++) a[p] = temp[p];
    return count;
}`
  },
  {
    id: "2023-q4-parity-sort",
    group: "2022/23 EXAM (2023-08-17)",
    lec: "2023 Q4 · 10 pts",
    title: "Q4: Parity Sort Linked List (單數放雙數前面)",
    subtitle: "唔可以開新 Node，就地拆開兩條鏈再駁埋",
    time: "O(n)",
    space: "O(1)",
    story: "想像一列火車有單數車廂同雙數車廂混埋一齊。我哋準備兩條空軌道：一條專收單數 (oddH, oddT)，一條專收雙數 (evenH, evenT)。由頭行到尾，逐卡車拆落嚟掛去對應軌道條尾。行完後將雙數軌道駁去單數軌道後面，仲記得要將最尾一卡嘅 next 指去 null（唔係就會無限兜圈）！",
    logic: [
      "設四個指標：oddH, oddT, evenH, evenT 全部初始為 null。",
      "用 `(cur.data & 1) != 0` 判斷單數（比 `% 2 == 1` 更安全，因為負單數 `-3 % 2` 係 `-1`！）。",
      "如果完全冇單數（oddH == null），直接回傳 evenH。",
      "否則 `oddT.next = evenH`，如果 `evenT != null` 記得 `evenT.next = null` 封尾！"
    ],
    example: "3 -> 2 -> 4 -> 5 -> null\n單數鏈: 3 -> 5\n雙數鏈: 2 -> 4\n駁埋: 3 -> 5 -> 2 -> 4 -> null",
    code: `public static Node paritySort(Node head) {
    Node oddH = null, oddT = null, evenH = null, evenT = null;
    Node cur = head;
    while (cur != null) {
        if ((cur.data & 1) != 0) {
            if (oddH == null) { oddH = oddT = cur; }
            else { oddT.next = cur; oddT = cur; }
        } else {
            if (evenH == null) { evenH = evenT = cur; }
            else { evenT.next = cur; evenT = cur; }
        }
        cur = cur.next;
    }
    if (oddH == null) return evenH;
    oddT.next = evenH;
    if (evenT != null) evenT.next = null;
    return oddH;
}`
  },
  {
    id: "2023-q5-wealth-gap",
    group: "2022/23 EXAM (2023-08-17)",
    lec: "2023 Q5 · 15+5 pts",
    title: "Q5: Wealth Gap (最大 1000 個之和減最細 1000 個之和)",
    subtitle: "只用一個 extra class（+5 bonus）喺 O(n log 1000) 內計出貧富差距",
    time: "O(n)",
    space: "O(1000) = O(1)",
    story: "要搵「最有錢 1000 人」同「最窮 1000 人」，我哋用一個 `HeapW(cap, isMin)` class 開兩個大小為 1000 嘅堆！注意考試陷阱（study.java 之前寫反咗方向）：要留住最大 1000 個，要用 **Min-Heap**（門口企住最窮嗰個有錢人，有人更富貴就踢走門口嗰個！）；要留住最細 1000 個，要用 **Max-Heap**（門口企住最有錢嗰個窮人，有人更窮就踢走門口嗰個！）。",
    logic: [
      "寫一個 `HeapW(int cap, boolean isMin)` helper class，用 `isMin` 控制比較方向（咁就只用一個 extra class 攞足 +5 bonus！）。",
      "用 `minHeap` 維護最大 k 個數，同時實時更新 `sumMax`；每次踢走 `old` 換入 `x`，`sumMax += x - old`。",
      "用 `maxHeap` 維護最細 k 個數，同時實時更新 `sumMin`。",
      "最後回傳 `(int) (sumMax - sumMin)`。"
    ],
    example: "k = 2, a = [1, 5, 10, 2]\n最大 2 個: {5, 10} -> sumMax = 15\n最細 2 個: {1, 2} -> sumMin = 3\nWealth Gap = 15 - 3 = 12！",
    code: `public static int wealthGapK(int[] a, int k) {
    if (a == null || a.length < k || k <= 0) return 0;
    HeapW minHeap = new HeapW(k, true);  // 留住 k 個最大
    HeapW maxHeap = new HeapW(k, false); // 留住 k 個最細
    long sumMax = 0, sumMin = 0;
    for (int x : a) {
        if (minHeap.size < k) { minHeap.add(x); sumMax += x; }
        else if (x > minHeap.h[0]) { sumMax += (long) x - minHeap.replace(x); }

        if (maxHeap.size < k) { maxHeap.add(x); sumMin += x; }
        else if (x < maxHeap.h[0]) { sumMin += (long) x - maxHeap.replace(x); }
    }
    return (int) (sumMax - sumMin);
}`
  },
  {
    id: "2023-q6-next-greater",
    group: "2022/23 EXAM (2023-08-17)",
    lec: "2023 Q6 · 15 pts",
    title: "Q6: Next Greater Element Index (下一個更大元素位置)",
    subtitle: "用單調棧 (Monotonic Stack) 喺 O(n) 內搵出右邊第一個大過自己嘅 index",
    time: "O(n)",
    space: "O(n)",
    story: "一排小朋友企喺度，個個都想知右邊第一個高過佢嘅人企喺幾號位。我哋用一個 Stack 存「仲未搵到更高者嘅人嘅 index」。每當一個新人 a[i] 行過嚟，如果佢高過 Stack 頂部嗰個人，即刻幫頂部嗰個人寫低答案 `res[topIdx] = i` 然後 Pop 走佢！",
    logic: [
      "開一個 `int[] stack = new int[n]` 存 index，同 `int top = 0`。",
      "行過每個 i：當 `top > 0 && a[stack[top - 1]] < a[i]`，代表 i 就係 stack 頂部嗰位嘅 Next Greater，彈出並寫入 `res[idx] = i`。",
      "將當前位置 `i` push 入 stack。",
      "行完陣列後，仲留喺 stack 入面嘅全部冇人高過佢，填 `-1`。"
    ],
    example: "a = [3, 2, 6, 13, 8]\ni=2(6) 彈走 1(2) 同 0(3) -> res[1]=2, res[0]=2\ni=3(13) 彈走 2(6) -> res[2]=3\n最後 3, 4 留喺 stack -> res = [2, 2, 3, -1, -1]",
    code: `public static int[] next(int[] a) {
    int n = a.length;
    int[] res = new int[n];
    int[] stack = new int[n];
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && a[stack[top - 1]] < a[i]) {
            res[stack[--top]] = i;
        }
        stack[top++] = i;
    }
    while (top > 0) res[stack[--top]] = -1;
    return res;
}`
  },

  // ==================== 2024/2025 SEM 1 (20250328_2_3.pdf) ====================
  {
    id: "2025-q4-maxmin",
    group: "2024/25 EXAM (2025-03-28)",
    lec: "2025 Q4 · 15 pts",
    title: "Q4: Optimal Max & Min (最少比較次數)",
    subtitle: "用「兩兩對戰」將比較次數由 2(n-1) 減到 ⌈3n/2⌉ - 2",
    time: "O(n) · ⌈3n/2⌉ - 2 次比較",
    space: "O(1)",
    story: "笨方法逐個同 max 同 min 比，每多 1 個數要比 2 次（總共 2n-2 次）。題目要求**最少比較次數**！聰明做法係「兩兩先單挑」：每對 (a[i], a[i+1]) 先自己比 1 次，贏家先同 max 比，輸家先同 min 比！每 2 個數只需 3 次比較，慳咗 25%！",
    logic: [
      "如果 n 係奇數：設 max = min = a[0]，由 index 1 開始兩兩配對。",
      "如果 n 係偶數：先比較 a[0] 同 a[1]（1 次比較）定出初始 max 同 min，由 index 2 開始兩兩配對。",
      "每對 (a[i], a[i+1]) 比 1 次分出 big 同 small，再分別同 max, min 比較（共 3 次）。",
      "總比較次數 = ⌊3n/2⌋ - 2（偶數）或 ⌊3n/2⌋（奇數），即 ⌈3n/2⌉ - 2。"
    ],
    example: "a = [3, 1, 4, 1, 5, 9, 2] (n=7 奇數)\n初始 max=3, min=3\n(1,4): 4>1 -> 4>max(3)->max=4, 1<min(3)->min=1\n(1,5): 5>1 -> max=5\n(9,2): 9>2 -> max=9\n總比較 = 3*3 = 9 次 (原本要 12 次)！",
    code: `public static long[] maxmin(long[] a) {
    if (a == null || a.length == 0) return null;
    int n = a.length, start;
    long max, min;
    if (n % 2 == 1) {
        max = min = a[0];
        start = 1;
    } else {
        if (a[0] >= a[1]) { max = a[0]; min = a[1]; }
        else { max = a[1]; min = a[0]; }
        start = 2;
    }
    for (int i = start; i < n; i += 2) {
        long big, small;
        if (a[i] >= a[i + 1]) { big = a[i]; small = a[i + 1]; }
        else { big = a[i + 1]; small = a[i]; }
        if (big > max) max = big;
        if (small < min) min = small;
    }
    return new long[]{max, min};
}`
  },
  {
    id: "2025-q5-heap-avl",
    group: "2024/25 EXAM (2025-03-28)",
    lec: "2025 Q5 · 5+10 pts",
    title: "Q5: isHeap & isAVLTree (檢查 Max-Heap 與 AVL 樹)",
    subtitle: "用一次 Postorder 同時檢查 BST 範圍同高度平衡（O(n) 不重複計 height）",
    time: "isHeap O(n), isAVLTree O(n)",
    space: "O(1) / O(h)",
    story: "5(a) Check Max-Heap 好簡單：只需睇每個做老竇嘅位置（0 到 n/2 - 1），有冇邊個仔大過老竇！\n5(b) Check AVL Tree 要小心：唔好每個點都重新叫一次 `height()`，如果唔係會變 O(n²)！聰明做法係用一次 Postorder，如果子樹合法就回傳真實高度 (>=0)，一旦發現唔係 BST 或者 `|lh - rh| > 1`，就即刻回傳 `-1` 報警！",
    logic: [
      "isHeap：for i = 0 到 a.length / 2 - 1，檢查 `2*i+1` 同 `2*i+2` 係咪 <= a[i]。",
      "isAVLTree：helper `checkAVL(node, min, max)` 同時檢查：(1) `min < node.key < max`；(2) 左、右子樹都係合法 AVL (回傳 != -1)；(3) `|lh - rh| <= 1`。",
      "全部啱就回傳 `max(lh, rh) + 1`，任何一關失敗就回傳 `-1`。"
    ],
    example: "a = [10, 5, 3, 2, 4]: i=0(10>=5,3), i=1(5>=2,4) -> isHeap = true！\nAVL 檢查：用 Long.MIN_VALUE / MAX_VALUE 避開 int 邊界溢位。",
    code: `public static boolean isHeap(int[] a) {
    if (a == null) return false;
    for (int i = 0; i < a.length / 2; i++) {
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < a.length && a[l] > a[i]) return false;
        if (r < a.length && a[r] > a[i]) return false;
    }
    return true;
}

public static boolean isAVLTree(Node root) {
    return checkAVL(root, Long.MIN_VALUE, Long.MAX_VALUE) != -1;
}

private static int checkAVL(Node n, long min, long max) {
    if (n == null) return 0;
    if (n.key <= min || n.key >= max) return -1;
    int lh = checkAVL(n.left, min, n.key);
    if (lh == -1) return -1;
    int rh = checkAVL(n.right, n.key, max);
    if (rh == -1) return -1;
    if (lh - rh > 1 || rh - lh > 1) return -1;
    return (lh > rh ? lh : rh) + 1;
}`
  },
  {
    id: "2025-q6-remove-adj",
    group: "2024/25 EXAM (2025-03-28)",
    lec: "2025 Q6 · 10 pts",
    title: "Q6: Remove Adjacent Duplicates (消消樂消除相鄰重複字母)",
    subtitle: "就地將 char[] 當成 Stack，撞到同款就 Pop 走，最後補空格",
    time: "O(n)",
    space: "O(1) 額外空間",
    story: "好似玩消消樂！睇住 `\"mississippi\"`：新字母準備入隊時，如果同排最尾嗰個一樣，兩個一齊爆炸消失（`top--`）！你睇下：`m` -> `i` -> `s` -> 撞到 `s` 爆！-> 剩 `mi` -> `i` 撞 `i` 又爆！-> 剩 `m` -> `ss` 爆、`pp` 爆、`i` 留低？唔係，跟住 `s` 嚟兩隻爆、`i` 撞 `i` 爆、最後剩返 `m`！",
    logic: [
      "用 `int top = 0` 當作寫入指標（即係原地 Stack 嘅頂部）。",
      "逐個字母 s[i]：如果 `top > 0 && s[i] == s[top - 1]`，兩隻相撞消除（`top--`）。",
      "否則放落 `s[top++] = s[i]`。",
      "最後由 `top` 到 `s.length - 1` 全部填空格 `' '`，回傳 `top`。"
    ],
    example: "\"mississippi\" -> top 變化：\nm(1) -> mi(2) -> mis(3) -> mi(2) -> m(1) -> ms(2) -> m(1) -> mi(2) -> mip(3) -> mi(2) -> m(1)\n結果：\"m          \"，回傳長度 1！",
    code: `public static int removeAdjacentDuplicates(char[] s) {
    if (s == null || s.length == 0) return 0;
    int top = 0;
    for (int i = 0; i < s.length; i++) {
        if (top > 0 && s[i] == s[top - 1]) {
            top--;
        } else {
            s[top++] = s[i];
        }
    }
    for (int i = top; i < s.length; i++) s[i] = ' ';
    return top;
}`
  },
  {
    id: "2025-q7-max-equal-range",
    group: "2024/25 EXAM (2025-03-28)",
    lec: "2025 Q7 · 10 bonus pts",
    title: "Q7: Max Equal Range (最長 T/F 數量相等子陣列)",
    subtitle: "將 T 當 +1、F 當 -1，搵前綴和重複出現嘅最遠距離！",
    time: "O(n)",
    space: "O(n)",
    story: "將 `true` 當行前 1 步 (+1)，`false` 當退後 1 步 (-1)。如果你喺第 2 步同第 8 步企喺**同一個位置**，即係由第 3 步到第 8 步之間「行前同退後嘅步數一模一樣」(T 同 F 一樣多)！我哋只需記住每個位置**第一次**企到係幾時，之後再返到同一個位就即刻計距離！",
    logic: [
      "因為 sum 範圍係 `[-n, +n]`，開 `first[2 * n + 1]` 全部填 `-1`，加 offset `n` 避免負數 index。",
      "一開始 `first[n] = 0`（代表未行之前 sum = 0 喺位置 0）。",
      "逐格行 `i = 1..n`：T 加 1、F 減 1。如果 `first[sum + n] == -1`，記低 `first[sum + n] = i`；否則計算距離 `i - first[sum + n]`，大過 best 就更新 `[j, i - 1]`。"
    ],
    example: "a = [T, T, F, F, T]\nsum (i=0..5): 0, +1, +2, +1, 0, +1\ni=4 時 sum 返到 0 (first[0]=0) -> 長度 4，區間 [0, 3]！",
    code: `public static int[] maxEqualRange(boolean[] a) {
    if (a == null || a.length < 2) return new int[]{0, 0};
    int n = a.length;
    int[] first = new int[2 * n + 1];
    for (int i = 0; i < first.length; i++) first[i] = -1;
    first[n] = 0;
    int sum = 0, best = 0;
    int[] res = new int[]{0, 0};
    for (int i = 1; i <= n; i++) {
        sum += a[i - 1] ? 1 : -1;
        int idx = sum + n;
        if (first[idx] == -1) first[idx] = i;
        else if (i - first[idx] > best) {
            best = i - first[idx];
            res[0] = first[idx];
            res[1] = i - 1;
        }
    }
    return res;
}`
  },

  // ==================== 2025/2026 SEM 1 (20260928_4.pdf) ====================
  {
    id: "2026-q3-tail-queue",
    group: "2025/26 EXAM (2025-12-11)",
    lec: "2026 Q3 · 20 pts",
    title: "Q3: LinkedList with tail & Generic Queue<T>",
    subtitle: "加咗 tail 之後，insertFirst 同 removeFirst 都隨時要更新 tail！",
    time: "insertLast O(1), removeLast O(n)",
    space: "O(1)",
    story: "題目提咗一個大貼士：「睇落唔關 `tail` 事嘅方法都可能會改到 `tail`！」點解？1) 空隊時 `insertFirst` 加第一個元素，佢同時係 `head` 又係 `tail`！2) 剩 1 個元素時 `removeFirst` 刪走佢，變空隊之後 `tail` 都要變返 `null`！搞掂呢兩個陷阱就滿分！",
    logic: [
      "insertFirst：加完之後如果 `tail == null`，設 `tail = head`。",
      "insertLast：如果 `tail == null` 就 `head = tail = n`；否則 `tail.next = n; tail = n;`。",
      "removeFirst：移動 `head = head.next` 後，如果 `head == null` 必須同時設 `tail = null`。",
      "removeLast：因為單向鏈表搵唔到尾二嗰個，仲係要由 head 行到 `cur.next != tail`，所以依然係 O(n)。",
      "Queue<T>：enqueue 用 `insertLast`，dequeue 用 `removeFirst`，全部 O(1)！"
    ],
    example: "Complexity Before -> After:\ninsertFirst: O(1) -> O(1)\ninsertLast:  O(n) -> O(1)\nremoveFirst: O(1) -> O(1)\nremoveLast:  O(n) -> O(n)",
    code: `public void insertFirst(T data) {
    Node<T> n = new Node<>(data);
    n.next = head;
    head = n;
    if (tail == null) tail = n;
}
public void insertLast(T data) {
    Node<T> n = new Node<>(data);
    if (tail == null) { head = tail = n; }
    else { tail.next = n; tail = n; }
}
public T removeFirst() {
    if (head == null) return null;
    T val = head.data;
    head = head.next;
    if (head == null) tail = null;
    return val;
}`
  },
  {
    id: "2026-q4-split-sum",
    group: "2025/26 EXAM (2025-12-11)",
    lec: "2026 Q4 · 10 pts",
    title: "Q4: Pair Sum Across Two Unsorted Arrays (split)",
    subtitle: "先排好一條陣列（Heapsort），再用 Binary Search 搵另一半",
    time: "O((n1 + n2) log n2)",
    space: "O(n2)",
    story: "兩堆亂放嘅數字 `a1` 同 `a2`，要搵有冇 `a1[i] + a2[j] == s`。暴力雙層 loop 要 O(n1·n2) 會扣分！我哋先將 `a2` 複製一份用 Heapsort 排好序（唔好改壞人哋原陣列），跟住逐個拎 `a1[i]`，用 Binary Search 問 `a2`：「你有冇 `s - a1[i]`？」",
    logic: [
      "複製 `a2` 到 `sorted2`（O(n2) 空間），用 Heapsort 排好（O(n2 log n2) 時間）。",
      "對每個 `i` 由 0 到 `a1.length - 1`，用 Binary Search 喺 `sorted2` 搵 `s - a1[i]`。",
      "搵到就即刻回傳 `i`，行晒都搵唔到回傳 `-1`。"
    ],
    example: "a1 = [4, 5, 6, 8, 1, 2], a2 = [3, 7, 5, 9], s = 10\nsorted2 = [3, 5, 7, 9]\ni=0 (4): 搵 6 -> 無\ni=1 (5): 搵 5 -> 有！回傳 1！",
    code: `public static int split(long[] a1, long[] a2, long s) {
    if (a1 == null || a2 == null || a2.length == 0) return -1;
    long[] sorted2 = new long[a2.length];
    for (int i = 0; i < a2.length; i++) sorted2[i] = a2[i];
    for (int i = sorted2.length / 2 - 1; i >= 0; i--) siftDownLong(sorted2, sorted2.length, i);
    for (int end = sorted2.length - 1; end > 0; end--) {
        long tmp = sorted2[0]; sorted2[0] = sorted2[end]; sorted2[end] = tmp;
        siftDownLong(sorted2, end, 0);
    }
    for (int i = 0; i < a1.length; i++) {
        if (binarySearchLong(sorted2, s - a1[i])) return i;
    }
    return -1;
}`
  },
  {
    id: "2026-q5-post-to-pre",
    group: "2025/26 EXAM (2025-12-11)",
    lec: "2026 Q5 · 10 pts",
    title: "Q5: Postfix to Prefix (後序轉前序)",
    subtitle: "用 Stack 還原表達式樹嘅 left[] / right[]，再做 Preorder 印出！",
    time: "O(n)",
    space: "O(n)",
    story: "Postfix `1 2 + 3 *` 轉 Prefix `* + 1 2 3` 其實就係一棵樹！用一個 Stack 記住每個 Token 嘅 index：見到數字就 Push 入去；見到運算符號（例如 `+`），就彈兩個 index 出嚟做佢嘅右仔同左仔，再將自己 Push 返入去！建好棵樹後，用 Stack 做一次 Preorder（先印自己，再推右仔、左仔入 Stack）就搞掂！",
    logic: [
      "開 `left[n]`, `right[n]`, `stack[n]`。",
      "Pass 1（建樹）：唔係 operator 就 `stack[top++] = i`；係 operator 就 `right[i] = stack[--top]; left[i] = stack[--top]; stack[top++] = i;`。",
      "Pass 2（Iterative Preorder）：將樹根 `stack[0]` 放入 Stack；每次彈出 `i` 寫入 `out[k++]`，如果係 operator，先推 `right[i]` 再推 `left[i]`（咁下次先彈左仔！）。"
    ],
    example: "exp = [1, 2, +, 3, *]\n建樹: + (left=1, right=2), * (left=+, right=3)\nPreorder: * -> + -> 1 -> 2 -> 3！",
    code: `public static Token[] postToPre(Token[] exp) {
    int n = exp.length;
    if (n == 0) return new Token[0];
    int[] left = new int[n], right = new int[n], stack = new int[n];
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (!exp[i].isOperator) stack[top++] = i;
        else {
            right[i] = stack[--top];
            left[i] = stack[--top];
            stack[top++] = i;
        }
    }
    Token[] out = new Token[n];
    int k = 0, root = stack[0];
    top = 0;
    stack[top++] = root;
    while (top > 0) {
        int i = stack[--top];
        out[k++] = exp[i];
        if (exp[i].isOperator) {
            stack[top++] = right[i];
            stack[top++] = left[i];
        }
    }
    return out;
}`
  },
  {
    id: "2026-q6-heapsort",
    group: "2025/26 EXAM (2025-12-11)",
    lec: "2026 Q6 · 10 pts",
    title: "Q6: In-place Heapsort (就地堆積排序)",
    subtitle: "用 while-loop 版 siftDown 做到真正 O(1) 額外空間",
    time: "O(n log n)",
    space: "O(1)",
    story: "題目要求一定要 **in-place**！雖然遞迴版 `siftDown` 都寫到，但遞迴會用咗 O(log n) 嘅 call stack 空間；用 `while (true)` 迭代版 `siftDown` 就連 stack 都唔使，真正 O(1) 額外空間！第一步由 `n/2 - 1` 倒數到 `0` 建 Max-Heap；第二步每次將最大嘅 `a[0]` 同尾巴交換再修復縮細咗嘅 Heap。",
    logic: [
      "Build Max-Heap：`for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, n, i);`。",
      "Extract loop：`for (int end = n - 1; end > 0; end--)` 將 `a[0]` 同 `a[end]` 交換，再 `siftDown(a, end, 0)`。"
    ],
    example: "[12, 11, 13, 5, 1, 6]\nBuild Heap -> [13, 11, 12, 5, 1, 6]\n逐個最大放尾 -> [1, 5, 6, 11, 12, 13]",
    code: `public static void heapsort(double[] a) {
    if (a == null || a.length <= 1) return;
    int n = a.length;
    for (int i = n / 2 - 1; i >= 0; i--) siftDownDouble(a, n, i);
    for (int end = n - 1; end > 0; end--) {
        double tmp = a[0]; a[0] = a[end]; a[end] = tmp;
        siftDownDouble(a, end, 0);
    }
}

private static void siftDownDouble(double[] a, int size, int i) {
    while (true) {
        int big = i, l = 2 * i + 1, r = l + 1;
        if (l < size && a[l] > a[big]) big = l;
        if (r < size && a[r] > a[big]) big = r;
        if (big == i) break;
        double tmp = a[i]; a[i] = a[big]; a[big] = tmp;
        i = big;
    }
}`
  },
  {
    id: "2026-q7-red-black",
    group: "2025/26 EXAM (2025-12-11)",
    lec: "2026 Q7 · 10 bonus pts",
    title: "Q7: isRedBlackTree (檢查紅黑樹三大規則 + BST)",
    subtitle: "注意 study.java 漏咗第 (3) 條：每條路嘅黑色節點數量 (Black-Height) 必須一樣！",
    time: "O(n)",
    space: "O(h)",
    story: "檢查紅黑樹有四件事要做：0) 係真 BST（記住 dummy 葉節點唔好攞嚟比大小！）；1) 所有 dummy 葉都要係黑色；2) 紅波波下面唔可以有紅仔；3) 由任何節點去到下面每一塊 dummy 葉，經過嘅**黑色節點數量**必須一模一樣！我哋寫一個 `checkRB` 函式，如果合格就回傳佢嘅 black-height，一旦違規就回傳 `-1`！",
    logic: [
      "如果 `n.dummy` 係 true：檢查 `n.black`，黑色回傳 black-height `1`，紅色回傳 `-1`。",
      "檢查 BST 範圍：`min < n.key < max`（用 `long` 避免 `Integer.MIN_VALUE` 衝突）。",
      "如果 `!n.black`（紅節點），檢查左仔或右仔係咪紅色（`!dummy && !black`），係就回傳 `-1`。",
      "遞迴攞 `lh = checkRB(n.left, ...)` 同 `rh = checkRB(n.right, ...)`，如果 `lh == -1 || rh == -1 || lh != rh` 就回傳 `-1`！否則回傳 `lh + (n.black ? 1 : 0)`。"
    ],
    example: "如果左邊有 2 粒黑、右邊得 1 粒黑 -> lh != rh -> 回傳 -1 -> isRedBlackTree 回傳 false！",
    code: `public static boolean isRedBlackTree(Node root) {
    if (root == null) return true;
    if (!root.black) return false;
    return checkRB(root, Long.MIN_VALUE, Long.MAX_VALUE) != -1;
}

private static int checkRB(Node n, long min, long max) {
    if (n == null) return 0;
    if (n.dummy) return n.black ? 1 : -1;
    if (n.key <= min || n.key >= max) return -1;
    if (!n.black && (isRed(n.left) || isRed(n.right))) return -1;
    int lh = checkRB(n.left, min, n.key);
    if (lh == -1) return -1;
    int rh = checkRB(n.right, n.key, max);
    if (rh == -1 || lh != rh) return -1;
    return lh + (n.black ? 1 : 0);
}

private static boolean isRed(Node n) {
    return n != null && !n.dummy && !n.black;
}`
  },

  // ==================== PREDICTED EXAM QUESTIONS (LEC 9-12 & TUT) ====================
  {
    id: "pred-optimal-avl",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lab 10 Task 3 · 今年難度必考 Θ(n)",
    title: "P0: Optimal isAVLTree(Node root) (單次 Θ(n) 檢查 AVL 樹)",
    subtitle: "今年 Quiz 考完 Q18(height) + Q19(isBST)，下一步就係 Lab 10 Task 3！用 height() 會變 Θ(n²) 攞零分！",
    time: "Θ(n) (不能 Θ(n²)!)",
    space: "O(h)",
    story: "今年 Quiz 啱啱考完 `height()` 同 `isBST()`，而喺 `lab10-avltree.pdf` 佢哋正正就係 Task 1 同 Task 2，緊接住 Task 3 就係 `isAVLTree(Node root)`！最陰濕嘅係今年題目講明「只會俾分俾最優 worst-case 時間複雜度」：如果你喺每個節點再呼叫 Q18 嘅 `height()`，一條斜樹就會變成 Θ(n²) 直接零分！正確做法係用一個 Postorder helper，同時回傳高度 (>= 0) 或者用 `-2` 代表「違規失敗」！",
    logic: [
      "千萬唔好寫 `Math.abs(height(root.left) - height(root.right)) <= 1 && isAVLTree(left) && isAVLTree(right)` -> 呢個係 Θ(n²)，唔會有分！",
      "寫一個 `checkAVL(Node n, long min, long max)`：如果係合法 AVL 子樹就回傳佢嘅高度（空樹回傳 `-1`，葉回傳 `0`），如果唔係 BST 或者唔平衡就回傳 `-2`（哨兵失敗值）！",
      "1) 若 `n == null` 回傳 `-1`（高度 -1，代表合法空樹）。",
      "2) 若 `n.key <= min || n.key >= max` 回傳 `-2`（違反 BST）。",
      "3) 攞 `lh = checkAVL(n.left, min, n.key)`，若 `lh == -2` 即刻回傳 `-2`；對右仔 `rh` 同樣處理。",
      "4) 若 `lh - rh > 1 || rh - lh > 1` 回傳 `-2`；否則回傳 `(lh > rh ? lh : rh) + 1`。",
      "最後 `isAVLTree(root)` 只需檢查 `checkAVL(root, Long.MIN_VALUE, Long.MAX_VALUE) != -2`！全部節點只行 1 次 -> 嚴格 Θ(n)！"
    ],
    example: "鏈狀樹 10 -> 左 5 -> 左 2：\n2 回傳高度 0；5 左高 0 右高 -1 (差 1 OK) 回傳 1；\n10 左高 1 右高 -1 (差 2 > 1！) -> 回傳 -2 -> false！",
    code: `public static boolean isAVLTree(Node root) {
    return checkAVL(root, Long.MIN_VALUE, Long.MAX_VALUE) != -2;
}

// 回傳 >= -1 代表合法高度 (空樹=-1, 葉=0)；回傳 -2 代表違反 BST 或 AVL 平衡
private static int checkAVL(Node n, long min, long max) {
    if (n == null) return -1;
    if (n.key <= min || n.key >= max) return -2;

    int lh = checkAVL(n.left, min, n.key);
    if (lh == -2) return -2;

    int rh = checkAVL(n.right, n.key, max);
    if (rh == -2) return -2;

    if (lh - rh > 1 || rh - lh > 1) return -2;
    return (lh > rh ? lh : rh) + 1;
}`
  },
  {
    id: "pred-bst-successor",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lec 9 p.68–73 · 必考熱門",
    title: "P1: BST Inorder Successor (無 parent 指標搵下一個大啲嘅數)",
    subtitle: "唔用 parent 指標，由 root 行落去搵「大過 k 但最細」嗰粒點",
    time: "O(h)",
    space: "O(1)",
    story: "喺 Lec 9 講義第 68–73 頁，老師特登問點樣唔用 parent 指標搵 BST 嘅 Inorder Successor！想像你由山頂 root 行落去搵數字 k：每次見到一間屋大過 k，佢就有可能係「啱啱好大過 k 嗰間」(succ = cur)，但左邊可能仲有更貼近 k 嘅屋，所以記低佢再向左行！如果間屋細過等於 k，佢太細啦，直接向右行搵大啲嘅！",
    logic: [
      "設 `Node succ = null, cur = root;`。",
      "當 `cur != null`：如果 `cur.key > k`，代表 `cur` 係候選人，更新 `succ = cur` 再行 `cur = cur.left`。",
      "否則（`cur.key <= k`），代表 `cur` 太細（或等於自己），行 `cur = cur.right`。",
      "行完回傳 `succ`（如果 k 已經係全樹最大，會回傳 `null`）。"
    ],
    example: "BST: 4 為根，左 2 (仔 1, 3)，右 6\n搵 k=3 嘅 Successor：\n1) cur=4 > 3 -> succ=4，行左去 2\n2) cur=2 <= 3 -> 行右去 3\n3) cur=3 <= 3 -> 行右去 null -> 停！回傳 succ = 4！",
    code: `public static Node inorderSuccessor(Node root, int k) {
    Node succ = null, cur = root;
    while (cur != null) {
        if (cur.key > k) {
            succ = cur;
            cur = cur.left;
        } else {
            cur = cur.right;
        }
    }
    return succ;
}`
  },
  {
    id: "pred-level-order",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lec 9 p.48 · 課堂要求寫 Code",
    title: "P2: Binary Tree Level-Order Traversal (一層一層印)",
    subtitle: "唔用 java.util.Queue，自己用 Node[] 陣列模擬 Queue 做 BFS",
    time: "O(n)",
    space: "O(n)",
    story: "Lec 9 第 48 頁介紹完 Level-wise traversal 之後講咗句「Please write the code」！因為考試唔俾 import Queue，我哋用一個 `Node[] q = new Node[n]` 加兩個數字 `head = 0, tail = 0` 扮排隊：先放樹根入隊，每次叫隊頭出嚟寫低，再將佢嘅左仔、右仔順序排入隊尾！",
    logic: [
      "開 `Node[] q = new Node[n]`，`head = 0, tail = 0`。",
      "將 `root` 放入 `q[tail++] = root`。",
      "當 `head < tail`：拎出 `cur = q[head++]`，記低 `cur.key`，如果 `cur.left != null` 入隊，如果 `cur.right != null` 入隊。"
    ],
    example: "樹: 4 (左 2 右 6)，2 (左 1 右 3)\n出隊順序：4 -> 2 -> 6 -> 1 -> 3",
    code: `public static int[] levelOrder(Node root, int n) {
    if (root == null || n <= 0) return new int[0];
    int[] out = new int[n];
    Node[] q = new Node[n];
    int head = 0, tail = 0, idx = 0;
    q[tail++] = root;
    while (head < tail) {
        Node cur = q[head++];
        out[idx++] = cur.key;
        if (cur.left != null) q[tail++] = cur.left;
        if (cur.right != null) q[tail++] = cur.right;
    }
    return out;
}`
  },
  {
    id: "pred-build-tree",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lec 9 / 2023 Q2(b) 變體",
    title: "P3: Reconstruct Binary Tree (Preorder + Inorder 還原二元樹)",
    subtitle: "2023 出過手畫題，下次好大機會要你寫成 Java Code！",
    time: "O(n²)",
    space: "O(h)",
    story: "Preorder 第一個字永遠係「大佬 (root)」！拎住呢個大佬去 Inorder 入面搵佢企喺邊個位 `mid`：喺 Inorder 入面，`mid` 左邊全部係左子樹（一共有 `leftSize = mid - iL` 個點），右邊全部係右子樹！知道左子樹有幾多個點，就可以喺 Preorder 切出左邊同右邊，遞迴還原成棵樹！",
    logic: [
      "Base case：`pL > pR || iL > iR` 回傳 `null`。",
      "樹根數值 `rootVal = pre[pL]`，喺 `in[iL..iR]` 搵出 `in[mid] == rootVal`。",
      "`leftSize = mid - iL`。",
      "左仔範圍：pre `[pL+1 .. pL+leftSize]`，in `[iL .. mid-1]`。",
      "右仔範圍：pre `[pL+leftSize+1 .. pR]`，in `[mid+1 .. iR]`。"
    ],
    example: "pre = [4, 2, 1, 3, 6], in = [1, 2, 3, 4, 6]\nroot = 4 (喺 in index 3)，左邊有 3 個點 [1,2,3]，右邊有 1 個點 [6]！",
    code: `public static Node buildTree(int[] preorder, int[] inorder) {
    if (preorder == null || inorder == null || preorder.length != inorder.length) return null;
    return build(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1);
}

private static Node build(int[] pre, int pL, int pR, int[] in, int iL, int iR) {
    if (pL > pR || iL > iR) return null;
    int rootVal = pre[pL];
    Node root = new Node(rootVal);
    int mid = iL;
    while (mid <= iR && in[mid] != rootVal) mid++;
    int leftSize = mid - iL;
    root.left = build(pre, pL + 1, pL + leftSize, in, iL, mid - 1);
    root.right = build(pre, pL + leftSize + 1, pR, in, mid + 1, iR);
    return root;
}`
  },
  {
    id: "pred-two-heaps",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lec 11 / heap.java Q3 · 超高危",
    title: "P4: Two Heaps MedianStream (數據流中位數)",
    subtitle: "heap.java 功課第 3 題，近三年 Final 仲未出過，必溫！",
    time: "add O(log n), median O(1)",
    space: "O(n)",
    story: "左邊用 Max-Heap 裝細嗰半數字，右邊用 Min-Heap 裝大嗰半數字。每次新數字先入左邊 Max-Heap，再將左邊最大嗰個推去右邊 Min-Heap（保證左邊永遠細過等於右邊）；如果右邊人數多過左邊，就推返一個返左邊。咁 `leftSize` 永遠等於 `rightSize` 或多 1 個，O(1) 就攞到中位數！",
    logic: [
      "兩個陣列堆自動擴容 (`grow` 乘 2)。",
      "`add(v)`：`pushMax(v)` -> `pushMin(popMax())` -> 若 `rightSize > leftSize` 則 `pushMax(popMin())`。",
      "`median()`：奇數回傳 `leftMax[0]`；偶數用 `(double) leftMax[0] + (double) rightMin[0]` 除以 2.0（防 `int` 溢位！）。"
    ],
    example: "add(5), add(15), add(1), add(3)\nleftMax=[3,1], rightMin=[5,15]\nmedian = (3 + 5) / 2.0 = 4.0！",
    code: `public double median() {
    if (leftSize == 0) throw new IllegalStateException("Empty");
    if (leftSize > rightSize) return leftMax[0];
    return ((double) leftMax[0] + (double) rightMin[0]) / 2.0;
}
public void add(int value) {
    pushMax(value);
    pushMin(popMax());
    if (rightSize > leftSize) pushMax(popMin());
}`
  },
  {
    id: "pred-tombstone-hash",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lec 12 p.69 · Tombstone 陷阱",
    title: "P5: Open-Addressing Hash Table with Tombstone (DELETED 格)",
    subtitle: "刪除唔可以直接變 EMPTY！Insert 要記住第一個 DELETED 位",
    time: "Avg O(1)",
    space: "O(m)",
    story: "Lec 12 第 69 頁特登用成頁講「三種狀態」：`EMPTY (0)`、`OCCUPIED (1)`、`DELETED (2)`！如果刪走一個數時直接設成 `EMPTY`，後面撞車跳過去嘅數就會搵唔到（斷鏈）！而插入新數時，見到 `DELETED` 唔可以即刻插，要先記低第一個 `DELETED` 位，繼續向後搵到 `EMPTY` 確認冇重複，先好插返入去！",
    logic: [
      "`remove(k)`：搵到 `keys[cur] == k` 時，將 `state[cur] = 2`（DELETED）。",
      "`contains(k)`：遇到 `0 (EMPTY)` 先停，遇到 `2 (DELETED)` 要繼續向後探測。",
      "`insert(k)`：途中記低第一個 `firstDeleted`，如果搵到重複就 return false；去到 `EMPTY` 先插落 `firstDeleted`（如有）或 `cur`。"
    ],
    example: "cap=7, insert(10)->3, insert(17)->4, remove(10)->位3變DELETED\ncontains(17): 位3係DELETED(繼續！)->位4係17(true！)",
    code: `public boolean insert(int k) {
    int m = keys.length, idx = ((k % m) + m) % m, firstDel = -1;
    for (int step = 0; step < m; step++) {
        int cur = (idx + step) % m;
        if (state[cur] == 0) {
            int t = (firstDel != -1) ? firstDel : cur;
            keys[t] = k; state[t] = 1; return true;
        }
        if (state[cur] == 1 && keys[cur] == k) return false;
        if (state[cur] == 2 && firstDel == -1) firstDel = cur;
    }
    if (firstDel != -1) { keys[firstDel] = k; state[firstDel] = 1; return true; }
    return false;
}`
  },
  {
    id: "pred-symmetric-pairs",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lec 12 / hashing.java Q6",
    title: "P6: Symmetric Pairs (搵對稱數對 (x,y) 與 (y,x))",
    subtitle: "用 Merge Sort 排好 index + Binary Search 喺 O(n log n) 解決，唔使作 magic hash",
    time: "O(n log n)",
    space: "O(n)",
    story: "喺 `hashing.java` Q6 入面，直接雙層 loop 要 O(n²)，但如果用返你喺 Q1–Q5 用開嘅「排好 index 再 Binary Search」純演算法，就可以喺 O(n log n) 搞掂，完全唔使作任何 hash constant！只要將所有 (x, y) 按大細（同原位置）排好隊，逐個問 Binary Search：「(y, x) 喺邊度第一次出現？」如果 (x, y) 早過 (y, x) 出現，就收錄佢！",
    logic: [
      "用 Merge Sort 對 row index `order[0..n-1]` 按 `(x, y)` 排序（相同 `(x, y)` 時保留原 index 較細者喺前）。",
      "由 `i = 0` 行到 `n - 1`：用 `lowerBoundPair` 搵 `(x, y)` 第一次出現位，若 `order[selfLo] != i` 代表之前處理過，跳過！",
      "用 `lowerBoundPair` 同 `upperBoundPair` 搵 `(y, x)`：若 `x == y` 要出現 >= 2 次；若 `x != y` 只需存在且 `i < order[revLo]`（即 `(x, y)` 先出現）就加入結果。"
    ],
    example: "pairs = [[1, 2], [3, 4], [2, 1]]\n(1,2) 喺 i=0 出現，(2,1) 喺 i=2 出現 -> 0 < 2 -> 收錄 [1, 2]！\n行到 i=2 (2,1) 時因為 2 > 0 唔會重複收錄！",
    code: `public static int[][] findSymmetricPairs(int[][] pairs) {
    int n = pairs.length;
    if (n < 2) return new int[0][0];
    int[] order = new int[n];
    for (int i = 0; i < n; i++) order[i] = i;
    mergeSortPairs(pairs, order, new int[n], 0, n - 1);

    int[][] tmp = new int[n][2];
    int count = 0;
    for (int i = 0; i < n; i++) {
        int x = pairs[i][0], y = pairs[i][1];
        int selfLo = lowerBoundPair(pairs, order, x, y);
        if (order[selfLo] != i) continue;
        int revLo = lowerBoundPair(pairs, order, y, x);
        int revHi = upperBoundPair(pairs, order, y, x);
        if (x == y) {
            if (revHi - revLo >= 2) { tmp[count][0] = x; tmp[count][1] = y; count++; }
        } else if (revLo < revHi && i < order[revLo]) {
            tmp[count][0] = x; tmp[count][1] = y; count++;
        }
    }
    int[][] res = new int[count][2];
    for (int i = 0; i < count; i++) res[i] = tmp[i];
    return res;
}`
  },
  {
    id: "pred-bottom-up-mergesort",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "Lab 7 (Bottom-up Mergesort)",
    title: "P7: Bottom-Up Iterative Merge Sort (非遞迴合併排序)",
    subtitle: "Lab 7 整份 PDF 專講：由長度 1 開始兩兩合併，寬度每次乘 2",
    time: "Θ(n log n)",
    space: "O(n)",
    story: "Top-down Merge Sort 係由大斬細；Bottom-up 就係由細合大！一開始每 1 格當一組（width = 1），兩兩合併成長度 2；下一輪 width = 2，兩兩合併成長度 4……一直倍增到覆蓋晒成條陣列！Lab 7 特登強調點解要用 `Math.min(left + 2 * width, n)` 防止最尾唔夠長嗰組爆出界！",
    logic: [
      "開一次過重用嘅 `int[] temp = new int[n]`。",
      "外層 `width = 1, 2, 4, 8... < n`。",
      "內層 `left = 0` 每次跳 `2 * width`，條件 `left < n - width`（確保有右半邊先需要 merge！）。",
      "`mid = left + width`，`right = Math.min(left + 2 * width, n)`，呼叫 `mergeRanges(a, temp, left, mid, right)`。"
    ],
    example: "[7, 3, 8, 2, 5, 1]\nwidth=1: [3,7], [2,8], [1,5]\nwidth=2: [2,3,7,8], [1,5] (剩低一組唔使 merge)\nwidth=4: [1,2,3,5,7,8]",
    code: `public static void bottomUpMergeSort(int[] a) {
    int n = a.length;
    int[] temp = new int[n];
    for (int width = 1; width < n; width *= 2) {
        for (int left = 0; left < n - width; left += 2 * width) {
            int mid = left + width;
            int right = left + 2 * width;
            if (right > n) right = n;
            mergeRanges(a, temp, left, mid, right);
        }
    }
}`
  },
  {
    id: "pred-is-complete",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "TreeAlgorithms.java Q1(b) · 高難度 Θ(n)",
    title: "P8: isComplete(Node root) (檢查係咪完全二元樹 — 零 import)",
    subtitle: "功課用咗 java.util.ArrayDeque，考試唔俾 import！用 size(root) + Node[] Queue 解決",
    time: "Θ(n)",
    space: "O(n)",
    story: "完全二元樹 (Complete Binary Tree) 嘅規則好似戲院坐人：由第一排到最後一排、由左至右坐滿，中間唔准跳空位！一旦見到任何一個「空位」(null child)，之後就**絕對唔可以再見到任何實心節點**！因為考試唔俾用 `ArrayDeque`，我哋先用 `O(n)` 計一次總節點數 `n = size(root)`，開一個啱啱好大細嘅 `Node[] q = new Node[n]` 做 BFS！",
    logic: [
      "如果 `root == null` 回傳 `true`。",
      "先呼叫 `int n = size(root)`（`O(n)`），開 `Node[] q = new Node[n]`，`head = 0, tail = 0`，並設 `boolean seenNull = false`。",
      "BFS 逐個節點取出：檢查 `cur.left`（若唔係 null 且 `seenNull == true`，即刻回傳 `false`！若係 null 就設 `seenNull = true`）。",
      "對 `cur.right` 做完全一樣嘅檢查：有左無右 OK（`seenNull` 變 `true`），但無左有右（右仔非 null 但之前已經 `seenNull`）就會即刻回傳 `false`！"
    ],
    example: "樹: 1 (左 2, 右 3)，2 (無左仔, 右 4)：\n1) 睇 1: 推入 2, 3\n2) 睇 2: 左係 null -> seenNull = true；右係 4 (非 null 但 seenNull==true！) -> false！",
    code: `public static boolean isComplete(Node root) {
    if (root == null) return true;
    int n = size(root);
    Node[] q = new Node[n];
    int head = 0, tail = 0;
    q[tail++] = root;
    boolean seenNull = false;

    while (head < tail) {
        Node cur = q[head++];
        if (cur.left != null) {
            if (seenNull) return false;
            q[tail++] = cur.left;
        } else {
            seenNull = true;
        }
        if (cur.right != null) {
            if (seenNull) return false;
            q[tail++] = cur.right;
        } else {
            seenNull = true;
        }
    }
    return true;
}

private static int size(Node root) {
    if (root == null) return 0;
    return 1 + size(root.left) + size(root.right);
}`
  },
  {
    id: "pred-count-one-child",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "TreeAlgorithms.java Q1(a) · Θ(n)",
    title: "P9: countOneChildNodes & countFullNodes (數單親/雙親節點)",
    subtitle: "用 XOR 邏輯 (left == null) != (right == null) 一行判斷「得一個仔」",
    time: "Θ(n)",
    space: "O(h)",
    story: "喺 `TreeAlgorithms.java` Q1(a) 入面有幾個小題目：數葉節點、數「兩個仔都有」(Full Nodes)、同數「啱啱好得一個仔」(One-Child Nodes)。最乾淨嘅寫法係用 Java 嘅 `!=` 當成 XOR：`(root.left == null) != (root.right == null)`，即係「一邊係空、另一邊唔係空」，就啱啱好得一個仔！",
    logic: [
      "Base Case：`if (root == null) return 0;`。",
      "當前節點貢獻：`int cur = ((root.left == null) != (root.right == null)) ? 1 : 0;`。",
      "回傳 `cur + countOneChildNodes(root.left) + countOneChildNodes(root.right)`。"
    ],
    example: "樹: 1 (左 2, 右 3), 2 (左 4, 右 null), 3 (無仔)\n1 有 2 個仔(0) + 2 得 1 個仔(1) + 3 無仔(0) + 4 無仔(0) = 1！",
    code: `public static int countOneChildNodes(Node root) {
    if (root == null) return 0;
    int cur = ((root.left == null) != (root.right == null)) ? 1 : 0;
    return cur + countOneChildNodes(root.left) + countOneChildNodes(root.right);
}`
  },
  {
    id: "pred-adaptive-mergesort",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "MergesortExercises.java Ex 3 · 進階優化",
    title: "P10: Adaptive Merge Sort (利用已有順序將 Best Case 變 O(n))",
    subtitle: "如果左半尾 <= 右半頭，代表兩邊加埋已經排好，直接跳過 merge！",
    time: "Best O(n), Worst Θ(n log n)",
    space: "O(n)",
    story: "功課 `MergesortExercises.java` Ex 3 問：點解標準 Merge Sort 對 `[1, 2, 3, 4, 5, 6, 7, 8]` 依然要 `Θ(n log n)`？因為佢每次都照 copy 去 `aux` 再 merge！只要喺 `merge` 之前加一句檢查：`if (a[mid - 1] <= a[mid]) return;`，咁對於已經排好序嘅陣列，每次只比較 1 次就跳過成個 `merge`，總比較次數變成 `n - 1` 次，即刻變 `O(n)`！",
    logic: [
      "採用 `[lo, hi)` 半開區間寫法：`if (hi - lo <= 1) return;`。",
      "遞迴排好 `[lo, mid)` 同 `[mid, hi)`。",
      "關鍵優化：`if (a[mid - 1] <= a[mid]) return;`（左邊最大 <= 右邊最細，唔使 merge！）。",
      "用 `for` loop 手動複製去 `aux`（唔好用 `Arrays.copyOfRange` 或 `System.arraycopy` 以外嘅 library，手寫 loop 最穩陣）。"
    ],
    example: "a = [1, 2, 3, 4, 5, 6, 7, 8]\n每次都觸發 a[mid - 1] <= a[mid] 提早 return -> 零次寫入 aux -> O(n)！",
    code: `public static void adaptiveMergeSort(int[] a) {
    if (a == null || a.length <= 1) return;
    sortAdaptive(a, new int[a.length], 0, a.length);
}

private static void sortAdaptive(int[] a, int[] aux, int lo, int hi) {
    if (hi - lo <= 1) return;
    int mid = lo + (hi - lo) / 2;
    sortAdaptive(a, aux, lo, mid);
    sortAdaptive(a, aux, mid, hi);
    if (a[mid - 1] <= a[mid]) return; // 已經有序，跳過 merge！

    for (int p = lo; p < hi; p++) aux[p] = a[p];
    int i = lo, j = mid;
    for (int k = lo; k < hi; k++) {
        if (i == mid) a[k] = aux[j++];
        else if (j == hi) a[k] = aux[i++];
        else if (aux[i] <= aux[j]) a[k] = aux[i++];
        else a[k] = aux[j++];
    }
}`
  },
  {
    id: "pred-quickselect",
    group: "PREDICTED QUESTIONS (LEC 9–12 & TUT)",
    lec: "QuicksortExercises.java Ex 2 · 平均 O(n)",
    title: "P11: Quickselect kthSmallest (半開區間 [lo, hi) 搵第 k 細)",
    subtitle: "唔用 Heap，靠 Partition 每次斬走一半，平均 O(n) 搵到第 k 細！",
    time: "Avg O(n), Worst O(n^2)",
    space: "O(1)",
    story: "喺 `QuicksortExercises.java` Ex 2 入面，你要喺 `[lo, hi)` 半開區間寫 `kthSmallest(int[] a, int k)`。用 `a[hi - 1]` 做 pivot 做完 Lomuto partition 後，pivot 會企喺最終位置 `p`。如果 `p == k - 1` 就中！如果 `k - 1 < p` 就只向 `[lo, p)` 搵；否則只向 `[p + 1, hi)` 搵！",
    logic: [
      "檢查合法性：`if (k < 1 || k > a.length) throw new IllegalArgumentException();`。",
      "設 `target = k - 1, lo = 0, hi = a.length`。",
      "當 `hi - lo > 1`：呼叫 `p = partition(a, lo, hi)`；若 `p == target` 回傳 `a[p]`；若 `target < p` 設 `hi = p`；否則 `lo = p + 1`。"
    ],
    example: "a = [7, 2, 6, 3, 5, 1, 4], k = 4 (target = 3)\n1) pivot = 4 -> 分完 4 企喺 index 3 == target -> 即刻回傳 4！",
    code: `public static int quickSelect(int[] a, int k) {
    if (k < 1 || k > a.length) throw new IllegalArgumentException();
    int target = k - 1, lo = 0, hi = a.length;
    while (hi - lo > 1) {
        int p = partitionHalfOpen(a, lo, hi);
        if (p == target) return a[p];
        if (target < p) hi = p;
        else lo = p + 1;
    }
    return a[lo];
}

private static int partitionHalfOpen(int[] a, int lo, int hi) {
    int pivot = a[hi - 1], b = lo;
    for (int i = lo; i < hi - 1; i++) {
        if (a[i] <= pivot) {
            int t = a[b]; a[b] = a[i]; a[i] = t;
            b++;
        }
    }
    int t = a[b]; a[b] = a[hi - 1]; a[hi - 1] = t;
    return b;
}`
  }
];
