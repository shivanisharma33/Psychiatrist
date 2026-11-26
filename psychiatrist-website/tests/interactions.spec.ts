import { test, expect } from "@playwright/test";

const TABS = { name: "Care categories" };

test.describe("navigation & links", () => {
  test("category cards select the matching concerns tab", async ({ page }) => {
    await page.goto("/");
    const tablist = page.getByRole("tablist", TABS);
    await page.locator("#care-womens a").click();
    await expect(tablist.getByRole("tab", { name: "Women's Mental Health" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { name: "Postpartum Mental Health" })).toBeInViewport();
    await page.locator("#care-mental a").click();
    await expect(tablist.getByRole("tab", { name: "Mental Health", exact: true })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("Emotional & Behavioural Health card matches Figma and links to concerns", async ({ page }) => {
    await page.goto("/");
    const card = page.locator("#care-sexual");
    await expect(card.getByRole("heading", { name: "Emotional & Behavioural Health" })).toBeVisible();
    await expect(card).toContainText("Understand your emotions, manage everyday challenges");
    for (const t of [
      "Stress",
      "Anger management",
      "Emotional regulation",
      "Sleep difficulties",
      "Addiction concerns",
      "+2 more",
    ])
      await expect(card.getByText(t, { exact: true })).toBeVisible();
    await expect(card).toContainText("Explore Emotional Well-being");
    await card.getByRole("link").click();
    await expect(page.getByRole("tablist", TABS).getByRole("tab", { name: "Emotional Well-being" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("direct link /#concerns-womens opens that tab", async ({ page }) => {
    await page.goto("/#concerns-womens");
    await expect(page.getByRole("tablist", TABS).getByRole("tab", { name: "Women's Mental Health" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("every link resolves: pages return 200 and in-page targets exist", async ({ page, request }) => {
    await page.goto("/");
    const homeIds = new Set(await page.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id)));
    for (const path of ["/", "/privacy-policy", "/medical-disclaimer", "/terms-of-use", "/accessibility"]) {
      await page.goto(path);
      const hrefs = await page.evaluate(() =>
        [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!),
      );
      for (const href of new Set(hrefs)) {
        if (/^(tel:|https?:)/.test(href)) continue;
        const [p, hash] = href.split("#");
        if (p) expect((await request.get(p)).status(), `${path} → ${href}`).toBe(200);
        // "#concerns-*" select a tab and "#book" opens the Booking Flow; "#main" is per page.
        if (hash && hash !== "main" && hash !== "book" && !hash.startsWith("concerns-")) {
          const onHome = p === "/" || (!p && path === "/");
          if (onHome) expect(homeIds.has(hash), `${path} → ${href}`).toBe(true);
        }
      }
    }
  });

  test("hero no longer contains a form", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("section[aria-labelledby=hero-heading] form")).toHaveCount(0);
  });

  test("Our Care dropdown opens and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const btn = page.getByRole("button", { name: "Our Care" });
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator("header nav ul");
    await expect(menu.getByRole("link")).toHaveText([
      "Mental Health",
      "Emotional & Behavioural Health",
      "Women's Mental Health",
    ]);
    await expect(menu.getByText("Sexual Health")).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  test("scroll-spy marks the current section in the nav", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.getElementById("faqs")!.scrollIntoView({ block: "start" }));
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "FAQs" })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });

  test("legal pages render and link back to home sections", async ({ page }) => {
    for (const [path, title] of [
      ["/privacy-policy", "Privacy Policy"],
      ["/medical-disclaimer", "Medical Disclaimer"],
      ["/terms-of-use", "Terms of Use"],
      ["/accessibility", "Accessibility"],
    ]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page).toHaveTitle(new RegExp(title));
    }
    await page.getByRole("contentinfo").getByRole("link", { name: "FAQs" }).click();
    await expect(page).toHaveURL(/\/#faqs$/);
    await expect(page.getByRole("heading", { name: "Questions Are Always Welcome." })).toBeInViewport();
  });
});

test.describe("motion", () => {
  test("scroll reveal animates content in", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/reveal-ready/);
    const block = page.locator("[data-reveal]").filter({ has: page.locator("#faq-heading") });
    await expect(block).not.toHaveClass(/is-revealed/);
    await block.scrollIntoViewIfNeeded();
    await expect(block).toHaveClass(/is-revealed/);
    await expect(block).toHaveCSS("opacity", "1");
  });

  test("reduced motion disables reveal animations", async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", baseURL });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveClass(/reveal-ready/);
    await expect(page.locator("#faq-heading")).toHaveCSS("opacity", "1");
    await ctx.close();
  });
});

test.describe("dialogs & tools", () => {
  test("professional profile dialog", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "View Professional Profile" }).click();
    const dialog = page.getByRole("dialog", { name: "Dr. Abhinav" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Book a Consultation" })).toBeVisible();
    await dialog.getByRole("button", { name: "Close dialog" }).click();
    await expect(dialog).toBeHidden();
  });

  test("breathing exercise paces breaths and can pause", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Start exercise: Gentle Breathing" }).click();
    const dialog = page.getByRole("dialog", { name: "Gentle Breathing" });
    await dialog.getByRole("button", { name: "Begin" }).click();
    await expect(dialog.getByText("Breathe in…")).toBeVisible();
    await expect(dialog.getByText("Breathe out…")).toBeVisible({ timeout: 6000 });
    await dialog.getByRole("button", { name: "Pause" }).click();
    await expect(dialog.getByText("Paused")).toBeVisible();
  });

  test("grounding exercise steps through 5-4-3-2-1 to completion", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Start exercise: Five-Senses Grounding" }).click();
    const dialog = page.getByRole("dialog", { name: "Five-Senses Grounding" });
    for (let i = 1; i <= 4; i++) {
      await expect(dialog.getByText(`Step ${i} of 5`)).toBeVisible();
      await dialog.getByRole("button", { name: "Next" }).click();
    }
    await dialog.getByRole("button", { name: "Finish" }).click();
    await expect(dialog.getByText("Thank you for taking this moment.")).toBeVisible();
  });

  test("thought reflection keeps notes local and clears them on close", async ({ page }) => {
    await page.goto("/");
    const open = () => page.getByRole("button", { name: "Start exercise: Thought Reflection" }).click();
    await open();
    const dialog = page.getByRole("dialog", { name: "Thought Reflection" });
    const field = dialog.getByLabel("What thought is on your mind right now?");
    await field.fill("private note");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await open();
    await expect(field).toHaveValue("");
  });

  test("muscle relaxation offers a gentle timer", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Start exercise: Muscle Relaxation" }).click();
    const dialog = page.getByRole("dialog", { name: "Muscle Relaxation" });
    await dialog.getByRole("button", { name: "Start 30-second pause" }).click();
    await expect(dialog.getByRole("button", { name: /^\d+s$/ })).toBeDisabled();
  });

  test("map loads only after the user chooses to", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("iframe")).toHaveCount(0);
    await page.getByRole("button", { name: "Load map" }).click();
    await expect(page.locator('iframe[title^="Map showing Ashok Hospital"]')).toHaveCount(1);
  });
});

test.describe("floating contact", () => {
  test("appears after scrolling, shows labels on hover, hides while booking is open", async ({ page }) => {
    await page.goto("/");
    const call = page.locator("a[aria-label^=\"Call the appointment team\"]");
    const dock = page.locator("div.fixed").filter({ has: call });
    // Faded out (and not keyboard-reachable) over the hero.
    await expect(dock).toHaveCSS("opacity", "0");
    await expect(call).toHaveAttribute("tabindex", "-1");
    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect(dock).toHaveCSS("opacity", "1");
    await call.hover();
    await expect(call.getByText("Call +91 99968 42994")).toHaveCSS("opacity", "1");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Book Appointment" }).click();
    await expect(call).toBeHidden();
  });
});
