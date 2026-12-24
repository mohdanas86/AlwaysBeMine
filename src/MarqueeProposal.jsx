import { useState } from "react";

const SENTENCES = [
  "You just turned a quiet wish into my favorite memory.",
  "Honestly, my heart is still smiling right now.",
  "Out of everyone, I was secretly hoping it would be you.",
  "There’s a whole letter waiting for you in the very next step.",
  "I promise to listen, care, and always respect your heart.",
  "No rush, no pressure - just real feelings from the start.",
  "Thank you for trusting me with one honest chance.",
  "Take your time scrolling through every note I saved for you.",
  "You have no idea how much this little Yes means to me.",
  "I’ll always give my best to keep that smile on your face.",
  "Here’s to starting something sweet, honest, and real.",
  "Thank you from the bottom of my heart for choosing me today. ✨",
];

const MarqueeProposal = ({ sentences = SENTENCES, label = "From My Heart" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleCycle = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sentences.length);
  };

  return (
    <div className="w-full max-w-[640px] mt-4 sm:mt-5 p-[1.5px] rounded-2xl bg-gradient-to-r from-rose-300 via-pink-100 to-rose-400 shadow-[0_14px_38px_-10px_rgba(190,18,60,0.42)]">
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
              {label}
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
          className="marquee-container relative h-11 sm:h-12 md:h-14 flex items-center overflow-hidden"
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
              {sentences[currentIndex]}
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
      </div>
    </div>
  );
};

export default MarqueeProposal;
