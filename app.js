(() => {
  "use strict";

  const config = window.MGPS_SITE ?? {};
  const paperLink = document.getElementById("paper-link");
  const githubLink = document.getElementById("github-link");
  const pagesHost = location.hostname.match(/^([a-z\d-]+)\.github\.io$/i);
  const pagesRepo = location.pathname.split("/").filter(Boolean)[0];
  const githubUrl = config.githubUrl || (pagesHost && `https://github.com/${pagesHost[1]}/${pagesRepo || location.hostname}`);

  if (config.paperUrl) paperLink.href = config.paperUrl;
  else paperLink.hidden = true;
  if (githubUrl) {
    githubLink.href = githubUrl;
    githubLink.hidden = false;
  }

  const copyButton = document.getElementById("copy-citation");
  const citation = document.getElementById("bibtex-code");
  const copyStatus = document.getElementById("copy-status");
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      copyStatus.textContent = "BibTeX copied.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(citation);
      selection.removeAllRanges();
      selection.addRange(range);
      copyStatus.textContent = "BibTeX selected. Use your keyboard to copy it.";
    }
    copyStatus.hidden = false;
  });

  const references = window.MGPS_REFERENCES ?? [];
  if (!references.length) return;

  const topics = new Map([
    ["information", "Condition Extraction and Representation"],
    ["methods", "Solving Methods"],
    ["training", "Training & Adaptation"],
    ["evaluation", "Evaluation"],
  ]);
  const stats = document.getElementById("reference-stats");
  const filters = document.getElementById("category-buttons");
  const search = document.getElementById("paper-search");
  const table = document.getElementById("reference-table-wrap");
  const list = document.getElementById("reference-list");
  const status = document.getElementById("reference-status");
  const more = document.getElementById("show-more");
  const pageSize = 15;
  let limit = pageSize;
  let category = "";

  function normalize(value) {
    return String(value ?? "").normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
  }

  const indexed = references.map((paper) => {
    const categories = (paper.categories ?? []).filter((key) => topics.has(key));
    const labels = categories.map((key) => topics.get(key));
    return {
      paper,
      categories,
      labels,
      searchText: normalize([paper.title, paper.authors, paper.venue, paper.year, paper.key, ...labels].join(" ")),
    };
  });

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function referenceRow({ paper, labels }) {
    const row = document.createElement("tr");
    const reference = element("th", "reference-paper");
    reference.scope = "row";
    const number = element("span", "reference-number", `[${paper.number}]`);

    const linked = /^https?:\/\//i.test(paper.url ?? "");
    const title = element(linked ? "a" : "span", "reference-title", paper.title);
    if (linked) {
      title.href = paper.url;
      title.target = "_blank";
      title.rel = "noopener noreferrer";
    }

    const authors = element("p", "reference-authors", paper.authors);
    authors.title = paper.authors;
    reference.append(number, " ", title, authors);

    const categories = element("td", "reference-categories");
    const tagList = element("div", "reference-tag-list");
    const shownLabels = labels.length ? labels : ["Other sections"];
    tagList.append(...shownLabels.map((label) => element("span", "reference-tag", label)));
    categories.append(tagList);

    row.append(reference, element("td", "reference-year", paper.year),
      element("td", "reference-venue", paper.venue), categories);
    return row;
  }

  function render() {
    const query = normalize(search.value).trim();
    const number = query.match(/^\[?(\d{1,3})\]?$/);
    const words = query.split(/\s+/).filter(Boolean);
    const matching = indexed.filter(({ paper, categories, searchText }) =>
      (!category || categories.includes(category)) && (number
        ? paper.number === Number(number[1])
        : words.every((word) => searchText.includes(word))));
    const visible = matching.slice(0, limit);
    list.replaceChildren(...visible.map(referenceRow));
    table.hidden = !visible.length;
    more.hidden = visible.length >= matching.length;
    status.textContent = matching.length
      ? `${visible.length} of ${matching.length} ${matching.length === 1 ? "reference" : "references"}`
      : "No references match your search.";
  }

  const counts = new Map([...topics.keys()].map((key) => [key, 0]));
  for (const { categories } of indexed) {
    for (const key of categories) counts.set(key, counts.get(key) + 1);
  }
  for (const [key, label] of [["", "Total Papers"], ...topics]) {
    const card = element("div", "reference-stat");
    card.append(element("dt", "reference-stat-label", label),
      element("dd", "reference-stat-value", key ? counts.get(key) : references.length));
    stats.append(card);
  }

  for (const [key, label] of [["", "All Papers"], ...topics]) {
    const button = element("button", "category-button", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(!key));
    button.addEventListener("click", () => {
      filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
      category = key;
      limit = pageSize;
      render();
    });
    filters.append(button);
  }

  stats.hidden = false;
  document.getElementById("reference-count-note").hidden = false;
  status.hidden = false;
  search.closest(".reference-controls").hidden = false;
  search.addEventListener("input", () => {
    limit = pageSize;
    render();
  });
  more.addEventListener("click", () => {
    limit += pageSize;
    render();
  });
  render();
})();
