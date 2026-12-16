const HeartCanvas = ({ recipientName = '' }) => {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center px-4"
      style={{
        background: 'radial-gradient(circle at 50% 45%, #4c0519 0%, #24040f 100%)',
      }}
    >
      {/* Pure SVG + CSS GPU-composited neon heart (0ms JS TBT) */}
      <div className="relative flex items-center justify-center w-52 h-52 sm:w-64 sm:h-64">
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full blur-2xl opacity-55 animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(255,46,147,0.75) 0%, rgba(225,29,72,0) 72%)',
          }}
        />
        <svg
          viewBox="0 0 120 110"
          className="relative w-full h-full drop-shadow-[0_0_18px_rgba(255,46,147,0.85)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="neonHeartPink" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4d94" />
              <stop offset="50%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
            <linearGradient id="neonHeartBlue" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
          <path
            d="M 60 94 C 24 70, 10 48, 10 30 C 10 15, 22 6, 36 6 C 47 6, 55 12, 60 21 C 65 12, 73 6, 84 6 C 98 6, 110 15, 110 30 C 110 48, 96 70, 60 94 Z"
            fill="rgba(244, 63, 94, 0.14)"
            stroke="url(#neonHeartPink)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="preloader-heart-trace"
          />
          <path
            d="M 60 94 C 24 70, 10 48, 10 30 C 10 15, 22 6, 36 6 C 47 6, 55 12, 60 21 C 65 12, 73 6, 84 6 C 98 6, 110 15, 110 30 C 110 48, 96 70, 60 94 Z"
            fill="none"
            stroke="url(#neonHeartBlue)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="preloader-heart-trace-reverse"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute bottom-10 inset-x-0 flex flex-col items-center gap-1.5 px-4 text-center">
        <p
          className="text-rose-100 text-xl sm:text-2xl md:text-3xl tracking-wide drop-shadow-[0_2px_10px_rgba(244,63,94,0.6)] animate-pulse"
          style={{ fontFamily: 'Charm, serif' }}
        >
          {recipientName
            ? `Hey ${recipientName}, I’ve been meaning to tell you something... ✨`
            : 'I’ve been meaning to tell you something... ✨'}
        </p>
        <span className="text-xs sm:text-sm text-rose-200/70 tracking-wider">
          Tap anywhere to continue
        </span>
      </div>
    </div>
  );
};

export default HeartCanvas;
