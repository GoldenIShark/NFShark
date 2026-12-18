const { test, expect } = require("@playwright/test");

test("homepage loads and displays its main heading", async ({ page }) => {
  const response = await page.goto("/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle("Halaman Beranda");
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


test("navigasi Jelajahi menampilkan enam tautan aktif dan tata letak desktop yang dapat diperluas", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  const list = page.locator("#explore-list");
  const links = list.locator("a.explore-item");
  const toggle = page.locator("#explore-toggle");

  await expect(page.locator("#explore-title")).toHaveText("Jelajahi");
  await expect(page.locator('nav[aria-label="Jelajahi layanan dan informasi NFShark"]')).toBeVisible();
  await expect(links).toHaveCount(6);
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveText("Tampilan semua");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toHaveAttribute("aria-controls", "explore-list");

  const expected = ["/langganan/", "/brief/", "/paket/", "/faq/", "/faq/#bantuan", "/persetujuan/"];
  expect(await links.evaluateAll((items) => items.map((item) => item.getAttribute("href")))).toEqual(expected);

  const compactLayout = await list.evaluate((element) => ({
    rows: new Set([...element.children].map((item) => Math.round(item.getBoundingClientRect().top))).size,
    columns: getComputedStyle(element).gridTemplateColumns.split(" ").length
  }));
  expect(compactLayout.rows).toBe(1);
  expect(compactLayout.columns).toBe(6);

  const targetSizes = await links.evaluateAll((items) => items.map((item) => {
    const rect = item.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  }));
  for (const size of targetSizes) {
    expect(size.width).toBeGreaterThanOrEqual(44);
    expect(size.height).toBeGreaterThanOrEqual(44);
  }
  const toggleHeight = await toggle.evaluate((element) => element.getBoundingClientRect().height);
  expect(toggleHeight).toBeGreaterThanOrEqual(44);

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(list).toHaveClass(/is-expanded/);
  await expect(toggle).toHaveText("Tampilkan lebih sedikit");
  const expandedLayout = await list.evaluate((element) => ({
    rows: new Set([...element.children].map((item) => Math.round(item.getBoundingClientRect().top))).size,
    columns: getComputedStyle(element).gridTemplateColumns.split(" ").length
  }));
  expect(expandedLayout.rows).toBe(2);
  expect(expandedLayout.columns).toBe(3);

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(list).not.toHaveClass(/is-expanded/);
  await expect(toggle).toHaveText("Tampilan semua");
});

test("navigasi Jelajahi mendukung keyboard, urutan fokus, dan aktivasi tautan", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/");
  const toggle = page.locator("#explore-toggle");
  const firstLink = page.locator("#explore-list a.explore-item").first();

  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Space");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await toggle.focus();
  await page.keyboard.press("Tab");
  await expect(firstLink).toBeFocused();
  const focusStyle = await firstLink.evaluate((element) => ({
    outlineStyle: getComputedStyle(element).outlineStyle,
    outlineWidth: getComputedStyle(element).outlineWidth
  }));
  expect(focusStyle.outlineStyle).not.toBe("none");
  expect(Number.parseFloat(focusStyle.outlineWidth)).toBeGreaterThan(0);

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/langganan\/$/);
});

test("navigasi Jelajahi responsif pada sembilan ukuran mobile, tablet, dan desktop", async ({ page }) => {
  for (const width of [320, 375, 390, 414, 600, 767, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    const list = page.locator("#explore-list");
    const dimensions = await list.evaluate((element) => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
      itemCount: element.children.length,
      overflowX: getComputedStyle(element).overflowX,
      rows: new Set([...element.children].map((item) => Math.round(item.getBoundingClientRect().top))).size
    }));

    expect(dimensions.document, `Tidak boleh ada overflow halaman pada ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.itemCount).toBe(6);
    if (width <= 767) {
      expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
      expect(dimensions.overflowX).toBe("auto");
      const sizes = await list.locator("a.explore-item").evaluateAll((items) => items.map((item) => {
        const rect = item.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      }));
      for (const size of sizes) {
        expect(size.width).toBeGreaterThanOrEqual(44);
        expect(size.height).toBeGreaterThanOrEqual(44);
      }
    } else {
      expect(dimensions.rows).toBe(1);
    }
  }
});

test("navigasi Jelajahi dapat digeser horizontal tanpa mengganggu scroll vertikal halaman", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const list = page.locator("#explore-list");
  await list.hover();
  await page.mouse.wheel(260, 0);
  await expect.poll(() => list.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const horizontalPosition = await list.evaluate((element) => element.scrollLeft);
  const verticalPosition = await page.evaluate(() => window.scrollY);
  await list.hover();
  await page.mouse.wheel(0, 260);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(verticalPosition);
  await expect.poll(() => list.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  expect(horizontalPosition).toBeGreaterThan(0);
});

test("tautan Jelajahi mengarah ke halaman dan anchor yang tersedia", async ({ page }) => {
  await page.goto("/");
  const targets = ["/langganan/", "/brief/", "/paket/", "/faq/", "/persetujuan/"];
  for (const target of targets) {
    const response = await page.request.get(target);
    expect(response && response.status(), `Tujuan ${target} harus tersedia`).toBe(200);
  }
  await page.goto("/faq/#bantuan");
  await expect(page.locator("#bantuan")).toBeAttached();
  await page.goto("/faq/#pemeliharaan");
  await expect(page.locator("#pemeliharaan")).toBeAttached();
});

test("navigasi Jelajahi menghormati reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const firstItem = page.locator(".explore-item").first();
  const motionStyles = await firstItem.evaluate((item) => ({
    transitionDurations: getComputedStyle(item).transitionDuration.split(",").map((value) => {
      const match = value.trim().match(/^([\d.eE+-]+)(ms|s)$/);
      if (!match) return Number.POSITIVE_INFINITY;
      const duration = Number(match[1]);
      return match[2] === "s" ? duration * 1000 : duration;
    }),
    scrollBehavior: getComputedStyle(document.querySelector("#explore-list")).scrollBehavior
  }));
  expect(motionStyles.transitionDurations.length).toBeGreaterThan(0);
  expect(motionStyles.transitionDurations.every((duration) => duration <= 0.01)).toBeTruthy();
  expect(motionStyles.scrollBehavior).toBe("auto");

  await firstItem.hover();
  await expect.poll(() => firstItem.evaluate((item) => getComputedStyle(item).transform)).toBe("none");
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


test("halaman harga paket menampilkan empat kartu dan seluruh rincian paket", async ({ page }) => {
  const response = await page.goto("/paket/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle("Harga Paket Pembuatan Website | NFShark");
  await expect(page.locator("main h1")).toHaveText("Harga Paket Pembuatan Website");

  const headerLinks = page.locator("header a");
  await expect(headerLinks).toHaveCount(1);
  await expect(headerLinks).toHaveText("⟨ Kembali ke halaman");
  await expect(headerLinks).toHaveAttribute("href", "/");
  await page.keyboard.press("Tab");
  await expect(headerLinks).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/paket/");
  const cards = page.locator("#studio-package-list > .package-card");
  await expect(cards).toHaveCount(4);
  await expect(cards.nth(0)).toContainText("Ringan");
  await expect(cards.nth(1)).toContainText("Populer");
  await expect(cards.nth(2)).toContainText("Premium");
  await expect(cards.nth(3)).toContainText("Custom");

  const expectedFeatureCounts = [8, 9, 8, 6];
  for (let index = 0; index < expectedFeatureCounts.length; index += 1) {
    await expect(cards.nth(index).locator(".package-feature-list > li")).toHaveCount(expectedFeatureCounts[index]);
    await expect(cards.nth(index).locator(".package-detail")).toHaveCount(2);
    await expect(cards.nth(index).locator(".package-card-action")).toHaveAttribute("href", /^https:\/\/wa\.me\//);
  }
  await expect(cards.nth(1)).toContainText("PALING POPULER");
  await expect(cards.nth(0).locator(".package-price-block")).toBeVisible();
  await expect(cards.nth(0).locator(".package-summary-details")).toBeVisible();
  await expect(cards.nth(0).locator(".package-card-details")).toBeHidden();
  await cards.nth(0).click();
  await expect(cards.nth(0)).toHaveAttribute("aria-expanded", "true");
  await expect(cards.nth(0).locator(".package-card-details")).toBeVisible();
  await expect(cards.nth(3)).toContainText("Harga akhir menyesuaikan kebutuhan");
  await expect(page.locator(".package-pricing-note")).toContainText("biaya pendaftaran domain khusus");
  await expect(page.locator(".package-support-panel")).toBeVisible();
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


test("halaman harga paket responsif dan tidak melebar pada tujuh ukuran viewport", async ({ page }) => {
  for (const width of [320, 375, 390, 414, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/paket/");
    await expect(page.locator("#studio-package-list > .package-card")).toHaveCount(4);
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      grid: document.querySelector(".package-grid")?.scrollWidth,
      cards: [...document.querySelectorAll(".package-card")].map((card) => ({
        width: card.getBoundingClientRect().width,
        right: card.getBoundingClientRect().right
      }))
    }));
    expect(
      dimensions.document,
      `Dokumen tidak boleh overflow pada lebar ${width}px`
    ).toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.grid).toBeLessThanOrEqual(dimensions.viewport + 1);
    for (const card of dimensions.cards) {
      expect(card.width).toBeGreaterThan(0);
      expect(card.right).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  }
});


test("halaman langganan menampilkan tarif, cakupan, dan ketentuan pemeliharaan", async ({ page }) => {
  const response = await page.goto("/langganan/");
  expect(response && response.status()).toBe(200);
  await expect(page).toHaveTitle("Harga Langganan Pemeliharaan Website | NFShark");
  await expect(page.locator("main h1")).toHaveText("Langganan Website");
  const headerLinks = page.locator("header a");
  await expect(headerLinks).toHaveCount(1);
  await expect(headerLinks).toHaveText("⟨ Kembali ke halaman");
  await expect(headerLinks).toHaveAttribute("href", "/");
  const table = page.locator(".subscription-table");
  await expect(table.locator("thead th")).toHaveCount(5);
  await expect(table.locator("tbody tr")).toHaveCount(8);
  for (const text of ["Rp10.000", "Rp15.000", "Rp20.000", "Maks. 1", "Maks. 3", "Maks. 5"]) await expect(table).toContainText(text);
  const custom = page.locator(".subscription-custom-panel");
  for (const text of ["Rp100.000", "Rp225.000", "Rp500.000"]) await expect(custom).toContainText(text);
  await expect(page.locator(".subscription-terms")).toContainText("tidak diperpanjang secara otomatis");
  await expect(page.locator(".subscription-terms")).toContainText("1 × 24 jam");
  await expect(page.locator(".subscription-terms")).toContainText("bergantung pada kemampuan sistem hosting");
  await expect(page.locator(".subscription-support-panel a[href^='https://wa.me/']")).toBeVisible();
});

test("menu Langganan Website pada navigasi Jelajahi menuju halaman langganan", async ({ page }) => {
  await page.goto("/");
  const link = page.locator('.explore-list a[href="/langganan/"]');
  await expect(link).toHaveCount(1);
  await expect(link).toContainText("Langganan Website");
  const response = await page.request.get("/langganan/");
  expect(response && response.status()).toBe(200);
});

test("halaman langganan responsif dan tabel tetap dapat digeser pada layar kecil", async ({ page }) => {
  for (const width of [320, 375, 390, 414, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/langganan/");
    await expect(page.locator(".subscription-table tbody tr")).toHaveCount(8);
    const dimensions = await page.evaluate(() => {
      const region = document.querySelector(".subscription-table-scroll");
      return {viewport:window.innerWidth,document:document.documentElement.scrollWidth,regionWidth:region.getBoundingClientRect().width,regionClientWidth:region.clientWidth,tableScrollWidth:region.scrollWidth,tableWidth:region.querySelector("table").getBoundingClientRect().width};
    });
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.regionWidth).toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.regionClientWidth).toBeGreaterThan(0);
    expect(dimensions.tableScrollWidth).toBeGreaterThanOrEqual(dimensions.regionClientWidth);
    expect(dimensions.tableWidth).toBeGreaterThan(0);
  }
});

test("halaman bertingkat memuat semua aset CSS, JavaScript, dan media lokal tanpa 404", async ({ page }) => {
  const failedResources = [];
  page.on("response", (response) => {
    const url = new URL(response.url());
    if (
      url.origin === "http://127.0.0.1:4173" &&
      response.status() >= 400 &&
      ["stylesheet", "script", "image", "font"].includes(response.request().resourceType())
    ) {
      failedResources.push({ status: response.status(), url: response.url() });
    }
  });

  for (const route of [
    "/paket/",
    "/langganan/",
    "/brief/",
    "/faq/",
    "/feedback/",
    "/persetujuan/",
    "/daftar-perubahan-s-k/"
  ]) {
    const response = await page.goto(route, { waitUntil: "load" });
    expect(response && response.status(), `Halaman ${route} harus tersedia`).toBe(200);
  }

  expect(failedResources, "Tidak boleh ada aset CSS/JS/media lokal yang gagal dimuat").toEqual([]);
});

test("seluruh halaman utama, layanan, portofolio, dan error berjalan pada ponsel, tablet, dan desktop", async ({ page }) => {
  test.setTimeout(120000);
  const routes = [
    "/",
    "/brief/",
    "/faq/",
    "/feedback/",
    "/paket/",
    "/langganan/",
    "/persetujuan/",
    "/daftar-perubahan-s-k/",
    "/portofolio/bisnis/",
    "/portofolio/proposal/",
    "/portofolio/restoran-basic/",
    "/portofolio/restoran/",
    "/portofolio/sekolah/",
    "/portofolio/toko/",
    "/403.html",
    "/404.html",
    "/500.html",
    "/error.html"
  ];
  const pageErrors = [];
  const failedResources = [];

  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("response", (response) => {
    const url = new URL(response.url());
    if (
      url.origin === "http://127.0.0.1:4173" &&
      response.status() >= 400 &&
      ["stylesheet", "script", "image", "font"].includes(response.request().resourceType())
    ) {
      failedResources.push({ status: response.status(), url: response.url() });
    }
  });

  const viewports = [
    { name: "ponsel", width: 390, height: 844 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "desktop", width: 1280, height: 900 }
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    for (const route of routes) {
      const response = await page.goto(route, { waitUntil: "load" });
      expect(response && response.status(), `Halaman ${route} harus tersedia pada ${viewport.name}`).toBe(200);
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width, `Halaman ${route} tidak boleh overflow pada ${viewport.name}`).toBeLessThanOrEqual(viewport.width + 1);
    }
  }

  expect(pageErrors, "Tidak boleh ada JavaScript page error pada seluruh halaman").toEqual([]);
  expect(failedResources, "Tidak boleh ada aset CSS/JavaScript/media lokal yang gagal dimuat").toEqual([]);
});
