"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Sparkles, Check, Printer, Calendar } from "lucide-react";
import { hairstylePresets } from "./looksData";
import { api, error } from "./client";
import { decode } from "./Mirror";

const OUTFIT_SWATCHES = [
  { name: "Crimson Paithani", hex: "#9E2A2B" },
  { name: "Emerald Silk", hex: "#1B5E3F" },
  { name: "Blush Organza", hex: "#D69086" },
  { name: "Ivory Champagne", hex: "#E6D2B5" },
  { name: "Midnight Velvet", hex: "#282334" },
];

const ACCESSORIES = [
  "Fresh Jasmine Gajra",
  "Kundan Matha Patti",
  "Sheer Cathedral Veil",
  "Pearl Pins",
  "Minimal / None",
] as const;

function SilhouetteDiagram({
  silhouette,
  accessory,
  outfitColor,
}: {
  silhouette: string;
  accessory: string;
  outfitColor: string;
}) {
  const showFlowers = accessory === "Fresh Jasmine Gajra";
  const showTikka = accessory === "Kundan Matha Patti";
  const showVeil = accessory === "Sheer Cathedral Veil";
  const showPearls = accessory === "Pearl Pins";

  return (
    <svg
      viewBox="0 0 180 180"
      className="hair-blueprint-svg"
      role="img"
      aria-label={`${silhouette} structural hair diagram`}
    >
      <rect width="180" height="180" rx="12" fill="#faf6f0" />
      {/* Draped neckline */}
      <path
        d="M28 175 Q90 132 152 175 Z"
        fill={outfitColor}
        opacity="0.88"
      />
      {/* Neck & Head profile */}
      <path d="M74 125 L106 125 L102 156 L78 156 Z" fill="#e8cbb7" />
      <ellipse cx="90" cy="84" rx="34" ry="43" fill="#eed6c4" />

      {/* Veil overlay behind head */}
      {showVeil && (
        <path
          d="M52 58 Q25 110 22 175 L158 175 Q155 110 128 58 Q90 36 52 58 Z"
          fill="#ffffff"
          opacity="0.58"
          stroke="#d7c7b7"
          strokeDasharray="3 3"
        />
      )}

      {/* Crown hair cap */}
      <path
        d="M54 82 Q52 38 90 36 Q128 38 126 82 Q115 58 90 60 Q65 58 54 82 Z"
        fill="#291d1a"
      />

      {/* Hairstyle-specific geometry */}
      {(silhouette === "bun" ||
        silhouette === "floral-bun" ||
        silhouette === "ambada") && (
        <g>
          <circle cx="90" cy="112" r="24" fill="#231815" />
          <circle
            cx="90"
            cy="112"
            r="26"
            fill="none"
            stroke="#c69c6d"
            strokeDasharray="3 4"
            strokeWidth="1.2"
          />
          {silhouette === "floral-bun" && (
            <g fill="#fcfaf5" stroke="#d5c6b3" strokeWidth="0.7">
              {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={90 + Math.cos(rad) * 24}
                    cy={112 + Math.sin(rad) * 24}
                    r="4.2"
                  />
                );
              })}
            </g>
          )}
        </g>
      )}

      {silhouette === "braid" && (
        <g fill="#231815">
          <ellipse cx="90" cy="112" rx="15" ry="12" />
          <ellipse cx="90" cy="130" rx="13" ry="11" />
          <ellipse cx="90" cy="147" rx="10" ry="10" />
          <ellipse cx="90" cy="162" rx="7" ry="8" />
        </g>
      )}

      {(silhouette === "waves" || silhouette === "curls") && (
        <g fill="#231815">
          <path d="M54 78 Q40 120 50 162 Q64 156 64 118 Z" />
          <path d="M126 78 Q140 120 130 162 Q116 156 116 118 Z" />
          {silhouette === "curls" && (
            <>
              <circle cx="52" cy="136" r="10" />
              <circle cx="128" cy="136" r="10" />
              <circle cx="55" cy="154" r="9" />
              <circle cx="125" cy="154" r="9" />
            </>
          )}
        </g>
      )}

      {silhouette === "ponytail" && (
        <g fill="#231815">
          <ellipse cx="90" cy="48" rx="14" ry="11" />
          <path d="M82 52 Q125 65 130 142 Q110 138 96 86 Z" />
        </g>
      )}

      {silhouette === "half-up" && (
        <g fill="#231815">
          <ellipse cx="90" cy="95" rx="18" ry="11" />
          <path d="M56 84 Q48 128 56 164 L74 160 Q70 124 72 95 Z" />
          <path d="M124 84 Q132 128 124 164 L106 160 Q110 124 108 95 Z" />
        </g>
      )}

      {/* Accessory overlays */}
      {showTikka && (
        <g stroke="#d4a96a" strokeWidth="1.5" fill="#e7c388">
          <line x1="90" y1="38" x2="90" y2="57" />
          <circle cx="90" cy="60" r="4.5" />
          <path d="M56 64 Q90 48 124 64" fill="none" strokeDasharray="2 2" />
        </g>
      )}

      {showFlowers && silhouette !== "floral-bun" && (
        <g fill="#fcfaf5" stroke="#d5c6b3" strokeWidth="0.8">
          <circle cx="64" cy="94" r="4" />
          <circle cx="72" cy="100" r="4" />
          <circle cx="108" cy="100" r="4" />
          <circle cx="116" cy="94" r="4" />
        </g>
      )}

      {showPearls && (
        <g fill="#ffffff" stroke="#c8b8a8" strokeWidth="0.7">
          <circle cx="74" cy="70" r="2.6" />
          <circle cx="84" cy="66" r="2.6" />
          <circle cx="96" cy="66" r="2.6" />
          <circle cx="106" cy="70" r="2.6" />
        </g>
      )}
    </svg>
  );
}

export default function HairstyleStudio() {
  const [selectedId, setSelectedId] = useState(hairstylePresets[0].id);
  const [concept, setConcept] = useState("Elegant Traditional");
  const [length, setLength] = useState<"Short" | "Medium" | "Long">("Long");
  const [outfitColor, setOutfitColor] = useState("#9E2A2B");
  const [accessory, setAccessory] =
    useState<(typeof ACCESSORIES)[number]>("Fresh Jasmine Gajra");
  const [notes, setNotes] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const active =
    hairstylePresets.find((h) => h.id === selectedId) || hairstylePresets[0];
  const isOptimalLength = active.suitableLengths.includes(length);

  async function saveBoard() {
    const payload = {
      name: `${active.name} · ${concept}`,
      note: `${length} hair · ${accessory} · Outfit ${outfitColor} · ${active.prepNote}${notes ? ` · Notes: ${notes}` : ""}`,
    };
    try {
      const existing = JSON.parse(
        localStorage.getItem("xalveriq_hair_boards") || "[]",
      );
      localStorage.setItem(
        "xalveriq_hair_boards",
        JSON.stringify([payload, ...existing].slice(0, 12)),
      );
    } catch {
      /* ignore local storage errors */
    }
    try {
      await api("customer/boards", payload);
      setStatusMsg("Hairstyle brief saved to your dashboard & local board.");
    } catch {
      setStatusMsg(
        "Hairstyle brief saved locally. Sign in to sync across devices.",
      );
    }
  }

  return (
    <div className="hairstyle-studio">
      <div className="hairstyle-controls panel">
        <small className="kicker">Consultation Inputs</small>
        <h2>Design Your Hairstyle</h2>

        <div className="control-block">
          <span className="control-label">Select Silhouette & Style</span>
          <div className="hair-grid-pills" role="group" aria-label="Hairstyle options">
            {hairstylePresets.map((h) => (
              <button
                key={h.id}
                type="button"
                className={selectedId === h.id ? "pill-btn active" : "pill-btn"}
                onClick={() => setSelectedId(h.id)}
                aria-pressed={selectedId === h.id}
              >
                {h.name}
              </button>
            ))}
          </div>
        </div>

        <div className="control-block two-col">
          <label>
            Styling Concept
            <select
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
            >
              {[
                "Elegant Traditional",
                "Modern Luxury",
                "Minimal Natural",
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Natural Hair Length
            <select
              value={length}
              onChange={(e) =>
                setLength(e.target.value as "Short" | "Medium" | "Long")
              }
            >
              <option value="Short">Short (Bob / Shoulder)</option>
              <option value="Medium">Medium (Mid-Back)</option>
              <option value="Long">Long (Waist / Full)</option>
            </select>
          </label>
        </div>

        <div className="control-block">
          <label>
            Hair Accessory / Veil
            <select
              value={accessory}
              onChange={(e) =>
                setAccessory(e.target.value as (typeof ACCESSORIES)[number])
              }
            >
              {ACCESSORIES.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="control-block">
          <span className="control-label">Outfit Colour Reference</span>
          <div className="row" style={{ margin: "8px 0" }}>
            {OUTFIT_SWATCHES.map((sw) => (
              <button
                key={sw.hex}
                type="button"
                className="swatch"
                style={{
                  background: sw.hex,
                  outline:
                    outfitColor.toLowerCase() === sw.hex.toLowerCase()
                      ? "2px solid #292321"
                      : "none",
                  outlineOffset: "2px",
                }}
                aria-label={sw.name}
                title={sw.name}
                onClick={() => setOutfitColor(sw.hex)}
              />
            ))}
            <input
              aria-label="Custom outfit colour"
              type="color"
              value={outfitColor}
              onChange={(e) => setOutfitColor(e.target.value)}
              className="compact-color"
            />
          </div>
          <label>
            Or sample colour from an outfit photo
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  const img = await decode(file);
                  const ctx = document
                    .createElement("canvas")
                    .getContext("2d")!;
                  ctx.drawImage(img, 0, 0, 32, 32);
                  img.close();
                  const px = ctx.getImageData(0, 0, 32, 32).data;
                  const hist: Record<string, number> = {};
                  for (let i = 0; i < px.length; i += 4) {
                    const hex =
                      "#" +
                      Array.from(px.slice(i, i + 3), (v) =>
                        (v >> 4).toString(16).repeat(2),
                      ).join("");
                    hist[hex] = (hist[hex] || 0) + 1;
                  }
                  setOutfitColor(
                    Object.keys(hist).sort((a, b) => hist[b] - hist[a])[0],
                  );
                  setStatusMsg("Outfit colour sampled locally.");
                } catch (err) {
                  setStatusMsg(error(err));
                }
              }}
            />
          </label>
        </div>

        <label>
          Consultation Notes & Preferences
          <textarea
            rows={3}
            maxLength={900}
            placeholder="e.g. Heavy Kanjeevaram pallu pin on left shoulder, prefer face-framing curls..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
      </div>

      <div className="hairstyle-preview panel">
        <div className="preview-header">
          <div>
            <small className="kicker">Live Visual Model Preview</small>
            <h2>{active.name}</h2>
          </div>
          <span className="tag-chip">{active.duration}</span>
        </div>

        <div
          className="hair-preview-stage"
          style={{
            borderColor: outfitColor,
            boxShadow: `inset 0 -10px 0 0 ${outfitColor}`,
          }}
        >
          <div className="hair-model-frame">
            <Image
              src={active.previewImage}
              alt={`${active.name} live studio hairstyle preview`}
              width={640}
              height={640}
              unoptimized
              className="hair-model-img"
            />
            <div
              className="outfit-drape-bar"
              style={{ backgroundColor: outfitColor }}
            >
              <span>Outfit Reference {outfitColor.toUpperCase()}</span>
              <span>{concept}</span>
            </div>
          </div>

          <div className="hair-diagram-card">
            <SilhouetteDiagram
              silhouette={active.silhouette}
              accessory={accessory}
              outfitColor={outfitColor}
            />
            <div className="diagram-meta">
              <span
                className={
                  isOptimalLength ? "fit-badge good" : "fit-badge note"
                }
              >
                {isOptimalLength
                  ? `Ideal for ${length} Hair`
                  : `${length} Hair · Extension/Padding Suggested`}
              </span>
              <p className="diagram-tip">{active.extensionAdvice[length]}</p>
            </div>
          </div>
        </div>

        <p style={{ marginTop: "16px" }}>{active.description}</p>

        <div className="notes-grid">
          <div className="note-box">
            <strong>Crown & Parting</strong>
            <p>{active.crownStructure}</p>
          </div>
          <div className="note-box">
            <strong>Studio Prep</strong>
            <p>{active.prepNote}</p>
          </div>
          <div className="note-box">
            <strong>Accessory & Veil Placement</strong>
            <p>
              Selected: <em>{accessory}</em>. {active.veilTip}
            </p>
          </div>
          <div className="note-box">
            <strong>Jewellery Pairing</strong>
            <p>{active.matchingJewelry}</p>
          </div>
        </div>

        {notes.trim() && (
          <div className="note-box" style={{ marginTop: "12px" }}>
            <strong>Your Consultation Note</strong>
            <p>{notes}</p>
          </div>
        )}

        <div className="row" style={{ marginTop: "20px" }}>
          <Link
            prefetch={false}
            className="btn"
            href={`/book?service=hairstyling&look=${active.id}`}
          >
            <Calendar size={16} /> Book With Hairstyling
          </Link>
          <button type="button" className="outline" onClick={saveBoard}>
            <Check size={16} /> Save Hairstyle Brief
          </button>
          <button
            type="button"
            className="outline"
            onClick={() => window.print()}
          >
            <Printer size={16} /> Print Brief
          </button>
          <Link
            prefetch={false}
            className="outline"
            href="/ai-studio/virtual-makeup"
          >
            <Sparkles size={16} /> Pair With Makeup
          </Link>
        </div>
        {statusMsg && (
          <p role="status" className="status" style={{ marginTop: "10px" }}>
            {statusMsg}
          </p>
        )}
      </div>
    </div>
  );
}
