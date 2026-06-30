import { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * "Neural Core" hero background — ported from the standalone artifact.
 *   Foreground (WebGL): a 9,000-point brain (folded ellipsoid, warm interior +
 *     cyan surface) with a neural web of lines, slowly orbiting.
 *   Background (2D canvas): radiating circuit traces with blinking nodes and
 *     traveling light pulses.
 */
const HeroNeural = () => {
  const bgRef = useRef(null);
  const fgRef = useRef(null);

  useEffect(() => {
    const bg = bgRef.current;
    const fg = fgRef.current;
    if (!bg || !fg) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let mounted = true;
    let raf = 0, raf2 = 0;
    let three = null, bgCtx = null, bgW = 0, bgH = 0, traces = [], bgStarted = false;

    // ── glow sprite for points ──
    function makeGlow() {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d');
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.22, 'rgba(255,255,255,0.65)');
      grd.addColorStop(0.5, 'rgba(255,255,255,0.18)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
      const t = new THREE.Texture(c); t.needsUpdate = true; return t;
    }

    // ── point-cloud brain ──
    function buildBrain() {
      const N = 9000;
      const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
      const cyan = new THREE.Color('#46d8ff'), white = new THREE.Color('#cdf4ff');
      const pink = new THREE.Color('#ff4d6d'), warm = new THREE.Color('#ff9bb0');
      const inner = [];
      for (let i = 0; i < N; i++) {
        const u = Math.random(), v = Math.random();
        const theta = Math.acos(2 * u - 1), phi = 2 * Math.PI * v;
        const x = Math.sin(theta) * Math.cos(phi);
        const y = Math.cos(theta);
        const z = Math.sin(theta) * Math.sin(phi);
        const ex = 1.42, ey = 0.96, ez = 1.04;
        const fold = 0.10 * Math.sin(8 * phi + 3 * theta)
                   + 0.07 * Math.sin(5 * theta) * Math.cos(6 * phi)
                   + 0.05 * Math.sin(11 * phi + 1.7);
        const r = 1 + fold;
        let px = x * ex * r, py = y * ey * r, pz = z * ez * r;
        if (py < -0.18) py = -0.18 + (py + 0.18) * 0.55;
        px += 0.10 * Math.max(0, Math.sin(phi)) * (1 - Math.abs(y));
        const interior = Math.random() < 0.34;
        const rr = interior ? Math.cbrt(Math.random()) : 1.0;
        px *= rr; py *= rr; pz *= rr;
        pos[i * 3] = px; pos[i * 3 + 1] = py; pos[i * 3 + 2] = pz;
        let c;
        if (interior) c = warm.clone().lerp(pink, Math.random());
        else c = cyan.clone().lerp(white, Math.random() * 0.7);
        col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
        if (interior) inner.push([px, py, pz]);
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geom.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const lp = [];
      const M = Math.min(inner.length, 1400);
      for (let k = 0; k < 900; k++) {
        const a = inner[(Math.random() * M) | 0], b = inner[(Math.random() * M) | 0];
        if (!a || !b) continue;
        const dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2];
        if (dx * dx + dy * dy + dz * dz > 0.24) continue;
        lp.push(a[0], a[1], a[2], b[0], b[1], b[2]);
      }
      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lp), 3));
      return { geom, lineGeom };
    }

    function init3D() {
      const renderer = new THREE.WebGLRenderer({ canvas: fg, alpha: true, antialias: true });
      renderer.setClearColor(0x000000, 0);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 5.2);
      const tex = makeGlow();
      const { geom, lineGeom } = buildBrain();
      const mat = new THREE.PointsMaterial({
        size: 0.05, map: tex, vertexColors: true, transparent: true,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
      });
      const points = new THREE.Points(geom, mat);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xff4d6d, transparent: true, opacity: 0.22,
        blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const lines = new THREE.LineSegments(lineGeom, lineMat);
      const group = new THREE.Group();
      group.add(points); group.add(lines);
      scene.add(group);
      three = { renderer, scene, camera, group, mat, lineMat };
      resize();
      const clock = new THREE.Clock();
      const loop = () => {
        if (!mounted) return;
        const t = clock.getElapsedTime();
        group.rotation.y = t * 0.18;
        group.rotation.z = Math.sin(t * 0.3) * 0.06;
        group.rotation.x = -0.14 + Math.sin(t * 0.22) * 0.05;
        group.scale.setScalar(1 + Math.sin(t * 1.1) * 0.015);
        lineMat.opacity = 0.16 + 0.16 * (0.5 + 0.5 * Math.sin(t * 2.0));
        mat.size = 0.05 + 0.006 * Math.sin(t * 1.5);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      if (reduce) renderer.render(scene, camera); else loop();
    }

    // ── 2D circuit traces ──
    function edgePoint(cx, cy, dx, dy, w, h) {
      const cand = [];
      if (dx > 0) cand.push((w - cx) / dx); else if (dx < 0) cand.push((0 - cx) / dx);
      if (dy > 0) cand.push((h - cy) / dy); else if (dy < 0) cand.push((0 - cy) / dy);
      const t = Math.min.apply(null, cand.filter(v => v > 0));
      return { x: cx + dx * t, y: cy + dy * t };
    }

    function genTraces(w, h) {
      const cx = w * 0.5, cy = h * 0.5;
      const R = Math.min(w, h) * 0.30;
      const out = [], COUNT = 44;
      for (let i = 0; i < COUNT; i++) {
        const ang = (i / COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
        const end = { x: cx + Math.cos(ang) * R * (0.82 + Math.random() * 0.3),
                      y: cy + Math.sin(ang) * R * (0.7 + Math.random() * 0.28) };
        const e = edgePoint(cx, cy, Math.cos(ang), Math.sin(ang), w, h);
        const m = 0.06 + Math.random() * 0.16;
        const start = { x: e.x + (cx - e.x) * m, y: e.y + (cy - e.y) * m };
        const pts = [{ x: start.x, y: start.y }];
        if (Math.random() < 0.5) pts.push({ x: end.x, y: start.y });
        else pts.push({ x: start.x, y: end.y });
        pts.push({ x: end.x, y: end.y });
        let len = 0; const segs = [];
        for (let k = 1; k < pts.length; k++) {
          const dx = pts[k].x - pts[k - 1].x, dy = pts[k].y - pts[k - 1].y;
          const l = Math.hypot(dx, dy);
          segs.push({ l, from: pts[k - 1], to: pts[k], acc: len }); len += l;
        }
        const isWarm = Math.random() < 0.16;
        out.push({
          pts, segs, len,
          nodes: pts.map(p => ({ x: p.x, y: p.y, ph: Math.random() * 6.28 })),
          pulses: Array.from({ length: 1 + (Math.random() < 0.4 ? 1 : 0) },
            () => ({ speed: 0.05 + Math.random() * 0.10, off: Math.random() })),
          color: isWarm ? 'rgba(255,130,160,0.95)' : 'rgba(150,235,255,0.95)',
          glow: isWarm ? 'rgba(255,80,120,0.9)' : 'rgba(90,215,255,0.9)',
        });
      }
      return out;
    }

    function alongPath(tr, d) {
      for (const s of tr.segs) {
        if (d <= s.acc + s.l) {
          const t = (d - s.acc) / s.l;
          return { x: s.from.x + (s.to.x - s.from.x) * t, y: s.from.y + (s.to.y - s.from.y) * t };
        }
      }
      return null;
    }

    function initBg() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = bg.clientWidth || (bg.parentElement && bg.parentElement.clientWidth);
      const h = bg.clientHeight || (bg.parentElement && bg.parentElement.clientHeight);
      if (!w || !h) return;
      bg.width = Math.max(1, w * dpr); bg.height = Math.max(1, h * dpr);
      bgCtx = bg.getContext('2d'); bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgW = w; bgH = h;
      traces = genTraces(w, h);
      if (!bgStarted) { bgStarted = true; bgLoop(); }
    }

    function bgLoop() {
      if (!mounted) return;
      const ctx = bgCtx, w = bgW, h = bgH;
      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        const now = performance.now() / 1000;
        ctx.lineWidth = 1; ctx.lineCap = 'round';
        for (const tr of traces) {
          ctx.beginPath();
          ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
          for (let i = 1; i < tr.pts.length; i++) ctx.lineTo(tr.pts[i].x, tr.pts[i].y);
          ctx.shadowBlur = 4; ctx.shadowColor = 'rgba(60,170,220,0.6)';
          ctx.strokeStyle = 'rgba(82,178,228,0.42)';
          ctx.stroke();
          for (const n of tr.nodes) {
            const blink = 0.4 + 0.6 * Math.abs(Math.sin(now * 1.4 + n.ph));
            ctx.beginPath(); ctx.arc(n.x, n.y, 1.9, 0, 6.3);
            ctx.shadowBlur = 8; ctx.shadowColor = 'rgba(80,210,255,0.9)';
            ctx.fillStyle = 'rgba(125,228,255,' + (0.5 * blink) + ')'; ctx.fill();
          }
          for (const p of tr.pulses) {
            const d = (((now * p.speed) + p.off) % 1) * tr.len;
            const pos = alongPath(tr, d);
            if (pos) {
              ctx.beginPath(); ctx.arc(pos.x, pos.y, 2.6, 0, 6.3);
              ctx.shadowBlur = 14; ctx.shadowColor = tr.glow;
              ctx.fillStyle = tr.color; ctx.fill();
            }
          }
        }
        ctx.shadowBlur = 0;
      }
      if (!reduce) raf2 = requestAnimationFrame(bgLoop);
    }

    function resize() {
      if (three) {
        const w = fg.clientWidth, h = fg.clientHeight;
        if (w && h) {
          three.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          three.renderer.setSize(w, h, false);
          three.camera.aspect = w / h;
          three.camera.updateProjectionMatrix();
        }
      }
      initBg();
    }

    // wait for THREE + layout, then start
    init3D();

    const onResize = () => resize();
    window.addEventListener('resize', onResize);

    return () => {
      mounted = false;
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(raf2);
      if (three && three.renderer) three.renderer.dispose();
    };
  }, []);

  return (
    <div className="neural-wrap" aria-hidden="true">
      <div className="neural-core" />
      <canvas ref={bgRef} className="neural-bg" />
      <canvas ref={fgRef} className="neural-fg" />
      <div className="neural-vignette" />
      <div className="neural-scrim" />

      <style>{`
        .neural-wrap {
          position: absolute; inset: 0; z-index: 1; pointer-events: none; overflow: hidden;
          background: radial-gradient(120% 90% at 50% 46%, rgba(10,20,36,0.55) 0%, rgba(6,10,20,0.25) 42%, transparent 72%);
        }
        .neural-bg, .neural-fg {
          position: absolute; inset: 0; width: 100%; height: 100%; display: block;
          opacity: 0.8;
          filter: blur(1.6px);   /* gentle off-focus so the brand leads */
        }
        .neural-core {
          position: absolute; left: 50%; top: 48%;
          width: 62vmin; height: 62vmin; transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(56,164,224,0.16) 0%, rgba(40,120,200,0.06) 45%, rgba(0,0,0,0) 70%);
          filter: blur(6px);
        }
        .neural-vignette {
          position: absolute; inset: 0;
          background: radial-gradient(130% 110% at 50% 50%, rgba(0,0,0,0) 54%, rgba(0,0,0,0.5) 100%);
        }
        .neural-scrim {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at 50% 46%, rgba(4,6,12,0.62) 0%, rgba(4,6,12,0.28) 38%, transparent 70%);
        }
        @media (max-width: 768px) { .neural-wrap { opacity: 0.95; } }
      `}</style>
    </div>
  );
};

export default HeroNeural;
