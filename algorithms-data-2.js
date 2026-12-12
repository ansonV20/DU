"use strict";

(function () {
  const part2 = [
    // ==================== TREE & BST ====================
    {
      id: "tree-traversals",
      group: "TREE & BST",
      lec: "Lec 8 / Lec 9",
      title: "Tree Traversals (Preorder, Inorder, Postorder, Level-order)",
      subtitle: "行勻成棵樹嘅四種路線：前、中、後、逐層行",
      time: "O(n)",
      space: "O(h) 遞迴 / O(n) Level-order",
      story: "想像一棵家族樹：Preorder 係「家長行先」（先印自己，再行左仔、右仔）；Inorder 係「左中右」（BST 用 Inorder 會自動由細到大印晒出嚟！）；Postorder 係「仔女行先」（計樹高、刪樹必用）；Level-order 係「一層一層點名」，用一個 Queue 排隊就搞掂！",
      logic: [
        "Preorder: Root -> Left -> Right（複製樹、睇結構最啱）。",
        "Inorder: Left -> Root -> Right（BST 嘅 Inorder 一定係由細到大排好序！）。",
        "Postorder: Left -> Right -> Root（計 height、計 subtree 總和最啱）。",
        "Level-order (BFS): 用一個陣列模擬 Queue，先放 root，每次拎一個出嚟印，再將佢嘅左右仔放入隊尾。"
      ],
      example: "樹:     4\n       / \\\n      2   6\n     / \\\n    1   3\nPreorder:    4, 2, 1, 3, 6\nInorder:     1, 2, 3, 4, 6 (排好序！)\nPostorder:   1, 3, 2, 6, 4\nLevel-order: 4, 2, 6, 1, 3",
      code: `static class TreeNode {
    int key;
    TreeNode left, right;
    TreeNode(int k) { key = k; }
}

public static void inorder(TreeNode r) {
    if (r == null) return;
    inorder(r.left);
    System.out.print(r.key + " ");
    inorder(r.right);
}

public static void levelOrder(TreeNode root, int maxNodes) {
    if (root == null) return;
    TreeNode[] q = new TreeNode[maxNodes];
    int head = 0, tail = 0;
    q[tail++] = root;
    while (head < tail) {
        TreeNode cur = q[head++];
        System.out.print(cur.key + " ");
        if (cur.left != null) q[tail++] = cur.left;
        if (cur.right != null) q[tail++] = cur.right;
    }
}`
    },
    {
      id: "bst-ops",
      group: "TREE & BST",
      lec: "Lec 9 / Lab 9",
      title: "BST Search, Insert & Delete (二元搜尋樹三寶)",
      subtitle: "左邊細過自己，右邊大過自己：問路好似玩猜大小",
      time: "Avg O(log n), Worst O(n)",
      space: "O(h)",
      story: "BST 每個路口都有個路牌寫住一個數字：細過路牌行左邊，大過路牌行右邊！搵路同加新屋都好快。但如果要「拆屋」(Delete) 就分三種情況：0 個仔直接拆；1 個仔叫個仔頂上；2 個仔就搵右邊最細嗰個（Inorder Successor）嚟頂替自己個位！",
      logic: [
        "Search / Insert：比較 target 同 cur.key，細就去左邊，大就去右邊，去到 null 就插新 Node。",
        "Delete Case 1 (Leaf)：直接 return null。",
        "Delete Case 2 (得一邊仔)：return 唔係 null 嗰邊。",
        "Delete Case 3 (有齊左右仔)：搵右子樹嘅最細值 succ（一直向左行），將 root.key 改成 succ.key，再去右子樹刪走 succ。"
      ],
      example: "BST: [5, 3, 7, 2, 4, 6, 8]\nDelete 5 (兩個仔)：\n去右邊 [7,6,8] 搵最細 -> 6！\n將 5 換成 6，再喺右邊刪走原本嘅 6 -> 新樹頂係 6！",
      code: `public static TreeNode insertBST(TreeNode root, int key) {
    if (root == null) return new TreeNode(key);
    if (key < root.key) root.left = insertBST(root.left, key);
    else if (key > root.key) root.right = insertBST(root.right, key);
    return root;
}

public static TreeNode deleteBST(TreeNode root, int key) {
    if (root == null) return null;
    if (key < root.key) root.left = deleteBST(root.left, key);
    else if (key > root.key) root.right = deleteBST(root.right, key);
    else {
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;
        TreeNode succ = root.right;
        while (succ.left != null) succ = succ.left;
        root.key = succ.key;
        root.right = deleteBST(root.right, succ.key);
    }
    return root;
}`
    },
    {
      id: "validate-bst",
      group: "TREE & BST",
      lec: "Lec 9 / study/tree.java",
      title: "Validate BST (檢查係咪真 BST)",
      subtitle: "唔可以淨係睇左右仔！成個左子樹都要細過祖先",
      time: "O(n)",
      space: "O(h)",
      story: "好多同學會中伏：以為只要每個點都「左仔 < 自己 < 右仔」就係 BST！錯晒！想像爺爺係 10，爸爸（左仔）係 5，爸爸嘅右仔係 20——雖然 20 > 5，但 20 企喺爺爺 10 嘅左邊，咁就犯規啦！所以每個節點都要帶住一個合法範圍 `(min, max)`！",
      logic: [
        "寫 helper(node, min, max)，代表 node.key 必須嚴格喺 (min, max) 之間。",
        "一開始由 root 開始，範圍係 (-∞, +∞)（用 long 防 Integer.MIN_VALUE 邊界問題）。",
        "行去左仔時，上限收緊做 node.key：helper(node.left, min, node.key)。",
        "行去右仔時，下限收緊做 node.key：helper(node.right, node.key, max)。"
      ],
      example: "   10\n  /  \\\n 5   15\n  \\\n   20  <-- 喺 10 左邊但 > 10！\n去到 20 時範圍係 (5, 10)，20 >= 10 -> 回傳 false！",
      code: `public static boolean isBST(TreeNode root) {
    return checkBST(root, Long.MIN_VALUE, Long.MAX_VALUE);
}

private static boolean checkBST(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.key <= min || node.key >= max) return false;
    return checkBST(node.left, min, node.key)
        && checkBST(node.right, node.key, max);
}`
    },
    {
      id: "lca-and-diameter",
      group: "TREE & BST",
      lec: "Lec 9 (經典面試/考試)",
      title: "Lowest Common Ancestor (LCA) & Tree Diameter",
      subtitle: "搵兩個節點最近嘅「共同祖先」，同埋一棵樹最長嘅路",
      time: "LCA in BST O(h), Diameter O(n)",
      space: "O(h)",
      story: "LCA 就好似兩個表兄弟想搵佢哋最近嘅共同阿公/太公。喺 BST 入面超簡單：如果兩個數都細過你，共同祖先一定喺左邊；兩個都大過你，一定喺右邊；如果一個喺左一個喺右（分叉位！），咁你本人就係 LCA！至於 Tree Diameter（樹直徑），就係搵每個點「左邊最深 + 右邊最深」加埋最大係幾多。",
      logic: [
        "BST LCA：當 p, q 都 < root.key 往左行；都 > root.key 往右行；否則當前 root 就係分叉點（LCA）。",
        "Tree Diameter：用 Postorder 計左右子樹高度 lh, rh，途中更新全局 maxDia = max(maxDia, lh + rh)，並回傳 max(lh, rh) + 1。"
      ],
      example: "BST: 6 為根，左 2 右 8；2 下面有 0 同 4\nLCA(0, 4)：兩個都 < 6 去左邊 2 -> 0 < 2 < 4 (分叉！) -> LCA 係 2！",
      code: `public static TreeNode lcaBST(TreeNode root, int p, int q) {
    while (root != null) {
        if (p < root.key && q < root.key) root = root.left;
        else if (p > root.key && q > root.key) root = root.right;
        else return root;
    }
    return null;
}

private static int maxDia = 0;
public static int diameter(TreeNode root) {
    maxDia = 0;
    depth(root);
    return maxDia;
}
private static int depth(TreeNode n) {
    if (n == null) return 0;
    int l = depth(n.left), r = depth(n.right);
    if (l + r > maxDia) maxDia = l + r;
    return (l > r ? l : r) + 1;
}`
    },

    // ==================== AVL TREE ====================
    {
      id: "avl-rotations",
      group: "AVL TREE",
      lec: "Lec 9 / Lab 10",
      title: "AVL Balance Factor & Four Rotations (LL, RR, LR, RL)",
      subtitle: "樹太斜會變條竹？用「左右旋轉」幫佢平衡返！",
      time: "O(log n)",
      space: "O(h)",
      story: "如果 BST 成日只向一邊生（例如連續加 1, 2, 3, 4, 5），棵樹就會變成一條長長嘅竹，搜尋變返 O(n) 咁慢！AVL 樹規定每個點嘅左右高度差（Balance Factor = lh - rh）最多只可以係 -1, 0, +1。一旦超標（+2 或 -2），就做「體操旋轉」將中間個點推上去做新大佬！",
      logic: [
        "每個 AVLNode 記低自己嘅 height（空樹高度 0，葉高度 1）。",
        "Balance Factor (bf) = height(left) - height(right)。",
        "LL 型（bf > 1 且新 key 插喺左仔嘅左邊）：對當前節點做一次 Right Rotation。",
        "RR 型（bf < -1 且新 key 插喺右仔嘅右邊）：做一次 Left Rotation。",
        "LR 型（左邊太重但插喺左仔右邊）：先對左仔 Left Rotate（變 LL），再對自己 Right Rotate。",
        "RL 型（右邊太重但插喺右仔左邊）：先對右仔 Right Rotate（變 RR），再對自己 Left Rotate。"
      ],
      example: "插入 30, 20, 10 (LL 型)：\n  30 (bf=+2)\n / \n20\n/\n10\nRight Rotate(30) -> 20 升上去做大佬，左 10 右 30！全部 bf = 0。",
      code: `static class AVLNode {
    int key, height = 1;
    AVLNode left, right;
    AVLNode(int k) { key = k; }
}

private static int h(AVLNode n) { return n == null ? 0 : n.height; }
private static void updateH(AVLNode n) {
    int lh = h(n.left), rh = h(n.right);
    n.height = (lh > rh ? lh : rh) + 1;
}
private static int bf(AVLNode n) { return n == null ? 0 : h(n.left) - h(n.right); }

private static AVLNode rightRotate(AVLNode y) {
    AVLNode x = y.left, t2 = x.right;
    x.right = y; y.left = t2;
    updateH(y); updateH(x);
    return x;
}

private static AVLNode leftRotate(AVLNode x) {
    AVLNode y = x.right, t2 = y.left;
    y.left = x; x.right = t2;
    updateH(x); updateH(y);
    return y;
}`
    },
    {
      id: "avl-insert-delete",
      group: "AVL TREE",
      lec: "Lec 9 / Lab 10",
      title: "AVL Insertion & isAVLTree Check",
      subtitle: "插完之後一路返上去更新高度同旋轉修復",
      time: "O(log n) insert / O(n) check",
      space: "O(log n)",
      story: "每次喺 AVL 樹加一個新節點，做法同普通 BST 一樣，但遞迴「行返上去」嗰陣，每經過一個祖先都要重新量下身高（updateH），如果發現左右高低差超過 1，就即刻睇下係 LL、RR、LR 定 RL 然後旋轉搞掂佢！",
      logic: [
        "1) 按普通 BST 遞迴插入 key。",
        "2) 更新當前節點高度 updateH(node)。",
        "3) 計 balance = bf(node)。",
        "4) 根據 balance > 1 / < -1 同 key 嘅大小（或仔嘅 bf），執行 LL / RR / LR / RL 旋轉。",
        "isAVLTree 檢查（study/tree.java）：檢查係咪 BST，同時每個節點 |lh - rh| <= 1（可以用 O(n) postorder 一次過計高度兼檢查）。"
      ],
      example: "插入 10, 30, 20 (RL 型)：\n10 -> 右 30 -> 左 20 (10 嘅 bf = -2, 30 嘅 bf = +1)\nStep 1: RightRotate(30) -> 10 -右-> 20 -右-> 30\nStep 2: LeftRotate(10) -> 20 做根，左 10 右 30！",
      code: `public static AVLNode insertAVL(AVLNode node, int key) {
    if (node == null) return new AVLNode(key);
    if (key < node.key) node.left = insertAVL(node.left, key);
    else if (key > node.key) node.right = insertAVL(node.right, key);
    else return node; // 不插重複

    updateH(node);
    int b = bf(node);
    if (b > 1 && key < node.left.key) return rightRotate(node);       // LL
    if (b < -1 && key > node.right.key) return leftRotate(node);      // RR
    if (b > 1 && key > node.left.key) {                               // LR
        node.left = leftRotate(node.left);
        return rightRotate(node);
    }
    if (b < -1 && key < node.right.key) {                             // RL
        node.right = rightRotate(node.right);
        return leftRotate(node);
    }
    return node;
}`
    },

    // ==================== HEAP & PRIORITY QUEUE ====================
    {
      id: "heap-basics",
      group: "HEAP & PRIORITY QUEUE",
      lec: "Lec 10 / Heap.java",
      title: "Heap Sift Up, Sift Down, Insert & Extract Max",
      subtitle: "用一條普通 Array 就可以扮成一棵「大佬企最頂」嘅完全二元樹",
      time: "Insert/Extract O(log n), Build Heap O(n)",
      space: "O(1) 額外空間",
      story: "Max-Heap 好似一個金字塔公司：老闆（最大值）永遠坐喺 0 號位！任何人（i 號位）嘅細路仔坐喺 `2*i+1` 同 `2*i+2`，老竇坐喺 `(i-1)/2`。有新人入職就放最尾然後「向上爬」(Sift Up) 直到贏唔過老竇；老闆退休就叫最後個員工頂上再「向下沉」(Sift Down) 讓返位俾更大嘅細路。",
      logic: [
        "Insert：放落 a[size++]，呼叫 siftUp(size - 1)，只要大過老竇 `(i-1)/2` 就互換。",
        "Extract Max：記低 ans = a[0]，將最後一個元素 a[--size] 搬去 a[0]，呼叫 siftDown(0)。",
        "Build Heap (Floyd O(n))：由最後一個非葉節點 `n/2 - 1` 倒數到 0 做 siftDown，總時間竟然只需 O(n)！",
        "Heap Sort：先 Build Max-Heap，然後每次將 a[0] 同尾交換再 siftDown 縮小咗嘅 heap。"
      ],
      example: "Build Max-Heap on [3, 9, 2, 1, 4, 5]：\ni=2 (2): 同 5 換 -> [3, 9, 5, 1, 4, 2]\ni=1 (9): 9 > 1, 4 (唔使換)\ni=0 (3): 同大仔 9 換 -> [9, 3, 5, 1, 4, 2] -> 3 同 4 換 -> [9, 4, 5, 1, 3, 2]",
      code: `public static void siftUp(int[] a, int i) {
    while (i > 0) {
        int p = (i - 1) / 2;
        if (a[i] <= a[p]) break;
        int tmp = a[i]; a[i] = a[p]; a[p] = tmp;
        i = p;
    }
}

public static void siftDown(int[] a, int size, int i) {
    while (true) {
        int largest = i, l = 2 * i + 1, r = l + 1;
        if (l < size && a[l] > a[largest]) largest = l;
        if (r < size && a[r] > a[largest]) largest = r;
        if (largest == i) break;
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        i = largest;
    }
}

public static void buildMaxHeap(int[] a) {
    for (int i = a.length / 2 - 1; i >= 0; i--) {
        siftDown(a, a.length, i);
    }
}`
    },
    {
      id: "top-k-heap",
      group: "HEAP & PRIORITY QUEUE",
      lec: "Lec 10 / heap.java Q1 & Q2",
      title: "Top K / K-th Smallest (搵第 K 細)",
      subtitle: "想搵「第 K 細」？反而要用一個大小為 K 嘅 Max-Heap！",
      time: "O(n log k)",
      space: "O(k)",
      story: "想像一個只可以坐 K 個人嘅細課室，我哋想搵全級最矮嘅 K 個同學（第 K 矮就係課室入面最高嗰個！）。每當有新同學嚟，如果佢矮過課室入面「最高嗰個」(Max-Heap 頂部)，就踢走最高嗰個，俾新同學入嚟！行晒全級，Max-Heap 頂部就係第 K 矮！",
      logic: [
        "先將頭 k 個數放入大細為 k 嘅 Max-Heap，buildMaxHeap。",
        "由 index k 行到尾：如果 values[i] < heap[0]（比目前第 k 細仲細），就將 heap[0] 換成 values[i]，再 siftDown(0)。",
        "行完之後，heap[0] 就係第 k 細！（想搵第 k 大就反轉用 Min-Heap）。",
        "點解唔係 O(n log n)？因為個 heap 永遠得 k 咁大，每次調整只需 O(log k)！"
      ],
      example: "values = [5, 3, 8, 1, 2, 7], k = 3\n頭 3 個建 Max-Heap: [8, 3, 5]\n睇 1: 1 < 8 -> 換走 8 -> [5, 3, 1]\n睇 2: 2 < 5 -> 換走 5 -> [3, 2, 1]\n睇 7: 7 >= 3 -> 唔理\n結果 heap[0] = 3 (第 3 細)！",
      code: `public static int kthSmallest(int[] values, int k) {
    int[] heap = new int[k];
    for (int i = 0; i < k; i++) heap[i] = values[i];
    for (int i = k / 2 - 1; i >= 0; i--) siftDownMax(heap, k, i);

    for (int i = k; i < values.length; i++) {
        if (values[i] < heap[0]) {
            heap[0] = values[i];
            siftDownMax(heap, k, 0);
        }
    }
    return heap[0];
}

private static void siftDownMax(int[] h, int size, int i) {
    while (true) {
        int largest = i, l = 2 * i + 1, r = l + 1;
        if (l < size && h[l] > h[largest]) largest = l;
        if (r < size && h[r] > h[largest]) largest = r;
        if (largest == i) break;
        int t = h[i]; h[i] = h[largest]; h[largest] = t;
        i = largest;
    }
}`
    },
    {
      id: "two-heaps",
      group: "HEAP & PRIORITY QUEUE",
      lec: "Lec 11 / heap.java Q3",
      title: "Two Heaps Median (雙堆求數據流中位數)",
      subtitle: "左邊 Max-Heap 裝細嗰半，右邊 Min-Heap 裝大嗰半，O(1) 即刻睇中位數！",
      time: "add O(log n), median O(1)",
      space: "O(n)",
      story: "想像不斷有新同學排隊入禮堂，你要隨時隨地 1 秒答出「企正中間嗰個幾高」。聰明方法係將所有人分兩半：較矮嗰半入「左邊房間」（由高到矮排，最高企門口 -> Max-Heap）；較高嗰半入「右邊房間」（由矮到高排，最矮企門口 -> Min-Heap）。兩間房人數最多只可以差 1 個，咁中位數永遠就係門口嗰 1 個或 2 個人！",
      logic: [
        "維護兩個自動擴容嘅陣列堆：leftMax（Max-Heap，存較細嗰一半）同 rightMin（Min-Heap，存較大嗰一半）。",
        "規定：leftMax 嘅人數永遠等於 rightMin，或者比 rightMin 多 1 個（0 <= leftSize - rightSize <= 1）。",
        "每次 add(val)：先放入 leftMax；為咗確保左邊全部 <= 右邊全部，將 leftMax 頂部彈出放入 rightMin；如果此時 rightSize > leftSize，再將 rightMin 頂部彈返去 leftMax！",
        "median()：如果總數係奇數，回傳 leftMax[0]；偶數就用 long 防溢位計 `(leftMax[0] + (long) rightMin[0]) / 2.0`！"
      ],
      example: "依序加入 5, 15, 1, 3：\n1) add(5): left=[5], right=[] -> median = 5.0\n2) add(15): left=[5], right=[15] -> median = (5+15)/2 = 10.0\n3) add(1): left=[5,1], right=[15] -> median = 5.0\n4) add(3): left=[3,1], right=[5,15] -> median = (3+5)/2 = 4.0",
      code: `public static class MedianStream {
    private int[] leftMax = new int[16];  // Max-Heap (存細嗰半)
    private int[] rightMin = new int[16]; // Min-Heap (存大嗰半)
    private int leftSize = 0, rightSize = 0;

    public void add(int value) {
        pushMax(value);
        pushMin(popMax());
        if (rightSize > leftSize) {
            pushMax(popMin());
        }
    }

    public double median() {
        if (leftSize == 0) throw new IllegalStateException("Empty stream");
        if (leftSize > rightSize) return leftMax[0];
        return ((double) leftMax[0] + (double) rightMin[0]) / 2.0;
    }

    private void pushMax(int v) {
        if (leftSize == leftMax.length) leftMax = grow(leftMax);
        int i = leftSize++;
        leftMax[i] = v;
        while (i > 0) {
            int p = (i - 1) / 2;
            if (leftMax[i] <= leftMax[p]) break;
            int t = leftMax[i]; leftMax[i] = leftMax[p]; leftMax[p] = t;
            i = p;
        }
    }
    private int popMax() {
        int res = leftMax[0];
        leftMax[0] = leftMax[--leftSize];
        int i = 0;
        while (true) {
            int big = i, l = 2 * i + 1, r = l + 1;
            if (l < leftSize && leftMax[l] > leftMax[big]) big = l;
            if (r < leftSize && leftMax[r] > leftMax[big]) big = r;
            if (big == i) break;
            int t = leftMax[i]; leftMax[i] = leftMax[big]; leftMax[big] = t;
            i = big;
        }
        return res;
    }
    private void pushMin(int v) {
        if (rightSize == rightMin.length) rightMin = grow(rightMin);
        int i = rightSize++;
        rightMin[i] = v;
        while (i > 0) {
            int p = (i - 1) / 2;
            if (rightMin[i] >= rightMin[p]) break;
            int t = rightMin[i]; rightMin[i] = rightMin[p]; rightMin[p] = t;
            i = p;
        }
    }
    private int popMin() {
        int res = rightMin[0];
        rightMin[0] = rightMin[--rightSize];
        int i = 0;
        while (true) {
            int small = i, l = 2 * i + 1, r = l + 1;
            if (l < rightSize && rightMin[l] < rightMin[small]) small = l;
            if (r < rightSize && rightMin[r] < rightMin[small]) small = r;
            if (small == i) break;
            int t = rightMin[i]; rightMin[i] = rightMin[small]; rightMin[small] = t;
            i = small;
        }
        return res;
    }
    private int[] grow(int[] old) {
        int[] n = new int[old.length * 2];
        for (int i = 0; i < old.length; i++) n[i] = old[i];
        return n;
    }
}`
    },
    {
      id: "k-way-merge",
      group: "HEAP & PRIORITY QUEUE",
      lec: "Lec 11 (Heap 應用)",
      title: "K-way Merge (用 Min-Heap 合併 K 條有序陣列)",
      subtitle: "K 條排好隊嘅隊伍要合埋，用一個 Min-Heap 每次挑最細嘅排頭",
      time: "O(N log k)",
      space: "O(k)",
      story: "有 K 條已經排好隊嘅小朋友要合併成一條大隊。如果每次用眼望晒 K 個排頭邊個最矮要花 O(k) 時間；改用一個 Min-Heap 裝住呢 K 個排頭，每次 O(log k) 就彈到最矮嗰個出嚟，再將佢後面嗰個同學補返入 Min-Heap！",
      logic: [
        "建立一個裝「陣列編號 arrIdx + 元素位置 elemIdx + 數值 val」嘅 Min-Heap（大小為 k）。",
        "將每條非空陣列嘅第 0 個元素放入 Min-Heap。",
        "每次 pop 出最細嘅節點，寫入結果陣列，如果該陣列仲有下一個元素，就 push 下一個入 Min-Heap。"
      ],
      example: "[[1,4,5], [1,3,4], [2,6]]\nHeap 初始: {1(arr0), 1(arr1), 2(arr2)}\n彈出 1(arr0) -> 補 4(arr0)\n彈出 1(arr1) -> 補 3(arr1)\n一直做到 Heap 空 -> [1, 1, 2, 3, 4, 4, 5, 6]",
      code: `public static int[] mergeKArrays(int[][] arrs) {
    int total = 0, k = arrs.length;
    for (int[] a : arrs) total += a.length;
    int[] res = new int[total];
    // heap[i] = {val, arrIdx, elemIdx}
    int[][] heap = new int[k][3];
    int size = 0;
    for (int i = 0; i < k; i++) {
        if (arrs[i].length > 0) {
            heap[size++] = new int[]{arrs[i][0], i, 0};
        }
    }
    for (int i = size / 2 - 1; i >= 0; i--) downMin3(heap, size, i);

    int out = 0;
    while (size > 0) {
        int[] top = heap[0];
        res[out++] = top[0];
        int aIdx = top[1], eIdx = top[2] + 1;
        if (eIdx < arrs[aIdx].length) {
            heap[0] = new int[]{arrs[aIdx][eIdx], aIdx, eIdx};
        } else {
            heap[0] = heap[--size];
        }
        if (size > 0) downMin3(heap, size, 0);
    }
    return res;
}

private static void downMin3(int[][] h, int size, int i) {
    while (true) {
        int small = i, l = 2 * i + 1, r = l + 1;
        if (l < size && h[l][0] < h[small][0]) small = l;
        if (r < size && h[r][0] < h[small][0]) small = r;
        if (small == i) break;
        int[] t = h[i]; h[i] = h[small]; h[small] = t;
        i = small;
    }
}`
    },

    // ==================== HASHING ====================
    {
      id: "hashing-chaining-probing",
      group: "HASHING",
      lec: "Lec 12",
      title: "Hash Table: Separate Chaining & Probing (雜湊表兩大流派)",
      subtitle: "用「儲物櫃號碼計算機」O(1) 搵嘢，撞櫃點算好？",
      time: "Avg O(1), Worst O(n)",
      space: "O(m)",
      story: "Hash Function 好似一個神奇門牌機：輸入你個名，計出一個儲物櫃號碼 `key % m`。萬一兩個人計出同一個號碼（Collision 撞車），有兩種解決方法：1) **Separate Chaining（拉鏈法）**：一個櫃入面掛一條 Linked List，大家一齊掛入去；2) **Open Addressing（探測法）**：呢個櫃有人？Linear Probing 就行去隔離 `+1` 格睇，Quadratic Probing 就跳 `+1², +2², +3²` 格，Double Hashing 就用第二部機計步長！",
      logic: [
        "Separate Chaining：table[h] 係一條 Linked List 嘅 head，撞車就 insertFirst。",
        "Linear Probing：如果 table[idx] 有人，試 `(h + i) % m`（缺點：容易堆埋一舊 Primary Clustering）。",
        "Quadratic Probing：試 `(h + i*i) % m`。",
        "Double Hashing：試 `(h1 + i * h2) % m`，其中 `h2 = q - (key % q)`（一定要非零且與 m 互質）。",
        "Rehashing：當 Load Factor (n / m) 太高（例如 > 0.7），開一個約 2 倍大嘅新質數表，將所有舊資料重新 hash 放過入去！"
      ],
      example: "m = 7, h(k) = k % 7, 插入 10, 17, 24：\n10 % 7 = 3 -> 放位 3\n17 % 7 = 3 (撞！Linear Probing -> 位 4)\n24 % 7 = 3 (撞！3, 4 都滿 -> 位 5)",
      code: `public static class LinearHashTable {
    private int[] keys;
    private int[] state; // 0=EMPTY, 1=OCCUPIED, 2=DELETED
    private int size = 0;

    public LinearHashTable(int cap) {
        keys = new int[cap];
        state = new int[cap];
    }

    private int hash(int k) {
        int m = keys.length;
        return ((k % m) + m) % m; // 處理負數！
    }

    public void insert(int k) {
        if ((size + 1) * 10 >= keys.length * 7) rehash();
        int idx = hash(k);
        while (state[idx] == 1) {
            if (keys[idx] == k) return;
            idx = (idx + 1) % keys.length;
        }
        keys[idx] = k;
        state[idx] = 1;
        size++;
    }

    public boolean contains(int k) {
        int idx = hash(k), start = idx;
        while (state[idx] != 0) {
            if (state[idx] == 1 && keys[idx] == k) return true;
            idx = (idx + 1) % keys.length;
            if (idx == start) break;
        }
        return false;
    }

    private void rehash() {
        int[] oldK = keys; int[] oldS = state;
        keys = new int[oldK.length * 2 + 1];
        state = new int[keys.length];
        size = 0;
        for (int i = 0; i < oldK.length; i++) {
            if (oldS[i] == 1) insert(oldK[i]);
        }
    }
}`
    },
    {
      id: "hashing-applications",
      group: "HASHING",
      lec: "Lec 12 / hashing.java",
      title: "Index Sorting + Binary Search / Two Pointers (代替 HashMap 嘅純演算法)",
      subtitle: "唔用 java.util.HashMap 亦唔寫額外 Hash class，用 sortedIndices() 純演算法解決功課難題！",
      time: "O(n log n)",
      space: "O(n)",
      story: "喺 `hashing.java` 入面，老師唔准用 `HashMap`，但我哋亦唔使自己作一個複雜嘅 Hash Table class！COMP2011 嘅標準純演算法招式係：**對「index 陣列」做 Merge Sort**（按 `values[idx]` 由細到大排，相等就按原 index 排）。排好之後，相同數字全部黐埋一齊，搵重複、計次數 (firstExactlyK)、距離 <= k (hasNearbyDuplicate)、甚至 Two Sum（雙指標）全部一清二楚！",
      logic: [
        "開 `order[0..n-1]` 存原位置，用 Merge Sort 按 `values[order[i]]` 排序（相等時 `order[i]` 細嘅放前）。",
        "Nearby Duplicate (`j - i <= k`)：掃一次排好序嘅 `order`，相鄰兩個數如果 `values` 相等且 `order[i] - order[i-1] <= k` 就即刻回傳 `true`！",
        "First Exactly K：將相鄰相等嘅 `values` 當一組，組長度 `end - start == k` 時睇佢第一次出現位置 `order[start]` 係咪最細。",
        "Two Sum：用 `left = 0, right = n - 1` 雙指標夾過去，搵到 `values[order[left]] + values[order[right]] == target` 就回傳 `[order[left], order[right]]`！"
      ],
      example: "values = [7, 2, 11, 2], k = 2 (Nearby Duplicate)\nsorted order = [1, 3, 0, 2] (對應數值 2, 2, 7, 11)\n相鄰兩個 2 嘅原位置係 1 同 3 -> 3 - 1 = 2 <= k -> 回傳 true！",
      code: `public static boolean hasNearbyDuplicate(int[] values, int k) {
    if (k <= 0 || values.length < 2) return false;
    int[] order = sortedIndices(values);
    for (int i = 1; i < order.length; i++) {
        if (values[order[i]] == values[order[i - 1]]
                && order[i] - order[i - 1] <= k) {
            return true;
        }
    }
    return false;
}

public static int[] twoSumByIndexSort(int[] values, int target) {
    int[] order = sortedIndices(values);
    int l = 0, r = order.length - 1;
    while (l < r) {
        int sum = values[order[l]] + values[order[r]];
        if (sum == target) return new int[]{order[l], order[r]};
        if (sum < target) l++;
        else r--;
    }
    return new int[]{-1, -1};
}

private static int[] sortedIndices(int[] v) {
    int n = v.length;
    int[] order = new int[n], tmp = new int[n];
    for (int i = 0; i < n; i++) order[i] = i;
    sortIdx(v, order, tmp, 0, n - 1);
    return order;
}

private static void sortIdx(int[] v, int[] ord, int[] tmp, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    sortIdx(v, ord, tmp, lo, mid);
    sortIdx(v, ord, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        boolean leftFirst = v[ord[i]] < v[ord[j]]
            || (v[ord[i]] == v[ord[j]] && ord[i] < ord[j]);
        tmp[k++] = leftFirst ? ord[i++] : ord[j++];
    }
    while (i <= mid) tmp[k++] = ord[i++];
    while (j <= hi) tmp[k++] = ord[j++];
    for (int p = lo; p <= hi; p++) ord[p] = tmp[p];
}`
    },

    // ==================== CLASSIC GRAPH, MATH, DP & STRING ====================
    {
      id: "math-gcd-sieve",
      group: "MATH, GRAPH, DP & STRING",
      lec: "Lab 3 / 數學經典",
      title: "Euclidean GCD, Sieve of Eratosthenes & Binary Exponentiation",
      subtitle: "輾轉相除計公因數、畫掉倍數篩質數、快速計次方",
      time: "GCD O(log n), Sieve O(n log log n)",
      space: "O(1) / O(n)",
      story: "1) GCD (歐幾里得算法)：兩條長短唔同嘅木條，不斷用短嗰條去量長嗰條，剩低幾多就變成新木條，直到啱啱好量盡就係最大公因數！\n2) Sieve (篩質數)：寫低 2 到 N，圈起 2 然後畫走所有 2 嘅倍數；下一個未畫走嘅係 3，圈起再畫走 3 嘅倍數……剩低全部係質數！",
      logic: [
        "GCD：Base case `b == 0` 回傳 `a`；否則遞迴 `gcd(b, a % b)`。",
        "Sieve：開 `boolean[] isComposite = new boolean[n + 1]`，外層 i 由 2 到 sqrt(n)，如果未畫走，內層 j 由 i*i 每次 +i 標記為合數。",
        "Binary Exponentiation (`a^b`)：將次方 b 睇成二進位，b 係奇數就乘入答案，每次將 base 自乘平方、b 除以 2。"
      ],
      example: "gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) -> 6！\nfastPow(2, 10) -> 2^10 = 1024 (只需乘 4 次！)",
      code: `public static int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}

public static long fastPow(long base, long exp) {
    long res = 1;
    while (exp > 0) {
        if ((exp & 1) == 1) res *= base;
        base *= base;
        exp >>= 1;
    }
    return res;
}

public static boolean[] sievePrimes(int n) {
    boolean[] isPrime = new boolean[n + 1];
    for (int i = 2; i <= n; i++) isPrime[i] = true;
    for (int i = 2; i * i <= n; i++) {
        if (isPrime[i]) {
            for (int j = i * i; j <= n; j += i) isPrime[j] = false;
        }
    }
    return isPrime;
}`
    },
    {
      id: "graph-bfs-dfs",
      group: "MATH, GRAPH, DP & STRING",
      lec: "圖論經典 (零 import)",
      title: "Graph BFS & DFS (廣度優先與深度優先搜尋)",
      subtitle: "行迷宮兩大招：一圈圈擴散 (BFS) vs 一條路行到盡頭先回頭 (DFS)",
      time: "O(V² 矩陣) / O(V + E)",
      space: "O(V)",
      story: "去遊樂場搵朋友：\n- **BFS (用 Queue)** 好似掉粒石頭落水池，波紋一圈圈向外擴散：先睇離你 1 步嘅朋友，再睇離你 2 步嘅朋友（所以可以搵到**最少步數路徑**！）。\n- **DFS (用遞迴/Stack)** 好似行迷宮：揀一條路一直行到掘頭巷，先返轉頭試下一條分叉路！",
      logic: [
        "用鄰接矩陣 `int[][] g` 代表圖（`g[u][v] == 1` 代表 u 同 v 相連），`boolean[] vis` 記住行過未（防兜圈）。",
        "BFS：起點入 Queue 並標記 vis[start]=true；每次彈出 u，將所有相連且未去過嘅 v 標記並入 Queue。",
        "DFS：標記 vis[u]=true，對每個相連且未去過嘅 v 遞迴呼叫 dfs(v)。"
      ],
      example: "圖 0-1, 0-2, 1-3, 2-3，由 0 出發：\nBFS 順序: 0 -> 1, 2 -> 3\nDFS 順序: 0 -> 1 -> 3 -> 2",
      code: `public static void bfs(int[][] g, int start) {
    int n = g.length;
    boolean[] vis = new boolean[n];
    int[] q = new int[n];
    int head = 0, tail = 0;
    vis[start] = true;
    q[tail++] = start;
    while (head < tail) {
        int u = q[head++];
        System.out.print(u + " ");
        for (int v = 0; v < n; v++) {
            if (g[u][v] == 1 && !vis[v]) {
                vis[v] = true;
                q[tail++] = v;
            }
        }
    }
}

public static void dfs(int[][] g, int u, boolean[] vis) {
    vis[u] = true;
    System.out.print(u + " ");
    for (int v = 0; v < g.length; v++) {
        if (g[u][v] == 1 && !vis[v]) dfs(g, v, vis);
    }
}`
    },
    {
      id: "dijkstra-union-find",
      group: "MATH, GRAPH, DP & STRING",
      lec: "圖論進階",
      title: "Dijkstra Shortest Path & Union-Find (最短路徑與並查集)",
      subtitle: "Google Maps 點搵最快路線？點知兩個島有冇橋連埋？",
      time: "Dijkstra O(V²), Union-Find ~O(1)",
      space: "O(V)",
      story: "1) **Dijkstra**：你想由屋企去學校（每條路有唔同分鐘數）。每次揀「目前總時間最短、又未確認過」嘅路口企定，然後睇下經佢行去隔離路口會唔會更快（Relaxation）。\n2) **Union-Find (並查集)**：每個小朋友一開始自己做自己「幫派大佬」(parent[i]=i)。兩個人做朋友就將兩個幫派大佬連埋一齊，想知兩個係咪同一幫，只需問佢哋嘅「終極大佬」係咪同一人！",
      logic: [
        "Dijkstra：dist[start]=0，其餘設為 INF。重複 n 次：揀未訪問且 dist 最細嘅 u，標記已訪問，嘗試更新所有鄰居 `dist[u] + w[u][v] < dist[v]`。",
        "Union-Find：find(x) 用 Path Compression（搵大佬順手將沿途所有人直接指去終極大佬）；union(a, b) 將 find(a) 連去 find(b)。"
      ],
      example: "Union-Find: parent=[0,1,2,3]\nunion(0,1) -> 0,1 同大佬\nunion(2,3) -> 2,3 同大佬\nfind(1)==find(2)? false!",
      code: `public static int[] dijkstra(int[][] w, int start) {
    int n = w.length, INF = 1_000_000_000;
    int[] dist = new int[n];
    boolean[] done = new boolean[n];
    for (int i = 0; i < n; i++) dist[i] = INF;
    dist[start] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1 || dist[u] == INF) break;
        done[u] = true;
        for (int v = 0; v < n; v++) {
            if (w[u][v] > 0 && dist[u] + w[u][v] < dist[v]) {
                dist[v] = dist[u] + w[u][v];
            }
        }
    }
    return dist;
}

public static int find(int[] parent, int x) {
    if (parent[x] != x) parent[x] = find(parent, parent[x]);
    return parent[x];
}
public static void union(int[] parent, int a, int b) {
    int ra = find(parent, a), rb = find(parent, b);
    if (ra != rb) parent[ra] = rb;
}`
    },
    {
      id: "dp-knapsack-lis",
      group: "MATH, GRAPH, DP & STRING",
      lec: "Dynamic Programming 經典",
      title: "0/1 Knapsack & Longest Increasing Subsequence (DP 兩大王牌)",
      subtitle: "記住以前計過嘅答案，唔使重複計到天光！",
      time: "Knapsack O(nW), LIS O(n²)",
      space: "O(W) / O(n)",
      story: "去超市大搶購，你個書包最多裝 W 公斤！每件玩具都有重量同開心值（每件只可以攞 0 個或 1 個）。如果用暴力試晒所有組合要 2^n 次，會慢到死！用 DP 表格 `dp[w]` 記住「書包容量為 w 時最多賺到幾多開心值」，逐件玩具考慮「攞定唔攞」，即刻搞掂！",
      logic: [
        "0/1 Knapsack（一維滾動陣列優化）：對於每件物品 (wt, val)，容量 w 必須**由大到小** (`W` 倒數到 `wt`) 更新 `dp[w] = max(dp[w], dp[w - wt] + val)`，先至唔會同一件物品攞兩次！",
        "LIS（最長遞增子序列）：`dp[i]` 代表「以 a[i] 結尾嘅最長遞增長度」，對每個 j < i 如果 `a[j] < a[i]`，就更新 `dp[i] = max(dp[i], dp[j] + 1)`。"
      ],
      example: "Knapsack: W=4, 物品 (wt=1,val=15), (wt=3,val=20), (wt=4,val=30)\ndp[4] 最尾 = max(30, 15+20) = 35！",
      code: `public static int knapsack01(int[] wt, int[] val, int W) {
    int[] dp = new int[W + 1];
    for (int i = 0; i < wt.length; i++) {
        for (int w = W; w >= wt[i]; w--) {
            int take = dp[w - wt[i]] + val[i];
            if (take > dp[w]) dp[w] = take;
        }
    }
    return dp[W];
}

public static int lengthOfLIS(int[] a) {
    if (a.length == 0) return 0;
    int[] dp = new int[a.length];
    int best = 1;
    for (int i = 0; i < a.length; i++) {
        dp[i] = 1;
        for (int j = 0; j < i; j++) {
            if (a[j] < a[i] && dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
        }
        if (dp[i] > best) best = dp[i];
    }
    return best;
}`
    },
    {
      id: "kmp-string",
      group: "MATH, GRAPH, DP & STRING",
      lec: "String 字串匹配經典",
      title: "KMP String Matching (KMP 字串搜尋)",
      subtitle: "撞板唔使由頭再對過，利用「自己同自己重疊」跳過去！",
      time: "O(n + m)",
      space: "O(m)",
      story: "想像你喺一本書搵 \"ABABC\"。對到最後一個字先發現錯咗，笨方法會將成個搜尋詞退返去第 2 個字由頭對過。KMP 好聰明：佢預先睇穿 \"ABAB\" 前面兩個字 \"AB\" 同後面兩個字 \"AB\" 一模一樣！既然啱啱已經對中咗後面個 \"AB\"，不如直接當前面個 \"AB\" 已經對中，繼續向下對就得！",
      logic: [
        "預處理 pattern 建立 `lps[]` (Longest Prefix Suffix) 陣列：lps[i] 記低 pattern[0..i] 最長嘅「前綴等於後綴」長度。",
        "匹配時用指標 i 行 text、j 行 pattern。",
        "如果相等就 `i++, j++`；當 `j == m` 代表搵到一次！",
        "如果不相等且 `j > 0`，i 唔使退後，只需將 `j = lps[j - 1]` 聰明跳回！"
      ],
      example: "text = \"ABABDABACDABABCABAB\", pat = \"ABABC\"\nlps = [0, 0, 1, 2, 0]\n喺第 10 位成功搵到 index 10！",
      code: `public static int kmpSearch(String text, String pat) {
    int n = text.length(), m = pat.length();
    if (m == 0) return 0;
    int[] lps = new int[m];
    for (int i = 1, len = 0; i < m; ) {
        if (pat.charAt(i) == pat.charAt(len)) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (text.charAt(i) == pat.charAt(j)) {
            i++; j++;
            if (j == m) return i - m;
        } else if (j > 0) {
            j = lps[j - 1];
        } else {
            i++;
        }
    }
    return -1;
}`
    }
  ];

  window.COMP2011_ALGORITHMS = (window.COMP2011_ALGORITHMS || []).concat(part2);
})();
