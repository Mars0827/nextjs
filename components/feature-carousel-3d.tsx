'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Feature {
  icon: string;
  title: string;
  body: string;
  coming?: boolean;
}

interface Props {
  features: Feature[];
}

// SVG path data for each icon (viewBox 0 0 24 24)
const ICON_PATHS: Record<string, string[]> = {
  target: [
    'M 12 3 A 9 9 0 1 0 12 21 A 9 9 0 1 0 12 3 Z',
    'M 12 7 A 5 5 0 1 0 12 17 A 5 5 0 1 0 12 7 Z',
  ],
  spark: ['M12 3l1.6 5.6L19 10l-5.4 1.4L12 17l-1.6-5.6L5 10l5.4-1.4L12 3z'],
  code: ['M9 8l-5 4 5 4M15 8l5 4-5 4M14 4l-4 16'],
  pin: [
    'M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z',
    'M 12 6.5 A 2.5 2.5 0 1 0 12 11.5 A 2.5 2.5 0 1 0 12 6.5 Z',
  ],
  shield: ['M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z'],
  layers: ['M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5'],
  bolt: ['M13 2L4 14h7l-1 8 9-12h-7l1-8z'],
  chart: ['M3 21h18M7 17V10M12 17V5M17 17v-9'],
  diff: ['M5 4v16M5 4l4 4M5 20l4-4M19 12H8M19 12l-4-4M19 12l-4 4'],
  crawl: [
    'M 11 5 A 6 6 0 1 0 11 17 A 6 6 0 1 0 11 5 Z',
    'M16 16l5 5',
  ],
};

// All cards use monochrome — site palette only
const CARD_ACCENT = 'rgba(255,255,255,0.7)';
const CARD_BG_TOP = '#111113';
const CARD_BG_BOT = '#080809';

// Wrap text into lines that fit within maxWidth
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// Draw an icon path onto canvas context at (cx, cy) with given size
function drawIcon(ctx: CanvasRenderingContext2D, iconName: string, cx: number, cy: number, size: number) {
  const paths = ICON_PATHS[iconName];
  if (!paths) return;

  const scale = size / 24;
  ctx.save();
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(scale, scale);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 1.5 / scale;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';

  for (const d of paths) {
    const p = new Path2D(d);
    // target icon center dot needs fill
    if (iconName === 'target' && d.includes('1.4')) {
      ctx.fill(p);
    } else {
      ctx.stroke(p);
    }
  }
  ctx.restore();
}

// Polyfill roundRect for older browsers
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

// Build a monochrome canvas texture with the feature content
function makeCardTexture(feature: Feature): THREE.CanvasTexture {
  const W = 640;
  const H = 400;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Background
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, CARD_BG_TOP);
  grad.addColorStop(1, CARD_BG_BOT);
  ctx.fillStyle = grad;
  ctx.beginPath();
  roundRect(ctx, 0, 0, W, H, 24);
  ctx.fill();

  // Subtle radial highlight top-left
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.7);
  glow.addColorStop(0, 'rgba(255,255,255,0.04)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Border
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  roundRect(ctx, 1, 1, W - 2, H - 2, 23);
  ctx.stroke();

  // Icon box
  const boxSz = 52;
  const boxX = 40;
  const boxY = 40;
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  roundRect(ctx, boxX, boxY, boxSz, boxSz, 12);
  ctx.fill();
  ctx.stroke();
  drawIcon(ctx, feature.icon, boxX + boxSz / 2, boxY + boxSz / 2, 24);

  // Separator line under icon
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(40, boxY + boxSz + 24);
  ctx.lineTo(W - 40, boxY + boxSz + 24);
  ctx.stroke();

  // Title
  ctx.fillStyle = 'rgba(244,244,245,0.95)';
  ctx.font = '600 32px "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.textBaseline = 'top';
  const titleLines = wrapText(ctx, feature.title, W - 80);
  let ty = boxY + boxSz + 40;
  for (const line of titleLines) {
    ctx.fillText(line, 40, ty);
    ty += 40;
  }

  // Body text
  ctx.fillStyle = 'rgba(161,161,170,0.85)';
  ctx.font = '400 20px "Inter", "Helvetica Neue", Arial, sans-serif';
  ty += 6;
  const bodyLines = wrapText(ctx, feature.body, W - 80);
  for (const line of bodyLines) {
    ctx.fillText(line, 40, ty);
    ty += 28;
  }

  // Coming soon badge
  if (feature.coming) {
    const badgeW = 118;
    const badgeH = 24;
    const badgeX = W - badgeW - 24;
    const badgeY = 24;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(161,161,170,0.7)';
    ctx.font = '500 10px "Inter", "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('COMING SOON', badgeX + badgeW / 2, badgeY + 7);
    ctx.textAlign = 'left';
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function roundedRectShape(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

const CARD_W = 3.6;
const CARD_H = 2.25; // 640/400 aspect ratio
const CARD_RADIUS = 0.15;

export function FeatureCarousel3D({ features }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const stateRef = useRef({
    currentAngle: 0,
    targetAngle: 0,
    mouseX: 0,
    mouseY: 0,
    isHovering: false,
    activeIndex: 0,
  });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = Math.min(460, Math.max(320, W * 0.42));

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, W / H, 0.1, 100);
    camera.position.set(0, 0, 9.5);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 0.8);
    key.position.set(2, 4, 5);
    scene.add(key);

    const count = features.length;
    const ARC_SPREAD = Math.PI * 1.4;
    const ARC_RADIUS = 6.5;

    const group = new THREE.Group();
    scene.add(group);

    const cardMeshes: THREE.Mesh[] = [];
    const cardGroups: THREE.Group[] = [];
    const textures: THREE.CanvasTexture[] = [];

    for (let i = 0; i < count; i++) {
      const tex = makeCardTexture(features[i]);
      textures.push(tex);

      const shape = roundedRectShape(CARD_W, CARD_H, CARD_RADIUS);
      const geo = new THREE.ShapeGeometry(shape, 32);

      // Bake UV coordinates to match the shape geometry
      const pos = geo.attributes.position;
      const uvs = new Float32Array(pos.count * 2);
      for (let v = 0; v < pos.count; v++) {
        uvs[v * 2]     = (pos.getX(v) + CARD_W / 2) / CARD_W;
        uvs[v * 2 + 1] = (pos.getY(v) + CARD_H / 2) / CARD_H;
        // Subtle card bend
        const nx = pos.getX(v) / (CARD_W / 2);
        pos.setZ(v, 0.06 * (1 - nx * nx));
      }
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      pos.needsUpdate = true;
      geo.computeVertexNormals();

      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.4,
        metalness: 0.1,
        transparent: true,
        opacity: 1,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.index = i;

      // Thin edge border mesh (slightly larger, behind)
      const edgeShape = roundedRectShape(CARD_W + 0.015, CARD_H + 0.015, CARD_RADIUS + 0.01);
      const edgeGeo = new THREE.ShapeGeometry(edgeShape, 32);
      const edgePos = edgeGeo.attributes.position;
      for (let v = 0; v < edgePos.count; v++) {
        const nx = edgePos.getX(v) / ((CARD_W + 0.015) / 2);
        edgePos.setZ(v, 0.06 * (1 - nx * nx) - 0.003);
      }
      edgePos.needsUpdate = true;
      const edgeMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.1,
      });
      const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);

      const cg = new THREE.Group();
      cg.add(edgeMesh);
      cg.add(mesh);
      group.add(cg);
      cardMeshes.push(mesh);
      cardGroups.push(cg);
    }

    function getAngle(idx: number) {
      return ((idx / (count - 1)) - 0.5) * ARC_SPREAD;
    }

    function positionCards(rotOffset: number) {
      for (let i = 0; i < count; i++) {
        const angle = getAngle(i) - rotOffset;
        const x = Math.sin(angle) * ARC_RADIUS;
        const z = Math.cos(angle) * ARC_RADIUS - ARC_RADIUS;
        const t = (i / (count - 1)) - 0.5;

        const cg = cardGroups[i];
        cg.position.x = x;
        cg.position.z = z;
        cg.position.y = -Math.abs(t) * 0.5;
        cg.rotation.y = -angle;

        const dist = Math.min(Math.abs(angle) / (ARC_SPREAD / 2), 1);
        const mat = cardMeshes[i].material as THREE.MeshStandardMaterial;
        mat.opacity = lerp(1.0, 0.45, dist);
        cg.scale.setScalar(lerp(1.0, 0.78, dist));
      }
    }

    positionCards(0);

    // Raycaster
    const raycaster = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    const onPointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ptr, camera);
      const hits = raycaster.intersectObjects(cardMeshes);
      if (hits.length) {
        const idx = hits[0].object.userData.index as number;
        stateRef.current.activeIndex = idx;
        stateRef.current.targetAngle = getAngle(idx);
        setActiveIndex(idx);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // Wheel
    let accDelta = 0;
    let rafScroll = 0;
    const onWheel = (e: WheelEvent) => {
      if (!stateRef.current.isHovering) return;
      e.preventDefault();
      accDelta += e.deltaY;
      if (rafScroll) cancelAnimationFrame(rafScroll);
      rafScroll = requestAnimationFrame(() => {
        if (Math.abs(accDelta) > 55) {
          const next = ((stateRef.current.activeIndex + (accDelta > 0 ? 1 : -1)) % count + count) % count;
          stateRef.current.activeIndex = next;
          stateRef.current.targetAngle = getAngle(next);
          setActiveIndex(next);
          accDelta = 0;
        }
      });
    };
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    // Mouse
    const onMouseMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      stateRef.current.mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      stateRef.current.mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    renderer.domElement.addEventListener('mousemove', onMouseMove);

    // Animate
    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      stateRef.current.currentAngle = lerp(
        stateRef.current.currentAngle,
        stateRef.current.targetAngle,
        1 - Math.exp(-7 * dt)
      );
      positionCards(stateRef.current.currentAngle);

      if (stateRef.current.isHovering) {
        group.rotation.x = lerp(group.rotation.x, -stateRef.current.mouseY * 0.07, 0.07);
        group.rotation.y = lerp(group.rotation.y, stateRef.current.mouseX * 0.035, 0.07);
      } else {
        group.rotation.x = lerp(group.rotation.x, 0, 0.05);
        group.rotation.y = lerp(group.rotation.y, 0, 0.05);
      }
      group.position.y = Math.sin(Date.now() * 0.0006) * 0.07;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = Math.min(460, Math.max(320, w * 0.42));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(rafScroll);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.domElement.removeEventListener('mousemove', onMouseMove);
      textures.forEach(t => t.dispose());
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [features]);

  useEffect(() => {
    stateRef.current.isHovering = isHovering;
  }, [isHovering]);

  function navigate(dir: number) {
    const next = ((activeIndex + dir) % features.length + features.length) % features.length;
    const angle = ((next / (features.length - 1)) - 0.5) * (Math.PI * 1.4);
    stateRef.current.activeIndex = next;
    stateRef.current.targetAngle = angle;
    setActiveIndex(next);
  }

  function goTo(i: number) {
    const angle = ((i / (features.length - 1)) - 0.5) * (Math.PI * 1.4);
    stateRef.current.activeIndex = i;
    stateRef.current.targetAngle = angle;
    setActiveIndex(i);
  }

  return (
    <div className="fc3-root">
      <div
        ref={mountRef}
        className="fc3-canvas-wrap"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      />

      <div className="fc3-nav">
        <button className="fc3-btn" onClick={() => navigate(-1)} aria-label="Previous">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="fc3-dots">
          {features.map((_, i) => (
            <button key={i} className={`fc3-dot ${i === activeIndex ? 'active' : ''}`} onClick={() => goTo(i)} aria-label={`Feature ${i + 1}`} />
          ))}
        </div>
        <button className="fc3-btn" onClick={() => navigate(1)} aria-label="Next">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="fc3-hint" style={{ opacity: isHovering ? 0 : 1 }}>
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
          <path d="M6.5 1.5v10M3.5 4.5l3-3 3 3M3.5 8.5l3 3 3-3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Scroll to explore
      </div>
    </div>
  );
}
