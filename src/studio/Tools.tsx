"use client";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { events, looks } from "./catalog";
import { api, error, download } from "./client";
import { decode } from "./Mirror";
type Event = { name: string; note: string };
export function Planner({
  event,
  initial,
}: {
  event?: string;
  initial: Event[];
}) {
  const [list, set] = useState(initial),
    [msg, status] = useState("");
  const sorted = [...list].sort((a, b) => a.note.localeCompare(b.note));
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)),
      item = {
        name: String(d.name),
        note: [d.time, d.venue, d.look].join(" · "),
      };
    if (
      list.some(
        (i) =>
          Math.abs(
            Date.parse(i.note.slice(0, 16)) - Date.parse(String(d.time)),
          ) <
          4 * 3600000,
      )
    ) {
      status("Allow four hours between styling sessions.");
      return;
    }
    set([...list, item]);
    try {
      await api("customer/plans", item);
      status("Saved to your dashboard");
    } catch (e) {
      status(error(e) + " · This event is temporary.");
    }
  }
  return (
    <div className="split">
      <form onSubmit={add}>
        <label>
          Event
          <select name="name" defaultValue={event}>
            {events.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
        <label>
          Artist arrival · IST
          <input name="time" type="datetime-local" required />
        </label>
        <label>
          Venue
          <input name="venue" required maxLength={100} />
        </label>
        <label>
          Look
          <select name="look">
            {looks.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
        <button className="btn">Add event</button>
        <p role="status">{msg}</p>
      </form>
      <div>
        <h2>Itinerary</h2>
        <p>
          Collect outfit references, arrange a trial and approve your look ahead
          of the first event.
        </p>
        {sorted.map((i) => (
          <div key={i.note} className="panel">
            <h3>{i.name}</h3>
            {i.note.replace("T", " ")} IST
            <p>
              Makeup 90 min · Hair 60 min · Draping 30 min · Touch-ups and
              travel 60 min
            </p>
          </div>
        ))}
        <div className="row">
          <button onClick={() => print()}>Print schedule</button>
          <button
            onClick={() => {
              const stamp = (t: number) =>
                new Date(t).toISOString().replace(/[-:]/g, "").slice(0, 15) +
                "Z";
              download(
                "wedding.ics",
                "data:text/calendar;charset=utf-8," +
                  encodeURIComponent(
                    [
                      "BEGIN:VCALENDAR",
                      "VERSION:2.0",
                      "PRODID:-//Studio//Planner//EN",
                      ...sorted.flatMap((i) => {
                        const t = Date.parse(i.note.slice(0, 16) + ":00+05:30");
                        return [
                          "BEGIN:VEVENT",
                          "UID:" + crypto.randomUUID(),
                          "DTSTAMP:" + stamp(Date.now()),
                          "DTSTART:" + stamp(t),
                          "DTEND:" + stamp(t + 14400000),
                          "SUMMARY:" + i.name.replace(/[^a-z ]/gi, ""),
                          "END:VEVENT",
                        ];
                      }),
                      "END:VCALENDAR",
                    ].join("\r\n"),
                  ),
              );
            }}
          >
            Export calendar
          </button>
        </div>
      </div>
    </div>
  );
}
export function StyleTool({ mode }: { mode: string }) {
  const [color, set] = useState("#a64c58"),
    [style, choose] = useState("Elegant Traditional"),
    [hair, pick] = useState("Long"),
    [notes, write] = useState(""),
    [msg, status] = useState(""),
    [tone, toneSet] = useState("Warm");
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const warm = r > b,
    evening = style === "Modern Luxury",
    minimal = style === "Minimal Natural";
  const lip = minimal
    ? "#b77469"
    : evening
      ? "#752749"
      : warm
        ? "#aa363d"
        : "#a04768";
  const palette = [
    color,
    lip,
    warm ? "#a2734d" : "#917388",
    minimal ? "#dc9482" : "#c35e68",
  ];
  const advice =
    (hair === "Short"
      ? "Sculpted side part"
      : hair === "Medium"
        ? "Loose curls"
        : evening
          ? "Hollywood waves"
          : "Floral bun") +
    " · " +
    (warm ? "Gold accents and bronze lids" : "Pearls and mauve lids") +
    " · " +
    (minimal
      ? "Sheer base with tinted balm"
      : evening
        ? "Satin base with berry lips"
        : "Soft matte base and defined liner");
  return (
    <div className="split">
      <div>
        <small>Local colour and style guide · rule based</small>
        <label>
          Reference colour
          <input
            type="color"
            value={color}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <label>
          Sample the dominant colour of an outfit
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const img = await decode(file),
                  ctx = document.createElement("canvas").getContext("2d")!;
                ctx.drawImage(img, 0, 0, 48, 48);
                img.close();
                const pixels = ctx.getImageData(0, 0, 48, 48).data,
                  hist: Record<string, number> = {};
                for (let i = 0; i < pixels.length; i += 4) {
                  const key =
                    "#" +
                    Array.from(pixels.slice(i, i + 3), (v) =>
                      (v >> 4).toString(16).repeat(2),
                    ).join("");
                  hist[key] = (hist[key] || 0) + 1;
                }
                set(Object.keys(hist).sort((a, b) => hist[b] - hist[a])[0]);
                status("Colour sampled locally. Adjust above.");
              } catch (e) {
                status(error(e));
              }
            }}
          />
        </label>
        <label>
          Concept
          <select value={style} onChange={(e) => choose(e.target.value)}>
            {["Elegant Traditional", "Modern Luxury", "Minimal Natural"].map(
              (v) => (
                <option key={v}>{v}</option>
              ),
            )}
          </select>
        </label>
        <label>
          Hair length
          <select value={hair} onChange={(e) => pick(e.target.value)}>
            {["Short", "Medium", "Long"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        {mode === "shade-finder" && (
          <label>
            Self-reported undertone
            <select onChange={(e) => toneSet(e.target.value)}>
              <option>Warm</option>
              <option>Cool</option>
              <option>Neutral</option>
            </select>
          </label>
        )}
        <label>
          Consultation notes
          <textarea
            value={notes}
            maxLength={900}
            onChange={(e) => write(e.target.value)}
          />
        </label>
      </div>
      <div className="panel">
        <h2>{style}</h2>
        <p>{advice}</p>
        {mode === "shade-finder" && (
          <p>
            Choose a skin reference manually. Try a {tone.toLowerCase()}{" "}
            {r + g + b > 570
              ? "light"
              : r + g + b > 360
                ? "medium"
                : r + g + b > 240
                  ? "tan"
                  : "deep"}{" "}
            family. Check a physical sample in daylight.
          </p>
        )}
        {mode === "product-finder" && (
          <p>
            Shopping list ·{" "}
            {minimal
              ? "Tinted balm, cream blush and a soft blending brush"
              : "Satin lipstick, pressed shadow and a tapered liner brush"}
            . No verified brand catalogue connected.
          </p>
        )}
        {palette.map((c, i) => (
          <div className="between" key={i}>
            <span className="swatch" style={{ background: c }} />
            {["Outfit", "Lips", "Eyes", "Blush"][i]} {c}
          </div>
        ))}
        <p>{notes}</p>
        <div className="row">
          <Link
            prefetch={false}
            className="btn"
            href={"/ai-studio/virtual-makeup?lip=" + lip.slice(1)}
          >
            Try lip colour
          </Link>
          <button
            onClick={() =>
              api("customer/boards", {
                name: style,
                note: [advice, ...palette, notes].join(" · "),
              })
                .then(() => status("Saved in dashboard"))
                .catch((e) => status(error(e)))
            }
          >
            Save board
          </button>
          <button onClick={() => print()}>Print / PDF</button>
        </div>
        <p role="status">{msg}</p>
      </div>
    </div>
  );
}
