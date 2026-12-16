import { useEffect, useRef } from "react";

export default function AmbientBokehCanvas({ lanternsRef, theme = "pink" }) {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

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

    const items = Array.from({ length: 38 }, (_, i) => {
      const isPetal = i < 15;
      return {
        idx: i,
        isPetal,
        x: Math.random() * w,
        y: Math.random() * h,
        s: isPetal ? 5 + Math.random() * 5.5 : 1.2 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.44,
        vy: isPetal ? 0.35 + Math.random() * 0.42 : -0.16 - Math.random() * 0.24,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02,
        a: isPetal ? 0.25 + Math.random() * 0.3 : 0.28 + Math.random() * 0.44,
      };
    });

    const drawFrame = () => {
      const isMidnight = themeRef.current === "midnight";
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < items.length; i += 1) {
        const p = items[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vRot;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = Math.random() * w;
          }
          if (p.y < -20) {
            p.y = h + 20;
            p.x = Math.random() * w;
          }
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.a;
        if (p.isPetal) {
          ctx.fillStyle = isMidnight ? "#c94c65" : p.idx % 2 === 0 ? "#f43f5e" : "#ec4899";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.s, p.s * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isMidnight
            ? "#f5e1be"
            : p.idx % 3 === 0
              ? "#fbcfe8"
              : "#fff1f6";
          ctx.beginPath();
          ctx.arc(0, 0, p.s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      const lanternList = lanternsRef?.current;
      if (Array.isArray(lanternList) && lanternList.length > 0) {
        for (let i = lanternList.length - 1; i >= 0; i -= 1) {
          const l = lanternList[i];
          l.y -= l.vy;
          l.t += 0.02;
          l.x += Math.sin(l.t) * 0.55;
          l.life -= 0.0017;

          if (l.y < -120 || l.life <= 0) {
            lanternList.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.translate(l.x, l.y);
          ctx.globalAlpha = Math.min(1, l.life);

          const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 52);
          aura.addColorStop(
            0,
            isMidnight ? "rgba(255,220,145,0.78)" : "rgba(255,196,223,0.9)"
          );
          aura.addColorStop(
            1,
            isMidnight ? "rgba(230,195,141,0)" : "rgba(244,63,94,0)"
          );
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(0, 0, 52, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isMidnight ? "#f5c273" : "#f43f5e";
          ctx.beginPath();
          if (typeof ctx.roundRect === "function") {
            ctx.roundRect(-18, -24, 36, 44, 10);
          } else {
            ctx.rect(-18, -24, 36, 44);
          }
          ctx.fill();

          ctx.fillStyle = isMidnight ? "#fff9e6" : "#fff1f6";
          ctx.beginPath();
          ctx.arc(0, 6, 8, 0, Math.PI * 2);
          ctx.fill();

          if (l.wish) {
            ctx.font = "italic 14px Georgia, serif";
            ctx.fillStyle = isMidnight ? "#f5e1be" : "#9f1239";
            ctx.textAlign = "center";
            ctx.fillText(l.wish, 0, 42);
          }
          ctx.restore();
        }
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
  }, [lanternsRef]);

  const isMidnight = theme === "midnight";

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-[5]"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="hidden sm:block fixed w-[380px] h-[380px] rounded-full pointer-events-none z-[2] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300"
        style={{
          background: isMidnight
            ? "radial-gradient(circle, rgba(230,195,141,0.14) 0%, rgba(244,182,194,0.06) 38%, transparent 72%)"
            : "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(236,72,153,0.14) 42%, transparent 72%)",
        }}
      />
    </>
  );
}
