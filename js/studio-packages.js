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
    const listElement = createElement("ul", "package-feature-list");
    (Array.isArray(features) ? features : []).forEach((feature) => {
      listElement.append(createElement("li", "", feature));
    });
    return listElement;
  };

  const createDetail = (label, value, note) => {
    const wrapper = createElement("div", "package-detail");
    wrapper.append(createElement("span", "package-detail-label", label));
    wrapper.append(createElement("strong", "package-detail-value", value || "Menyesuaikan"));
    if (note) wrapper.append(createElement("small", "package-detail-note", note));
    return wrapper;
  };

  const renderPackage = (pkg, index) => {
    const isCustom = pkg.name === "Custom";
    const card = createElement("article", "package-card" + (pkg.featured ? " package-card-featured" : ""));
    card.setAttribute("aria-labelledby", "package-title-" + index);

    const top = createElement("div", "package-card-top");
    const identity = createElement("div", "package-card-identity");
    identity.append(createElement("span", "package-index", String(index + 1).padStart(2, "0")));
    identity.append(createElement("h2", "package-card-name", pkg.name || "Paket"));
    top.append(identity);

    if (pkg.featured) {
      top.append(createElement("span", "package-featured-label", pkg.badge || "Paling populer"));
    } else if (isCustom) {
      top.append(createElement("span", "package-type-label", "Fleksibel"));
    }

    const heading = card.querySelector(".package-card-name");
    heading.id = "package-title-" + index;
    card.append(top);

    const priceBlock = createElement("div", "package-price-block");
    priceBlock.append(createElement("span", "package-price-caption", "Harga paket"));
    priceBlock.append(createElement("p", "package-price", pkg.price || "Konsultasi"));
    if (pkg.customNote) priceBlock.append(createElement("p", "package-custom-note", pkg.customNote));
    card.append(priceBlock);

    const features = createElement("section", "package-features");
    features.append(createElement("h3", "package-subheading", "Cakupan & fitur"));
    features.append(createFeatureList(pkg.features));
    card.append(features);

    const details = createElement("div", "package-details");
    details.append(createDetail("Estimasi pengerjaan", pkg.estimate));
    details.append(createDetail("Pemeliharaan gratis", pkg.maintenanceLabel, pkg.maintenanceNote));
    card.append(details);

    if (pkg.priceNote) {
      const note = createElement("p", "package-card-note", pkg.priceNote);
      card.append(note);
    }

    const action = createElement("a", "package-card-action" + (isCustom ? " package-card-action-secondary" : ""));
    const message = isCustom
      ? "Halo NFShark, saya ingin berkonsultasi mengenai Paket Custom dan menyesuaikan kebutuhan website. Mohon arahan untuk langkah selanjutnya."
      : `Halo NFShark, saya ingin memesan website dengan Paket ${pkg.name} seharga ${pkg.price}. Mohon konfirmasi rincian paket dan langkah pemesanan selanjutnya.`;
    action.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
    action.target = "_blank";
    action.rel = "noopener noreferrer";
    action.textContent = isCustom ? "Diskusikan kebutuhan" : (pkg.button || "Pesan Paket");
    card.append(action);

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
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -32px 0px"
    });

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
      if (!Array.isArray(packages) || packages.length === 0) {
        throw new Error("Data paket kosong atau tidak valid.");
      }

      const fragment = document.createDocumentFragment();
      packages.forEach((pkg, index) => fragment.append(renderPackage(pkg, index)));
      list.replaceChildren(fragment);
      list.setAttribute("aria-busy", "false");
      if (status) status.textContent = "Informasi paket berhasil dimuat.";
      revealCards();
    })
    .catch(() => {
      const error = createElement(
        "div",
        "package-load-error",
        "Informasi paket belum dapat dimuat. Silakan muat ulang halaman atau hubungi NFShark."
      );
      list.replaceChildren(error);
      list.setAttribute("aria-busy", "false");
      if (status) status.textContent = "Gagal memuat data paket.";
    });
})();
