import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { BIRTHDAY_MEMORIES } from "../utils/birthdayMedia";

function getCardTransform(offset) {
  if (offset === 0) {
    return {
      transform: "translateX(0) translateY(0) rotate(0deg) scale(1)",
      opacity: 1,
      zIndex: 4,
    };
  }
  if (offset === 1) {
    return {
      transform: "translateX(22px) translateY(8px) rotate(4deg) scale(0.95)",
      opacity: 0.92,
      zIndex: 3,
    };
  }
  if (offset === 2) {
    return {
      transform: "translateX(-20px) translateY(14px) rotate(-4deg) scale(0.9)",
      opacity: 0.78,
      zIndex: 2,
    };
  }
  return {
    transform: "translateX(0) translateY(20px) rotate(1.5deg) scale(0.86)",
    opacity: 0.5,
    zIndex: 1,
  };
}

export default function PolaroidDeck({ activeIndex, onPrev, onNext }) {
  const total = BIRTHDAY_MEMORIES.length;

  return (
    <div className="flex flex-col items-center">
      <div className="bday-polaroid-deck mb-6">
        {BIRTHDAY_MEMORIES.map((item, idx) => {
          const offset = (idx - activeIndex + total) % total;
          const cardStyle = getCardTransform(offset);
          return (
            <article
              key={item.id}
              onClick={onNext}
              style={cardStyle}
              className="bday-polaroid-card"
            >
              <div
                className="w-full h-44 rounded-xl flex flex-col items-center justify-center relative overflow-hidden p-3"
                style={{ background: item.bg }}
              >
                <span
                  className="absolute top-2.5 left-3.5 text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: item.accent, opacity: 0.8 }}
                >
                  Moment {item.number}
                </span>
                <img
                  src={item.gif}
                  alt={item.title}
                  width={120}
                  height={120}
                  className="w-28 h-28 object-contain rounded-xl drop-shadow-sm"
                />
              </div>

              <div className="text-left pt-3.5 px-1 flex-1 flex flex-col justify-center">
                <h3
                  className="text-2xl font-bold text-rose-950 mb-1"
                  style={{ fontFamily: "Charm, serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-rose-900/80 leading-relaxed font-sans">
                  {item.caption}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Prev / Counter / Next */}
      <div className="flex items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous memory card"
          className="w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-rose-200 flex items-center justify-center text-rose-900 shadow-sm active:scale-95 transition-all"
        >
          <BsChevronLeft size={16} />
        </button>

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-950/80 min-w-[56px] text-center">
          {activeIndex + 1} / {total}
        </span>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next memory card"
          className="w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-rose-200 flex items-center justify-center text-rose-900 shadow-sm active:scale-95 transition-all"
        >
          <BsChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
