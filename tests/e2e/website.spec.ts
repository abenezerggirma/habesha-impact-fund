import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/projects",
  "/projects/feed-the-homeless",
  "/projects/shelter-elders-and-poor",
  "/projects/sponsor-vulnerable-families",
  "/transparency",
  "/about",
  "/donate",
  "/contact",
  "/privacy",
  "/terms",
];

for (const path of pages) {
  test(`${path} has one h1, fits a 360px mobile screen, and has no broken internal links`, async ({
    page,
    request,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    ).toBeLessThanOrEqual(0);

    const links = await page
      .locator("a[href^='/']")
      .evaluateAll((els) => [...new Set(els.map((el) => el.getAttribute("href")!))]);
    for (const link of links) {
      expect((await request.get(link)).status(), link).toBeLessThan(400);
    }
    expect(errors).toEqual([]);
  });
}

test("homepage showcases all three core humanitarian programs", async ({ page }) => {
  await page.goto("/");
  const programSection = page.locator("#programs");
  await expect(
    programSection.getByRole("heading", { name: "Feeding the Homeless & Poor" })
  ).toBeVisible();
  await expect(
    programSection.getByRole("heading", { name: "Sheltering Elders & the Poor" })
  ).toBeVisible();
  await expect(
    programSection.getByRole("heading", {
      name: "Sponsoring Children, Elders & Widowed Mothers",
    })
  ).toBeVisible();
});

test("main desktop navigation reaches every section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [name, path] of [
    ["Programs", "/projects"],
    ["100% Model", "/transparency"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ] as const) {
    await nav.getByRole("link", { name }).click();
    await expect(page).toHaveURL(path);
  }
});

test("mobile menu opens, navigates, and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "Programs" })
    .click();
  await expect(page).toHaveURL("/projects");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
});

test("sitemap includes all three active program pages and legacy child-sponsor URL redirects", async ({
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/projects/feed-the-homeless");
  expect(sitemap).toContain("/projects/shelter-elders-and-poor");
  expect(sitemap).toContain("/projects/sponsor-vulnerable-families");

  const redirectRes = await request.get("/projects/sponsor-a-child", { maxRedirects: 0 });
  expect([307, 308]).toContain(redirectRes.status());
});

test("non-existent project returns 404", async ({ request }) => {
  expect((await request.get("/projects/non-existent-program")).status()).toBe(404);
});

test("donate page pre-fills program, frequency, and amount from URL query parameters", async ({
  page,
}) => {
  await page.goto("/donate?project=sponsor-vulnerable-families&frequency=monthly&amount=75");
  await expect(
    page.getByRole("link", { name: "Arrange $75/month Gift by Email" })
  ).toBeVisible();
});

test("OpenGraph share image is a valid PNG", async ({ page, request }) => {
  await page.goto("/");
  const url = await page.locator("meta[property='og:image']").getAttribute("content");
  expect(url).toBeTruthy();
  const response = await request.get(new URL(url!).pathname);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});
