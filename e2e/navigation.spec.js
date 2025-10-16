import { test, expect } from "@playwright/test";

test("navigate to first venue and see 'Venue details' in the heading", async ({
  page,
  baseURL,
}) => {
  await page.goto(baseURL);

  const container = page.locator("#venue-container");
  await expect(container).toBeVisible();

  const firstClickable = container.locator("a, button, [role=link]").first();
  await firstClickable.waitFor({ state: "visible", timeout: 15000 });

  await firstClickable.click();

  const heading = page.getByRole("heading", { name: /venue details/i });
  await expect(heading).toBeVisible({ timeout: 10000 });
});
