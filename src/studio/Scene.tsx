"use client";
import Link from "next/link";
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { useRef, useState, useEffect } from "react";
import { Sparkles, RotateCcw, Sun, Eye } from "lucide-react";

type LipFinish = "Matte" | "Satin" | "Glossy";
type SkinFinish = "Natural Matte" | "Satin" | "Dewy Glow";
type BrowStyle = "Soft Arch" | "Feathered Natural" | "Defined Sculpted";
type ViewMode = "bust" | "vanity";

const LIP_PRESETS = [
  { name: "Crimson Velvet", hex: "#982842" },
  { name: "Terracotta Rose", hex: "#9E372A" },
  { name: "Rosewood Nude", hex: "#B56F68" },
  { name: "Berry Noir", hex: "#6B2335" },
  { name: "Petal Pink", hex: "#C98386" },
];

const BLUSH_PRESETS = [
  { name: "Warm Apricot", hex: "#C8735C" },
  { name: "Petal Rose", hex: "#D69086" },
  { name: "Berry Flush", hex: "#A8565E" },
  { name: "Terracotta Sun", hex: "#B6644B" },
];

const EYESHADOW_PALETTES = [
  {
    name: "Champagne Gold",
    shades: ["#D8B88A", "#B88E65", "#8B6347", "#F2DEC2", "#6A4834", "#CFA57A"],
  },
  {
    name: "Bronze Goddess",
    shades: ["#B08548", "#8A5E35", "#5C3924", "#E5C18A", "#9E6D43", "#4A2D1E"],
  },
  {
    name: "Rose Quartz",
    shades: ["#C88A8E", "#A6656C", "#74444C", "#EED2CE", "#BA7B77", "#5B363C"],
  },
  {
    name: "Smoky Plum",
    shades: ["#764A5B", "#4F313D", "#2E1C24", "#C7A3AF", "#926273", "#23171C"],
  },
  {
    name: "Emerald Bridal",
    shades: ["#4A725A", "#2C4D3B", "#C89B54", "#E6CE9E", "#6F8B74", "#24342B"],
  },
];

const SKIN_TONES = [
  { name: "Porcelain", hex: "#F2D5C4" },
  { name: "Warm Ivory", hex: "#E4B99B" },
  { name: "Golden Honey", hex: "#C8926E" },
  { name: "Deep Amber", hex: "#945F41" },
];

const BROW_TONES = [
  { name: "Espresso", hex: "#38241C" },
  { name: "Soft Cocoa", hex: "#5C3E31" },
  { name: "Charcoal", hex: "#231E1D" },
];

const LIGHTING_PRESETS = [
  { name: "Warm Daylight", hex: 0xfff1e3, intensity: 1.15, env: 0.72 },
  { name: "Golden Hour", hex: 0xffd5a6, intensity: 1.35, env: 0.8 },
  { name: "Candlelit Reception", hex: 0xffbe8a, intensity: 0.95, env: 0.55 },
  { name: "Editorial Flash", hex: 0xffffff, intensity: 1.45, env: 0.9 },
];

type SceneHandles = {
  renderer: T.WebGLRenderer;
  scene: T.Scene;
  camera: T.PerspectiveCamera;
  root: T.Group;
  vanityGroup: T.Group;
  bustGroup: T.Group;
  keyLight: T.DirectionalLight;
  lipMat: T.MeshPhysicalMaterial;
  skinMat: T.MeshPhysicalMaterial;
  blushMat: T.MeshStandardMaterial;
  eyeLidMat: T.MeshStandardMaterial;
  linerMat: T.MeshStandardMaterial;
  linerMeshes: T.Mesh[];
  browMat: T.MeshStandardMaterial;
  browMeshes: T.Mesh[];
  highlightMat: T.MeshStandardMaterial;
  paletteMats: T.MeshStandardMaterial[];
  blushPanMat: T.MeshStandardMaterial;
  foundationMat: T.MeshPhysicalMaterial;
  resetRotation: () => void;
};

export default function Scene({
  initialLip,
}: {
  initialLip?: string;
} = {}) {
  const host = useRef<HTMLDivElement>(null);
  const handles = useRef<SceneHandles | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>("bust");
  const [lip, setLip] = useState(
    initialLip && /^#[a-f0-9]{6}$/i.test(initialLip)
      ? initialLip
      : LIP_PRESETS[0].hex,
  );
  const [lipFinish, setLipFinish] = useState<LipFinish>("Satin");
  const [blush, setBlush] = useState(BLUSH_PRESETS[0].hex);
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [linerIntensity, setLinerIntensity] = useState(70);
  const [browStyle, setBrowStyle] = useState<BrowStyle>("Soft Arch");
  const [browTone, setBrowTone] = useState(BROW_TONES[0].hex);
  const [skinTone, setSkinTone] = useState(SKIN_TONES[1].hex);
  const [skinFinish, setSkinFinish] = useState<SkinFinish>("Satin");
  const [highlightIntensity, setHighlightIntensity] = useState(65);
  const [lightingIdx, setLightingIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [failed, setFailed] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => setFailed(true));
      return;
    }

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(0, 2.2, 10.5);
    camera.lookAt(0, 0.2, 0);

    const pm = new T.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pm.fromScene(room);
    scene.environmentIntensity = 0.72;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    scene.environment = env.texture;
    room.dispose();
    pm.dispose();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    el.appendChild(renderer.domElement);

    const keyLight = new T.DirectionalLight(0xfff1e3, 1.15);
    keyLight.position.set(3, 6, 5);
    scene.add(keyLight);

    const rimLight = new T.DirectionalLight(0xf6d8c4, 0.45);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const root = new T.Group();
    const vanityGroup = new T.Group();
    const bustGroup = new T.Group();
    root.add(vanityGroup, bustGroup);
    scene.add(root);

    const lipMat = new T.MeshPhysicalMaterial({
      color: "#982842",
      roughness: 0.32,
      metalness: 0.05,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
    });
    const skinMat = new T.MeshPhysicalMaterial({
      color: "#E4B99B",
      roughness: 0.55,
      metalness: 0.0,
      clearcoat: 0.18,
      clearcoatRoughness: 0.45,
    });
    const blushMat = new T.MeshStandardMaterial({
      color: "#C8735C",
      roughness: 0.8,
      transparent: true,
      opacity: 0.42,
    });
    const eyeLidMat = new T.MeshStandardMaterial({
      color: "#D8B88A",
      roughness: 0.28,
      metalness: 0.45,
    });
    const linerMat = new T.MeshStandardMaterial({
      color: "#1B1413",
      roughness: 0.3,
      transparent: true,
      opacity: 0.85,
    });
    const browMat = new T.MeshStandardMaterial({
      color: "#38241C",
      roughness: 0.72,
    });
    const highlightMat = new T.MeshStandardMaterial({
      color: "#FFF1DC",
      roughness: 0.16,
      metalness: 0.35,
      transparent: true,
      opacity: 0.52,
    });
    const foundationMat = new T.MeshPhysicalMaterial({
      color: "#E4B99B",
      roughness: 0.25,
      metalness: 0.05,
      clearcoat: 0.4,
      opacity: 0.9,
      transparent: true,
    });
    const blushPanMat = new T.MeshStandardMaterial({
      color: "#C8735C",
      roughness: 0.6,
    });
    const paletteMats = Array.from({ length: 6 }, () => {
      return new T.MeshStandardMaterial({
        color: "#D8B88A",
        roughness: 0.3,
        metalness: 0.32,
      });
    });

    const disposables: T.BufferGeometry[] = [];
    const extraMats: T.Material[] = [];

    function addPiece(
      target: T.Group,
      geo: T.BufferGeometry,
      mat: T.Material,
      x: number,
      y: number,
      z: number,
      sx = 1,
      sy = 1,
      sz = 1,
    ) {
      disposables.push(geo);
      const mesh = new T.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.scale.set(sx, sy, sz);
      target.add(mesh);
      return mesh;
    }

    const goldMat = new T.MeshStandardMaterial({
      color: "#e2b073",
      metalness: 0.9,
      roughness: 0.2,
    });
    const espressoMat = new T.MeshStandardMaterial({
      color: "#24191d",
      metalness: 0.45,
      roughness: 0.3,
    });
    const ivoryMat = new T.MeshStandardMaterial({
      color: "#f8e8da",
      metalness: 0.05,
      roughness: 0.35,
    });
    const hairMat = new T.MeshStandardMaterial({
      color: "#221715",
      metalness: 0.18,
      roughness: 0.58,
    });
    const pearlMat = new T.MeshStandardMaterial({
      color: "#fcf6ef",
      metalness: 0.15,
      roughness: 0.14,
    });
    extraMats.push(goldMat, espressoMat, ivoryMat, hairMat, pearlMat);

    // 1. Sculpted 3D Beauty Bust Model
    addPiece(
      bustGroup,
      new T.CylinderGeometry(1.45, 1.65, 0.28, 64),
      ivoryMat,
      0,
      -2.25,
      0,
    );
    addPiece(
      bustGroup,
      new T.CylinderGeometry(1.48, 1.48, 0.06, 64),
      goldMat,
      0,
      -2.08,
      0,
    );
    addPiece(
      bustGroup,
      new T.CylinderGeometry(0.46, 0.62, 1.45, 48),
      skinMat,
      0,
      -1.25,
      -0.05,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(1.25, 48, 36, 0, Math.PI * 2, 0, Math.PI * 0.48),
      skinMat,
      0,
      -2.18,
      0,
      1.05,
      0.55,
      0.7,
    );
    for (let i = -5; i <= 5; i++) {
      const a = i * 0.23;
      addPiece(
        bustGroup,
        new T.SphereGeometry(0.065, 20, 20),
        i === 0 ? goldMat : pearlMat,
        Math.sin(a) * 0.53,
        -1.15 - Math.cos(a) * 0.04,
        Math.cos(a) * 0.49,
      );
    }
    addPiece(
      bustGroup,
      new T.SphereGeometry(1.12, 64, 64),
      skinMat,
      0,
      0.38,
      0,
      0.86,
      1.16,
      0.94,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.7, 48, 48),
      skinMat,
      0,
      -0.38,
      0.16,
      0.78,
      0.66,
      0.84,
    );
    const nose = addPiece(
      bustGroup,
      new T.CylinderGeometry(0.06, 0.11, 0.58, 24),
      skinMat,
      0,
      0.2,
      0.98,
    );
    nose.rotation.x = -0.22;

    addPiece(
      bustGroup,
      new T.SphereGeometry(0.22, 24, 24),
      highlightMat,
      -0.52,
      0.08,
      0.84,
      1.1,
      0.42,
      0.35,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.22, 24, 24),
      highlightMat,
      0.52,
      0.08,
      0.84,
      1.1,
      0.42,
      0.35,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.075, 20, 20),
      highlightMat,
      0,
      0.02,
      1.09,
      0.8,
      1.5,
      0.6,
    );

    addPiece(
      bustGroup,
      new T.SphereGeometry(0.28, 32, 32),
      blushMat,
      -0.48,
      -0.06,
      0.82,
      1.1,
      0.85,
      0.36,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.28, 32, 32),
      blushMat,
      0.48,
      -0.06,
      0.82,
      1.1,
      0.85,
      0.36,
    );

    const linerMeshes: T.Mesh[] = [];
    const browMeshes: T.Mesh[] = [];
    for (const side of [-1, 1]) {
      addPiece(
        bustGroup,
        new T.SphereGeometry(0.115, 24, 24),
        espressoMat,
        side * 0.34,
        0.34,
        0.92,
        1.1,
        0.62,
        0.4,
      );
      const lid = addPiece(
        bustGroup,
        new T.SphereGeometry(0.18, 28, 24, 0, Math.PI, 0, Math.PI * 0.55),
        eyeLidMat,
        side * 0.34,
        0.36,
        0.88,
        1.2,
        0.85,
        0.6,
      );
      lid.rotation.x = -0.35;
      const liner = addPiece(
        bustGroup,
        new T.TorusGeometry(0.14, 0.018, 12, 28, Math.PI * 0.85),
        linerMat,
        side * 0.35,
        0.34,
        0.93,
        1.25,
        0.55,
        0.6,
      );
      liner.rotation.z = side * -0.15;
      linerMeshes.push(liner);
      const brow = addPiece(
        bustGroup,
        new T.TorusGeometry(0.24, 0.025, 12, 28, Math.PI * 0.65),
        browMat,
        side * 0.35,
        0.46,
        0.92,
        1.05,
        0.52,
        0.45,
      );
      brow.rotation.z = Math.PI * 0.18 + side * -0.06;
      browMeshes.push(brow);
      addPiece(
        bustGroup,
        new T.SphereGeometry(0.08, 20, 20),
        goldMat,
        side * 0.96,
        0.04,
        -0.02,
      );
      addPiece(
        bustGroup,
        new T.SphereGeometry(0.065, 20, 20),
        pearlMat,
        side * 0.96,
        -0.12,
        -0.02,
      );
    }

    addPiece(
      bustGroup,
      new T.SphereGeometry(0.145, 28, 24),
      lipMat,
      -0.085,
      -0.37,
      0.93,
      1.15,
      0.56,
      0.55,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.145, 28, 24),
      lipMat,
      0.085,
      -0.37,
      0.93,
      1.15,
      0.56,
      0.55,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.21, 32, 24),
      lipMat,
      0,
      -0.44,
      0.92,
      1.22,
      0.55,
      0.56,
    );

    addPiece(
      bustGroup,
      new T.SphereGeometry(1.16, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairMat,
      0,
      0.44,
      -0.1,
      0.91,
      1.14,
      1.02,
    ).rotation.x = -0.38;
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.56, 36, 36),
      hairMat,
      0,
      -0.08,
      -1.08,
      1.12,
      0.95,
      0.85,
    );
    addPiece(
      bustGroup,
      new T.SphereGeometry(0.065, 20, 20),
      goldMat,
      0,
      0.86,
      0.84,
      1,
      1.3,
      0.5,
    );
    addPiece(
      bustGroup,
      new T.CylinderGeometry(0.012, 0.012, 0.72, 12),
      goldMat,
      0,
      1.22,
      0.66,
    ).rotation.x = 0.55;

    // 2. Luxury Cosmetics Vanity Set
    const tray = (
      x: number,
      z: number,
      base: number,
      r: number,
      h: number,
      mat: T.Material,
      top = r,
    ) =>
      addPiece(
        vanityGroup,
        new T.CylinderGeometry(top, r, h, 64),
        mat,
        x,
        base + h / 2,
        z,
      );

    const trayBaseMat = new T.MeshStandardMaterial({
      color: "#d6af98",
      roughness: 0.4,
    });
    extraMats.push(trayBaseMat);
    tray(0, 0, -2.1, 3.3, 0.52, trayBaseMat);
    tray(0, 0, -1.58, 3.31, 0.06, goldMat);
    tray(0, 0, -1.52, 3.28, 0.12, ivoryMat);

    tray(-1.54, 0.65, -1.4, 0.39, 1.33, espressoMat);
    tray(-1.54, 0.65, -0.38, 0.4, 0.18, goldMat);
    tray(-1.54, 0.65, -0.07, 0.32, 0.8, goldMat);
    const bulletGeo = new T.CylinderGeometry(0.25, 0.25, 1, 64);
    const pos = bulletGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) > 0) pos.setY(i, 0.5 + pos.getX(i) * 0.85);
    }
    bulletGeo.computeVertexNormals();
    addPiece(vanityGroup, bulletGeo, lipMat, -1.54, 1.23, 0.65);

    const glassMat = new T.MeshPhysicalMaterial({
      color: "#fbe6dd",
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.45,
      transparent: true,
      opacity: 0.6,
    });
    extraMats.push(glassMat);
    addPiece(
      vanityGroup,
      new T.BoxGeometry(1.25, 1.74, 0.96),
      glassMat,
      0.74,
      -0.5,
      -0.72,
    );
    addPiece(
      vanityGroup,
      new T.BoxGeometry(1.04, 1.22, 0.8),
      foundationMat,
      0.74,
      -0.68,
      -0.72,
    );
    tray(0.74, -0.72, 0.37, 0.27, 0.3, goldMat);
    addPiece(
      vanityGroup,
      new T.OctahedronGeometry(0.52),
      ivoryMat,
      0.74,
      0.94,
      -0.72,
    );

    tray(1.48, 0.92, -1.39, 0.92, 0.21, goldMat);
    tray(1.48, 0.92, -1.18, 0.78, 0.05, blushPanMat);
    const mirrorLid = tray(1.48, 0.08, -0.46, 0.9, 0.08, goldMat);
    mirrorLid.rotation.x = 1.28;

    for (const [idx, x] of [1.82, 2.32].entries()) {
      tray(x, -0.8, -1.4, 0.095, 2.62, espressoMat);
      tray(x, -0.8, 1.22, 0.1, 0.65, goldMat, 0.19);
      const tuftMat = new T.MeshStandardMaterial({
        color: "#7e5144",
        roughness: 0.92,
      });
      extraMats.push(tuftMat);
      addPiece(
        vanityGroup,
        new T.SphereGeometry(0.34, 36, 36),
        tuftMat,
        x,
        2.11,
        -0.8,
        idx ? 0.62 : 1,
        1.65,
        1,
      );
    }

    addPiece(
      vanityGroup,
      new T.BoxGeometry(1.94, 0.15, 1.1),
      espressoMat,
      -0.46,
      -1.3,
      1.91,
    );
    paletteMats.forEach((mat, i) => {
      addPiece(
        vanityGroup,
        new T.BoxGeometry(0.54, 0.06, 0.4),
        mat,
        -1.08 + (i % 3) * 0.62,
        -1.2,
        1.68 + Math.floor(i / 3) * 0.47,
      );
    });

    let angle = 0;
    let drag = false;
    let frame = 0;
    let visible = false;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

    function render() {
      renderer.render(scene, camera);
    }
    function animate(t: number) {
      if (!visible) return;
      root.position.y = 0.04 * Math.sin(t * 0.0012);
      if (autoRotateRef.current && !drag) {
        angle += 0.004;
      }
      root.rotation.y = angle;
      render();
      frame = requestAnimationFrame(animate);
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (!reduce && visible) frame = requestAnimationFrame(animate);
    });
    io.observe(el);

    const ro = new ResizeObserver(() => {
      if (!el.clientWidth || !el.clientHeight) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.position.z = Math.max(9.5, 11 / camera.aspect);
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
      render();
    });
    ro.observe(el);

    el.onpointerdown = (e) => {
      drag = true;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (drag) {
        angle += e.movementX * 0.012;
        root.rotation.y = angle;
        render();
      }
    };
    el.onlostpointercapture = () => {
      drag = false;
    };
    el.onkeydown = (e) => {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        angle += e.key === "ArrowLeft" ? -0.22 : 0.22;
        root.rotation.y = angle;
        render();
      }
    };

    handles.current = {
      renderer,
      scene,
      camera,
      root,
      vanityGroup,
      bustGroup,
      keyLight,
      lipMat,
      skinMat,
      blushMat,
      eyeLidMat,
      linerMat,
      linerMeshes,
      browMat,
      browMeshes,
      highlightMat,
      paletteMats,
      blushPanMat,
      foundationMat,
      resetRotation: () => {
        angle = 0;
        root.rotation.y = 0;
        render();
      },
    };
    render();

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      disposables.forEach((g) => g.dispose());
      [
        lipMat,
        skinMat,
        blushMat,
        eyeLidMat,
        linerMat,
        browMat,
        highlightMat,
        foundationMat,
        blushPanMat,
        ...paletteMats,
        ...extraMats,
      ].forEach((m) => m.dispose());
      env.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      handles.current = null;
    };
  }, []);

  useEffect(() => {
    const h = handles.current;
    if (!h) return;

    h.bustGroup.visible = viewMode === "bust";
    h.vanityGroup.visible = viewMode === "vanity";

    h.lipMat.color.set(lip);
    h.lipMat.roughness =
      lipFinish === "Matte" ? 0.78 : lipFinish === "Satin" ? 0.34 : 0.1;
    h.lipMat.clearcoat =
      lipFinish === "Matte" ? 0.0 : lipFinish === "Satin" ? 0.45 : 1.0;

    h.blushMat.color.set(blush);
    h.blushPanMat.color.set(blush);
    const pal = EYESHADOW_PALETTES[paletteIdx];
    h.eyeLidMat.color.set(pal.shades[0]);
    h.paletteMats.forEach((m, i) => m.color.set(pal.shades[i]));

    h.linerMat.opacity = Math.max(0.08, linerIntensity / 100);
    const linerScale = 0.65 + (linerIntensity / 100) * 0.6;
    h.linerMeshes.forEach((m) => m.scale.set(1.25, 0.45 * linerScale, 0.6));

    h.browMat.color.set(browTone);
    const browThickness =
      browStyle === "Feathered Natural"
        ? 0.55
        : browStyle === "Soft Arch"
          ? 0.48
          : 0.68;
    h.browMeshes.forEach((m, idx) => {
      const side = idx === 0 ? -1 : 1;
      m.scale.set(1.05, browThickness, 0.45);
      m.rotation.z =
        browStyle === "Defined Sculpted"
          ? Math.PI * 0.21 + side * -0.1
          : Math.PI * 0.18 + side * -0.05;
    });

    h.skinMat.color.set(skinTone);
    h.foundationMat.color.set(skinTone);
    h.skinMat.roughness =
      skinFinish === "Natural Matte"
        ? 0.75
        : skinFinish === "Satin"
          ? 0.48
          : 0.24;
    h.skinMat.clearcoat =
      skinFinish === "Natural Matte"
        ? 0.04
        : skinFinish === "Satin"
          ? 0.22
          : 0.62;

    h.highlightMat.opacity = (highlightIntensity / 100) * 0.78;

    const light = LIGHTING_PRESETS[lightingIdx];
    h.keyLight.color.setHex(light.hex);
    h.keyLight.intensity = light.intensity;
    h.scene.environmentIntensity = light.env;

    h.renderer.render(h.scene, h.camera);
  }, [
    viewMode,
    lip,
    lipFinish,
    blush,
    paletteIdx,
    linerIntensity,
    browStyle,
    browTone,
    skinTone,
    skinFinish,
    highlightIntensity,
    lightingIdx,
  ]);

  if (failed) {
    return (
      <div className="panel">
        <h3>WebGL unavailable</h3>
        <p>
          Your current device or browser context has disabled 3D WebGL
          rendering. You can still preview your selected look palette below or
          open the on-device Virtual Mirror.
        </p>
        <div className="palette-strip">
          <div className="palette-chip">
            <span className="swatch" style={{ background: lip }} />
            <small>Lip ({lipFinish})</small>
          </div>
          <div className="palette-chip">
            <span className="swatch" style={{ background: blush }} />
            <small>Blush</small>
          </div>
          <div className="palette-chip">
            <span
              className="swatch"
              style={{
                background: EYESHADOW_PALETTES[paletteIdx].shades[0],
              }}
            />
            <small>{EYESHADOW_PALETTES[paletteIdx].name}</small>
          </div>
          <div className="palette-chip">
            <span className="swatch" style={{ background: skinTone }} />
            <small>{skinFinish}</small>
          </div>
        </div>
        <div className="row">
          <Link prefetch={false} className="btn" href="/ai-studio/virtual-makeup">
            Open Virtual Mirror ↗
          </Link>
          <Link prefetch={false} className="outline" href="/portfolio">
            Browse still portraits ↗
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="studio-3d-layout">
      <div className="scene-stage">
        <div className="scene-toolbar">
          <div className="filter-pills" role="group" aria-label="3D Studio view">
            <button
              type="button"
              className={viewMode === "bust" ? "pill-btn active" : "pill-btn"}
              onClick={() => setViewMode("bust")}
            >
              <Eye size={14} /> 3D Beauty Bust
            </button>
            <button
              type="button"
              className={viewMode === "vanity" ? "pill-btn active" : "pill-btn"}
              onClick={() => setViewMode("vanity")}
            >
              <Sparkles size={14} /> Atelier Cosmetics Set
            </button>
          </div>
          <div className="row">
            <button
              type="button"
              className="pill-btn"
              onClick={() => setAutoRotate(!autoRotate)}
              aria-pressed={autoRotate}
            >
              {autoRotate ? "Pause Orbit" : "Auto Orbit"}
            </button>
            <button
              type="button"
              className="pill-btn"
              onClick={() => handles.current?.resetRotation()}
              title="Reset rotation"
            >
              <RotateCcw size={14} /> Reset Angle
            </button>
          </div>
        </div>

        <div
          ref={host}
          tabIndex={0}
          aria-label="Drag or use arrow keys to rotate 3D beauty model"
          className="scene"
        />

        <div className="scene-caption">
          <small>
            Drag or use ← / → arrow keys to orbit · Lighting:{" "}
            {LIGHTING_PRESETS[lightingIdx].name}
          </small>
          <div className="row" style={{ marginTop: "10px" }}>
            <Link
              prefetch={false}
              className="btn"
              href={`/ai-studio/virtual-makeup?lip=${lip.slice(1)}`}
            >
              Try Lip Shade in Virtual Mirror ↗
            </Link>
            <Link prefetch={false} className="outline" href="/book?service=bridal">
              Book This Finish
            </Link>
          </div>
        </div>
      </div>

      <div className="panel studio-3d-controls">
        <small className="kicker">Live 3D Customizer</small>
        <h3>Atelier Shade & Finish</h3>

        <div className="control-block">
          <span className="control-label">Lipstick Shade & Finish</span>
          <div className="row" style={{ margin: "8px 0" }}>
            {LIP_PRESETS.map((p) => (
              <button
                key={p.hex}
                type="button"
                className="swatch"
                style={{
                  background: p.hex,
                  outline:
                    lip.toLowerCase() === p.hex.toLowerCase()
                      ? "2px solid #292321"
                      : "none",
                  outlineOffset: "2px",
                }}
                aria-label={p.name}
                title={p.name}
                onClick={() => setLip(p.hex)}
              />
            ))}
            <input
              aria-label="Custom lip shade"
              type="color"
              value={lip}
              onChange={(e) => setLip(e.target.value)}
              className="compact-color"
            />
          </div>
          <div className="filter-pills">
            {(["Matte", "Satin", "Glossy"] as LipFinish[]).map((f) => (
              <button
                key={f}
                type="button"
                className={lipFinish === f ? "pill-btn active" : "pill-btn"}
                onClick={() => setLipFinish(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="control-block">
          <span className="control-label">Blush Tone</span>
          <div className="row" style={{ margin: "8px 0" }}>
            {BLUSH_PRESETS.map((b) => (
              <button
                key={b.hex}
                type="button"
                className="swatch"
                style={{
                  background: b.hex,
                  outline:
                    blush.toLowerCase() === b.hex.toLowerCase()
                      ? "2px solid #292321"
                      : "none",
                  outlineOffset: "2px",
                }}
                aria-label={b.name}
                title={b.name}
                onClick={() => setBlush(b.hex)}
              />
            ))}
            <input
              aria-label="Custom blush tone"
              type="color"
              value={blush}
              onChange={(e) => setBlush(e.target.value)}
              className="compact-color"
            />
          </div>
        </div>

        <div className="control-block">
          <label>
            Eyeshadow Palette
            <select
              value={paletteIdx}
              onChange={(e) => setPaletteIdx(Number(e.target.value))}
            >
              {EYESHADOW_PALETTES.map((pal, i) => (
                <option key={pal.name} value={i}>
                  {pal.name}
                </option>
              ))}
            </select>
          </label>
          <div className="row" style={{ gap: "6px" }}>
            {EYESHADOW_PALETTES[paletteIdx].shades.map((s, idx) => (
              <span
                key={idx}
                className="mini-swatch"
                style={{ background: s, width: "22px", height: "22px" }}
                title={s}
              />
            ))}
          </div>
        </div>

        <div className="control-block two-col">
          <label>
            Eyeliner Intensity ({linerIntensity}%)
            <input
              type="range"
              min="0"
              max="100"
              value={linerIntensity}
              onChange={(e) => setLinerIntensity(Number(e.target.value))}
            />
          </label>
          <label>
            Highlight Glow ({highlightIntensity}%)
            <input
              type="range"
              min="0"
              max="100"
              value={highlightIntensity}
              onChange={(e) => setHighlightIntensity(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="control-block two-col">
          <label>
            Eyebrow Style
            <select
              value={browStyle}
              onChange={(e) => setBrowStyle(e.target.value as BrowStyle)}
            >
              <option value="Soft Arch">Soft Arch</option>
              <option value="Feathered Natural">Feathered Natural</option>
              <option value="Defined Sculpted">Defined Sculpted</option>
            </select>
          </label>
          <label>
            Eyebrow Tone
            <select
              value={browTone}
              onChange={(e) => setBrowTone(e.target.value)}
            >
              {BROW_TONES.map((t) => (
                <option key={t.name} value={t.hex}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="control-block">
          <span className="control-label">Foundation Depth & Skin Finish</span>
          <div className="row" style={{ margin: "8px 0" }}>
            {SKIN_TONES.map((st) => (
              <button
                key={st.name}
                type="button"
                className="swatch"
                style={{
                  background: st.hex,
                  outline:
                    skinTone === st.hex ? "2px solid #292321" : "none",
                  outlineOffset: "2px",
                }}
                aria-label={st.name}
                title={st.name}
                onClick={() => setSkinTone(st.hex)}
              />
            ))}
          </div>
          <div className="filter-pills">
            {(["Natural Matte", "Satin", "Dewy Glow"] as SkinFinish[]).map(
              (sf) => (
                <button
                  key={sf}
                  type="button"
                  className={skinFinish === sf ? "pill-btn active" : "pill-btn"}
                  onClick={() => setSkinFinish(sf)}
                >
                  {sf}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="control-block">
          <span className="control-label">
            <Sun size={14} style={{ marginRight: "6px" }} />
            Studio Lighting Preset
          </span>
          <div className="filter-pills" style={{ marginTop: "6px" }}>
            {LIGHTING_PRESETS.map((lp, i) => (
              <button
                key={lp.name}
                type="button"
                className={lightingIdx === i ? "pill-btn active" : "pill-btn"}
                onClick={() => setLightingIdx(i)}
              >
                {lp.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
