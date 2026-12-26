/* ==========================================================================
   public/js/motion.js
   Lightweight, buttery-smooth 60fps interaction & motion choreography
   - Scrolled header refinement
   - Hero gentle scroll parallax
   - Staggered IntersectionObserver reveals across grids & panels
   - Pointer-tracking satin gold shimmer on luxury cards
   - Ease-out animated numeric counters for hero statistics
   ========================================================================== */
(function () {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    // 0. Graceful global fallback for any third-party image blocked by hotlink/429/404
    document.addEventListener("error", (e) => {
      const target = e.target;
      if (target && target.tagName === "IMG" && !target.dataset.ipFallbackApplied) {
        target.dataset.ipFallbackApplied = "1";
        target.src = "/photo/hero-multifaith.jpg";
      }
    }, true);

    // 1. Refined Scrolled Header & Gentle Hero Parallax
    const header = document.querySelector(".ip-header");
    const heroBg = document.querySelector(".ip-hero-bg");
    let ticking = false;

    function onScroll() {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("is-scrolled", y > 28);
      if (heroBg && !reduced && y < window.innerHeight * 1.1) {
        heroBg.style.objectPosition = `center ${Math.min(58, 42 + y * 0.025).toFixed(2)}%`;
      }
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    onScroll();

    // 2. Pointer-tracking Satin Gold Sheen on Cards
    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      const cardSelectors = ".ip-religion-card, .ip-place-card, .ip-circuit-card, .ip-theme-card";
      document.querySelectorAll(cardSelectors).forEach(card => {
        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mx", x.toFixed(1) + "%");
          card.style.setProperty("--my", y.toFixed(1) + "%");
        }, { passive: true });
      });
    }

    // 3. Staggered Scroll Reveals on Cards & Pillars
    const revealGroups = document.querySelectorAll(
      ".ip-grid-religions, .ip-grid-places, .ip-grid-circuits, .ip-grid-themes, .ip-grid-4, .ip-feature-split"
    );

    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.07, rootMargin: "0px 0px -30px 0px" });

      revealGroups.forEach(group => {
        const items = Array.from(group.children);
        items.forEach((el, idx) => {
          // Only stagger cards inside reasonably-sized visible chunks to keep huge "Show All" instant
          if (idx < 36) {
            el.classList.add("ip-motion-item");
            el.style.setProperty("--ip-delay", Math.min(idx * 55, 420) + "ms");
            io.observe(el);
          }
        });
      });

      // Also reveal section headers smoothly
      document.querySelectorAll(".ip-section-header").forEach(hdr => {
        hdr.classList.add("ip-motion-item");
        hdr.style.setProperty("--ip-delay", "0ms");
        io.observe(hdr);
      });
    }

    // 4. Ease-out Animated Counters for Hero Stats
    const counters = document.querySelectorAll("[data-ip-count]");
    if (!reduced && counters.length > 0) {
      counters.forEach(el => {
        const target = parseInt(el.getAttribute("data-ip-count"), 10);
        if (Number.isNaN(target) || target <= 0) return;
        const duration = 1100;
        const start = performance.now();
        el.textContent = "0";
        function tick(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toLocaleString("en-IN");
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toLocaleString("en-IN");
        }
        setTimeout(() => requestAnimationFrame(tick), 480);
      });
    }
  });
})();
