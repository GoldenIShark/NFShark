(() => {
  const plan = document.querySelector("#subscription-plan");
  const months = document.querySelector("#subscription-months");
  const total = document.querySelector("#subscription-total");
  const explanation = document.querySelector("#subscription-explanation");
  const order = document.querySelector("#subscription-order");
  if (!plan || !months || !total || !explanation || !order) return;

  const rates = { ringan: 10000, populer: 15000, premium: 20000 };
  const money = value => new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(value);

  function update() {
    const selected = plan.value;
    const count = Math.min(36, Math.max(1, Number.parseInt(months.value, 10) || 1));
    months.value = String(count);

    if (!rates[selected]) {
      total.textContent = "Sesuai kesepakatan";
      explanation.textContent = "Tarif paket Custom perlu dikonfirmasi langsung dengan NFShark.";
      order.href = "https://wa.me/6289630984238?text=" + encodeURIComponent(
        "Halo NFShark, saya ingin berkonsultasi mengenai tarif dan cakupan langganan Custom."
      );
      return;
    }

    const amount = rates[selected] * count;
    total.textContent = money(amount);
    explanation.textContent = money(rates[selected]) + " × " + count + " bulan.";
    order.href = "https://wa.me/6289630984238?text=" + encodeURIComponent(
      "Halo NFShark, saya ingin berlangganan pemeliharaan paket " +
      selected.charAt(0).toUpperCase() + selected.slice(1) +
      " selama " + count + " bulan. Perkiraan total: " + money(amount) + "."
    );
  }

  plan.addEventListener("change", update);
  months.addEventListener("input", update);
  update();
})();