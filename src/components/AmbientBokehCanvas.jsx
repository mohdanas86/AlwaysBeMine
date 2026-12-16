import { useEffect, useRef } from "react";

const BOKEH_COLORS = [
  "rgba(255, 46, 147, 0.16)",
  "rgba(255, 255, 255, 0.42)",
  "rgba(253, 224, 71, 0.2)",
  "rgba(244, 114, 182, 0.22)",
];

export default function AmbientBokehCanvas() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let rafId = null;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();

    const specks = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.28,
      color: BOKEH_COLORS[i % BOKEH_COLORS.length],
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < specks.length; i += 1) {
        const s = specks[i];
        if (!reducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -12) {
            s.y = h + 12;
            s.x = Math.random() * w;
          }
          if (s.x < -12) s.x = w + 12;
          if (s.x > w + 12) s.x = -12;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    const handleMouseMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.opacity = "1";
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };
    const handleMouseLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = "0";
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="hidden sm:block fixed w-[380px] h-[380px] rounded-full pointer-events-none z-[2] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(251,113,133,0.12) 42%, transparent 72%)",
        }}
      />
    </>
  );
}
