(() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  const items = typeof publications !== "undefined" ? publications : [];
  const secs = typeof SECTIONS !== "undefined" ? SECTIONS : [];

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", mobileNav.classList.contains("open") ? "true" : "false");
    });
  }

  // Helper: link to the article's own page when it has one, so search engines
  // see the canonical URL instead of the article.html?id= template.
  const articleUrl = p => (p.href && /\.html$/.test(p.href) && !/^article\.html/.test(p.href))
    ? p.href
    : `article.html?id=${encodeURIComponent(p.id)}`;

  // Helper: srcset/sizes for entries that list lighter copies
  const srcAttrs = (p, sizes) => p && p.srcset ? ` srcset="${esc(p.srcset)}" sizes="${sizes}"` : "";

  // Helper: Article Card HTML
  function articleCard(p) {
    const url = articleUrl(p);
    return `
      <a class="archive-card" href="${url}">
        <div>
          <img src="${esc(p.image || 'assets/gulabi/01-brand-emblem.webp')}"${srcAttrs(p, "(max-width: 760px) 100vw, 420px")} alt="${esc(p.title)}" loading="lazy" decoding="async">
          <div class="card-badges">
            <span class="badge" data-sec="${esc(p.section)}">${esc(p.section)}</span>
            <span class="format-pill">${esc(p.format || 'Article')}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
        </div>
        <div class="meta">BY <strong>${esc(p.author)}</strong> · ${esc(p.readTime)}</div>
      </a>
    `;
  }

  // 1. HOMEPAGE LOGIC (index.html)
  const leadEl = document.getElementById("leadStory");
  if (leadEl && items.length) {
    const lead = items[0];
    leadEl.innerHTML = `
      <a class="lead" href="${esc(articleUrl(lead))}">
        <div class="lead-image">
          <img src="${esc(lead.image)}"${srcAttrs(lead, "(max-width: 760px) 100vw, 600px")} alt="${esc(lead.title)}" loading="eager" fetchpriority="high">
        </div>
        <div class="lead-text">
          <div class="card-badges">
            <span class="badge" data-sec="${esc(lead.section)}">${esc(lead.section)}</span>
            <span class="format-pill">${esc(lead.format || 'Essay')}</span>
          </div>
          <h1>${esc(lead.title)}</h1>
          <p class="deck">${esc(lead.description)}</p>
          <div class="meta">BY <strong>${esc(lead.author)}</strong> · ${esc(lead.date)} · ${esc(lead.readTime)}</div>
        </div>
      </a>
    `;

    const sideEl = document.getElementById("sideStories");
    if (sideEl) {
      sideEl.innerHTML = items.slice(1, 5).map(p => `
        <a class="side-story" href="${esc(articleUrl(p))}">
          <div>
            <div class="card-badges">
              <span class="badge" data-sec="${esc(p.section)}">${esc(p.section)}</span>
              <span class="format-pill">${esc(p.format || 'Essay')}</span>
            </div>
            <h2>${esc(p.title)}</h2>
            <p>${esc(p.description)}</p>
          </div>
          <img src="${esc(p.image)}"${srcAttrs(p, "(max-width: 760px) 100vw, 600px")} alt="${esc(p.title)}" loading="lazy" decoding="async">
        </a>
      `).join("");
    }

    // 6 Color-Blocked Section Cards with Introductions
    const secGrid = document.getElementById("sectionsGrid");
    if (secGrid && secs.length) {
      secGrid.innerHTML = secs.map(s => {
        const count = items.filter(x => x.section === s.id).length;
        return `
          <a class="sec-card" href="sections.html?section=${encodeURIComponent(s.id)}" style="background:${s.color};color:${s.textColor};">
            <div>
              <div class="sec-card-top">
                <span class="mono">${esc(s.num)} / SECTION</span>
                <span style="font-size:20px;">${esc(s.symbol)}</span>
              </div>
              <h3>${esc(s.id)}</h3>
              ${s.film ? `<span class="desk-film" lang="hi">${esc(s.film)}</span>` : ""}
              <p class="sec-tagline">${esc(s.tagline)}</p>
              <p class="sec-intro">${esc(s.intro)}</p>
            </div>
            <div class="sec-card-foot" style="border-color:${s.textColor === '#ffffff' ? 'rgba(255,255,255,0.3)' : 'rgba(17,17,17,0.25)'}">
              <span>${count ? `${count} ${count === 1 ? 'PIECE' : 'PIECES'} PUBLISHED` : 'COMING SOON'}</span>
              <span>EXPLORE SECTION ↗</span>
            </div>
          </a>
        `;
      }).join("");
    }

    // Latest Grid on Homepage
    const homeArchive = document.getElementById("homeArchiveGrid");
    if (homeArchive) {
      homeArchive.innerHTML = items.slice(0, 6).map(articleCard).join("");
    }
  }

  // 2. SECTIONS DIRECTORY & LANDING PAGE (sections.html)
  const secDirectory = document.getElementById("sectionsDirectory");
  if (secDirectory && secs.length) {
    const params = new URLSearchParams(window.location.search);
    const activeSec = params.get("section") || "ALL";

    const filterBar = document.getElementById("sectionFilterBar");
    if (filterBar) {
      filterBar.innerHTML = `
        <a class="chip ${activeSec === 'ALL' ? 'active' : ''}" href="sections.html">All 6 Sections</a>
        ${secs.map(s => `
          <a class="chip ${activeSec === s.id ? 'active' : ''}" href="sections.html?section=${encodeURIComponent(s.id)}">${esc(s.id)}</a>
        `).join("")}
      `;
    }

    const visibleSecs = activeSec === "ALL" ? secs : secs.filter(s => s.id === activeSec);
    secDirectory.innerHTML = visibleSecs.map(s => {
      const secItems = items.filter(p => p.section === s.id);
      return `
        <section style="margin-bottom:56px;">
          <div style="background:${s.color};color:${s.textColor};border:1.5px solid var(--ink);box-shadow:6px 6px 0 var(--ink);padding:32px;margin-bottom:26px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="mono">${esc(s.num)} / DESK &amp; SECTION</span>
              <span style="font-size:24px;">${esc(s.symbol)}</span>
            </div>
            <h2 style="font:700 clamp(28px,4vw,44px)/1.05 var(--display);margin:0 0 10px;letter-spacing:-0.03em;">${esc(s.id)} ${s.film ? `<span class="desk-film" lang="hi">${esc(s.film)}</span>` : ""}</h2>
            <p style="font:700 16px/1.4 var(--sans);margin:0 0 12px;">${esc(s.tagline)}</p>
            <p style="font-size:15.5px;line-height:1.65;max-width:75ch;margin:0;">${esc(s.intro)}</p>
            ${s.writer ? `<p class="mono" style="margin:16px 0 0;">${esc(s.writer)}</p>` : ""}
          </div>
          <div class="archive-grid">
            ${secItems.length
              ? secItems.map(articleCard).join("")
              : `<div class="empty">The first <strong>${esc(s.id)}</strong> stories are being edited right now. Got one for this desk? <a href="write-for-us.html" style="text-decoration:underline;color:var(--pink);">Pitch it ↗</a></div>`
            }
          </div>
        </section>
      `;
    }).join("");
  }

  // 3. INTERACTIVE ARCHIVE PAGE (articles.html)
  const archiveGrid = document.getElementById("archiveGrid");
  if (archiveGrid && !leadEl) {
    let currentSection = "ALL";
    let currentFormat = "ALL";
    const archiveParams = new URLSearchParams(window.location.search);
    let currentQuery = archiveParams.get("q") || "";
    const searchBox = document.getElementById("searchInput");
    if (searchBox && currentQuery) searchBox.value = currentQuery;

    const renderArchive = () => {
      const q = currentQuery.trim().toLowerCase();
      const filtered = items.filter(p => {
        const matchSec = currentSection === "ALL" || p.section === currentSection;
        const matchFmt = currentFormat === "ALL" || (p.format || "Article") === currentFormat;
        const hay = [p.title, p.description, p.author, p.section, p.format, ...(p.tags || [])].join(" ").toLowerCase();
        const matchQ = !q || hay.includes(q);
        return matchSec && matchFmt && matchQ;
      });

      archiveGrid.innerHTML = filtered.length
        ? filtered.map(articleCard).join("")
        : `<div class="empty">Nothing here yet. Maybe you should write it? <a href="write-for-us.html" style="text-decoration:underline;color:var(--pink);">Pitch us ↗</a></div>`;

      const countEl = document.getElementById("resultCount");
      if (countEl) countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'WORK' : 'WORKS'} FOUND`;
    };

    document.getElementById("sectionFilters")?.addEventListener("click", e => {
      const btn = e.target.closest("[data-sec]");
      if (!btn) return;
      currentSection = btn.dataset.sec;
      document.querySelectorAll("#sectionFilters .chip").forEach(b => b.classList.toggle("active", b === btn));
      renderArchive();
    });

    document.getElementById("formatFilters")?.addEventListener("click", e => {
      const btn = e.target.closest("[data-fmt]");
      if (!btn) return;
      currentFormat = btn.dataset.fmt;
      document.querySelectorAll("#formatFilters .chip").forEach(b => b.classList.toggle("active", b === btn));
      renderArchive();
    });

    document.getElementById("searchInput")?.addEventListener("input", e => {
      currentQuery = e.target.value;
      renderArchive();
    });

    renderArchive();
  }

  // 4. SINGLE ARTICLE READER PAGE (article.html?id=...)
  const readerContainer = document.getElementById("articleReader");
  if (readerContainer) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const p = items.find(x => String(x.id) === String(id)) || items[0];

    if (p) {
      document.title = `${p.title} — Gulabi Bagawat`;
      const bodyHtml = (p.body || []).map(block => {
        if (block && typeof block === "object" && block.type === "image") {
          return `<figure class="reader-inline-figure" style="margin:38px auto;max-width:780px;text-align:center;">
            <img src="${esc(block.src)}" alt="${esc(block.alt)}" loading="lazy" style="display:block;width:100%;height:auto;border:5px solid var(--white);box-shadow:8px 8px 0 var(--pink);">
            ${block.caption ? `<figcaption style="font:italic 14px/1.5 var(--serif);color:var(--muted);margin-top:14px;">${esc(block.caption)}</figcaption>` : ""}
          </figure>`;
        }
        return /^## /.test(block)
          ? `<h2>${esc(block.replace(/^## /, ""))}</h2>`
          : `<p>${esc(block)}</p>`;
      }).join("");

      const tagsHtml = (p.tags || []).map(t => `<span class="format-pill">#${esc(t)}</span>`).join("");
      const pdfBtn = p.pdf
        ? `<a class="pink-btn" href="${esc(p.pdf)}" target="_blank" rel="noopener">Read Full Preprint / PDF ↗</a>`
        : "";

      const related = items.filter(x => x.section === p.section && String(x.id) !== String(p.id)).slice(0, 3);

      readerContainer.innerHTML = `
        <div class="card-badges" style="margin-top:24px;">
          <a class="badge" data-sec="${esc(p.section)}" href="sections.html?section=${encodeURIComponent(p.section)}">${esc(p.section)}</a>
          <span class="format-pill">${esc(p.format || 'Essay')}</span>
        </div>
        <h1>${esc(p.title)}</h1>
        <p class="reader-deck">${esc(p.description)}</p>
        <div class="meta">BY <strong>${esc(p.author)}</strong> · ${esc(p.date)} · ${esc(p.readTime)}</div>

        ${p.summary ? `
          <div class="in-brief-box">
            <strong>✳ In Brief</strong>
            <div>${esc(p.summary)}</div>
          </div>
        ` : ""}

        ${pdfBtn ? `<div style="margin:20px 0;">${pdfBtn}</div>` : ""}

        <img class="reader-cover" src="${esc(p.image)}" alt="${esc(p.title)}">

        <article class="reader-body">
          ${bodyHtml}
        </article>

        ${tagsHtml ? `<div class="tag-list">${tagsHtml}</div>` : ""}

        ${related.length ? `
          <section style="margin-top:64px;padding-top:32px;border-top:1.5px solid var(--ink);">
            <span class="eyebrow">MORE FROM ${esc(p.section)}</span>
            <h2 style="font:700 28px var(--display);margin:8px 0 20px;">Related Reading</h2>
            <div class="archive-grid">
              ${related.map(articleCard).join("")}
            </div>
          </section>
        ` : ""}
      `;
    }
  }
})();
