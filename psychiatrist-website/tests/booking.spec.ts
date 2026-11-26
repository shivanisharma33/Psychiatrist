import { test, expect, type Page, type Locator } from "@playwright/test";

/** Opens the Booking Flow from the hero "Book a Consultation" button. */
async function openFlow(page: Page) {
  await page.goto("/");
  await page
    .locator("section[aria-labelledby=hero-heading]")
    .getByRole("link", { name: "Book a Consultation" })
    .click();
  const flow = page.locator("dialog[open]");
  await expect(flow.getByRole("heading", { name: "Let's Find the Right Care for You." })).toBeVisible();
  return flow;
}

const cont = (flow: Locator) => flow.getByRole("button", { name: "Continue", exact: true }).click();

/** First selectable date (today or later) in the visible month, else next month. */
async function pickDate(flow: Locator) {
  const enabled = flow.locator("[role=gridcell]:not([disabled])");
  if ((await enabled.count()) === 0) await flow.getByRole("button", { name: "Next month" }).click();
  await enabled.last().click();
}

async function walkToContact(flow: Locator) {
  await flow.getByRole("button", { name: "Get Started" }).click();
  await expect(flow.getByText("Step 1 of 8")).toBeVisible();
  await flow.getByRole("radio", { name: /Myself/ }).click();
  await cont(flow);
  await flow.getByRole("radio", { name: /first consultation/ }).click();
  await cont(flow);
  await expect(flow.getByText("Step 3 of 8")).toBeVisible();
  await flow
    .getByRole("radio", { name: /^C? ?Mental Health/ })
    .first()
    .click();
  await flow.getByRole("button", { name: "Anxiety" }).click();
  await cont(flow);
  await flow.getByRole("radio", { name: /Visit Ashok Hospital/ }).click();
  await cont(flow);
  await pickDate(flow);
  await cont(flow);
  await flow.getByRole("radio", { name: /Morning/ }).click();
  await cont(flow);
  await expect(flow.getByRole("heading", { name: "Almost There." })).toBeVisible();
}

test.describe("booking flow", () => {
  test("every booking CTA opens the flow; preview button too", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Book Appointment" }).click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    await page.getByRole("button", { name: "Close booking" }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await page.getByRole("button", { name: "Open the booking flow" }).click();
    await expect(page.locator("dialog[open]").getByText("Let's Find the Right Care for You.")).toBeVisible();
  });

  test("required steps block Continue with a message", async ({ page }) => {
    const flow = await openFlow(page);
    await flow.getByRole("button", { name: "Get Started" }).click();
    await cont(flow);
    await expect(flow.getByRole("alert")).toHaveText(/Please choose who you are booking for/);
  });

  test("family option shows the consent note; letter keys select options", async ({ page }) => {
    const flow = await openFlow(page);
    await flow.getByRole("button", { name: "Get Started" }).click();
    await page.keyboard.press("b");
    await expect(flow.getByRole("radio", { name: /A family member/ })).toHaveAttribute("aria-checked", "true");
    await expect(flow.getByText(/Please make sure they know about and agree/)).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(flow.getByText("Step 2 of 8")).toBeVisible();
  });

  test("online consultation is disabled; area step can be skipped", async ({ page }) => {
    const flow = await openFlow(page);
    await flow.getByRole("button", { name: "Get Started" }).click();
    await flow.getByRole("radio", { name: /Myself/ }).click();
    await cont(flow);
    await flow.getByRole("radio", { name: /follow-up/ }).click();
    await cont(flow);
    await flow.getByRole("button", { name: "Skip this question" }).click();
    await expect(flow.getByText("Step 4 of 8")).toBeVisible();
    await expect(flow.getByRole("radio", { name: /Online Consultation/ })).toBeDisabled();
  });

  test("date picker disables past dates", async ({ page }) => {
    const flow = await openFlow(page);
    await flow.getByRole("button", { name: "Get Started" }).click();
    for (const r of [/Myself/, /first consultation/]) {
      await flow.getByRole("radio", { name: r }).click();
      await cont(flow);
    }
    await flow.getByRole("button", { name: "Skip this question" }).click();
    await flow.getByRole("radio", { name: /Visit Ashok Hospital/ }).click();
    await cont(flow);
    await expect(flow.getByRole("button", { name: "Previous month" })).toBeDisabled();
    const day1 = flow.locator("[role=gridcell]").first();
    const today = new Date().getDate();
    if (today > 1) await expect(day1).toBeDisabled();
  });

  test("contact step validates and announces errors", async ({ page }) => {
    const flow = await openFlow(page);
    await walkToContact(flow);
    await flow.getByRole("button", { name: "Review Request" }).click();
    await expect(flow.getByRole("alert").first()).toContainText("Please check 3 details below.");
    await expect(flow.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
    await expect(flow.getByText("Please confirm consent so we can contact you.")).toBeVisible();
  });

  test("full request: review, edit, submit and confirmation", async ({ page }) => {
    const flow = await openFlow(page);
    await walkToContact(flow);
    await flow.getByLabel("Full name").fill("Aman Kaur");
    await flow.getByLabel("Mobile number").fill("98765 43210");
    await flow.getByText(/I agree to be contacted/).click();
    await flow.getByRole("button", { name: "Review Request" }).click();

    await expect(flow.getByRole("heading", { name: "Review Your Appointment Request." })).toBeVisible();
    await expect(flow.getByText("Mental Health · Anxiety")).toBeVisible();
    await expect(flow.getByText("+91 98765 43210")).toBeVisible();

    // Edit returns to the step, then straight back to Review.
    await flow.getByRole("button", { name: "Edit preferred time" }).click();
    await flow.getByRole("radio", { name: /Evening/ }).click();
    await cont(flow);
    await expect(flow.getByText("Evening")).toBeVisible();

    let requests = 0;
    page.on("request", (r) => {
      if (r.url().endsWith("/api/appointments")) requests++;
    });
    await flow.getByRole("button", { name: "Confirm Appointment Request" }).dblclick();
    await expect(flow.getByRole("heading", { name: "Thank You for Reaching Out." })).toBeVisible();
    await expect(flow.getByText(/Reference: [0-9A-F]{8}/)).toBeVisible();
    await expect(flow.getByText(/your appointment is confirmed only when the team contacts you/)).toBeVisible();
    expect(requests).toBe(1);
    expect(page.url()).not.toMatch(/Aman|98765/);
    await flow.getByRole("button", { name: "Return to Website" }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("closing with answers asks for confirmation", async ({ page }) => {
    const flow = await openFlow(page);
    await flow.getByRole("button", { name: "Get Started" }).click();
    await flow.getByRole("radio", { name: /Myself/ }).click();
    await page.keyboard.press("Escape");
    const exit = page.getByRole("alertdialog", { name: "Leave your appointment request?" });
    await expect(exit).toBeVisible();
    await expect(exit.getByRole("button", { name: "Keep Going" })).toBeFocused();
    await exit.getByRole("button", { name: "Keep Going" }).click();
    await expect(flow.getByText("Step 1 of 8")).toBeVisible();
    await flow.getByRole("button", { name: "Close booking" }).click();
    await page.getByRole("button", { name: "Leave Form" }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("service CTA opens the flow at step 3 with the category pre-selected", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Learn more about Anxiety" }).click();
    await page.getByRole("dialog", { name: "Anxiety" }).getByRole("button", { name: "Book a Consultation" }).click();
    const flow = page.locator("dialog[open]");
    await expect(flow.getByText("Step 3 of 8")).toBeVisible();
    await expect(flow.getByRole("radio", { name: /Thoughts, feelings and mental well-being/ })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  test("'Not Sure Where to Start?' card opens the flow", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Not sure where to start\? Open the booking questions/ }).click();
    await expect(page.locator("dialog[open]").getByText("Let's Find the Right Care for You.")).toBeVisible();
  });

  test("mobile: sticky Book Appointment opens the flow full-screen", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("link", { name: "Book Appointment" }).last().click();
    const flow = page.locator("dialog[open]");
    await expect(flow).toBeVisible();
    const box = await flow.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(389);
    const overflow = await page.evaluate(() => {
      const d = document.querySelector("dialog[open]")!;
      return d.scrollWidth - d.clientWidth;
    });
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("footer Book Appointment opens the flow from a legal page", async ({ page }) => {
    await page.goto("/privacy-policy");
    await page.getByRole("contentinfo").getByRole("link", { name: "Book Appointment" }).click();
    await expect(page.locator("dialog[open]").getByText("Let's Find the Right Care for You.")).toBeVisible();
  });
});
