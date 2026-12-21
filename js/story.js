(function () {
  const titleEl     = document.getElementById("scene-title");
  const textEl      = document.getElementById("scene-text");
  const choicesEl   = document.getElementById("choices");
  const endingEl    = document.getElementById("ending");
  const endingTitle = document.getElementById("ending-title");
  const endingText  = document.getElementById("ending-text");
  const endingNote  = document.getElementById("ending-note");
  const backBtn     = document.getElementById("back-btn");

  let state = { flags: {}, used: {}, counts: {} };
  let history = [];
  let current = null;

  // ---------- Rendering ----------
  function addParagraphs(container, items) {
    (items || []).forEach(function (item) {
      let str = null;
      if (typeof item === "string") str = item;
      else if (!item.when || item.when(state.flags)) str = item.text;
      if (str === null) return;
      const p = document.createElement("p");
      p.textContent = str;
      container.appendChild(p);
    });
  }

  function render(node) {
    textEl.innerHTML = "";
    choicesEl.innerHTML = "";
    endingEl.hidden = true;

    titleEl.textContent = node.title || "";
    titleEl.hidden = !node.title;

    if (node.ending) {
      textEl.hidden = true;
      endingTitle.textContent = "END " + node.ending + ": " + ENDINGS[node.ending];
      endingText.innerHTML = "";
      addParagraphs(endingText, node.text);
      endingNote.textContent = node.note || "";
      endingNote.hidden = !node.note;
      endingEl.hidden = false;
      endingEl.hidden = false;
      Unlock.record(node.ending);                    // only saves endings 9, 10, 11
      analogyLink.hidden = !Unlock.isUnlocked();     // show the link once unlocked
    } else {
      textEl.hidden = false;
      addParagraphs(textEl, node.text);

      (node.choices || []).forEach(function (choice) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "button-choice text-start p-3 rounded-3";

        const label = document.createElement("span");
        label.className = "choice-label d-block fw-semibold";
        label.textContent = choice.label;
        btn.appendChild(label);

        if (choice.detail) {
          const detail = document.createElement("span");
          detail.className = "choice-detail d-block small opacity-75";
          detail.textContent = choice.detail;
          btn.appendChild(detail);
        }

        if (choice.id && state.used[choice.id]) btn.disabled = true;

        btn.addEventListener("click", function () { pick(choice); });
        choicesEl.appendChild(btn);
      });
    }

    // Back button: hidden on the first scene and on endings
    backBtn.hidden = node.ending || history.length === 0;

    window.scrollTo(0, 0);
    if (!titleEl.hidden) titleEl.focus();
  }

  function show(node) {
    current = node;
    render(node);
  }

  // ---------- Navigation ----------
  function snapshot() {
    return { node: current, state: JSON.parse(JSON.stringify(state)) };
  }

  function pick(choice) {
    history.push(snapshot()); // save the scene as it was BEFORE this choice

    if (choice.id && choice.oneShot) state.used[choice.id] = true;
    if (choice.set) Object.assign(state.flags, choice.set);

    let to = choice.to;

    // Repeatable choices (Scene 3): count each pick, end if over the limit,
    // and only move on once every required option has been tried.
    if (choice.tally) {
      const rules = current.tally;
      const key = choice.tally;
      state.counts[key] = (state.counts[key] || 0) + 1;

      if (state.counts[key] > rules.limits[key]) {
        show(STORY.nodes[rules.over[key]]);
        return;
      }

      const allTried = rules.needs.every(function (k) {
        return state.counts[k] > 0;
      });
      to = allTried ? rules.done : rules.back;
    }

    if (choice.result) {
      show({
        text: choice.result,
        choices: [{ label: "Continue", to: to }]
      });
    } else {
      show(STORY.nodes[to]);
    }
  }

  function goBack() {
    const prev = history.pop();
    if (!prev) return;
    state = prev.state;
    show(prev.node);
  }

  function restart() {
    state = { flags: {}, used: {}, counts: {} };
    history = [];
    current = null;
    show(STORY.nodes[STORY.start]);
  }

  backBtn.addEventListener("click", goBack);

  restart();
})();