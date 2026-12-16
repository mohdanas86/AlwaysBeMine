import { useEffect, useRef, useState } from "react";

export default function Birthday3DScene({
  theme = "pink",
  opened = false,
  jiggleTrigger = 0,
  onGiftTap,
  candlesLit = [true, true, true, true, true],
  onCandleToggle,
}) {
  const isMidnight = theme === "midnight";
  const stageRef = useRef(null);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: -16, y: 24 });
  const [isJiggling, setIsJiggling] = useState(false);

  // Subtle idle 3D float sway when user isn't dragging
  useEffect(() => {
    let rafId = null;
    const start = performance.now();

    const tick = (now) => {
      if (!draggingRef.current) {
        const elapsed = (now - start) / 1000;
        setTilt((prev) => ({
          x: prev.x * 0.96 + (-15 + Math.sin(elapsed * 1.1) * 5) * 0.04,
          y: prev.y * 0.96 + (Math.sin(elapsed * 0.7) * 26) * 0.04,
        }));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Pulse gift box when cheeky shy button is pressed
  useEffect(() => {
    if (!jiggleTrigger) return undefined;
    setIsJiggling(true);
    const t = setTimeout(() => setIsJiggling(false), 420);
    return () => clearTimeout(t);
  }, [jiggleTrigger]);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) {
      // Gentle parallax tilt on desktop mouse move
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: -15 - ny * 18, y: nx * 38 });
      return;
    }

    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    setTilt((prev) => ({
      x: Math.max(-42, Math.min(20, prev.x - dy * 0.45)),
      y: prev.y + dx * 0.55,
    }));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const litCount = candlesLit.filter(Boolean).length;

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Interactive 3D Viewport */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ perspective: "1050px" }}
        className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
        aria-label={
          opened
            ? "Interactive 3D birthday cake and glowing gift box. Drag to rotate."
            : "Interactive 3D birthday gift box. Drag to rotate or tap to unwrap."
        }
      >
        {/* Warm radial floor shadow in 3D space */}
        <div
          aria-hidden="true"
          className="absolute bottom-3 w-36 h-8 rounded-full bg-rose-900/25 blur-xl"
        />

        {/* 3D World Container */}
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tilt.x.toFixed(1)}deg) rotateY(${tilt.y.toFixed(1)}deg) scale(${isJiggling ? 1.08 : 1})`,
          }}
          className={`relative w-32 h-32 sm:w-36 sm:h-36 transition-transform duration-150 ease-out ${
            isJiggling ? "animate-shake" : ""
          }`}
        >
          {!opened ? (
            /* 3D INTERACTIVE GIFT CUBE */
            <button
              type="button"
              onClick={onGiftTap}
              aria-label="Tap the 3D birthday gift box"
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full h-full focus:outline-none group"
            >
              <span
                style={{ transform: "translateZ(64px)" }}
                className={`absolute inset-0 rounded-2xl border shadow-inner flex items-center justify-center ${
                  isMidnight
                    ? "bg-gradient-to-br from-[#4d1425] via-[#2d0b16] to-[#1a070d] border-[#e6c38d]/50"
                    : "bg-gradient-to-br from-rose-500 via-pink-500 to-rose-600 border-white/75"
                }`}
              >
                <span
                  className={`w-6 h-full shadow-sm ${
                    isMidnight
                      ? "bg-gradient-to-b from-[#f5e1be] via-[#e6c38d] to-[#c49a5c]"
                      : "bg-gradient-to-b from-white via-rose-50 to-pink-100 opacity-95"
                  }`}
                />
                <span
                  className={`absolute inset-x-0 h-6 shadow-sm ${
                    isMidnight
                      ? "bg-gradient-to-r from-[#f5e1be] via-[#e6c38d] to-[#c49a5c]"
                      : "bg-gradient-to-r from-white via-rose-50 to-pink-100 opacity-95"
                  }`}
                />
                <span className="relative z-10 text-2xl drop-shadow">
                  {isMidnight ? "✦" : "♥"}
                </span>
              </span>

              <span
                style={{ transform: "rotateY(180deg) translateZ(64px)" }}
                className={`absolute inset-0 rounded-2xl border flex items-center justify-center ${
                  isMidnight
                    ? "bg-[#2d0b16] border-[#e6c38d]/40"
                    : "bg-gradient-to-br from-pink-600 to-rose-700 border-white/55"
                }`}
              >
                <span className={`w-6 h-full ${isMidnight ? "bg-[#e6c38d]/85" : "bg-rose-100/95"}`} />
                <span className={`absolute inset-x-0 h-6 ${isMidnight ? "bg-[#e6c38d]/85" : "bg-rose-100/95"}`} />
              </span>

              <span
                style={{ transform: "rotateY(90deg) translateZ(64px)" }}
                className={`absolute inset-0 rounded-2xl border flex items-center justify-center ${
                  isMidnight
                    ? "bg-[#3b0f1d] border-[#e6c38d]/45"
                    : "bg-gradient-to-br from-rose-400 to-pink-600 border-white/60"
                }`}
              >
                <span className={`w-6 h-full ${isMidnight ? "bg-[#e6c38d]/90" : "bg-white/90"}`} />
                <span className={`absolute inset-x-0 h-6 ${isMidnight ? "bg-[#e6c38d]/90" : "bg-white/90"}`} />
              </span>

              <span
                style={{ transform: "rotateY(-90deg) translateZ(64px)" }}
                className={`absolute inset-0 rounded-2xl border flex items-center justify-center ${
                  isMidnight
                    ? "bg-[#240811] border-[#e6c38d]/45"
                    : "bg-gradient-to-br from-pink-500 to-rose-700 border-white/60"
                }`}
              >
                <span className={`w-6 h-full ${isMidnight ? "bg-[#e6c38d]/90" : "bg-white/90"}`} />
                <span className={`absolute inset-x-0 h-6 ${isMidnight ? "bg-[#e6c38d]/90" : "bg-white/90"}`} />
              </span>

              <span
                style={{ transform: "rotateX(-90deg) translateZ(64px)" }}
                className={`absolute inset-0 rounded-2xl border ${
                  isMidnight
                    ? "bg-[#1a070d] border-[#e6c38d]/30"
                    : "bg-rose-700/90 border-white/40"
                }`}
              />

              <span
                style={{ transform: "rotateX(90deg) translateZ(66px)" }}
                className={`absolute inset-0 rounded-2xl border-2 flex items-center justify-center shadow-lg ${
                  isMidnight
                    ? "bg-gradient-to-br from-[#521528] to-[#2d0b16] border-[#e6c38d]/75"
                    : "bg-gradient-to-br from-pink-300 via-rose-400 to-pink-500 border-white/85"
                }`}
              >
                <span className={`w-6 h-full ${isMidnight ? "bg-[#f5e1be]/95" : "bg-white/95"}`} />
                <span className={`absolute inset-x-0 h-6 ${isMidnight ? "bg-[#f5e1be]/95" : "bg-white/95"}`} />
              </span>
            </button>
          ) : (
            /* OPENED 3D LAYERED BIRTHDAY CAKE & CANDLE STAGE */
            <div
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Plate Base in 3D */}
              <div
                style={{ transform: "rotateX(90deg) translateZ(-56px)" }}
                className={`absolute w-44 h-44 rounded-full border-2 shadow-[0_0_28px_rgba(255,255,255,0.45)] ${
                  isMidnight
                    ? "bg-gradient-to-br from-[#f5e1be] via-[#e6c38d] to-[#c49a5c] border-[#f5e1be]"
                    : "bg-gradient-to-br from-white via-pink-50 to-rose-200 border-white"
                }`}
              />

              {/* Lower Cake Tier */}
              {[0, 45, 90, 135].map((deg) => (
                <div
                  key={`tier-b-${deg}`}
                  style={{ transform: `rotateY(${deg}deg) translateY(22px)` }}
                  className={`absolute w-32 h-14 rounded-2xl border shadow-md ${
                    isMidnight
                      ? "bg-gradient-to-b from-[#4d1425] to-[#2b0913] border-[#e6c38d]/45"
                      : "bg-gradient-to-b from-pink-300 via-rose-500 to-rose-600 border-pink-100/70"
                  }`}
                >
                  <div
                    className={`w-full h-4 rounded-t-2xl opacity-95 ${
                      isMidnight
                        ? "bg-[#f4b6c2]"
                        : "bg-gradient-to-b from-white to-pink-100"
                    }`}
                  />
                </div>
              ))}

              {/* Upper Cake Tier */}
              {[0, 45, 90, 135].map((deg) => (
                <div
                  key={`tier-t-${deg}`}
                  style={{ transform: `rotateY(${deg}deg) translateY(-10px)` }}
                  className={`absolute w-24 h-12 rounded-2xl border shadow-md ${
                    isMidnight
                      ? "bg-gradient-to-b from-[#fdf6f0] to-[#ead7c5] border-[#e6c38d]/60"
                      : "bg-gradient-to-b from-rose-200 via-pink-400 to-rose-500 border-white/80"
                  }`}
                >
                  <div
                    className={`w-full h-3.5 rounded-t-2xl opacity-95 ${
                      isMidnight
                        ? "bg-[#c94c65]"
                        : "bg-gradient-to-b from-white to-pink-50"
                    }`}
                  />
                </div>
              ))}

              {/* Warm Halo Glow Behind Lit Candles */}
              <div
                aria-hidden="true"
                style={{ transform: "translateY(-64px) translateZ(10px)" }}
                className={`absolute w-32 h-20 rounded-full blur-2xl transition-opacity duration-500 pointer-events-none ${
                  litCount > 0 ? "opacity-85 bg-amber-300/60" : "opacity-0"
                }`}
              />

              {/* Floating 5 Candles with Crown Height & Smoke Wisps */}
              <div
                style={{ transform: "translateY(-54px) translateZ(14px)" }}
                className="absolute flex items-end gap-2"
              >
                {candlesLit.map((lit, idx) => {
                  const heightClass =
                    idx === 2 ? "h-9" : idx === 1 || idx === 3 ? "h-8" : "h-7";
                  return (
                    <button
                      key={`c3d-${idx}`}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCandleToggle?.(idx);
                      }}
                      aria-label={
                        lit
                          ? `Tap 3D candle ${idx + 1} to blow it out`
                          : `Relight 3D candle ${idx + 1}`
                      }
                      className="relative flex flex-col items-center cursor-pointer group focus:outline-none"
                    >
                      {!lit && (
                        <span
                          aria-hidden="true"
                          className="animate-smoke-wisp absolute -top-4 text-sm pointer-events-none select-none"
                        >
                          ☁️
                        </span>
                      )}
                      <span
                        className={`text-sm sm:text-base transition-all duration-300 ${
                          lit
                            ? "animate-candle-flame opacity-100 scale-110 drop-shadow-[0_0_10px_rgba(253,224,71,0.95)]"
                            : "opacity-35 scale-75"
                        }`}
                      >
                        {lit ? "🔥" : "•"}
                      </span>
                      <span
                        className={`w-2 ${heightClass} rounded-full bg-gradient-to-b from-white via-pink-100 to-rose-500 border border-white shadow-sm group-hover:scale-110 transition-transform`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subtle 3D interaction hint */}
      <p
        className={`text-[11px] sm:text-xs font-medium backdrop-blur-sm border rounded-full px-3 py-1 mt-1 ${
          isMidnight
            ? "text-[#f5e1be]/90 bg-[#1a070d]/65 border-[#e6c38d]/30"
            : "text-rose-900/75 bg-white/60 border-rose-200/80"
        }`}
      >
        {opened
          ? litCount > 0
            ? "Drag 3D cake to spin • Tap candle flames to wish"
            : "All wishes locked in the stars • Drag to spin"
          : "Drag to spin 3D gift • Tap buttons below to unwrap"}
      </p>
    </div>
  );
}
