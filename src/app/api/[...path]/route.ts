import { db, storageReady, slotsForDay } from "@/studio/db";
import { reconcileCapture } from "@/studio/ledger";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  randomUUID,
  scryptSync,
  timingSafeEqual,
  createHmac,
} from "node:crypto";
import {
  one,
  run,
  all,
  session,
  digest,
  save,
  records,
  catalog,
  quote,
  slot,
  available,
  transaction,
  options,
} from "@/studio/db";
import { artists, slots, courses, looks, slug } from "@/studio/catalog";
export const runtime = "nodejs";
const json = (data: unknown, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const fail = (error: string, status = 400) => json({ error }, status);
const limit = new Map<string, number>();
const equal = (a: string, b: string) =>
  Buffer.byteLength(a) === Buffer.byteLength(b) &&
  timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
const sign = (key: string, text: string) =>
  createHmac("sha256", key).update(text).digest("hex");
const label = z.string().trim().min(1).max(1200);
const emailSchema = z.string().email().max(200).toLowerCase();
async function handle(req: NextRequest) {
  const path = req.nextUrl.pathname.slice(5),
    [group, id, act] = path.split("/"),
    post = req.method === "POST",
    get = req.method === "GET";
  const ip = req.headers.get("x-real-ip") || "local";
  const bucket = ip + group + Math.floor(Date.now() / 60000);
  if (limit.size > 5000) limit.clear();
  limit.set(bucket, (limit.get(bucket) || 0) + 1);
  if (
    limit.get(bucket)! >
    (["login", "register", "ai"].includes(group) ? 15 : 180)
  )
    return fail("Try again in a minute", 429);
  const hook = path === "webhooks/razorpay" && post;
  if (
    !get &&
    !hook &&
    (req.headers.get("origin") !==
      (process.env.NEXT_PUBLIC_APP_URL
        ? new URL(process.env.NEXT_PUBLIC_APP_URL).origin
        : req.nextUrl.origin) ||
      !req.headers.get("content-type")?.startsWith("application/json"))
  )
    return fail("Invalid origin or content type", 403);
  if (Number(req.headers.get("content-length")) > 64000)
    return fail("Request too large", 413);
  const raw = await req.text();
  if (raw.length > 64000) return fail("Request too large", 413);
  const env = process.env;
  if (
    hook &&
    (!env.RAZORPAY_WEBHOOK_SECRET ||
      !equal(
        sign(env.RAZORPAY_WEBHOOK_SECRET, raw),
        req.headers.get("x-razorpay-signature") || "",
      ))
  )
    return fail("Invalid signature", 401);
  const body: unknown = JSON.parse(raw || "{}");
  const token = req.cookies.get("studio")?.value || "";
  if (
    !storageReady() &&
    !(
      (path === "catalog" && get) ||
      (path === "quotes" && post) ||
      (path === "availability" && get) ||
      (path === "demo-booking" && post) ||
      (path === "consultation" && post)
    )
  )
    return fail(
      "Accounts and reservations require hosted database configuration.",
      503,
    );
  const user = token && storageReady() ? await session(token) : undefined,
    email = String(user?.email || ""),
    admin = user?.role === "admin";
  if (post && (path === "register" || path === "login")) {
    const input = z
      .object({ email: emailSchema, password: z.string().min(10).max(128) })
      .parse(body);
    const old = await one("SELECT hash FROM users WHERE email=?", input.email);
    const salt =
      path === "login" && old ? String(old.hash).split(".")[0] : randomUUID();
    const hash =
      salt +
      "." +
      scryptSync(input.password, salt, 64, {
        N: 32768,
        maxmem: 67108864,
      }).toString("hex");
    if (path === "register") {
      if (old) return fail("Account unavailable", 409);
      await run("INSERT INTO users(email,hash) VALUES(?,?)", input.email, hash);
    } else if (!old || !equal(hash, String(old.hash)))
      return fail("Incorrect login", 401);
    const key = randomUUID() + randomUUID();
    await run(
      "DELETE FROM sessions WHERE token=? OR expires<?",
      digest(token),
      Date.now(),
    );
    await run(
      "INSERT INTO sessions VALUES(?,?,?)",
      digest(key),
      input.email,
      Date.now() + 86400000,
    );
    const res = json({ ok: true });
    res.cookies.set("studio", key, {
      httpOnly: true,
      sameSite: "lax",
      secure:
        req.nextUrl.protocol === "https:" ||
        !!env.VERCEL ||
        env.NEXT_PUBLIC_APP_URL?.startsWith("https://"),
      maxAge: 86400,
      path: "/",
    });
    return res;
  }
  if (path === "logout" && post) {
    await run("DELETE FROM sessions WHERE token=?", digest(token));
    const res = json({ ok: true });
    res.cookies.delete("studio");
    return res;
  }
  if (path === "catalog" && get) return json(await catalog());
  if (path === "availability" && get) {
    const date = z.string().date().parse(req.nextUrl.searchParams.get("date"));
    if (!storageReady()) {
      return json(
        artists
          .flatMap((artist) => slots.map((time) => ({ artist, time, date })))
          .filter(
            ({ time }) =>
              Date.parse(date + "T" + time + ":00+05:30") > Date.now(),
          ),
      );
    }
    return json(
      artists
        .flatMap((artist) => slots.map((time) => ({ artist, time, date })))
        .filter(await slotsForDay(date)),
    );
  }
  if (path === "quotes" && post) {
    const q = await quote(body);
    return json({ ...q, id: email ? await save("quotes", email, q) : null });
  }
  if (path === "consultation" && post) {
    const lead = z
      .object({ email: emailSchema, details: label, consent: z.literal(true) })
      .parse(body);
    if (!storageReady()) {
      return json({
        id: "demo-" + randomUUID().slice(0, 8),
        mode: "demo",
      });
    }
    return json({
      id: await save("leads", email || "guest", { ...lead, stage: "New" }),
      mode: "stored",
    });
  }
  if (path === "demo-booking" && post) {
    const bookingSchema = options.extend({
      fullName: z.string().trim().min(2).max(120),
      email: emailSchema,
      phone: z
        .string()
        .trim()
        .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid phone number"),
      eventType: z.string().trim().min(2).max(60),
      look: z.string().trim().max(120).optional().default(""),
      artist: z.string().trim().min(2).max(60),
      date: z.string().date(),
      time: z.string().trim().min(2).max(40),
      venue: z.string().trim().min(2).max(200),
      budget: z.string().trim().max(80).optional().default(""),
      hairstyleRequired: z.boolean().default(false),
      drapingRequired: z.boolean().default(false),
      details: z.string().trim().max(1200).optional().default(""),
      terms: z.literal(true),
    });
    const p = bookingSchema.parse(body);
    const mergedExtras = Array.from(
      new Set([
        ...p.extras,
        ...(p.hairstyleRequired ? (["Hair"] as const) : []),
        ...(p.drapingRequired ? (["Draping"] as const) : []),
      ]),
    );
    const estimate = await quote({
      service: p.service,
      people: p.people,
      events: p.events,
      km: p.km,
      extras: mergedExtras,
    });
    const reference =
      "XLV-" +
      p.date.replaceAll("-", "") +
      "-" +
      randomUUID().slice(0, 6).toUpperCase();
    const record = {
      reference,
      ...p,
      extras: mergedExtras,
      estimate,
      createdAt: new Date().toISOString(),
    };
    if (storageReady()) {
      await save("demo_bookings", email || p.email, record);
    }
    return json(
      {
        ok: true,
        mode: storageReady() ? "stored" : "demo",
        reference,
        booking: record,
        estimate,
      },
      201,
    );
  }
  if (!user && !hook) return fail("Sign in required", 401);
  if (group === "quotes" && get) {
    const row = await one(
      "SELECT data FROM records WHERE kind='quotes' AND id=? AND owner=?",
      id,
      email,
    );
    return row
      ? json({ ...JSON.parse(String(row.data)), id })
      : fail("Unknown quote", 404);
  }
  if (path === "bookings" && post) {
    const p = slot
      .merge(options)
      .extend({
        details: label,
        terms: z.literal(true),
        total: z.number().int(),
        people: z.literal(1),
        events: z.literal(1),
      })
      .parse(body);
    return transaction(async () => {
      const q = await quote(p);
      if (q.total !== p.total || !(await available(p)))
        return fail("Price or availability changed. Review again.", 409);
      const bid = randomUUID();
      await run(
        "INSERT INTO bookings(id,owner,service,artist,date,time,details,total,deposit) VALUES(?,?,?,?,?,?,?,?,?)",
        bid,
        email,
        p.service,
        p.artist,
        p.date,
        p.time,
        p.details,
        q.total,
        q.deposit,
      );
      await save("history", email, { bid, q, terms: true });
      return json({ id: bid }, 201);
    });
  }
  if (path === "customer/bookings" && get)
    return json(await all("SELECT * FROM bookings WHERE owner=?", email));
  if (group === "bookings" && id) {
    const b = await one(
      "SELECT * FROM bookings WHERE id=? AND owner=?",
      id,
      email,
    );
    if (!b) return fail("Unknown booking", 404);
    if (get) return json(b);
    if (post && ["cancel", "reschedule"].includes(act)) {
      if (
        b.paid ||
        b.status === "Cancelled" ||
        (await one("SELECT id FROM orders WHERE booking=?", id))
      )
        return fail("Contact the studio for this change", 409);
      if (act === "cancel")
        await run("UPDATE bookings SET status='Cancelled' WHERE id=?", id);
      else {
        const p = slot.parse(body);
        if (!(await available(p))) return fail("Slot unavailable", 409);
        await run(
          "UPDATE bookings SET artist=?,date=?,time=?,status='Requested' WHERE id=?",
          p.artist,
          p.date,
          p.time,
          id,
        );
      }
      await save("history", email, { id, act });
      return json({ ok: true });
    }
  }
  if (
    group === "customer" &&
    ["looks", "plans", "courses", "boards"].includes(id)
  ) {
    if (get) return json(await records(id, email));
    if (req.method === "DELETE" && act)
      return json({
        removed: (
          await run(
            "DELETE FROM records WHERE owner=? AND kind=? AND id=?",
            email,
            id,
            act,
          )
        ).changes,
      });
    if (post) {
      const item = z
        .object({
          name: label,
          note: z.string().max(2500).default(""),
          progress: z.number().int().min(0).max(3).optional(),
        })
        .parse(body);
      if (id === "courses") {
        if (!courses.includes(item.name)) return fail("Unknown course");
        await run(
          "DELETE FROM records WHERE kind=? AND owner=? AND json_extract(data,'$.name')=?",
          id,
          email,
          item.name,
        );
      }
      return json({ id: await save(id, email, item) });
    }
  }
  if (path === "account" && req.method === "DELETE")
    return transaction(async () => {
      if (
        await one(
          "SELECT id FROM bookings WHERE owner=? AND status!='Cancelled'",
          email,
        )
      )
        return fail("Resolve active bookings first", 409);
      await run("DELETE FROM records WHERE owner=?", email);
      await run("DELETE FROM bookings WHERE owner=?", email);
      await run("DELETE FROM users WHERE email=?", email);
      return json({ ok: true });
    });
  if (path === "artist/blocks" && post && user?.role === "artist") {
    const p = slot.parse(body);
    if (p.artist !== user.artist || !(await available(p)))
      return fail("Unavailable", 409);
    return json({ id: await save("blocks", email, p) });
  }
  if (
    path === "artist/blocks" &&
    req.method === "DELETE" &&
    user?.role === "artist"
  ) {
    await run(
      "DELETE FROM records WHERE owner=? AND kind='blocks' AND id=?",
      email,
      label.parse(body),
    );
    return json({ ok: true });
  }
  if (group === "admin") {
    if (!admin) return fail("Forbidden", 403);
    if (post) {
      if (id === "services") {
        const p = z
          .object({
            service: label,
            amount: z.number().int().min(1).max(1000000),
          })
          .parse(body);
        if (!(await catalog()).some((s) => s.id === p.service))
          return fail("Unknown service");
        await run(
          "INSERT OR REPLACE INTO prices VALUES(?,?)",
          p.service,
          p.amount,
        );
      } else if (id === "leads") {
        const p = z
          .object({
            id: label,
            stage: z.enum([
              "New",
              "Contacted",
              "Consultation",
              "Quoted",
              "Negotiation",
              "Confirmed",
              "Lost",
            ]),
          })
          .parse(body);
        await run(
          "UPDATE records SET data=json_set(data,'$.stage',?) WHERE kind='leads' AND id=?",
          p.stage,
          p.id,
        );
      } else if (id === "bookings") {
        await run(
          "UPDATE bookings SET status='Confirmed' WHERE id=? AND status='Requested'",
          label.parse(body),
        );
      } else if (id === "portfolio") {
        const p = z
          .object({
            name: label,
            note: label,
            image: z.number().int().min(0).max(5),
          })
          .parse(body);
        if (!looks.map(slug).includes(p.name))
          return fail("Unknown collection");
        await save(id, email, p);
      } else if (id === "inventory")
        await save(
          id,
          email,
          z
            .object({
              name: label,
              stock: z.number().int().nonnegative(),
              expiry: z.string().date(),
            })
            .parse(body),
        );
      else return fail("Unknown module", 404);
      await save("audit", email, { action: id });
      return json({ ok: true });
    }
    if (req.method === "DELETE" && ["inventory", "portfolio"].includes(id)) {
      await run(
        "DELETE FROM records WHERE kind=? AND id=?",
        id,
        label.parse(body),
      );
      await save("audit", email, { removed: id });
      return json({ ok: true });
    }
  }
  if (
    group === "ai" &&
    post &&
    [
      "chat",
      "bridal-look",
      "hairstyle",
      "outfit-match",
      "moodboard",
      "wedding-plan",
      "shade-recommendation",
    ].includes(id)
  ) {
    const p = z.object({ prompt: label, consent: z.literal(true) }).parse(body);
    if (
      env.AI_PROVIDER !== "openai" ||
      !env.OPENAI_API_KEY ||
      !env.OPENAI_MODEL
    )
      return fail("AI provider offline. Use the local style tools.", 503);
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.OPENAI_API_KEY,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        model: env.OPENAI_MODEL,
        store: false,
        messages: [
          {
            role: "system",
            content:
              "Studio beauty advice for " +
              id +
              ". Give styling advice only. No medical advice, identity inferences, prices, bookings or claims of actions. Keep under 150 words.",
          },
          { role: "user", content: p.prompt },
        ],
      }),
    });
    if (!response.ok) return fail("Provider unavailable", 502);
    return json({
      answer: label.parse((await response.json()).choices[0].message.content),
    });
  }
  if (hook || (group === "payments" && post)) {
    const key = env.RAZORPAY_KEY_ID,
      secret = env.RAZORPAY_KEY_SECRET;
    if (
      !key?.startsWith("rzp_test_") ||
      !secret ||
      !env.RAZORPAY_WEBHOOK_SECRET
    )
      return fail("Test checkout offline", 503);
    const { default: Razorpay } = await import("razorpay");
    const gateway = new Razorpay({ key_id: key, key_secret: secret });
    if (id === "order") {
      const p = z.object({ id: label, full: z.boolean() }).parse(body);
      const b = await one(
        "SELECT * FROM bookings WHERE id=? AND owner=? AND status!='Cancelled'",
        p.id,
        email,
      );
      if (!b || b.paid === b.total) return fail("No balance");
      const prev = await one(
        "SELECT * FROM orders WHERE booking=? AND payment IS NULL",
        p.id,
      );
      if (prev) return json({ order: prev.id, key, amount: prev.amount });
      const amount = Number(
        p.full || b.paid ? Number(b.total) - Number(b.paid) : b.deposit,
      );
      const order = await gateway.orders.create({
        amount,
        currency: "INR",
        receipt: p.id,
      });
      const inserted = await run(
        "INSERT INTO orders(id,booking,amount) SELECT ?,id,? FROM bookings WHERE id=? AND status!='Cancelled'",
        order.id,
        amount,
        p.id,
      );
      if (!inserted.changes) return fail("Booking changed", 409);
      return json({ order: order.id, key, amount });
    }
    if (!hook && id !== "verify") return fail("Unknown action");
    const verify = hook
      ? null
      : z
          .object({
            razorpay_order_id: label,
            razorpay_signature: label,
            razorpay_payment_id: label,
          })
          .parse(body);
    const payment = verify
      ? verify.razorpay_payment_id
      : z
          .object({
            event: z.literal("payment.captured"),
            payload: z.object({
              payment: z.object({ entity: z.object({ id: label }) }),
            }),
          })
          .parse(body).payload.payment.entity.id;
    if (verify) {
      if (
        !(await one(
          "SELECT o.id FROM orders o JOIN bookings b ON b.id=o.booking WHERE o.id=? AND owner=?",
          verify.razorpay_order_id,
          email,
        )) ||
        !equal(
          sign(secret, verify.razorpay_order_id + "|" + payment),
          verify.razorpay_signature,
        )
      )
        return fail("Invalid signature", 401);
    }
    const paid = await gateway.payments.fetch(payment);
    if (
      paid.id !== payment ||
      (verify && paid.order_id !== verify.razorpay_order_id) ||
      !(await reconcileCapture(await db(), paid))
    )
      return fail("Capture not verified", 409);
    return json({ verified: true });
  }
  return fail("Unknown operation", 404);
}
async function endpoint(req: NextRequest) {
  try {
    return await handle(req);
  } catch (e) {
    console.warn({
      operation: req.nextUrl.pathname.split("/")[2],
      type: e instanceof Error ? e.name : "error",
    });
    return e instanceof z.ZodError || e instanceof SyntaxError
      ? fail("Check your input")
      : fail("Unable to complete request", 500);
  }
}
export { endpoint as GET, endpoint as POST, endpoint as DELETE };
