import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

// Asserts on the link text and the downloaded bytes, not on the file's name, so
// replacing the CV doesn't break the test.
test("the CV downloads as a PDF", async ({ page }) => {
  await page.goto("./contact/", { waitUntil: "networkidle" });
  const link = page.getByRole("link", { name: "Download CV" });
  await expect(link).toHaveAttribute("href", /^\/work-portfolio\/.+\.pdf$/);

  const downloadPromise = page.waitForEvent("download");
  await link.click();
  const download = await downloadPromise;

  expect(await download.failure()).toBeNull();
  const file = await readFile(await download.path());
  expect(file.subarray(0, 5).toString()).toBe("%PDF-");
});
