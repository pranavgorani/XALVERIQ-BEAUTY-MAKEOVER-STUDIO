import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { createHash, randomUUID } from "node:crypto";
import { services, extras, artists, slots } from "./catalog";
import { z } from "zod";
let connection: DatabaseSync;
export function db() {
  if (process.env.VERCEL) throw Error("Persistent storage required");
  if (!connection) {
    connection = new DatabaseSync(process.env.STUDIO_DB || "studio.sqlite");
    connection.exec(`PRAGMA busy_timeout=5000;PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY,hash TEXT,role TEXT DEFAULT 'customer',artist TEXT);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,email TEXT REFERENCES users ON DELETE CASCADE,expires INTEGER);
 CREATE TABLE IF NOT EXISTS records(id TEXT PRIMARY KEY,kind TEXT,owner TEXT,data TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
 CREATE INDEX IF NOT EXISTS by_owner ON records(owner,kind);
 CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY,owner TEXT,service TEXT,artist TEXT,date TEXT,time TEXT,details TEXT,total INTEGER,deposit INTEGER,status TEXT DEFAULT 'Requested',paid INTEGER DEFAULT 0);
 CREATE UNIQUE INDEX IF NOT EXISTS one_slot ON bookings(artist,date,time) WHERE status!='Cancelled';
 CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,booking TEXT REFERENCES bookings,amount INTEGER,payment TEXT UNIQUE);
 CREATE UNIQUE INDEX IF NOT EXISTS pending ON orders(booking) WHERE payment IS NULL;
 CREATE TABLE IF NOT EXISTS prices(service TEXT PRIMARY KEY,amount INTEGER CHECK(amount>0));`);
  }
  return connection;
}
export const one = (sql: string, ...p: SQLInputValue[]) =>
  db()
    .prepare(sql)
    .get(...p);
export const all = (sql: string, ...p: SQLInputValue[]) =>
  db()
    .prepare(sql)
    .all(...p);
export const run = (sql: string, ...p: SQLInputValue[]) =>
  db()
    .prepare(sql)
    .run(...p);
export function transaction<T>(fn: () => T) {
  db().exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db().exec("COMMIT");
    return result;
  } catch (e) {
    db().exec("ROLLBACK");
    throw e;
  }
}
export const digest = (s: string) =>
  createHash("sha256").update(s).digest("hex");
export const session = (token: string) =>
  one(
    "SELECT users.email,role,artist FROM users JOIN sessions USING(email) WHERE token=? AND expires>?",
    digest(token),
    Date.now(),
  );
export function save(
  kind: string,
  owner: string,
  data: unknown,
  id = randomUUID() as string,
) {
  run(
    "INSERT INTO records(id,kind,owner,data) VALUES(?,?,?,?)",
    id,
    kind,
    owner,
    JSON.stringify(data),
  );
  return id;
}
export function records(kind: string, owner?: string) {
  return all(
    "SELECT * FROM records WHERE kind=?" +
      (owner ? " AND owner=?" : "") +
      " ORDER BY rowid DESC",
    kind,
    ...(owner ? [owner] : []),
  ).map((r) => ({ id: String(r.id), data: JSON.parse(String(r.data)) }));
}
export const catalog = () =>
  services.map((s) => ({
    ...s,
    price: Number(
      one("SELECT amount FROM prices WHERE service=?", s.id)?.amount ?? s.price,
    ),
  }));
export const options = z.object({
  service: z.string().refine((id) => services.some((s) => s.id === id)),
  people: z.number().int().min(1).max(20).default(1),
  events: z.number().int().min(1).max(10).default(1),
  km: z.number().int().min(0).max(3000).default(0),
  extras: z
    .array(z.enum(["Hair", "Draping", "Accessories", "Touchups", "Premium"]))
    .max(5)
    .default([]),
});
export function quote(input: unknown) {
  const p = options.parse(input),
    s = catalog().find((v) => v.id === p.service);
  if (!s) throw new Error("Invalid service");
  const count = p.people * p.events;
  const lines: Record<string, number> = {
    [s.name + " × " + count]: s.price * 100 * count,
  };
  for (const key of p.extras) lines[key] = extras[key] * count * 100;
  if (p.km) lines.Travel = p.km * 2000;
  const total = Object.values(lines).reduce((a, b) => a + b, 0);
  return {
    service: s.id,
    lines,
    total,
    deposit: Math.ceil(total * 0.25),
    expires: new Date(Date.now() + 86400000).toISOString(),
  };
}
export const slot = z.object({
  artist: z.string().refine((a) => artists.includes(a)),
  time: z.string().refine((t) => slots.includes(t)),
  date: z.string().date(),
});
export function available(p: z.infer<typeof slot>) {
  return (
    Date.parse(p.date + "T" + p.time + ":00+05:30") > Date.now() &&
    !one(
      "SELECT id FROM bookings WHERE artist=? AND date=? AND time=? AND status!='Cancelled'",
      p.artist,
      p.date,
      p.time,
    ) &&
    !records("blocks").some(
      (r) =>
        r.data.artist === p.artist &&
        r.data.date === p.date &&
        r.data.time === p.time,
    )
  );
}
