import { test, expect } from "@playwright/test";

test("Add Contact panel should open", async ({ page }) => {
  await page.goto("/contact-lists");

  await page.getByRole("button", { name: "add contact" }).click();

  await expect(page.getByText("create new contact")).toBeVisible();
});
