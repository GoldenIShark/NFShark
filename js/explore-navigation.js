(() => {
  "use strict";
  const initExploreNavigation = () => {
    const panel = document.querySelector("[data-explore-panel]");
    if (!panel) return;
    const toggle = panel.querySelector("[data-explore-toggle]");
    const label = toggle?.querySelector("[data-explore-toggle-label]");
    if (!toggle || !label) return;
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const setExpanded = (expanded) => {
      panel.classList.toggle("is-expanded", expanded);
      panel.classList.toggle("is-collapsed", !expanded);
      toggle.setAttribute("aria-expanded", String(expanded));
      label.textContent = expanded ? "Tampilkan ringkas" : "Tampilan semua";
    };
    const syncViewport = () => {
      if (mobileQuery.matches) {
        panel.classList.remove("is-expanded", "is-collapsed");
        toggle.setAttribute("aria-expanded", "false");
        label.textContent = "Tampilan semua";
        toggle.hidden = true;
        return;
      }
      toggle.hidden = false;
      setExpanded(false);
    };
    toggle.addEventListener("click", () => {
      if (!mobileQuery.matches) setExpanded(toggle.getAttribute("aria-expanded") !== "true");
    });
    syncViewport();
    if (typeof mobileQuery.addEventListener === "function") mobileQuery.addEventListener("change", syncViewport);
    else mobileQuery.addListener(syncViewport);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initExploreNavigation, { once: true });
  else initExploreNavigation();
})();
