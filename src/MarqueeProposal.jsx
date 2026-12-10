import { useState } from "react";

const SENTENCES = [
  "You light up my world like no one else.",
  "Every moment with you feels like magic.",
  "My world begins and ends with you in it.",
  "You're the reason my heart beats faster.",
  "Life feels complete when you're around.",
  "I can't imagine my future without you.",
  "You're my sunshine on the darkest days.",
  "With you, every day is a blessing.",
  "You’re the missing piece that completes my heart.",
  "You make even ordinary moments feel extraordinary.",
  "You make my world brighter and happier.",
  "You're the dream I never want to wake up from.",
  "Will you be the love of my life forever?",
];

const MarqueeProposal = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleCycle = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % SENTENCES.length);
  };

  return (
    <div className="w-[92vw] sm:w-[80vw] md:w-[600px] h-14 sm:h-16 md:h-[72px] mt-6 rounded-full overflow-hidden relative bg-white/45 backdrop-blur-md border-2 border-white/80 shadow-xl flex items-center">
      <div
        key={currentIndex}
        onAnimationIteration={handleCycle}
        className="inline-block whitespace-nowrap pl-[100%]"
        style={{
          animation: "marquee 11s linear infinite",
        }}
      >
        <span
          className="text-xl sm:text-2xl md:text-3xl font-bold text-rose-950 drop-shadow-sm pr-8"
          style={{ fontFamily: "Charm, serif" }}
        >
          {SENTENCES[currentIndex]}
        </span>
      </div>
      <style>{`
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
  );
};

export default MarqueeProposal;
