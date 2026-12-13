import { DatabaseSync } from "node:sqlite";
const [email, role, artist] = process.argv.slice(2);
if (
  !email ||
  !["admin", "customer", "artist"].includes(role) ||
  (role === "artist" && !["Mira", "Anaya"].includes(artist))
)
  throw Error("Usage: node tests/roles.mjs email role [Mira|Anaya]");
const db = new DatabaseSync(process.env.STUDIO_DB || "studio.sqlite", {
  open: true,
});
const result = db
  .prepare("UPDATE users SET role=?,artist=? WHERE email=?")
  .run(role, role === "artist" ? artist : null, email.toLowerCase());
if (!result.changes) throw Error("Register the demo user first");
db.prepare("DELETE FROM sessions WHERE email=?").run(email.toLowerCase());
db.close();
console.log("Local demo role assigned. Sign in again.");
