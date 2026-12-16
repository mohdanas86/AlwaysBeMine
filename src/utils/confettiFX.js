const PINK_COLORS = [
  "#ff2e93",
  "#fb7185",
  "#fbcfe8",
  "#f472b6",
  "#c084fc",
  "#ffffff",
];

const MIDNIGHT_COLORS = [
  "#e6c38d",
  "#f5e1be",
  "#f4b6c2",
  "#c94c65",
  "#fdf6f0",
];

function getPalette(theme) {
  return theme === "midnight" ? MIDNIGHT_COLORS : PINK_COLORS;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
  );
}

function launchCanvasParticles(spawnList) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (prefersReducedMotion()) return;

  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:1900;";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const particles = spawnList.map((p) => ({ ...p }));
  const start = performance.now();

  const frame = (now) => {
    const elapsed = now - start;
    ctx.clearRect(0, 0, w, h);

    let alive = 0;
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.vy += 0.24;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.alpha = Math.max(0, 1 - elapsed / 1800);

      if (p.alpha > 0.02 && p.y < h + 40) {
        alive += 1;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "dot") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.6);
        }
        ctx.restore();
      }
    }

    if (alive > 0 && elapsed < 1900) {
      requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(frame);
}

export function fireMiniBurst(clientX, clientY, theme = "pink") {
  if (typeof window === "undefined") return;
  const ox = typeof clientX === "number" ? clientX : window.innerWidth / 2;
  const oy = typeof clientY === "number" ? clientY : window.innerHeight / 2;
  const palette = getPalette(theme);

  const list = Array.from({ length: 24 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 6.5;
    return {
      x: ox,
      y: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.5,
      size: 6 + Math.random() * 5,
      rot: Math.random() * Math.PI,
      vRot: (Math.random() - 0.5) * 0.22,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
    };
  });

  launchCanvasParticles(list);
}

export function firePartyCannons(theme = "pink") {
  if (typeof window === "undefined") return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const palette = getPalette(theme);

  const createSide = (originX, baseAngle) =>
    Array.from({ length: 42 }, () => {
      const spread = (Math.random() - 0.5) * 0.9;
      const speed = 6 + Math.random() * 8.5;
      const angle = baseAngle + spread;
      return {
        x: originX,
        y: h * 0.72,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 7 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.26,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
      };
    });

  launchCanvasParticles([
    ...createSide(w * 0.1, -Math.PI / 3),
    ...createSide(w * 0.9, (-2 * Math.PI) / 3),
  ]);
}

export function fireStardust(clientX, clientY, count = 28, theme = "pink") {
  if (typeof window === "undefined") return;
  const ox = typeof clientX === "number" ? clientX : window.innerWidth / 2;
  const oy = typeof clientY === "number" ? clientY : window.innerHeight * 0.5;
  const palette = getPalette(theme);

  const list = Array.from({ length: count }, (_, i) => {
    const a = Math.random() * Math.PI * 2;
    const sp = 1.2 + Math.random() * 4.2;
    return {
      shape: "dot",
      x: ox,
      y: oy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      size: 1.8 + Math.random() * 2.6,
      rot: 0,
      vRot: 0,
      color: palette[i % palette.length],
      alpha: 1,
    };
  });

  launchCanvasParticles(list);
}

export function fireConfettiBurst(clientX, clientY, count = 95, theme = "pink") {
  if (typeof window === "undefined") return;
  const ox = typeof clientX === "number" ? clientX : window.innerWidth / 2;
  const oy = typeof clientY === "number" ? clientY : window.innerHeight * 0.45;
  const palette = getPalette(theme);

  const list = Array.from({ length: count }, (_, i) => {
    const a = Math.random() * Math.PI * 2;
    const sp = 2.5 + Math.random() * 7;
    return {
      shape: "rect",
      x: ox,
      y: oy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 3.5,
      size: 6 + Math.random() * 5,
      rot: Math.random() * 6,
      vRot: (Math.random() - 0.5) * 0.2,
      color: palette[i % palette.length],
      alpha: 1,
    };
  });

  launchCanvasParticles(list);
}

export function playBirthdaySfx(src, isMuted = false, volume = 0.45) {
  if (isMuted || !src || typeof Audio === "undefined") return;
  try {
    const sfx = new Audio(src);
    sfx.volume = volume;
    sfx.play().catch(() => {});
  } catch {
    // Ignore autoplay blocks
  }
}
