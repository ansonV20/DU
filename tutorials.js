"use strict";

const tutorialExamples = [
  {
    id:"lab-2-sorting-and-measuring-time", title:"Bubble sort: one pass at a time",
    frames:[
      ["4 · 2 · 3 · 1", "Start with four unsorted values."],
      ["2 · 3 · 1 | 4", "After pass 1, the largest value 4 has reached the end."],
      ["2 · 1 | 3 · 4", "After pass 2, 3 has joined the settled suffix."],
      ["1 | 2 · 3 · 4", "After pass 3, the array is sorted."]
    ],
    reason:"A pass compares neighbors from left to right. The bar separates the settled suffix; it is not an array element."
  },
  {
    id:"lab-3-recursion-binary-search-gcd-and-hanoi", title:"Euclid's GCD: smaller calls",
    frames:[
      ["gcd(48, 18)", "Start with the two numbers."],
      ["gcd(18, 12)", "48 = 2 × 18 + 12, so replace the pair by 18 and 12."],
      ["gcd(12, 6)", "18 = 1 × 12 + 6."],
      ["gcd(6, 0) → 6", "The base case returns 6; the waiting calls return the same answer."]
    ],
    reason:"The common divisors are unchanged when the first number is replaced by its remainder."
  },
  {
    id:"lab-4-a-linked-list-inside-an-array", title:"Move nodes between active and free lists",
    frames:[
      ["Active: 0     Free: 1 → 3 → 5 → 0", "Start with an empty active list and three available nodes."],
      ["Active: 1(75) → 0     Free: 3 → 5 → 0", "Take node 1 from the free list and insert 75 at the front."],
      ["Active: 3(99) → 1(75) → 0     Free: 5 → 0", "Take node 3 and insert 99 at the front."],
      ["Active: 1(75) → 0     Free: 3 → 5 → 0", "Remove 99 and return node 3 to the free list."]
    ],
    reason:"The number outside parentheses is a node index; the number inside is its value. Every node belongs to exactly one chain."
  },
  {
    id:"lab-5-sentinel-and-circular-doubly-linked-lists", title:"Insert and remove between sentinels",
    frames:[
      ["head ⇄ tail", "The two dummy nodes are linked even when the list is empty."],
      ["head ⇄ 12 ⇄ tail", "Insert 12 between the sentinels and connect both directions."],
      ["head ⇄ 12 ⇄ 99 ⇄ tail", "Insert 99 between 12 and tail."],
      ["head ⇄ 99 ⇄ tail", "Remove 12 by reconnecting its two neighbors."]
    ],
    reason:"Sentinels are not data. Each neighboring pair needs both the next and previous links."
  },
  {
    id:"lab-6-median-of-two-sorted-arrays", title:"Find the tutorial's median partition",
    frames:[
      ["A: 2 · 8 | 9 · 15     B: 1 · 3 · 4 | 7 · 10 · 12", "There are five values on the left, but 8 > 7: A contributed too many."],
      ["A: 2 | 8 · 9 · 15     B: 1 · 3 · 4 · 7 | 10 · 12", "Move A's cut left. 2 ≤ 10 and 7 ≤ 8, so the cut is valid."],
      ["left maximum = 7     right minimum = 8", "The total is even: average the two boundary values."],
      ["median = (7 + 8) / 2 = 7.5", "The combined median is 7.5; no merge was necessary."]
    ],
    reason:"The bar is a cut. Both arrays are sorted; the cross-boundary checks ensure every left value is at most every right value."
  },
  {
    id:"lab-7-bottom-up-merge-sort", title:"Bottom-up merge passes",
    frames:[
      ["7 · 2 · 6 · 3 · 5 · 1 · 4", "Initially each single value is a sorted run."],
      ["2 7 | 3 6 | 1 5 | 4", "Width 1: merge adjacent singletons. The last 4 has no partner."],
      ["2 3 6 7 | 1 4 5", "Width 2: merge adjacent runs; the last right run is shorter."],
      ["1 2 3 4 5 6 7", "Width 4: merge the two remaining runs."]
    ],
    reason:"Bars separate sorted runs after a pass. Each merge writes a temporary range, then copies that range back."
  },
  {
    id:"lab-9-binary-search-trees", title:"Search for 199",
    frames:[
      ["214", "199 < 214: go left."],
      ["214 → 83", "199 > 83: go right."],
      ["214 → 83 → 115", "199 > 115: go right."],
      ["214 → 83 → 115 → 199", "The key matches: search succeeds."]
    ],
    reason:"At each node, the BST ordering lets us discard the opposite subtree."
  },
  {
    id:"lab-10-checking-bsts-and-avl-trees", title:"Height and balance of a small chain",
    frames:[
      ["10 → 5 → 2", "A generated BST chain: each arrow goes to a left child."],
      ["height(2) = 1 + max(−1, −1) = 0", "A leaf has two empty children of height −1."],
      ["height(5) = 1 + max(0, −1) = 1", "Combine the heights returned from the children."],
      ["at 10: |1 − (−1)| = 2", "The difference exceeds 1, so the BST is not AVL."]
    ],
    reason:"A postorder check combines each child's result once and must detect imbalance at every node."
  },
  {
    id:"lab-11-heaps-and-heap-sort", title:"Heap-sort extraction",
    frames:[
      ["4 · 2 · 3 · 1", "Start with a max-heap; the largest value is at the root."],
      ["3 · 2 · 1 | 4", "Swap 4 to the end and repair the three-value heap."],
      ["2 · 1 | 3 · 4", "Move the new maximum 3 to the suffix and repair."],
      ["1 | 2 · 3 · 4", "Move 2 to its final position. The whole array is sorted."]
    ],
    reason:"The bar separates the active heap from the sorted suffix. The heap itself need not be fully sorted."
  }
];

function renderTutorialDemo(example) {
  const heading = document.getElementById(example.id);
  if (!heading) return;
  const section = document.createElement("section");
  section.className = "tutorial-demo";
  section.setAttribute("aria-label", example.title);
  const title = document.createElement("h3");
  title.textContent = example.title;
  const output = document.createElement("div");
  output.className = "tutorial-demo-output";
  const diagram = document.createElement("div");
  diagram.className = "tutorial-diagram";
  diagram.setAttribute("aria-hidden", "true");
  const diagramNote = document.createElement("p");
  if (example.id === "lab-9-binary-search-trees") diagramNote.textContent = "Diagram: search path only; other branches are not shown.";
  if (example.id === "lab-11-heaps-and-heap-sort") diagramNote.textContent = "Diagram: active heap only. The sorted suffix appears below.";
  const message = document.createElement("p");
  const status = document.createElement("div");
  status.setAttribute("aria-live", "polite");
  status.append(output, message);
  const controls = document.createElement("div");
  controls.className = "tutorial-demo-controls";
  const previous = document.createElement("button");
  previous.type = "button";
  previous.textContent = "Previous";
  const next = document.createElement("button");
  next.type = "button";
  next.textContent = "Next step";
  const play = document.createElement("button");
  play.type = "button";
  play.textContent = "Play";
  const reset = document.createElement("button");
  reset.type = "button";
  reset.textContent = "Reset";
  const count = document.createElement("span");
  controls.append(previous, play, next, reset, count);
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = "Why does this work?";
  const explanation = document.createElement("p");
  explanation.textContent = example.reason;
  details.append(summary, explanation);
  section.append(title, diagramNote, diagram, status, controls, details);
  heading.insertAdjacentElement("afterend", section);
  let step = 0;
  let timer = null;
  function stop() {
    if (timer !== null) clearInterval(timer);
    timer = null;
    play.textContent = "Play";
  }
  function draw() {
    output.textContent = example.frames[step][0];
    message.textContent = example.frames[step][1];
    renderTutorialDiagram(diagram, example, step);
    count.textContent = `Step ${step + 1} of ${example.frames.length}`;
    previous.disabled = step === 0;
    next.disabled = step === example.frames.length - 1;
  }
  previous.addEventListener("click", () => { stop(); step--; draw(); });
  next.addEventListener("click", () => { stop(); step++; draw(); });
  reset.addEventListener("click", () => { stop(); step = 0; draw(); });
  play.addEventListener("click", () => {
    if (timer !== null) { stop(); return; }
    if (step === example.frames.length - 1) { step = 0; draw(); }
    play.textContent = "Pause";
    timer = setInterval(() => {
      step++;
      draw();
      if (step === example.frames.length - 1) stop();
    }, 800);
  });
  draw();
}

function renderTutorialDiagram(container, example, step) {
  container.replaceChildren();
  if (example.id === "lab-9-binary-search-trees") {
    drawTutorialTree(container, [214, 83, 115, 199], [[0, 1], [1, 2], [2, 3]],
      [[150, 25], [85, 75], [140, 125], [195, 175]], step + 1);
  } else if (example.id === "lab-11-heaps-and-heap-sort") {
    const heaps = [[4, 2, 3, 1], [3, 2, 1], [2, 1], [1]];
    const values = heaps[step];
    const edges = values.slice(1).map((_, i) => [Math.floor(i / 2), i + 1]);
    drawTutorialTree(container, values, edges, [[150, 25], [85, 85], [215, 85], [55, 145]], values.length);
  } else {
    const tokens = example.frames[step][0].split(/\s+/).filter(token => token && token !== "·");
    for (const token of tokens) {
      const item = document.createElement("span");
      item.className = token === "|" || token === "→" || token === "⇄" ? "diagram-arrow" : "diagram-tile";
      item.textContent = token;
      container.append(item);
    }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      container.animate([{opacity:0.4}, {opacity:1}], {duration:350, easing:"ease-out"});
    }
  }
}

function drawTutorialTree(container, values, edges, positions, activeCount) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.classList.add("tutorial-tree");
  svg.setAttribute("viewBox", "0 0 300 205");
  for (const [from, to] of edges) {
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", positions[from][0]);
    line.setAttribute("y1", positions[from][1]);
    line.setAttribute("x2", positions[to][0]);
    line.setAttribute("y2", positions[to][1]);
    line.classList.toggle("tree-active", to < activeCount);
    svg.append(line);
  }
  values.forEach((value, i) => {
    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", positions[i][0]);
    circle.setAttribute("cy", positions[i][1]);
    circle.setAttribute("r", "20");
    circle.classList.toggle("tree-active", i < activeCount);
    const text = document.createElementNS(ns, "text");
    text.setAttribute("x", positions[i][0]);
    text.setAttribute("y", positions[i][1] + 5);
    text.setAttribute("text-anchor", "middle");
    text.textContent = value;
    svg.append(circle, text);
  });
  container.append(svg);
}

function renderComparisonChart() {
  const demo = document.querySelector('[aria-label="Bubble sort: one pass at a time"]');
  const chart = document.createElement("section");
  chart.className = "tutorial-chart";
  const title = document.createElement("h3");
  title.textContent = "Comparison chart: four values";
  const intro = document.createElement("p");
  intro.textContent = "Generated examples; count value comparisons, not swaps or elapsed time.";
  chart.append(title, intro);
  for (const [label, count] of [
    ["Bubble with early stop: sorted", 3],
    ["Bubble with early stop: reversed", 6],
    ["Selection: any order", 6]
  ]) {
    const row = document.createElement("div");
    row.className = "chart-row";
    const name = document.createElement("span");
    name.textContent = label;
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    bar.style.width = `${count / 6 * 100}%`;
    bar.textContent = `${count} comparisons`;
    row.append(name, bar);
    chart.append(row);
  }
  demo.insertAdjacentElement("afterend", chart);
}

tutorialExamples.forEach(renderTutorialDemo);
renderComparisonChart();
renderConceptMap(document.getElementById("tutorial-map"), {
  cards:[
    ["Representation", "How is the data stored?"],
    ["Invariant", "What must remain true?"],
    ["Operation", "Change it while preserving the rule."]
  ],
  links:["has", "guides"]
});

const tutorialNav = document.querySelectorAll(".tutorial-sidebar nav a");
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of tutorialNav) {
      if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
}, {rootMargin:"-10% 0px -75% 0px"});
for (const example of tutorialExamples) {
  const heading = document.getElementById(example.id);
  if (heading) observer.observe(heading);
}
