const { chromium } = require("@playwright/test");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [662, 792],
      [1024, 768],
      [1280, 600],
      [1366, 768],
      [1440, 900],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto("http://localhost:3000");
      await page.waitForFunction(
        () => document.documentElement.dataset.portfolioReady === "true",
      );
      await page.evaluate(() => document.fonts.ready);
      await page.locator("#cap-ai").click();
      await page.waitForTimeout(200);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
      );
      const dash = page.locator(".ai-dashboard");
      assert.equal(await dash.locator(".ab-root>div.grid>section").count(), 4);
      assert.ok(
        await dash
          .locator("svg[role=img]")
          .evaluateAll((s) =>
            s.every(
              (e) =>
                e.getBoundingClientRect().width > 70 &&
                !e.innerHTML.includes("NaN"),
            ),
          ),
      );
      if (width >= 1280)
        assert.ok(
          await page
            .locator("#connected")
            .evaluate(
              (e) => e.getBoundingClientRect().height <= innerHeight + 1,
            ),
          `${width}: AI section must fit`,
        );
      await page.getByRole("button", { name: "RAG", exact: true }).click();
      assert.equal(
        await page
          .getByRole("button", { name: "RAG", exact: true })
          .getAttribute("aria-pressed"),
        "true",
      );
      await page.getByRole("tab", { name: "Model A", exact: true }).focus();
      await page.keyboard.press("ArrowRight");
      assert.equal(
        await page
          .getByRole("tab", { name: "Model B", exact: true })
          .getAttribute("aria-selected"),
        "true",
      );
      const tech = page.locator("#technologies");
      assert.ok(
        await tech.evaluate(
          (e) => e.getBoundingClientRect().height <= innerHeight + 1,
        ),
        `${width}: toolkit must fit`,
      );
      assert.ok(
        await tech
          .locator(".technology-name")
          .evaluate(
            (e) => parseFloat(getComputedStyle(e).fontSize) <= e.clientHeight,
          ),
      );
      assert.deepEqual(errors, []);
      console.log(
        `${width}x${height}: charts, workload, keyboard, no overflow and section fit PASS`,
      );
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
