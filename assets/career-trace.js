(() => {
  "use strict";
  const links = [...document.querySelectorAll("[data-trace]")];
  const board = document.getElementById("connections");
  const excerpt = document.getElementById("trace-excerpt");
  const detail = document.getElementById("trace-link");
  const ids = ["trace-object", "trace-title", "trace-note"];
  const original = ids.map(id => document.getElementById(id).textContent);
  const entries = {
    amdahl: [...original, excerpt.textContent, detail.textContent, detail.getAttribute("href")],
    rockweb: ["RockNet and RockWeb, 1995–97", "What the fans did there", "One Zero tour post lists sound clips, set lists and the mailing list. It still reads like instructions for a community that was up and running.", "PC/Computing · 1995\nNCSA Mosaic · 1996\nrec.music.misc · 1997", "Read the RockWeb story", "#rockweb"],
    netscape: ["JavaScript: The Definitive Guide, 2nd ed.", "The bug list people needed", "I helped people get their code to work in the browser. David Flanagan credited me for finding answers and supplying the known-bugs list.", "David Flanagan\nAppendix B · known bugs\nSecond edition · 1996", "Read the Netscape story", "#netscape"],
    herbalife: ["Herbalife Nutrition, 2016–23", "Keeping commerce up", "I grew the DevOps and SRE organization from four to more than 40 and gave five platform teams clear areas to own.", "4 → 40+ engineers\n90+ markets served\n82% fewer Sev1 incidents", "See the Herbalife work", "#herbalife"],
    oss: ["Public code · github.com/ryaker", "I built an Outlook server for Claude", "It lets Claude work with email and calendars through Microsoft Graph. The code is public.", "ryaker/outlook-mcp\nMicrosoft Graph\nOutlook email and calendar", "Open the Outlook MCP repo", "https://github.com/ryaker/outlook-mcp"]
  };
  if (!board || !links.length) return;
  function select(link) {
    const entry = entries[link.dataset.trace];
    if (!entry) return;
    links.forEach(item => item.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "true");
    ids.forEach((id, i) => { document.getElementById(id).textContent = entry[i]; });
    excerpt.textContent = entry[3];
    detail.textContent = entry[4];
    detail.setAttribute("href", entry[5]);
    board.classList.remove("trace-pulse");
    requestAnimationFrame(() => board.classList.add("trace-pulse"));
  }
  links.forEach(link => {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      select(link);
    });
  });
})();
