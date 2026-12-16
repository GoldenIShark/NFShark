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
