const { chromium } = require("@playwright/test");
const assert = require("node:assert/strict");
const routes = [
  "",
  "work",
  "expertise",
  "studio",
  "contact",
  "project-schedio",
  "project-safequote",
  "project-hrms",
  "project-frontier",
  "project-school",
];
const sizes = [
  [320, 568],
  [390, 844],
  [662, 792],
  [768, 1024],
  [1024, 768],
  [1280, 600],
  [1440, 900],
];
(async () => {
  const browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || "chrome",
    headless: true,
    args: process.env.CI ? ["--disable-gpu"] : [],
  });
  try {
    for (const [width, height] of process.env.MOTION_ONLY ? [] : sizes) {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript(() =>
        sessionStorage.setItem("connectivo-grid-v3", "1"),
      );
      for (const route of routes) {
        await page.goto(
          (process.env.BASE_URL || "http://localhost:3000") + "/" + route,
        );
        await page.waitForFunction(
          () => document.documentElement.dataset.portfolioReady === "true",
        );
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(1500);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth + 1,
          ),
          false,
          `${width}: /${route} overflows`,
        );
        if (!route) {
          assert.ok(
            await page
              .locator(".hero-actions")
              .evaluate(
                (e) => e.getBoundingClientRect().bottom <= innerHeight + 1,
              ),
            `${width}: hero CTA clipped`,
          );
          const fits = await page.locator("#pricing").evaluate((section) => {
            const end = section.getBoundingClientRect().bottom;
            return [...section.querySelectorAll(".pricing-select-btn")].every(
              (b) => b.getBoundingClientRect().bottom <= end,
            );
          });
          assert.ok(fits, `${width}: pricing controls clipped by section`);
          const sprint = page.locator("[data-pricing-mode=sprint]");
          await sprint.scrollIntoViewIfNeeded();
          await sprint.focus();
          await page.keyboard.press("Enter");
          await page.waitForFunction(() =>
            [...document.querySelectorAll("[data-price-unit]")].every(
              (e) => e.textContent === "/sprint",
            ),
          );
          assert.equal(await sprint.getAttribute("aria-pressed"), "true");
          const basic = page.locator("[data-select-plan=basic]");
          await basic.scrollIntoViewIfNeeded();
          await basic.focus();
          await page.keyboard.press("Space");
          assert.equal(await basic.getAttribute("aria-pressed"), "true");
          assert.equal(
            await page
              .locator("[data-select-plan=premium]")
              .getAttribute("aria-pressed"),
            "false",
          );
        }
      }
      assert.deepEqual(errors, [], `${width}: JavaScript errors`);
      console.log(
        `${width}x${height}: 10 routes, overflow, hero CTA, pricing reachability and keyboard controls PASS`,
      );
      await page.close();
    }
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.addInitScript(() =>
      sessionStorage.setItem("connectivo-grid-v3", "1"),
    );
    await page.goto((process.env.BASE_URL || "http://localhost:3000") + "/");
    await page.waitForFunction(
      () => document.documentElement.dataset.portfolioReady === "true",
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1500);
    const locate = async (id) => {
      await page.locator(id).evaluate((e) => {
        const layer = e.closest(".page-stack-layer");
        const siblings = [...layer.parentElement.children];
        scrollTo({
          top: siblings
            .slice(0, siblings.indexOf(layer))
            .reduce((sum, item) => sum + item.offsetHeight, 0),
          behavior: "instant",
        });
      });
      await page.waitForTimeout(400);
    };
    for (let i = 0; i < 2; i++) {
      await locate("#technologies");
      const track = page.locator(".technology-track");
      const before = await track.evaluate((e) => e.style.transform);
      await page.waitForTimeout(600);
      assert.notEqual(
        await track.evaluate((e) => e.style.transform),
        before,
        "Toolkit must resume on return",
      );
      await locate("#pricing");
      assert.equal(
        await page
          .locator("#technologies")
          .evaluate((e) => e.closest("[data-stack-surface]").inert),
        true,
      );
    }
    console.log("Toolkit resumes after covered/uncovered scrolling PASS");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
