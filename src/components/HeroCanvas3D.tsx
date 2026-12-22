import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Ambient interactive Three.js floating paper/brutalist geometry for the Hero.
 * Very subtle, crisp matte flat-shaded shapes reacting gently to mouse motion.
 */
export const HeroCanvas3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // gracefully fall back if WebGL unavailable
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 9;

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(5, 6, 8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf6cb43, 0.45);
    fillLight.position.set(-6, -4, 5);
    scene.add(fillLight);

    const shapes: Array<{ mesh: THREE.Object3D; basePos: THREE.Vector3; speed: number; phase: number }> = [];

    const addToken = (
      geometry: THREE.BufferGeometry,
      color: number,
      x: number,
      y: number,
      z: number,
      speed: number,
      phase: number
    ) => {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.72,
        metalness: 0.04,
        flatShading: true,
      });
      const mesh = new THREE.Mesh(geometry, mat);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geometry),
        new THREE.LineBasicMaterial({ color: 0x171512, transparent: true, opacity: 0.65 })
      );
      group.add(mesh);
      group.add(edges);
      group.position.set(x, y, z);
      scene.add(group);
      shapes.push({ mesh: group, basePos: new THREE.Vector3(x, y, z), speed, phase });
    };

    // Place tactile tokens along the outer margins so they frame the typography cleanly
    addToken(new THREE.OctahedronGeometry(0.58, 0), 0xf6cb43, -4.4, 1.8, -0.5, 0.55, 0.0);
    addToken(new THREE.BoxGeometry(0.68, 0.68, 0.68), 0x3157d5, 4.45, 1.65, -0.4, 0.48, 1.2);
    addToken(new THREE.TetrahedronGeometry(0.56, 0), 0xf04c91, -4.15, -1.65, 0.2, 0.62, 2.5);
    addToken(new THREE.TorusGeometry(0.46, 0.16, 6, 16), 0xa9ddc6, 4.3, -1.55, 0.0, 0.42, 3.8);

    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      mouse.y = -((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      for (const s of shapes) {
        s.mesh.rotation.x = elapsed * s.speed * 0.65 + s.phase;
        s.mesh.rotation.y = elapsed * s.speed * 0.85 + s.phase;
        s.mesh.position.y = s.basePos.y + Math.sin(elapsed * 0.9 + s.phase) * 0.22;
        s.mesh.position.x = s.basePos.x + mouse.x * 0.24 * (s.basePos.x > 0 ? 1 : -1);
      }
      camera.position.x += (mouse.x * 0.35 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.22 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block z-0"
    />
  );
};

/**
 * Interactive 3D desk toy inside the Playground section.
 * Users can cycle palettes and nudge rotation by moving the pointer.
 */
const TOY_PALETTES = [
  { label: 'SUN', main: 0xf6cb43, ring: 0xf04c91, bg: '#171512' },
  { label: 'COBALT', main: 0x3157d5, ring: 0xa9ddc6, bg: '#F7F6F2' },
  { label: 'BERRY', main: 0xf04c91, ring: 0xf6cb43, bg: '#171512' },
];

export const Playground3DToy: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [paletteIdx, setPaletteIdx] = useState(0);
  const paletteRef = useRef(TOY_PALETTES[paletteIdx]);
  paletteRef.current = TOY_PALETTES[paletteIdx];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const size = 210;
    renderer.setSize(container.clientWidth || size, 175);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, (container.clientWidth || size) / 175, 0.1, 50);
    camera.position.z = 5.4;

    scene.add(new THREE.AmbientLight(0xffffff, 0.95));
    const dir = new THREE.DirectionalLight(0xffffff, 0.9);
    dir.position.set(4, 5, 6);
    scene.add(dir);

    const root = new THREE.Group();
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: paletteRef.current.main,
      flatShading: true,
      roughness: 0.65,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    const coreEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: 0x171512 })
    );
    root.add(core, coreEdges);

    const ringGeo = new THREE.TorusGeometry(1.55, 0.14, 6, 20);
    const ringMat = new THREE.MeshStandardMaterial({
      color: paletteRef.current.ring,
      flatShading: true,
      roughness: 0.7,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    root.add(ring);

    scene.add(root);

    let spinBoost = 0;
    const onPointerMove = () => {
      spinBoost = Math.min(spinBoost + 0.018, 0.09);
    };
    container.addEventListener('pointermove', onPointerMove);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const animate = () => {
      coreMat.color.setHex(paletteRef.current.main);
      ringMat.color.setHex(paletteRef.current.ring);
      if (!reduced) {
        root.rotation.y += 0.012 + spinBoost;
        root.rotation.x += 0.006 + spinBoost * 0.4;
        ring.rotation.z -= 0.015;
        spinBoost *= 0.95;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const current = TOY_PALETTES[paletteIdx];

  return (
    <div className="border-2 border-[#171512] overflow-hidden">
      <div
        ref={mountRef}
        className="w-full h-[175px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ backgroundColor: current.bg }}
      />
      <div className="flex items-center justify-between px-3 py-1.5 border-t-2 border-[#171512] bg-[#F7F6F2] text-[#171512]">
        <span className="font-mono-meta text-[10px] font-semibold">WEBGL · 3D</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPaletteIdx((i) => (i + 1) % TOY_PALETTES.length);
          }}
          className="px-2 py-0.5 border border-[#171512] bg-[#F6CB43] font-mono-meta text-[10px] font-bold cursor-pointer hover:bg-[#171512] hover:text-[#F6CB43] transition-colors"
        >
          PALETTE: {current.label}
        </button>
      </div>
    </div>
  );
};
