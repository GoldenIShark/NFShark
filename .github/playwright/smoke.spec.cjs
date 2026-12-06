const { test, expect } = require("@playwright/test");

test("homepage loads and displays its main heading", async ({ page }) => {
  const response = await page.goto("/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle(/NFShark/i);
  await expect(page.locator("main h1").first()).toBeVisible();
});

test("main navigation destinations are available", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page
    .locator('nav[aria-label="Navigasi utama"] a[href]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")).filter(Boolean));

  expect(hrefs.length).toBeGreaterThan(0);

  for (const href of hrefs) {
    if (href.startsWith("#")) {
      await expect(page.locator(href), `Target navigasi ${href} harus tersedia`).toHaveCount(1);
    } else if (href.startsWith("/")) {
      const response = await page.request.get(href);
      expect(response && response.ok(), `Tautan navigasi ${href} harus merespons sukses`).toBeTruthy();
    }
  }
});

test("homepage fits a common mobile viewport without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const fitsViewport = await page.evaluate(() => {
    const pageWidth = Math.max(
      document.documentElement.scrollWidth,
      document.body.scrollWidth
    );
    return pageWidth <= window.innerWidth + 1;
  });

  expect(fitsViewport, "Halaman tidak boleh melebar secara horizontal pada viewport mobile").toBeTruthy();
});

test("homepage has no uncaught JavaScript page errors", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("/");
  expect(pageErrors, "Tidak boleh ada JavaScript page error").toEqual([]);
});


test("halaman harga paket menampilkan empat paket dari sumber data", async ({ page }) => {
  const response = await page.goto("/paket/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle(/Harga Paket Pembuatan Website/i);
  await expect(page.locator("main h1")).toHaveText("Harga Paket Pembuatan Website");

  const headerLinks = page.locator("header a");
  await expect(headerLinks).toHaveCount(1);
  await expect(headerLinks).toHaveText("⟨ Kembali ke halaman");
  await expect(headerLinks).toHaveAttribute("href", "/studio/");
  await page.keyboard.press("Tab");
  await expect(headerLinks).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\\/studio\\/$/);

  await page.goto("/paket/");
  const rows = page.locator("#studio-package-list > tr");
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(0)).toContainText("Ringan");
  await expect(rows.nth(1)).toContainText("Populer");
  await expect(rows.nth(2)).toContainText("Premium");
  await expect(rows.nth(3)).toContainText("Custom");
});

test("menu Paket Website pada homepage menuju halaman harga paket", async ({ page }) => {
  await page.goto("/");
  const packageLinks = page.locator('a[href="/paket/"]');
  await expect(packageLinks).toHaveCount(3);
  await expect(packageLinks.first()).toContainText("Paket");
  for (const link of await packageLinks.all()) {
    await expect(link).toHaveAttribute("href", "/paket/");
  }
});


test("halaman harga paket tidak melebar pada tujuh ukuran viewport", async ({ page }) => {
  for (const width of [320, 375, 390, 414, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/paket/");
    await expect(page.locator("#studio-package-list > tr")).toHaveCount(4);
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      tableWrapper: document.querySelector(".table-responsive-wrapper")?.clientWidth,
      table: document.querySelector(".studio-pricing-table")?.scrollWidth
    }));
    expect(
      dimensions.document,
      `Dokumen tidak boleh overflow pada lebar ${width}px`
    ).toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.table).toBeGreaterThan(dimensions.tableWrapper);
  }
});
