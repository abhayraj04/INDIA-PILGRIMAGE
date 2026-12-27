// public/js/location.js
// Global preferred-city & current GPS location engine for India Pilgrimage.
// Zero API keys required — uses browser Geolocation API + localStorage + Haversine distance.
(function () {
  const STORAGE_KEY = "ip_user_location_v1";
  const ROAD_FACTOR = 1.28; // Practical highway-distance estimate multiplier

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function getCities() {
    return Array.isArray(window.IP_CITIES) ? window.IP_CITIES : [];
  }

  function findNearestCity(lat, lng) {
    const cities = getCities();
    if (!cities.length) return null;
    let best = cities[0];
    let bestD = Infinity;
    for (const c of cities) {
      const d = haversineKm(lat, lng, c.lat, c.lng);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    return { ...best, distanceKm: Math.round(bestD) };
  }

  function readSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (obj && typeof obj.lat === "number" && typeof obj.lng === "number" && obj.city) {
        return obj;
      }
    } catch (_) {}
    return null;
  }

  function writeSaved(loc) {
    try {
      if (!loc) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
    } catch (_) {}
  }

  function syncLabels() {
    const loc = readSaved();
    const label = loc ? loc.city : "Set City";
    document.querySelectorAll("[data-loc-label]").forEach((el) => {
      el.textContent = label;
    });
    document.querySelectorAll("[data-loc-btn]").forEach((btn) => {
      btn.setAttribute("title", loc ? `Your location: ${loc.city}${loc.source === "gps" ? " (GPS)" : ""} — click to change` : "Choose your city or use GPS location");
      btn.classList.toggle("has-location", Boolean(loc));
    });

    // Update any live distance badges on cards / detail pages
    document.querySelectorAll("[data-dist-lat][data-dist-lng]").forEach((el) => {
      if (!loc) {
        el.style.display = "none";
        return;
      }
      const lat = Number(el.dataset.distLat);
      const lng = Number(el.dataset.distLng);
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;
      const km = Math.max(1, Math.round(haversineKm(loc.lat, loc.lng, lat, lng) * ROAD_FACTOR));
      const targetText = el.dataset.distFormat === "pill"
        ? `~${km.toLocaleString("en-IN")} km by road from ${loc.city}`
        : `~${km.toLocaleString("en-IN")} km from ${loc.city}`;
      const textEl = el.querySelector("[data-dist-text]") || el;
      textEl.textContent = targetText;
      el.style.display = "";
    });
  }

  function emit(loc) {
    syncLabels();
    window.dispatchEvent(new CustomEvent("ip:location-updated", { detail: loc }));
  }

  const IPLocation = {
    get: readSaved,
    set(cityObj) {
      if (!cityObj || typeof cityObj.lat !== "number" || typeof cityObj.lng !== "number") return null;
      const loc = {
        city: cityObj.city || cityObj.name || "Selected Location",
        state: cityObj.state || "",
        lat: Number(cityObj.lat),
        lng: Number(cityObj.lng),
        source: cityObj.source || "manual",
        updatedAt: Date.now()
      };
      writeSaved(loc);
      emit(loc);
      return loc;
    },
    clear() {
      writeSaved(null);
      emit(null);
    },
    distanceKm(lat, lng) {
      const loc = readSaved();
      if (!loc) return null;
      return haversineKm(loc.lat, loc.lng, Number(lat), Number(lng));
    },
    roadKm(lat, lng) {
      const d = this.distanceKm(lat, lng);
      return d == null ? null : Math.max(1, Math.round(d * ROAD_FACTOR));
    },
    haversineKm,
    findNearestCity,
    syncLabels,
    useGPS() {
      return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          return reject(new Error("Location access is not supported by this browser. Please select a city manually."));
        }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = Number(pos.coords.latitude.toFixed(5));
            const lng = Number(pos.coords.longitude.toFixed(5));
            const nearest = findNearestCity(lat, lng);
            const label = nearest && nearest.distanceKm <= 60 ? nearest.name : (nearest ? `Near ${nearest.name}` : "Current Location");
            const loc = this.set({
              city: label,
              state: nearest ? nearest.state : "",
              lat,
              lng,
              source: "gps"
            });
            resolve(loc);
          },
          (err) => {
            const msg = err && err.code === 1
              ? "Location permission denied. You can choose your preferred city below."
              : "Could not detect GPS location right now. Please select a city below.";
            reject(new Error(msg));
          },
          { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 }
        );
      });
    },
    openModal() {
      const modal = document.getElementById("ipLocationModal");
      if (!modal) return;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      const search = document.getElementById("ipLocSearch");
      if (search) setTimeout(() => search.focus(), 60);
    },
    closeModal() {
      const modal = document.getElementById("ipLocationModal");
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  };

  window.IPLocation = IPLocation;

  document.addEventListener("DOMContentLoaded", () => {
    syncLabels();

    const modal = document.getElementById("ipLocationModal");
    if (!modal) return;

    const search = document.getElementById("ipLocSearch");
    const grid = document.getElementById("ipLocCityGrid");
    const gpsBtn = document.getElementById("ipLocGpsBtn");
    const clearBtn = document.getElementById("ipLocClearBtn");
    const status = document.getElementById("ipLocStatus");
    const closeBtn = document.getElementById("ipLocCloseBtn");

    function renderCities(filter = "") {
      if (!grid) return;
      const q = filter.trim().toLowerCase();
      const current = readSaved();
      const list = getCities().filter((c) => !q || `${c.name} ${c.state}`.toLowerCase().includes(q));
      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:18px;color:var(--ink-muted);font-size:0.88rem;">No matching city found. Try another hub or use GPS.</div>`;
        return;
      }
      grid.innerHTML = list.map((c) => {
        const active = current && current.city === c.name && current.source !== "gps";
        return `<button type="button" class="ip-loc-city ${active ? "active" : ""}" data-city-name="${c.name}" data-city-state="${c.state}" data-city-lat="${c.lat}" data-city-lng="${c.lng}">
          <strong>${c.name}</strong>
          <small>${c.state}</small>
        </button>`;
      }).join("");
    }

    renderCities();

    if (search) {
      search.addEventListener("input", () => renderCities(search.value));
    }
    if (grid) {
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-city-name]");
        if (!btn) return;
        IPLocation.set({
          city: btn.dataset.cityName,
          state: btn.dataset.cityState,
          lat: Number(btn.dataset.cityLat),
          lng: Number(btn.dataset.cityLng),
          source: "manual"
        });
        if (status) status.textContent = `Location set to ${btn.dataset.cityName}. All distances, suggestions, and budgets now adapt to your city.`;
        renderCities(search ? search.value : "");
        setTimeout(() => IPLocation.closeModal(), 250);
      });
    }
    if (gpsBtn) {
      gpsBtn.addEventListener("click", async () => {
        const orig = gpsBtn.innerHTML;
        gpsBtn.disabled = true;
        gpsBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Detecting location...';
        if (status) status.textContent = "";
        try {
          const loc = await IPLocation.useGPS();
          if (status) status.textContent = `Detected ${loc.city}${loc.state ? ", " + loc.state : ""} via GPS.`;
          renderCities(search ? search.value : "");
          setTimeout(() => IPLocation.closeModal(), 320);
        } catch (err) {
          if (status) status.textContent = err.message;
        } finally {
          gpsBtn.disabled = false;
          gpsBtn.innerHTML = orig;
        }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        IPLocation.clear();
        if (status) status.textContent = "Preferred city cleared. Showing all-India discovery.";
        renderCities(search ? search.value : "");
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", () => IPLocation.closeModal());
    modal.addEventListener("click", (e) => { if (e.target === modal) IPLocation.closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) IPLocation.closeModal(); });
    window.addEventListener("ip:location-updated", () => renderCities(search ? search.value : ""));
  });
})();
