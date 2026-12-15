"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, FormEvent } from "react";
import { Sparkles, Check, Trash2, Printer, Calendar, Send } from "lucide-react";
import { events, looks } from "./catalog";
import { portfolioLooks } from "./looksData";
import { api, error, download } from "./client";
import { decode } from "./Mirror";

type EventItem = { name: string; note: string };

export function Planner({
  event,
  initial,
}: {
  event?: string;
  initial: EventItem[];
}) {
  const [list, setList] = useState<EventItem[]>(initial);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (initial.length > 0) return;
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const local = JSON.parse(
          localStorage.getItem("xalveriq_wedding_plan") || "[]",
        );
        if (Array.isArray(local) && local.length) setList(local);
      } catch {
        /* ignore */
      }
    });
    return () => {
      active = false;
    };
  }, [initial.length]);

  const sorted = [...list].sort((a, b) => a.note.localeCompare(b.note));

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const item = {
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
      setMsg("Allow four hours between styling sessions.");
      return;
    }
    const next = [...list, item];
    setList(next);
    try {
      localStorage.setItem("xalveriq_wedding_plan", JSON.stringify(next));
    } catch {
      /* ignore */
    }
    try {
      await api("customer/plans", item);
      setMsg("Saved to your dashboard");
    } catch {
      setMsg("Saved to local itinerary. Sign in to sync with dashboard.");
    }
  }

  return (
    <div className="split">
      <form className="panel" onSubmit={add}>
        <small className="kicker">Add Ceremony Session</small>
        <h3>Wedding Styling Timeline</h3>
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
          <input
            name="venue"
            placeholder="e.g. Taj Lands End, Mumbai"
            required
            maxLength={100}
          />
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
        <p role="status" className="status">
          {msg}
        </p>
      </form>
      <div>
        <h2>Itinerary</h2>
        <p>
          Collect outfit references, arrange a trial, and allocate four hours
          between back-to-back ceremony transformations.
        </p>
        {sorted.length === 0 ? (
          <div className="panel">
            <p>
              No ceremonies added yet. Add your first event on the left to
              generate your prep timeline and downloadable calendar.
            </p>
          </div>
        ) : (
          sorted.map((i, idx) => (
            <div key={i.note + idx} className="panel">
              <div className="between" style={{ border: 0, padding: 0 }}>
                <h3>{i.name}</h3>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => {
                    const next = list.filter((x) => x.note !== i.note);
                    setList(next);
                    localStorage.setItem(
                      "xalveriq_wedding_plan",
                      JSON.stringify(next),
                    );
                  }}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
              <p>{i.note.replace("T", " ")} IST</p>
              <small>
                Makeup 90 min · Hair 60 min · Draping 30 min · Touch-ups &
                travel 60 min
              </small>
            </div>
          ))
        )}
        <div className="row" style={{ marginTop: "16px" }}>
          <button type="button" className="outline" onClick={() => print()}>
            <Printer size={15} /> Print schedule
          </button>
          <button
            type="button"
            className="outline"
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
                        if (Number.isNaN(t)) return [];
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
            Export calendar (.ics)
          </button>
          <Link prefetch={false} className="btn" href="/book?service=bridal">
            Book Wedding Slot ↗
          </Link>
        </div>
      </div>
    </div>
  );
}

function OutfitMatchingTool() {
  const [color, setColor] = useState("#a64c58");
  const [style, setStyle] = useState("Elegant Traditional");
  const [notes, setNotes] = useState("");
  const [msg, setMsg] = useState("");

  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const warm = r >= b;
  const deep = r + g + b < 320;
  const evening = style === "Modern Luxury";
  const minimal = style === "Minimal Natural";

  const lip = minimal
    ? "#b77469"
    : evening
      ? "#752749"
      : warm
        ? "#aa363d"
        : "#a04768";
  const eyes = warm ? "#a2734d" : "#877188";
  const blush = minimal ? "#dc9482" : "#c35e68";
  const metal = warm ? "Antique Gold & Kundan" : "Champagne Rose & Pearl";
  const palette = [color, lip, eyes, blush];

  return (
    <div className="split">
      <div className="panel">
        <small className="kicker">Local Colour & Fabric Harmony</small>
        <h2>Outfit Shade Input</h2>
        <label>
          Reference outfit colour
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </label>
        <label>
          Sample the dominant colour of an outfit photo
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const img = await decode(file);
                const ctx = document.createElement("canvas").getContext("2d")!;
                ctx.drawImage(img, 0, 0, 48, 48);
                img.close();
                const pixels = ctx.getImageData(0, 0, 48, 48).data;
                const hist: Record<string, number> = {};
                for (let i = 0; i < pixels.length; i += 4) {
                  const key =
                    "#" +
                    Array.from(pixels.slice(i, i + 3), (v) =>
                      (v >> 4).toString(16).repeat(2),
                    ).join("");
                  hist[key] = (hist[key] || 0) + 1;
                }
                setColor(
                  Object.keys(hist).sort((a, b) => hist[b] - hist[a])[0],
                );
                setMsg("Colour sampled locally. Adjust above.");
              } catch (err) {
                setMsg(error(err));
              }
            }}
          />
        </label>
        <label>
          Styling Concept
          <select value={style} onChange={(e) => setStyle(e.target.value)}>
            {["Elegant Traditional", "Modern Luxury", "Minimal Natural"].map(
              (v) => (
                <option key={v}>{v}</option>
              ),
            )}
          </select>
        </label>
        <label>
          Fabric & Embroidery Notes
          <textarea
            value={notes}
            maxLength={900}
            placeholder="e.g. Champagne tissue lehenga with silver zari..."
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
      </div>

      <div className="panel">
        <small className="kicker">Matched Makeup Palette</small>
        <h2>{style}</h2>
        <div
          className="outfit-harmony-banner"
          style={{
            background: `linear-gradient(120deg, ${color}, ${lip})`,
          }}
        >
          <span>Fabric {color.toUpperCase()}</span>
          <span>×</span>
          <span>Lip {lip.toUpperCase()}</span>
        </div>
        <p>
          {deep
            ? "Rich jewel or deep fabric tones pair best with luminous highlighted skin and controlled eye shimmer so features never disappear."
            : warm
              ? "Warm undertone fabric harmonizes naturally with bronze-gold lids, terracotta-rose cheeks, and balanced warm lips."
              : "Cool or pastel fabric pairs smoothly with soft mauve-taupe definition, petal blush, and satin rose lips."}
        </p>
        <div className="notes-grid" style={{ marginBottom: "16px" }}>
          <div className="note-box">
            <strong>Metal & Jewellery</strong>
            <p>{metal}</p>
          </div>
          <div className="note-box">
            <strong>Recommended Finish</strong>
            <p>
              {minimal
                ? "Sheer airbrush base & tinted balm"
                : evening
                  ? "Sculpted satin skin & statement berry lip"
                  : "Soft matte velvet base & defined kohl"}
            </p>
          </div>
        </div>
        {palette.map((c, i) => (
          <div className="between" key={i}>
            <span className="swatch" style={{ background: c }} />
            {["Outfit Swatch", "Lips", "Eyes", "Blush"][i]} · {c.toUpperCase()}
          </div>
        ))}
        {notes && <p style={{ marginTop: "12px" }}>{notes}</p>}
        <div className="row" style={{ marginTop: "18px" }}>
          <Link
            prefetch={false}
            className="btn"
            href={"/ai-studio/virtual-makeup?lip=" + lip.slice(1)}
          >
            Try lip colour
          </Link>
          <button
            type="button"
            className="outline"
            onClick={() => {
              const board = {
                name: `Outfit Match · ${style}`,
                note: `Outfit ${color} · Lip ${lip} · Eyes ${eyes} · Blush ${blush}${notes ? ` · ${notes}` : ""}`,
              };
              try {
                const prev = JSON.parse(
                  localStorage.getItem("xalveriq_moodboard") || "[]",
                );
                localStorage.setItem(
                  "xalveriq_moodboard",
                  JSON.stringify([board, ...prev].slice(0, 20)),
                );
              } catch {
                /* ignore */
              }
              api("customer/boards", board)
                .then(() => setMsg("Saved in dashboard"))
                .catch(() => setMsg("Saved to local Moodboard"));
            }}
          >
            Save board
          </button>
          <button type="button" className="outline" onClick={() => print()}>
            Print / PDF
          </button>
        </div>
        <p role="status" className="status">
          {msg}
        </p>
      </div>
    </div>
  );
}

function BridalLookTool() {
  const [category, setCategory] = useState("All");
  const [occasion, setOccasion] = useState("Wedding");

  const matches = portfolioLooks.filter((l) => {
    const catOk = category === "All" || l.category === category;
    const occOk =
      occasion === "All" ||
      l.occasions.some((o) =>
        o.toLowerCase().includes(occasion.toLowerCase()),
      ) ||
      category !== "All";
    return catOk && occOk;
  });

  const featured = matches[0] || portfolioLooks[0];

  return (
    <div className="split">
      <div className="panel">
        <small className="kicker">Curated Bridal Finder</small>
        <h2>Filter by Bridal Tradition</h2>
        <label>
          Bridal Aesthetic
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Styles</option>
            <option value="Regional Heritage">Regional Heritage</option>
            <option value="Traditional Bridal">Traditional Bridal</option>
            <option value="Modern & Minimal">Modern & Minimal</option>
            <option value="Glam & Editorial">Glam & Editorial</option>
          </select>
        </label>
        <label>
          Primary Ceremony
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
          >
            <option value="Wedding">Wedding / Muhurat / Vows</option>
            <option value="Reception">Reception / Cocktail</option>
            <option value="Engagement">Engagement / Roka</option>
            <option value="Sangeet">Sangeet / Garba</option>
          </select>
        </label>

        <div className="control-block">
          <span className="control-label">Matching Collections ({matches.length})</span>
          <div className="mini-look-list">
            {matches.map((m) => (
              <Link
                key={m.slug}
                prefetch={false}
                href={`/portfolio/${m.slug}`}
                className="between"
              >
                <span>
                  <strong>{m.title}</strong> · {m.duration}
                </span>
                <span>View ↗</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="panel">
        <small className="kicker">Top Bridal Recommendation</small>
        <h2>{featured.title}</h2>
        <div className="split" style={{ gap: "20px", alignItems: "center" }}>
          <Image
            src={featured.image}
            alt={featured.title}
            width={420}
            height={420}
            unoptimized
            className="look-modal-img"
          />
          <div>
            <p>{featured.description}</p>
            <div className="palette-strip">
              {featured.palette.map((sw) => (
                <div key={sw.label} className="palette-chip">
                  <span className="swatch" style={{ background: sw.hex }} />
                  <small>{sw.label}</small>
                </div>
              ))}
            </div>
            <p>
              <strong>Hair:</strong> {featured.hairstyleSummary}
            </p>
            <div className="row" style={{ marginTop: "14px" }}>
              <Link
                prefetch={false}
                className="btn"
                href={`/portfolio/${featured.slug}`}
              >
                Full Bridal Brief ↗
              </Link>
              <Link
                prefetch={false}
                className="outline"
                href={`/book?service=${featured.recommendedService}&look=${featured.slug}&artist=${featured.suggestedArtist}`}
              >
                Book This Look
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type BoardEntry = { name: string; note: string; swatch?: string };

function MoodboardTool() {
  const [boards, setBoards] = useState<BoardEntry[]>([]);
  const [title, setTitle] = useState("Sangeet Bronze & Jasmine");
  const [swatch, setSwatch] = useState("#B08548");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = JSON.parse(
          localStorage.getItem("xalveriq_moodboard") || "[]",
        );
        if (Array.isArray(saved) && saved.length) {
          setBoards(saved);
        } else {
          setBoards([
            {
              name: portfolioLooks[0].title,
              note: portfolioLooks[0].makeupSummary,
              swatch: portfolioLooks[0].palette[0].hex,
            },
            {
              name: portfolioLooks[6].title,
              note: portfolioLooks[6].makeupSummary,
              swatch: portfolioLooks[6].palette[0].hex,
            },
          ]);
        }
      } catch {
        /* ignore */
      }
    });
    return () => {
      active = false;
    };
  }, []);

  function persist(next: BoardEntry[]) {
    setBoards(next);
    try {
      localStorage.setItem("xalveriq_moodboard", JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  async function addEntry(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const entry: BoardEntry = {
      name: title.trim(),
      note: note.trim() || "Custom reference swatch & styling brief",
      swatch,
    };
    const next = [entry, ...boards];
    persist(next);
    setNote("");
    try {
      await api("customer/boards", {
        name: entry.name,
        note: `${entry.swatch} · ${entry.note}`,
      });
      setMsg("Pinned to Moodboard & synced with account.");
    } catch {
      setMsg("Pinned to local Moodboard.");
    }
  }

  return (
    <div className="split">
      <form className="panel" onSubmit={addEntry}>
        <small className="kicker">Curate References</small>
        <h2>Add to Moodboard</h2>
        <label>
          Quick-pin from Portfolio
          <select
            defaultValue=""
            onChange={(e) => {
              const found = portfolioLooks.find(
                (l) => l.slug === e.target.value,
              );
              if (!found) return;
              setTitle(found.title);
              setSwatch(found.palette[0].hex);
              setNote(`${found.makeupSummary} · ${found.hairstyleSummary}`);
            }}
          >
            <option value="">Choose a signature look...</option>
            {portfolioLooks.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.title} ({l.category})
              </option>
            ))}
          </select>
        </label>
        <label>
          Board Card Title
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={100}
          />
        </label>
        <label>
          Accent Colour Swatch
          <input
            type="color"
            value={swatch}
            onChange={(e) => setSwatch(e.target.value)}
          />
        </label>
        <label>
          Makeup, Hair & Outfit Notes
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Describe lip tone, floral details, saree drape..."
          />
        </label>
        <button className="btn">Pin to Moodboard</button>
        {msg && (
          <p role="status" className="status">
            {msg}
          </p>
        )}
      </form>

      <div>
        <div className="between" style={{ border: 0, paddingTop: 0 }}>
          <h2>Your Studio Moodboard ({boards.length})</h2>
          <button
            type="button"
            className="outline"
            onClick={() => window.print()}
          >
            <Printer size={15} /> Print Board
          </button>
        </div>
        <div className="moodboard-grid">
          {boards.map((b, i) => (
            <div key={b.name + i} className="panel moodboard-card">
              <div className="between" style={{ border: 0, padding: 0 }}>
                <span
                  className="swatch"
                  style={{ background: b.swatch || "#B8664E" }}
                />
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => persist(boards.filter((_, idx) => idx !== i))}
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <h3>{b.name}</h3>
              <p>{b.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const CONSULTANT_GUIDES: { topic: string; keywords: string[]; answer: string; link: string; linkLabel: string }[] = [
  {
    topic: "Long-wear bridal base for humid or outdoor venues",
    keywords: ["humid", "sweat", "long", "base", "waterproof", "outdoor", "day"],
    answer:
      "Use hydrating water-based prep rather than heavy oils, apply thin self-setting matte or airbrush layers, press translucent powder only along the T-zone and smile lines, and lock with a waterproof setting mist.",
    link: "/services/airbrush",
    linkLabel: "Explore Airbrush Service",
  },
  {
    topic: "Matching lip & eye shades with emerald or crimson outfits",
    keywords: ["emerald", "green", "red", "crimson", "paithani", "outfit", "lip", "saree"],
    answer:
      "Balance vivid jewel sarees by keeping either eyes or lips as the hero: emerald silk shines with warm terracotta-crimson lips and subtle bronze-gold lids, while crimson Banarasi pairs smoothly with winged black kohl and classic ruby.",
    link: "/ai-studio/outfit-matching",
    linkLabel: "Open Outfit Matcher",
  },
  {
    topic: "Daylight muhurat vs evening flash photography",
    keywords: ["light", "flash", "evening", "reception", "daylight", "photo"],
    answer:
      "In morning daylight, choose micro-fine pearl luminance without chunky glitter. For evening flash receptions, avoid SPF with high zinc/titanium flashback and blend contour higher on the cheekbone.",
    link: "/ai-studio/3d-beauty",
    linkLabel: "Test Lighting in 3D Studio",
  },
  {
    topic: "Hairstyles that support heavy dupattas & maang tikka",
    keywords: ["hair", "dupatta", "veil", "tikka", "bun", "jasmine", "heavy"],
    answer:
      "Anchor a cushioned low chignon or Ambada with a hidden horizontal braided track at the crown. This gives U-pins a firm anchor for heavy kundan matha pattis and double seedha-pallu drapes without pulling.",
    link: "/ai-studio/hairstyle",
    linkLabel: "Design Your Hairstyle",
  },
];

export function LocalBeautyConsultant() {
  const [question, setQuestion] = useState("");
  const [selectedGuide, setSelectedGuide] = useState(CONSULTANT_GUIDES[0]);

  function ask(e: FormEvent) {
    e.preventDefault();
    const q = question.toLowerCase();
    const found =
      CONSULTANT_GUIDES.find((g) =>
        g.keywords.some((kw) => q.includes(kw)),
      ) || CONSULTANT_GUIDES[0];
    setSelectedGuide(found);
  }

  return (
    <div className="split">
      <div className="panel">
        <small className="kicker">Atelier Guidance · Local Mode</small>
        <h2>Ask the Studio Consultant</h2>
        <p>
          Live cloud AI chat is not configured on this deployment, so our
          curated rules-based studio guide provides instant artist-authored
          advice below.
        </p>
        <div className="control-block">
          <span className="control-label">Popular Consultation Topics</span>
          <div className="filter-pills" style={{ marginTop: "8px" }}>
            {CONSULTANT_GUIDES.map((g) => (
              <button
                key={g.topic}
                type="button"
                className={
                  selectedGuide.topic === g.topic
                    ? "pill-btn active"
                    : "pill-btn"
                }
                onClick={() => setSelectedGuide(g)}
              >
                {g.topic}
              </button>
            ))}
          </div>
        </div>
        <form onSubmit={ask} style={{ marginTop: "14px" }}>
          <label>
            Or type your styling question
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. How to keep makeup sweat-proof for outdoor pheras?"
            />
          </label>
          <button className="btn">
            <Send size={15} /> Get Guidance
          </button>
        </form>
      </div>

      <div className="panel">
        <small className="kicker">Artist Recommendation</small>
        <h2>{selectedGuide.topic}</h2>
        <p>{selectedGuide.answer}</p>
        <div className="row" style={{ marginTop: "20px" }}>
          <Link prefetch={false} className="btn" href={selectedGuide.link}>
            {selectedGuide.linkLabel} ↗
          </Link>
          <Link prefetch={false} className="outline" href="/book">
            Book Trial & Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}

function ShadeFinderTool() {
  const [depth, setDepth] = useState("Medium");
  const [undertone, setUndertone] = useState("Warm Golden");
  const [skinType, setSkinType] = useState("Combination");

  const recommendations: Record<
    string,
    { lip: string; lipName: string; blush: string; blushName: string; eye: string; corrector: string }
  > = {
    "Warm Golden": {
      lip: "#9E372A",
      lipName: "Spiced Terracotta Crimson",
      blush: "#C8735C",
      blushName: "Warm Apricot Peach",
      eye: "#B08548",
      corrector: "Warm peach-orange micro-corrector beneath inner under-eye hollows.",
    },
    Olive: {
      lip: "#8D5650",
      lipName: "Muted Cinnamon Rosewood",
      blush: "#BF6D59",
      blushName: "Sun-Baked Terracotta",
      eye: "#8A6F4C",
      corrector: "Soft golden-neutralizer + peach veil to brighten olive shadows cleanly.",
    },
    Neutral: {
      lip: "#A84E5A",
      lipName: "Balanced Rosewood Satin",
      blush: "#D69086",
      blushName: "Dusty Petal Rose",
      eye: "#A87C64",
      corrector: "Neutral bisque concealer matching jawline depth.",
    },
    "Cool Rose": {
      lip: "#8C3B58",
      lipName: "Velvet Berry Mauve",
      blush: "#C97D89",
      blushName: "Cool Rosewater Flush",
      eye: "#8E7388",
      corrector: "Soft pink-bisque brightener for cool undertones.",
    },
  };

  const rec = recommendations[undertone] || recommendations["Warm Golden"];

  return (
    <div className="split">
      <div className="panel">
        <small className="kicker">Skin & Undertone Profiler</small>
        <h2>Find Your Shade Family</h2>
        <label>
          Skin Depth
          <select value={depth} onChange={(e) => setDepth(e.target.value)}>
            {["Fair", "Light-Medium", "Medium", "Tan", "Rich Deep"].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label>
          Undertone
          <select
            value={undertone}
            onChange={(e) => setUndertone(e.target.value)}
          >
            {["Warm Golden", "Olive", "Neutral", "Cool Rose"].map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </label>
        <label>
          Skin Texture & Finish Need
          <select
            value={skinType}
            onChange={(e) => setSkinType(e.target.value)}
          >
            {["Dry / Dehydrated", "Combination", "Oily / Humid Climate"].map(
              (s) => (
                <option key={s}>{s}</option>
              ),
            )}
          </select>
        </label>
      </div>

      <div className="panel">
        <small className="kicker">Matched Shade Profile</small>
        <h2>
          {depth} · {undertone}
        </h2>
        <p>
          <strong>Foundation Direction:</strong> Select a{" "}
          <em>{depth.toLowerCase()}</em> shade with{" "}
          <em>{undertone.toLowerCase()}</em> pigments in a{" "}
          {skinType.startsWith("Dry")
            ? "hydrating luminous serum finish"
            : skinType.startsWith("Oily")
              ? "soft-matte oil-controlling airbrush finish"
              : "skin-like satin finish"}
          . Test along the jawline in natural window daylight.
        </p>
        <p>
          <strong>Corrector Tip:</strong> {rec.corrector}
        </p>
        <div className="between">
          <span className="swatch" style={{ background: rec.lip }} />
          <span>
            Lip: {rec.lipName} ({rec.lip})
          </span>
        </div>
        <div className="between">
          <span className="swatch" style={{ background: rec.blush }} />
          <span>
            Blush: {rec.blushName} ({rec.blush})
          </span>
        </div>
        <div className="between">
          <span className="swatch" style={{ background: rec.eye }} />
          <span>Eye Shimmer Accent ({rec.eye})</span>
        </div>
        <div className="row" style={{ marginTop: "18px" }}>
          <Link
            prefetch={false}
            className="btn"
            href={`/ai-studio/virtual-makeup?lip=${rec.lip.slice(1)}`}
          >
            <Sparkles size={15} /> Try Lip in Mirror
          </Link>
          <Link prefetch={false} className="outline" href="/book?service=trial">
            Book Shade Trial
          </Link>
        </div>
      </div>
    </div>
  );
}

const PRODUCT_TYPES = [
  {
    category: "Complexion & Prep",
    finish: "Satin",
    item: "Barrier-Hydrating Peptide Primer + Luminous Satin HD Foundation",
    why: "Prevents flashback while gripping thinly over texture and smile lines.",
    tool: "Dense flat-top buffing kabuki + damp latex-free sponge",
  },
  {
    category: "Complexion & Prep",
    finish: "Soft Matte",
    item: "Velvet Silicone-Free Blur Primer + Micro-Fine Loose Setting Powder",
    why: "Absorbs ceremony humidity without chalky cast in flash photography.",
    tool: "Velour puff press on T-zone + tapered setting brush",
  },
  {
    category: "Lips",
    finish: "Soft Matte",
    item: "Transfer-Proof Velvet Lip Crème + Precision Lip Contour Pencil",
    why: "Lasts 8+ hours through rituals and dining without feathering.",
    tool: "Flat synthetic lip detailer brush",
  },
  {
    category: "Lips",
    finish: "Dewy",
    item: "Peptide Plumping Lip Stain + Non-Sticky Cushion Gloss",
    why: "Delivers mirror-like editorial fullness for soft glam & daytime vows.",
    tool: "Doe-foot + fingertip blot",
  },
  {
    category: "Eyes",
    finish: "Satin",
    item: "Waterproof Gel Kohl Pencil + Pressed Metallic Foil Shadow",
    why: "Locks crisp Bengali/Maharashtrian wings against tears and heat.",
    tool: "Angled micro-liner + flat synthetic shader brush",
  },
  {
    category: "Cheeks",
    finish: "Dewy",
    item: "Liquid Serum Cheek Tint + Finely Milled Champagne Baked Highlight",
    why: "Melts into skin seamlessly without disturbing base coverage.",
    tool: "Stippling duo-fibre cheek brush + fan highlight brush",
  },
];

function ProductFinderTool() {
  const [cat, setCat] = useState("All");
  const [finish, setFinish] = useState("All");

  const filtered = PRODUCT_TYPES.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (finish === "All" || p.finish === finish),
  );

  return (
    <div className="split">
      <div className="panel">
        <small className="kicker">Studio Kit Guidance</small>
        <h2>Curated Product Finder</h2>
        <p>
          Filter by beauty step and desired finish to plan your bridal kit or
          trial checklist.
        </p>
        <label>
          Category
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            {["All", "Complexion & Prep", "Lips", "Eyes", "Cheeks"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Finish Preference
          <select value={finish} onChange={(e) => setFinish(e.target.value)}>
            {["All", "Dewy", "Satin", "Soft Matte"].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <Link prefetch={false} className="btn" href="/book?service=trial">
          <Calendar size={15} /> Book Kit Consultation
        </Link>
      </div>

      <div>
        <h2>Recommended Formulas ({filtered.length})</h2>
        {filtered.map((p) => (
          <div key={p.item} className="panel">
            <div className="between" style={{ border: 0, padding: 0 }}>
              <small className="kicker">{p.category}</small>
              <span className="tag-chip">{p.finish}</span>
            </div>
            <h3>{p.item}</h3>
            <p>{p.why}</p>
            <small>
              <Check size={13} style={{ marginRight: "4px" }} />
              Recommended Tool: {p.tool}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StyleTool({ mode }: { mode: string }) {
  if (mode === "outfit-matching") return <OutfitMatchingTool />;
  if (mode === "bridal-look") return <BridalLookTool />;
  if (mode === "moodboard") return <MoodboardTool />;
  if (mode === "shade-finder") return <ShadeFinderTool />;
  if (mode === "product-finder") return <ProductFinderTool />;
  return <LocalBeautyConsultant />;
}
