import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BREAKPOINTS = [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320];

function collectConsole(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("response", (r) => {
    if (r.status() >= 400 && !r.url().includes("/api/")) problems.push(`HTTP ${r.status()} ${r.url()}`);
  });
  return problems;
}

test.describe("landing page", () => {
  test("renders all sections with semantic headings and no console or hydration errors", async ({ page }) => {
    const problems = collectConsole(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15_000 });

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText("A Little Support Can Make a Big Difference.");
    for (const h of [
      "Different Concerns. The Right Place to Start.",
      "Let's Talk About What Matters.",
      "Not Sure Where to Start?",
      "Getting Started Is Simple.",
      "Meet Dr. Abhinav Dhami.",
      "Some Conversations Should Be Easier.",
      "Small Steps for Everyday Wellness.",
      "Questions Are Always Welcome.",
      "Find Care Close to Home.",
      "Your Health Deserves a Conversation.",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
    }
    // Every image must have loaded (no broken assets).
    const broken = await page.evaluate(() =>
      [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
    );
    expect(broken).toEqual([]);
    expect(problems.filter((p) => /hydrat|did not match|pageerror|HTTP/i.test(p) || p.startsWith("error"))).toEqual([]);
  });



  test("SEO metadata, structured data, robots and sitemap", async ({ page, request }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Psychiatrist in Garhshankar/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Dr\. Abhinav/);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    const types = ld["@graph"].map((n: { "@type": string | string[] }) => n["@type"]).flat();
    expect(types).toEqual(expect.arrayContaining(["Hospital", "MedicalClinic", "Physician"]));
    expect(JSON.stringify(ld)).not.toMatch(/aggregateRating|review|hasCredential|openingHours/);





    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    expect(await robots.text()).toContain("Sitemap:");
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    expect(await sitemap.text()).toContain("<urlset");
  });

  test("concern tabs switch content and support arrow keys", async ({ page }) => {
    await page.goto("/");
    const tablist = page.getByRole("tablist", { name: "Care categories" });
    await tablist.getByRole("tab", { name: "Emotional Well-being" }).click();
    await expect(page.getByRole("heading", { name: "Anger Management" })).toBeVisible();
    await expect(tablist.getByRole("tab", { name: "Emotional Well-being" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(tablist.getByRole("tab", { name: "Women's Mental Health" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { name: "Postpartum Mental Health" })).toBeVisible();
  });





  

  test("learn more opens an accessible dialog that closes with Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Learn more about Anxiety" }).click();
    const dialog = page.getByRole("dialog", { name: "Anxiety" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("FAQ accordion toggles aria-expanded", async ({ page }) => {
    await page.goto("/");
    const q = page.getByRole("button", { name: "Where is Ashok Hospital located?" });
    await expect(q).toHaveAttribute("aria-expanded", "false");
    await q.click();
    await expect(q).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("Ashok Hospital is located near Civil Hospital")).toBeVisible();
    await page
      .getByRole("tablist", { name: "FAQ categories" })
      .getByRole("tab", { name: "Women's Mental Health" })
      .click();
    await expect(page.getByRole("button", { name: "Can hormonal changes affect emotional well-being?" })).toBeVisible();
  });

  test("telephone links use the verified numbers", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href="tel:+919996842994"]').first()).toBeAttached();
    await expect(page.locator('a[href="tel:+919814073717"]').first()).toBeAttached();
  });
});

test.describe("appointments API", () => {
  test("rejects invalid payloads with field errors", async ({ request }) => {
    const res = await request.post("/api/appointments", {
      data: { fullName: "", mobile: "123", preferredDate: "2000-01-01", consent: false },
      headers: { "x-forwarded-for": "10.0.0.1" },
    });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(Object.keys(body.fieldErrors)).toEqual(
      expect.arrayContaining(["fullName", "mobile", "preferredDate", "consent"]),
    );
  });

  test("delivers a valid payload and returns a short reference", async ({ request }) => {
    const date = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
    const res = await request.post("/api/appointments", {
      data: {
        fullName: "Asha Kaur",
        mobile: "+91 98765 43210",
        preferredDate: date,
        consent: true,
        careCategory: "mental",
      },
      headers: { "x-forwarded-for": "10.0.0.2" },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject({ ok: true, mode: "live", delivered: true });
    expect(body.reference).toMatch(/^[0-9A-F]{8}$/);
    expect(res.headers()["cache-control"]).toContain("no-store");
  });

  test("rate limits repeated requests", async ({ request }) => {
    let last = 0;
    for (let i = 0; i < 7; i++) {
      const res = await request.post("/api/appointments", {
        data: {},
        headers: { "x-forwarded-for": "10.0.0.3" },
      });
      last = res.status();
    }
    expect(last).toBe(429);
  });

  test("rejects non-JSON bodies", async ({ request }) => {
    const res = await request.post("/api/appointments", {
      data: "name=x",
      headers: { "content-type": "application/x-www-form-urlencoded", "x-forwarded-for": "10.0.0.4" },
    });
    expect(res.status()).toBe(415);
  });
});

test.describe("responsive layout", () => {
  for (const width of BREAKPOINTS) {
    test(`no horizontal overflow and key UI visible at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "networkidle" });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.getByRole("button", { name: "Help Me Find the Right Care" })).toBeVisible();
      await expect(page.locator("#appointment")).toHaveCount(0);
      if (width < 768) {
        await expect(page.getByRole("link", { name: /Call now/ })).toBeVisible();
      }
      if (width < 1280) {
        await page.getByRole("button", { name: "Open menu" }).click();
        await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
      } else {
        await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
      }
    });
  }
});

test.describe("accessibility", () => {
  for (const width of [1440, 390]) {
    test(`axe: no serious or critical violations at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.length} — ${v.nodes[0]?.target}`)).toEqual([]);
    });
  }
});
