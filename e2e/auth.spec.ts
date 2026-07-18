import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("enforces the configured or fail-closed authentication boundary", async ({
  page,
}) => {
  await page.goto("/");

  if (page.url().includes("/sign-in")) {
    await expect(
      page.getByRole("heading", { name: /sign in/i }).first(),
    ).toBeVisible();
    return;
  }

  await expect(
    page.getByRole("heading", {
      name: "Authentication is not configured",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY"),
  ).toBeVisible();
  await expect(
    page.getByText("CLERK_SECRET_KEY", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("CLERK_ENCRYPTION_KEY", { exact: true }),
  ).toBeVisible();

  const accessibilityScan = await new AxeBuilder({ page }).analyze();
  const blockingViolations = accessibilityScan.violations.filter(
    (violation) =>
      violation.impact === "serious" || violation.impact === "critical",
  );
  expect(blockingViolations).toEqual([]);

  const healthResponse = await page.request.get("/api/health");
  expect(healthResponse.ok()).toBe(true);
});

test("renders the Clerk account registration flow", async ({ page }) => {
  await page.goto("/sign-up");

  if (
    await page
      .getByRole("heading", { name: "Authentication is not configured" })
      .isVisible()
  ) {
    return;
  }

  await expect(page).toHaveURL(/\/sign-up/);
  await expect(
    page.getByRole("heading", { name: /create.*account|sign up/i }).first(),
  ).toBeVisible();
});
