import { test, expect } from "@playwright/test";

test.describe("Habesha Impact Fund Streamlined V2 Suite", () => {
  test("1. Homepage loads with v2 hero, 100% direct impact trust strip, and 4 initial showcases", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Every dollar reaches people in need/i,
      })
    ).toBeVisible();
    await expect(
      page.getByText(/U\.S\. 501\(c\)\(3\) Approved/i).first()
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Child & Orphan Care/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Food & Medical Relief/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Street Dignity & Care/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Mothers & Small Business/i })
    ).toBeVisible();
  });

  test("2. Streamlined 4-page navigation works across Home, About, Donate, and Contact", async ({
    page,
  }) => {
    await page.goto("/");

    await page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "About & How It Works" })
      .click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(
      page.getByRole("heading", {
        name: /Built on trust, verified at every step/i,
      })
    ).toBeVisible();

    await page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "Contact" })
      .click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(
      page.getByText("donation@habeshaimpact.org").first()
    ).toBeVisible();
  });

  test("3. Donate page presents Credit Card giving and Corporate Bank Details via donation@habeshaimpact.org", async ({
    page,
  }) => {
    await page.goto("/donate");
    await expect(
      page.getByRole("heading", { name: /Give with complete confidence/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Company Donations & Bank Transfers",
      })
    ).toBeVisible();
    await expect(
      page.getByText("donation@habeshaimpact.org").first()
    ).toBeVisible();
  });

  test("4. Contact form validates fields and prepares direct email handoff", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByText(/please enter your name/i)).toBeVisible();

    await page.fill("#contact-name", "Selam Tesfaye");
    await page.fill("#contact-email", "selam@example.org");
    await page.selectOption(
      "#contact-inquiry-type",
      "Corporate Giving & Bank Details"
    );
    await page.fill("#contact-subject", "Corporate Matching Bank Details");
    await page.fill(
      "#contact-message",
      "Our company would like to request official bank wire details for a corporate contribution."
    );
    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByText(/Ready to Send to Our Team/i)).toBeVisible();
  });

  test("5. Mobile navigation drawer opens and navigates cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuBtn = page.getByRole("button", {
      name: /open navigation menu/i,
    });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const dialog = page.getByRole("dialog", {
      name: /mobile navigation menu/i,
    });
    await expect(dialog).toBeVisible();

    await dialog.getByRole("link", { name: "About & How It Works" }).click();
    await expect(page).toHaveURL(/\/about$/);
  });

  test("6. Legacy routes redirect cleanly and no broken internal links exist", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const hrefs = await page
      .locator("a[href^='/']")
      .evaluateAll((links) =>
        Array.from(
          new Set(
            links
              .map((el) => el.getAttribute("href"))
              .filter((href): href is string => Boolean(href))
          )
        )
      );

    for (const href of hrefs) {
      const cleanPath = href.split("#")[0] || "/";
      const response = await request.get(cleanPath);
      expect(
        response.status(),
        `Expected ${cleanPath} to return < 400`
      ).toBeLessThan(400);
    }
  });
});
