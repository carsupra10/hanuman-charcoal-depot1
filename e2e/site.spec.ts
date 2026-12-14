import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage renders the business and primary enquiry path", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Hanuman Charcoal Depot/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://www.hanumancharcoaldepot.com",
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    "https://www.hanumancharcoaldepot.com",
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#products")).toBeAttached();
  await expect(page.locator("#enquiry form")).toBeAttached();
});

test("privacy and terms pages are reachable", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByRole("heading", { name: "Privacy policy" })).toBeVisible();
  await page.goto("/terms");
  await expect(page).toHaveURL(/\/terms$/);
  await expect(page.getByRole("heading", { name: "Website terms" })).toBeVisible();
});

test("required enquiry fields reject an empty submission", async ({ page }) => {
  await page.goto("/");
  await expect
    .poll(() =>
      page
        .locator("#name")
        .evaluate((element) => Object.keys(element).some((key) => key.startsWith("__reactProps$"))),
    )
    .toBe(true);
  await page.locator("#name").focus();
  await page.locator("#name").blur();
  await page.getByRole("button", { name: "Send Enquiry" }).click();
  await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Please enter your full name.")).toBeVisible();
  await expect(page.getByText("Please enter a phone number.")).toBeVisible();
  await expect(page.getByText("Please choose a product.")).toBeVisible();
  await expect(page.getByText("Please enter your delivery city.")).toBeVisible();
});

test("homepage has no serious or critical automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const blocking = results.violations.filter((violation) =>
    ["critical", "serious"].includes(violation.impact ?? ""),
  );
  expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
});

test("privacy and terms pages have no serious or critical accessibility violations", async ({
  page,
}) => {
  for (const path of ["/privacy", "/terms"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter((violation) =>
      ["critical", "serious"].includes(violation.impact ?? ""),
    );
    expect(blocking, `${path}: ${JSON.stringify(blocking, null, 2)}`).toEqual([]);
  }
});

test("mobile viewport does not create horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test("production worker sends required security headers", async ({ request }) => {
  test.skip(
    !process.env.E2E_BASE_URL,
    "Production headers are only present on the built Worker preview.",
  );
  const response = await request.get("/");
  expect(response.ok()).toBe(true);
  const headers = response.headers();
  expect(headers["strict-transport-security"]).toContain("max-age=31536000");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["content-security-policy"]).toContain(
    "img-src 'self' data: https://res.cloudinary.com https://houseofcharcoal.co.uk",
  );
  expect(headers["content-security-policy"]).toContain(
    "media-src 'self' https://res.cloudinary.com https://houseofcharcoal.co.uk",
  );
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
});

test("unknown URLs render a useful not-found page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Go home" })).toHaveAttribute("href", "/");
});

test("legal pages expose social metadata", async ({ page }) => {
  for (const path of ["/privacy", "/terms"]) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", /.+/);
  }
});

test("production Worker applies bounded caching to images and revalidation to HTML", async ({
  request,
}) => {
  test.skip(
    !process.env.E2E_BASE_URL,
    "Worker cache headers are only checked against the built production preview.",
  );
  const image = await request.get("/images/charcoal-pile-640.webp");
  expect(image.ok()).toBe(true);
  expect(image.headers()["cache-control"]).toContain("max-age=604800");

  const html = await request.get("/");
  expect(html.ok()).toBe(true);
  expect(html.headers()["cache-control"]).toContain("must-revalidate");
  expect(html.headers()["cdn-cache-control"]).toBe("no-store");
});

test("product images load and have meaningful alternative text", async ({ page }) => {
  await page.goto("/");
  const images = page.locator("#products img");
  await expect(images).toHaveCount(6);

  for (let index = 0; index < (await images.count()); index += 1) {
    const image = images.nth(index);
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute("alt", /.+/);
    await expect
      .poll(() =>
        image.evaluate((element) => {
          const img = element as HTMLImageElement;
          return img.complete && img.naturalWidth > 0;
        }),
      )
      .toBe(true);
  }
});

test("current public pages have one primary heading", async ({ page }) => {
  for (const path of ["/", "/privacy", "/terms"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toHaveCount(1);
  }
});

test("website does not set application cookies or show a consent prompt", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await expect(page.getByText(/accept cookies|allow cookies|cookie preferences/i)).toHaveCount(0);
  expect(await context.cookies()).toEqual([]);
});
