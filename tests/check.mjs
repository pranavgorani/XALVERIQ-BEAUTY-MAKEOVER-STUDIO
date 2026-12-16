import "./ledger.mjs";
import { spawn } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { strict as assert } from "node:assert";
import { setTimeout as pause } from "node:timers/promises";
mkdirSync("test-output", { recursive: true });
const port = 3219,
  url = "http://localhost:" + port,
  file = "test-output/" + Date.now() + ".sqlite";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
  {
    env: {
      ...process.env,
      NEXT_PUBLIC_APP_URL: url,
      STUDIO_DB: file,
      VERCEL: "",
      TURSO_DATABASE_URL: "",
      TURSO_AUTH_TOKEN: "",
      RAZORPAY_KEY_ID: "",
      RAZORPAY_WEBHOOK_SECRET: crypto.randomUUID(),
      OPENAI_API_KEY: "",
    },
    stdio: "inherit",
  },
);
let browser, db;
try {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(url)).ok) break;
    } catch (e) {
      if (i === 59) throw e;
    }
    await pause(500);
  }
  function client() {
    let cookie = "";
    return async (
      path,
      data,
      status = 200,
      method = data === undefined ? "GET" : "POST",
    ) => {
      const res = await fetch(url + "/api/" + path, {
        method,
        headers: { cookie, origin: url, "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      cookie = res.headers.get("set-cookie")?.split(";")[0] ?? cookie;
      const result = await res.json();
      if (status)
        assert.equal(res.status, status, path + ": " + JSON.stringify(result));
      return { ...result, status: res.status };
    };
  }
  const a = client(),
    b = client(),
    staff = client(),
    admin = client();
  const creds = { email: "a@example.test", password: crypto.randomUUID() };
  await a("customer/bookings", undefined, 401);
  await a("register", creds);
  await a("logout", {});
  await a("login", creds);
  await b("register", { ...creds, email: "b@example.test" });
  await staff("register", { ...creds, email: "staff@example.test" });
  await admin("register", { ...creds, email: "admin@example.test" });
  db = new DatabaseSync(file);
  db.exec(
    "UPDATE users SET role='admin' WHERE email='admin@example.test'; UPDATE users SET role='artist',artist='Mira' WHERE email='staff@example.test'",
  );
  await a("admin/services", {}, 403);
  await admin("admin/services", { service: "party", amount: 3900 });
  assert.equal((await a("quotes", { service: "party" })).total, 390000);
  console.log("PASS auth, role and price changes");
  const p = {
    artist: "Mira",
    date: "2036-08-08",
    time: "13:00",
    details: "Sample wedding",
    service: "bridal",
    terms: true,
    people: 1,
    events: 1,
    extras: ["Hair"],
    km: 10,
  };
  const q = await a("quotes", p);
  assert.equal(q.total, 1720000);
  assert.equal(q.deposit, 430000);
  await b("quotes/" + q.id, undefined, 404);
  await a("bookings", { ...p, total: 1 }, 409);
  const results = await Promise.all(
    [a, b].map((c) => c("bookings", { ...p, total: q.total }, 0)),
  );
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
  const winner = results[0].id ? a : b,
    loser = winner === a ? b : a,
    id = results.find((r) => r.id).id;
  await loser("bookings/" + id, undefined, 404);
  await staff("artist/blocks", { ...p, time: "09:00" });
  await winner("bookings/" + id + "/reschedule", { ...p, time: "09:00" }, 409);
  await winner("bookings/" + id + "/reschedule", { ...p, time: "17:00" });
  await winner("payments/order", { id, full: false }, 503);
  await winner("bookings/" + id + "/cancel", {});
  await a("webhooks/razorpay", {}, 401);
  await a("ai/chat", { prompt: "test", consent: true }, 503);
  const look = await a("customer/looks", { name: "sample" });
  assert.equal(
    (await b("customer/looks/" + look.id, {}, 200, "DELETE")).removed,
    0,
  );
  assert.equal(
    (await a("customer/looks/" + look.id, {}, 200, "DELETE")).removed,
    1,
  );
  for (const name of ["Wedding", "Reception"])
    await a("customer/plans", { name, note: "2036-08-09T12:00" });
  assert.equal((await a("customer/plans"))[1].data.name, "Wedding");
  for (const progress of [0, 1, 2, 3])
    await a("customer/courses", { name: "Self Makeup Masterclass", progress });
  assert.equal((await a("customer/courses"))[0].data.progress, 3);
  await a("account", {}, 200, "DELETE");
  await a("customer/bookings", undefined, 401);
  console.log(
    "PASS concurrent booking, isolation, calendar, cancellation, offline gates, looks, plans, lessons and deletion",
  );
  browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage();
  const src = await import("../src/studio/catalog.ts");
  const authCookies = {};
  for (const key of ["staff", "admin", "b"]) {
    const response = await fetch(url + "/api/login", {
      method: "POST",
      headers: { origin: url, "content-type": "application/json" },
      body: JSON.stringify({ ...creds, email: key + "@example.test" }),
    });
    assert.ok(response.ok);
    authCookies[key] = response.headers.get("set-cookie").split(";")[0];
  }
  const urls = ["", ...src.pages];
  const bid = db
    .prepare("SELECT id FROM bookings WHERE owner=?")
    .get("b@example.test")?.id;
  if (bid) urls.push("booking/" + bid, "checkout/" + bid);
  else {
    const r = await b("bookings", { ...p, total: q.total }, 201);
    urls.push("booking/" + r.id, "checkout/" + r.id);
  }
  for (const path of urls) {
    const cookie =
      authCookies[
        path.startsWith("admin")
          ? "admin"
          : path.startsWith("artist-dashboard")
            ? "staff"
            : "b"
      ];
    const res = await fetch(url + "/" + path, {
      headers: { cookie },
      redirect: "manual",
    });
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.ok(
      html.includes("<h1") &&
        !html.includes("NEXT_HTTP_ERROR_FALLBACK;404") &&
        !html.includes("NEXT_REDIRECT"),
      path,
    );
  }
  console.log("PASS rendered paths", urls.length);
  page.setDefaultTimeout(12000);
  page.on("pageerror", (e) => console.log("Page error", e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 160));
  });
  const go = async (p) => {
    const res = await page.goto(url + p);
    assert.ok(res.ok(), p + " " + res.status());
    await page.evaluate(() => document.fonts.ready);
  };
  await go("/dashboard");
  await page.waitForURL(/login/);
  assert.match(page.url(), /login/);
  await page.setViewportSize({ width: 1440, height: 930 });
  await go("/");
  const heroBox = await page.locator(".hero-cinematic").boundingBox();
  const cardBoxStart = await page.locator(".hero-atelier-card").boundingBox();
  assert.ok(heroBox && cardBoxStart);
  assert.ok(
    Math.abs(heroBox.x + heroBox.width - (cardBoxStart.x + cardBoxStart.width) - 32) <= 6,
    "card must be anchored ~32px from right edge",
  );
  assert.ok(
    Math.abs(heroBox.y + heroBox.height - (cardBoxStart.y + cardBoxStart.height) - 48) <= 8,
    "card must be anchored ~48px from bottom edge",
  );
  const initialNum = await page.locator(".hero-cinematic .slide-num").first().innerText();
  await page.waitForTimeout(2800);
  const laterNum = await page.locator(".hero-cinematic .slide-num").first().innerText();
  assert.notEqual(laterNum, initialNum, "slideshow must auto-advance continuously at 1250ms");
  const cardBoxLater = await page.locator(".hero-atelier-card").boundingBox();
  assert.ok(
    Math.abs(cardBoxStart.x - cardBoxLater.x) <= 2 &&
      Math.abs(cardBoxStart.y - cardBoxLater.y) <= 2,
    "card position must stay fixed across slide changes",
  );
  await page.screenshot({ path: "test-output/hero-auto-1440.jpg" });
  await page.getByRole("button", { name: "Pause slideshow" }).click();
  await page.getByRole("button", { name: "Play slideshow" }).waitFor();
  const pausedNum = await page.locator(".hero-cinematic .slide-num").first().innerText();
  await page.getByRole("button", { name: "Next collection slide" }).click();
  const nextNum = await page.locator(".hero-cinematic .slide-num").first().innerText();
  assert.notEqual(nextNum, pausedNum);
  await page.getByRole("button", { name: "Previous collection slide" }).click();
  assert.equal(
    await page.locator(".hero-cinematic .slide-num").first().innerText(),
    pausedNum,
  );
  await page.getByRole("button", { name: "View in 3D" }).click();
  await page.locator("dialog[open] .scene canvas").waitFor();
  await page.getByRole("button", { name: "Close" }).click();

  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 930 });
    await page.waitForTimeout(180);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
      "homepage overflow at " + width,
    );
    if ([390, 768, 1440].includes(width))
      await page.screenshot({ path: "test-output/" + width + ".jpg" });
    if (width === 360) {
      await page.getByRole("button", { name: "Menu" }).click();
      await page.locator("nav a").last().waitFor();
      await page.keyboard.press("Escape");
      await page.locator("nav").waitFor({ state: "hidden" });
    }
  }
  await page.setViewportSize({ width: 1440, height: 930 });
  assert.equal(
    await page.locator(".hero-cinematic .slide-num").nth(1).innerText(),
    "10",
  );
  console.log("PASS mobile and desktop widths, menu, redirect, bottom-right card, and 1.25s continuous 10-slide hero");
  await page.locator("nav a").first().click();
  await page.locator(".card").first().click();
  await page.getByText("Get a quote").click();
  await page.getByText("Review quotation").click();
  await page.getByText(/Deposit ₹/).waitFor();
  console.log("PASS home to quote");
  await go("/portfolio");
  assert.equal(await page.locator(".look-card").count(), 10);
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 930 });
    await page.waitForTimeout(120);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
      "portfolio overflow at " + width,
    );
    if ([390, 1440].includes(width))
      await page.screenshot({ path: "test-output/portfolio-" + width + ".jpg" });
  }
  await page.setViewportSize({ width: 1440, height: 930 });
  await page.evaluate(() => window.scrollTo(0, 560));
  await page.waitForTimeout(150);
  await page.screenshot({ path: "test-output/portfolio-cards-1440.jpg" });
  await page.evaluate(() => window.scrollTo(0, 0));
  const cardMetrics = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll(".look-card-photo")).map((img) => ({
      complete: img.complete,
      naturalWidth: img.naturalWidth,
    }));
    const tagHeights = Array.from(document.querySelectorAll(".tag-chip")).map(
      (el) => el.getBoundingClientRect().height,
    );
    const btnHeights = Array.from(document.querySelectorAll(".card-action-btn")).map(
      (el) => el.getBoundingClientRect().height,
    );
    return { imgs, tagHeights, btnHeights };
  });
  assert.equal(cardMetrics.imgs.length, 10);
  assert.ok(cardMetrics.imgs.every((i) => i.complete && i.naturalWidth > 0), "all 10 portfolio images must load");
  assert.ok(Math.max(...cardMetrics.tagHeights) <= 34, "occasion tags must stay compact");
  assert.ok(Math.max(...cardMetrics.btnHeights) <= 46, "action buttons must stay compact");
  await page.getByRole("button", { name: "Regional Heritage" }).click();
  assert.equal(await page.locator(".look-card").count(), 3);
  await page.getByRole("button", { name: /Quick Preview/ }).first().click();
  await page.locator("dialog.look-dialog[open]").waitFor();
  await page.getByRole("button", { name: "Close preview" }).click();
  await go("/portfolio/royal-maharashtrian");
  await page.getByText("Makeup Notes").waitFor();
  console.log("PASS portfolio filtering, compact layout, image load, quick preview, and look detail page");

  await go("/ai-studio/hairstyle");
  await page.getByRole("button", { name: "Hollywood Waves" }).click();
  await page.locator(".hairstyle-preview h2", { hasText: "Hollywood Waves" }).waitFor();
  await page.getByLabel("Natural Hair Length").selectOption("Short");
  await page.getByText(/Extension\/Padding Suggested/).waitFor();
  console.log("PASS hairstyle live model preview and controls");

  await go("/register?next=book");
  await page.getByLabel("Email").fill("chrome@example.test");
  await page.getByLabel(/Password/).fill(crypto.randomUUID());
  await page.getByRole("button", { name: "Create account" }).click();
  await page.waitForURL("**/book");
  await page.locator("input[name=fullName]").fill("Ananya Demo");
  await page.locator("input[name=phone]").fill("+91 98200 12345");
  await page.locator("select[name=artist]").selectOption("Mira");
  await page.locator("input[name=date]").fill("2036-08-16");
  await page.locator("input[name=venue]").fill("Taj Lands End, Mumbai");
  await page.locator("textarea[name=details]").fill("Sample event");
  await page.locator("input[name=terms]").check();
  await page.getByRole("button", { name: "Confirm Booking Request" }).click();
  await page.waitForURL("**/booking-success?*");
  await page.getByText(/Reference /).waitFor();

  // Also verify demo-booking endpoint directly
  const demoRes = await fetch(url + "/api/demo-booking", {
    method: "POST",
    headers: { origin: url, "content-type": "application/json" },
    body: JSON.stringify({
      fullName: "Riya Guest",
      email: "riya@example.test",
      phone: "+91 98111 22233",
      eventType: "Reception",
      service: "bridal",
      look: "Editorial Luxury",
      artist: "Any Available",
      date: "2036-09-10",
      time: "17:00",
      venue: "Pune",
      budget: "₹25,000 – ₹50,000",
      hairstyleRequired: true,
      drapingRequired: true,
      people: 2,
      events: 1,
      km: 15,
      extras: [],
      details: "Reception group booking",
      terms: true,
    }),
  });
  assert.equal(demoRes.status, 201);
  const demoJson = await demoRes.json();
  assert.ok(demoJson.reference.startsWith("XLV-20360910-"));
  console.log("PASS browser registration to booking and demo-booking API");

  await go("/ai-studio/virtual-makeup");
  await page.locator("#portrait").setInputFiles("public/1.webp");
  await page.getByText(/Face detected ·/).waitFor({ timeout: 30000 });
  const frame = () =>
    page
      .locator("canvas")
      .last()
      .evaluate((el) =>
        el
          .getContext("2d")
          .getImageData(0, 0, el.width, el.height)
          .data.reduce((sum, n) => sum + n, 0),
      );
  const before = await frame();
  await page.locator(".swatch").nth(2).click();
  await page.getByLabel(/Intensity/).fill("90");
  await page.waitForTimeout(300);
  const after = await frame();
  assert.ok(after !== before, "preview must change");
  await page.evaluate(() =>
    Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
      value: () => Promise.reject(new DOMException("denied")),
    }),
  );
  await page.locator("#camera").click();
  await page.getByText(/Camera unavailable/).waitFor();
  await page.locator("#clear").click();
  await page.getByText(/Face detected ·/).waitFor();
  console.log("PASS face, tint, camera denial and reset");

  await go("/ai-studio/outfit-matching");
  await page.locator("input[type=file]").setInputFiles("public/0.webp");
  await page.getByText(/Colour sampled/).waitFor();
  await page.getByText("Try lip colour").waitFor();

  await go("/ai-studio/beauty-consultant");
  await page.getByText("Ask the Studio Consultant").waitFor();

  await go("/ai-studio/3d-beauty");
  await page.locator(".scene canvas").waitFor();
  await page.getByRole("button", { name: "Atelier Cosmetics Set" }).click();
  await page.getByRole("button", { name: "Matte", exact: true }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "test-output/3d.jpg" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...args) {
      return t.includes("webgl") ? null : original.call(this, t, ...args);
    };
  });
  await go("/ai-studio/3d-beauty");
  await page.getByText(/WebGL unavailable/).waitFor();
  console.log("PASS outfit extraction, consultant, 3D modes, WebGL and mobile fallback");
} finally {
  await browser?.close();
  db?.close();
  server.kill();
}
