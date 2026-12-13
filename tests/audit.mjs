import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { readFileSync } from "node:fs";
const url = "http://localhost:3222";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", "3222", "-H", "127.0.0.1"],
  {
    stdio: "inherit",
    env: { ...process.env, STUDIO_DB: "test-output/audit.sqlite" },
  },
);
try {
  await delay(3500);
  const audit = spawn(
    process.execPath,
    [
      "test-output/tools/node_modules/lighthouse/cli/index.js",
      url,
      "--output=json",
      "--output-path=test-output/audit.json",
      "--quiet",
      "--chrome-flags=--headless --disable-gpu",
      "--only-categories=performance,accessibility,best-practices,seo",
    ],
    { stdio: "inherit" },
  );
  await new Promise((resolve, reject) =>
    audit.on("exit", (code) =>
      code ? reject(Error("Audit failed " + code)) : resolve(),
    ),
  );
  const report = JSON.parse(readFileSync("test-output/audit.json"));
  for (const item of Object.values(report.categories))
    console.log(item.title, item.score);
  for (const id of [
    "largest-contentful-paint",
    "cumulative-layout-shift",
    "total-blocking-time",
  ])
    console.log(id, report.audits[id].displayValue);
} finally {
  server.kill();
}
