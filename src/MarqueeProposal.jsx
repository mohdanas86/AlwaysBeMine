import { useState } from "react";

const SENTENCES = [
  "I was honestly nervous to say this, but I’m so glad I did.",
  "Thank you for giving me a chance to know you.",
  "Out of everyone, I really hoped you’d choose me.",
  "I can’t wait for our first real conversations and shared laughs.",
  "I promise to listen, care, and always respect your heart.",
  "Every great story starts with a simple ‘hi’ — and this is ours.",
  "You have the warmest, most genuine vibe I’ve ever felt.",
  "Just talking to you already feels like my favorite part of the day.",
  "I’m genuinely excited to learn all the little things you love.",
  "No rush, no pressure — just honest feelings from the start.",
  "You just turned a quiet wish into a memory I’ll never forget.",
  "Here’s to new beginnings and making you smile every day. ✨",
];

const MarqueeProposal = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleCycle = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % SENTENCES.length);
  };

  return (
    <div className="w-[92vw] sm:w-[82vw] md:w-[640px] mt-6 p-[1.5px] rounded-2xl bg-gradient-to-r from-rose-300 via-pink-100 to-rose-400 shadow-[0_14px_38px_-10px_rgba(190,18,60,0.42)]">
      <div className="relative rounded-[14px] bg-gradient-to-br from-white/80 via-rose-50/75 to-pink-100/70 backdrop-blur-xl overflow-hidden">
        {/* Subtle top shimmer accent */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-rose-400/80 to-transparent"
        />

        {/* Card header bar */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 border-b border-rose-200/60">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-rose-700/90">
              From My Heart
            </span>
          </div>
          <button
            type="button"
            onClick={handleCycle}
            title="Show next note"
            className="inline-flex items-center gap-1 rounded-full bg-rose-100/80 hover:bg-rose-200/80 border border-rose-200/80 px-2.5 py-0.5 text-[11px] sm:text-xs font-medium text-rose-800 transition-colors"
          >
            <span>Next note</span>
            <span aria-hidden="true">✨</span>
          </button>
        </div>

        {/* Marquee track with soft edge-fade mask */}
        <div
          className="marquee-container relative h-12 sm:h-14 md:h-16 flex items-center overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div
            key={currentIndex}
            onAnimationIteration={handleCycle}
            className="marquee-track inline-block whitespace-nowrap pl-[100%]"
          >
            <span
              className="text-xl sm:text-2xl md:text-[26px] font-bold text-rose-950 drop-shadow-sm pr-10"
              style={{ fontFamily: "Charm, serif" }}
            >
              {SENTENCES[currentIndex]}
            </span>
          </div>
        </div>

        {/* Romantic hairline emblem footer */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-3 px-6 pb-2.5 pt-0.5"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-rose-300/75 to-rose-400/70" />
          <span className="text-xs sm:text-sm drop-shadow-[0_0_6px_rgba(244,63,94,0.45)]">
            💕
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-rose-300/75 to-rose-400/70" />
        </div>

        <style>{`
          .marquee-track {
            animation: marquee 11s linear infinite;
          }
          .marquee-container:hover .marquee-track {
            animation-play-state: paused;
          }
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-100%);
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default MarqueeProposal;
