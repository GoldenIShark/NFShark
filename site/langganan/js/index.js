(() => {
  const choices = [...document.querySelectorAll("[data-plan-choice]")];
  const months = document.querySelector("#subscription-months");
  const monthsOutput = document.querySelector("#subscription-months-output");
  const name = document.querySelector("#selected-plan-name");
  const total = document.querySelector("#subscription-total");
  const explanation = document.querySelector("#subscription-explanation");
  const order = document.querySelector("#subscription-order");
  if (!choices.length || !months || !name || !total || !explanation || !order) return;

  const rates = { ringan: 10000, populer: 15000, premium: 20000 };
  const labels = { ringan: "Ringan", populer: "Populer", premium: "Premium", custom: "Custom" };
  const money = value => new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(value);
  let selected = "ringan";

  function update() {
    const count = Math.min(36, Math.max(1, Number.parseInt(months.value, 10) || 1));
    months.value = String(count);
    if (monthsOutput) monthsOutput.textContent = count + " bulan";
    name.textContent = labels[selected];

    if (!rates[selected]) {
      total.textContent = "Sesuai kesepakatan";
      explanation.textContent = "Tarif Custom mengikuti harga pembuatan website dan kesepakatan.";
      order.href = "https://wa.me/6289630984238?text=" + encodeURIComponent(
        "Halo NFShark, saya ingin berkonsultasi mengenai langganan pemeliharaan paket Custom selama " + count + " bulan."
      );
      return;
    }

    const amount = rates[selected] * count;
    total.textContent = money(amount);
    explanation.textContent = money(rates[selected]) + " × " + count + " bulan.";
    order.href = "https://wa.me/6289630984238?text=" + encodeURIComponent(
      "Halo NFShark, saya ingin berlangganan pemeliharaan paket " + labels[selected] +
      " selama " + count + " bulan. Perkiraan total: " + money(amount) + "."
    );
  }

  choices.forEach(button => button.addEventListener("click", () => {
    selected = button.dataset.planChoice;
    choices.forEach(item => {
      const active = item === button;
      item.setAttribute("aria-pressed", String(active));
      item.closest(".subscription-choice")?.setAttribute("data-selected", String(active));
    });
    update();
  }));
  months.addEventListener("input", update);
  months.addEventListener("change", update);
  update();
})();