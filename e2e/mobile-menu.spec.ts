import { expect, test } from "@playwright/test";
import { collectErrors, expectNoAxeViolations } from "./fixtures";

test.skip(({ isMobile }) => !isMobile, "The menu button is mobile only");

test.beforeEach(async ({ page }) => {
  // Network idle, so the page is interactive before the first click.
  await page.goto("./", { waitUntil: "networkidle" });
});

test("opens and closes with the menu button", async ({ page }) => {
  const errors = collectErrors(page);
  const button = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toBeHidden();

  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link", { name: "About" })).toBeVisible();
  await expectNoAxeViolations(page);

  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toBeHidden();
  expect(errors).toEqual([]);
});

test("closes on Escape and returns focus to the button", async ({ page }) => {
  const button = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main" });

  await button.click();
  await nav.getByRole("link", { name: "About" }).focus();
  await page.keyboard.press("Escape");

  await expect(nav).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
});

test("navigates to the chosen page and closes", async ({ page }) => {
  const errors = collectErrors(page);
  const button = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main" });

  await button.click();
  await nav.getByRole("link", { name: "About" }).click();

  await expect(page).toHaveURL(/\/work-portfolio\/about\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/About me/);
  await expect(nav).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  expect(errors).toEqual([]);
});

test("closes when the current page is chosen", async ({ page }) => {
  const button = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main" });

  await button.click();
  await nav.getByRole("link", { name: "Home" }).click();

  await expect(nav).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("closes when an inner page loaded directly is chosen again", async ({ page }) => {
  // The served URL has a trailing slash, unlike the menu link.
  await page.goto("./about/", { waitUntil: "networkidle" });
  const button = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main" });

  await button.click();
  await nav.getByRole("link", { name: "About" }).click();

  await expect(nav).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
});
