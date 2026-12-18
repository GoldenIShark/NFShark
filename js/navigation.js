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

/* Navigasi mengambang NFShark: penanda bagian aktif dan animasi ringkas. */
(() => {
  "use strict";

  const nav = document.querySelector(".nf-floating-quick-nav");
  if (!nav) return;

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
          } else if (link.hasAttribute("aria-current")) {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-25% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  // Hormati preferensi pengguna: navigasi tetap terbuka bila reduced motion aktif.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  const toggle = document.createElement("button");
  toggle.className = "nf-floating-quick-nav__toggle";
  toggle.type = "button";
  toggle.textContent = "☰";
  toggle.setAttribute("aria-label", "Buka navigasi utama");
  toggle.setAttribute("aria-expanded", "false");
  toggle.disabled = true;
  nav.append(toggle);

  const collapseDelay = 1500;
  const transitionDuration = 720;
  const idleDelay = 6000;
  let transitionTimer = 0;
  let idleTimer = 0;

  const clearIdleTimer = () => {
    window.clearTimeout(idleTimer);
  };

  const scheduleIdleCollapse = () => {
    clearIdleTimer();
    if (nav.classList.contains("is-collapsed")) return;

    idleTimer = window.setTimeout(() => {
      // Kembalikan fokus ke tombol toggle sebelum menu menutup.
      if (nav.contains(document.activeElement)) {
        toggle.focus({ preventScroll: true });
      }
      collapse();
    }, idleDelay);
  };

  const collapse = () => {
    if (!nav.isConnected || reducedMotion.matches) return;
    clearIdleTimer();
    nav.classList.add("is-collapsed");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Buka navigasi utama");
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => {
      toggle.disabled = false;
    }, transitionDuration + 80);
  };

  const expand = () => {
    toggle.disabled = true;
    nav.classList.remove("is-collapsed");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Tutup navigasi mengambang");
    window.clearTimeout(transitionTimer);
    clearIdleTimer();
    transitionTimer = window.setTimeout(() => {
      toggle.disabled = false;
      // Fokus ke tautan pertama, lalu mulai hitung mundur saat tidak ada aktivitas.
      const firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus({ preventScroll: true });
      scheduleIdleCollapse();
    }, transitionDuration + 80);
  };

  // Aktivitas pada tautan navigasi mengatur ulang waktu sebelum menu menutup.
  nav.addEventListener("focusin", scheduleIdleCollapse);
  nav.addEventListener("pointerdown", scheduleIdleCollapse);
  nav.addEventListener("keydown", scheduleIdleCollapse);
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", scheduleIdleCollapse);
  });

  toggle.addEventListener("click", () => {
    if (toggle.disabled) return;
    if (nav.classList.contains("is-collapsed")) {
      expand();
    } else {
      collapse();
    }
  });

  const beginSequence = () => {
    window.setTimeout(collapse, collapseDelay);
  };

  // Pada beranda, tunggu loader benar-benar dilepas; halaman lain menunggu load.
  const loader = document.querySelector(".nf-page-loader");
  if (loader) {
    const loaderObserver = new MutationObserver(() => {
      if (!document.querySelector(".nf-page-loader")) {
        loaderObserver.disconnect();
        beginSequence();
      }
    });
    loaderObserver.observe(document.documentElement, { childList: true, subtree: true });
    if (!loader.isConnected) {
      loaderObserver.disconnect();
      beginSequence();
    }
  } else if (document.readyState === "complete") {
    beginSequence();
  } else {
    window.addEventListener("load", beginSequence, { once: true });
  }

  // Jika preferensi reduced-motion berubah saat halaman terbuka, batalkan gerak.
  reducedMotion.addEventListener?.("change", (event) => {
    if (event.matches) {
      window.clearTimeout(transitionTimer);
      nav.classList.remove("is-collapsed");
      toggle.disabled = true;
      toggle.hidden = true;
    }
  });
})();
