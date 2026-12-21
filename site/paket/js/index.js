(() => {
  const choices = [...document.querySelectorAll("[data-package-choice]")];
  const next = document.querySelector("#package-brief-button");
  const status = document.querySelector("#package-selection-status");
  if (!choices.length || !next || !status) return;

  let selected = "";
  choices.forEach(button => button.addEventListener("click", () => {
    selected = button.dataset.packageChoice;
    choices.forEach(item => {
      const active = item === button;
      item.setAttribute("aria-pressed", String(active));
      item.closest(".package-choice")?.setAttribute("data-selected", String(active));
    });
    next.disabled = false;
    status.textContent = "Paket " + selected + " dipilih. Lanjutkan untuk mengisi brief website.";
  }));

  next.addEventListener("click", () => {
    if (!selected) return;
    window.location.href = "../brief/?paket=" + encodeURIComponent(selected);
  });
})();