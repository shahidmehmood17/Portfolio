import { expect, test } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    // Reproduce writing-extension attributes before React attaches.
    const observer = new MutationObserver(() => {
      if (!document.body) return;
      document.body.setAttribute("data-new-gr-c-s-check-loaded", "14.1175.0");
      document.body.setAttribute("data-gr-ext-installed", "");
      observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
    const metrics = { lcp: 0, cls: 0 };
    Object.assign(window, { metrics });
    for (const type of ["largest-contentful-paint", "layout-shift"])
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (type === "layout-shift") {
            const shift = entry as PerformanceEntry & {
              hadRecentInput: boolean;
              value: number;
            };
            if (!shift.hadRecentInput) metrics.cls += shift.value;
          } else metrics.lcp = entry.startTime;
        }
      }).observe({ type, buffered: true });
  });
});
for (const [width, height] of [
  [1440, 900],
  [820, 1180],
  [390, 844],
]) {
  test("Portfolio at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message.slice(-600)));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 180));
    });
    await page.setViewportSize({ width, height });
    await page.goto("/");
    if (width <= 700) await expect(page.locator(".profileHero")).toBeHidden();
    else
      await expect(page.locator(".profileHero img")).toBeVisible({
        timeout: 45000,
      });
    await page.waitForTimeout(950);
    console.log(
      width,
      await page.evaluate(() => Reflect.get(window, "metrics")),
    );
    await page.screenshot({ path: "checks/home" + width + ".jpg" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /Beyond/i,
    );
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    await expect(page.locator("header")).toHaveAttribute(
      "data-section",
      "Home",
    );
    if (width > 700) {
      const portrait = page.locator(".profileHero img");
      await portrait.evaluate((img: HTMLImageElement) => img.decode());
      const rect = await portrait.boundingBox();
      expect(rect!.width / rect!.height).toBeCloseTo(1122 / 1402, 2);
      await page.mouse.move(
        rect!.x + rect!.width * 0.63,
        rect!.y + rect!.height * 0.32,
      );
      await expect
        .poll(async () => (await portrait.boundingBox())!.x)
        .toBeGreaterThan(rect!.x + 1);
      const temple = page.locator(".temple");
      const opacity = (layer: string) =>
        temple.evaluate(
          (el, pseudo) => getComputedStyle(el, pseudo).opacity,
          layer,
        );
      await expect.poll(() => opacity("::after")).toBe("0.88");
      await page.mouse.move(
        rect!.x + rect!.width * 0.54,
        rect!.y + rect!.height * 0.37,
        { steps: 9 },
      );
      await expect
        .poll(() =>
          temple.evaluate((el) =>
            parseFloat(getComputedStyle(el).getPropertyValue("--mx")),
          ),
        )
        .toBeCloseTo(54, 0);
      await page.screenshot({
        path: "checks/swipe" + width + ".jpg",
        quality: 95,
      });
      if (width === 1440) await expect.poll(() => opacity("::after")).toBe("0");
      await page.mouse.move(10, 10);
      await expect
        .poll(async () => (await portrait.boundingBox())!.x)
        .toBeCloseTo(rect!.x, 1);
      await expect.poll(() => opacity("::after")).toBe("0");
      await page.evaluate(() => window.scrollTo(0, innerHeight * 0.22));
      await expect
        .poll(() =>
          temple.evaluate((el) =>
            Number(getComputedStyle(el, "::before").opacity),
          ),
        )
        .toBeGreaterThan(0.3);
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect.poll(() => opacity("::before")).toBe("0");
    }
    await page.locator("nav button").click();
    await page.keyboard.press("Escape");
    await expect(page.locator("nav button")).toBeFocused();
    await page.locator("nav button").click();
    await page
      .getByRole("link", { name: /02About|02 About/i })
      .or(page.locator("#items a").nth(1))
      .first()
      .click();
    await expect(page.locator("#about")).toBeInViewport({ ratio: 0.35 });
    await page.waitForTimeout(1100);
    await expect(page.locator(".portrait img")).toHaveAttribute(
      "src",
      /shahid/,
    );
    await page.screenshot({ path: "checks/about" + width + ".jpg" });
    const quote = page.locator(".manifesto");
    await quote.evaluate((el) =>
      window.scrollTo(
        0,
        el.getBoundingClientRect().top + window.scrollY + innerHeight * 1.24,
      ),
    );
    await expect(quote.locator(".punch path")).toHaveCSS(
      "stroke-dashoffset",
      "0px",
    );
    await page.screenshot({ path: "checks/motto" + width + ".jpg" });
    await quote.evaluate((el) =>
      window.scrollTo(
        0,
        el.getBoundingClientRect().top + scrollY + innerHeight * 2.88,
      ),
    );
    await expect(quote.locator(".legend")).toBeVisible();
    await expect(quote.locator(".legend path")).toHaveCSS(
      "stroke-dashoffset",
      "0px",
    );
    await page.screenshot({ path: "checks/finale" + width + ".jpg" });
    await page.locator("nav button").click();
    await page.locator("#items a").nth(2).click();
    await expect(page.locator("article").first()).toBeInViewport({
      ratio: 0.8,
    });
    await page.waitForTimeout(1100);
    await page.screenshot({ path: "checks/work" + width + ".jpg" });
    await expect(page.locator("article a")).toHaveCount(7);
    const rows = page.locator(".selected .workRow");
    const positions = () =>
      rows.evaluateAll((elements) => elements.map((el) => el.scrollLeft));
    const [a, b] = await positions();
    await page.evaluate(() => scrollBy(0, innerHeight * 0.32));
    await expect
      .poll(async () => {
        const [x, y] = await positions();
        return x > a && y < b;
      })
      .toBeTruthy();
    await page.locator("#work").evaluate((el) => el.scrollIntoView());
    await page.waitForTimeout(850);
    await page.locator('article a[href="/work/skyroute"]').click();
    await expect(page).toHaveURL(/work\/skyroute/);
    await expect(page.locator("h1")).toHaveText("SKYROUTE");
    const settle = () =>
      page.evaluate(async () => {
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => resolve()),
        );
        await Reflect.get(document, "activeViewTransition")?.finished;
      });
    await settle();
    await page.goBack();
    await settle();
    await expect(page.locator("#work")).toBeInViewport();
    if (width === 1440) {
      await page.goForward();
      await settle();
      await expect(page.locator("h1")).toHaveText("SKYROUTE");
      await page.goBack();
      await settle();
      await expect(page.locator("#work")).toBeInViewport();
    }
    // History traversal can leave a native transition snapshot above the page.
    await page.evaluate(async () => {
      const transition = Reflect.get(document, "activeViewTransition");
      if (transition) await transition.finished;
    });
    await page
      .locator(".cogito")
      .evaluate((el) =>
        window.scrollTo(
          0,
          el.getBoundingClientRect().top + scrollY + innerHeight * 2.28,
        ),
      );
    await expect(page.locator(".cogito span").last()).toHaveCSS("opacity", "1");
    await page.screenshot({ path: "checks/cogito" + width + ".jpg" });
    await page.locator("summary").first().click();
    await expect(page.locator("details p").first()).toBeVisible();
    await page.locator("#book").scrollIntoViewIfNeeded();
    await expect(page.locator("#book .live canvas")).toBeVisible();
    await page.waitForTimeout(650);
    await page.screenshot({ path: "checks/book" + width + ".jpg" });
    await page.locator("#book a").click();
    await expect(page).toHaveURL(/\/book$/);
    await expect(page.locator("h1")).toHaveText("Fictional Life");
    await page.waitForTimeout(600);
    expect(errors).toEqual([]);
  });
}
test("Reduced motion and direct access", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".temple")).toBeHidden();
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".mock img")).toHaveAttribute(
    "src",
    /fictional-life/,
  );
  await page.goto("/vision");
  await expect(page.locator("h1")).toHaveText("About.");
  await expect(page.locator(".lifeStep")).toHaveCount(3);
  for (const name of ["school", "graduation"])
    await expect(page.locator("." + name + " img")).toHaveAttribute(
      "src",
      new RegExp(name + "\\.png"),
    );
  await page.goto("/projects");
  await expect(page.locator(".archive article")).toHaveCount(7);
  for (const slug of [
    "securebank",
    "skyroute",
    "motionlab",
    "suv-music",
    "golden-porsche",
    "matrix-solver",
    "villa-horizon",
  ]) {
    const res = await page.goto("/work/" + slug);
    expect(res?.ok()).toBeTruthy();
    await expect(page.locator("footer a")).toHaveCount(3);
  }
});
test("Static HTML", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.locator(".plain a")).toHaveCount(8);
  await expect(page.locator("article a")).toHaveCount(7);
  await expect(page.locator("#contact a").first()).toHaveAttribute(
    "href",
    /linkedin/,
  );
});

test("No WebGL on a compact display", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type.startsWith("webgl")
          ? null
          : Reflect.apply(get, this, [type, ...args]);
      },
    });
  });
  await page.goto("/");
  await page.locator("nav button").click();
  await expect(page.locator("#items")).toBeVisible();
  await expect(page.locator(".profileHero img")).toBeHidden();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(await page.evaluate(() => document.body.scrollWidth)).toBe(360);
});

test("Touch phone has a text hero and a stable book", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/");
  await expect(page.locator(".profileHero")).toBeHidden();
  await expect(page.locator(".byline")).toBeInViewport();
  await page.locator("#book").scrollIntoViewIfNeeded();
  await expect(page.locator(".mock img")).toBeVisible();
  await expect(page.locator(".stage canvas")).toHaveCount(0);
  await page.locator("#book").evaluate((el) => el.scrollIntoView());
  await page
    .locator(".mock img")
    .evaluate((el: HTMLImageElement) => el.decode());
  const rect = await page.locator(".mock").boundingBox();
  expect(Math.abs(rect!.x + rect!.width / 2 - 195)).toBeLessThan(15);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "checks/touch-book.jpg" });
  await page.close();
});
