/* Navigasi mengambang NFShark — penanda bagian aktif di beranda. */
(() => {
  "use strict";
  const nav = document.querySelector(".nf-floating-quick-nav");
  if (!nav || !("IntersectionObserver" in window)) return;
  const links = [...nav.querySelectorAll('a[href^="#"], a[href^="/#"]')];
  const sections = links
    .map((link) => document.getElementById(link.getAttribute("href").split("#")[1]))
    .filter(Boolean);
  if (!sections.length) return;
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
})();
