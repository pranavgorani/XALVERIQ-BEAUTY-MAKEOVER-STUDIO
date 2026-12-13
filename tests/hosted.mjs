import {createRequire} from "node:module";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { existsSync } from "node:fs";
const local = !process.argv[2];
const base = process.argv[2] || "http://localhost:3228";
const server = local
  ? spawn(
      process.execPath,
      [createRequire(import.meta.url).resolve("next/dist/bin/next"), "start", "-p", "3228"],
      {
        stdio: "inherit",
        env: {
          ...process.env,
          VERCEL: "1",
          NEXT_PUBLIC_APP_URL: base,
          STUDIO_DB: "test-output/forbidden.sqlite",
          TURSO_DATABASE_URL: "",
          TURSO_AUTH_TOKEN: "",
        },
      },
    )
  : null;
try {
  if (local) {
    assert.ok(existsSync(".next/routes-manifest.json"));
    await delay(3000);
  }
  for (const path of [
    "/",
    "/services",
    "/services/bridal",
    "/portfolio",
    "/ai-studio",
    "/ai-studio/virtual-makeup",
    "/ai-studio/3d-beauty",
    "/book",
    "/login",
    "/register",
    "/ai-studio/price-estimator",
    "/bride-720.webp",
    "/face.task",
    "/wasm/vision_wasm_internal.wasm",
  ]) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200, path);
    if (res.headers.get("content-type")?.includes("text/html")) {
      const html = await res.text();
      assert.ok(
        html.includes("<h1") &&
          !html.includes("NEXT_HTTP_ERROR_FALLBACK;404") &&
          !html.includes("NEXT_REDIRECT"),
        path,
      );
    } else await res.body.cancel();
  }
  assert.equal((await fetch(base + "/api/catalog")).status, 200);
  const q = await fetch(base + "/api/quotes", {
    method: "POST",
    headers: { Origin: base, "content-type": "application/json" },
    body: JSON.stringify({ service: "bridal" }),
  });
  assert.equal(q.status, 200);
  assert.ok((await q.json()).total > 0);
  if (local) {
    assert.equal((await fetch(base + "/api/customer/bookings")).status, 503);
    assert.equal(existsSync("test-output/forbidden.sqlite"), false);
  }
  console.log(
    "Passed hosted routes, model assets, public catalog and quote",
    base,
  );
} finally {
  server?.kill();
}
