(() => {
  function getAllArticles() {
    return [...WIKI_ARTICLES];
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
        : `<li><span class="portal-summary">No articles yet.</span></li>`;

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

  function renderCategory(id) {
    const cat = WIKI_CATEGORIES.find((c) => c.id === id);
    if (!cat) return renderHome();
    const items = getAllArticles().filter((a) => a.category === id);
    breadcrumbsEl.innerHTML = `<a href="#" data-nav="home">Main Page</a> &raquo; <span>${escapeHtml(cat.title)}</span>`;
    contentEl.innerHTML = `
      <h1 class="article-title">${escapeHtml(cat.title)}</h1>
      <ul class="portal-list">${
        items.length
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
          : `<li><span class="portal-summary">No articles yet.</span></li>`
      }</ul>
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
    const catLink = e.target.closest("[data-category]");
    if (catLink) {
      e.preventDefault();
      renderCategory(catLink.dataset.category);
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

  renderRecentChanges();
  renderHome();
})();
