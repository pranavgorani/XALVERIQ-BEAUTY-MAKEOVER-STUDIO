"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
import { brand, slug, services } from "./catalog";
import { beautyLabModules } from "./looksData";
import { PortfolioGallery } from "./PortfolioClient";
import dynamic from "next/dynamic";

export const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <p role="status">Preparing the 3D Atelier…</p>,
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

const HERO_SLIDES = [
  {
    src: "/bride-1120.webp",
    mobileSrc: "/bride-720.webp",
    alt: "Minimal Bridal champagne shimmer and pearl beauty portrait",
    tag: "Minimal Bridal",
    shadeName: "Petal Rose Satin",
    shadeHex: "#B2706B",
    eyeHex: "#C8A488",
    slug: "minimal-bridal",
  },
  {
    src: "/portfolio/royal-maharashtrian.jpg",
    mobileSrc: "/portfolio/royal-maharashtrian.jpg",
    alt: "Royal Maharashtrian Paithani and chandrakor bridal beauty portrait",
    tag: "Royal Maharashtrian",
    shadeName: "Terracotta Velvet",
    shadeHex: "#9E372A",
    eyeHex: "#6F4E37",
    slug: "royal-maharashtrian",
  },
  {
    src: "/3.webp",
    mobileSrc: "/3.webp",
    alt: "Punjabi Glamour luminous rosy complexion and waves portrait",
    tag: "Punjabi Glamour",
    shadeName: "Rosewood Lustre",
    shadeHex: "#A84E5A",
    eyeHex: "#B98B7C",
    slug: "punjabi-glamour",
  },
  {
    src: "/4.webp",
    mobileSrc: "/4.webp",
    alt: "Editorial Luxury smoky kohl and velvet berry portrait",
    tag: "Editorial Luxury",
    shadeName: "Mulberry Couture",
    shadeHex: "#6B2335",
    eyeHex: "#3A2726",
    slug: "editorial-luxury",
  },
];

export function Hero() {
  const [i, set] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const modal = useRef<HTMLDialogElement>(null);
  const [show, toggle] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => {
      set((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5600);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  const activeSlide = HERO_SLIDES[i];

  return (
    <div
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setTilt({ x: 0, y: 0 });
      }}
      onMouseMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: nx * 12, y: ny * 10 });
      }}
    >
      <div className="portrait">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.src}
            className="portrait-frame"
            initial={reduceMotion ? false : { opacity: 0.25, scale: 1.035 }}
            animate={{
              opacity: 1,
              scale: reduceMotion ? 1 : 1.0,
              x: reduceMotion ? 0 : -tilt.x * 0.6,
              y: reduceMotion ? 0 : -tilt.y * 0.5,
            }}
            exit={reduceMotion ? undefined : { opacity: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              alt={activeSlide.alt}
              fill
              unoptimized
              loading="eager"
              fetchPriority="high"
              src={activeSlide.src}
              className="portrait-img"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div
        className="copy"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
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
      </motion.div>

      {/* Subtle floating luxury cosmetic vignette */}
      <motion.div
        className="hero-atelier-card"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -7, 0],
                x: tilt.x * 0.7,
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 0.35, ease: "easeOut" },
              }
        }
      >
        <div className="atelier-orb-wrap" aria-hidden="true">
          <motion.span
            className="atelier-ring"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
          <span
            className="atelier-lip-drop"
            style={{
              background: `radial-gradient(circle at 30% 30%, #ffffff55, ${activeSlide.shadeHex})`,
            }}
          />
        </div>
        <div className="atelier-meta">
          <small>{activeSlide.tag}</small>
          <strong>{activeSlide.shadeName}</strong>
          <div className="atelier-dots">
            <span
              className="mini-swatch"
              style={{ background: activeSlide.shadeHex }}
            />
            <span
              className="mini-swatch"
              style={{ background: activeSlide.eyeHex }}
            />
            <Link
              prefetch={false}
              href={`/portfolio/${activeSlide.slug}`}
              className="atelier-link"
            >
              View look ↗
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="slides">
        <button
          aria-label="Previous portrait"
          onClick={() =>
            set((i + HERO_SLIDES.length - 1) % HERO_SLIDES.length)
          }
        >
          <ArrowLeft />
        </button>
        0{i + 1}
        <span>
          <b style={{ width: ((i + 1) * 100) / HERO_SLIDES.length + "%" }} />
        </span>
        0{HERO_SLIDES.length}
        <button
          aria-label="Next portrait"
          onClick={() => set((i + 1) % HERO_SLIDES.length)}
        >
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
        {show && <Scene initialLip={activeSlide.shadeHex} />}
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

export function LabLinks({ detailed = false }: { detailed?: boolean }) {
  if (!detailed) {
    return (
      <div className="links">
        {beautyLabModules.map((l) => (
          <Link prefetch={false} href={"/ai-studio/" + l.slug} key={l.slug}>
            {l.title}
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </div>
    );
  }
  return (
    <div className="lab-grid">
      {beautyLabModules.map((m) => (
        <Link
          prefetch={false}
          href={"/ai-studio/" + m.slug}
          key={m.slug}
          className="lab-card panel"
        >
          <div className="between" style={{ border: 0, padding: 0 }}>
            <span className="tag-chip">{m.badge}</span>
            <ArrowUpRight size={18} />
          </div>
          <h3>{m.title}</h3>
          <p>{m.description}</p>
        </Link>
      ))}
    </div>
  );
}

export function Gallery({
  home = false,
  changes = {},
  logged = false,
}: {
  home?: boolean;
  changes?: Record<string, number>;
  logged?: boolean;
}) {
  return <PortfolioGallery home={home} changes={changes} logged={logged} />;
}

const questions = [
  [
    "Can I book a real appointment?",
    "This is a demonstration. You can submit a sample booking request, review itemized quotes, and track it in your dashboard.",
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
