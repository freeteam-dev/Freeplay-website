(() => {
  const STORAGE_KEY = "freeplay_wiki_custom_articles_v1";

  function loadCustomArticles() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomArticles(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function getAllArticles() {
    return [...loadCustomArticles(), ...WIKI_ARTICLES];
  }

  function slugify(str) {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const contentEl = document.getElementById("wiki-content");
  const breadcrumbsEl = document.getElementById("wiki-breadcrumbs");
  const recentEl = document.getElementById("recent-changes-list");
  const searchInput = document.getElementById("wiki-search");
  const searchResults = document.getElementById("search-results");
  const addModal = document.getElementById("add-modal");
  const addForm = document.getElementById("add-article-form");
  const catSelect = document.getElementById("art-category");

  function populateCategories() {
    catSelect.innerHTML = WIKI_CATEGORIES.map(
      (c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.title)}</option>`
    ).join("");
  }

  function renderRecentChanges() {
    const articles = [...getAllArticles()]
      .sort((a, b) => (b.updated || "").localeCompare(a.updated || ""))
      .slice(0, 6);

    recentEl.innerHTML = articles
      .map(
        (a) =>
          `<li><a href="#" data-article="${escapeHtml(a.id)}">${escapeHtml(
            a.title
          )}</a><div style="color:#8f98a0;font-size:10px;">${escapeHtml(
            a.updated || ""
          )}</div></li>`
      )
      .join("");
  }

  const PLACEHOLDER_IMG = "src/placeholder.svg";
  function articleImg(a) {
    return escapeHtml((a && a.image) || PLACEHOLDER_IMG);
  }

  function renderHome() {
    const articles = getAllArticles();
    breadcrumbsEl.innerHTML = `<span>Main Page</span>`;

    const cardsHtml = WIKI_CATEGORIES.map((cat) => {
      const items = articles.filter((a) => a.category === cat.id);
      const listHtml = items.length
        ? items
            .map(
              (a) => `
              <li class="has-thumb">
                <img src="${articleImg(a)}" class="list-thumb" alt="" onerror="this.src='src/placeholder.svg'" />
                <div>
                  <a href="#" data-article="${escapeHtml(a.id)}">${escapeHtml(a.title)}</a>
                  <span class="portal-summary">${escapeHtml(a.summary || "")}</span>
                </div>
              </li>`
            )
            .join("")
        : `<li><span class="portal-summary">No articles yet. Click + Add Article to create one.</span></li>`;

      return `
        <section class="portal-box">
          <div class="portal-head">
            <img src="${escapeHtml(cat.icon)}" class="portal-icon" alt="" onerror="this.style.display='none'" />
            <span>${escapeHtml(cat.title)}</span>
          </div>
          <ul class="portal-list">${listHtml}</ul>
        </section>`;
    }).join("");

    contentEl.innerHTML = `
      <div class="welcome-banner">
        <h1>Welcome to the Freeplay Sandbox Wiki</h1>
        <p>The history of the game, unreleased versions, the documentary, devlogs and every feature added so far.</p>
      </div>
      <div class="portal-grid">${cardsHtml}</div>
    `;
  }

  function renderAllArticles() {
    const articles = getAllArticles().sort((a, b) => a.title.localeCompare(b.title));
    breadcrumbsEl.innerHTML = `<a href="#" data-nav="home">Main Page</a> &raquo; <span>All Articles</span>`;
    contentEl.innerHTML = `
      <h1 class="article-title">All Articles (${articles.length})</h1>
      <ul class="portal-list">
        ${articles
          .map(
            (a) => `
            <li class="has-thumb">
              <img src="${articleImg(a)}" class="list-thumb" alt="" onerror="this.src='src/placeholder.svg'" />
              <div>
                <a href="#" data-article="${escapeHtml(a.id)}">${escapeHtml(a.title)}</a>
                <span class="portal-summary">${escapeHtml(a.summary || "")}</span>
              </div>
            </li>`
          )
          .join("")}
      </ul>
    `;
  }

  function renderArticle(id) {
    const article = getAllArticles().find((a) => a.id === id);
    if (!article) return renderHome();
    const cat = WIKI_CATEGORIES.find((c) => c.id === article.category);

    breadcrumbsEl.innerHTML = `<a href="#" data-nav="home">Main Page</a> &raquo; <span>${escapeHtml(
      cat ? cat.title : article.category
    )}</span> &raquo; <span>${escapeHtml(article.title)}</span>`;

    contentEl.innerHTML = `
      <div class="article-layout">
        <article class="article-body">
          <h1 class="article-title">${escapeHtml(article.title)}</h1>
          <figure class="article-figure${article.image ? "" : " is-placeholder"}">
            <img src="${articleImg(article)}" alt="${escapeHtml(article.title)}" onerror="this.src='src/placeholder.svg'" />
            <figcaption>${article.image ? escapeHtml(article.title) : "No photo yet"}</figcaption>
          </figure>
          ${article.body}
        </article>
        <aside class="infobox">
          <div class="infobox-head">
            <img src="${escapeHtml(article.icon || "src/book_open.png")}" class="portal-icon" alt="" onerror="this.style.display='none'" />
            <span>Article Info</span>
          </div>
          <img src="${articleImg(article)}" class="infobox-img" alt="" onerror="this.src='src/placeholder.svg'" />
          <table>
            <tr><td class="label">Category</td><td>${escapeHtml(cat ? cat.title : article.category)}</td></tr>
            <tr><td class="label">Updated</td><td>${escapeHtml(article.updated || "Unknown")}</td></tr>
            <tr><td class="label">Author</td><td>${escapeHtml(article.author || "Community")}</td></tr>
            <tr><td class="label">ID</td><td><code>${escapeHtml(article.id)}</code></td></tr>
          </table>
        </aside>
      </div>
    `;
  }

  // Click delegation
  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      if (nav.dataset.nav === "home") renderHome();
      if (nav.dataset.nav === "all") renderAllArticles();
      return;
    }
    const art = e.target.closest("[data-article]");
    if (art) {
      e.preventDefault();
      searchResults.classList.add("hidden");
      renderArticle(art.dataset.article);
    }
  });

  // Live search
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add("hidden");
      return;
    }
    const matches = getAllArticles().filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.summary || "").toLowerCase().includes(q) ||
        (a.body || "").toLowerCase().includes(q)
    );
    searchResults.innerHTML = matches.length
      ? matches
          .map((m) => `<a href="#" data-article="${escapeHtml(m.id)}">${escapeHtml(m.title)}</a>`)
          .join("")
      : `<div style="padding:6px 8px;color:#8f98a0;font-size:12px;">No matches found.</div>`;
    searchResults.classList.remove("hidden");
  });

  // Modal controls
  function openModal() { addModal.classList.remove("hidden"); }
  function closeModal() { addModal.classList.add("hidden"); }

  document.getElementById("btn-open-add").addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  });
  document.getElementById("btn-close-modal").addEventListener("click", closeModal);
  document.getElementById("btn-cancel-modal").addEventListener("click", closeModal);

  function buildFormArticle() {
    const title = document.getElementById("art-title").value.trim();
    return {
      id: slugify(title) || "article-" + Date.now(),
      title,
      category: document.getElementById("art-category").value,
      icon: document.getElementById("art-icon").value.trim() || "src/book_open.png",
      image: document.getElementById("art-image").value.trim(),
      updated: new Date().toISOString().slice(0, 10),
      author: "Local Draft",
      summary: document.getElementById("art-summary").value.trim(),
      body: document.getElementById("art-body").value.trim()
    };
  }

  addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entry = buildFormArticle();
    const custom = loadCustomArticles();
    custom.unshift(entry);
    saveCustomArticles(custom);
    addForm.reset();
    closeModal();
    renderRecentChanges();
    renderArticle(entry.id);
  });

  document.getElementById("btn-copy-entry").addEventListener("click", async () => {
    const entry = buildFormArticle();
    const snippet = JSON.stringify(entry, null, 2) + ",";
    try {
      await navigator.clipboard.writeText(snippet);
      alert("Copied JS entry to clipboard! Paste it into WIKI_ARTICLES in wiki-data.js.");
    } catch {
      prompt("Copy this JS entry into wiki-data.js:", snippet);
    }
  });

  document.getElementById("btn-export-js").addEventListener("click", (e) => {
    e.preventDefault();
    const exported =
      `// Easy-to-edit Freeplay Sandbox Wiki Data\n\n` +
      `const WIKI_CATEGORIES = ${JSON.stringify(WIKI_CATEGORIES, null, 2)};\n\n` +
      `const WIKI_ARTICLES = ${JSON.stringify(getAllArticles(), null, 2)};\n`;
    const blob = new Blob([exported], { type: "text/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wiki-data.js";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btn-reset-local").addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.removeItem(STORAGE_KEY);
    renderRecentChanges();
    renderHome();
  });

  populateCategories();
  renderRecentChanges();
  renderHome();
})();
