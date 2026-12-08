import { expect, test } from "@playwright/test";
import { collectErrors, expectNoAxeViolations } from "./fixtures";

const pages = [
  { path: "./", title: "Josefina Estevez · Senior Software Engineer", heading: /Josefina\s*Estevez/ },
  { path: "./about/", title: "About | Josefina Estevez", heading: /About me/ },
  { path: "./projects/", title: "Personal Projects | Josefina Estevez", heading: /projects/i },
  { path: "./skills/", title: "Skills | Josefina Estevez", heading: /Technologies|Skills/i },
  { path: "./feedback/", title: "Feedback | Josefina Estevez", heading: /Feedback/ },
  { path: "./contact/", title: "Contact | Josefina Estevez", heading: /Get in touch/ },
];

for (const { path, title, heading } of pages) {
  test(`${path} renders without errors or axe violations`, async ({ page }) => {
    const errors = collectErrors(page);

    const response = await page.goto(path, { waitUntil: "networkidle" });

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expectNoAxeViolations(page);
    expect(errors).toEqual([]);
  });
}

test("pages don't scroll sideways with 200% text", async ({ page }) => {
  for (const width of [320, 375, 768]) {
    await page.setViewportSize({ width, height: 800 });
    for (const { path } of pages) {
      await page.goto(path, { waitUntil: "networkidle" });
      await page.addStyleTag({ content: "html { font-size: 200% }" });
      // Not window.innerWidth, which grows with the content under mobile emulation
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  }
});

test("titles follow client-side navigation", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });

  await page.getByRole("contentinfo").getByRole("link", { name: "Get in touch" }).click();
  await expect(page).toHaveTitle("Contact | Josefina Estevez");

  await page.getByRole("banner").getByRole("link", { name: "Josefina Estevez" }).click();
  await expect(page).toHaveTitle("Josefina Estevez · Senior Software Engineer");
});

test("career details link to the matching entry", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });

  await page.getByRole("link", { name: "Career details for TIDAL" }).click();

  await expect(page).toHaveURL(/\/about\/?#tidal$/);
  await expect(page.getByRole("heading", { name: /TIDAL \(/ })).toBeInViewport();
});

test("the not found page leads home", async ({ page }) => {
  await page.goto("./no-such-page/", { waitUntil: "networkidle" });

  await page.getByRole("button", { name: "Back to home" }).click();

  await expect(page).toHaveURL(/\/work-portfolio\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Josefina\s*Estevez/);
});

test("an unknown URL shows the not found page", async ({ page }) => {
  const uncaught: string[] = [];
  page.on("pageerror", (error) => uncaught.push(error.message));

  // Console errors aren't checked here: the browser logs the 404 itself.
  const response = await page.goto("./no-such-page/", {
    waitUntil: "networkidle",
  });

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page).toHaveTitle(/^Page not found \|/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expectNoAxeViolations(page);
  expect(uncaught).toEqual([]);
});
