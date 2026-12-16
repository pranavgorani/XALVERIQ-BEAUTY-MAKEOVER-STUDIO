"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Eye,
  Sparkles,
  Calendar,
  X,
} from "lucide-react";
import { portfolioLooks, type PortfolioLook } from "./looksData";
import { api } from "./client";

const CATEGORIES = [
  "All",
  "Regional Heritage",
  "Traditional Bridal",
  "Modern & Minimal",
  "Glam & Editorial",
] as const;

export function SaveLookButton({
  lookTitle,
  logged = false,
  compact = false,
}: {
  lookTitle: string;
  logged?: boolean;
  compact?: boolean;
}) {
  const [saved, setSaved] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const list: string[] = JSON.parse(
          localStorage.getItem("xalveriq_saved_looks") || "[]",
        );
        if (list.includes(lookTitle)) setSaved(true);
      } catch {
        /* ignore storage errors */
      }
    });
    return () => {
      active = false;
    };
  }, [lookTitle]);

  async function toggleSave() {
    try {
      const list: string[] = JSON.parse(
        localStorage.getItem("xalveriq_saved_looks") || "[]",
      );
      const next = saved
        ? list.filter((item) => item !== lookTitle)
        : Array.from(new Set([...list, lookTitle]));
      localStorage.setItem("xalveriq_saved_looks", JSON.stringify(next));
      setSaved(!saved);
      if (!saved && logged) {
        await api("customer/looks", { name: lookTitle }).catch(() => null);
      }
      setStatusMsg(!saved ? "Saved to your looks" : "Removed from saved");
    } catch {
      setStatusMsg("Saved locally");
    }
  }

  return (
    <button
      type="button"
      onClick={toggleSave}
      className={compact ? "card-action-btn" : "outline"}
      aria-pressed={saved}
      title={saved ? "Saved look" : "Save look"}
    >
      {saved ? <Check size={15} /> : <Bookmark size={15} />}
      {saved ? "Saved" : "Save Look"}
      {statusMsg && <span className="sr-only">{statusMsg}</span>}
    </button>
  );
}

export function PortfolioGallery({
  home = false,
  changes = {},
  logged = false,
}: {
  home?: boolean;
  changes?: Record<string, number>;
  logged?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeLook, setActiveLook] = useState<PortfolioLook | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (activeLook) {
      dialogRef.current?.showModal();
    }
  }, [activeLook]);

  const displayed = (home ? portfolioLooks.slice(0, 4) : portfolioLooks).filter(
    (item) => {
      if (!home && category !== "All" && item.category !== category)
        return false;
      if (!query.trim()) return true;
      const haystack = [
        item.title,
        item.subtitle,
        item.category,
        item.description,
        item.makeupSummary,
        item.hairstyleSummary,
        item.jewelryNotes,
        ...item.occasions,
      ]
        .join(" ")
        .toLowerCase();
      return query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((word) => haystack.includes(word));
    },
  );

  function imageFor(look: PortfolioLook) {
    if (look.slug in changes && changes[look.slug] !== undefined) {
      return `/${changes[look.slug]}.webp`;
    }
    return look.image;
  }

  return (
    <>
      {!home && (
        <div className="portfolio-controls">
          <label className="search-field">
            Search by style, occasion, makeup or jewellery
            <input
              type="search"
              placeholder="e.g. Maharashtrian, Jasmine, Reception, Minimal..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="filter-pills" role="group" aria-label="Filter by style category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={category === cat ? "pill-btn active" : "pill-btn"}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {displayed.length === 0 ? (
        <div className="panel">
          <p>No looks match &ldquo;{query}&rdquo;. Try clearing your filter.</p>
          <button
            type="button"
            className="outline"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="portfolio-grid">
          {displayed.map((item) => {
            const img = imageFor(item);
            const lipHex = item.palette[0].hex.slice(1);
            return (
              <article key={item.slug} className="look-card">
                <div className="look-media">
                  <Link
                    prefetch={false}
                    href={`/portfolio/${item.slug}`}
                    className="look-media-frame"
                  >
                    <Image
                      src={img}
                      alt={`${item.title} bridal and makeover portrait`}
                      fill
                      unoptimized
                      loading="eager"
                      sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="look-card-photo"
                    />
                  </Link>
                  <span className="look-badge">{item.category}</span>
                  {!home && (
                    <button
                      type="button"
                      className="look-quick-trigger"
                      onClick={() => setActiveLook(item)}
                      aria-label={`Quick Preview ${item.title}`}
                    >
                      <Eye size={13} /> Quick Preview
                    </button>
                  )}
                </div>
                <div className="look-body">
                  <div className="look-palette" aria-label="Signature shade palette">
                    {item.palette.map((swatch) => (
                      <span
                        key={swatch.label}
                        className="mini-swatch"
                        style={{ backgroundColor: swatch.hex }}
                        title={`${swatch.label}: ${swatch.hex}`}
                      />
                    ))}
                    <span className="look-duration">{item.duration}</span>
                  </div>
                  <h3>
                    <Link prefetch={false} href={`/portfolio/${item.slug}`}>
                      <span>{item.title}</span>
                      <ArrowUpRight size={17} />
                    </Link>
                  </h3>
                  <p className="look-sub">{item.subtitle}</p>
                  {!home && (
                    <>
                      <div className="look-specs">
                        <p className="look-meta">
                          <strong>Makeup:</strong> {item.makeupSummary}
                        </p>
                        <p className="look-meta">
                          <strong>Hair:</strong> {item.hairstyleSummary}
                        </p>
                      </div>
                      <div className="tag-row">
                        {item.occasions.slice(0, 3).map((occ) => (
                          <span key={occ} className="tag-chip">
                            {occ}
                          </span>
                        ))}
                      </div>
                      <div className="look-actions">
                        <Link
                          prefetch={false}
                          className="card-action-btn"
                          href={`/portfolio/${item.slug}`}
                        >
                          <Eye size={14} /> View Look
                        </Link>
                        <Link
                          prefetch={false}
                          className="card-action-btn"
                          href={`/ai-studio/virtual-makeup?lip=${lipHex}`}
                        >
                          <Sparkles size={14} /> Try Look
                        </Link>
                        <SaveLookButton
                          lookTitle={item.title}
                          logged={logged}
                          compact
                        />
                        <Link
                          prefetch={false}
                          className="card-action-btn primary"
                          href={`/book?service=${item.recommendedService}&look=${item.slug}&artist=${item.suggestedArtist}`}
                        >
                          <Calendar size={14} /> Book Look
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="look-dialog"
        onClose={() => setActiveLook(null)}
        aria-labelledby="look-modal-title"
      >
        <button
          type="button"
          aria-label="Close preview"
          onClick={() => dialogRef.current?.close()}
        >
          <X />
        </button>
        {activeLook && (
          <div className="split look-modal-body">
            <div>
              <Image
                src={imageFor(activeLook)}
                alt={`${activeLook.title} editorial look`}
                width={720}
                height={720}
                unoptimized
                className="look-modal-img"
              />
              <div className="palette-strip">
                {activeLook.palette.map((sw) => (
                  <div key={sw.label} className="palette-chip">
                    <span
                      className="swatch"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <small>{sw.label}</small>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <small className="kicker">{activeLook.category}</small>
              <h2 id="look-modal-title">{activeLook.title}</h2>
              <p>{activeLook.description}</p>
              <div className="notes-grid">
                <div className="note-box">
                  <strong>Makeup Notes</strong>
                  <p>{activeLook.makeupNotes}</p>
                </div>
                <div className="note-box">
                  <strong>Hairstyle Notes</strong>
                  <p>{activeLook.hairstyleNotes}</p>
                </div>
                <div className="note-box">
                  <strong>Jewellery Notes</strong>
                  <p>{activeLook.jewelryNotes}</p>
                </div>
                <div className="note-box">
                  <strong>Styling & Draping</strong>
                  <p>{activeLook.stylingNotes}</p>
                </div>
              </div>
              <div className="tag-row">
                {activeLook.occasions.map((o) => (
                  <span key={o} className="tag-chip">
                    {o}
                  </span>
                ))}
              </div>
              <div className="row" style={{ marginTop: "20px" }}>
                <Link
                  prefetch={false}
                  className="btn"
                  href={`/ai-studio/virtual-makeup?lip=${activeLook.palette[0].hex.slice(1)}`}
                >
                  <Sparkles size={16} /> Try in AI Studio
                </Link>
                <Link
                  prefetch={false}
                  className="outline"
                  href={`/book?service=${activeLook.recommendedService}&look=${activeLook.slug}&artist=${activeLook.suggestedArtist}`}
                >
                  Book This Style
                </Link>
                <Link
                  prefetch={false}
                  className="outline"
                  href={`/portfolio/${activeLook.slug}`}
                >
                  Full Look Guide ↗
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
