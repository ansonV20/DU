# UI/UX guidelines

- Sources of truth: `index.html`, `style.css`, `app.js`, `line-traces.js`, `recursive-sorts.js`, `structures.js`, `tree-extras.js`, and `running-time.js`.
- Framework: standalone HTML, CSS, and JavaScript. No UI, icon, or animation library.
- Layout: topic navigation, explanation/code, and interactive visualizer; columns stack on narrow screens and topic navigation becomes a select.
- Palette: linen, golden chestnut, espresso, toffee brown, and desert sand defined in `style.css`.
- Typography: system sans-serif headings and body text; monospace code.
- Motion: native transitions and the Web Animations API for algorithm steps. Respect `prefers-reduced-motion`.
- Heap sort shows the active heap as a tree alongside its array; the sorted suffix stays in the array.
- Step explanations simulate illustrative Java statements, conditions, calls and returns; the visualization does not execute Java.
- Sorting version selection changes the displayed code and the synchronized trace; merge sort and quicksort are already recursive.
- Structure operations use the existing trace controls; list cards show actual references, including temporary detached nodes.
- Traversal order and AVL insertions use the shared tree visualizer; circular list cards show wraparound references.
- Running time describes the selected operation, with best, average, worst, and explicit assumptions.
- Sorting, peak finding, and heap lessons include movable, keyboard-operable concept maps and focused worked examples; sorting and peak presets load the existing trace controls.
- Sorting lessons also include a separate tagged-record variant trace; it does not change the main code or simulation.
- The expressions topic uses a separate offline page linked from the topic navigation, with a notation converter, expression tree, and stack traces.
- Accessibility: labeled inputs and step slider, keyboard-operable controls, visible focus, and a live step description.
- Course notes are generated from `notes.md` using the command in `notes-template.html` and share the lab's palette and typography.
- The tutorial guide is generated from `tutorials-visual.md`; it provides short explanations, playable traces and diagrams. `tutorials.md` retains the detailed notes.
