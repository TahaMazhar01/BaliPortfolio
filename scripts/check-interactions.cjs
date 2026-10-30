const { chromium } = require("@playwright/test");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: process.env.CI ? ["--disable-gpu"] : [],
  });
  for (const width of [390, 1440]) {
    const p = await b.newPage({ viewport: { width, height: 844 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() =>
      sessionStorage.setItem("connectivo-grid-v3", "1"),
    );
    await p.goto("http://localhost:3000/");
    await p.waitForFunction(
      () => document.documentElement.dataset.portfolioReady === "true",
    );
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1500);
    const locate = async (s) => {
      await p.locator(s).evaluate((e) => {
        const layer = e.closest(".page-stack-layer");
        const siblings = [...layer.parentElement.children];
        scrollTo({
          top: siblings
            .slice(0, siblings.indexOf(layer))
            .reduce((sum, item) => sum + item.offsetHeight, 0),
          behavior: "instant",
        });
      });
      await p.waitForTimeout(350);
    };
    await locate("#connected");
    await p.locator("#cap-app").click();
    let track = p.locator(".app-gallery-track"),
      before = await track.evaluate((e) => getComputedStyle(e).transform);
    await p.waitForTimeout(350);
    assert.notEqual(
      await track.evaluate((e) => getComputedStyle(e).transform),
      before,
    );
    await p.locator("#cap-ai").click();
    for (const mode of ["Automation", "RAG", "Voice"]) {
      const button = p.getByRole("button", { name: mode, exact: true });
      await button.click();
      assert.equal(await button.getAttribute("aria-pressed"), "true");
    }
    const model = p.getByRole("tab", { name: "Model B", exact: true });
    await model.click();
    assert.equal(await model.getAttribute("aria-selected"), "true");
    await locate("#technologies");
    await p.mouse.move(0, 0);
    await p.waitForTimeout(2700);
    const marquee = p.locator(".technology-track");
    const marqueeBefore = await marquee.evaluate((e) => e.style.transform);
    await p.waitForTimeout(700);
    assert.notEqual(
      await marquee.evaluate((e) => e.style.transform),
      marqueeBefore,
    );
    await p.goto("http://localhost:3000/work.html");
    await p.waitForFunction(
      () => document.documentElement.dataset.portfolioReady === "true",
    );
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1500);
    assert.equal(new URL(p.url()).pathname, "/work");
    before = await p
      .locator(".tilted-tile")
      .first()
      .evaluate((e) => getComputedStyle(e).transform);
    await p.waitForTimeout(400);
    assert.notEqual(
      await p
        .locator(".tilted-tile")
        .first()
        .evaluate((e) => getComputedStyle(e).transform),
      before,
    );
    await p.goto("http://localhost:3000/");
    await p.waitForFunction(
      () => document.documentElement.dataset.portfolioReady === "true",
    );
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1500);
    assert.equal(await p.locator(".technology-track").count(), 1);
    assert.equal(await p.locator(".stream-perspective").count(), 1);
    assert.equal(errors.length, 0, errors.join("\n"));
    console.log(
      width,
      "animations, AI modes, redirects, return navigation PASS",
    );
    await p.close();
  }
  await b.close();
})();
