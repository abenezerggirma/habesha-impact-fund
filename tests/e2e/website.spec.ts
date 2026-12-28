import { expect, test } from "@playwright/test";
import { organization } from "../../src/content/organization";

const pages = [
  "/",
  "/projects",
  "/projects/feed-the-homeless",
  "/projects/shelter-elders-and-poor",
  "/projects/help-mothers-start-a-business",
  "/projects/sponsor-vulnerable-families",
  "/transparency",
  "/about",
  "/donate",
  "/donate/give",
  "/donate/give?project=feed-the-homeless&amount=25&frequency=monthly&problem=1",
  "/thank-you?gift=monthly",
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

test("the thank-you card waits for Donate now, slides from donor to donor, and stays closed", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 640 });
  await page.goto("/");
  const card = page.getByRole("region", { name: "Thank you to our recent top donors" });
  await page.waitForTimeout(2000);
  await expect(card).toBeHidden();

  await page.locator("#programs-heading").evaluate((heading) => heading.scrollIntoView());
  await expect(card.getByText("$1,000").first()).toBeInViewport();
  await expect(card.getByText("$700")).not.toBeInViewport();

  await card.getByRole("button", { name: "Next donor" }).click();
  await expect(card.getByText("2 of 4")).toBeVisible();
  await expect(card.getByText("$700")).toBeInViewport();
  const receipt = card.getByRole("img", { name: "Receipt for the $700 gift" });
  await expect(receipt).toBeInViewport();
  await expect(receipt).not.toHaveJSProperty("naturalWidth", 0);

  const viewer = page.getByRole("dialog", { name: "Donation receipt" });
  for (const goBack of [
    () =>
      viewer.getByRole("button", { name: "Close" }).dblclick({ force: true, noWaitAfter: true }),
    () => page.keyboard.press("Escape"),
    () => page.goBack(),
  ]) {
    await receipt.dblclick();
    await page.waitForTimeout(400);
    await expect(viewer.getByRole("img")).toBeInViewport({ ratio: 1 });
    await goBack();
    await page.waitForTimeout(400);
    await expect(viewer).toBeHidden();
    await expect(page).toHaveURL("/");
    await expect(card.getByText("2 of 4")).toBeVisible();
  }

  await card.getByRole("button", { name: "Previous donor" }).click();
  await expect(card.getByText("1 of 4")).toBeVisible();
  await card.getByRole("button", { name: "Previous donor" }).click();
  await expect(card.getByText("4 of 4")).toBeVisible();

  await card.getByRole("button", { name: "Close" }).click();
  await expect(card).toBeHidden();
  await page.getByRole("link", { name: "See all causes" }).click();
  await page.waitForURL("/projects");
  await page.goBack();
  await page.locator("#about-heading").evaluate((heading) => heading.scrollIntoView());
  await page.waitForTimeout(2000);
  await expect(card).toBeHidden();
});

test("homepage features Sponsor and Shelter, and leads to all four causes", async ({ page }) => {
  await page.goto("/");
  const causes = page.locator("#programs");
  await expect(causes.getByRole("heading", { name: "Featured causes" })).toBeVisible();
  await expect(causes.locator("article").getByRole("heading")).toHaveText([
    "Sponsor a Child or an Elder Program",
    "Shelter a Mother, an Elder or a Family Program",
  ]);
  await expect(causes.getByText("Donate")).toHaveCount(0);
  await causes.getByRole("link", { name: "See all causes" }).click();
  await expect(page).toHaveURL("/projects");
  for (const name of [
    "Sponsor a child or an elder",
    "Shelter a mother, an elder or a family",
    "Help someone eat today",
    "Help a mother start a small business",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
});

test("the Projects page leads to the General Fund first, and slides down to the causes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects");
  await expect(page.getByRole("heading", { level: 1, name: "Current projects" })).toBeVisible();
  const general = page.getByRole("link", { name: "Donate to General Fund" }).first();
  await expect(general).toBeInViewport({ ratio: 1 });

  await page.getByRole("link", { name: "Browse causes" }).click();
  await expect(general).not.toBeInViewport();
  await expect(page.locator("#sponsor-vulnerable-families video")).toBeInViewport({ ratio: 1 });

  await general.click();
  await expect(page).toHaveURL("/donate");
  await expect(page.getByRole("heading", { level: 1, name: "Make a Donation" })).toBeVisible();
});

test("the General Fund page shows the ways to give and its big gifts, and leads to step 1 of 2", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 664 }); // an iPhone with Safari's bars showing
  await page.goto("/donate");
  const online = page.getByRole("link", { name: "Donate now" });
  await expect(online).toBeInViewport({ ratio: 1 });

  // The thank-you card never covers a way to give: not at the top, and not at Zelle.
  const card = page.getByRole("region", { name: "Thank you to our recent top donors" });
  if (organization.zelleEmail) {
    const copy = page.getByRole("button", { name: "Copy Zelle address" });
    await copy.evaluate((button) =>
      button.scrollIntoView({ block: "center", behavior: "instant" })
    );
    await page.waitForTimeout(2000);
    await expect(card).toBeHidden();
    await copy.click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(organization.zelleEmail);
  } else {
    await expect(page.getByText("Zelle")).toHaveCount(0);
    await page.waitForTimeout(2000);
    await expect(card).toBeHidden();
  }

  await page
    .locator("#corporate-matching")
    .evaluate((matching) => matching.scrollIntoView({ behavior: "instant" }));
  await expect(card.getByText("$1,000").first()).toBeInViewport();
  await page.waitForTimeout(600); // it slides in
  const [button, window] = [(await online.boundingBox())!, (await card.boundingBox())!];
  expect(button.y + button.height).toBeLessThanOrEqual(window.y);

  await card
    .getByRole("img", { name: /Receipt for the \$1,000 gift/ })
    .first()
    .click();
  const viewer = page.getByRole("dialog", { name: "Donation receipt" });
  await expect(viewer.getByRole("img")).toBeInViewport({ ratio: 1 });
  await page.waitForTimeout(400);
  await page.goBack();
  await expect(viewer).toBeHidden();
  await expect(page).toHaveURL("/donate");
  await card.getByRole("button", { name: "Close" }).click();
  await expect(card).toBeHidden();

  await online.click();
  await expect(page).toHaveURL("/donate/give");
  await expect(page.getByText("Step 1 of 2")).toBeVisible();
  await expect(page.getByRole("group", { name: "How much?" })).toBeInViewport({ ratio: 1 });
  await expect(page.getByLabel("How should we use your gift?")).toHaveValue("");
});

test("a cause's Donate opens step 1 for that cause only, and older links still do", async ({
  page,
}) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "Donate: Help someone eat today" }).click();
  await expect(page).toHaveURL(/\/donate\/give\?project=feed-the-homeless/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Help someone eat today");
  await expect(page.getByLabel("How should we use your gift?")).toHaveCount(0);

  await page.goto("/donate?project=feed-the-homeless&amount=100&frequency=monthly");
  await expect(page).toHaveURL(
    "/donate/give?project=feed-the-homeless&amount=100&frequency=monthly"
  );
  await expect(page.getByRole("radio", { name: "$100" })).toBeChecked();
  await expect(page.getByRole("radio", { name: "Every month" })).toBeChecked();

  await page.getByRole("link", { name: "Give to the General Fund instead" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Make a Donation");
});

test("main desktop navigation reaches every section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [name, path] of [
    ["Projects", "/projects"],
    ["Where money goes", "/transparency"],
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
    .getByRole("link", { name: "Projects" })
    .click();
  await expect(page).toHaveURL("/projects");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
});

test("on a phone, the gift journey updates and no form field makes the page zoom", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/transparency");
  await page.getByRole("button", { name: "$100" }).click();
  await expect(page.getByText("Feeds 80 people")).toBeVisible();
  await expect(page.locator('[data-gift="plate"]')).toHaveCount(80);
  await page.getByRole("link", { name: "Give $100" }).click();
  await expect(page).toHaveURL(/project=feed-the-homeless&amount=100&frequency=one-time/);

  for (const path of ["/donate/give", "/contact"]) {
    await page.goto(path);
    const sizes = await page
      .locator("select:visible, textarea:visible, input:visible:not([type=radio], [type=checkbox])")
      .evaluateAll((fields) => fields.map((field) => parseFloat(getComputedStyle(field).fontSize)));
    expect(sizes.length).toBeGreaterThan(0);
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(16);
  }
});

test("sitemap includes all three active program pages and legacy child-sponsor URL redirects", async ({
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/projects/feed-the-homeless");
  expect(sitemap).toContain("/projects/shelter-elders-and-poor");
  expect(sitemap).toContain("/projects/help-mothers-start-a-business");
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
  await page.goto("/donate/give?project=feed-the-homeless&frequency=monthly&amount=75");
  await expect(page.getByRole("link", { name: "Email us to give $75/month" })).toBeVisible();
  await page.goto("/donate/give?project=sponsor-vulnerable-families&frequency=one-time&amount=120");
  await expect(
    page.getByRole("link", { name: "Email us to give $120", exact: true })
  ).toBeVisible();
});

test("the thank-you page promises a text only to donors who chose phone", async ({ page }) => {
  const promise = page.getByText("We’ll text you ourselves within 2 days.");
  await page.goto("/thank-you?gift=one-time&text=yes");
  await expect(promise).toBeVisible();
  await page.goto("/thank-you?gift=one-time");
  await expect(promise).toHaveCount(0);
});

test("the thank-you page does not ask for another gift", async ({ page }) => {
  const askAgain = page.getByRole("heading", { name: "Every dollar makes an impact." });
  await page.goto("/about");
  await expect(askAgain).toBeVisible();
  await page.goto("/thank-you");
  await expect(askAgain).toHaveCount(0);
});

test("OpenGraph share image is a valid PNG", async ({ page, request }) => {
  await page.goto("/");
  const url = await page.locator("meta[property='og:image']").getAttribute("content");
  expect(url).toBeTruthy();
  const response = await request.get(new URL(url!).pathname);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});
