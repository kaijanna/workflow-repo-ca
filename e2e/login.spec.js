import { test, expect } from "@playwright/test";

const EMAIL = process.env.E2E_EMAIL;
const PASSWORD = process.env.E2E_PASSWORD;

test.beforeEach(async ({ page, baseURL }) => {
  await page.goto(baseURL);
  await page.evaluate(() => localStorage.clear());
});

test("user can log in with valid credentials", async ({ page, baseURL }) => {
  await page.goto(baseURL);
  await page.getByRole("link", { name: /login/i }).click();

  await page.getByPlaceholder("Email").fill(EMAIL);
  await page.getByPlaceholder("Password").fill(PASSWORD);
  await page.getByRole("button", { name: /login/i }).click();

  await page.waitForURL(/\/(index\.html)?$/);

  await expect
    .poll(
      async () =>
        await page.evaluate(() => {
          try {
            const u = JSON.parse(localStorage.getItem("user") || "null");
            return u && u.name ? "has-user" : "no-user";
          } catch {
            return "no-user";
          }
        }),
      { timeout: 10_000 }
    )
    .toBe("has-user");

  const menu = page.locator("#menu-container");

  const logoutCandidate = page.locator(
    "role=link[name=/logout/i], role=button[name=/logout/i], text=/logout/i"
  );

  try {
    await expect(logoutCandidate).toBeVisible({ timeout: 5_000 });
  } catch {
    await expect(menu).not.toContainText(/login/i, { timeout: 5_000 });
  }
});
