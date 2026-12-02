import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

/** Collects uncaught page errors and console errors while a test runs. */
const trackErrors = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  return errors;
};

const bodyBackground = async (page: Page) =>
  await page
    .locator("body")
    .evaluate((body) => getComputedStyle(body).backgroundColor);

/** Reads a CSS custom property from <html>, for example a palette color. */
const cssVariable = async (page: Page, name: string) =>
  await page
    .locator("html")
    .evaluate(
      (html, variable) =>
        getComputedStyle(html).getPropertyValue(variable).trim(),
      name
    );

test("home page renders with the brand fonts", async ({ page }) => {
  const errors = trackErrors(page);

  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Shipstarter for TanStack Start Core Demo");
  const heading = page.getByRole("heading", {
    level: 1,
    name: "Shipstarter",
    exact: true,
  });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveCSS("font-family", /Space Grotesk Variable/u);
  await expect(page.locator("body")).toHaveCSS(
    "font-family",
    /Geist Variable/u
  );
  await expect(page.getByText("Hello, shipstarter!")).toBeVisible();
  expect(errors).toStrictEqual([]);
});

test("API demo sends the typed name to the API", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await expect(page.getByText("Hello, shipstarter!")).toBeVisible();

  await page.getByRole("link", { name: "Try the API" }).click();
  await expect(page).toHaveURL(/#api-demo$/u);

  await page.getByLabel("Name").fill("Grace");
  const [response] = await Promise.all([
    page.waitForResponse("**/api/rpc/hello"),
    page.getByRole("button", { name: "Send" }).click(),
  ]);

  expect(response.status()).toBe(200);
  await expect(page.getByText("Hello, Grace!")).toBeVisible();
  expect(errors).toStrictEqual([]);
});

test("API demo shows the validation error for an empty name", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByText("Hello, shipstarter!")).toBeVisible();

  await page.getByLabel("Name").fill("");
  const [response] = await Promise.all([
    page.waitForResponse("**/api/rpc/hello"),
    page.getByRole("button", { name: "Send" }).click(),
  ]);

  expect(response.status()).toBe(400);
  await expect(page.getByText("The API rejected that name.")).toBeVisible();
});

test("color mode follows the system by default", async ({ page }) => {
  const html = page.locator("html");
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  await expect(page.getByRole("button", { name: "System" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(html).toContainClass("light");
  const lightToken = await cssVariable(page, "--color-mist-50");
  expect(lightToken).not.toBe("");
  await expect(html).toHaveCSS("--background", lightToken);
  const light = await bodyBackground(page);

  await page.emulateMedia({ colorScheme: "dark" });
  await expect(html).toContainClass("dark");
  const darkToken = await cssVariable(page, "--color-mist-950");
  expect(darkToken).not.toBe("");
  await expect(html).toHaveCSS("--background", darkToken);

  expect(light).not.toBe("rgba(0, 0, 0, 0)");
  expect(await bodyBackground(page)).not.toBe(light);
});

test("a chosen color mode wins over the system and survives a reload", async ({
  page,
}) => {
  const html = page.locator("html");
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(html).toContainClass("light");
  const light = await bodyBackground(page);

  await page.getByRole("button", { name: "Dark" }).click();
  await expect(html).toContainClass("dark");
  expect(await bodyBackground(page)).not.toBe(light);

  await page.reload();
  await expect(html).toContainClass("dark");
  await expect(page.getByRole("button", { name: "Dark" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );

  await page.getByRole("button", { name: "System" }).click();
  await expect(html).toContainClass("light");
  expect(await bodyBackground(page)).toBe(light);
});

test("API answers over plain HTTP", async ({ request }) => {
  const hello = await request.post("/api/rpc/hello", {
    data: { json: { name: "Grace" } },
  });
  expect(hello.status()).toBe(200);
  expect(await hello.json()).toMatchObject({
    json: { message: "Hello, Grace!" },
  });

  const invalid = await request.post("/api/rpc/hello", {
    data: { json: { name: "" } },
  });
  expect(invalid.status()).toBe(400);

  const health = await request.get("/api/rpc/health");
  expect(health.status()).toBe(200);
  expect(await health.json()).toStrictEqual({ json: { status: "ok" } });
});

test("unknown pages and procedures answer 404", async ({ page, request }) => {
  const pageResponse = await page.goto("/does-not-exist");
  expect(pageResponse?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" })
  ).toBeVisible();

  const apiResponse = await request.post("/api/rpc/does-not-exist");
  expect(apiResponse.status()).toBe(404);
});
