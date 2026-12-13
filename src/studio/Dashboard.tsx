import Link from "next/link";
import { all, records, catalog } from "./db";
import { menus, Booking, money, artists } from "./catalog";
import { Manage, Action, Print } from "./Forms";
export default async function Dashboard({
  group,
  tab,
  email,
  artist,
}: {
  group: string;
  tab: string;
  email: string;
  artist: string;
}) {
  const admin = group === "admin",
    staff = group === "artist-dashboard";
  const rows = (await all(
    "SELECT * FROM bookings" +
      (admin ? "" : staff ? " WHERE artist=?" : " WHERE owner=?") +
      " ORDER BY date,time",
    ...(admin ? [] : [staff ? artist : email]),
  )) as unknown as Booking[];
  const leads = admin ? await records("leads") : [];
  const total = rows.reduce((a, b) => a + b.paid, 0),
    due = rows.reduce(
      (a, b) => a + (b.status === "Cancelled" ? 0 : b.total - b.paid),
      0,
    );
  async function content() {
    if (tab === "payments" || tab === "invoices" || tab === "earnings") {
      const payments = await all(
        "SELECT o.*,b.artist,b.service,b.owner,b.date FROM orders o JOIN bookings b ON b.id=o.booking WHERE o.payment IS NOT NULL" +
          (admin ? "" : staff ? " AND b.artist=?" : " AND b.owner=?"),
        ...(admin ? [] : [staff ? artist : email]),
      );
      return (
        <>
          <h2>
            {tab === "earnings"
              ? "Gross receipts"
              : tab === "invoices"
                ? "Demo invoices"
                : "Captured transactions"}
          </h2>
          {!payments.length && (
            <p>
              No captured test payments. Manual requests appear under bookings.
            </p>
          )}
          {payments.map((p) => (
            <article key={String(p.id)} className="panel">
              <small>Demo ? payment {String(p.payment)}</small>
              <h3>
                {String(p.service)} ? {money(Number(p.amount))}
              </h3>
              <p>
                {String(p.owner)} ? {String(p.artist)} ? {String(p.date)} IST
              </p>
              <p>
                Booking {String(p.booking)} ? Order {String(p.id)}
              </p>
              <p>Payment recorded in test mode. No tax invoice issued.</p>
            </article>
          ))}
          {payments.length > 0 && <Print />}
        </>
      );
    }
    if (tab === "services")
      return <Manage mode="services" list={await catalog()} />;
    if (tab === "leads")
      return leads.length ? (
        leads.map((r) => (
          <div className="panel" key={String(r.id)}>
            <h3>
              {r.data.email} · {r.data.stage}
            </h3>
            <p>{r.data.details}</p>
            <div className="row">
              {[
                "New",
                "Contacted",
                "Consultation",
                "Quoted",
                "Negotiation",
                "Confirmed",
                "Lost",
              ].map((stage) => (
                <Action
                  key={stage}
                  text={stage}
                  path="admin/leads"
                  data={{ stage, id: r.id }}
                />
              ))}
            </div>
          </div>
        ))
      ) : (
        <p>No enquiries yet.</p>
      );
    if (tab === "customers")
      return (
        <>
          {(await all("SELECT email FROM users WHERE role='customer'")).map(
            (u) => (
              <p key={String(u.email)}>
                {String(u.email)} ·{" "}
                {rows.filter((r) => r.owner === u.email).length} appointments
              </p>
            ),
          )}
        </>
      );
    if (tab === "artists")
      return artists.map((a) => (
        <p key={a}>
          {a} · {rows.filter((r) => r.artist === a).length} assignments
        </p>
      ));
    if (tab === "settings" || tab === "automation")
      return (
        <p>
          Local demonstration · Asia/Kolkata · 25% deposit · Automatic delivery
          disabled. Configure server settings before connecting external
          channels.
        </p>
      );
    if (tab === "packages")
      return (
        <Link prefetch={false} href="/packages">
          Review current sample packages ↗
        </Link>
      );
    if (tab === "content")
      return (
        <Link prefetch={false} href="/admin/portfolio">
          Edit collection imagery and captions ↗
        </Link>
      );
    if (tab === "profile")
      return (
        <details>
          <summary>Delete my demo account</summary>Cancel open requests first.
          This deletes your saved records.
          <Action
            path="account"
            data={{}}
            method="DELETE"
            text="Permanently delete"
            to="/"
          />
        </details>
      );
    if (tab === "analytics")
      return (
        <p>
          {leads.length} enquiries ·{" "}
          {rows.filter((b) => b.status === "Confirmed").length} confirmed ·{" "}
          {rows.filter((b) => b.status === "Requested").length} pending ·{" "}
          {money(due)} outstanding
        </p>
      );
    if (tab === "wedding-plan")
      return (
        <Link prefetch={false} href="/ai-studio/wedding-planner">
          Manage wedding itinerary ↗
        </Link>
      );
    if (
      tab === "calendar" ||
      tab === "inventory" ||
      tab === "portfolio" ||
      tab === "audit-logs" ||
      tab === "academy" ||
      tab === "saved-looks" ||
      tab === "notifications" ||
      (!tab && !admin && !staff)
    ) {
      const kinds =
        tab === "calendar"
          ? ["blocks"]
          : tab === "audit-logs"
            ? ["audit"]
            : tab === "academy"
              ? ["courses"]
              : tab === "notifications"
                ? ["history"]
                : tab === "saved-looks"
                  ? ["looks", "boards"]
                  : tab
                    ? [tab]
                    : ["courses", "plans", "boards", "looks"];
      return (
        <>
          {admin && ["portfolio", "inventory"].includes(tab) && (
            <Manage mode={tab} />
          )}
          {staff && tab === "calendar" && (
            <Manage mode="blocks" artist={artist} />
          )}
          {kinds.map(async (k) => {
            const data = await records(
              k,
              admin || k === "portfolio" ? undefined : email,
            );
            return (
              <div key={k}>
                <h3>
                  {k} · {data.length}
                </h3>
                {data.map((r) => (
                  <div className="panel" key={String(r.id)}>
                    {Object.entries(r.data).map(([key, v]) => (
                      <p key={key}>
                        {key} ·{" "}
                        {typeof v === "object" ? JSON.stringify(v) : String(v)}
                      </p>
                    ))}
                    {k === "inventory" && r.data.stock < 4 && (
                      <strong>Low stock</strong>
                    )}
                    {!["history", "audit", "courses"].includes(k) &&
                      !(staff && k === "portfolio") && (
                        <Action
                          text="Remove"
                          method="DELETE"
                          path={
                            admin
                              ? "admin/" + k
                              : staff
                                ? "artist/blocks"
                                : "customer/" + k + "/" + r.id
                          }
                          data={r.id}
                        />
                      )}
                  </div>
                ))}
              </div>
            );
          })}
          {tab === "calendar" && appointments()}
        </>
      );
    }
    return appointments();
  }
  function appointments() {
    return rows.length ? (
      rows.map((b) => (
        <div className="panel" key={b.id}>
          <h3>
            {b.date} · {b.time} IST · {b.service}
          </h3>
          <p>
            {b.owner} · {b.artist} · {b.status}
          </p>
          <p>{b.details}</p>
          <p>
            {money(b.paid)} paid of {money(b.total)}
          </p>
          {admin && b.status === "Requested" && (
            <Action path="admin/bookings" data={b.id} text="Approve manually" />
          )}
          {!admin && !staff && (
            <Link prefetch={false} href={"/booking/" + b.id}>
              Manage / print statement ↗
            </Link>
          )}
        </div>
      ))
    ) : (
      <p>
        No demo appointments yet.{" "}
        <Link prefetch={false} href="/book">
          Explore slots ↗
        </Link>
      </p>
    );
  }
  return (
    <>
      <div className="between">
        {email}
        <Action path="logout" text="Sign out" data={{}} to="/" />
      </div>
      <div className="subnav">
        {["", ...menus[group]].map((k) => (
          <Link prefetch={false} key={k} href={"/" + group + "/" + k}>
            {k.replaceAll("-", " ") || "Overview"}
          </Link>
        ))}
      </div>
      <p>
        {rows.length} appointments · {money(total)} received · {money(due)}{" "}
        outstanding
      </p>
      {await content()}
    </>
  );
}
