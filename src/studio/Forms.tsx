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
export function Book({
  service,
  estimate = false,
  logged,
  artist,
  list = services,
}: {
  service?: string;
  estimate?: boolean;
  logged: boolean;
  artist?: string;
  list?: typeof services;
}) {
  const router = useRouter();
  const [s, setS] = useState(
      list.find((v) => v.id === service)?.id || "bridal",
    ),
    [slot, setSlot] = useState<Slot | null>(null),
    [q, setQ] = useState<Quote>(),
    [message, set] = useState(""),
    [busy, wait] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const p = {
      service: s,
      people: Number(f.get("people") || 1),
      events: Number(f.get("events") || 1),
      km: Number(f.get("km")),
      extras: f.getAll("extras"),
    };
    wait(true);
    set("");
    try {
      if (q && !estimate) {
        const r = await api<{ id: string }>("bookings", {
          ...p,
          ...slot,
          total: q.total,
          details: f.get("details"),
          terms: f.has("terms"),
        });
        router.push("/booking-success?id=" + r.id);
      } else setQ(await api<Quote>("quotes", p));
    } catch (e) {
      set(error(e));
      setQ(undefined);
    } finally {
      wait(false);
    }
  }
  return (
    <form
      onSubmit={submit}
      className="split"
      onChange={(e) => {
        if (e.target.getAttribute("name") !== "terms") setQ(undefined);
      }}
    >
      <div>
        <label>
          Service
          <select value={s} onChange={(e) => setS(e.target.value)}>
            {list.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} · {money(v.price * 100)}
              </option>
            ))}
          </select>
        </label>
        {estimate ? (
          <>
            {["people", "events"].map((key, i) => (
              <label key={key}>
                Number of {key}
                <input
                  type="number"
                  name={key}
                  defaultValue="1"
                  min="1"
                  max={i ? 10 : 20}
                  required
                />
              </label>
            ))}
          </>
        ) : (
          <>
            <Scheduler pick={setSlot} artist={artist} />
            <label>
              Event, venue and preferred look
              <textarea name="details" maxLength={1200} required />
            </label>
          </>
        )}
        <label>
          Round trip travel in km · ₹20/km
          <input
            name="km"
            type="number"
            min="0"
            max="3000"
            defaultValue="0"
            required
          />
        </label>
        <h3>Personalize your package</h3>
        {Object.entries(extras).map(([k, v]) => (
          <label key={k}>
            <input type="checkbox" name="extras" value={k} />
            {k} · {money(v * 100)}
          </label>
        ))}
      </div>
      <div className="panel">
        <small>Demonstration · INR</small>
        <h2>Your estimate</h2>
        {q ? (
          <>
            {Object.entries(q.lines).map(([k, v]) => (
              <div key={k} className="between">
                {k}
                <b>{money(v)}</b>
              </div>
            ))}
            <h3>Total {money(q.total)}</h3>
            <p>
              Deposit {money(q.deposit)} · Balance {money(q.total - q.deposit)}
            </p>
            <p>
              Valid until{" "}
              {new Date(q.expires).toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
              })}{" "}
              IST
            </p>
            <button type="button" onClick={() => print()}>
              Print / Save PDF ↗
            </button>
            {!estimate && logged && (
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
          </>
        ) : (
          <p>
            Review an itemized quote before requesting an appointment. Demo
            prices exclude tax. Each booking reserves one artist for one person
            and event.
          </p>
        )}
        <div className="row">
          {q && estimate ? (
            <Link prefetch={false} className="btn" href={"/book?service=" + s}>
              Book one appointment
            </Link>
          ) : q && !logged ? (
            <Link prefetch={false} className="btn" href="/login?next=book">
              Sign in to book
            </Link>
          ) : (
            <button className="btn" disabled={busy}>
              {q ? "Request manual confirmation" : "Review quotation"}
            </button>
          )}
          <Link prefetch={false} href="/consultation">
            Custom quote ↗
          </Link>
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
