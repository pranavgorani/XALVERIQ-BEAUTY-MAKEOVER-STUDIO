import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import {
  pages,
  artists,
  courses,
  menus,
  slug,
  Booking,
  money,
  brand,
} from "@/studio/catalog";
import { getPortfolioLook } from "@/studio/looksData";
import { SaveLookButton } from "@/studio/PortfolioClient";
import { storageReady, session, catalog, one, records } from "@/studio/db";
import { Auth, Book, Action, Appointment } from "@/studio/Forms";
import { Gallery, ServiceCards, LabLinks, Cards, FAQ, Scene } from "@/studio/ui";
import Mirror, { Compare } from "@/studio/Mirror";
import { Planner, StyleTool, LocalBeautyConsultant } from "@/studio/Tools";
import HairstyleStudio from "@/studio/HairstyleStudio";
import Dashboard from "@/studio/Dashboard";
type Props = {
  params: Promise<{ path: string[] }>;
  searchParams: Promise<Record<string, string>>;
};
function title(s: string) {
  return s
    .replaceAll("-", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace("Ai ", "AI ")
    .replace("Hd ", "HD ");
}
export async function generateMetadata({ params }: Props) {
  const { path } = await params;
  return {
    title: title(path.at(-1)!),
    alternates: { canonical: "/" + path.join("/") },
  };
}
const info: Record<string, string> = {
  about:
    brand +
    " Beauty & Makeover Studio is a demonstration for Mumbai and Pune beauty teams. Compare looks on your own device, plan wedding events and explore sample schedules. No physical location or service availability is claimed.",
  testimonials:
    "No verified customer reviews have been published. Explore the labelled concept gallery to compare styles.",
  terms:
    "Demonstration only. Use sample details and images you have permission to use. Requests and test transactions do not create commercial commitments. The demo operator must review these draft terms before launch.",
  cancellation:
    "Unpaid requests can be changed or cancelled in your dashboard until a test order opens. Contact the operator about pending orders. No real appointments are scheduled.",
  "refund-policy":
    "The demo accepts no live charges. No automatic refund service is enabled. A studio must publish its approved refund terms before taking payments.",
  "ai-disclaimer":
    "Portraits are generated examples. Virtual makeup approximates colour and placement. Lighting and devices change the result. Local suggestions use preset rules. Only the optional consultant sends your approved text to a provider.",
  "blog/bridal-trial":
    "Bring a fabric swatch and a photo of your jewellery. Compare your base near a window and under warm room lights. Photograph both looks with the same exposure, then note what to change before the wedding.",
  "blog/evening-light":
    "Try your shimmer under a single warm light first. Take a flash portrait, check for reflective patches and adjust the placement before adding a second layer.",
};
const lessons = [
  "Place a thin layer at the centre of the face and blend outward. Compare both sides in daylight.",
  "Build a three-colour palette. Practice blending two adjacent tones without a visible edge.",
  "Sketch a bridal face chart and repeat it under flash. Record the order of products.",
  "Check thin coverage in a close crop before powdering only high-shine areas.",
  "Practice equally spaced passes on a paper face chart and compare opacity.",
  "Section a practice head into a crown and two sides. Anchor the bun before adding accessories.",
  "Choose one feature and echo a fabric colour in the liner. Photograph two crops.",
  "Make equal pleats on a dress form and test movement before pinning.",
  "Build an itemized quote. Separate service time, travel and consumables.",
  "Draft a three-frame story with a consented detail, process and finished look.",
];
export default async function Page({ params, searchParams }: Props) {
  const { path } = await params,
    q = await searchParams;
  const [g, k = ""] = path,
    p = path.join("/");
  if (
    !pages.includes(p) &&
    !(
      path.length === 2 &&
      ["booking", "checkout"].includes(g) &&
      /^[a-f0-9-]{36}$/.test(k)
    )
  )
    notFound();
  const token = (await cookies()).get("studio")?.value;
  const configured = storageReady();
  const u = token && configured ? await session(token) : undefined,
    email = String(u?.email || "");
  if (
    (Object.hasOwn(menus, g) ||
      ["booking", "checkout", "booking-success"].includes(g)) &&
    !u
  )
    redirect("/login?next=" + encodeURIComponent(p));
  if (
    (g === "admin" && u?.role !== "admin") ||
    (g === "artist-dashboard" && u?.role !== "artist")
  )
    notFound();
  const list = await catalog();
  const service = list.find((s) => s.id === k);
  const heading =
    service?.name ||
    (
      {
        book: "Book Appointment",
        "ai-studio": "AI Beauty Lab",
        "booking-success": "Request received",
        login: "Sign in",
        register: "Create account",
        "3d-beauty": "3D Beauty Studio",
      } as Record<string, string>
    )[k || g] ||
    title(k || g);
  const link = (href: string, text: string) => (
    <Link prefetch={false} className="btn" href={"/" + href}>
      {text} ↗
    </Link>
  );
  const image = (n: number) => (
    <div
      style={{
        background: "url(/" + n + ".webp) center/cover",
        aspectRatio: "1",
      }}
      role="img"
      aria-label={heading + " AI concept"}
    />
  );
  async function content() {
    if (!configured && ["login", "register"].includes(g))
      return (
        <div className="panel">
          <h2>Account sign-in requires hosted storage</h2>
          <p>
            Customer accounts and saved dashboards require a hosted database.
            You can still explore all portfolios, AI Beauty Lab tools, price
            estimates, and submit demo booking requests right away.
          </p>
          <div className="row">
            {link("book", "Book appointment")}
            {link("ai-studio/price-estimator", "Estimate your price")}
          </div>
        </div>
      );
    if (Object.hasOwn(menus, g))
      return (
        <Dashboard
          group={g}
          tab={k}
          email={email}
          artist={String(u?.artist || "")}
        />
      );
    if (Object.hasOwn(info, p))
      return (
        <>
          <p>{info[p]}</p>
          {link("portfolio", "Browse collections")}
        </>
      );
    if (["contact", "consultation", "login", "register"].includes(g))
      return (
        <div className="split">
          <Auth mode={g} next={q.next} />
          <div>
            <h2>Studio demonstration</h2>
            <p>
              Use sample details. Enquiries stay in the local CRM. Live
              appointments, email and WhatsApp delivery are unavailable.
            </p>
            {u && <Action path="logout" data={{}} text="Sign out" to="/" />}
          </div>
        </div>
      );
    if (g === "faq") return <FAQ />;
    if (g === "blog")
      return (
        <Cards
          items={[
            ["Preparing for a bridal trial", "blog/bridal-trial", 3],
            ["Makeup in evening light", "blog/evening-light", 4],
          ]}
        />
      );
    if (g === "services")
      return service ? (
        <div className="split">
          {image(service.image)}
          <div>
            <h2>{money(service.price * 100)}</h2>
            <p>{service.description}</p>
            <p>
              One four-hour appointment window including preparation. Travel and
              optional styling are priced separately.
            </p>
            <div className="row">
              {link("book?service=" + k, "Book appointment")}
              {link("ai-studio/price-estimator?service=" + k, "Get a quote")}
            </div>
          </div>
        </div>
      ) : (
        <ServiceCards list={list} />
      );
    if (g === "pricing" || g === "packages")
      return (
        <>
          {link("ai-studio/price-estimator", "Customize estimate")}
          {list.slice(0, g === "packages" ? 4 : undefined).map((s) => (
            <Link
              prefetch={false}
              className="between"
              href={"/book?service=" + s.id}
              key={s.id}
            >
              {s.name}
              <b>{money(s.price * 100)} ↗</b>
            </Link>
          ))}
        </>
      );
    if (g === "book" || k === "price-estimator")
      return (
        <Book
          logged={!!u}
          configured={configured}
          userEmail={email}
          list={list}
          estimate={g !== "book"}
          service={q.service}
          artist={q.artist}
          look={q.look}
          initialPeople={q.people ? Number(q.people) : 1}
          initialEvents={q.events ? Number(q.events) : 1}
          initialKm={q.km ? Number(q.km) : 0}
          initialExtras={q.extras ? q.extras.split(",").filter(Boolean) : []}
        />
      );
    if (["booking", "checkout", "booking-success"].includes(g)) {
      const b = (await one(
        "SELECT * FROM bookings WHERE owner=? AND id=?",
        email,
        k || q.id || "",
      )) as unknown as Booking;
      if (!b)
        return (
          <Link prefetch={false} href="/dashboard/bookings">
            See your appointments ↗
          </Link>
        );
      return <Appointment b={{ ...b }} checkout={g === "checkout"} />;
    }
    if (g === "artists")
      return k ? (
        <>
          <p>
            {k === "mira"
              ? "Bridal styling, draping and softly defined eyes."
              : "HD complexion, editorial colour and evening hair."}{" "}
            Sample artist profile. Check upcoming slots in the booking calendar.
          </p>
          {link("book?artist=" + title(k), "View availability")}
          <Gallery home />
        </>
      ) : (
        <div className="links">
          {artists.map((a) => (
            <Link prefetch={false} key={a} href={"/artists/" + slug(a)}>
              {a} · {a === "Mira" ? "Bridal" : "Editorial"} ↗
            </Link>
          ))}
        </div>
      );
    if (g === "portfolio") {
      const edits = !configured ? [] : await records("portfolio");
      if (!k)
        return (
          <>
            <p>
              Curated bridal and editorial makeover concepts. Each look features
              tailored makeup, hairstyling, jewellery, and draping notes.
            </p>
            <Gallery
              logged={!!u}
              changes={Object.fromEntries(
                edits.reverse().map((r) => [r.data.name, r.data.image]),
              )}
            />
          </>
        );
      const lookItem = getPortfolioLook(k);
      const edit = edits.find((r) => r.data.name === k)?.data;
      if (!lookItem) notFound();
      const lookImg =
        edit?.image !== undefined ? `/${edit.image}.webp` : lookItem.image;
      const lipHex = lookItem.palette[0].hex.slice(1);
      return (
        <div className="split portfolio-detail">
          <div>
            <Image
              src={lookImg}
              alt={`${lookItem.title} portrait`}
              width={860}
              height={860}
              unoptimized
              className="look-detail-img"
            />
            <div className="palette-strip">
              {lookItem.palette.map((sw) => (
                <div key={sw.label} className="palette-chip">
                  <span
                    className="swatch"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <small>
                    {sw.label} · {sw.hex}
                  </small>
                </div>
              ))}
            </div>
          </div>
          <div>
            <small className="kicker">
              {lookItem.category} · {lookItem.duration}
            </small>
            <p className="look-lead">{edit?.note || lookItem.description}</p>
            <div className="tag-row" style={{ marginBottom: "18px" }}>
              {lookItem.occasions.map((occ) => (
                <span key={occ} className="tag-chip">
                  {occ}
                </span>
              ))}
            </div>
            <div className="notes-grid">
              <div className="note-box">
                <strong>Makeup Notes</strong>
                <p>{lookItem.makeupNotes}</p>
              </div>
              <div className="note-box">
                <strong>Hairstyle Notes</strong>
                <p>{lookItem.hairstyleNotes}</p>
              </div>
              <div className="note-box">
                <strong>Jewellery Notes</strong>
                <p>{lookItem.jewelryNotes}</p>
              </div>
              <div className="note-box">
                <strong>Styling & Draping</strong>
                <p>{lookItem.stylingNotes}</p>
              </div>
            </div>
            <div className="row" style={{ marginTop: "22px" }}>
              <Link
                prefetch={false}
                className="btn"
                href={`/book?service=${lookItem.recommendedService}&look=${lookItem.slug}&artist=${lookItem.suggestedArtist}`}
              >
                Book This Look ↗
              </Link>
              <Link
                prefetch={false}
                className="outline"
                href={`/ai-studio/virtual-makeup?lip=${lipHex}`}
              >
                Try This Look in AI Studio
              </Link>
              <SaveLookButton lookTitle={lookItem.title} logged={!!u} />
              <Link
                prefetch={false}
                className="outline"
                href="/ai-studio/look-comparison"
              >
                Compare Looks
              </Link>
            </div>
          </div>
        </div>
      );
    }
    if (g === "academy") {
      if (!k)
        return (
          <>
            <p>Self-paced demonstration lessons · no fees or accreditation.</p>
            <Cards
              items={courses.map((c, i) => [c, "academy/" + slug(c), i % 6])}
            />
          </>
        );
      const i = courses.map(slug).indexOf(k),
        name = courses[i],
        progress = email
          ? (await records("courses", email)).find((v) => v.data.name === name)
              ?.data.progress
          : undefined;
      return (
        <div className="split">
          {image(i % 6)}
          <div>
            <small>Self-paced · 30 minutes · demo</small>
            <p>{lessons[i]}</p>
            {progress !== undefined && (
              <>
                <p>{progress} of 3 steps complete</p>
                <h3>
                  {
                    [
                      "Study the technique",
                      "Practice twice",
                      "Review your results",
                      "Lesson complete",
                    ][progress]
                  }
                </h3>
                <p>
                  {
                    [
                      "List the tools and colours you need.",
                      "Repeat the exercise with a second palette.",
                      "Compare both attempts and write down one improvement.",
                      "Revisit this exercise under different lighting.",
                    ][progress]
                  }
                </p>
              </>
            )}
            {!u
              ? link("login?next=" + p, "Sign in to enroll")
              : progress !== 3 && (
                  <Action
                    text={progress === undefined ? "Enroll" : "Complete step"}
                    path="customer/courses"
                    data={{ name, progress: (progress ?? -1) + 1 }}
                  />
                )}
            <p>
              <Link prefetch={false} href="/ai-studio/beauty-consultant">
                Ask the optional tutor ↗
              </Link>
            </p>
          </div>
        </div>
      );
    }
    if (!k)
      return (
        <>
          <p>
            Explore interactive beauty intelligence: on-device virtual makeup,
            live 3D beauty customization, hairstyle architecture, outfit colour
            harmony, and wedding planning.
          </p>
          <LabLinks detailed />
        </>
      );
    if (k === "virtual-makeup")
      return <Mirror lip={q.lip ? "#" + q.lip : undefined} />;
    if (k === "look-comparison") return <Compare detailed />;
    if (k === "3d-beauty") return <Scene />;
    if (k === "hairstyle") return <HairstyleStudio />;
    if (k === "wedding-planner")
      return (
        <Planner
          event={q.event}
          initial={
            email ? (await records("plans", email)).map((v) => v.data) : []
          }
        />
      );
    if (k === "beauty-consultant")
      return process.env.OPENAI_API_KEY &&
        process.env.AI_PROVIDER === "openai" &&
        process.env.OPENAI_MODEL &&
        u ? (
        <Auth mode="ai" />
      ) : (
        <LocalBeautyConsultant />
      );
    return <StyleTool mode={k} />;
  }
  return (
    <section>
      <small className="kicker">
        <Link prefetch={false} href="/">
          Home
        </Link>{" "}
        /{" "}
        {k ? (
          <Link prefetch={false} href={"/" + g}>
            {title(g)}
          </Link>
        ) : (
          "Studio"
        )}{" "}
        · Demo
      </small>
      <h1>{heading}</h1>
      {await content()}
    </section>
  );
}
