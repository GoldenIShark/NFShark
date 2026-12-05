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
