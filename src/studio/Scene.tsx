"use client";
import Link from "next/link";
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { useRef, useState, useEffect } from "react";
export default function Scene() {
  const host = useRef<HTMLDivElement>(null),
    [shade, set] = useState("#982842"),
    [failed, fail] = useState(false);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => fail(true));
      return;
    }
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(34, 1, 0.1, 80),
      group = new T.Group();
    scene.add(group);
    camera.position.set(0, 3.5, 11);
    camera.lookAt(0, 0, 0);
    const pm = new T.PMREMGenerator(renderer),
      room = new RoomEnvironment(),
      env = pm.fromScene(room);
    scene.environmentIntensity = 0.7;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    scene.environment = env.texture;
    room.dispose();
    pm.dispose();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    el.appendChild(renderer.domElement);
    const key = new T.DirectionalLight(0xffe9d6, 1.15);
    key.position.set(3, 7, 5);
    scene.add(key);
    function piece(
      g: T.BufferGeometry,
      x: number,
      y: number,
      z: number,
      color: string,
      m = 0,
      r = 0.35,
      opacity = 1,
    ) {
      const mat = new T.MeshStandardMaterial({
        color,
        metalness: m,
        roughness: r,
        opacity,
        transparent: opacity < 1,
      });
      const obj = new T.Mesh(g, mat);
      obj.position.set(x, y, z);
      group.add(obj);
      return obj;
    }
    function cylinder(
      x: number,
      z: number,
      base: number,
      r: number,
      h: number,
      c: string,
      m = 0,
      top = r,
    ) {
      return piece(
        new T.CylinderGeometry(top, r, h, 64),
        x,
        base + h / 2,
        z,
        c,
        m,
        m ? 0.19 : 0.4,
      );
    }
    const gold = "#e5b273",
      black = "#24191d";
    cylinder(0, 0, -2.1, 3.28, 0.55, "#d6af98");
    cylinder(0, 0, -1.58, 3.29, 0.05, gold, 1);
    cylinder(0, 0, -1.53, 3.28, 0.12, "#f9e8d9");
    cylinder(-1.54, 0.65, -1.4, 0.39, 1.33, black, 0.55);
    cylinder(-1.54, 0.65, -0.38, 0.4, 0.18, gold, 1);
    cylinder(-1.54, 0.65, -0.07, 0.32, 0.8, gold, 1);
    const bullet = new T.CylinderGeometry(0.25, 0.25, 1, 64);
    const a = bullet.attributes.position;
    for (let i = 0; i < a.count; i++)
      if (a.getY(i) > 0) a.setY(i, 0.5 + a.getX(i) * 0.85);
    bullet.computeVertexNormals();
    piece(bullet, -1.54, 1.23, 0.65, shade);
    cylinder(-0.65, -0.93, -1.4, 0.59, 2.8, "#cd926d");
    cylinder(-0.65, -0.93, 1.4, 0.59, 0.51, gold, 1);
    cylinder(-0.65, -0.93, 1.91, 0.26, 0.38, black, 0.3);
    piece(new T.BoxGeometry(0.7, 0.17, 0.28), -0.49, 2.32, -0.93, black);
    for (const x of [1.82, 2.32]) {
      cylinder(x, -0.8, -1.4, 0.095, 2.62, black, 0.4);
      cylinder(x, -0.8, 1.22, 0.1, 0.65, gold, 1, 0.19);
      const tuft = piece(
        new T.SphereGeometry(0.34, 48, 48),
        x,
        2.11,
        -0.8,
        "#7e5144",
        0,
        0.94,
      );
      tuft.scale.set(x > 2 ? 0.62 : 1, 1.65, 1);
    }
    piece(
      new T.BoxGeometry(1.25, 1.74, 0.96),
      0.74,
      -0.5,
      -0.72,
      "#f9d3c7",
      0.1,
      0.05,
      0.48,
    );
    piece(
      new T.BoxGeometry(1.06, 1.24, 0.83),
      0.74,
      -0.68,
      -0.72,
      "#dd8a64",
      0.2,
      0.16,
      0.82,
    );
    cylinder(0.74, -0.72, 0.37, 0.27, 0.3, gold, 1);
    piece(
      new T.OctahedronGeometry(0.52),
      0.74,
      0.94,
      -0.72,
      "#ffdfcf",
      0.4,
      0.05,
      0.8,
    );
    cylinder(1.48, 0.92, -1.39, 0.92, 0.21, gold, 1);
    cylinder(1.48, 0.92, -1.18, 0.8, 0.045, "#ca8f7b");
    for (const [i, c] of [gold, "#f8e6df"].entries()) {
      const lid = cylinder(
        1.48,
        0.05 + i * 0.055,
        -0.46,
        0.91 - i * 0.09,
        0.08,
        c,
        1,
      );
      lid.rotation.x = 1.29;
    }
    piece(new T.BoxGeometry(1.94, 0.15, 1.1), -0.46, -1.3, 1.91, black, 0.5);
    [shade, "#9b5e52", "#c68d60", "#f4c895", "#673c35", "#da967e"].forEach(
      (c, i) =>
        piece(
          new T.BoxGeometry(0.54, 0.06, 0.4),
          -1.08 + (i % 3) * 0.62,
          -1.2,
          1.68 + Math.floor(i / 3) * 0.47,
          c,
        ),
    );
    let angle = 0,
      drag = false,
      frame = 0,
      visible = false;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    function render() {
      renderer.render(scene, camera);
    }
    function animate(t: number) {
      if (!visible) return;
      group.position.y = 0.05 * Math.sin(t * 0.001);
      group.rotation.y = angle + 0.1 * Math.sin(t * 0.0005);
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
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.position.z = Math.max(11, 12 / camera.aspect);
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
        group.rotation.y = angle;
        render();
      }
    };
    el.onlostpointercapture = () => {
      drag = false;
    };
    el.onkeydown = (e) => {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        angle += e.key === "ArrowLeft" ? -0.2 : 0.2;
        group.rotation.y = angle;
        render();
      }
    };
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      group.children.forEach((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      env.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [shade]);
  return failed ? (
    <p>
      WebGL unavailable.{" "}
      <Link prefetch={false} href="/portfolio">
        Browse still portraits ↗
      </Link>
    </p>
  ) : (
    <>
      <h3>The cosmetics collection</h3>
      <div
        ref={host}
        tabIndex={0}
        aria-label="Drag or use arrow keys to rotate cosmetics"
        className="scene"
      />
      <label>
        Drag or use arrow keys to rotate · Lip colour
        <input
          type="color"
          value={shade}
          onChange={(e) => set(e.target.value)}
        />
      </label>
    </>
  );
}
