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
  Pause,
  Play,
} from "lucide-react";
import { brand, slug, services } from "./catalog";
import {
  beautyLabModules,
  portfolioLooks,
  HERO_SLIDESHOW_CONFIG,
} from "./looksData";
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

const formatSlideNum = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const slides = portfolioLooks;
  const [i, set] = useState(0);
  const [userPaused, setUserPaused] = useState(!HERO_SLIDESHOW_CONFIG.autoplay);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [show, toggle] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 680px)");
    const sync = () => setIsMobile(mq.matches);
    queueMicrotask(sync);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Preload upcoming slides progressively for smooth 1.25s transitions
  useEffect(() => {
    for (const offset of [1, 2]) {
      const upcoming = slides[(i + offset) % slides.length];
      const pre = new window.Image();
      pre.src = isMobile
        ? upcoming.heroMobileImage
        : upcoming.heroDesktopImage;
    }
  }, [i, isMobile, slides]);

  const paused = userPaused || Boolean(reduceMotion);

  useEffect(() => {
    if (paused) return;
    let timer = 0;
    const scheduleNext = () => {
      window.clearTimeout(timer);
      if (document.visibilityState === "hidden") return;
      timer = window.setTimeout(() => {
        set((prev) =>
          HERO_SLIDESHOW_CONFIG.infiniteLoop
            ? (prev + 1) % slides.length
            : Math.min(prev + 1, slides.length - 1),
        );
      }, HERO_SLIDESHOW_CONFIG.autoplayIntervalMs);
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") window.clearTimeout(timer);
      else scheduleNext();
    };
    scheduleNext();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [i, paused, slides.length]);

  const goPrev = () => set((prev) => (prev + slides.length - 1) % slides.length);
  const goNext = () => set((prev) => (prev + 1) % slides.length);

  const activeSlide = slides[i];
  const activeSrc = isMobile
    ? activeSlide.heroMobileImage
    : activeSlide.heroDesktopImage;

  return (
    <div
      className="hero hero-cinematic"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Bridal collection slideshow"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goPrev();
        else if (e.key === "ArrowRight") goNext();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 40) {
          if (dx > 0) goPrev();
          else goNext();
        }
      }}
    >
      {/* Full-bleed background photography */}
      <div className="hero-backdrop" aria-hidden="true">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide.slug}
            className="hero-slide-layer"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{
              duration: reduceMotion
                ? 0
                : HERO_SLIDESHOW_CONFIG.transitionDuration,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Image
              alt={`${activeSlide.title} — ${activeSlide.lookName}`}
              fill
              unoptimized
              loading="eager"
              fetchPriority={i === 0 ? "high" : "auto"}
              src={activeSrc}
              className="hero-slide-img"
              style={{
                objectPosition: isMobile
                  ? activeSlide.cardFocalPoint
                  : activeSlide.heroFocalPoint,
              }}
            />
          </motion.div>
        </AnimatePresence>
        <div
          className={`hero-scrim ${activeSlide.heroTone === "warm" ? "warm" : "light"}`}
        />
      </div>

      {/* Stable editorial text overlay */}
      <div className="hero-foreground">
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
      </div>

      {/* Bottom-right anchored floating collection card */}
      <aside
        className="hero-atelier-card"
        aria-live="polite"
        aria-label="Active bridal collection"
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
              background: `radial-gradient(circle at 30% 30%, #ffffff55, ${activeSlide.palette[0].hex})`,
              transition: "background 0.35s ease",
            }}
          />
        </div>
        <div className="atelier-meta">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSlide.slug}
              className="atelier-content"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              <small>{activeSlide.title}</small>
              <strong>{activeSlide.lookName}</strong>
              <div className="atelier-dots">
                {activeSlide.palette.map((sw) => (
                  <span
                    key={sw.label}
                    className="mini-swatch"
                    style={{ background: sw.hex }}
                    title={`${sw.label}: ${sw.hex}`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="atelier-actions">
            <Link
              prefetch={false}
              href={`/portfolio/${activeSlide.slug}`}
              className="atelier-link"
            >
              View Look ↗
            </Link>
            <button
              type="button"
              className="atelier-3d-btn"
              onClick={() => {
                toggle(true);
                modal.current?.showModal();
              }}
            >
              <Box size={13} /> View in 3D
            </button>
          </div>
        </div>
      </aside>

      {/* Bottom-left slideshow controls & disclosure */}
      <div className="hero-controls-bar">
        <div className="slides">
          <button
            type="button"
            aria-label="Previous collection slide"
            onClick={goPrev}
          >
            <ArrowLeft />
          </button>
          <span className="slide-num">{formatSlideNum(i + 1)}</span>
          <span className="slide-track" aria-hidden="true">
            <b
              style={{
                width: `${((i + 1) * 100) / slides.length}%`,
                transition: `width ${HERO_SLIDESHOW_CONFIG.transitionDuration}s ease`,
              }}
            />
          </span>
          <span className="slide-num">{formatSlideNum(slides.length)}</span>
          <button
            type="button"
            aria-label="Next collection slide"
            onClick={goNext}
          >
            <ArrowRight />
          </button>
          <button
            type="button"
            aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((p) => !p)}
            title={userPaused ? "Resume slideshow" : "Pause slideshow"}
          >
            {userPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
        <small className="credit">AI-generated demo</small>
      </div>

      <dialog ref={modal} onClose={() => toggle(false)}>
        <button aria-label="Close" onClick={() => modal.current?.close()}>
          <X />
        </button>
        {show && <Scene initialLip={activeSlide.palette[0].hex} />}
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
