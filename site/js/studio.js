/* Studio typewriter and package rendering behaviors. */
/* Animasi Typewriter hero NFShark: muncul -> tunggu -> hapus -> tunggu -> loop. */
(() => {
  'use strict';

  const config = window.NFSharkHeroText;
  const target = document.querySelector('[data-nf-typewriter]');
  if (!config || !target) return;

  const characters = Array.from(config.text);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  target.textContent = '';
  target.setAttribute('aria-label', config.text);
  target.setAttribute('aria-live', 'off');

  if (reducedMotion.matches) {
    target.textContent = config.text;
    return;
  }

  let index = 0;
  let timer = null;

  const waitForIntro = (callback) => {
    const intro = document.getElementById('nf-page-loader');
    if (!intro || !intro.isConnected) {
      callback();
      return;
    }

    const observer = new MutationObserver(() => {
      if (!intro.isConnected) {
        observer.disconnect();
        callback();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  };

  const typeNext = () => {
    if (index < characters.length) {
      index += 1;
      target.textContent = characters.slice(0, index).join('');
      timer = window.setTimeout(typeNext, config.typeSpeed);
      return;
    }
    timer = window.setTimeout(deleteNext, config.completeDelay);
  };

  const deleteNext = () => {
    if (index > 0) {
      index -= 1;
      target.textContent = characters.slice(0, index).join('');
      timer = window.setTimeout(deleteNext, config.deleteSpeed);
      return;
    }
    timer = window.setTimeout(() => {
      index = 0;
      typeNext();
    }, config.emptyDelay);
  };

  waitForIntro(() => {
    typeNext();
  });

  const handleMotionPreference = (event) => {
    if (event.matches) {
      window.clearTimeout(timer);
      target.textContent = config.text;
    }
  };
  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', handleMotionPreference);
  }
})();

(() => {
  "use strict";
  const list = document.getElementById("studio-package-list");
  const status = document.getElementById("studio-package-status");
  if (!list) return;
  const whatsappNumber = "6289630984238";

  const createElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = text;
    return element;
  };

  const createFeatureList = (features) => {
    const ul = createElement("ul", "package-feature-list");
    (Array.isArray(features) ? features : []).forEach((feature) => ul.append(createElement("li", "", feature)));
    return ul;
  };

  const createDetail = (label, value, note) => {
    const wrapper = createElement("div", "package-detail");
    wrapper.append(createElement("span", "package-detail-label", label));
    wrapper.append(createElement("strong", "package-detail-value", value || "Menyesuaikan"));
    if (note) wrapper.append(createElement("small", "package-detail-note", note));
    return wrapper;
  };

  const toggleCard = (card) => {
    const expanded = card.classList.toggle("is-expanded");
    card.setAttribute("aria-expanded", String(expanded));
    card.setAttribute("aria-label", card.dataset.packageName + (expanded
      ? ", rincian ditampilkan. Tekan untuk menutup."
      : ", tekan untuk melihat seluruh rincian."));
  };

  const renderPackage = (pkg, index) => {
    const isCustom = pkg.name === "Custom";
    const card = createElement("article", "package-card" + (pkg.featured ? " package-card-featured" : ""));
    card.tabIndex = 0;
    card.setAttribute("role", "group");
    card.setAttribute("aria-expanded", "false");
    card.dataset.packageName = pkg.name || "Paket";
    card.setAttribute("aria-label", (pkg.name || "Paket") + ", tekan atau arahkan kursor untuk melihat seluruh rincian.");
    card.setAttribute("aria-labelledby", "package-title-" + index);

    const top = createElement("div", "package-card-top");
    const identity = createElement("div", "package-card-identity");
    identity.append(createElement("span", "package-index", String(index + 1).padStart(2, "0")));
    const heading = createElement("h2", "package-card-name", pkg.name || "Paket");
    heading.id = "package-title-" + index;
    identity.append(heading);
    top.append(identity);
    if (pkg.featured) top.append(createElement("span", "package-featured-label", pkg.badge || "Paling populer"));
    else if (isCustom) top.append(createElement("span", "package-type-label", "Fleksibel"));
    card.append(top);

    const summary = createElement("div", "package-card-summary");
    const price = createElement("div", "package-price-block");
    price.append(createElement("span", "package-price-caption", "Harga paket"));
    price.append(createElement("p", "package-price", pkg.price || "Konsultasi"));
    summary.append(price);
    const summaryDetails = createElement("div", "package-summary-details");
    summaryDetails.append(createDetail("Estimasi pengerjaan", pkg.estimate));
    summaryDetails.append(createDetail("Pemeliharaan gratis", pkg.maintenanceLabel, pkg.maintenanceNote));
    summary.append(summaryDetails);
    card.append(summary);

    const details = createElement("div", "package-card-details");
    const inner = createElement("div", "package-card-details-inner");
    if (pkg.customNote) inner.append(createElement("p", "package-custom-note", pkg.customNote));
    const features = createElement("section", "package-features");
    features.append(createElement("h3", "package-subheading", "Cakupan & fitur"));
    features.append(createFeatureList(pkg.features));
    inner.append(features);
    if (pkg.priceNote) inner.append(createElement("p", "package-card-note", pkg.priceNote));

    const action = createElement("a", "package-card-action" + (isCustom ? " package-card-action-secondary" : ""));
    const message = isCustom
      ? "Halo NFShark, saya ingin berkonsultasi mengenai Paket Custom dan menyesuaikan kebutuhan website. Mohon arahan untuk langkah selanjutnya."
      : "Halo NFShark, saya ingin memesan website dengan Paket " + pkg.name + " seharga " + pkg.price + ". Mohon konfirmasi rincian paket dan langkah pemesanan selanjutnya.";
    action.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
    action.target = "_blank";
    action.rel = "noopener noreferrer";
    action.textContent = isCustom ? "Diskusikan kebutuhan" : (pkg.button || "Pesan Paket");
    inner.append(action);
    details.append(inner);
    card.append(details);

    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      toggleCard(card);
    });
    card.addEventListener("keydown", (event) => {
      if (event.target !== card || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      toggleCard(card);
    });
    return card;
  };

  const revealCards = () => {
    const cards = [...list.querySelectorAll(".package-card")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });
    cards.forEach((card, index) => {
      card.style.setProperty("--package-reveal-delay", Math.min(index * 90, 270) + "ms");
      card.classList.add("will-reveal");
      observer.observe(card);
    });
  };

  fetch("data/packages.json")
    .then((response) => {
      if (!response.ok) throw new Error("Data paket tidak dapat dimuat.");
      return response.json();
    })
    .then((packages) => {
      if (!Array.isArray(packages) || packages.length === 0) throw new Error("Data paket kosong atau tidak valid.");
      const fragment = document.createDocumentFragment();
      packages.forEach((pkg, index) => fragment.append(renderPackage(pkg, index)));
      list.replaceChildren(fragment);
      list.setAttribute("aria-busy", "false");
      if (status) status.textContent = "Informasi paket berhasil dimuat.";
      revealCards();
    })
    .catch(() => {
      const error = createElement("div", "package-load-error",
        "Informasi paket belum dapat dimuat. Silakan muat ulang halaman atau hubungi NFShark.");
      list.replaceChildren(error);
      list.setAttribute("aria-busy", "false");
      if (status) status.textContent = "Gagal memuat data paket.";
    });
})();
