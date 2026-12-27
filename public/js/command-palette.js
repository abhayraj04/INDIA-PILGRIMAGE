// public/js/command-palette.js
// Instant Ctrl+K / Cmd+K Quick-Jump Spotlight Search across all 693 destinations,
// 10 named religions, 7 pilgrimage circuits, and platform tools.
(function () {
  let catalogCache = null;
  let loading = false;

  const QUICK_PAGES = [
    { type: "page", title: "Home", sub: "Discover India's Sacred Heritage", url: "/", icon: "🕊️" },
    { type: "page", title: "Explore All Destinations", sub: "Search, filter by state, category & nearest", url: "/listings", icon: "🧭" },
    { type: "page", title: "All 10 Religions", sub: "Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Parsi, Jewish, Bahá'í, Interfaith", url: "/religions", icon: "✦" },
    { type: "page", title: "7 Pilgrimage Circuits", sub: "Char Dham, Buddhist, Sikh Takhts, Sufi, Jain, Christian & Harmony", url: "/circuits", icon: "🛣️" },
    { type: "page", title: "Custom Trip Planner", sub: "Build, optimize & share a multi-stop route", url: "/planner", icon: "🧳" },
    { type: "page", title: "Interactive Sacred Map", sub: "Live map with Near Me radius & overlays", url: "/maps", icon: "🗺️" },
    { type: "page", title: "Smart Budget Planner", sub: "Real Haversine road-distance INR estimator", url: "/budget", icon: "💰" },
    { type: "page", title: "Divya Yatra AI", sub: "Inclusive AI guide & itinerary generator", url: "/ai-guide", icon: "✨" },
    { type: "page", title: "Sacred Calendar & Festivals", sub: "Year-round multi-faith observances", url: "/festivals", icon: "📅" },
    { type: "page", title: "Etiquette & Respect Guide", sub: "Dress code, footwear, photography & entry rules", url: "/etiquette", icon: "🙏" }
  ];

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function injectStyles() {
    if (document.getElementById("ipCmdStyles")) return;
    const style = document.createElement("style");
    style.id = "ipCmdStyles";
    style.textContent = `
      .ip-cmd-backdrop {
        display: none; position: fixed; inset: 0; z-index: 10800;
        background: rgba(8, 24, 18, 0.62); backdrop-filter: blur(6px);
        align-items: flex-start; justify-content: center; padding: 10vh 16px 24px;
      }
      .ip-cmd-backdrop.open { display: flex; }
      .ip-cmd-box {
        width: 100%; max-width: 640px; max-height: 76vh;
        background: #FCFBF7; border: 1.5px solid #C59B27; border-radius: 18px;
        box-shadow: 0 28px 70px rgba(20, 5, 8, 0.48); overflow: hidden;
        display: flex; flex-direction: column;
      }
      .ip-cmd-input-wrap {
        display: flex; align-items: center; gap: 10px;
        padding: 14px 18px; background: #FFFFFF; border-bottom: 1px solid #DFD6C2;
      }
      .ip-cmd-input {
        flex: 1; border: none; outline: none; font-size: 1rem;
        background: transparent; color: #1E211E; font-family: inherit;
      }
      .ip-cmd-kbd {
        font-size: 0.7rem; font-weight: 700; color: #6B5D52;
        background: #F2ECE0; border: 1px solid #D9C9B2; border-radius: 6px; padding: 2px 7px;
      }
      .ip-cmd-results { overflow-y: auto; padding: 8px; flex: 1; }
      .ip-cmd-item {
        display: flex; align-items: center; gap: 12px; padding: 10px 12px;
        border-radius: 12px; text-decoration: none; color: #1E211E;
        transition: background 0.14s ease;
      }
      .ip-cmd-item:hover, .ip-cmd-item.active { background: #F2ECE0; }
      .ip-cmd-icon {
        width: 38px; height: 38px; border-radius: 10px; flex-shrink: 0;
        background: rgba(18, 53, 40, 0.08); display: flex; align-items: center;
        justify-content: center; font-size: 1.15rem; overflow: hidden;
      }
      .ip-cmd-icon img { width: 100%; height: 100%; object-fit: cover; }
      .ip-cmd-item strong { display: block; font-size: 0.92rem; color: #123528; }
      .ip-cmd-item small { display: block; font-size: 0.76rem; color: #6B5D52; }
      .ip-cmd-foot {
        display: flex; justify-content: space-between; align-items: center;
        padding: 8px 16px; background: #F2ECE0; border-top: 1px solid #DFD6C2;
        font-size: 0.73rem; color: #6B5D52;
      }
      .ip-cmd-trigger {
        display: inline-flex; align-items: center; gap: 5px;
        background: rgba(255, 248, 231, 0.09); color: #FFF8E7;
        border: 1px solid rgba(255, 248, 231, 0.25); border-radius: 999px;
        padding: 6px 10px; font-size: 0.78rem; cursor: pointer;
        transition: background 0.2s, border-color 0.2s;
      }
      .ip-cmd-trigger:hover { background: rgba(226, 193, 90, 0.18); border-color: #E2C15A; color: #E2C15A; }
      @media (max-width: 900px) { .ip-cmd-trigger .ip-cmd-hint { display: none; } }
    `;
    document.head.appendChild(style);
  }

  function buildModal() {
    if (document.getElementById("ipCmdBackdrop")) return document.getElementById("ipCmdBackdrop");
    injectStyles();
    const wrap = document.createElement("div");
    wrap.id = "ipCmdBackdrop";
    wrap.className = "ip-cmd-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Quick jump search");
    wrap.innerHTML = `
      <div class="ip-cmd-box">
        <div class="ip-cmd-input-wrap">
          <i class="bi bi-search" style="color:#C46525;font-size:1.05rem;"></i>
          <input type="text" id="ipCmdInput" class="ip-cmd-input" placeholder="Search 693 destinations, religions, circuits, or tools..." autocomplete="off">
          <span class="ip-cmd-kbd">ESC</span>
        </div>
        <div id="ipCmdResults" class="ip-cmd-results" role="listbox"></div>
        <div class="ip-cmd-foot">
          <span>↑↓ Navigate · Enter Open · Quick Jump</span>
          <span id="ipCmdCount">Instant Search</span>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    return wrap;
  }

  async function ensureCatalog() {
    if (catalogCache || loading) return;
    loading = true;
    try {
      const res = await fetch("/api/listings?limit=all");
      const data = await res.json();
      catalogCache = data.items || [];
    } catch (_) {
      catalogCache = [];
    }
    loading = false;
  }

  let activeIdx = 0;

  function render(query) {
    const resEl = document.getElementById("ipCmdResults");
    const countEl = document.getElementById("ipCmdCount");
    if (!resEl) return;
    const q = (query || "").trim().toLowerCase();
    const loc = window.IPLocation && window.IPLocation.get();

    const pageHits = QUICK_PAGES.filter((p) => !q || `${p.title} ${p.sub}`.toLowerCase().includes(q)).slice(0, q ? 4 : 8);
    let placeHits = [];
    if (q && Array.isArray(catalogCache)) {
      placeHits = catalogCache
        .filter((i) => `${i.title} ${i.city} ${i.state} ${i.religion} ${i.category}`.toLowerCase().includes(q))
        .slice(0, 12)
        .map((i) => {
          let dist = "";
          if (loc && i.coordinates && typeof i.coordinates.lat === "number" && window.IPLocation) {
            const km = Math.max(1, Math.round(window.IPLocation.haversineKm(loc.lat, loc.lng, i.coordinates.lat, i.coordinates.lng) * 1.28));
            dist = ` · ~${km.toLocaleString("en-IN")} km from ${loc.city}`;
          }
          return {
            type: "place",
            title: i.title,
            sub: `${i.icon || "🕊️"} ${i.religion} · ${i.city && i.city !== i.state ? i.city + ", " : ""}${i.state}${dist}`,
            url: `/listings/${encodeURIComponent(i.slug)}`,
            image: i.image
          };
        });
    }

    const combined = [...placeHits, ...pageHits];
    activeIdx = 0;

    if (!combined.length) {
      resEl.innerHTML = `<div style="padding:26px;text-align:center;color:#6B5D52;font-size:0.9rem;">No instant matches for “${esc(query)}”. Press Enter to search the full explorer.</div>`;
      if (countEl) countEl.textContent = "0 results";
      return;
    }

    resEl.innerHTML = combined
      .map((item, idx) => `
        <a href="${esc(item.url)}" class="ip-cmd-item ${idx === 0 ? "active" : ""}" role="option" data-cmd-idx="${idx}">
          <span class="ip-cmd-icon">${item.image ? `<img src="${esc(item.image)}" alt="" loading="lazy">` : esc(item.icon || "🕊️")}</span>
          <span style="min-width:0;flex:1;">
            <strong>${esc(item.title)}</strong>
            <small>${esc(item.sub)}</small>
          </span>
          <i class="bi bi-arrow-return-left" style="color:#B3A18F;font-size:0.8rem;"></i>
        </a>
      `)
      .join("");
    if (countEl) countEl.textContent = catalogCache ? `${catalogCache.length} places indexed` : "Loading places...";
  }

  function open() {
    const bd = buildModal();
    bd.classList.add("open");
    const input = document.getElementById("ipCmdInput");
    render(input ? input.value : "");
    ensureCatalog().then(() => {
      if (bd.classList.contains("open")) render(input ? input.value : "");
    });
    if (input) setTimeout(() => { input.focus(); input.select(); }, 40);
  }

  function close() {
    const bd = document.getElementById("ipCmdBackdrop");
    if (bd) bd.classList.remove("open");
  }

  window.IPCommand = { open, close };

  document.addEventListener("DOMContentLoaded", () => {
    const bd = buildModal();
    const input = document.getElementById("ipCmdInput");

    bd.addEventListener("click", (e) => { if (e.target === bd) close(); });
    if (input) {
      input.addEventListener("input", () => render(input.value));
      input.addEventListener("keydown", (e) => {
        const items = Array.from(document.querySelectorAll(".ip-cmd-item"));
        if (e.key === "ArrowDown" && items.length) {
          e.preventDefault();
          items[activeIdx] && items[activeIdx].classList.remove("active");
          activeIdx = (activeIdx + 1) % items.length;
          items[activeIdx].classList.add("active");
          items[activeIdx].scrollIntoView({ block: "nearest" });
        } else if (e.key === "ArrowUp" && items.length) {
          e.preventDefault();
          items[activeIdx] && items[activeIdx].classList.remove("active");
          activeIdx = (activeIdx - 1 + items.length) % items.length;
          items[activeIdx].classList.add("active");
          items[activeIdx].scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (items[activeIdx]) {
            window.location.href = items[activeIdx].getAttribute("href");
          } else if (input.value.trim()) {
            window.location.href = `/listings?q=${encodeURIComponent(input.value.trim())}`;
          }
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (bd.classList.contains("open")) close();
        else open();
      } else if (e.key === "Escape" && bd.classList.contains("open")) {
        close();
      }
    });
  });
})();
