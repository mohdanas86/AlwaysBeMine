const CANDLE_X = [132, 161, 190, 219, 248];

export default function BirthdayCakeSVG({
  theme = "pink",
  candlesLit = [true, true, true, true, true],
  onCandleToggle,
}) {
  const isMidnight = theme === "midnight";
  const allOut = candlesLit.every((lit) => !lit);

  return (
    <div className="relative w-full max-w-[330px] sm:max-w-[370px] mx-auto select-none">
      <svg
        viewBox="0 0 380 270"
        role="img"
        aria-label="5-candle tiered birthday cake. Tap any lit candle to blow it out."
        className="w-full h-auto drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <radialGradient id="bdayHaloGrad" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isMidnight ? "#f5e1be" : "#fff1f6"}
              stopOpacity="0.52"
            />
            <stop
              offset="100%"
              stopColor={isMidnight ? "#e6c38d" : "#fb7185"}
              stopOpacity="0"
            />
          </radialGradient>
          <linearGradient id="bdayTierBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isMidnight ? "#4d1425" : "#e11d48"} />
            <stop offset="100%" stopColor={isMidnight ? "#2b0913" : "#9f1239"} />
          </linearGradient>
          <linearGradient id="bdayTierTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isMidnight ? "#fdf6f0" : "#ffffff"} />
            <stop offset="100%" stopColor={isMidnight ? "#ead7c5" : "#ffe4ef"} />
          </linearGradient>
        </defs>

        <circle
          cx="190"
          cy="76"
          r="105"
          fill="url(#bdayHaloGrad)"
          className={`candle-halo ${allOut ? "out" : ""}`}
        />

        {/* Cake Stand */}
        <ellipse cx="190" cy="236" rx="136" ry="15" fill="rgba(0,0,0,0.38)" />
        <ellipse
          cx="190"
          cy="230"
          rx="126"
          ry="13"
          fill={isMidnight ? "#e6c38d" : "#fbcfe8"}
        />
        <rect
          x="172"
          y="236"
          width="36"
          height="18"
          rx="5"
          fill={isMidnight ? "#c49a5c" : "#f472b6"}
        />
        <ellipse
          cx="190"
          cy="254"
          rx="56"
          ry="7"
          fill={isMidnight ? "#a88047" : "#db2777"}
        />

        {/* Bottom Tier */}
        <rect
          x="74"
          y="160"
          width="232"
          height="70"
          rx="14"
          fill="url(#bdayTierBottom)"
          stroke={isMidnight ? "#e6c38d" : "#ffffff"}
          strokeOpacity="0.4"
        />
        <path
          d="M74 176 Q96 196 118 176 T162 176 T206 176 T250 176 T306 176 L306 160 Q306 152 292 152 L88 152 Q74 152 74 160 Z"
          fill={isMidnight ? "#f4b6c2" : "#fff1f6"}
        />
        <g fill={isMidnight ? "#e6c38d" : "#fbcfe8"}>
          <circle cx="98" cy="218" r="3" />
          <circle cx="128" cy="218" r="3" />
          <circle cx="158" cy="218" r="3" />
          <circle cx="190" cy="218" r="3" />
          <circle cx="222" cy="218" r="3" />
          <circle cx="252" cy="218" r="3" />
          <circle cx="282" cy="218" r="3" />
        </g>

        {/* Top Tier */}
        <rect
          x="108"
          y="106"
          width="164"
          height="56"
          rx="12"
          fill="url(#bdayTierTop)"
          stroke={isMidnight ? "#e6c38d" : "#f472b6"}
          strokeOpacity="0.5"
        />
        <path
          d="M108 122 Q128 138 148 122 T190 122 T232 122 T272 122 L272 106 Q272 98 258 98 L122 98 Q108 98 108 106 Z"
          fill={isMidnight ? "#c94c65" : "#ec4899"}
        />

        {/* 5 Individually Clickable Candles */}
        <g>
          {CANDLE_X.map((x, idx) => {
            const y = idx === 2 ? 56 : idx === 1 || idx === 3 ? 62 : 68;
            const h = idx === 2 ? 42 : idx === 1 || idx === 3 ? 36 : 30;
            const lit = Boolean(candlesLit[idx]);

            return (
              <g
                key={idx}
                transform={`translate(${x}, ${y})`}
                role="button"
                tabIndex={0}
                aria-label={
                  lit
                    ? `Candle ${idx + 1} lit, tap to blow out`
                    : `Candle ${idx + 1} blown out`
                }
                onClick={() => onCandleToggle?.(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onCandleToggle?.(idx);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                {/* Invisible generous hit area for mobile taps */}
                <rect x="-12" y="-26" width="24" height={h + 30} fill="transparent" />
                <rect
                  x="-5"
                  y="4"
                  width="10"
                  height={h}
                  rx="4"
                  fill={isMidnight ? "#f5e1be" : "#fff1f6"}
                  stroke={isMidnight ? "none" : "#f472b6"}
                  strokeWidth={isMidnight ? 0 : 0.7}
                />
                <path
                  d="M-5 14 L5 10 M-5 24 L5 20"
                  stroke={isMidnight ? "#c94c65" : "#e11d48"}
                  strokeWidth="2.2"
                  opacity="0.82"
                />
                <line
                  x1="0"
                  y1="4"
                  x2="0"
                  y2="-2"
                  stroke="#1a070d"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <g
                  className={`candle-flame ${lit ? "" : "out"}`}
                  style={{ animationDelay: `${idx * 0.06}s` }}
                >
                  <path
                    d="M0 -24 C7 -14 8 -5 0 -2 C-8 -5 -7 -14 0 -24 Z"
                    fill="#f59e0b"
                  />
                  <path
                    d="M0 -18 C4 -11 4 -5 0 -3 C-4 -5 -4 -11 0 -18 Z"
                    fill="#fff7cc"
                  />
                </g>
                {!lit && (
                  <circle
                    className="smoke-puff puffing"
                    cx="0"
                    cy="-6"
                    r="5"
                    fill={isMidnight ? "#e6c38d" : "#fdf2f8"}
                  />
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
