/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs/promises");
const { chromium } = require("playwright-core");

const artifacts = ".loom/evidence/artifacts/20260512-advanced-analytics-filters";
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const observations = {
  desktop: {},
  mobile: {},
  interactions: {},
  console: [],
  network: [],
};

(async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });

  page.on("console", (message) => {
    observations.console.push({ type: message.type(), text: message.text().slice(0, 500) });
  });
  page.on("response", (response) => {
    const url = response.url();
    if (url.includes("/api/analytics") || url.includes("/api/routing") || url.includes("openfreemap") || url.includes("gbif") || url.includes("weather.gov")) {
      observations.network.push({ url, status: response.status() });
    }
  });

  await page.goto("http://localhost:3012", { waitUntil: "networkidle", timeout: 60000 });
  await page.screenshot({ path: `${artifacts}/desktop-advanced-analytics.png`, fullPage: true });

  observations.desktop.title = await page.locator("h1").first().innerText();
  observations.desktop.groupingHeading = await page.getByRole("heading", { name: "Loaded-sample grouping" }).innerText();
  observations.desktop.caveatsVisible = await page.getByRole("heading", { name: "Caveats" }).isVisible();
  observations.desktop.sourcePostureVisible = await page.getByRole("heading", { name: "Source posture" }).isVisible();
  observations.desktop.partialNotes = await page.locator(".metric-note").filter({ hasText: /loaded records lacked|No GBIF occurrence/ }).allInnerTexts();
  observations.desktop.apiStatus = observations.network.filter((entry) => entry.url.includes("/api/analytics")).map((entry) => entry.status);

  await page.getByLabel("Group loaded records by").selectOption("dataset");
  await page.waitForTimeout(250);
  observations.interactions.datasetGroupingVisible = await page.locator(".card", { hasText: "Loaded-sample grouping" }).innerText();
  await page.screenshot({ path: `${artifacts}/desktop-dataset-grouping.png`, fullPage: true });

  await page.getByLabel("Group loaded records by").selectOption("issues");
  await page.getByLabel("Filter recent loaded records").selectOption("with-issues");
  await page.waitForTimeout(250);
  observations.interactions.issueGroupingVisible = await page.locator(".card", { hasText: "Loaded-sample grouping" }).innerText();
  observations.interactions.filteredTableText = await page.locator(".card", { hasText: "Recent records around the staged point" }).innerText();
  await page.screenshot({ path: `${artifacts}/desktop-issue-filter.png`, fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${artifacts}/mobile-advanced-analytics.png`, fullPage: true });
  observations.mobile.groupingControlVisible = await page.getByLabel("Group loaded records by").isVisible();
  observations.mobile.recentFilterVisible = await page.getByLabel("Filter recent loaded records").isVisible();
  observations.mobile.mapVisible = await page.locator(".map-canvas").isVisible().catch(() => false);

  await browser.close();
  await fs.writeFile(`${artifacts}/browser-observations.json`, `${JSON.stringify(observations, null, 2)}\n`);
})().catch(async (error) => {
  await fs.writeFile(`${artifacts}/browser-error.json`, `${error.stack || error.message}\n`);
  process.exit(1);
});
