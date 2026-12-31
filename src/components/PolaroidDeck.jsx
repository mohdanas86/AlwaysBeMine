import { useRef } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";

function getCardTransform(offset) {
  if (offset === 0) {
    return {
      transform: "translateX(0) rotate(0deg) scale(1)",
      opacity: 1,
      zIndex: 5,
    };
  }
  if (offset === 1) {
    return {
      transform: "translateX(26px) translateY(8px) rotate(5deg) scale(0.94)",
      opacity: 0.9,
      zIndex: 4,
    };
  }
  if (offset === 2) {
    return {
      transform: "translateX(-24px) translateY(14px) rotate(-5deg) scale(0.89)",
      opacity: 0.72,
      zIndex: 3,
    };
  }
  return {
    transform: "translateY(18px) rotate(2deg) scale(0.85)",
    opacity: 0.45,
    zIndex: 2,
  };
}

export default function PolaroidDeck({
  theme = "pink",
  photos,
  activeIndex,
  onPrev,
  onNext,
  onOpenLightbox,
  actionButton = null,
  loadImages = true,
}) {
  const touchStartXRef = useRef(0);
  const total = photos.length;
  const isMidnight = theme === "midnight";

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    if (dx < -45) onNext?.();
    else if (dx > 45) onPrev?.();
  };

  return (
    <div className="flex flex-col items-center">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="bday-polaroid-deck mb-6 touch-pan-y"
      >
        {photos.map((item, idx) => {
          const offset = (idx - activeIndex + total) % total;
          const cardStyle = getCardTransform(offset);
          const isFront = offset === 0;
          return (
            <article
              key={item.id ?? idx}
              onClick={() => {
                if (isFront) onOpenLightbox?.(idx);
                else onNext?.();
              }}
              style={cardStyle}
              className="bday-polaroid-card"
            >
              <div
                className="w-full h-[205px] sm:h-[245px] rounded-lg flex flex-col items-center justify-center relative overflow-hidden"
                style={{
                  background: isMidnight
                    ? "#2d0b16"
                    : item.bg || "#ffe4f0",
                }}
              >
                {loadImages && (
                  <img
                    src={item.src}
                    alt={item.caption || `Memory ${idx + 1}`}
                    width={320}
                    height={245}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </div>

              <div className="pt-3 text-left flex-1 flex flex-col justify-center">
                <div
                  className={`flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] mb-1 ${
                    isMidnight ? "text-[#c94c65]" : "text-rose-600"
                  }`}
                >
                  <span>{item.date || "Captured Moment"}</span>
                  <span>{isFront ? "Tap to zoom" : ""}</span>
                </div>
                <p
                  className={`text-sm sm:text-base leading-snug line-clamp-2 italic ${
                    isMidnight ? "text-[#1a070d]" : "text-rose-950/90"
                  }`}
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {item.caption}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Single-Row Deck Controls + Optional Next Chapter CTA */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous memory card"
          className={`w-10 h-10 rounded-full border flex items-center justify-center shadow-sm active:scale-95 transition-all ${
            isMidnight
              ? "bg-[#1a070d]/60 backdrop-blur-md border-[#e6c38d]/25 text-[#f5e1be] hover:bg-[#e6c38d]/20"
              : "bg-white/90 hover:bg-white border-rose-200 text-rose-900"
          }`}
        >
          <BsChevronLeft size={16} />
        </button>

        <span
          className={`text-xs font-medium uppercase tracking-[0.22em] min-w-[54px] text-center ${
            isMidnight ? "text-[#f5e1be]/80" : "text-rose-950/80"
          }`}
        >
          {activeIndex + 1} / {total}
        </span>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next memory card"
          className={`w-10 h-10 rounded-full border flex items-center justify-center shadow-sm active:scale-95 transition-all ${
            isMidnight
              ? "bg-[#1a070d]/60 backdrop-blur-md border-[#e6c38d]/25 text-[#f5e1be] hover:bg-[#e6c38d]/20"
              : "bg-white/90 hover:bg-white border-rose-200 text-rose-900"
          }`}
        >
          <BsChevronRight size={16} />
        </button>

        {actionButton}
      </div>
    </div>
  );
}
