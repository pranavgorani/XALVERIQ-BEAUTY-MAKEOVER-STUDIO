"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  UserRound,
  Sparkles,
  Box,
  ChevronDown,
} from "lucide-react";
import { brand, labs, slug, looks, services } from "./catalog";
import dynamic from "next/dynamic";
export const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <p>Loading the collection…</p>,
});
export function Header() {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <Link prefetch={false} className="skip" href="#main">
        Skip to content
      </Link>
      <Link prefetch={false} href="/" className="logo">
        {brand}
        <small>Beauty & Makeover Studio</small>
      </Link>
      <nav className={open ? "open" : ""}>
        {[
          "Services",
          "Portfolio",
          "AI Beauty Lab",
          "Academy",
          "Pricing",
          "About",
          "Contact",
        ].map((s, i) => (
          <Link
            prefetch={false}
            onClick={() => set(false)}
            key={s}
            href={"/" + (i === 2 ? "ai-studio" : slug(s))}
          >
            {i === 2 && <Sparkles size={15} />}
            {s}
          </Link>
        ))}
        <Link className="mobile" href="/dashboard" onClick={() => set(false)}>
          My account
        </Link>
      </nav>
      <Link
        prefetch={false}
        className="profile"
        href="/dashboard"
        aria-label="My account"
      >
        <UserRound size={21} />
      </Link>
      <Link prefetch={false} className="btn" href="/book">
        Book Appointment <ArrowUpRight size={16} />
      </Link>
      <button
        className="mobile"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
export function Hero() {
  const [i, set] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const [show, toggle] = useState(false);
  return (
    <div className="hero">
      <picture className="portrait">
        {!i && (
          <>
            <source media="(max-width:680px)" srcSet="/bride-720.webp" />
            <source media="(max-width:1550px)" srcSet="/bride-1120.webp" />
          </>
        )}
        <Image
          alt="AI-generated bridal beauty study"
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
          src={"/" + ["bride", "0", "3"][i] + ".webp"}
        />
      </picture>
      <div className="copy">
        <small className="kicker">Where Beauty Meets Intelligence</small>
        <h1>
          Beauty, Reimagined
          <br />
          by <em>Intelligence.</em>
        </h1>
        <p>
          Experience personalized artistry, virtual beauty and unforgettable
          transformations powered by AI.
        </p>
        <div className="row">
          <Link prefetch={false} className="btn" href="/ai-studio">
            <Sparkles size={18} />
            Enter AI Beauty Studio
          </Link>
          <Link prefetch={false} className="outline" href="/portfolio">
            Explore Bridal Collections <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="slides">
        <button aria-label="Previous portrait" onClick={() => set((i + 2) % 3)}>
          <ArrowLeft />
        </button>
        0{i + 1}
        <span>
          <b style={{ width: ((i + 1) * 100) / 3 + "%" }} />
        </span>
        03
        <button aria-label="Next portrait" onClick={() => set((i + 1) % 3)}>
          <ArrowRight />
        </button>
      </div>
      <button
        className="glass"
        onClick={() => {
          toggle(true);
          modal.current?.showModal();
        }}
      >
        <Box size={19} /> View in 3D
      </button>
      <small className="credit">AI-generated demo</small>
      <dialog ref={modal} onClose={() => toggle(false)}>
        <button aria-label="Close" onClick={() => modal.current?.close()}>
          <X />
        </button>
        {show && <Scene />}
      </dialog>
    </div>
  );
}
export function Heading({
  tag,
  title,
  url,
  text,
}: {
  tag: string;
  title: string;
  url?: string;
  text?: string;
}) {
  return (
    <div className="heading">
      <div>
        <small className="kicker">{tag}</small>
        <h2>{title}</h2>
      </div>
      {url && (
        <Link prefetch={false} href={url}>
          {text}
          <ArrowRight size={18} />
        </Link>
      )}
    </div>
  );
}
export function Cards({
  items,
}: {
  items: [string, string, number, string?][];
}) {
  return (
    <div className="grid">
      {items.map(([name, path, image, sub]) => (
        <Link prefetch={false} className="card" key={name} href={"/" + path}>
          <div
            style={{ backgroundImage: "url(/" + image + ".webp)" }}
            role="img"
            aria-label={name + " · AI concept"}
          />
          <h3>
            {name}
            <ArrowUpRight size={19} />
          </h3>
          {sub}
        </Link>
      ))}
    </div>
  );
}
export function LabLinks() {
  return (
    <div className="links">
      {labs.map((l) => (
        <Link prefetch={false} href={"/ai-studio/" + slug(l)} key={l}>
          {l}
          <ArrowUpRight size={18} />
        </Link>
      ))}
    </div>
  );
}
export function Gallery({
  home = false,
  changes = {},
}: {
  home?: boolean;
  changes?: Record<string, number>;
}) {
  const [q, set] = useState("");
  return (
    <>
      {!home && (
        <label>
          Search by style or occasion
          <input
            type="search"
            value={q}
            onChange={(e) => set(e.target.value)}
          />
        </label>
      )}
      <Cards
        items={looks.slice(0, home ? 4 : 10).flatMap((l, i) =>
          q
            .toLowerCase()
            .split(" ")
            .some(
              (w) =>
                !(
                  l +
                  " " +
                  (i < 5
                    ? "traditional wedding"
                    : "rose gold reception natural soft") +
                  " bridal"
                )
                  .toLowerCase()
                  .includes(w),
            )
            ? []
            : [
                [
                  l,
                  "portfolio/" + slug(l),
                  changes[slug(l)] ?? [0, 5, 3, 4, 0, 2, 1, 3, 4, 5][i],
                ],
              ],
        )}
      />
    </>
  );
}
const questions = [
  [
    "Can I book a real appointment?",
    "This is a demonstration. You can reserve a sample slot and track it in your dashboard.",
  ],
  [
    "How much is the deposit?",
    "The sample quote sets aside 25%. Manual requests need no payment.",
  ],
  [
    "Where do my photos go?",
    "The virtual mirror processes images on your device and saves only colour settings on request.",
  ],
  [
    "Can I change my date?",
    "Open an unpaid appointment in your dashboard to check another slot before starting checkout.",
  ],
];
export function FAQ() {
  const [q, set] = useState("");
  return (
    <>
      <input
        aria-label="Search questions"
        type="search"
        placeholder="Search questions"
        onChange={(e) => set(e.target.value)}
      />
      {questions
        .filter((a) => a.join(" ").toLowerCase().includes(q.toLowerCase()))
        .map(([a, b]) => (
          <details key={a}>
            <summary>
              {a}
              <ChevronDown />
            </summary>
            <p>{b}</p>
          </details>
        ))}
    </>
  );
}
export function ServiceCards({ home = false, list = services }) {
  return (
    <Cards
      items={(home ? list.slice(0, 4) : list).map((s) => [
        s.name,
        "services/" + s.id,
        s.image,
      ])}
    />
  );
}
