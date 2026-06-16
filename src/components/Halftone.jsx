import { useEffect, useRef, useMemo } from 'react';

const Patterns = {
  field(nx, ny) {
    let v = 0.55;
    v += 0.18 * Math.sin(nx * 4.3 + 1.2);
    v += 0.14 * Math.sin(ny * 5.7 + 0.6);
    v += 0.1 * Math.sin((nx + ny) * 7.1 + 2.4);
    v += 0.08 * Math.cos((nx - ny) * 8.9 + 1.1);
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const edge = Math.sqrt(dx * dx * 0.7 + dy * dy * 1.1);
    if (edge > 0.46) v *= Math.max(0.25, 1 - (edge - 0.46) * 1.6);
    return Math.max(0.18, Math.min(0.95, v));
  },

  eye(nx, ny) {
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const d = Math.sqrt((dx * 1.55) ** 2 + (dy * 2.4) ** 2);
    let v = Math.max(0, 1 - d * 1.05);
    v = v ** 1.2;
    if (d > 0.55) v *= Math.max(0, 1 - (d - 0.55) * 2.0);
    const ir = Math.sqrt(dx * dx + dy * dy);
    if (ir < 0.085) v *= Math.max(0, (ir - 0.02) / 0.07);
    if (ir < 0.018) v = 0.85;
    v *= 1 + 0.08 * Math.sin(nx * 6.3);
    return Math.max(0, Math.min(1, v));
  },

  warmth(nx, ny) {
    const dx = nx - 0.5;
    const dy = ny - 0.55;
    const d = Math.sqrt(dx * dx + dy * dy);
    let v = Math.max(0, 1 - d * 2.1);
    v = v ** 1.4;
    return v;
  },

  proximity(nx, ny) {
    const dx1 = nx - 0.33;
    const dy1 = ny - 0.5;
    const dx2 = nx - 0.67;
    const dy2 = ny - 0.5;
    const d1 = Math.sqrt((dx1 * 2.2) ** 2 + (dy1 * 2.2) ** 2);
    const d2 = Math.sqrt((dx2 * 2.2) ** 2 + (dy2 * 2.2) ** 2);
    const v = Math.max(0, 1 - d1) + Math.max(0, 1 - d2);
    return Math.min(1, v ** 1.3);
  },

  sound(nx, ny) {
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d > 0.5) return 0;
    const ring = Math.abs(Math.sin(d * 14));
    const falloff = Math.max(0, 1 - d * 2);
    return ring * falloff ** 1.1;
  },

  vibration(nx, ny) {
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d > 0.5) return 0;
    const bar = Math.abs(Math.sin(nx * 28 + Math.sin(ny * 18) * 2));
    const falloff = Math.max(0, 1 - d * 1.9);
    return (bar * falloff) ** 0.9;
  },

  body(nx, ny) {
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const head = Math.max(0, 1 - Math.sqrt(dx * dx + (dy + 0.32) ** 2) * 8);
    const torso = Math.max(0, 1 - Math.sqrt((dx * 4) ** 2 + (dy * 1.4) ** 2));
    const armL =
      Math.max(0, 1 - Math.abs(dy + dx * 1.3 + 0.05) * 10) *
      Math.max(0, 1 - Math.abs(dx + 0.18) * 4);
    const armR =
      Math.max(0, 1 - Math.abs(dy - dx * 1.3 + 0.05) * 10) *
      Math.max(0, 1 - Math.abs(dx - 0.18) * 4);
    return Math.min(1, Math.max(head * 0.9, torso * 0.85, armL * 0.7, armR * 0.7));
  },

  sweat(nx, ny) {
    const trails = [0.3, 0.5, 0.7];
    let v = 0;
    for (const tx of trails) {
      const wob = Math.sin(ny * 5 + tx * 9) * 0.03;
      const along = Math.max(0, 1 - Math.abs(nx - tx + wob) * 11);
      const drop = Math.abs(Math.sin(ny * 6.5 + tx * 7));
      v = Math.max(v, along * drop * (0.3 + ny * 0.9));
    }
    return Math.min(1, v ** 1.05);
  },

  contraction(nx, ny) {
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d > 0.5) return 0;
    const ring = Math.abs(Math.sin(d * 21)) ** 1.4;
    const core = Math.max(0, 1 - d * 2.1);
    return Math.min(1, Math.max(core * 0.7, ring * Math.max(0, 1 - d * 1.7)));
  },
};

export function HalftoneSVG({
  pattern,
  width = 320,
  height = 320,
  cell = 11,
  maxR = 5,
  color = '#0A0908',
  jitter = 0.4,
  threshold = 0.05,
}) {
  const dots = useMemo(() => {
    const fn = typeof pattern === 'function' ? pattern : Patterns[pattern];
    const out = [];
    const cols = Math.floor(width / cell);
    const rows = Math.floor(height / cell);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * cell + cell / 2;
        const cy = r * cell + cell / 2;
        const v = fn(cx / width, cy / height);
        if (v > threshold) {
          const jx = (Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1;
          const jy = (Math.sin(c * 39.346 + r * 11.135) * 24634.6345) % 1;
          out.push({
            x: cx + (jx - 0.5) * cell * jitter,
            y: cy + (jy - 0.5) * cell * jitter,
            r: Math.max(0.4, v * maxR),
          });
        }
      }
    }
    return out;
  }, [pattern, width, height, cell, maxR, jitter, threshold]);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" style={{ display: 'block', height: '220px' }}>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={color} />
      ))}
    </svg>
  );
}

export function DotField({ gap = 26, baseR = 1.15, maxLen = 15, radius = 250 }) {
  const canvasRef = useRef(null);
  const ptsRef = useRef([]);
  const focusRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0, active: false });
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const tRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;

    function buildPts(w, h) {
      const pts = [];
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const offX = (w - (cols - 1) * gap) / 2;
      const offY = (h - (rows - 1) * gap) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          pts.push({ x: offX + c * gap, y: offY + r * gap });
        }
      }
      return pts;
    }

    function resize() {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ptsRef.current = buildPts(rect.width, rect.height);
      if (!focusRef.current.x) {
        focusRef.current = { x: rect.width / 2, y: rect.height / 2 };
      }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    function setTarget(cx, cy) {
      const rect = canvas.getBoundingClientRect();
      targetRef.current.x = cx - rect.left;
      targetRef.current.y = cy - rect.top;
      targetRef.current.active = true;
    }

    function onMove(e) {
      setTarget(e.clientX, e.clientY);
    }
    function onLeave() {
      targetRef.current.active = false;
    }
    function onTouch(e) {
      if (e.touches[0]) setTarget(e.touches[0].clientX, e.touches[0].clientY);
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('touchmove', onTouch, { passive: true });

    let raf;
    function tick() {
      tRef.current += 0.004;
      const { w, h, dpr } = sizeRef.current;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      let tx;
      let ty;
      if (targetRef.current.active) {
        tx = targetRef.current.x;
        ty = targetRef.current.y;
      } else {
        tx = w / 2 + Math.sin(tRef.current * 0.7) * w * 0.24;
        ty = h / 2 + Math.cos(tRef.current * 0.9) * h * 0.2;
      }

      const f = focusRef.current;
      f.x += (tx - f.x) * 0.055;
      f.y += (ty - f.y) * 0.055;

      const pts = ptsRef.current;
      ctx.lineCap = 'round';
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const dx = p.x - f.x;
        const dy = p.y - f.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const inf = Math.max(0, 1 - dist / radius);
        const e = inf * inf * (3 - 2 * inf);

        if (e < 0.02) {
          ctx.fillStyle = 'rgba(150,150,172,0.15)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, baseR, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const ang = Math.atan2(dy, dx);
          const len = baseR * 2 + e * maxLen;
          const cr = Math.round(120 + e * 58);
          const cg = Math.round(120 + e * 52);
          const cb = Math.round(140 + e * 115);
          const a = 0.15 + e * 0.82;
          ctx.strokeStyle = `rgba(${cr},${cg},${cb},${a})`;
          ctx.lineWidth = baseR * 1.7;
          ctx.beginPath();
          ctx.moveTo(p.x - Math.cos(ang) * (len / 2), p.y - Math.sin(ang) * (len / 2));
          ctx.lineTo(p.x + Math.cos(ang) * (len / 2), p.y + Math.sin(ang) * (len / 2));
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [gap, baseR, maxLen, radius]);

  return <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />;
}
