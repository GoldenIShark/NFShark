/* Shared explore and floating navigation behaviors. */
(() => {
  "use strict";

  const initializeExploreNavigation = () => {
    const list = document.getElementById("explore-list");
    const toggle = document.getElementById("explore-toggle");
    if (!list || !toggle) return;

    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      const nextExpanded = !expanded;
      toggle.setAttribute("aria-expanded", String(nextExpanded));
      list.classList.toggle("is-expanded", nextExpanded);
      toggle.textContent = nextExpanded ? "Tampilkan lebih sedikit" : "Tampilan semua";
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeExploreNavigation, { once: true });
  } else {
    initializeExploreNavigation();
  }
})();

/* Navigasi mengambang NFShark: khusus layar HP/tablet, dikendalikan arah scroll. */
(() => {
  "use strict";

  const nav = document.querySelector(".nf-floating-quick-nav");
  if (!nav) return;

  const mobileTablet = window.matchMedia("(max-width: 1024px), (min-width: 1025px) and (max-width: 1366px) and (pointer: coarse)");
  const links = [...nav.querySelectorAll('a[href^="#"], a[href^="/#"]')];
  const sections = links
    .map((link) => document.getElementById(link.getAttribute("href").split("#")[1]))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.getAttribute("href").endsWith("#" + entry.target.id)) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-25% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  let lastScrollY = Math.max(0, window.scrollY);
  let idleTimer = 0;
  let framePending = false;
  let accumulatedScrollDelta = 0;
  const idleDelay = 5000;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const hide = () => {
    window.clearTimeout(idleTimer);
    nav.classList.remove("is-visible");
  };

  const show = () => {
    if (!mobileTablet.matches) return;
    nav.classList.add("is-visible");
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(hide, idleDelay);
  };

  const handleScroll = () => {
    if (!mobileTablet.matches) {
      hide();
      return;
    }

    const currentY = Math.max(0, window.scrollY);
    const delta = currentY - lastScrollY;
    lastScrollY = currentY;

    if (delta === 0) return;
    if (Math.sign(delta) !== Math.sign(accumulatedScrollDelta)) {
      accumulatedScrollDelta = delta;
    } else {
      accumulatedScrollDelta += delta;
    }

    if (accumulatedScrollDelta >= 20) {
      accumulatedScrollDelta = 0;
      show(); // Scroll ke bawah: navigasi muncul.
    } else if (accumulatedScrollDelta <= -20) {
      accumulatedScrollDelta = 0;
      hide(); // Scroll ke atas: navigasi menghilang.
    }
  };

  const onScroll = () => {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => {
      handleScroll();
      framePending = false;
    });
  };

  const syncViewport = () => {
    lastScrollY = Math.max(0, window.scrollY);
    accumulatedScrollDelta = 0;
    hide();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  mobileTablet.addEventListener?.("change", syncViewport);
  reducedMotion.addEventListener?.("change", () => {
    // Perubahan preferensi gerak tetap mengikuti perilaku scroll, tanpa transisi CSS.
    hide();
  });

  // Jika pengguna memakai navigasi keyboard/sentuh, jangan biarkan menu tertutup
  // ketika fokus sedang berada di salah satu tautannya.
  nav.addEventListener("focusin", () => {
    if (mobileTablet.matches) {
      window.clearTimeout(idleTimer);
      nav.classList.add("is-visible");
    }
  });
  nav.addEventListener("focusout", (event) => {
    if (!nav.contains(event.relatedTarget)) {
      idleTimer = window.setTimeout(hide, idleDelay);
    }
  });

  syncViewport();
})();
