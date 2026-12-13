import { AsyncLocalStorage } from "node:async_hooks";
import type { Client, Transaction, InValue } from "@libsql/client";
import { createHash, randomUUID } from "node:crypto";
import { services, extras, artists, slots } from "./catalog";
import { z } from "zod";

const active = new AsyncLocalStorage<Transaction>();
let connection: Promise<Client> | undefined;
export function storageReady() {
  const {
    TURSO_DATABASE_URL: url,
    TURSO_AUTH_TOKEN: token,
    VERCEL,
  } = process.env;
  return (
    (!VERCEL && !url && !token) ||
    Boolean(url && /^(libsql|https):\/\//.test(url) && token)
  );
}
async function connect() {
  if (!storageReady()) throw Error("Hosted database configuration required");
  const { TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;
  const client = url
    ? (await import("@libsql/client/web")).createClient({ url, authToken })
    : (await import("@libsql/client")).createClient({
        url: "file:" + (process.env.STUDIO_DB || "studio.sqlite"),
      });
  try {
    if (!url)
      await client.executeMultiple(
        "PRAGMA busy_timeout=5000;PRAGMA journal_mode=WAL;",
      );
    await client.executeMultiple(` CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY,hash TEXT,role TEXT DEFAULT 'customer',artist TEXT);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,email TEXT REFERENCES users ON DELETE CASCADE,expires INTEGER);
 CREATE TABLE IF NOT EXISTS records(id TEXT PRIMARY KEY,kind TEXT,owner TEXT,data TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
 CREATE INDEX IF NOT EXISTS by_owner ON records(owner,kind);
 CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY,owner TEXT,service TEXT,artist TEXT,date TEXT,time TEXT,details TEXT,total INTEGER,deposit INTEGER,status TEXT DEFAULT 'Requested',paid INTEGER DEFAULT 0);
 CREATE UNIQUE INDEX IF NOT EXISTS one_slot ON bookings(artist,date,time) WHERE status!='Cancelled';
 CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,booking TEXT REFERENCES bookings,amount INTEGER,payment TEXT UNIQUE);
 CREATE UNIQUE INDEX IF NOT EXISTS pending ON orders(booking) WHERE payment IS NULL;
 CREATE TABLE IF NOT EXISTS prices(service TEXT PRIMARY KEY,amount INTEGER CHECK(amount>0));`);
    return client;
  } catch (e) {
    client.close();
    throw e;
  }
}
export function db() {
  return (connection ??= connect().catch((e) => {
    connection = undefined;
    throw e;
  }));
}
async function execute(sql: string, args: InValue[]) {
  const executor = active.getStore() ?? (await db());
  return executor.execute({ sql, args });
}
export const one = async (sql: string, ...args: InValue[]) =>
  (await execute(sql, args)).rows.at(0);
export const all = async (sql: string, ...args: InValue[]) =>
  (await execute(sql, args)).rows;
export const run = async (sql: string, ...args: InValue[]) => ({
  changes: (await execute(sql, args)).rowsAffected,
});
// Serialize writers in this instance. The database also enforces the slot constraint across instances.
let writes = Promise.resolve();
export function transaction<T>(fn: () => Promise<T>) {
  const result = writes.then(async () => {
    const tx = await (await db()).transaction("write");
    try {
      const result = await active.run(tx, fn);
      await tx.commit();
      return result;
    } catch (e) {
      if (!tx.closed) await tx.rollback();
      throw e;
    } finally {
      tx.close();
    }
  });
  writes = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}
export const digest = (s: string) =>
  createHash("sha256").update(s).digest("hex");
export const session = (token: string) =>
  one(
    "SELECT users.email,role,artist FROM users JOIN sessions USING(email) WHERE token=? AND expires>?",
    digest(token),
    Date.now(),
  );
export async function save(
  kind: string,
  owner: string,
  data: unknown,
  id = randomUUID() as string,
) {
  await run(
    "INSERT INTO records(id,kind,owner,data) VALUES(?,?,?,?)",
    id,
    kind,
    owner,
    JSON.stringify(data),
  );
  return id;
}
export async function records(kind: string, owner?: string) {
  return (
    await all(
      "SELECT * FROM records WHERE kind=?" +
        (owner ? " AND owner=?" : "") +
        " ORDER BY rowid DESC",
      kind,
      ...(owner ? [owner] : []),
    )
  ).map((r) => ({ id: String(r.id), data: JSON.parse(String(r.data)) }));
}

export async function catalog() {
  if (!storageReady()) return services;
  const prices = new Map(
    (await all("SELECT service,amount FROM prices")).map((r) => [
      r.service,
      Number(r.amount),
    ]),
  );
  return services.map((s) => ({ ...s, price: prices.get(s.id) ?? s.price }));
}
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
export async function quote(input: unknown) {
  const p = options.parse(input),
    s = (await catalog()).find((v) => v.id === p.service);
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

export async function slotsForDay(date: string) {
  const [booked, blocked] = await Promise.all([
    all(
      "SELECT artist,time FROM bookings WHERE date=? AND status!='Cancelled'",
      date,
    ),
    all(
      "SELECT json_extract(data,'$.artist') AS artist,json_extract(data,'$.time') AS time FROM records WHERE kind='blocks' AND json_extract(data,'$.date')=?",
      date,
    ),
  ]);
  const reserved = [...booked, ...blocked];
  return ({ artist, time }: z.infer<typeof slot>) =>
    Date.parse(date + "T" + time + ":00+05:30") > Date.now() &&
    !reserved.some((r) => r.artist === artist && r.time === time);
}
export async function available(p: z.infer<typeof slot>) {
  return (await slotsForDay(p.date))(p);
}
