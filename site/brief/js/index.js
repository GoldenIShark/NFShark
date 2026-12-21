(() => {
  const form = document.querySelector("#website-brief");
  const packageField = document.querySelector("#brief-package");
  if (!form || !packageField) return;

  const requestedPackage = new URLSearchParams(window.location.search).get("paket");
  const availablePackages = ["Ringan", "Populer", "Premium", "Custom"];
  if (availablePackages.includes(requestedPackage)) packageField.value = requestedPackage;

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const message = [
      "Halo NFShark, saya ingin mendiskusikan pembuatan website.",
      "",
      "Nama: " + values.get("nama"),
      "Paket: " + values.get("paket"),
      "Jenis website: " + values.get("jenis"),
      "Tujuan dan kebutuhan:",
      values.get("kebutuhan")
    ].join("\n");
    window.location.href = "https://wa.me/6289630984238?text=" + encodeURIComponent(message);
  });
})();