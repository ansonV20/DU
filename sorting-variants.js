"use strict";

const sortingVariants = {
  bubble: [
    {id:"early-strict", label:"Early exit, swap on >", note:"The lab version: stop after a pass with no swaps. Strict > never swaps equal keys, so it is stable. Sorted input takes Θ(n)."},
    {id:"fixed-strict", label:"Fixed passes, swap on >", note:"Run every shrinking pass, even if no swap occurs. It remains stable, but sorted input still takes Θ(n²) comparisons."},
    {id:"early-equal", label:"Early exit, swap on >=", note:"Supplementary variant: equal neighbors swap, so it is unstable. On all-equal input every pass swaps, preventing early exit."}
  ],
  selection: [
    {id:"swap", label:"Swap minimum into place", note:"The lab version swaps the first minimum with the current position. A distant swap can reverse equal records; it is unstable and takes Θ(n²) comparisons."},
    {id:"shift", label:"Stable selection by shifting", note:"Supplementary variant: choose the first minimum, shift the intervening records right, and insert it. This preserves equal-key order; comparisons remain Θ(n²)."}
  ],
  insertion: [
    {id:"strict", label:"Move left on >", note:"The lab version moves a record only past larger keys. Equal records do not cross, so it is stable; sorted input takes Θ(n)."},
    {id:"equal", label:"Move left on >=", note:"Supplementary variant: a later equal key moves before an earlier one, so it is unstable. Both versions take Θ(n²) in the worst case."}
  ],
  merge: [
    {id:"left", label:"Take left on a tie (<=)", note:"The lab's merge sort takes the left record on equal keys. It is stable and takes Θ(n log n) time with O(n) auxiliary array space."},
    {id:"right", label:"Take right on a tie (<)", note:"Supplementary variant: taking the right record on ties can reverse equal records across the halves, so it is unstable."}
  ],
  quick: [
    {id:"lomuto", label:"Last-pivot Lomuto (in-place)", note:"The lab's two-way quicksort uses the last pivot and ≤ on the left. Distant swaps can reverse equal records; it is unstable. All equal keys give Θ(n²) here."},
    {id:"stable-three", label:"Stable three-way, extra arrays", note:"Supplementary variant: copy records in order into <, = and > groups, then sort the outer groups. Equal records stay ordered; this uses extra arrays and is not in-place."}
  ],
  heapSort: [
    {id:"ordinary", label:"Ordinary max-heapsort", note:"The lab's ordinary in-place heapsort can reverse equal records during root/end swaps, so it is unstable. Worst-case time is O(n log n)."},
    {id:"indexed", label:"Heapsort with original-index tie-break", note:"Supplementary variant: compare (key, original index). Equal keys then emerge in original order. Storing original indices uses O(n) extra metadata."}
  ]
};

function makeStabilityTrace(sort, variant, input = [
  {key:2, tag:"A"}, {key:2, tag:"B"}, {key:1, tag:"C"}
]) {
  const options = sortingVariants[sort];
  if (!options || !options.some(option => option.id === variant)) throw new Error(`Unknown sorting variant: ${sort}/${variant}`);
  const initial = input.map((item, index) => ({...item, original:index}));
  const a = initial.map(item => ({...item}));
  const frames = [];
  let comparisons = 0;
  const name = item => `${item.key}${item.tag}`;
  function emit(message, active = [], buffer = "") {
    frames.push({items:a.map(item => ({...item})), message, active:[...active], buffer, comparisons});
  }
  function swap(i, j) {[a[i], a[j]] = [a[j], a[i]];}
  emit("Start with tagged records. Sort by number only; letters identify records.");

  if (sort === "bubble") {
    for (let end = a.length - 1; end > 0; end--) {
      let changed = false;
      for (let j = 0; j < end; j++) {
        const left = a[j], right = a[j + 1];
        comparisons++;
        const shouldSwap = variant === "early-equal" ? left.key >= right.key : left.key > right.key;
        const op = variant === "early-equal" ? ">=" : ">";
        emit(`Compare ${name(left)} and ${name(right)}: ${left.key} ${op} ${right.key} is ${shouldSwap}.`, [j, j + 1]);
        if (shouldSwap) {
          swap(j, j + 1);
          changed = true;
          emit(`Swap ${name(left)} and ${name(right)}.`, [j, j + 1]);
        }
      }
      if (variant !== "fixed-strict" && !changed) {
        emit("No swaps in this pass: stop early.");
        break;
      }
    }
  } else if (sort === "selection") {
    for (let i = 0; i < a.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        comparisons++;
        const isSmaller = a[j].key < a[min].key;
        emit(`Compare ${name(a[j])} with current minimum ${name(a[min])}: ${isSmaller ? "choose the new minimum" : "keep the first minimum"}.`, [min, j]);
        if (isSmaller) min = j;
      }
      if (min !== i) {
        const chosen = name(a[min]);
        if (variant === "swap") {
          swap(i, min);
          emit(`Swap minimum ${chosen} with the record at index ${i}.`, [i, min]);
        } else {
          const item = a[min];
          for (let j = min; j > i; j--) a[j] = a[j - 1];
          a[i] = item;
          emit(`Insert ${chosen} at index ${i}; shift the intervening records right.`, [i]);
        }
      }
    }
  } else if (sort === "insertion") {
    for (let i = 1; i < a.length; i++) {
      let j = i;
      while (j > 0) {
        const left = a[j - 1], right = a[j];
        comparisons++;
        const op = variant === "equal" ? ">=" : ">";
        const move = variant === "equal" ? left.key >= right.key : left.key > right.key;
        emit(`Compare ${name(left)} and ${name(right)}: ${left.key} ${op} ${right.key} is ${move}.`, [j - 1, j]);
        if (!move) break;
        swap(j - 1, j);
        emit(`Move ${name(right)} left across ${name(left)}.`, [j - 1, j]);
        j--;
      }
    }
  } else if (sort === "merge") {
    function sortRange(lo, hi) {
      if (hi - lo <= 1) return;
      const mid = lo + Math.floor((hi - lo) / 2);
      sortRange(lo, mid);
      sortRange(mid, hi);
      const left = a.slice(lo, mid), right = a.slice(mid, hi), result = [];
      let i = 0, j = 0;
      while (i < left.length && j < right.length) {
        comparisons++;
        const chooseLeft = variant === "left" ? left[i].key <= right[j].key : left[i].key < right[j].key;
        const chosen = chooseLeft ? left[i++] : right[j++];
        result.push(chosen);
        emit(`Compare run heads; take ${name(chosen)} from the ${chooseLeft ? "left" : "right"} run.`, [], `Temporary merged run: ${result.map(name).join(", ")}`);
      }
      result.push(...left.slice(i), ...right.slice(j));
      a.splice(lo, hi - lo, ...result);
      emit(`Copy the merged run back into indices ${lo}–${hi - 1}.`, Array.from({length:hi-lo}, (_, i) => lo+i));
    }
    sortRange(0, a.length);
  } else if (sort === "quick" && variant === "lomuto") {
    function sortRange(lo, hi) {
      if (lo >= hi) return;
      const pivot = a[hi].key;
      let next = lo;
      emit(`Choose ${name(a[hi])} as the last pivot.`, [hi]);
      for (let j = lo; j < hi; j++) {
        comparisons++;
        const yes = a[j].key <= pivot;
        emit(`Compare ${name(a[j])}: ${a[j].key} <= ${pivot} is ${yes}.`, [j, hi]);
        if (yes) {swap(next, j); next++;}
      }
      swap(next, hi);
      emit(`Put the pivot at index ${next}; this swap may cross equal records.`, [next, hi]);
      sortRange(lo, next - 1);
      sortRange(next + 1, hi);
    }
    sortRange(0, a.length - 1);
  } else if (sort === "quick") {
    function stableSort(items) {
      if (items.length <= 1) return items;
      const pivot = items[items.length - 1].key, less = [], equal = [], greater = [];
      for (const item of items) {
        comparisons++;
        if (item.key < pivot) less.push(item);
        else {
          comparisons++;
          (item.key > pivot ? greater : equal).push(item);
        }
      }
      emit(`Stable partition around key ${pivot}; append each record to its group in input order.`, [],
        `<: ${less.map(name).join(", ") || "empty"} | =: ${equal.map(name).join(", ") || "empty"} | >: ${greater.map(name).join(", ") || "empty"}`);
      return [...stableSort(less), ...equal, ...stableSort(greater)];
    }
    const result = stableSort(a.slice());
    a.splice(0, a.length, ...result);
    emit("Combine the sorted outer groups with the equal group.");
  } else if (sort === "heapSort") {
    function greater(left, right) {
      comparisons++;
      const keyOrder = left.key - right.key;
      return keyOrder > 0 || (variant === "indexed" && keyOrder === 0 && left.original > right.original);
    }
    function down(size, start) {
      let i = start;
      while (true) {
        let largest = i, l = 2 * i + 1, r = l + 1;
        if (l < size && greater(a[l], a[largest])) largest = l;
        if (r < size && greater(a[r], a[largest])) largest = r;
        emit(`Check parent and children inside heap size ${size}.`, [i, ...(l < size ? [l] : []), ...(r < size ? [r] : [])]);
        if (largest === i) break;
        swap(i, largest);
        emit("Swap with the larger child.", [i, largest]);
        i = largest;
      }
    }
    for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) down(a.length, i);
    for (let end = a.length - 1; end > 0; end--) {
      swap(0, end);
      emit(`Swap the maximum with index ${end}; the sorted suffix begins there.`, [0, end]);
      down(end, 0);
    }
  }

  const originalEqualOrder = initial.filter(item => item.key === 2).map(item => item.tag).join(" → ");
  const resultEqualOrder = a.filter(item => item.key === 2).map(item => item.tag).join(" → ");
  emit(`Finished. For key 2, original order ${originalEqualOrder || "none"}; result ${resultEqualOrder || "none"}.`);
  return frames;
}
