"use strict";

window.COMP2011_ALGORITHMS = [
  // ==================== SEARCHING & DIVIDE-CONQUER ====================
  {
    id: "linear-search",
    group: "SEARCHING & DIVIDE-CONQUER",
    lec: "Lec 1 / Lec 3",
    title: "Linear Search (線性搜尋)",
    subtitle: "由頭行到尾，逐格搵目標",
    time: "O(n)",
    space: "O(1)",
    story: "想像你喺一個亂七八糟嘅玩具箱入面搵一隻紅色 LEGO。因為啲玩具冇排好隊，你只可以由第一件開始，逐件攞起嚟睇：「係咪紅色？唔係，下一件！」直到搵到或者睇晒成個箱為止。",
    logic: [
      "由陣列第 0 格開始，用 for loop 逐格向右行。",
      "每去到一格，就問：a[i] 等唔等於 target？",
      "如果相等，即刻回傳位置 i（收工！）。",
      "如果行晒成條陣列都搵唔到，就回傳 -1 代表無。"
    ],
    example: "陣列 a = [7, 3, 8, 2, 5]，目標 target = 8：\nStep 1: i=0, a[0]=7 != 8\nStep 2: i=1, a[1]=3 != 8\nStep 3: i=2, a[2]=8 == 8 -> 搵到！回傳 index 2。",
    code: `public static int linearSearch(int[] a, int target) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) {
            return i;
        }
    }
    return -1;
}`
  },
  {
    id: "binary-search",
    group: "SEARCHING & DIVIDE-CONQUER",
    lec: "Lec 3 / Lec 6",
    title: "Binary Search (二分搜尋)",
    subtitle: "排好隊先可以玩嘅「估數字」遊戲",
    time: "O(log n)",
    space: "O(1)",
    story: "玩「估 1 到 100 邊個數字」遊戲時，聰明嘅小朋友唔會由 1 逐個估，而係直接估中間「50」！如果對方話「太細」，你就知 1 到 50 全部唔使睇，下次直接估 51 到 100 嘅中間「75」。每次斬一半，好快就估中！",
    logic: [
      "大前提：陣列必須已經由細到大排好序（Sorted）！",
      "設左邊界 lo = 0，右邊界 hi = a.length - 1。",
      "當 lo <= hi，計中間位 mid = lo + (hi - lo) / 2（防溢位）。",
      "如果 a[mid] == target 就回傳 mid；如果 a[mid] < target 就去右邊搵 (lo = mid + 1)；否則去左邊搵 (hi = mid - 1)。"
    ],
    example: "已排序 a = [2, 5, 8, 12, 16, 23]，target = 16：\n1) lo=0, hi=5 -> mid=2, a[2]=8 < 16 -> lo=3\n2) lo=3, hi=5 -> mid=4, a[4]=16 == 16 -> 搵到！回傳 4。",
    code: `public static int binarySearch(int[] a, int target) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`
  },
  {
    id: "lower-upper-bound",
    group: "SEARCHING & DIVIDE-CONQUER",
    lec: "Lec 6 / Hashing Lab",
    title: "Lower Bound & Upper Bound (上下界搜尋)",
    subtitle: "有重複數字時，搵第一個同最後一個位置",
    time: "O(log n)",
    space: "O(1)",
    story: "想像有一排身高排好隊嘅同學：[120, 130, 130, 130, 140]。老師想搵「第一個 >= 130 嘅同學」（Lower Bound），同「第一個 > 130 嘅同學」（Upper Bound）。就算中間撞到 130，都唔好即刻停，要繼續向左（或者向右）推到盡頭！",
    logic: [
      "Lower Bound：搵第一個符合 a[i] >= target 嘅 index。",
      "當 a[mid] >= target 時，mid 可能係答案但左邊可能仲有，所以縮右邊界 hi = mid。",
      "Upper Bound：搵第一個符合 a[i] > target 嘅 index（只需要將 >= 改成 >）。",
      "小秘訣：target 出現次數 = upperBound(a, target) - lowerBound(a, target)。"
    ],
    example: "a = [10, 20, 20, 20, 30]，target = 20：\nlowerBound -> index 1（第一個 20）\nupperBound -> index 4（第一個 > 20 嘅 30）\n所以 20 出現咗 4 - 1 = 3 次！",
    code: `public static int lowerBound(int[] a, int target) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

public static int upperBound(int[] a, int target) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`
  },
  {
    id: "peak-finding",
    group: "SEARCHING & DIVIDE-CONQUER",
    lec: "Lec 6 (Practice.java)",
    title: "1D Peak Finding (搵山頂)",
    subtitle: "唔使排好隊都可以用二分法搵「局部最高點」",
    time: "O(log n)",
    space: "O(1)",
    story: "想像你行山，想搵一個「山頂」（比左邊同右邊都高或者一樣高）。你企喺中間望下右邊：如果右邊條路向上斜（a[mid] < a[mid+1]），咁向右行一定會撞到一個山頂！相反，如果左邊向上斜，就向左行。",
    logic: [
      "設 lo = 0, hi = a.length - 1。",
      "睇中間位 mid：如果 a[mid] < a[mid + 1]，代表右邊上緊斜，山頂一定喺右半邊（lo = mid + 1）。",
      "否則代表左邊（包括 mid 自己）已經係下坡或者平地，山頂一定喺左半邊（hi = mid）。",
      "當 lo == hi 時，嗰格就保證係一個 Peak！"
    ],
    example: "a = [1, 3, 20, 4, 1, 0]：\n1) lo=0, hi=5 -> mid=2, a[2]=20 >= a[3]=4 -> hi=2\n2) lo=0, hi=2 -> mid=1, a[1]=3 < a[2]=20 -> lo=2\n3) lo == hi == 2 -> 回傳 index 2 (數值 20)。",
    code: `public static int findPeak(int[] a) {
    int lo = 0, hi = a.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[mid + 1]) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    return lo;
}`
  },
  {
    id: "binary-search-answer",
    group: "SEARCHING & DIVIDE-CONQUER",
    lec: "Lec 6 (應用)",
    title: "Binary Search on Answer (二分答案)",
    subtitle: "唔係喺陣列搵數，而係直接估「最細/最大可行答案」",
    time: "O(n log M)",
    space: "O(1)",
    story: "假設你要喺 D 日內運晒一堆重物，每日架貨車最多載重 W。如果 W=100 夠運，咁 W=101 一定都夠運！既然「夠唔夠運」有單調性（由唔得變做得），我哋就可以用二分法直接估 W！",
    logic: [
      "搵出答案可能出現嘅範圍 [lo, hi]（例如貨車最細載重 = 最重嗰件貨，最大 = 全部貨總和）。",
      "估中間值 mid，寫一個 canFinish(mid) 檢查呢個答案得唔得。",
      "如果得，試下縮細少少（hi = mid，睇下有冇更慳嘅方法）；如果唔得，就一定要加大（lo = mid + 1）。",
      "最後 lo 就係最細嘅合法答案。"
    ],
    example: "貨重量 weights = [1, 2, 3, 4, 5], D = 3 日：\n試 W = 8 -> [1,2,3], [4], [5] (3日得！)\n試 W = 6 -> [1,2,3], [4], [5] (3日得！)\n試 W = 5 -> [1,2], [3], [4], [5] (要4日唔得！)\n答案 = 6。",
    code: `public static int shipWithinDays(int[] weights, int days) {
    int lo = 0, hi = 0;
    for (int w : weights) {
        if (w > lo) lo = w;
        hi += w;
    }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canShip(weights, days, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

private static boolean canShip(int[] w, int days, int cap) {
    int used = 1, cur = 0;
    for (int x : w) {
        if (cur + x > cap) { used++; cur = 0; }
        cur += x;
    }
    return used <= days;
}`
  },
  {
    id: "quickselect",
    group: "SEARCHING & DIVIDE-CONQUER",
    lec: "Lec 7",
    title: "Quickselect (快速選擇第 K 細)",
    subtitle: "借用 Quicksort 嘅分組技巧，唔使排晒全部就搵到第 K 細",
    time: "Avg O(n), Worst O(n²)",
    space: "O(1)",
    story: "你想知全班第 5 高係邊個，其實唔使幫全班由矮到高排晒隊！你可以隨便揀一個同學做「基準」，矮過佢嘅企左邊，高過佢嘅企右邊。如果左邊有 8 個人，咁第 5 高一定喺左邊嗰堆，右邊全部唔使理！",
    logic: [
      "用 Lomuto Partition 揀 a[hi] 做 pivot，將細過等於 pivot 嘅數放左邊，pivot 最終企喺位 p。",
      "如果 p == k - 1（因為 index 由 0 計），咁 a[p] 就係第 k 細，即刻回傳！",
      "如果 p > k - 1，只去左邊 [lo, p - 1] 繼續搵。",
      "如果 p < k - 1，只去右邊 [p + 1, hi] 繼續搵。"
    ],
    example: "a = [7, 3, 8, 2, 5]，搵第 2 細 (targetIdx = 1)：\n1) pivot=5 -> 分完變 [3, 2, 5, 8, 7]，5 企喺 index 2。\n2) 2 > 1 -> 去左邊 [3, 2] 搵！\n3) pivot=2 -> 2 企喺 index 0 -> 0 < 1 -> 去右邊 [3] -> 回傳 3！",
    code: `public static int quickSelect(int[] a, int k) {
    int lo = 0, hi = a.length - 1, target = k - 1;
    while (lo <= hi) {
        int p = partition(a, lo, hi);
        if (p == target) return a[p];
        if (p < target) lo = p + 1;
        else hi = p - 1;
    }
    return -1;
}

private static int partition(int[] a, int lo, int hi) {
    int pivot = a[hi], next = lo;
    for (int i = lo; i < hi; i++) {
        if (a[i] <= pivot) {
            int t = a[next]; a[next] = a[i]; a[i] = t;
            next++;
        }
    }
    int t = a[next]; a[next] = a[hi]; a[hi] = t;
    return next;
}`
  },

  // ==================== SORTING & INVERSIONS ====================
  {
    id: "bubble-sort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 1 / Lab 2",
    title: "Bubble Sort (冒泡排序)",
    subtitle: "大泡泡逐個浮去最尾，冇交換就提早收工",
    time: "Best O(n), Worst O(n²)",
    space: "O(1)",
    story: "好似汽水入面嘅氣泡咁，每次比較相鄰兩個小朋友，如果左邊高過右邊就交換位置。行完一轉，最高嗰個一定會「浮」到去最後尾！如果有一轉完全冇人交換，即係已經排好隊，可以提早放學！",
    logic: [
      "外層迴圈控制右邊界 end，由尾縮到 1。",
      "內層由 0 行到 end - 1，比較 a[j] 同 a[j+1]，左大過右就 swap。",
      "用 boolean changed 記錄呢一轉有冇換過位。",
      "如果成轉都冇 swap（!changed），即刻 break 提早結束（Best Case O(n)）。"
    ],
    example: "[4, 2, 3, 1]\n第 1 轉: [2, 3, 1, 4] (4 浮到尾)\n第 2 轉: [2, 1, 3, 4] (3 企好)\n第 3 轉: [1, 2, 3, 4] (2 企好，完成！)",
    code: `public static void bubbleSort(int[] a) {
    for (int end = a.length - 1; end > 0; end--) {
        boolean changed = false;
        for (int j = 0; j < end; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;
                changed = true;
            }
        }
        if (!changed) break;
    }
}`
  },
  {
    id: "selection-sort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 1 / Lab 2",
    title: "Selection Sort (選擇排序)",
    subtitle: "每次喺未排好嘅堆入面揀最細嗰個放最前",
    time: "O(n²)",
    space: "O(1)",
    story: "你面前有一堆亂放嘅數字卡。你每次用眼掃一次所有未排好嘅卡，搵出最細嗰張，然後直接同最前面未排好嘅卡交換。好處係交換次數好少，但就算已經排好隊佢都會照掃晒。",
    logic: [
      "i 由 0 行到 n - 2，代表「下一個要放最細數嘅位置」。",
      "假設 min = i，用 j 由 i + 1 掃到尾搵出真正最細嘅 index。",
      "將 a[i] 同 a[min] 交換。"
    ],
    example: "[4, 2, 3, 1]\ni=0: 搵到最細 1，同 4 換 -> [1, 2, 3, 4]\ni=1: 搵到最細 2，唔使郁 -> [1, 2, 3, 4]\ni=2: 搵到最細 3，唔使郁 -> [1, 2, 3, 4]",
    code: `public static void selectionSort(int[] a) {
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }
        int tmp = a[i]; a[i] = a[min]; a[min] = tmp;
    }
}`
  },
  {
    id: "insertion-sort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 1 / Lab 2",
    title: "Insertion Sort (插入排序)",
    subtitle: "好似打啤牌咁，將新牌插入左手排好嘅牌入面",
    time: "Best O(n), Worst O(n²)",
    space: "O(1)",
    story: "玩 UNO 或者鋤大 D 時，你左手揸住啲已經排好大細嘅牌。每抽一張新牌，你就由右向左睇，將佢「插」入啱嘅空位。如果副牌本身差唔多排好，Insertion Sort 會快到飛起！",
    logic: [
      "假設第 0 張已經排好。i 由 1 開始逐個攞新元素 key = a[i]。",
      "j 由 i - 1 開始向左睇，只要 a[j] > key，就將 a[j] 向右推一格（a[j + 1] = a[j]）。",
      "推到停低，將 key 放入 a[j + 1]。"
    ],
    example: "[4, 2, 3, 1]\ni=1 (key=2): 4 右移 -> [2, 4, 3, 1]\ni=2 (key=3): 4 右移 -> [2, 3, 4, 1]\ni=3 (key=1): 4,3,2 全右移 -> [1, 2, 3, 4]",
    code: `public static void insertionSort(int[] a) {
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}`
  },
  {
    id: "merge-sort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 7 / Lab 7",
    title: "Merge Sort (合併排序)",
    subtitle: "將大問題一分為二，排好再「拉鏈式」合併",
    time: "Θ(n log n)",
    space: "O(n)",
    story: "老師要幫 100 份試卷排分數，一個人排太慢，於是斬半俾兩個同學每人排 50 份，同學又再斬半俾其他人……直到每人得 1 份（一定排好！）。之後每次將兩疊排好嘅卷，比較最面嗰張，細啲嘅放落新疊，好似拉拉鏈咁合埋！",
    logic: [
      "Base case：如果 lo >= hi（得 1 個或 0 個元素），直接 return。",
      "計中點 mid = lo + (hi - lo) / 2，遞迴排好左半 [lo..mid] 同右半 [mid+1..hi]。",
      "用臨時陣列 tmp 複製左右兩半，再用雙指標 i, j 比較，較細（或者相等時左邊優先，保持 Stable）放回原陣列。"
    ],
    example: "[7, 3, 8, 2]\n斬半 -> [7, 3] 同 [8, 2]\n再斬 -> [7],[3] 合併成 [3,7]；[8],[2] 合併成 [2,8]\n最後合併 [3,7] 同 [2,8] -> [2, 3, 7, 8]",
    code: `public static void mergeSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, lo, mid);
    mergeSort(a, mid + 1, hi);
    merge(a, lo, mid, hi);
}

private static void merge(int[] a, int lo, int mid, int hi) {
    int[] tmp = new int[hi - lo + 1];
    int i = lo, j = mid + 1, k = 0;
    while (i <= mid && j <= hi) {
        tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (int p = 0; p < tmp.length; p++) {
        a[lo + p] = tmp[p];
    }
}`
  },
  {
    id: "count-inversions",
    group: "SORTING & INVERSIONS",
    lec: "Lec 7 (經典必考)",
    title: "Count Inversions (計算逆序對)",
    subtitle: "用 Merge Sort 順手數出有幾多對「大蝦細」排錯位",
    time: "O(n log n)",
    space: "O(n)",
    story: "如果一條隊入面，企喺前面嘅人反而比後面嘅人高（i < j 但 a[i] > a[j]），我哋就叫佢做一對「逆序對 (Inversion)」。暴力數要 O(n²)，但用 Merge Sort 合併時，只要右邊個數 a[j] 細過左邊 a[i]，因為左邊已經排好序，所以左邊由 i 到 mid 嘅所有數都大過 a[j]，一嘢就可以加 (mid - i + 1) 對！",
    logic: [
      "基本架構同 Merge Sort 一模一樣，只係函式會回傳一個 long 統計逆序對總數。",
      "總數 = 左半內部逆序對 + 右半內部逆序對 + 合併時跨兩邊嘅逆序對。",
      "合併時，如果 a[i] <= a[j]，冇逆序對；如果 a[i] > a[j]，代表 a[i..mid] 全部都大過 a[j]！",
      "所以 count += (mid - i + 1)，再將 a[j] 放入 tmp。"
    ],
    example: "a = [2, 4, 1, 3, 5]\n左半 [2, 4, 1] -> [1, 2, 4] (產生 2 對: (2,1),(4,1))\n右半 [3, 5] -> 0 對\n合併 [1, 2, 4] 同 [3, 5]：當放 3 時，左邊得返 [4] 未放，4 > 3 -> 加 1 對 (4,3)！\n總共 2 + 0 + 1 = 3 對。",
    code: `public static long countInversions(int[] a, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long count = 0;
    count += countInversions(a, lo, mid);
    count += countInversions(a, mid + 1, hi);
    count += mergeAndCount(a, lo, mid, hi);
    return count;
}

private static long mergeAndCount(int[] a, int lo, int mid, int hi) {
    int[] tmp = new int[hi - lo + 1];
    int i = lo, j = mid + 1, k = 0;
    long inv = 0;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];
        } else {
            inv += (mid - i + 1); // 左邊剩低全部都大過 a[j]
            tmp[k++] = a[j++];
        }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (int p = 0; p < tmp.length; p++) a[lo + p] = tmp[p];
    return inv;
}`
  },
  {
    id: "quicksort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 7",
    title: "Quicksort (快速排序)",
    subtitle: "搵一個「基準人」，細過佢企左邊，大過佢企右邊",
    time: "Avg O(n log n), Worst O(n²)",
    space: "O(log n) stack",
    story: "體育堂排隊，老師隨便叫最後一位同學出嚟做「基準 (Pivot)」。矮過佢嘅全部企去左邊，高過佢嘅全部企去右邊，基準企正中間。呢位同學嘅位置就永遠固定咗！跟住左邊同右邊各自重複呢個動作。",
    logic: [
      "Base case：lo >= hi 就 return。",
      "Lomuto 分區：揀 pivot = a[hi]，用指標 next 標記「細過等於 pivot 嘅區間尾」。",
      "掃描 lo 到 hi - 1，見到 a[scan] <= pivot 就同 a[next] 交換並 next++。",
      "最後將 pivot 同 a[next] 交換，再遞迴排 [lo..next-1] 同 [next+1..hi]。"
    ],
    example: "[7, 3, 8, 2, 5] (pivot = 5)\n掃描後細過 5 嘅 (3, 2) 移去左邊 -> [3, 2, 5, 8, 7]\n5 已經喺正位！再排 [3, 2] 同 [8, 7] -> [2, 3, 5, 7, 8]。",
    code: `public static void quickSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi], next = lo;
    for (int scan = lo; scan < hi; scan++) {
        if (a[scan] <= pivot) {
            int tmp = a[next]; a[next] = a[scan]; a[scan] = tmp;
            next++;
        }
    }
    int tmp = a[next]; a[next] = a[hi]; a[hi] = tmp;
    quickSort(a, lo, next - 1);
    quickSort(a, next + 1, hi);
}`
  },
  {
    id: "counting-sort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 7 (線性排序)",
    title: "Counting Sort (計數排序)",
    subtitle: "唔比較大細，直接數每款數字有幾多個",
    time: "O(n + k)",
    space: "O(k)",
    story: "假設你要幫全級同學嘅測驗分數（0 到 10 分）排序。你唔使互相比較，直接畫 11 個格仔（0號格到10號格），數下有幾多個 0 分、幾多個 1 分……最後按格仔順序寫返出嚟就搞掂！",
    logic: [
      "搵出陣列入面嘅最大值 max（假設所有數 >= 0）。",
      "開一個 count[max + 1] 陣列，統計每個數字出現幾多次。",
      "為咗保持 Stability（穩定性），可以計前綴和（或者簡單版直接由 0 到 max 逐個印返入原陣列）。",
      "注意：如果數字範圍 k 好大（例如 10 億），就唔適合用。"
    ],
    example: "a = [4, 2, 2, 8, 3, 3, 1]\ncount[1]=1, count[2]=2, count[3]=2, count[4]=1, count[8]=1\n依序倒返出嚟：[1, 2, 2, 3, 3, 4, 8]。",
    code: `public static void countingSort(int[] a) {
    if (a.length == 0) return;
    int max = a[0];
    for (int x : a) if (x > max) max = x;
    int[] count = new int[max + 1];
    for (int x : a) count[x]++;
    int idx = 0;
    for (int v = 0; v <= max; v++) {
        while (count[v]-- > 0) {
            a[idx++] = v;
        }
    }
}`
  },
  {
    id: "radix-sort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 7 (線性排序)",
    title: "Radix Sort (基數排序)",
    subtitle: "先排個位、再排十位、再排百位",
    time: "O(d · (n + 10))",
    space: "O(n)",
    story: "想像有一堆三位數卡片，我哋用 Counting Sort 幫佢哋分 0–9 號桶。第一輪只睇「個位」分桶收返埋；第二輪只睇「十位」分桶；第三輪只睇「百位」。因為每輪都保持原本相對順序（Stable），排完最高位就成疊整齊晒！",
    logic: [
      "搵出最大數 max，決定要排幾多位（exp = 1, 10, 100... 直到 max / exp == 0）。",
      "對每一個位數 exp，用 Counting Sort（桶大小為 10，即 0..9）做一次穩定排序。",
      "必須由後向前放回 output 陣列，先可以保證相同數位嘅原本先後次序不變。"
    ],
    example: "a = [170, 45, 75, 90, 802, 24]\n個位排序 -> [170, 90, 802, 24, 45, 75]\n十位排序 -> [802, 24, 45, 170, 75, 90]\n百位排序 -> [24, 45, 75, 90, 170, 802]",
    code: `public static void radixSort(int[] a) {
    if (a.length == 0) return;
    int max = a[0];
    for (int x : a) if (x > max) max = x;
    int[] out = new int[a.length];
    for (int exp = 1; max / exp > 0; exp *= 10) {
        int[] count = new int[10];
        for (int x : a) count[(x / exp) % 10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i - 1];
        for (int i = a.length - 1; i >= 0; i--) {
            int d = (a[i] / exp) % 10;
            out[--count[d]] = a[i];
        }
        for (int i = 0; i < a.length; i++) a[i] = out[i];
    }
}`
  },
  {
    id: "shell-sort",
    group: "SORTING & INVERSIONS",
    lec: "Lec 7",
    title: "Shell Sort (希爾排序)",
    subtitle: "Insertion Sort 嘅升級版：先大步跳住排，再細步微調",
    time: "約 O(n^1.3) ~ O(n²)",
    space: "O(1)",
    story: "普通 Insertion Sort 如果最細嘅數喺最尾，要一格一格慢慢搬去最頭好辛苦。Shell Sort 就聰明啲：一開始隔 gap = n/2 格做一次 Insertion Sort，等啲大細相差好遠嘅數「大步跳」去啱嘅方向；之後 gap 越縮越細，最後 gap = 1 就好快排完！",
    logic: [
      "設定初始步長 gap = n / 2，每次迴圈 gap /= 2，直到 gap == 0。",
      "對每個 gap，由 i = gap 行到 n - 1，對相隔 gap 嘅元素做 Insertion Sort。",
      "最後 gap = 1 時，陣列已經大致排好，所以好快完成。"
    ],
    example: "a = [8, 3, 5, 1, 4, 2] (n=6)\ngap=3: 比較 (8,1), (3,4), (5,2) -> [1, 3, 2, 8, 4, 5]\ngap=1: 做普通 Insertion Sort -> [1, 2, 3, 4, 5, 8]",
    code: `public static void shellSort(int[] a) {
    int n = a.length;
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = a[i];
            int j = i;
            while (j >= gap && a[j - gap] > temp) {
                a[j] = a[j - gap];
                j -= gap;
            }
            a[j] = temp;
        }
    }
}`
  },

  // ==================== ARRAY TECHNIQUES ====================
  {
    id: "two-pointers",
    group: "ARRAY TECHNIQUES",
    lec: "Lec 2 / study.java",
    title: "Two Pointers (雙指標)",
    subtitle: "左右兩隻手指一齊行，O(n) 解決配對問題",
    time: "O(n)",
    space: "O(1)",
    story: "想像有一排由細到大排好嘅價錢牌 [2, 4, 7, 11, 15]，你想買兩件加埋啱啱好 $15 嘅禮物。左手手指指住最平 ($2)，右手手指指住最貴 ($15)：加埋 $17 太貴啦，右手向左移一格 ($11)；$2+$11=$13 太平，左手向右移一格 ($4)；$4+$11=$15 啱啱好！",
    logic: [
      "如果陣列已排序，用 left = 0 同 right = n - 1 兩隻指標由兩端向中間行。",
      "計 sum = a[left] + a[right]。",
      "如果 sum == target 就搵到；sum < target 就 left++（加大總和）；sum > target 就 right--（減細總和）。",
      "雙指標仲可以用喺「去重複」、「反轉陣列」等題目。"
    ],
    example: "a = [2, 4, 7, 11, 15], target = 15\n1) L=0(2), R=4(15) -> sum=17 > 15 -> R--\n2) L=0(2), R=3(11) -> sum=13 < 15 -> L++\n3) L=1(4), R=3(11) -> sum=15 == 15 -> 搵到 [1, 3]！",
    code: `public static int[] twoSumSorted(int[] a, int target) {
    int left = 0, right = a.length - 1;
    while (left < right) {
        int sum = a[left] + a[right];
        if (sum == target) return new int[]{left, right};
        if (sum < target) left++;
        else right--;
    }
    return new int[]{-1, -1};
}`
  },
  {
    id: "sliding-window",
    group: "ARRAY TECHNIQUES",
    lec: "Lec 2 / 常見考題",
    title: "Sliding Window (滑動視窗)",
    subtitle: "用一個框框向右滑動，唔使每次由頭加過",
    time: "O(n)",
    space: "O(1)",
    story: "你想知連續 3 日邊 3 日儲到最多零用錢。第一格 [10, 20, 5] 加埋係 35。到下一日 [20, 5, 30]，你唔使重新加過，只需要減走左邊跌出去嘅 10，加埋右邊新入嚟嘅 30（35 - 10 + 30 = 55），快好多！",
    logic: [
      "先將頭 k 個元素加埋，得出第一個視窗總和 windowSum，設 maxSum = windowSum。",
      "i 由 k 開始行到 n - 1：每次加上新入嚟嘅 a[i]，減走跌出去嘅 a[i - k]。",
      "更新 maxSum = Math.max(maxSum, windowSum)。"
    ],
    example: "a = [2, 1, 5, 1, 3, 2], k = 3\n視窗 [2,1,5] sum=8\n滑右: 8 - 2 + 1 = 7 ([1,5,1])\n滑右: 7 - 1 + 3 = 9 ([5,1,3]) <- 最大！\n滑右: 9 - 5 + 2 = 6 ([1,3,2])",
    code: `public static int maxSumWindow(int[] a, int k) {
    if (a.length < k || k <= 0) return 0;
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += a[i];
    int maxSum = windowSum;
    for (int i = k; i < a.length; i++) {
        windowSum += a[i] - a[i - k];
        if (windowSum > maxSum) maxSum = windowSum;
    }
    return maxSum;
}`
  },
  {
    id: "prefix-sum",
    group: "ARRAY TECHNIQUES",
    lec: "Lec 2",
    title: "Prefix Sum (前綴和)",
    subtitle: "預先記低「由第 0 日到今日總共儲咗幾多錢」",
    time: "Build O(n), Query O(1)",
    space: "O(n)",
    story: "如果媽媽成日問你：「第 3 日到第 7 日總共使咗幾多錢？」如果你預先寫低每日累積總數 prefix[i]，要知第 3 到第 7 日使咗幾多，只需要用「第 7 日總數 - 第 2 日總數」就一秒計到！",
    logic: [
      "開一個長度為 n + 1 嘅陣列 pref，pref[0] = 0。",
      "pref[i + 1] = pref[i] + a[i]（代表頭 i+1 個數嘅總和）。",
      "想問閉區間 [l, r] 總和時，答案就係 pref[r + 1] - pref[l]，O(1) 秒答！"
    ],
    example: "a = [3, 1, 4, 1, 5]\npref = [0, 3, 4, 8, 9, 14]\n問 index 1 到 3 總和 (1+4+1)：\npref[4] - pref[1] = 9 - 3 = 6！",
    code: `public static int[] buildPrefix(int[] a) {
    int[] pref = new int[a.length + 1];
    for (int i = 0; i < a.length; i++) {
        pref[i + 1] = pref[i] + a[i];
    }
    return pref;
}

public static int rangeSum(int[] pref, int l, int r) {
    return pref[r + 1] - pref[l];
}`
  },
  {
    id: "difference-array",
    group: "ARRAY TECHNIQUES",
    lec: "陣列技巧",
    title: "Difference Array (差分陣列)",
    subtitle: "區間一齊加數？只需頭加尾減，最後一次過還原！",
    time: "Update O(1), Build O(n)",
    space: "O(n)",
    story: "巴士上有 5 個站，有 10 個乘客喺第 1 站上車、第 4 站落車。你唔使喺第 1, 2, 3 站逐個記錄「+10」，只需要喺第 1 站寫「+10」、第 4 站寫「-10」。最後由頭到尾加一次前綴和，就知每個站車上有幾多人！",
    logic: [
      "開一個長度 n + 1 嘅差分陣列 diff（初始全 0）。",
      "要將區間 [l, r] 全部加 val：只需 diff[l] += val 同 diff[r + 1] -= val。",
      "全部操作做完後，對 diff 做一次前綴和就係最終每個位置嘅增量。"
    ],
    example: "長度 n=5，對 [1, 3] 加 10：\ndiff = [0, +10, 0, 0, -10, 0]\n還原（前綴和）-> [0, 10, 10, 10, 0]",
    code: `public static void rangeAdd(int[] diff, int l, int r, int val) {
    diff[l] += val;
    if (r + 1 < diff.length) diff[r + 1] -= val;
}

public static int[] restoreFromDiff(int[] diff, int n) {
    int[] res = new int[n];
    int running = 0;
    for (int i = 0; i < n; i++) {
        running += diff[i];
        res[i] = running;
    }
    return res;
}`
  },
  {
    id: "kadane",
    group: "ARRAY TECHNIQUES",
    lec: "Lec 6 / 經典 DP",
    title: "Kadane's Algorithm (最大子陣列和)",
    subtitle: "正數就繼續儲，負數包袱太重就掉咗佢重新開始！",
    time: "O(n)",
    space: "O(1)",
    story: "你沿路行街執錢（有時會踩到扣錢陷阱）。行到每一步，你都問自己：「帶著之前累積嘅錢好，定係由呢一格重新開始好？」如果之前累積變咗負數（拖累你），不如即刻放棄之前嗰段，由眼前呢一格重新出發！",
    logic: [
      "設 cur = a[0]（以當前結尾嘅最大和），best = a[0]（全局最大和）。",
      "由 i = 1 行到 n - 1：cur = Math.max(a[i], cur + a[i])。",
      "每次更新 best = Math.max(best, cur)。"
    ],
    example: "a = [-2, 1, -3, 4, -1, 2, 1, -5]\ncur: -2 -> 1 -> -2 -> 4 -> 3 -> 5 -> 6 -> 1\n過程中 best 最大去到 6 (由 [4, -1, 2, 1] 組成)。",
    code: `public static int maxSubarray(int[] a) {
    int cur = a[0], best = a[0];
    for (int i = 1; i < a.length; i++) {
        cur = (cur + a[i] > a[i]) ? (cur + a[i]) : a[i];
        if (cur > best) best = cur;
    }
    return best;
}`
  },
  {
    id: "merge-intervals",
    group: "ARRAY TECHNIQUES",
    lec: "排序應用",
    title: "Merge Intervals (合併重疊區間)",
    subtitle: "將撞期嘅時間段合埋做一個大時段",
    time: "O(n log n)",
    space: "O(n)",
    story: "你有幾張行程表：[1點–3點]、[2點–6點]、[8點–10點]。先按開始時間排好隊，跟住睇下一個行程有冇同上一個撞期（開始時間 <= 上一個結束時間）。有撞期就合埋延長結束時間！",
    logic: [
      "先將所有區間按 start 由細到大排序（可以用簡單手寫 Quick/Merge Sort）。",
      "將第一個區間放入結果陣列 out。",
      "逐個睇下一個區間 [s, e]：如果 s <= out[last][1]，代表重疊，更新 out[last][1] = Math.max(out[last][1], e)；否則開一個新區間。"
    ],
    example: "[[1,3], [2,6], [8,10], [15,18]]\n[1,3] 同 [2,6] 重疊 -> 合做 [1,6]\n[8,10] 唔重疊 -> 保留\n結果：[[1,6], [8,10], [15,18]]",
    code: `public static int[][] mergeIntervals(int[][] iv) {
    if (iv.length <= 1) return iv;
    // 簡單按 start 排序 (Insertion Sort，零 import)
    for (int i = 1; i < iv.length; i++) {
        int[] key = iv[i];
        int j = i - 1;
        while (j >= 0 && iv[j][0] > key[0]) {
            iv[j + 1] = iv[j];
            j--;
        }
        iv[j + 1] = key;
    }
    int[][] tmp = new int[iv.length][2];
    int count = 0;
    tmp[0] = new int[]{iv[0][0], iv[0][1]};
    for (int i = 1; i < iv.length; i++) {
        if (iv[i][0] <= tmp[count][1]) {
            if (iv[i][1] > tmp[count][1]) tmp[count][1] = iv[i][1];
        } else {
            count++;
            tmp[count] = new int[]{iv[i][0], iv[i][1]};
        }
    }
    int[][] res = new int[count + 1][2];
    for (int i = 0; i <= count; i++) res[i] = tmp[i];
    return res;
}`
  },
  {
    id: "median-two-sorted",
    group: "ARRAY TECHNIQUES",
    lec: "Lab 6 (Tutorial)",
    title: "Median of Two Sorted Arrays (兩已排序陣列中位數)",
    subtitle: "將兩條排好隊嘅隊伍斬半，搵正中間嗰個數",
    time: "O(log(min(m, n)))",
    space: "O(1)",
    story: "A 組同 B 組各自已經由矮到高排好隊。我哋想知兩組合埋之後企正中間（中位數）係幾高，又唔想真的合埋再排！方法係喺較短嗰組用二分法揀一個「切口」，另一組嘅切口就會自動決定，只要左邊所有人都矮過右邊所有人就搞掂！",
    logic: [
      "確保 a 係較短嗰條陣列（若 a.length > b.length 就互換）。",
      "設總數 half = (m + n + 1) / 2，喺 a 上面二分法揀切口 i（代表左邊攞 a 嘅頭 i 個），咁 b 就要攞 j = half - i 個。",
      "檢查四個邊界數：aLeft <= bRight 同 bLeft <= aRight。",
      "如果啱條件：奇數個數回傳 max(aLeft, bLeft)；偶數回傳 (max(aLeft,bLeft) + min(aRight,bRight)) / 2.0。"
    ],
    example: "a = [1, 3], b = [2]\nhalf = (2+1+1)/2 = 2\n試 i=1, j=1: aLeft=1, aRight=3; bLeft=2, bRight=+INF\n1 <= +INF 且 2 <= 3 (啱！)\n總長 3 (奇數) -> 回傳 max(1, 2) = 2.0。",
    code: `public static double findMedianSorted(int[] a, int[] b) {
    if (a.length > b.length) return findMedianSorted(b, a);
    int m = a.length, n = b.length;
    int lo = 0, hi = m, half = (m + n + 1) / 2;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2;
        int j = half - i;
        int aLeft  = (i == 0) ? Integer.MIN_VALUE : a[i - 1];
        int aRight = (i == m) ? Integer.MAX_VALUE : a[i];
        int bLeft  = (j == 0) ? Integer.MIN_VALUE : b[j - 1];
        int bRight = (j == n) ? Integer.MAX_VALUE : b[j];
        if (aLeft <= bRight && bLeft <= aRight) {
            int leftMax = (aLeft > bLeft) ? aLeft : bLeft;
            if ((m + n) % 2 == 1) return leftMax;
            int rightMin = (aRight < bRight) ? aRight : bRight;
            return (leftMax + rightMin) / 2.0;
        } else if (aLeft > bRight) {
            hi = i - 1;
        } else {
            lo = i + 1;
        }
    }
    return 0.0;
}`
  },

  // ==================== LINKED LIST ====================
  {
    id: "linked-list-ops",
    group: "LINKED LIST",
    lec: "Lec 5 / study.java",
    title: "Linked List Traversal, Insert & Delete (鏈表基本功)",
    subtitle: "一卡一卡扣埋嘅火車廂，加卡減卡唔使搬晒後面",
    time: "InsertFirst O(1), Search O(n)",
    space: "O(1)",
    story: "Array 好似戲院連位座位，要插一個人入中間就要後面全部人起身讓位。Linked List 就似尋寶遊戲：每張紙條寫住一個數字，同埋「下一張紙條收埋喺邊」(next)。想加一張新紙條喺最前，只需將新紙條指向舊嘅 head 就得！",
    logic: [
      "每個 Node 有 data 同 next 指標。",
      "insertFirst：新 node.next = head，然後 head = 新 node，O(1) 完成。",
      "deleteValue：用 prev 同 cur 兩隻指標行，搵到 target 時將 prev.next = cur.next（跳過 cur）。",
      "記得檢查 head == null 或者要刪嘅剛好係 head 嘅邊界情況。"
    ],
    example: "head -> [10] -> [20] -> [30] -> null\ninsertFirst(5): [5] -> [10] -> [20] -> [30]\ndelete(20): [10].next 直接指去 [30] -> [5] -> [10] -> [30]",
    code: `static class Node {
    int data;
    Node next;
    Node(int d) { data = d; }
}

public static Node insertFirst(Node head, int val) {
    Node n = new Node(val);
    n.next = head;
    return n;
}

public static Node deleteVal(Node head, int target) {
    if (head == null) return null;
    if (head.data == target) return head.next;
    Node cur = head;
    while (cur.next != null && cur.next.data != target) {
        cur = cur.next;
    }
    if (cur.next != null) cur.next = cur.next.next;
    return head;
}`
  },
  {
    id: "reverse-linked-list",
    group: "LINKED LIST",
    lec: "Lec 5",
    title: "Reverse Linked List (反轉鏈表)",
    subtitle: "將所有箭咀掉轉方向指",
    time: "O(n)",
    space: "O(1)",
    story: "想像一列火車原本由左向右開：`1 -> 2 -> 3 -> null`。而家要全部車卡掉頭指：`null <- 1 <- 2 <- 3`。每次你要記住「下一卡車喺邊 (next)」，先好將當前呢卡掉轉指去「上一卡 (prev)」，如果唔係就會甩卡唔見咗後面！",
    logic: [
      "準備三個指標：prev = null，cur = head，next = null。",
      "當 cur != null：",
      "1) 先記低 next = cur.next（唔好唔見後面）。",
      "2) 掉轉箭咀：cur.next = prev。",
      "3) 兩隻指標齊齊向前移：prev = cur; cur = next。",
      "行完之後，prev 就係新嘅 head！"
    ],
    example: "1 -> 2 -> 3 -> null\nStep 1: 1 -> null (prev=1, cur=2)\nStep 2: 2 -> 1 -> null (prev=2, cur=3)\nStep 3: 3 -> 2 -> 1 -> null (prev=3, cur=null)\n回傳 3！",
    code: `public static Node reverseList(Node head) {
    Node prev = null;
    Node cur = head;
    while (cur != null) {
        Node next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}`
  },
  {
    id: "fast-slow-cycle",
    group: "LINKED LIST",
    lec: "Lec 5 (經典)",
    title: "Fast & Slow Pointers & Floyd Cycle Detection (快慢指標 / 捉循環)",
    subtitle: "龜兔賽跑：搵鏈表中點，或者捉住無限兜圈嘅 Bug",
    time: "O(n)",
    space: "O(1)",
    story: "兔子每次行 2 步，烏龜每次行 1 步。如果條路係直線，當兔子去到終點時，烏龜啱啱好行到正中間（搵中點！）。如果條路有「無限兜圈」(Cycle)，兔子一定會從後面追上撞到烏龜！",
    logic: [
      "設 slow = head, fast = head。",
      "當 fast != null && fast.next != null：slow = slow.next（1 步），fast = fast.next.next（2 步）。",
      "搵中點：迴圈完時 slow 就係正中間。",
      "捉循環：如果途中 slow == fast，代表有 Cycle（回傳 true）；如果 fast 去到 null 都冇撞到，就係冇 Cycle。"
    ],
    example: "1 -> 2 -> 3 -> 4 -> 5 -> null\nStart: slow=1, fast=1\nStep 1: slow=2, fast=3\nStep 2: slow=3, fast=5 (fast.next 係 null 停！)\n烏龜企喺 3，正中間！",
    code: `public static Node findMiddle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}

public static boolean hasCycle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`
  },
  {
    id: "merge-two-lists",
    group: "LINKED LIST",
    lec: "Lec 5 / Lec 7",
    title: "Merge Two Sorted Lists (合併兩條有序鏈表)",
    subtitle: "用「假頭 (Dummy Node)」輕鬆穿埋兩條鏈",
    time: "O(m + n)",
    space: "O(1)",
    story: "兩隊排好身高嘅小朋友要合埋做一隊。我哋先放一個「假隊長 (dummy)」喺最前面，每次比較兩隊排頭邊個矮啲，就叫佢企去假隊長後面，直到其中一隊行晒，再將另一隊剩低嘅人成條駁落去！",
    logic: [
      "建立一個假節點 dummy = new Node(0)，用 tail = dummy 指向合併後嘅尾巴。",
      "當 l1 != null && l2 != null：邊個 data 細啲，就 tail.next = 佢，並將佢同 tail 推前一步。",
      "迴圈完後，將仲有剩嘅 l1 或者 l2 直接駁落 tail.next。",
      "回傳 dummy.next（跳過假頭）。"
    ],
    example: "l1: 1 -> 3 -> 5, l2: 2 -> 4\ndummy -> 1 -> 2 -> 3 -> 4 -> 5",
    code: `public static Node mergeTwoLists(Node l1, Node l2) {
    Node dummy = new Node(0);
    Node tail = dummy;
    while (l1 != null && l2 != null) {
        if (l1.data <= l2.data) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        tail = tail.next;
    }
    tail.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}`
  },

  // ==================== STACK & QUEUE ====================
  {
    id: "balanced-parentheses",
    group: "STACK & QUEUE",
    lec: "Lec 3",
    title: "Balanced Parentheses (括號配對)",
    subtitle: "開咗個盒一定要用同一款蓋閂返埋",
    time: "O(n)",
    space: "O(n)",
    story: "想像你疊俄羅斯娃娃：見到左括號 `(`, `[`, `{` 就放一個娃娃上疊頂（Push）。見到右括號 `)`, `]`, `}` 就攞最頂嗰個出嚟睇下夾唔夾（Pop）。如果夾唔埋或者個疊空咗，就代表寫錯括號！",
    logic: [
      "用一個 char[] 陣列同 int top = 0 當作 Stack。",
      "遇到左括號 `(`, `[`, `{` 就 push 入 stack。",
      "遇到右括號就檢查 top == 0（無得配對 -> false），再 pop 出嚟睇係咪同一對括號。",
      "行晒成條字串後，stack 必須係空（top == 0）先算全部配對成功。"
    ],
    example: "\"({[]})\" -> push (, push {, push [ -> pop [, pop {, pop ( -> top==0 -> true!\n\"([)]\" -> push (, push [ -> 遇到 ) 但頂係 [ -> 唔夾 -> false!",
    code: `public static boolean isBalanced(String s) {
    char[] stack = new char[s.length()];
    int top = 0;
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (c == '(' || c == '[' || c == '{') {
            stack[top++] = c;
        } else {
            if (top == 0) return false;
            char open = stack[--top];
            if ((c == ')' && open != '(') ||
                (c == ']' && open != '[') ||
                (c == '}' && open != '{')) {
                return false;
            }
        }
    }
    return top == 0;
}`
  },
  {
    id: "monotonic-stack",
    group: "STACK & QUEUE",
    lec: "Lec 3 (進階經典)",
    title: "Monotonic Stack (單調棧 — 下一個更大元素)",
    subtitle: "排隊向後望，一遇到高過前面嘅人就幫佢哋搵到答案",
    time: "O(n)",
    space: "O(n)",
    story: "一排人企喺度，個個都想知「企喺我右邊第一個高過我嘅人係邊個」。我哋用一個 Stack 記住仲未搵到答案嘅人（由高到矮排）。當一個更高嘅新人出現，佢就係 Stack 頂部所有矮過佢嘅人嘅「下一個更高者」，逐個 pop 出嚟寫低答案！",
    logic: [
      "開一個結果陣列 ans，先全部填 -1。",
      "Stack 入面存 index（位置），保持佢哋對應嘅數值由底到頂遞減。",
      "行過每個 i：當 top > 0 且 a[i] > a[stack[top - 1]]，代表 a[i] 係嗰個舊位置嘅 Next Greater Element！Pop 出嚟記低 ans[idx] = a[i]。",
      "最後將 i push 入 stack。"
    ],
    example: "a = [2, 1, 2, 4, 3]\ni=0(2): stack=[0]\ni=1(1): 1<2, stack=[0,1]\ni=2(2): 2>1 -> ans[1]=2, pop 1! stack=[0,2]\ni=3(4): 4>2 -> ans[2]=4, ans[0]=4! stack=[3]\ni=4(3): 3<4, stack=[3,4]\n結果 ans = [4, 2, 4, -1, -1]",
    code: `public static int[] nextGreater(int[] a) {
    int n = a.length;
    int[] ans = new int[n];
    for (int i = 0; i < n; i++) ans[i] = -1;
    int[] stack = new int[n];
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && a[i] > a[stack[top - 1]]) {
            int idx = stack[--top];
            ans[idx] = a[i];
        }
        stack[top++] = i;
    }
    return ans;
}`
  },
  {
    id: "monotonic-queue",
    group: "STACK & QUEUE",
    lec: "Lec 4 (Queue 應用)",
    title: "Monotonic Queue (單調隊列 — 滑動視窗最大值)",
    subtitle: "雙頭隊列踢走廢柴：又老又矮嘅人唔使留低",
    time: "O(n)",
    space: "O(k)",
    story: "你想知每連續 k 個入面邊個最高。我哋用一條隊（Deque，兩頭都出入得）記住有資格做冠軍嘅人（由大到小排）。新人入隊前，如果前面有人比佢矮，嗰啲「又舊又矮」嘅人永遠唔會再有機會做冠軍，直接由隊尾踢走！如果隊頭條友已經過咗視窗範圍，就由隊頭踢走。",
    logic: [
      "用陣列 dq 模擬雙端隊列（head 同 tail 指標），存 index。",
      "行到 i 時：1) 如果隊頭 dq[head] <= i - k（過期跌出視窗），head++。",
      "2) 當隊唔空且 a[dq[tail - 1]] <= a[i]，隊尾踢走（tail--）。",
      "3) 將 i 放入隊尾 dq[tail++] = i。當 i >= k - 1 時，a[dq[head]] 就係當前視窗最大值！"
    ],
    example: "a = [1, 3, -1, -3, 5, 3], k = 3\n[1,3,-1] -> max 3\n[3,-1,-3] -> max 3\n[-1,-3,5] -> 5 踢走晒 -1,-3 -> max 5\n[-3,5,3] -> max 5",
    code: `public static int[] maxSlidingWindow(int[] a, int k) {
    if (a.length == 0 || k <= 0) return new int[0];
    int n = a.length;
    int[] res = new int[n - k + 1];
    int[] dq = new int[n];
    int head = 0, tail = 0;
    for (int i = 0; i < n; i++) {
        if (head < tail && dq[head] <= i - k) head++;
        while (head < tail && a[dq[tail - 1]] <= a[i]) tail--;
        dq[tail++] = i;
        if (i >= k - 1) res[i - k + 1] = a[dq[head]];
    }
    return res;
}`
  }
];
