(() => {
  "use strict";
  const task = document.getElementById("demo-task");
  const next = document.getElementById("demo-next");
  const reset = document.getElementById("demo-reset");
  const status = document.getElementById("demo-status");
  const rows = [...document.querySelectorAll("#demo-steps > li")];
  const messages = {
    edit: ["Route to the Nano Banana MCP in this example.", "Prepare an image-edit request using the supplied reference.", "Check that the edit preserves the reference details the brief asked to keep."],
    cutout: ["Route to the GPT Image MCP in this example.", "Prepare a PNG request with transparency enabled.", "Check that the output has an alpha channel and clean edges."],
    missing: ["The brief asks to edit a reference image.", "Stop. No reference was supplied; no request was prepared.", "Ask for the missing image before trying again."]
  };
  const defaults = rows.map(row => row.querySelector("span").textContent);
  const labels = ["Coordinator", "Image worker", "Reviewer"];
  let step = 0;
  function clear() {
    step = 0;
    rows.forEach((row, i) => {
      delete row.dataset.done;
      row.querySelector("span").textContent = defaults[i];
    });
    next.disabled = false;
    reset.disabled = true;
    next.textContent = "Run next step";
    status.textContent = "Ready to replay.";
  }
  next.addEventListener("click", () => {
    if (step >= rows.length) return;
    const line = messages[task.value][step];
    rows[step].querySelector("span").textContent = line;
    rows[step].dataset.done = "";
    status.textContent = labels[step] + ": " + line;
    step++;
    reset.disabled = false;
    if (step === rows.length) {
      next.disabled = true;
      next.textContent = "Replay complete";
      reset.focus();
    }
  });
  task.addEventListener("change", clear);
  reset.addEventListener("click", () => { clear(); next.focus(); });
  clear();
})();
