(() => {
  "use strict";

  const init = () => {
    const panel = document.querySelector("[data-explore-panel]");
    const toggle = panel?.querySelector("[data-explore-toggle]");
    const label = toggle?.querySelector("[data-explore-toggle-label]");
    if (!panel || !toggle || !label) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    const setExpanded = expanded => {
      panel.classList.toggle("is-expanded", expanded);
      panel.classList.toggle("is-collapsed", !expanded);
      toggle.setAttribute("aria-expanded", String(expanded));
      label.textContent = expanded ? "Tampilkan ringkas" : "Tampilan semua";
    };
    const syncViewport = () => {
      if (mobile.matches) {
        panel.classList.remove("is-expanded", "is-collapsed");
        toggle.setAttribute("aria-expanded", "false");
        label.textContent = "Tampilan semua";
        toggle.hidden = true;
      } else {
        toggle.hidden = false;
        setExpanded(false);
      }
    };

    toggle.addEventListener("click", () => {
      if (!mobile.matches) {
        setExpanded(toggle.getAttribute("aria-expanded") !== "true");
      }
    });
    syncViewport();
    if (mobile.addEventListener) mobile.addEventListener("change", syncViewport);
    else mobile.addListener(syncViewport);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
