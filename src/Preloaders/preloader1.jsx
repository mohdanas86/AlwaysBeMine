const HeartCanvas = ({ recipientName = '' }) => {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center px-4"
      style={{
        background: 'radial-gradient(circle at 50% 45%, #3d061c 0%, #17030b 75%)',
      }}
    >
      {/* Pure SVG + CSS GPU-composited neon heart in Ruby Pink (#FF1F6B) & French Rose (#FF74B3) */}
      <div className="relative flex items-center justify-center w-52 h-52 sm:w-64 sm:h-64">
        <div
          aria-hidden="true"
          className="absolute inset-3 rounded-full blur-2xl opacity-60 animate-pulse"
          style={{
            background:
              'radial-gradient(circle, rgba(255,31,107,0.75) 0%, rgba(255,116,179,0.35) 45%, rgba(23,3,11,0) 75%)',
          }}
        />
        <svg
          viewBox="0 0 120 110"
          className="relative w-full h-full drop-shadow-[0_0_20px_rgba(255,31,107,0.85)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rubyPinkTrail" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE0F0" />
              <stop offset="45%" stopColor="#FF1F6B" />
              <stop offset="100%" stopColor="#FF74B3" />
            </linearGradient>
            <linearGradient id="frenchRoseTrail" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFEBF5" />
              <stop offset="50%" stopColor="#FF74B3" />
              <stop offset="100%" stopColor="#FF1F6B" />
            </linearGradient>
          </defs>
          {/* Outer Vibrant Ruby Pink & Luminous French Rose neon traces */}
          <path
            d="M 60 94 C 24 70, 10 48, 10 30 C 10 15, 22 6, 36 6 C 47 6, 55 12, 60 21 C 65 12, 73 6, 84 6 C 98 6, 110 15, 110 30 C 110 48, 96 70, 60 94 Z"
            fill="rgba(255, 31, 107, 0.12)"
            stroke="url(#rubyPinkTrail)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="preloader-heart-trace"
          />
          <path
            d="M 60 94 C 24 70, 10 48, 10 30 C 10 15, 22 6, 36 6 C 47 6, 55 12, 60 21 C 65 12, 73 6, 84 6 C 98 6, 110 15, 110 30 C 110 48, 96 70, 60 94 Z"
            fill="none"
            stroke="url(#frenchRoseTrail)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="preloader-heart-trace-reverse"
          />
          {/* Luminous white-pink inner core highlights */}
          <path
            d="M 60 94 C 24 70, 10 48, 10 30 C 10 15, 22 6, 36 6 C 47 6, 55 12, 60 21 C 65 12, 73 6, 84 6 C 98 6, 110 15, 110 30 C 110 48, 96 70, 60 94 Z"
            fill="none"
            stroke="#FFEBF5"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
            className="preloader-heart-trace"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute bottom-10 inset-x-0 flex flex-col items-center gap-1.5 px-4 text-center">
        <p
          className="text-rose-100 text-xl sm:text-2xl md:text-3xl tracking-wide drop-shadow-[0_2px_10px_rgba(255,31,107,0.65)] animate-pulse"
          style={{ fontFamily: 'Charm, serif' }}
        >
          {recipientName
            ? `Hey ${recipientName}, I’ve been meaning to tell you something... ✨`
            : 'I’ve been meaning to tell you something... ✨'}
        </p>
        <span className="text-xs sm:text-sm text-rose-200/75 tracking-wider">
          Tap anywhere to continue
        </span>
      </div>
    </div>
  );
};

export default HeartCanvas;
