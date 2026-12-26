/* ==========================================================================
   public/js/trip-builder.js
   Lightweight client-side Custom Multi-Stop Journey Builder (works signed-in or guest).
   Persists stops in localStorage and updates navbar badge + toast feedback live.
   ========================================================================== */
(function () {
  const STORAGE_KEY = "ip_custom_trip_v1";

  function readTrip() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function writeTrip(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {}
    updateBadges(items.length);
    window.dispatchEvent(new CustomEvent("ip:trip-updated", { detail: items }));
  }

  function showToast(msg) {
    let el = document.getElementById("ipToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "ipToast";
      el.className = "ip-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function updateBadges(count) {
    document.querySelectorAll("[data-trip-badge]").forEach(el => {
      el.textContent = count > 0 ? String(count) : "";
      el.style.display = count > 0 ? "inline-flex" : "none";
    });
    document.querySelectorAll("[data-trip-slug]").forEach(btn => {
      const slug = btn.getAttribute("data-trip-slug");
      const inTrip = readTrip().some(s => s.slug === slug);
      btn.classList.toggle("in-trip", inTrip);
      const label = btn.querySelector(".trip-label");
      if (label) {
        label.textContent = inTrip ? "In My Trip" : (btn.dataset.defaultLabel || "Add to Trip");
      }
      const icon = btn.querySelector("i");
      if (icon && btn.dataset.toggleIcon !== "false") {
        icon.className = inTrip ? "bi bi-check-lg" : "bi bi-plus-lg";
      }
    });
  }

  function haversineKm(a, b) {
    if (!a || !b || a.lat == null || b.lat == null) return 0;
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLng = ((b.lng - a.lng) * Math.PI) / 180;
    const lat1 = (a.lat * Math.PI) / 180;
    const lat2 = (b.lat * Math.PI) / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(h))));
  }

  window.IPTrip = {
    getAll: readTrip,
    has: (slug) => readTrip().some(s => s.slug === slug),
    add: (stop) => {
      if (!stop || !stop.slug) return;
      const items = readTrip();
      if (items.some(s => s.slug === stop.slug)) {
        showToast(`${stop.title} is already in your trip.`);
        return;
      }
      if (items.length >= 20) {
        showToast("Trip planner supports up to 20 stops.");
        return;
      }
      items.push({
        slug: stop.slug,
        title: stop.title,
        religion: stop.religion || "Sacred Site",
        icon: stop.icon || "🕊️",
        state: stop.state || "India",
        image: stop.image || "",
        lat: Number(stop.lat),
        lng: Number(stop.lng)
      });
      writeTrip(items);
      showToast(`Added "${stop.title}" to My Trip (${items.length} stop${items.length === 1 ? "" : "s"})`);
    },
    toggle: (stop) => {
      if (!stop || !stop.slug) return;
      if (window.IPTrip.has(stop.slug)) {
        window.IPTrip.remove(stop.slug);
      } else {
        window.IPTrip.add(stop);
      }
    },
    remove: (slug) => {
      const items = readTrip();
      const target = items.find(s => s.slug === slug);
      const next = items.filter(s => s.slug !== slug);
      writeTrip(next);
      if (target) showToast(`Removed "${target.title}" from My Trip`);
    },
    move: (index, dir) => {
      const items = readTrip();
      const target = index + dir;
      if (target < 0 || target >= items.length) return;
      const tmp = items[index];
      items[index] = items[target];
      items[target] = tmp;
      writeTrip(items);
    },
    clear: () => {
      writeTrip([]);
      showToast("Cleared your custom trip stops.");
    },
    totalDistanceKm: (items) => {
      const list = items || readTrip();
      let total = 0;
      for (let i = 1; i < list.length; i++) {
        total += haversineKm(list[i - 1], list[i]);
      }
      return total;
    },
    segmentDistanceKm: haversineKm,
    toast: showToast
  };

  // Lightweight local Recently Viewed & Search History (works for guests & signed-in users)
  const VIEWS_KEY = "ip_recently_viewed_v1";
  const SEARCH_KEY = "ip_search_history_v1";
  function readList(k) {
    try { const v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v : []; } catch (_) { return []; }
  }
  function writeList(k, arr) {
    try { localStorage.setItem(k, JSON.stringify(arr)); } catch (_) {}
  }
  window.IPHistory = {
    getViews: () => readList(VIEWS_KEY),
    recordView: (item) => {
      if (!item || !item.slug) return;
      const list = readList(VIEWS_KEY).filter(x => x.slug !== item.slug);
      list.unshift({ slug: item.slug, title: item.title, religion: item.religion, icon: item.icon, state: item.state, image: item.image });
      writeList(VIEWS_KEY, list.slice(0, 10));
    },
    getSearches: () => readList(SEARCH_KEY),
    recordSearch: (q) => {
      const clean = String(q || "").trim();
      if (clean.length < 2) return;
      const list = readList(SEARCH_KEY).filter(x => x.toLowerCase() !== clean.toLowerCase());
      list.unshift(clean);
      writeList(SEARCH_KEY, list.slice(0, 8));
    },
    clearAll: () => {
      writeList(VIEWS_KEY, []);
      writeList(SEARCH_KEY, []);
    }
  };

  // Global scroll progress bar, back-to-top, and smooth reveal observer
  document.addEventListener("DOMContentLoaded", () => {
    updateBadges(readTrip().length);

    // Scroll progress bar
    const bar = document.getElementById("ipScrollProgress");
    const topBtn = document.getElementById("ipBackToTop");
    window.addEventListener("scroll", () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && max > 0) {
        bar.style.width = Math.min(100, (window.scrollY / max) * 100).toFixed(1) + "%";
      }
      if (topBtn) {
        topBtn.classList.toggle("show", window.scrollY > 420);
      }
    }, { passive: true });
    if (topBtn) {
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Subtle reveal animation for cards/sections
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      document.querySelectorAll(".ip-animate").forEach(el => obs.observe(el));
    } else {
      document.querySelectorAll(".ip-animate").forEach(el => el.classList.add("is-visible"));
    }
  });
})();
