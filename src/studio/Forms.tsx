"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, FormEvent, useEffect } from "react";
import {
  Booking,
  Quote,
  money,
  services,
  extras,
  slots,
  artists,
  events,
  looks,
  slug,
} from "./catalog";
import { api, error } from "./client";
export function Auth({
  mode,
  next = "dashboard",
}: {
  mode: string;
  next?: string;
}) {
  const router = useRouter();
  const [message, set] = useState("");
  const contact = ["consultation", "contact"].includes(mode),
    ai = mode === "ai";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    set("Working…");
    try {
      const r = await api<{ answer?: string }>(
        ai ? "ai/chat" : contact ? "consultation" : mode,
        { ...data, consent: true },
      );
      if (contact || ai)
        set(
          r.answer || "Enquiry saved to the local demo. No message was sent.",
        );
      else
        router.push(
          "/" +
            (/^[a-z0-9/-]+$/.test(next) && !next.startsWith("/")
              ? next
              : "dashboard"),
        );
    } catch (e) {
      set(error(e));
    }
  }
  return (
    <form className="panel" onSubmit={submit}>
      {!ai && (
        <label>
          Email
          <input name="email" type="email" required />
        </label>
      )}
      {contact || ai ? (
        <>
          <label>
            {ai
              ? "Ask about a technique or look"
              : "Event, date and styling needs"}
            <textarea
              name={ai ? "prompt" : "details"}
              required
              maxLength={1200}
            />
          </label>
          <label>
            <input type="checkbox" required />
            {ai
              ? "Send this text to OpenAI for styling advice. Omit personal details."
              : "Store this sample enquiry locally for review."}
          </label>
        </>
      ) : (
        <label>
          Password · at least 10 characters
          <input
            name="password"
            type="password"
            minLength={10}
            maxLength={128}
            required
          />
        </label>
      )}
      <div className="row">
        <button className="btn">
          {ai
            ? "Ask consultant"
            : contact
              ? "Save enquiry"
              : mode === "login"
                ? "Sign in"
                : "Create account"}
        </button>
        {!contact && !ai && (
          <Link
            prefetch={false}
            href={
              "/" +
              (mode === "login" ? "register" : "login") +
              "?next=" +
              encodeURIComponent(next)
            }
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </Link>
        )}
      </div>
      <p role="status">{message}</p>
    </form>
  );
}
type Slot = { date: string; artist: string; time: string };
export function Scheduler({
  pick,
  artist,
}: {
  pick: (p: Slot | null) => void;
  artist?: string;
}) {
  const [date, setDate] = useState(""),
    [list, setList] = useState<Slot[]>([]),
    [msg, set] = useState("");
  useEffect(() => {
    if (!date) return;
    let active = true;
    api<Slot[]>("availability?date=" + date)
      .then((l) => {
        if (active) {
          setList(l);
          set(l.length ? "" : "No appointments available");
        }
      })
      .catch((e) => set(error(e)));
    return () => {
      active = false;
    };
  }, [date]);
  return (
    <>
      <label>
        Appointment date · Asia/Kolkata
        <input
          type="date"
          required
          value={date}
          onChange={(e) => {
            setList([]);
            pick(null);
            setDate(e.target.value);
          }}
        />
      </label>
      {date && (
        <label>
          Available time and demo artist
          <select
            key={date}
            required
            defaultValue=""
            onChange={(e) => pick(list[Number(e.target.value)] || null)}
          >
            <option value="" disabled>
              Select a slot
            </option>
            {list.map((s, i) => (
              <option key={i} value={i}>
                {s.time} · {s.artist}
                {s.artist === artist ? " (preferred)" : ""}
              </option>
            ))}
          </select>
        </label>
      )}
      <p role="status">{msg}</p>
    </>
  );
}
type DemoBookingResult = {
  ok: boolean;
  mode: string;
  reference: string;
  booking: {
    fullName: string;
    email: string;
    phone: string;
    eventType: string;
    service: string;
    look: string;
    artist: string;
    date: string;
    time: string;
    venue: string;
    people: number;
    events: number;
    budget: string;
    hairstyleRequired: boolean;
    drapingRequired: boolean;
    details: string;
  };
  estimate: Quote;
};

const EVENT_TYPES = [
  "Bridal",
  "Engagement",
  "Reception",
  "Party",
  ...events.filter(
    (e) => !["Engagement", "Wedding", "Reception"].includes(e),
  ),
  "Editorial",
];

const BUDGET_RANGES = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000+",
];

export function Book({
  service,
  estimate = false,
  logged,
  configured = true,
  artist,
  look,
  userEmail = "",
  initialPeople = 1,
  initialEvents = 1,
  initialKm = 0,
  initialExtras = [],
  list = services,
}: {
  service?: string;
  estimate?: boolean;
  logged: boolean;
  configured?: boolean;
  artist?: string;
  look?: string;
  userEmail?: string;
  initialPeople?: number;
  initialEvents?: number;
  initialKm?: number;
  initialExtras?: string[];
  list?: typeof services;
}) {
  const router = useRouter();
  const [s, setS] = useState(
    list.find((v) => v.id === service)?.id || "bridal",
  );
  const [selectedLook, setSelectedLook] = useState(
    looks.find((l) => slug(l) === look || l === look) || "",
  );
  const [preferredArtist, setPreferredArtist] = useState(
    artists.includes(artist || "") ? artist! : "Any Available",
  );
  const [eventType, setEventType] = useState("Bridal");
  const [people, setPeople] = useState(
    Math.min(20, Math.max(1, initialPeople || 1)),
  );
  const [eventCount, setEventCount] = useState(
    Math.min(10, Math.max(1, initialEvents || 1)),
  );
  const [km, setKm] = useState(Math.min(3000, Math.max(0, initialKm || 0)));
  const [hairRequired, setHairRequired] = useState(
    initialExtras.includes("Hair"),
  );
  const [drapingRequired, setDrapingRequired] = useState(
    initialExtras.includes("Draping"),
  );
  const [selectedExtras, setSelectedExtras] = useState<string[]>(
    initialExtras.filter((x) => !["Hair", "Draping"].includes(x)),
  );
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(userEmail);
  const [phone, setPhone] = useState("");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState("");
  const [slotList, setSlotList] = useState<Slot[]>([]);
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [slotMsg, setSlotMsg] = useState("");
  const [details, setDetails] = useState("");

  const [q, setQ] = useState<Quote>();
  const [confirmed, setConfirmed] = useState<DemoBookingResult | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  // Fetch available slots whenever date changes
  useEffect(() => {
    if (!date || estimate) return;
    let active = true;
    api<Slot[]>("availability?date=" + date)
      .then((res) => {
        if (!active) return;
        setSlotList(res);
        if (!res.length) {
          setSlotMsg("No slots left on this date. Choose another date.");
        } else {
          setSlotMsg("");
          const match =
            preferredArtist !== "Any Available"
              ? res.find((r) => r.artist === preferredArtist)
              : res[0];
          if (match) setSelectedTime(match.time);
        }
      })
      .catch(() => {
        if (active) setSlotList([]);
      });
    return () => {
      active = false;
    };
  }, [date, estimate, preferredArtist]);

  const allExtras = Array.from(
    new Set([
      ...selectedExtras,
      ...(hairRequired ? ["Hair"] : []),
      ...(drapingRequired ? ["Draping"] : []),
    ]),
  );

  // Instant live preview calculation (mirrors server quote logic)
  const activeService = list.find((v) => v.id === s) || list[0];
  const count = people * eventCount;
  const liveLines: Record<string, number> = {
    [`${activeService.name} × ${count}`]: activeService.price * 100 * count,
  };
  for (const key of allExtras) {
    if (key in extras) {
      liveLines[key] =
        extras[key as keyof typeof extras] * count * 100;
    }
  }
  if (km > 0) liveLines.Travel = km * 2000;
  const liveTotal = Object.values(liveLines).reduce((a, b) => a + b, 0);
  const liveDeposit = Math.ceil(liveTotal * 0.25);

  const estimatorHref =
    "/ai-studio/price-estimator?service=" +
    encodeURIComponent(s) +
    "&people=" +
    people +
    "&events=" +
    eventCount +
    "&km=" +
    km +
    "&extras=" +
    encodeURIComponent(allExtras.join(","));

  const bookFromEstimateHref =
    "/book?service=" +
    encodeURIComponent(s) +
    "&people=" +
    people +
    "&events=" +
    eventCount +
    "&km=" +
    km +
    "&extras=" +
    encodeURIComponent(allExtras.join(","));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);

    if (estimate) {
      setBusy(true);
      setMessage("");
      try {
        const res = await api<Quote>("quotes", {
          service: s,
          people,
          events: eventCount,
          km,
          extras: allExtras,
        });
        setQ(res);
      } catch (err) {
        setMessage(error(err));
      } finally {
        setBusy(false);
      }
      return;
    }

    // Client-side validation for booking flow
    if (fullName.trim().length < 2) {
      setMessage("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      setMessage("Please enter a valid phone number (7–20 digits).");
      return;
    }
    if (!date) {
      setMessage("Please select an event date.");
      return;
    }
    if (venue.trim().length < 2) {
      setMessage("Please enter your venue or city/location.");
      return;
    }
    if (!f.has("terms")) {
      setMessage("Please accept the terms and cancellation policy.");
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const assignedArtist =
        preferredArtist === "Any Available"
          ? slotList.find((sl) => sl.time === selectedTime)?.artist ||
            artists[0]
          : preferredArtist;

      // If DB is ready, user is signed in, and it's a single-slot booking, record in the bookings ledger
      if (
        configured &&
        logged &&
        people === 1 &&
        eventCount === 1 &&
        preferredArtist !== "Any Available"
      ) {
        const quoteRes =
          q ||
          (await api<Quote>("quotes", {
            service: s,
            people: 1,
            events: 1,
            km,
            extras: allExtras,
          }));
        const summaryDetails = [
          `${fullName.trim()} (${phone.trim()})`,
          `Event: ${eventType}`,
          selectedLook ? `Look: ${selectedLook}` : "",
          `Venue: ${venue.trim()}`,
          `Budget: ${budget}`,
          details.trim(),
        ]
          .filter(Boolean)
          .join(" · ")
          .slice(0, 1200);

        const r = await api<{ id: string }>("bookings", {
          service: s,
          people: 1,
          events: 1,
          km,
          extras: allExtras,
          artist: assignedArtist,
          date,
          time: selectedTime,
          total: quoteRes.total,
          details: summaryDetails,
          terms: true,
        });
        router.push("/booking-success?id=" + r.id);
        return;
      }

      // Demo-safe / guest / multi-person booking submission
      const result = await api<DemoBookingResult>("demo-booking", {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        eventType,
        service: s,
        look: selectedLook,
        artist: preferredArtist,
        date,
        time: selectedTime,
        venue: venue.trim(),
        people,
        events: eventCount,
        budget,
        hairstyleRequired: hairRequired,
        drapingRequired,
        extras: selectedExtras,
        km,
        details: details.trim(),
        terms: true,
      });
      try {
        const prev = JSON.parse(
          localStorage.getItem("xalveriq_demo_bookings") || "[]",
        );
        localStorage.setItem(
          "xalveriq_demo_bookings",
          JSON.stringify([result, ...prev].slice(0, 10)),
        );
      } catch {
        /* ignore */
      }
      setConfirmed(result);
    } catch (err) {
      setMessage(error(err));
    } finally {
      setBusy(false);
    }
  }

  if (confirmed) {
    const b = confirmed.booking;
    const est = confirmed.estimate;
    const bookedService = list.find((v) => v.id === b.service);
    return (
      <div className="panel narrow">
        <small className="kicker">
          {confirmed.mode === "stored"
            ? "Request Recorded · Studio CRM"
            : "Demo Mode · Instant Confirmation"}
        </small>
        <h2>Appointment Request Confirmed</h2>
        <p>
          Reference <strong>{confirmed.reference}</strong> · Thank you,{" "}
          <strong>{b.fullName}</strong>. Your booking brief has been validated
          and logged.
        </p>

        <div className="notes-grid" style={{ margin: "20px 0" }}>
          <div className="note-box">
            <strong>Service & Look</strong>
            <p>
              {bookedService?.name || b.service}
              {b.look ? ` · ${b.look}` : ""} ({b.eventType})
            </p>
          </div>
          <div className="note-box">
            <strong>Date, Time & Artist</strong>
            <p>
              {b.date} · {b.time} IST · {b.artist}
            </p>
          </div>
          <div className="note-box">
            <strong>Venue & Party Size</strong>
            <p>
              {b.venue} · {b.people} {b.people === 1 ? "person" : "people"} ·{" "}
              {b.events} {b.events === 1 ? "event" : "events"}
            </p>
          </div>
          <div className="note-box">
            <strong>Styling Options & Budget</strong>
            <p>
              Hairstyling: {b.hairstyleRequired ? "Yes" : "No"} · Draping:{" "}
              {b.drapingRequired ? "Yes" : "No"} · Budget: {b.budget}
            </p>
          </div>
        </div>

        <div className="panel" style={{ background: "#faf9f6", margin: "16px 0" }}>
          <h3>Itemized Estimate Summary</h3>
          {Object.entries(est.lines).map(([k, v]) => (
            <div key={k} className="between">
              <span>{k}</span>
              <b>{money(v)}</b>
            </div>
          ))}
          <div className="between">
            <strong>Estimated Total</strong>
            <strong>{money(est.total)}</strong>
          </div>
          <p>
            Suggested Booking Deposit (25%): {money(est.deposit)} · Balance:{" "}
            {money(est.total - est.deposit)}
          </p>
        </div>

        <div className="row">
          <button
            type="button"
            className="btn"
            onClick={() => window.print()}
          >
            Print Confirmation Summary
          </button>
          <button
            type="button"
            className="outline"
            onClick={() => setConfirmed(null)}
          >
            Book Another Session
          </button>
          <Link prefetch={false} className="outline" href="/ai-studio">
            Explore AI Beauty Lab ↗
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="split"
      onChange={() => {
        setQ(undefined);
      }}
    >
      <div>
        {!estimate && (
          <div className="panel" style={{ marginTop: 0 }}>
            <small className="kicker">
              {configured && logged
                ? "Studio Database Connected"
                : "Interactive Booking · Demo-Safe Mode"}
            </small>
            <p style={{ margin: "8px 0 0" }}>
              {configured && logged
                ? "Signed-in single-slot requests are saved directly to your dashboard."
                : "Complete your details below for instant validation, itemized pricing, and a booking confirmation summary."}
            </p>
          </div>
        )}

        {!estimate && (
          <>
            <div className="two-col">
              <label>
                Full Name *
                <input
                  name="fullName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="e.g. Ananya Deshmukh"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </label>
              <label>
                Phone Number *
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="e.g. +91 98200 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
            </div>
            <label>
              Email Address *
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </>
        )}

        <div className={estimate ? "" : "two-col"}>
          {!estimate && (
            <label>
              Event Type *
              <select
                name="eventType"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
              >
                {EVENT_TYPES.map((ev) => (
                  <option key={ev} value={ev}>
                    {ev}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            Service *
            <select value={s} onChange={(e) => setS(e.target.value)}>
              {list.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} · {money(v.price * 100)}
                </option>
              ))}
            </select>
          </label>
        </div>

        {!estimate && (
          <div className="two-col">
            <label>
              Preferred Makeover Look
              <select
                name="look"
                value={selectedLook}
                onChange={(e) => setSelectedLook(e.target.value)}
              >
                <option value="">Bespoke / Decide at Consultation</option>
                {looks.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Preferred Artist
              <select
                name="artist"
                value={preferredArtist}
                onChange={(e) => setPreferredArtist(e.target.value)}
              >
                <option value="Any Available">Any Available Artist</option>
                {artists.map((a) => (
                  <option key={a} value={a}>
                    {a} · {a === "Mira" ? "Bridal Lead" : "Editorial Lead"}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <div className="two-col">
          <label>
            Number of people
            <input
              type="number"
              name="people"
              value={people}
              min="1"
              max="20"
              required
              onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>
          <label>
            Number of events
            <input
              type="number"
              name="events"
              value={eventCount}
              min="1"
              max="10"
              required
              onChange={(e) =>
                setEventCount(Math.max(1, Number(e.target.value) || 1))
              }
            />
          </label>
        </div>

        {!estimate && (
          <>
            <div className="two-col">
              <label>
                Event Date · Asia/Kolkata *
                <input
                  type="date"
                  name="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label>
                Preferred Time Slot *
                <select
                  name="time"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                >
                  {(slotList.length
                    ? Array.from(new Set(slotList.map((sl) => sl.time)))
                    : slots
                  ).map((t) => (
                    <option key={t} value={t}>
                      {t} IST
                    </option>
                  ))}
                  <option value="Flexible">Flexible Timing</option>
                </select>
              </label>
            </div>
            {slotMsg && <p role="status">{slotMsg}</p>}

            <div className="two-col">
              <label>
                Venue or Location *
                <input
                  name="venue"
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  placeholder="e.g. Taj Mahal Palace, Mumbai / Studio"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                />
              </label>
              <label>
                Estimated Budget
                <select
                  name="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="two-col">
              <label>
                Hairstyling Required?
                <select
                  name="hairstyleRequired"
                  value={hairRequired ? "yes" : "no"}
                  onChange={(e) => setHairRequired(e.target.value === "yes")}
                >
                  <option value="no">No — Makeup only</option>
                  <option value="yes">Yes — Add Hairstyling (+₹2,000)</option>
                </select>
              </label>
              <label>
                Saree / Dupatta Draping Required?
                <select
                  name="drapingRequired"
                  value={drapingRequired ? "yes" : "no"}
                  onChange={(e) => setDrapingRequired(e.target.value === "yes")}
                >
                  <option value="no">No</option>
                  <option value="yes">Yes — Add Draping (+₹1,500)</option>
                </select>
              </label>
            </div>
          </>
        )}

        <label>
          Round trip travel in km · ₹20/km
          <input
            name="km"
            type="number"
            min="0"
            max="3000"
            value={km}
            required
            onChange={(e) => setKm(Math.max(0, Number(e.target.value) || 0))}
          />
        </label>

        <h3>Personalize your package</h3>
        {(estimate
          ? Object.entries(extras)
          : Object.entries(extras).filter(
              ([k]) => !["Hair", "Draping"].includes(k),
            )
        ).map(([k, v]) => {
          const checked =
            k === "Hair"
              ? hairRequired
              : k === "Draping"
                ? drapingRequired
                : selectedExtras.includes(k);
          return (
            <label key={k}>
              <input
                type="checkbox"
                name="extras"
                value={k}
                checked={checked}
                onChange={(e) => {
                  const on = e.target.checked;
                  if (k === "Hair") setHairRequired(on);
                  else if (k === "Draping") setDrapingRequired(on);
                  else
                    setSelectedExtras((prev) =>
                      on ? [...prev, k] : prev.filter((x) => x !== k),
                    );
                }}
              />
              {k} · {money(v * 100)}
            </label>
          );
        })}

        {!estimate && (
          <label>
            Additional Notes & Reference Brief
            <textarea
              name="details"
              rows={3}
              maxLength={1200}
              placeholder="Share outfit colours, skin sensitivities, timing constraints, or trial preferences..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </label>
        )}
      </div>

      <div className="panel">
        <small>Demonstration · INR</small>
        <h2>Your estimate</h2>
        {Object.entries(q ? q.lines : liveLines).map(([k, v]) => (
          <div key={k} className="between">
            <span>{k}</span>
            <b>{money(v)}</b>
          </div>
        ))}
        <h3>Total {money(q ? q.total : liveTotal)}</h3>
        <p>
          Deposit {money(q ? q.deposit : liveDeposit)} · Balance{" "}
          {money((q ? q.total : liveTotal) - (q ? q.deposit : liveDeposit))}
        </p>
        {q && (
          <p>
            Valid until{" "}
            {new Date(q.expires).toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata",
            })}{" "}
            IST
          </p>
        )}

        {!estimate && (
          <label>
            <input type="checkbox" name="terms" required />I accept the{" "}
            <Link prefetch={false} target="_blank" href="/terms">
              terms
            </Link>{" "}
            and{" "}
            <Link prefetch={false} target="_blank" href="/cancellation">
              cancellation policy
            </Link>
            .
          </label>
        )}

        <div className="row" style={{ marginTop: "14px" }}>
          {estimate ? (
            <>
              <button className="btn" disabled={busy}>
                {busy ? "Calculating…" : "Review quotation"}
              </button>
              <Link prefetch={false} className="outline" href={bookFromEstimateHref}>
                Continue to Booking ↗
              </Link>
            </>
          ) : (
            <>
              <button className="btn" disabled={busy}>
                {busy ? "Submitting…" : "Confirm Booking Request"}
              </button>
              <Link prefetch={false} className="outline" href={estimatorHref}>
                Estimate your price ↗
              </Link>
            </>
          )}
          <button
            type="button"
            className="outline"
            onClick={() => print()}
          >
            Print / Save PDF
          </button>
        </div>
        <p role="status" className="status">
          {message}
        </p>
      </div>
    </form>
  );
}
export function Print() {
  return (
    <button className="btn" onClick={() => window.print()}>
      Print / PDF
    </button>
  );
}
export function Action({
  path,
  data,
  text,
  method = "POST",
  to,
}: {
  path: string;
  data: unknown;
  text: string;
  method?: string;
  to?: string;
}) {
  const [msg, set] = useState("");
  return (
    <>
      <button
        className="outline"
        onClick={async () => {
          try {
            await api(path, data, method);
            if (to) location.assign(to);
            else location.reload();
          } catch (e) {
            set(error(e));
          }
        }}
      >
        {text}
      </button>
      <span role="status">{msg}</span>
    </>
  );
}
export function Appointment({
  b,
  checkout,
}: {
  b: Booking;
  checkout: boolean;
}) {
  const [slot, pick] = useState<Slot | null>(null),
    [message, set] = useState("");
  async function pay(full: boolean) {
    try {
      const o = await api<{ order: string; key: string; amount: number }>(
        "payments/order",
        { id: b.id, full },
      );
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onerror = () => set("Unable to load checkout");
      script.onload = () => {
        const Gateway = (
          window as unknown as Window & {
            Razorpay: new (opt: object) => { open: () => void };
          }
        ).Razorpay;
        new Gateway({
          key: o.key,
          order_id: o.order,
          amount: o.amount,
          currency: "INR",
          handler: async (data: unknown) => {
            try {
              await api("payments/verify", data);
              location.reload();
            } catch (e) {
              set(error(e));
            }
          },
        }).open();
      };
      document.head.append(script);
    } catch (e) {
      set(error(e));
    }
  }
  return (
    <div className="panel">
      <small>{b.status}</small>
      <h2>
        {b.service} with {b.artist}
      </h2>
      <p>
        {b.date} · {b.time} IST · {b.details}
      </p>
      <p>Reference {b.id}</p>
      <p>
        Total {money(b.total)} · Paid {money(b.paid)} · Due{" "}
        {money(b.total - b.paid)}
      </p>
      <button onClick={() => print()}>Print statement ↗</button>
      {b.status !== "Cancelled" &&
        (checkout ? (
          <div className="row">
            {!b.paid && (
              <button className="btn" onClick={() => pay(false)}>
                Test deposit {money(b.deposit)}
              </button>
            )}
            {b.total > b.paid && (
              <button className="outline" onClick={() => pay(true)}>
                Test full balance
              </button>
            )}
            <p role="status">{message}</p>
          </div>
        ) : (
          <>
            <p>
              <Link prefetch={false} href={"/checkout/" + b.id}>
                Test checkout ↗
              </Link>
            </p>
            {!b.paid && (
              <>
                <Scheduler pick={pick} />
                <div className="row">
                  {slot && (
                    <Action
                      text="Reschedule"
                      path={"bookings/" + b.id + "/reschedule"}
                      data={slot}
                    />
                  )}
                  <Action
                    text="Cancel appointment"
                    path={"bookings/" + b.id + "/cancel"}
                    data={{}}
                  />
                </div>
              </>
            )}
          </>
        ))}
    </div>
  );
}
export function Manage({
  mode,
  artist,
  list = services,
}: {
  mode: string;
  artist?: string;
  list?: typeof services;
}) {
  const [msg, set] = useState("");
  return (
    <form
      className="panel"
      onSubmit={async (e) => {
        e.preventDefault();
        const data: Record<string, unknown> = Object.fromEntries(
          new FormData(e.currentTarget),
        );
        for (const key of ["stock", "amount", "image"])
          if (key in data) data[key] = Number(data[key]);
        try {
          await api(
            mode === "blocks" ? "artist/blocks" : "admin/" + mode,
            data,
          );
          location.reload();
        } catch (e) {
          set(error(e));
        }
      }}
    >
      {mode === "services" ? (
        <>
          <label>
            Service
            <select name="service">
              {list.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} · ₹{s.price}
                </option>
              ))}
            </select>
          </label>
          <label>
            New INR price
            <input required name="amount" type="number" min="1" />
          </label>
        </>
      ) : mode === "blocks" ? (
        <>
          <input type="hidden" value={artist || artists[0]} name="artist" />
          <label>
            Day off
            <input name="date" type="date" required />
          </label>
          <label>
            Block time
            <select name="time">
              {slots.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </>
      ) : mode === "inventory" ? (
        <>
          <label>
            Product
            <input name="name" required />
          </label>
          <label>
            Stock
            <input name="stock" type="number" min="0" required />
          </label>
          <label>
            Expiry
            <input name="expiry" type="date" required />
          </label>
        </>
      ) : (
        <>
          <label>
            Collection slug
            <input name="name" required />
          </label>
          <label>
            Caption
            <input name="note" required />
          </label>
          <label>
            Demo portrait number
            <input name="image" type="number" min="0" max="5" required />
          </label>
        </>
      )}
      <button className="btn">Save {mode}</button>
      <p role="status">{msg}</p>
    </form>
  );
}
