const { test, expect } = require("@playwright/test");

test("beranda mengikuti rancangan dan menyediakan tiga tautan Jelajah", async ({ page }) => {
  const response = await page.goto("/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle("Halaman Beranda | NFShark");
  await expect(page.locator("main h1")).toHaveText("Butuh website yang sesuai dengan kebutuhan Anda?");
  await expect(page.locator("header .brand")).toHaveText("NFShark");
  await expect(page.locator("header nav")).toHaveCount(0);
  const links = page.locator(".explore-nav a");
  await expect(links).toHaveCount(3);
  await expect(links.nth(0)).toContainText("FAQ");
  await expect(links.nth(1)).toContainText("Syarat dan Ketentuan");
  await expect(links.nth(2)).toContainText("Feedback");
  await expect(page.locator("#about-title")).toContainText("Tentang Jasa NFShark");
  await expect(page.locator(".service-grid--four .plain-card")).toHaveCount(4);
  await expect(page.locator(".cta-panel h2")).toHaveText("Tertarik Memesan Website?");
  await expect(page.locator(".cta-panel a, .home-hero a")).toHaveCount(0);
});

test("beranda tidak overflow pada tujuh ukuran viewport", async ({ page }) => {
  for (const width of [320, 375, 390, 414, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth
    }));
    expect(dimensions.document, "Beranda tidak boleh overflow pada " + width + "px").toBeLessThanOrEqual(dimensions.viewport + 1);
    await expect(page.locator(".explore-nav a")).toHaveCount(3);
  }
});

test("halaman paket memilih satu paket dan meneruskan pilihan ke brief", async ({ page }) => {
  const response = await page.goto("/paket/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle("Halaman Harga Paket Website | NFShark");
  await expect(page.locator("main h1")).toHaveText("Harga Membuat Website");
  await expect(page.locator("header a")).toHaveText("⟨ Kembali");
  const cards = page.locator(".package-choice");
  await expect(cards).toHaveCount(4);
  for (const [index, label] of ["Ringan", "Populer", "Premium", "Custom"].entries()) await expect(cards.nth(index)).toContainText(label);
  const next = page.locator("#package-brief-button");
  await expect(next).toBeDisabled();
  await page.locator('[data-package-choice="Premium"]').click();
  await expect(page.locator('[data-package-choice="Premium"]')).toHaveAttribute("aria-pressed", "true");
  await expect(next).toBeEnabled();
  await next.click();
  await expect(page).toHaveURL(/\/brief\/\?paket=Premium$/);
  await expect(page.locator("#brief-package")).toHaveValue("Premium");
});

test("halaman langganan memilih paket dan menghitung total biaya", async ({ page }) => {
  const response = await page.goto("/langganan/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle("Halaman Langganan Website | NFShark");
  await expect(page.locator("main h1")).toHaveText("Langganan Website");
  await expect(page.locator(".subscription-choice")).toHaveCount(4);
  await page.locator('[data-plan-choice="populer"]').click();
  await expect(page.locator("#selected-plan-name")).toHaveText("Populer");
  await page.locator("#subscription-months").fill("3");
  await expect(page.locator("#subscription-total")).toHaveText("Rp 45.000");
  const orderUrl = new URL(await page.locator("#subscription-order").getAttribute("href"));
  expect(orderUrl.searchParams.get("text")).toContain("paket Populer");
  await page.locator('[data-plan-choice="custom"]').click();
  await expect(page.locator("#subscription-total")).toHaveText("Sesuai kesepakatan");
  await expect(page.locator("#subscription-explanation")).toContainText("Tarif Custom");
  await expect(page.locator(".subscription-policy-link a")).toHaveAttribute("href", "../faq/#pemeliharaan");
  await expect(page.locator(".subscription-terms")).toContainText("1 × 24 jam");
  await expect(page.locator(".subscription-terms")).toContainText("tiga bulan");
});

test("brief menerima paket dari URL dan mengirim ringkasan melalui WhatsApp", async ({ page }) => {
  await page.route("https://wa.me/**", route => route.fulfill({ status: 200, contentType: "text/html", body: "Pesan siap dikirim." }));
  await page.goto("/brief/?paket=Premium");
  await expect(page.locator("#brief-package")).toHaveValue("Premium");
  await page.locator("#brief-name").fill("Pengunjung");
  await page.locator("#brief-type").selectOption({ label: "Website Informasi" });
  await page.locator("#brief-details").fill("Website profil dan informasi layanan.");
  await page.locator("#website-brief button[type=submit]").click();
  await page.waitForURL(url => url.hostname === "wa.me");
  expect(new URL(page.url()).searchParams.get("text")).toContain("Paket: Premium");
});

test("halaman utama dan layanan tersedia tanpa error JavaScript atau aset lokal", async ({ page }) => {
  const pageErrors = [];
  const failedResources = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("response", response => {
    const url = new URL(response.url());
    if (url.origin === "http://127.0.0.1:4173" && response.status() >= 400 &&
      ["stylesheet", "script", "image", "font"].includes(response.request().resourceType())) {
      failedResources.push({ status: response.status(), url: response.url() });
    }
  });
  for (const route of ["/", "/paket/", "/langganan/", "/brief/", "/faq/", "/feedback/", "/persetujuan.html", "/403.html", "/404.html", "/500.html", "/error.html"]) {
    const response = await page.goto(route, { waitUntil: "load" });
    expect(response && response.status(), "Halaman " + route + " harus tersedia").toBe(200);
  }
  expect(pageErrors).toEqual([]);
  expect(failedResources).toEqual([]);
});

test("halaman Paket, Langganan, dan Brief tidak overflow pada mobile, tablet, dan desktop", async ({ page }) => {
  for (const route of ["/paket/", "/langganan/", "/brief/"]) {
    for (const width of [320, 375, 390, 414, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(documentWidth, route + " tidak boleh overflow pada " + width + "px").toBeLessThanOrEqual(width + 1);
    }
  }
});
