"use strict";

(function () {
  let initialized = false;

  function boot() {
    if (initialized) return;
    const data = window.COMP2011_ALGORITHMS || [];
    if (!data.length) return;
    initialized = true;

  const navEl = document.getElementById("algo-nav");
  const countEl = document.getElementById("algo-count");
  const searchEl = document.getElementById("algo-search");
  const mobileSelectEl = document.getElementById("algo-mobile-select");

  const groupEl = document.getElementById("algo-group");
  const indexEl = document.getElementById("algo-index");
  const titleEl = document.getElementById("algo-title");
  const subtitleEl = document.getElementById("algo-subtitle");
  const badgesEl = document.getElementById("algo-badges");
  const storyEl = document.getElementById("algo-story");
  const logicEl = document.getElementById("algo-logic");
  const exampleEl = document.getElementById("algo-example");
  const codeEl = document.getElementById("algo-code");
  const copyBtn = document.getElementById("algo-copy");
  const prevBtn = document.getElementById("algo-prev");
  const nextBtn = document.getElementById("algo-next");

  let filtered = data.slice();
  let currentId = data[0].id;

  const hashId = location.hash.replace(/^#/, "");
  if (hashId && data.some((item) => item.id === hashId)) {
    currentId = hashId;
  }

  function appendFormattedText(parent, text) {
    const parts = String(text || "").split(/(`[^`]+`)/g);
    parts.forEach((part) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        const code = document.createElement("code");
        code.className = "inline-code";
        code.textContent = part.slice(1, -1);
        parent.appendChild(code);
      } else if (part) {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  function renderNav() {
    navEl.innerHTML = "";
    mobileSelectEl.innerHTML = "";
    countEl.textContent = String(filtered.length);

    let lastGroup = "";
    let currentOptGroup = null;

    filtered.forEach((item) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        const heading = document.createElement("div");
        heading.className = "algo-nav-group";
        heading.textContent = item.group;
        navEl.appendChild(heading);

        currentOptGroup = document.createElement("optgroup");
        currentOptGroup.label = item.group;
        mobileSelectEl.appendChild(currentOptGroup);
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "algo-nav-btn" + (item.id === currentId ? " active" : "");
      btn.dataset.id = item.id;

      const titleSpan = document.createElement("span");
      titleSpan.textContent = item.title;
      const tagSpan = document.createElement("span");
      tagSpan.className = "algo-nav-tag";
      tagSpan.textContent = item.lec || "";

      btn.appendChild(titleSpan);
      btn.appendChild(tagSpan);
      btn.addEventListener("click", () => selectAlgorithm(item.id));
      navEl.appendChild(btn);

      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = `${item.title} (${item.lec})`;
      if (item.id === currentId) opt.selected = true;
      (currentOptGroup || mobileSelectEl).appendChild(opt);
    });
  }

  function renderDetail() {
    const idx = filtered.findIndex((item) => item.id === currentId);
    const activeIdx = idx >= 0 ? idx : 0;
    const item = filtered[activeIdx] || data[0];
    if (!item) return;

    currentId = item.id;
    groupEl.textContent = item.group;
    indexEl.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(filtered.length).padStart(2, "0")}`;
    titleEl.textContent = item.title;
    subtitleEl.textContent = item.subtitle;

    badgesEl.innerHTML = "";
    if (item.lec) {
      const b = document.createElement("span");
      b.className = "algo-badge lec";
      b.textContent = item.lec;
      badgesEl.appendChild(b);
    }
    if (item.time) {
      const b = document.createElement("span");
      b.className = "algo-badge";
      b.textContent = "Time: " + item.time;
      badgesEl.appendChild(b);
    }
    if (item.space) {
      const b = document.createElement("span");
      b.className = "algo-badge";
      b.textContent = "Space: " + item.space;
      badgesEl.appendChild(b);
    }

    storyEl.innerHTML = "";
    appendFormattedText(storyEl, item.story);

    logicEl.innerHTML = "";
    item.logic.forEach((step) => {
      const li = document.createElement("li");
      if (typeof step === "string") {
        appendFormattedText(li, step);
      } else {
        const wrap = document.createElement("div");
        wrap.className = "logic-block";
        if (step.heading) {
          const h = document.createElement("strong");
          h.className = "logic-heading";
          h.textContent = step.heading;
          wrap.appendChild(h);
        }
        if (step.text) {
          const p = document.createElement("div");
          appendFormattedText(p, step.text);
          wrap.appendChild(p);
        }
        if (step.code) {
          const pre = document.createElement("pre");
          pre.className = "logic-code";
          const code = document.createElement("code");
          code.textContent = step.code;
          pre.appendChild(code);
          wrap.appendChild(pre);
        }
        if (step.example) {
          const ex = document.createElement("pre");
          ex.className = "logic-example";
          ex.textContent = step.example;
          wrap.appendChild(ex);
        }
        li.appendChild(wrap);
      }
      logicEl.appendChild(li);
    });

    exampleEl.textContent = item.example;
    codeEl.textContent = item.code;

    prevBtn.disabled = activeIdx <= 0;
    nextBtn.disabled = activeIdx >= filtered.length - 1;
    copyBtn.textContent = "複製 Java Code";

    document.querySelectorAll(".algo-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.id === currentId);
    });
    if (mobileSelectEl.value !== currentId) {
      mobileSelectEl.value = currentId;
    }
  }

  function selectAlgorithm(id) {
    currentId = id;
    renderDetail();
    try {
      if (history.replaceState) {
        history.replaceState(null, "", location.pathname + location.search + "#" + id);
      }
    } catch (_) {
      // Ignore history errors in sandboxed/proxy previews like htmlpreview.github.io
    }
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (_) {
      window.scrollTo(0, 0);
    }
  }

  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    if (!q) {
      filtered = data.slice();
    } else {
      filtered = data.filter((item) => {
        const hay = `${item.title} ${item.subtitle} ${item.group} ${item.lec} ${item.story}`.toLowerCase();
        return hay.includes(q);
      });
    }
    if (filtered.length > 0 && !filtered.some((item) => item.id === currentId)) {
      currentId = filtered[0].id;
    }
    renderNav();
    if (filtered.length > 0) renderDetail();
  });

  mobileSelectEl.addEventListener("change", () => {
    selectAlgorithm(mobileSelectEl.value);
  });

  prevBtn.addEventListener("click", () => {
    const idx = filtered.findIndex((item) => item.id === currentId);
    if (idx > 0) selectAlgorithm(filtered[idx - 1].id);
  });

  nextBtn.addEventListener("click", () => {
    const idx = filtered.findIndex((item) => item.id === currentId);
    if (idx >= 0 && idx < filtered.length - 1) selectAlgorithm(filtered[idx + 1].id);
  });

  copyBtn.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(codeEl.textContent).then(() => {
        copyBtn.textContent = "已複製！";
        setTimeout(() => { copyBtn.textContent = "複製 Java Code"; }, 1600);
      });
    }
  });

  renderNav();
  renderDetail();
  }

  boot();
  if (!initialized) {
    window.addEventListener("load", boot);
    setTimeout(boot, 50);
    setTimeout(boot, 300);
  }
})();
