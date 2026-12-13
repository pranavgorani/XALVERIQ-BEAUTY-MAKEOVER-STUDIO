import { createClient } from "@libsql/client";
import assert from "node:assert/strict";
import { reconcileCapture } from "../src/studio/ledger.ts";
const db = createClient({ url: "file::memory:" });
await db.executeMultiple(`CREATE TABLE orders(id TEXT PRIMARY KEY, amount INTEGER, booking TEXT, payment TEXT UNIQUE);
CREATE TABLE bookings(id TEXT PRIMARY KEY, paid INTEGER,total INTEGER,status TEXT);
INSERT INTO orders VALUES ('fixture',100,'one',NULL);
INSERT INTO bookings VALUES ('one',0,400,'Requested');`);
const fixture = {
  id: "synthetic",
  amount: 100,
  currency: "INR",
  status: "captured",
  order_id: "fixture",
};
for (const bad of [
  { amount: 101 },
  { currency: "USD" },
  { status: "authorized" },
  { order_id: "other" },
])
  assert.equal(await reconcileCapture(db, { ...fixture, ...bad }), false);
assert.equal(await reconcileCapture(db, fixture), true);
assert.equal(await reconcileCapture(db, fixture), true);
assert.equal(await reconcileCapture(db, { ...fixture, id: "another" }), false);
assert.equal((await db.execute("SELECT paid FROM bookings")).rows[0].paid, 100);
db.close();
console.log("PASS synthetic ledger unit cases including duplicate capture");
