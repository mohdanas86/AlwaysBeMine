import { BsHeartFill } from "react-icons/bs";

export default function EnvelopeLetter({
  theme = "pink",
  isOpen,
  onToggle,
  recipientName = "Gorgeous",
  senderName = "Anas",
  displayedText,
  isTyping = false,
  onSkipTypewriter,
}) {
  const isMidnight = theme === "midnight";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-label={
        isOpen
          ? "Close birthday letter envelope"
          : "Tap to break wax seal and unfold letter"
      }
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle?.();
        }
      }}
      className={`bday-envelope-container mx-auto focus:outline-none ${
        isOpen ? "is-open" : ""
      }`}
    >
      <div className="bday-envelope-back" />

      {/* Sliding Heartfelt Letter Card */}
      <div
        onClick={(e) => {
          if (isOpen) e.stopPropagation();
        }}
        className="bday-letter-paper text-left custom-scroll overflow-y-auto"
      >
        <div>
          <div
            className={`bday-letter-line bday-letter-line-1 flex items-center justify-between text-xs sm:text-sm uppercase tracking-[0.16em] font-bold mb-2 ${
              isMidnight ? "text-[#c94c65]" : "text-rose-700"
            }`}
          >
            <span>Private Letter</span>
            {isTyping ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSkipTypewriter?.();
                }}
                className={`underline font-bold ${
                  isMidnight
                    ? "text-[#8f1d35] hover:text-[#1a070d]"
                    : "text-rose-800 hover:text-rose-950"
                }`}
              >
                Show Full Letter
              </button>
            ) : (
              <span>With Love</span>
            )}
          </div>
          <p
            className={`bday-letter-line bday-letter-line-1 text-xl sm:text-2xl font-semibold mb-2 ${
              isMidnight ? "text-[#1a070d]" : "text-rose-950"
            }`}
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            My dearest{" "}
            <span className={isMidnight ? "italic text-[#8f1d35]" : "italic text-rose-700"}>
              {recipientName || "Maya"}
            </span>
            ,
          </p>
          <p
            className={`bday-letter-line bday-letter-line-2 text-[18px] sm:text-[21px] leading-relaxed font-semibold ${
              isMidnight ? "text-[#1a070d]" : "text-rose-950"
            } ${isTyping ? "type-cursor" : ""}`}
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {displayedText}
          </p>
        </div>

        <div
          className={`bday-letter-line bday-letter-line-3 pt-3 mt-3 border-t flex items-end justify-between text-sm ${
            isMidnight
              ? "border-[#c49a5c]/30 text-[#1a070d]/80"
              : "border-rose-200/80 text-rose-900"
          }`}
        >
          <span className="text-sm font-semibold">Forever yours,</span>
          <span
            className={`text-3xl leading-none ${
              isMidnight ? "text-[#8f1d35]" : "text-rose-950"
            }`}
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            {senderName || "Anas"}
          </span>
        </div>
      </div>

      <div className="bday-envelope-front" />
      <div className="bday-envelope-flap" />

      {/* Wax Heart Seal */}
      <div
        className={`bday-envelope-seal w-13 h-13 p-3 rounded-full flex items-center justify-center shadow-lg border-2 ${
          isMidnight
            ? "bg-gradient-to-br from-[#c94c65] to-[#8f1d35] border-[#e6c38d]/70 text-[#f5e1be]"
            : "bg-gradient-to-br from-rose-700 via-rose-600 to-pink-600 border-white text-white"
        }`}
      >
        <BsHeartFill size={18} className="animate-pulse" />
      </div>
    </div>
  );
}
