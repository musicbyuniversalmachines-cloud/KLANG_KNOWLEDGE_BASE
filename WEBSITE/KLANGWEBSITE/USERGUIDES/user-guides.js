/* Client-side index filtering. No external dependencies or backend. */
(() => {
  "use strict";
  const form = document.querySelector(".ug-search");
  const input = document.getElementById("ug-search-input");
  const clear = document.getElementById("ug-search-clear");
  const status = document.getElementById("ug-search-results");
  const empty = document.getElementById("ug-no-results");
  const nav = document.querySelector(".ug-index-navigation");
  if (!form || !input || !clear || !status || !empty || !nav) return;

  const normalize = value => value.toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const groups = [...document.querySelectorAll(".ug-guide-group")].map(section => {
    const category = section.querySelector("h2")?.textContent || "";
    const link = [...nav.querySelectorAll("a")].find(a => a.getAttribute("href") === "#" + section.id);
    const rows = [...section.querySelectorAll(".ug-guide-row")].map(row => ({
      row,
      haystack: normalize([
        category,
        row.querySelector(".ug-guide-copy")?.textContent || "",
        row.querySelector("img")?.alt || "",
        row.dataset.search || ""
      ].join(" "))
    }));
    return { section, link, rows };
  });
  const total = groups.reduce((sum, group) => sum + group.rows.length, 0);

  function filter() {
    const query = normalize(input.value);
    const terms = query ? query.split(/\s+/) : [];
    let count = 0;
    for (const group of groups) {
      let groupCount = 0;
      for (const { row, haystack } of group.rows) {
        const match = terms.every(term => haystack.includes(term));
        row.hidden = !match;
        if (match) groupCount++;
      }
      group.section.hidden = groupCount === 0;
      if (group.link) group.link.hidden = groupCount === 0;
      count += groupCount;
    }
    nav.hidden = count === 0;
    empty.hidden = count !== 0;
    clear.disabled = input.value.length === 0;
    status.textContent = terms.length ? count + " of " + total + " components" : total + " components";
  }

  form.addEventListener("submit", event => event.preventDefault());
  input.addEventListener("input", filter);
  input.addEventListener("search", filter);
  clear.addEventListener("click", () => {
    input.value = "";
    filter();
    input.focus();
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      input.value = "";
      filter();
    }
  });
  filter();
  form.hidden = false;
})();
