(() => {
  const form = document.querySelector("#feedback-form");
  if (!form) return;

  const radios = [...form.querySelectorAll('input[name="type"]')];
  const questionField = document.querySelector("#question-field");
  const questionInput = document.querySelector("#feedback-question");
  const titleField = document.querySelector("#title-field");
  const titleInput = document.querySelector("#feedback-title");
  const descriptionField = document.querySelector("#description-field");
  const descriptionInput = document.querySelector("#feedback-description");
  const descriptionLabel = document.querySelector("#description-label");
  const guidance = document.querySelector("#feedback-guidance");
  const extra = document.querySelector("#feedback-extra");
  const submit = document.querySelector("#feedback-submit");
  const status = document.querySelector("#feedback-status");
  const back = document.querySelector("#feedback-back");
  const breadcrumb = document.querySelector("#feedback-breadcrumb");
  const emailInput = document.querySelector("#feedback-email");
  const nameInput = document.querySelector("#feedback-name");
  const recipient = "nfshark.web@gmail.com";

  const previous = (() => {
    try {
      const referrer = new URL(document.referrer);
      if (referrer.origin !== location.origin) return null;
      if (referrer.pathname.includes("/faq")) return { href: "../faq/", label: "FAQ" };
      if (referrer.pathname === "/" || referrer.pathname.endsWith("/index.html")) return { href: "../", label: "Beranda" };
    } catch {}
    return null;
  })();

  if (previous) {
    back.href = previous.href;
    breadcrumb.innerHTML = "";
    const link = document.createElement("a");
    link.href = previous.href;
    link.textContent = previous.label;
    const separator = document.createElement("span");
    separator.setAttribute("aria-hidden", "true");
    separator.textContent = "/";
    const current = document.createElement("span");
    current.setAttribute("aria-current", "page");
    current.textContent = "Feedback";
    breadcrumb.append(link, separator, current);
  }

  function updateFields() {
    const type = form.querySelector('input[name="type"]:checked')?.value || "";
    const isQuestion = type === "Pertanyaan";
    const isOther = type === "Saran" || type === "Laporan";

    questionField.hidden = !isQuestion;
    questionInput.required = isQuestion;
    titleField.hidden = !isOther;
    titleInput.required = isOther;
    descriptionField.hidden = !isOther;
    descriptionInput.required = isOther;
    extra.hidden = !isOther;
    submit.disabled = !type;
    submit.textContent = isQuestion ? "Kirim pertanyaan" : type === "Saran" ? "Kirim saran" : type === "Laporan" ? "Kirim laporan" : "Kirim";

    if (type === "Laporan") {
      descriptionLabel.textContent = "Deskripsi laporan";
      guidance.textContent = "Jelaskan masalah yang ditemukan, apa yang terjadi, dan langkah yang dilakukan sebelum masalah muncul.";
    } else if (type === "Saran") {
      descriptionLabel.textContent = "Deskripsi saran";
      guidance.textContent = "Jelaskan ide atau perubahan yang dapat membuat NFShark lebih mudah digunakan.";
    }
    status.textContent = "";
    status.removeAttribute("data-state");
  }

  radios.forEach(radio => radio.addEventListener("change", updateFields));
  updateFields();

  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "";
    status.removeAttribute("data-state");

    if (!form.checkValidity()) {
      form.reportValidity();
      status.textContent = "Periksa kembali pilihan dan kolom wajib.";
      status.dataset.state = "error";
      return;
    }
    if (emailInput.value && !emailInput.validity.valid) {
      emailInput.reportValidity();
      status.textContent = "Format alamat email belum benar.";
      status.dataset.state = "error";
      return;
    }

    const type = form.querySelector('input[name="type"]:checked').value;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = type === "Pertanyaan" ? questionInput.value.trim() : descriptionInput.value.trim();
    const title = type === "Pertanyaan" ? message : titleInput.value.trim();
    const context = [
      name && "Nama: " + name,
      email && "Email balasan: " + email,
      form.elements.location?.value.trim() && "Halaman/Fitur: " + form.elements.location.value.trim(),
      form.elements.environment?.value.trim() && "Perangkat/Browser: " + form.elements.environment.value.trim()
    ].filter(Boolean);
    const body = [
      "Kepada: NFShark",
      "Jenis: " + type,
      ...context,
      "",
      type === "Pertanyaan" ? "Pertanyaan: " + message : "Judul: " + title,
      ...(type === "Pertanyaan" ? [] : ["", "Deskripsi:", message])
    ].join("\n");
    const url = "mailto:" + recipient + "?subject=" + encodeURIComponent("[" + type + "] " + title) + "&body=" + encodeURIComponent(body);

    status.textContent = "Aplikasi email akan dibuka. Email belum terkirim sampai Anda menekan Kirim di aplikasi email.";
    window.location.href = url;
  });
})();
