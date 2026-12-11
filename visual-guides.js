"use strict";

function makePeakTrace(input) {
  const items = input.map((value, id) => ({value, id}));
  const frames = [];
  function emit(message, code, info, active = [], done = []) {
    frames.push({message, traceCode:code, traceValues:info, items:items.map(item => ({...item})),
      active:[...active], done:[...done], kind:"array", nodes:null, extra:"", heapSize:items.length});
  }
  if (!input.length) {
    emit("The array is empty, so there is no peak.", "if (a.length == 0) return -1;", "a.length = 0; return -1.");
    return frames;
  }
  let low = 0, high = input.length - 1, comparisons = 0;
  emit("Start with all indices as candidates.", "int low = 0, high = a.length - 1;", `low = ${low}, high = ${high}`);
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    const left = input[mid], right = input[mid + 1];
    comparisons++;
    emit(`Compare the middle ${left} with its right neighbor ${right}.`,
      "if (a[mid] < a[mid + 1])", `low = ${low}, high = ${high}, mid = ${mid}\n${left} < ${right} → ${left < right}\nElement comparisons = ${comparisons}`, [mid, mid + 1]);
    if (left < right) {
      low = mid + 1;
      emit("The right side contains a peak; keep it.", "low = mid + 1;", `New candidate range = ${low}–${high}.`, [low]);
    } else {
      high = mid;
      emit("The left side, including the middle, contains a peak; keep it.", "high = mid;", `New candidate range = ${low}–${high}.`, [high]);
    }
  }
  emit(`Index ${low} is a peak: its value is ${input[low]}.`, "return low;",
    `low = high = ${low}; value = ${input[low]}\nElement comparisons = ${comparisons}. A peak need not be the global maximum.`, [], [low]);
  return frames;
}

function heapGuideSteps(mode) {
  const frames = [], removed = [];
  let heap;
  function emit(message, active = []) {
    frames.push({heap:[...heap], removed:[...removed], message, active:[...active]});
  }
  function repair(a, start, isMin) {
    let i = start;
    while (true) {
      let best = i;
      for (const child of [2 * i + 1, 2 * i + 2]) {
        if (child < a.length && (isMin ? a[child] < a[best] : a[child] > a[best])) best = child;
      }
      if (best === i) break;
      [a[i], a[best]] = [a[best], a[i]];
      i = best;
    }
  }
  function build(a, isMin) {
    for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) repair(a, i, isMin);
  }
  function removeRoot(isMin) {
    const root = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      repair(heap, 0, isMin);
    }
    return root;
  }
  if (mode === "insert") {
    heap = [9, 7, 8, 2, 5, 3];
    emit("Start with a max-heap. Every parent is at least its children.");
    heap.push(10);
    emit("Append 10 at index 6 to preserve the complete shape. Its order still needs repair.", [6]);
    [heap[6], heap[2]] = [heap[2], heap[6]];
    emit("10 is greater than its parent 8: swap upward.", [2, 6]);
    [heap[2], heap[0]] = [heap[0], heap[2]];
    emit("10 is greater than 9: swap to the root. The max-heap is restored.", [0, 2]);
  } else if (mode === "delete") {
    heap = [9, 7, 8, 2, 5, 3];
    emit("Start with a max-heap. We will remove the maximum, 9.");
    removed.push(heap[0]);
    heap[0] = heap.pop();
    emit("Move the last value, 3, to the root and shrink the heap. The order needs repair.", [0]);
    [heap[0], heap[2]] = [heap[2], heap[0]];
    emit("The larger child is 8, so swap 3 with 8. Return 9.", [0, 2]);
  } else if (mode === "fifth-min") {
    heap = [65, 85, 17, 88, 66, 71, 45, 38, 95, 48, 18, 68, 60, 96, 55];
    build(heap, true);
    emit("Build a min-heap from all 15 lecture values. Its root is the smallest.");
    for (let i = 1; i <= 5; i++) {
      removed.push(removeRoot(true));
      emit(`Remove minimum ${removed[removed.length - 1]} (${i} of 5) and repair the heap.${i === 5 ? " The fifth smallest is 48." : ""}`, heap.length ? [0] : []);
    }
  } else if (mode === "fifth-max") {
    const input = [65, 85, 17, 88, 66, 71, 45, 38, 95, 48, 18, 68, 60, 96, 55];
    heap = input.slice(0, 5);
    build(heap, false);
    emit("Keep the first five values in a max-heap. The root is the largest of the five candidates.");
    for (const value of input.slice(5)) {
      const old = heap[0];
      if (value < old) {
        heap[0] = value;
        repair(heap, 0, false);
        emit(`${value} is smaller than the root ${old}: replace ${old} and repair.`, [0]);
      } else {
        emit(`${value} is not smaller than the root ${old}: keep the current five.`);
      }
    }
    emit(`The heap contains the five smallest values; its root ${heap[0]} is the fifth smallest.`, [0]);
  } else {
    throw new Error(`Unknown heap example: ${mode}`);
  }
  return frames;
}

const sortingCaseText = {
  bubble: {
    sorted:"Already sorted: the first pass has no swaps, so early-stop bubble sort takes Θ(n).",
    equal:"All equal: no neighboring pair is out of order; the first pass stops the algorithm, Θ(n).",
    reverse:"Reverse sorted: each pass moves a maximum to the end; Θ(n²) comparisons and swaps.",
    mixed:"Mixed values may need several passes. Average Θ(n²) assumes uniformly random permutations of distinct values."
  },
  selection: {
    sorted:"Already sorted: selection still searches every remaining suffix, Θ(n²).",
    equal:"All equal: it still searches every suffix. Equal keys do not change the comparison count, Θ(n²).",
    reverse:"Reverse sorted: the same n(n − 1)/2 value comparisons as sorted input, Θ(n²).",
    mixed:"The scan count is fixed for any order; average, best and worst are all Θ(n²)."
  },
  insertion: {
    sorted:"Already sorted: every new value stays in place, Θ(n).",
    equal:"All equal: strict > does not move equal values, so this implementation takes Θ(n).",
    reverse:"Reverse sorted: each value moves past the entire sorted prefix, Θ(n²).",
    mixed:"Mixed values move past earlier larger values. The random-distinct-permutation average is Θ(n²)."
  },
  merge: {
    sorted:"Already sorted: the shown implementation still splits, copies and merges, Θ(n log n).",
    equal:"All equal: it still copies and merges at each level, Θ(n log n); ties come from the left.",
    reverse:"Reverse sorted: all merge levels still do linear work, Θ(n log n).",
    mixed:"Input order can change comparison counts but not Θ(n log n) total time for this version."
  },
  quick: {
    sorted:"Sorted: the last pivot is always an extreme; one side is empty each time, Θ(n²).",
    equal:"All equal: each value goes into the ≤ pivot side, leaving n − 1 values; Θ(n²).",
    reverse:"Reverse sorted: the last pivot repeatedly gives an empty side, Θ(n²).",
    mixed:"Balanced partitions give Θ(n log n). Average Θ(n log n) assumes random permutations of distinct keys."
  },
  heapSort: {
    sorted:"Sorted: this implementation still builds and extracts from a heap. Do not assume Θ(n) from sorted order alone.",
    equal:"All equal: strict > stops each repair immediately; the complete sort takes Θ(n) in this implementation.",
    reverse:"Reverse sorted: the input is already a max-heap, but extraction still needs repair; worst-case bound O(n log n).",
    mixed:"Mixed values can require long repairs. Average Θ(n log n) assumes random permutations of distinct values."
  }
};

const guideMaps = {
  heap: {
    cards:[["Complete shape", "Fill levels left to right."], ["Heap order", "Parent ≥ children in a max-heap."], ["Operations", "Append or remove, then repair."]],
    links:["combined with", "restored by"]
  },
  peak: {
    cards:[["Peak", "At least its existing neighbors."], ["Middle comparison", "Compare mid with mid + 1."], ["Keep one half", "A peak remains in the chosen half."]],
    links:["found using", "chooses"]
  },
  sorting: {
    cards:[["Input pattern", "Sorted, equal, reverse or mixed."], ["Algorithm rules", "Follow this sort's comparisons."], ["Cost and output", "Count work, then inspect the result."]],
    links:["affects", "determines"]
  }
};

let guideObserver = null;
function guideElement(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== null) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function renderConceptMap(container, config) {
  const intro = guideElement("p", "Drag a card with mouse or touch, or focus it and use the arrow keys. The labeled connections follow. Reset restores the layout.", "guide-hint");
  const board = guideElement("div", null, "concept-board");
  board.setAttribute("aria-label", "Movable concept map");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  board.append(svg);
  const cards = config.cards.map(([title, detail], i) => {
    const button = guideElement("button", null, "concept-card");
    button.type = "button";
    button.setAttribute("aria-label", `${title}: ${detail} Use arrow keys to move.`);
    button.dataset.card = String(i);
    button.append(guideElement("strong", title), guideElement("span", detail));
    board.append(button);
    return button;
  });
  const relation = guideElement("p", `${config.cards[0][0]} → ${config.links[0]} → ${config.cards[1][0]}; ${config.cards[1][0]} → ${config.links[1]} → ${config.cards[2][0]}.`, "guide-hint");
  const reset = guideElement("button", "Reset card layout", "guide-button");
  reset.type = "button";
  container.append(intro, board, relation, reset);
  let positions = [];
  function clamp(i, x, y) {
    return {x:Math.max(0, Math.min(board.clientWidth - cards[i].offsetWidth, x)),
      y:Math.max(0, Math.min(board.clientHeight - cards[i].offsetHeight, y))};
  }
  function draw() {
    positions = positions.map((p, i) => clamp(i, p.x, p.y));
    cards.forEach((card, i) => {card.style.left = `${positions[i].x}px`; card.style.top = `${positions[i].y}px`;});
    svg.replaceChildren();
    for (let i = 0; i < 2; i++) {
      const a = positions[i], b = positions[i + 1];
      const x1 = a.x + cards[i].offsetWidth / 2, y1 = a.y + cards[i].offsetHeight / 2;
      const x2 = b.x + cards[i + 1].offsetWidth / 2, y2 = b.y + cards[i + 1].offsetHeight / 2;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      for (const [key, value] of Object.entries({x1, y1, x2, y2})) line.setAttribute(key, value);
      line.dataset.link = String(i);
      svg.append(line);
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", (x1 + x2) / 2);
      label.setAttribute("y", (y1 + y2) / 2);
      label.setAttribute("text-anchor", "middle");
      label.textContent = config.links[i];
      svg.append(label);
    }
  }
  function resetLayout() {
    positions = cards.map((card, i) => ({x:Math.max(0, board.clientWidth - card.offsetWidth) * (i === 1 ? .75 : .1), y:12 + i * 112}));
    draw();
  }
  cards.forEach((card, i) => {
    let drag;
    card.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      drag = {x:event.clientX, y:event.clientY, origin:{...positions[i]}};
      card.setPointerCapture(event.pointerId);
    });
    card.addEventListener("pointermove", event => {
      if (!drag || !card.hasPointerCapture(event.pointerId)) return;
      positions[i] = clamp(i, drag.origin.x + event.clientX - drag.x, drag.origin.y + event.clientY - drag.y);
      draw();
    });
    card.addEventListener("pointerup", () => {drag = null;});
    card.addEventListener("pointercancel", () => {drag = null;});
    card.addEventListener("keydown", event => {
      const delta = {ArrowLeft:[-12,0], ArrowRight:[12,0], ArrowUp:[0,-12], ArrowDown:[0,12]}[event.key];
      if (!delta) return;
      event.preventDefault();
      positions[i] = clamp(i, positions[i].x + delta[0], positions[i].y + delta[1]);
      draw();
    });
  });
  reset.addEventListener("click", resetLayout);
  resetLayout();
  guideObserver = new ResizeObserver(draw);
  guideObserver.observe(board);
}

function renderHeapExample(container) {
  const label = guideElement("label", "Choose a heap example", "guide-label");
  label.htmlFor = "heap-example";
  const select = guideElement("select", null, "guide-select");
  select.id = "heap-example";
  for (const [value, text] of [
    ["insert", "Insert 10 into a max-heap"],
    ["delete", "Delete the maximum from a max-heap"],
    ["fifth-min", "5th smallest: remove from a min-heap"],
    ["fifth-max", "5th smallest: keep five in a max-heap"]
  ]) {
    const option = guideElement("option", text);
    option.value = value;
    select.append(option);
  }
  const description = guideElement("p", "", "guide-hint");
  const view = guideElement("div", null, "heap-example-view");
  const caption = guideElement("p", "", "guide-step");
  caption.setAttribute("aria-live", "polite");
  const output = guideElement("p", "", "guide-hint");
  const controls = guideElement("div", null, "guide-controls");
  const back = guideElement("button", "Previous", "guide-button");
  const next = guideElement("button", "Next", "guide-button");
  const reset = guideElement("button", "Restart example", "guide-button");
  [back, next, reset].forEach(button => {button.type = "button"; controls.append(button);});
  container.append(label, select, description, view, caption, output, controls);
  let frames = [], step = 0;
  function show() {
    const frame = frames[step];
    view.replaceChildren();
    for (let start = 0, width = 1; start < frame.heap.length; start += width, width *= 2) {
      const level = guideElement("div", null, "heap-example-level");
      frame.heap.slice(start, start + width).forEach((value, offset) => {
        const index = start + offset;
        const item = guideElement("div", null, `heap-example-node${frame.active.includes(index) ? " is-active" : ""}`);
        item.append(guideElement("strong", String(value)), guideElement("span", `index ${index}`));
        item.setAttribute("aria-label", `Value ${value}, index ${index}${index ? `, parent index ${Math.floor((index - 1) / 2)}` : ", root"}`);
        level.append(item);
      });
      view.append(level);
    }
    if (!frame.heap.length) view.append(guideElement("p", "The heap is empty."));
    caption.textContent = `Step ${step + 1} of ${frames.length}: ${frame.message}`;
    output.textContent = frame.removed.length ? `Removed in order: ${frame.removed.join(", ")}.` : "Heap shown in level order; indices start at 0.";
    back.disabled = step === 0;
    next.disabled = step === frames.length - 1;
  }
  function start() {
    frames = heapGuideSteps(select.value);
    step = 0;
    description.textContent = select.value.startsWith("fifth")
      ? "Lecture 11 example, PDF page 6: 15 values, with k = 5. Ranks count occurrences. The first method builds all values; the second keeps only five."
      : "Generated example. The highlighted entries show the affected positions; intermediate states can temporarily violate heap order.";
    show();
  }
  select.addEventListener("change", start);
  back.addEventListener("click", () => {if (step > 0) {step--; show();}});
  next.addEventListener("click", () => {if (step < frames.length - 1) {step++; show();}});
  reset.addEventListener("click", start);
  start();
}

function renderSortingVariants(container, id) {
  const section = guideElement("details", null, "guide-details variant-explorer");
  section.append(guideElement("summary", "Sorting variants and stability"));
  section.append(guideElement("p", "Stability means equal-key records keep their original order. In this example, 2A and 2B both have key 2; A and B identify different records. Only the number is the sorting key."));
  section.append(guideElement("p", "Choose a variant, then step through this separate tagged-record example. The main Java code, visualization and running-time table still describe the lab version.", "guide-hint"));
  const label = guideElement("label", "Choose a sorting variant", "guide-label");
  label.htmlFor = "sorting-variant";
  const select = guideElement("select", null, "guide-select");
  select.id = "sorting-variant";
  for (const variant of sortingVariants[id]) {
    const option = guideElement("option", variant.label);
    option.value = variant.id;
    select.append(option);
  }
  const exampleLabel = guideElement("label", "Choose an input example", "guide-label");
  exampleLabel.htmlFor = "sorting-example";
  const example = guideElement("select", null, "guide-select");
  example.id = "sorting-example";
  const inputs = {
    tagged:[{key:2, tag:"A"}, {key:2, tag:"B"}, {key:1, tag:"C"}],
    sorted:[{key:1, tag:"C"}, {key:2, tag:"A"}, {key:2, tag:"B"}, {key:3, tag:"D"}],
    equal:[{key:2, tag:"A"}, {key:2, tag:"B"}, {key:2, tag:"C"}, {key:2, tag:"D"}]
  };
  for (const [value, text] of [["tagged", "Unsorted with equal keys"], ["sorted", "Already sorted"], ["equal", "All keys equal"]]) {
    const option = guideElement("option", text);
    option.value = value;
    example.append(option);
  }
  const explanation = guideElement("p", "", "guide-hint");
  const view = guideElement("div", null, "variant-records");
  view.setAttribute("aria-label", "Tagged records in their current order");
  const caption = guideElement("p", "", "guide-step");
  caption.setAttribute("aria-live", "polite");
  const buffer = guideElement("p", "", "guide-hint");
  const count = guideElement("p", "", "guide-hint");
  const controls = guideElement("div", null, "guide-controls");
  const back = guideElement("button", "Previous variant step", "guide-button");
  const next = guideElement("button", "Next variant step", "guide-button");
  const restart = guideElement("button", "Restart variant", "guide-button");
  [back, next, restart].forEach(button => {button.type = "button"; controls.append(button);});
  section.append(label, select, exampleLabel, example, explanation, view, caption, buffer, count, controls);
  section.append(guideElement("p", "The example can show a counterexample to stability; one successful example alone cannot prove an algorithm is stable. The heap counter treats each key-pair ordering as one comparison and excludes index tie-break comparisons.", "guide-hint"));
  const source = guideElement("a", "Lecture 7: stability and tie rules (PDF pages 60–72)");
  source.href = "../lec7-sorting-2.pdf#page=60";
  section.append(source);
  container.append(section);

  let frames = [], step = 0;
  function show() {
    const frame = frames[step];
    view.replaceChildren(...frame.items.map((item, index) => {
      const record = guideElement("span", `${item.key}${item.tag}`, `variant-record${frame.active.includes(index) ? " is-active" : ""}`);
      record.setAttribute("aria-label", `key ${item.key}, record ${item.tag}, position ${index}${frame.active.includes(index) ? ", involved in this step" : ""}`);
      return record;
    }));
    caption.textContent = `Step ${step + 1} of ${frames.length}: ${frame.message}`;
    buffer.hidden = !frame.buffer;
    buffer.textContent = frame.buffer;
    count.textContent = `Key comparisons so far: ${frame.comparisons}.`;
    back.disabled = step === 0;
    next.disabled = step === frames.length - 1;
  }
  function start() {
    const variant = sortingVariants[id].find(item => item.id === select.value);
    explanation.textContent = variant.note;
    frames = makeStabilityTrace(id, variant.id, inputs[example.value]);
    step = 0;
    show();
  }
  select.addEventListener("change", start);
  example.addEventListener("change", start);
  back.addEventListener("click", () => {if (step > 0) {step--; show();}});
  next.addEventListener("click", () => {if (step < frames.length - 1) {step++; show();}});
  restart.addEventListener("click", start);
  start();
}

function renderVisualGuide(id, loadValues) {
  if (guideObserver) {guideObserver.disconnect(); guideObserver = null;}
  const container = document.getElementById("visual-guide");
  container.replaceChildren();
  const isSort = Object.hasOwn(sortingCaseText, id);
  if (!isSort && id !== "heap" && id !== "peak") {container.hidden = true; return;}
  container.hidden = false;
  container.append(guideElement("h3", "Explore the idea visually"));
  const config = guideMaps[isSort ? "sorting" : id];
  renderConceptMap(container, config);
  const details = guideElement("details", null, "guide-details");
  details.append(guideElement("summary", id === "heap" ? "Heap operations and fifth smallest" : id === "peak" ? "Try peak examples" : "Compare input cases"));
  if (id === "heap") {
    details.append(guideElement("p", "A max-heap puts the largest value at the root; a min-heap puts the smallest there. Both are complete trees, not sorted arrays."));
    details.append(guideElement("p", "For k-th smallest, either build a min-heap and remove k times, or maintain a max-heap of the k smallest candidates. The second method removes the largest candidate when a smaller value arrives."));
    renderHeapExample(details);
    details.append(guideElement("p", "For n values and 1 ≤ k ≤ n: bottom-up min-heap plus k removals takes O(n + k log n); keeping k candidates takes O(n log(k + 1)) time and O(k) heap space.", "guide-hint"));
    const source = guideElement("a", "Lecture 11: heap selection (PDF page 6)");
    source.href = "../lec11-applications-1.pdf#page=6";
    details.append(source);
  } else {
    const cases = id === "peak"
      ? [["Unsorted", [1,3,2,1,5], "The algorithm finds 3, a local peak; 5 is larger. The array need not be sorted."],
         ["All equal", [5,5,5,5], "Equal neighbors are allowed. The algorithm keeps the left side on a tie."],
         ["Descending", [5,4,3,2,1], "The first element is a peak because it has only one neighbor."],
         ["Empty", [], "An empty array has no peak; the algorithm returns −1."]]
      : [["Sorted", [1,2,3,4], sortingCaseText[id].sorted],
         ["All equal", [5,5,5,5], sortingCaseText[id].equal],
         ["Reverse", [4,3,2,1], sortingCaseText[id].reverse],
         ["Mixed", [3,1,4,2], sortingCaseText[id].mixed]];
    details.append(guideElement("p", "Choose an example to load it into the existing step-by-step trace. Then use Next step in the visualization."));
    const controls = guideElement("div", null, "guide-controls");
    const explanation = guideElement("p", "Select an example to see why it behaves this way.", "guide-step");
    explanation.setAttribute("aria-live", "polite");
    cases.forEach(([name, values, text]) => {
      const button = guideElement("button", name, "guide-button");
      button.type = "button";
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        controls.querySelectorAll("button").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        explanation.textContent = text;
        loadValues(values);
      });
      controls.append(button);
    });
    details.append(controls, explanation);
    if (isSort) details.append(guideElement("p", "A single mixed example is not an average: an average needs an input distribution.", "guide-hint"));
  }
  const related = guideElement("p", null, "guide-hint");
  related.append(document.createTextNode("Related reading: "));
  const link = guideElement("a", id === "heap" ? "heap notes and zero-based indices" : id === "peak" ? "divide-and-conquer and peak notes" : "sorting cases and running time");
  link.href = id === "heap" ? "notes.html#binary-heaps-and-heap-sort" : id === "peak" ? "notes.html#divide-and-conquer" : "notes.html#sorting-running-times";
  related.append(link, document.createTextNode("."));
  details.append(related);
  container.append(details);
  if (isSort) renderSortingVariants(container, id);
}
