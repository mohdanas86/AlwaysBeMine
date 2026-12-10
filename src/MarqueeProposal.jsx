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
