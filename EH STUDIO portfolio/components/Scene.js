"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

function clip(label, hue) {
  const c = document.createElement("canvas");
  c.width = 320; c.height = 200;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 320, 200);
  grad.addColorStop(0, `hsl(${hue} 80% 55%)`);
  grad.addColorStop(1, "#11132a");
  g.fillStyle = grad; g.fillRect(0, 0, 320, 200);
  g.fillStyle = "#05060d";
  for (let x = 8; x < 320; x += 28) { g.fillRect(x, 6, 16, 12); g.fillRect(x, 182, 16, 12); }
  g.fillStyle = "#fff"; g.font = "bold 30px sans-serif"; g.fillText(label, 20, 160);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export default function Scene() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    // Editor: stacked layers give the cutout real depth
    const hero = new THREE.Group();
    scene.add(hero);
    new THREE.TextureLoader().load("/editor1.png", (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const h = 5, w = (h * tex.image.width) / tex.image.height;
      const geo = new THREE.PlaneGeometry(w, h, 48, 1);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.35 * Math.cos((p.getX(i) / w) * Math.PI));
      for (let i = 14; i >= 0; i--) {
        const m = new THREE.MeshBasicMaterial({
          map: tex, alphaTest: 0.5, transparent: i === 0,
          color: i === 0 ? 0xffffff : i === 14 ? 0xffb454 : 0x222438,
        });
        const mesh = new THREE.Mesh(geo, m);
        mesh.position.z = -i * 0.018;
        hero.add(mesh);
      }
    });

    // Orbiting clips
    const ring = new THREE.Group();
    scene.add(ring);
    ["Reels", "Color", "VFX", "Motion", "Sound", "Films", "Ads", "YouTube"].forEach((n, i) => {
      const a = (i / 8) * Math.PI * 2;
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(1.25, 0.78),
        new THREE.MeshBasicMaterial({ map: clip(n, i % 2 ? 32 : 174), side: THREE.DoubleSide })
      );
      m.position.set(Math.sin(a) * 2.7, Math.sin(a * 2) * 0.5, Math.cos(a) * 2.7);
      m.rotation.y = a;
      ring.add(m);
    });

    const floor = [1.6, 2.2, 3].map((r, i) => {
      const t = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.012, 8, 120, Math.PI * (1.8 - i * 0.3)),
        new THREE.MeshBasicMaterial({ color: i === 1 ? 0x39d0c3 : 0xffb454 })
      );
      t.rotation.x = Math.PI / 2; t.position.y = -2.5;
      scene.add(t);
      return t;
    });

    const pos = new Float32Array(900).map(() => (Math.random() - 0.5) * 14);
    const dust = new THREE.Points(
      new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3)),
      new THREE.PointsMaterial({ color: 0x9fb4ff, size: 0.025 })
    );
    scene.add(dust);

    let mx = 0, my = 0;
    const move = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    addEventListener("pointermove", move);
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = Math.max(10, 8 / camera.aspect);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const start = performance.now();
    renderer.setAnimationLoop(() => {
      const t = still ? 0 : (performance.now() - start) / 1000;
      const intro = still ? 1 : 1 - Math.pow(1 - Math.min(t / 2, 1), 3);
      hero.rotation.y += (mx * 1.0 - hero.rotation.y) * 0.08;
      hero.rotation.x += (my * 0.3 - hero.rotation.x) * 0.08;
      hero.position.x += (mx * 1.2 - hero.position.x) * 0.08;
      hero.position.y = Math.sin(t) * 0.05 - my * 0.5 - (1 - intro) * 2;
      ring.rotation.y = t * 0.25 + (1 - intro) * 3;
      ring.scale.setScalar(0.3 + intro * 0.7);
      floor.forEach((f, i) => (f.rotation.z = t * (i % 2 ? -0.5 : 0.35)));
      dust.rotation.y = t * 0.02;
      renderer.render(scene, camera);
    });

    return () => {
      removeEventListener("pointermove", move);
      ro.disconnect();
      renderer.setAnimationLoop(null);
      renderer.dispose();
      el.replaceChildren();
    };
  }, []);
  return <div ref={ref} className="scene" role="img" aria-label="3D view of the editor surrounded by video clips" />;
}
