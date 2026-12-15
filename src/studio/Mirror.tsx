"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import type {
  FaceLandmarker,
  NormalizedLandmark,
} from "@mediapipe/tasks-vision";
import { api, error, download } from "./client";
import { portfolioLooks } from "./looksData";
const shades = [
  "#ad183d",
  "#6c1632",
  "#d25753",
  "#9c5147",
  "#b56277",
  "#902161",
];
export function Compare({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null),
    [cut, set] = useState(48),
    [color, tint] = useState(shades[0]),
    [leftSlug, setLeftSlug] = useState(portfolioLooks[0].slug),
    [rightSlug, setRightSlug] = useState(portfolioLooks[6].slug);

  const lookA =
    portfolioLooks.find((l) => l.slug === leftSlug) || portfolioLooks[0];
  const lookB =
    portfolioLooks.find((l) => l.slug === rightSlug) || portfolioLooks[6];

  return (
    <div className={detailed ? "comparison-wrapper" : ""}>
      <div ref={ref} className="panel">
        <small>Original / lip colour · AI demo</small>
        <svg
          viewBox="0 0 1536 1024"
          width="100%"
          role="img"
          aria-label="Compare lip colours on a generated portrait"
        >
          <image href="/bride.webp" width="1536" height="1024" />
          <clipPath id="right">
            <rect x={cut * 15.36} width="1536" height="1024" />
          </clipPath>
          <path
            clipPath="url(#right)"
            style={{ mixBlendMode: "multiply" }}
            fill={color}
            opacity=".82"
            d="M623 588 Q645 555 678 566 Q701 544 737 569 L786 587 Q768 637 695 645 Q647 644 623 588"
          />
          <line
            x1={cut * 15.36}
            x2={cut * 15.36}
            y2="1024"
            stroke="white"
            strokeWidth="5"
          />
        </svg>
        <input
          aria-label="Before and after"
          type="range"
          value={cut}
          onChange={(e) => set(+e.target.value)}
        />
        <div className="row">
          {shades.slice(0, 3).map((c, i) => (
            <button key={c} onClick={() => tint(c)} aria-pressed={color === c}>
              {["Bridal", "Evening", "Soft glam"][i]}
            </button>
          ))}
          <button
            onClick={() =>
              document.fullscreenElement
                ? document.exitFullscreen()
                : ref.current?.requestFullscreen()
            }
          >
            Fullscreen ↗
          </button>
        </div>
      </div>

      {detailed && (
        <div className="panel" style={{ marginTop: "28px" }}>
          <small className="kicker">Side-by-Side Concept Comparison</small>
          <h2>Compare Two Bridal Styles</h2>
          <div className="split" style={{ gap: "24px", marginTop: "16px" }}>
            {[
              { label: "Style A", value: leftSlug, set: setLeftSlug, look: lookA },
              { label: "Style B", value: rightSlug, set: setRightSlug, look: lookB },
            ].map((col) => (
              <div key={col.label} className="compare-card">
                <label>
                  {col.label}
                  <select
                    value={col.value}
                    onChange={(e) => col.set(e.target.value)}
                  >
                    {portfolioLooks.map((l) => (
                      <option key={l.slug} value={l.slug}>
                        {l.title} ({l.category})
                      </option>
                    ))}
                  </select>
                </label>
                <Image
                  src={col.look.image}
                  alt={col.look.title}
                  width={540}
                  height={540}
                  unoptimized
                  className="look-modal-img"
                />
                <h3>{col.look.title}</h3>
                <p>{col.look.subtitle}</p>
                <div className="palette-strip">
                  {col.look.palette.map((sw) => (
                    <div key={sw.label} className="palette-chip">
                      <span
                        className="swatch"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <small>{sw.label}</small>
                    </div>
                  ))}
                </div>
                <p>
                  <strong>Makeup:</strong> {col.look.makeupSummary}
                </p>
                <p>
                  <strong>Hair:</strong> {col.look.hairstyleSummary}
                </p>
                <p>
                  <strong>Jewellery:</strong> {col.look.jewelryNotes}
                </p>
                <p>
                  <strong>Best For:</strong> {col.look.occasions.join(", ")} ·{" "}
                  {col.look.duration}
                </p>
                <div className="row" style={{ marginTop: "12px" }}>
                  <Link
                    prefetch={false}
                    className="btn"
                    href={`/book?service=${col.look.recommendedService}&look=${col.look.slug}&artist=${col.look.suggestedArtist}`}
                  >
                    Book {col.look.title}
                  </Link>
                  <Link
                    prefetch={false}
                    className="outline"
                    href={`/portfolio/${col.look.slug}`}
                  >
                    View Details ↗
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
type Style = {
  lip: string;
  intensity: number;
  finish: string;
  eyes: string;
  blush: string;
};
const original = {
  lip: shades[0],
  intensity: 65,
  finish: "Satin",
  eyes: "#723957",
  blush: "#d5535b",
};
function paint(
  canvas: HTMLCanvasElement,
  source: HTMLCanvasElement,
  pts: NormalizedLandmark[],
  style: Style,
) {
  const c = canvas.getContext("2d")!,
    w = (canvas.width = source.width),
    h = (canvas.height = source.height);
  c.drawImage(source, 0, 0);
  if (!pts.length) return;
  const x = (i: number) => pts[i].x * w,
    y = (i: number) => pts[i].y * h,
    r = Math.hypot(x(234) - x(454), y(234) - y(454));
  function path(ids: number[], color: string, alpha: number, blur = 0) {
    c.save();
    c.globalAlpha = (alpha * style.intensity) / 100;
    c.globalCompositeOperation = "multiply";
    c.filter = "blur(" + blur + "px)";
    c.fillStyle = color;
    c.beginPath();
    ids.forEach((i, j) => (j ? c.lineTo(x(i), y(i)) : c.moveTo(x(i), y(i))));
    c.closePath();
    c.fill();
    c.restore();
  }
  function glow(
    i: number,
    color: string,
    size: number,
    a: number,
    light = false,
  ) {
    const gradient = c.createRadialGradient(
      x(i),
      y(i),
      0,
      x(i),
      y(i),
      r * size,
    );
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color + "00");
    c.save();
    c.fillStyle = gradient;
    c.globalAlpha = (a * style.intensity) / 100;
    c.globalCompositeOperation = light ? "screen" : "multiply";
    c.fillRect(0, 0, w, h);
    c.restore();
  }
  path(
    [10, 338, 284, 389, 454, 397, 152, 172, 234, 162, 54, 109],
    "#e2b798",
    0.16,
    r * 0.03,
  );
  for (const i of [50, 280]) glow(i, style.blush, 0.16, 0.62);
  for (const i of [117, 346]) glow(i, "#ffe6cc", 0.09, 0.38, true);
  for (const a of [
    [33, 160, 159, 158, 133, 56, 27, 30],
    [263, 387, 386, 385, 362, 286, 257, 260],
  ]) {
    path(a, style.eyes, 0.62, r * 0.012);
    path(a.slice(0, 5).concat(a[0]), "#301723", 0.28, r * 0.003);
  }
  path([70, 63, 105, 66, 107, 55, 65, 52, 53, 46], "#4a2b20", 0.46, r * 0.004);
  path(
    [300, 293, 334, 296, 336, 285, 295, 282, 283, 276],
    "#4a2b20",
    0.46,
    r * 0.004,
  );
  path(
    [
      61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 308, 415, 310, 311, 312,
      13, 82, 81, 80, 191, 78,
    ],
    style.lip,
    1,
    r * 0.002,
  );
  path(
    [
      61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 308, 324, 318, 402,
      317, 14, 87, 178, 88, 95, 78,
    ],
    style.lip,
    1,
    r * 0.002,
  );
  if (style.finish !== "Matte")
    glow(85, "#fff4ef", 0.029, style.finish === "Glossy" ? 0.9 : 0.33, true);
}
export async function decode(file: File) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 6000000
  )
    throw Error("Choose a JPEG, PNG or WebP up to 6 MB.");
  const img = await createImageBitmap(file);
  if (img.width * img.height > 25000000) {
    img.close();
    throw Error("Choose a smaller photo");
  }
  return img;
}
export default function Mirror({ lip }: { lip?: string }) {
  const base = useRef<HTMLCanvasElement>(null),
    out = useRef<HTMLCanvasElement>(null),
    video = useRef<HTMLVideoElement>(null);
  const [style, set] = useState({
      ...original,
      lip: lip && /^#[a-f0-9]{6}$/i.test(lip) ? lip : original.lip,
    }),
    [undo, history] = useState<Style[]>([]),
    [msg, status] = useState(""),
    [cut, split] = useState(0),
    [saveMsg, saved] = useState("");
  const engine = useRef<FaceLandmarker | null>(null),
    points = useRef<NormalizedLandmark[]>([]),
    current = useRef(style),
    seq = useRef(0);
  function change(p: Partial<Style>) {
    history((a) => [...a.slice(-30), style]);
    set({ ...style, ...p });
  }
  useEffect(() => {
    current.current = style;
    if (out.current && base.current)
      paint(out.current, base.current, points.current, style);
  }, [style]);
  useEffect(() => {
    const v = video.current!,
      b = base.current!,
      o = out.current!,
      counter = seq;
    let live = true,
      timer = 0;
    function stop() {
      counter.current++;
      clearTimeout(timer);
      (v.srcObject as MediaStream | null)?.getTracks().forEach((t) => t.stop());
      v.srcObject = null;
    }
    function frame(src: ImageBitmap | HTMLVideoElement) {
      const w = src instanceof HTMLVideoElement ? src.videoWidth : src.width,
        h = src instanceof HTMLVideoElement ? src.videoHeight : src.height;
      if (!w) return;
      const scale = Math.min(1, 1000 / Math.max(w, h));
      b.width = w * scale;
      b.height = h * scale;
      b.getContext("2d")!.drawImage(src, 0, 0, b.width, b.height);
      const faces = engine.current?.detect(b).faceLandmarks || [];
      points.current = faces.length === 1 ? faces[0] : [];
      paint(o, b, points.current, current.current);
      status(
        !faces.length
          ? "No face detected. Try a brighter front-facing portrait."
          : faces.length > 1
            ? "Use a photo with one face."
            : "Face detected · preview active",
      );
    }
    async function start(file?: File, camera = false) {
      stop();
      const ticket = counter.current;
      status("Preparing your mirror…");
      try {
        if (camera) {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
          });
          if (!live || ticket !== counter.current) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          v.srcObject = stream;
          await v.play();
        }
        if (!engine.current) {
          const { FaceLandmarker, FilesetResolver } =
            await import("@mediapipe/tasks-vision");
          const model = await FaceLandmarker.createFromOptions(
            await FilesetResolver.forVisionTasks("/wasm"),
            {
              baseOptions: { modelAssetPath: "/face.task" },
              numFaces: 2,
              runningMode: "IMAGE",
            },
          );
          if (!live || ticket !== counter.current) {
            model.close();
            return;
          }
          engine.current = model;
        }
        if (camera) {
          const tick = () => {
            if (!live || ticket !== counter.current) return;
            try {
              frame(v);
              timer = window.setTimeout(tick, 100);
            } catch {
              stop();
              status("Camera interrupted. Upload a photo.");
            }
          };
          tick();
        } else {
          const img = file
            ? await decode(file)
            : await createImageBitmap(await (await fetch("/1.webp")).blob());
          if (live && ticket === counter.current) frame(img);
          img.close();
        }
      } catch (e) {
        if (live && ticket === counter.current) {
          stop();
          status(
            camera
              ? "Camera unavailable or denied. Upload a photo."
              : error(e) + " · Try the look comparison instead.",
          );
        }
      }
    }
    const upload = document.querySelector<HTMLInputElement>("#portrait")!,
      camera = document.querySelector<HTMLButtonElement>("#camera")!,
      reset = document.querySelector<HTMLButtonElement>("#clear")!;
    upload.onchange = () => {
      if (upload.files?.[0]) void start(upload.files[0]);
    };
    camera.onclick = () => void start(undefined, true);
    reset.onclick = () => {
      upload.value = "";
      points.current = [];
      b.width = o.width = 1;
      void start();
    };
    void start();
    window.addEventListener("pagehide", stop);
    return () => {
      live = false;
      stop();
      engine.current?.close();
      engine.current = null;
      window.removeEventListener("pagehide", stop);
    };
  }, []);
  return (
    <div className="split">
      <div>
        <div className="mirror">
          <video ref={video} muted playsInline />
          <canvas ref={base} />
          <canvas style={{ clipPath: "inset(0 0 0 " + cut + "%)" }} ref={out} />
        </div>
        <p role="status">{msg}</p>
        <label>
          Before / after
          <input
            type="range"
            value={cut}
            onChange={(e) => split(+e.target.value)}
          />
        </label>
        <label>
          On-device photo · 6 MB maximum
          <input
            id="portrait"
            type="file"
            accept="image/png,image/jpeg,image/webp"
          />
        </label>
        <div className="row">
          <button className="outline" id="camera">
            Allow camera
          </button>
          <button id="clear">Stop & clear photo</button>
        </div>
      </div>
      <div>
        <p>
          Virtual makeup is an approximate visualization. Real-world appearance
          may vary.
        </p>
        <div className="control-block">
          <span className="control-label">Signature Look Presets</span>
          <div className="filter-pills" style={{ marginTop: "6px" }}>
            {portfolioLooks.slice(0, 4).map((lk) => (
              <button
                key={lk.slug}
                type="button"
                className="pill-btn"
                onClick={() =>
                  change({
                    lip: lk.palette[0].hex,
                    eyes: lk.palette[1].hex,
                    blush: lk.palette[2].hex,
                  })
                }
              >
                {lk.title}
              </button>
            ))}
          </div>
        </div>
        <h3>Lip colour</h3>
        <div className="row">
          {shades.map((c) => (
            <button
              key={c}
              aria-label={c}
              style={{ background: c }}
              className="swatch"
              onClick={() => change({ lip: c })}
            />
          ))}
        </div>
        {(["lip", "eyes", "blush"] as const).map((k) => (
          <label key={k}>
            {k}
            <input
              type="color"
              value={style[k]}
              onChange={(e) => change({ [k]: e.target.value })}
            />
          </label>
        ))}
        <label>
          Intensity {style.intensity}%
          <input
            type="range"
            value={style.intensity}
            onChange={(e) => change({ intensity: +e.target.value })}
          />
        </label>
        <label>
          Finish
          <select
            value={style.finish}
            onChange={(e) => change({ finish: e.target.value })}
          >
            {["Matte", "Satin", "Glossy"].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <div className="row">
          <button
            disabled={!undo.length}
            onClick={() => {
              set(undo[undo.length - 1]);
              history(undo.slice(0, -1));
            }}
          >
            Undo
          </button>
          <button onClick={() => change(original)}>Reset</button>
          <button
            onClick={() => download("preview.png", out.current!.toDataURL())}
          >
            Download
          </button>
          <button
            className="btn"
            onClick={() =>
              api("customer/looks", {
                name: style.lip,
                note: JSON.stringify(style),
              })
                .then(() => saved("Saved in your dashboard"))
                .catch((e) => saved(error(e)))
            }
          >
            Save colours only
          </button>
        </div>
        <p role="status">{saveMsg}</p>
        <Link prefetch={false} href="/ai-studio/look-comparison">
          Look comparison ↗
        </Link>
      </div>
    </div>
  );
}
