import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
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
    await expect(page.locator("nav a")).toHaveText(["Home", "Work", "About"]);
    await page.locator(".explore").click();
    await expect(page.locator("#about")).toBeInViewport({ ratio: 0.35 });
    await page.waitForTimeout(1100);
    await expect(page.locator(".portrait img")).toHaveAttribute(
      "src",
      /shahid-about\.png/,
    );
    await page.screenshot({ path: "checks/about" + width + ".jpg" });
    const quote = page.locator(".manifesto");
    const phrases = quote.locator("blockquote span");
    await expect(phrases).toHaveText(["I built", "what I wish", "existed."]);
    async function scrollQuote(fraction: number) {
      await quote.evaluate((el, progress) => {
        const box = el.getBoundingClientRect();
        scrollTo(0, scrollY + box.top + progress * (box.height - innerHeight));
      }, fraction);
    }
    await scrollQuote(0.04);
    await expect(phrases.first()).toHaveCSS("opacity", "1");
    await expect(phrases.last()).toHaveCSS("opacity", "0");
    await scrollQuote(0.32);
    await expect
      .poll(() =>
        phrases.nth(1).evaluate((el) => Number(getComputedStyle(el).opacity)),
      )
      .toBeGreaterThan(0.95);
    await expect(phrases.last()).toHaveCSS("opacity", "0");
    await scrollQuote(0.92);
    await expect(phrases.last()).toHaveCSS("opacity", "1");
    await expect(phrases.last()).toBeInViewport({ ratio: 1 });
    await page.screenshot({ path: "checks/finale" + width + ".jpg" });
    await scrollQuote(0.04);
    await expect(phrases.last()).toHaveCSS("opacity", "0");
    await expect(phrases.first()).toHaveCSS("opacity", "1");
    await page.locator("#work").evaluate((el) => el.scrollIntoView());
    await page.mouse.move(5, 5);
    await page.waitForTimeout(700);
    await page.screenshot({ path: "checks/work" + width + ".jpg" });
    await expect(
      page.locator(".gallery .deckSet[aria-hidden=false] article"),
    ).toHaveCount(7);
    const tracks = page.locator(".gallery .deckTrack");
    await expect(tracks.first()).toHaveCSS("animation-direction", "normal");
    await expect(tracks.last()).toHaveCSS("animation-direction", "reverse");
    await page.getByLabel("Pause projects").click();
    const link = page.locator('article a[href="/work/skyroute"]').first();
    await link.focus();
    await page.keyboard.press("Enter");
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
          el.getBoundingClientRect().top +
            scrollY +
            (el.getBoundingClientRect().height - innerHeight) * 0.97,
        ),
      );
    await expect(page.locator(".cogito span").last()).toHaveCSS("opacity", "1");
    await page.screenshot({ path: "checks/cogito" + width + ".jpg" });
    await expect(page.locator(".cube").last()).toBeInViewport();
    await page.locator("summary").first().click();
    await expect(page.locator("details p").first()).toBeVisible();
    await page.locator("#book").scrollIntoViewIfNeeded();
    if (width > 700)
      await expect(page.locator("#book .live canvas")).toBeVisible();
    else await expect(page.locator("#book canvas")).toHaveCount(0);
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
  await expect(page.locator(".quoteStage span").last()).toHaveCSS(
    "opacity",
    "1",
  );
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
  await expect(
    page.locator(".archive .deckSet[aria-hidden=false] article"),
  ).toHaveCount(4);
  await expect(page.locator(".lab a")).toHaveCount(3);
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
  await expect(page.locator("nav a")).toHaveCount(3);
  await expect(
    page.locator(".deckSet[aria-hidden=false] article a"),
  ).toHaveCount(7);
  await expect(page.locator("#contact a").first()).toHaveAttribute(
    "href",
    /mailto:/,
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
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.click();
  await expect(page.locator("nav")).toBeVisible();
  await expect(page.locator("nav")).toHaveCSS("opacity", "1");
  await expect(page.locator(".menuToggle span").nth(1)).toHaveCSS(
    "opacity",
    "0",
  );
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator(".profileHero img")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(await page.evaluate(() => document.body.scrollWidth)).toBe(360);
});

test("Touch phone has a static hero portrait and a stable book", async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/");
  const photo = page.locator(".profileHero img");
  await expect(photo).toBeInViewport();
  await photo.evaluate((img: HTMLImageElement) => img.decode());
  const start = await photo.boundingBox();
  expect(start!.width).toBeGreaterThan(275);
  await page.touchscreen.tap(240, 520);
  await page.evaluate(() => scrollTo(0, 120));
  await page.waitForTimeout(600);
  await expect(page.locator(".temple")).toBeHidden();
  await expect(page.locator(".profileLayers")).toHaveCSS("transform", "none");
  expect((await photo.boundingBox())!.x).toBe(start!.x);
  await page.evaluate(() => scrollTo(0, 0));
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
  expect(rect!.width).toBeGreaterThan(120);
  await expect(page.locator(".mock")).toHaveCSS("transform", "none");
  await page.screenshot({ path: "checks/touch-book.jpg" });
  const summary = page.locator("summary").first();
  await summary.scrollIntoViewIfNeeded();
  for (let i = 0; i < 4; i++) {
    await summary.tap();
    await expect(summary).toHaveCSS("transform", "none");
    await expect(page.locator("details p").first()).toBeVisible({
      visible: i % 2 === 0,
    });
  }

  await page.close();
});

test("Presentation reel and keyboard preview", async ({ page }) => {
  await page.goto("/#presentations");
  const track = page.locator("#presentations .deckTrack").first();
  await expect(page.locator("#presentations .deckTrack").last()).toHaveCSS(
    "animation-direction",
    "reverse",
  );
  await expect(track).toHaveCSS("animation-play-state", "running");
  await page.getByRole("button", { name: "Pause presentations" }).click();
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await page.locator("#presentations .deckSet button").first().focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog img")).toHaveAttribute(
    "src",
    "/slides/hubble-2.webp",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toBeHidden();
  await page.getByRole("button", { name: "Play presentations" }).click();
  await expect(track).toHaveCSS("animation-play-state", "running");
});

test("Typing resets on refresh and greetings update the globe", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const title = page.locator(".typeTitle");
  await expect(title).toContainText("Beyond");
  await expect(title).toContainText("Legendary", { timeout: 16000 });
  const right = await title
    .locator("em")
    .evaluate((el) => el.getBoundingClientRect().right);
  expect(right).toBeLessThan(390);
  await page.screenshot({ path: "checks/typing.jpg" });
  await page.reload();
  await expect(title).toContainText("Beyond");
  await expect(page.locator("#contact footer a").first()).toHaveAttribute(
    "href",
    "mailto:shahidmehmood2386@gmail.com",
  );
  await page.goto("/projects");
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.waitForTimeout(650);
    await page
      .locator(".helloLab")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(450);
    await page.screenshot({ path: "checks/globe" + width + ".jpg" });
    const input = page.getByLabel("Greeting", { exact: true });
    await input.fill("Hello Shahid!");
    await input.press("Enter");
    await expect(page.locator(".planet output")).toHaveText("Hello Shahid!");
    await expect(
      page
        .locator(".editor")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).resolves.toBe(true);
    await page.getByRole("button", { name: /Reset/ }).click();
    await expect(input).toHaveValue("Hello World");
  }
  await page.goto("/vision");
  await expect(page.locator(".socials a").first()).toHaveAttribute(
    "href",
    "mailto:shahidmehmood2386@gmail.com",
  );
});

test("Résumé, credentials and primary actions", async ({ page }) => {
  await page.goto("/");
  const cta = page.getByRole("link", { name: "Explore My Work" });
  await expect(cta).toHaveAttribute("href", "/projects");
  await page.goto("/vision");
  const resume = page.getByRole("link", { name: /Download résumé/ });
  await expect(resume).toHaveAttribute("download", "");
  const response = await page.request.get(
    (await resume.getAttribute("href")) ?? "",
  );
  expect(response.headers()["content-type"]).toContain("application/pdf");
  const download = page.waitForEvent("download");
  await resume.click();
  const downloaded = await readFile(await (await download).path());
  expect(
    downloaded.equals(await readFile("public/shahid-mehmood-resume.pdf")),
  ).toBe(true);
  await expect(page.locator(".credentials a")).toHaveCount(6);
  await expect(page.locator(".credentials a").first()).toHaveAccessibleName(
    /Gemini Certified Student.*Google for Education/,
  );
  await expect(page.locator(".socials a").last()).toHaveAttribute(
    "href",
    "https://www.instagram.com/its_the_shadowz/",
  );
});

test("Full portrait, certificate rows and contact draft", async ({ page }) => {
  await page.goto("/");
  const portrait = page.locator("#about .portrait img");
  await portrait.scrollIntoViewIfNeeded();
  await expect
    .poll(() => portrait.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBe(1254);
  await expect(page.locator("#about .lead + p span").last()).toHaveCSS(
    "opacity",
    "1",
  );
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const intro = page.locator("#about");
    await intro.evaluate((el) => el.scrollIntoView());
    const lead = await intro.locator(".lead").boundingBox();
    const journey = intro.getByRole("link", { name: /My journey/ });
    await expect(journey).toHaveCSS("position", "static");
    const button = await journey.boundingBox();
    expect(button!.y).toBeGreaterThan(lead!.y + lead!.height);
    await page
      .locator(".quality")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(550);
    await page.screenshot({ path: "checks/quality" + width + ".jpg" });
    const tape = page.locator(".certificateTape");
    await tape.evaluate((el) => el.scrollIntoView());
    await expect(tape.locator(".deckWindow:visible")).toHaveCount(
      width === 390 ? 2 : 1,
    );
    await expect(tape.getByRole("link")).toHaveCount(6);
    await tape.getByLabel("Pause certificates").click();
    await expect(tape.locator(".deckTrack").first()).toHaveCSS(
      "animation-play-state",
      "paused",
    );
    await page.waitForTimeout(500);
    await page.screenshot({ path: "checks/certificates" + width + ".jpg" });
    await tape.getByLabel("Play certificates").click();
  }
  await page.getByLabel("Open menu").click();
  await page.locator("nav").getByText("About").click();
  await expect(page.locator(".portrait img")).toHaveAttribute(
    "src",
    "/images/shahid-about.png",
  );
  const form = page.locator(".contactForm");
  await form.scrollIntoViewIfNeeded();
  await expect(form).toHaveJSProperty("tagName", "FORM");
  await page.screenshot({ path: "checks/connect390.jpg" });
  await form.getByLabel("Name").fill("Sam");
  await form.getByLabel("Description").fill("Design & development");
  await form.getByLabel("Email").fill("invalid");
  expect(await form.evaluate((el: HTMLFormElement) => el.checkValidity())).toBe(
    false,
  );
  await form.getByLabel("Email").fill("sam@example.com");
  expect(await form.evaluate((el: HTMLFormElement) => el.checkValidity())).toBe(
    true,
  );
});
