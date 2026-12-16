import { BsHeartFill } from "react-icons/bs";

export default function EnvelopeLetter({
  isOpen,
  onToggle,
  recipientName = "Someone Special",
  senderName = "Anas",
  message,
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Close birthday letter envelope" : "Tap to unseal birthday letter envelope"}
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

      {/* Sliding Heartfelt Letter */}
      <div className="bday-letter-paper text-left">
        <div>
          <div className="bday-letter-line bday-letter-line-1 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-rose-500 font-bold mb-2">
            <span>Birthday Letter</span>
            <span>With Love 💌</span>
          </div>
          <p
            className="bday-letter-line bday-letter-line-1 text-xl sm:text-2xl font-bold text-rose-950 mb-2"
            style={{ fontFamily: "Charm, serif" }}
          >
            Dearest <span className="text-rose-600">{recipientName || "Gorgeous"}</span>,
          </p>
          <p
            className="bday-letter-line bday-letter-line-2 text-sm sm:text-base leading-relaxed text-rose-900/90 font-medium"
            style={{ fontFamily: "'Charm', Georgia, serif" }}
          >
            {message}
          </p>
        </div>

        <div className="bday-letter-line bday-letter-line-3 pt-2.5 border-t border-rose-200/80 flex items-center justify-between text-xs text-rose-700/85">
          <span>Always rooting for your heart,</span>
          <span
            className="text-lg font-bold text-rose-950"
            style={{ fontFamily: "Charm, serif" }}
          >
            {senderName || "Someone who cares"}
          </span>
        </div>
      </div>

      <div className="bday-envelope-front" />
      <div className="bday-envelope-flap" />

      {/* Crimson Wax Heart Seal */}
      <div className="bday-envelope-seal w-12 h-12 rounded-full bg-gradient-to-br from-rose-600 to-pink-600 text-white flex items-center justify-center shadow-lg border-2 border-white">
        <BsHeartFill size={18} className="animate-pulse" />
      </div>
    </div>
  );
}
