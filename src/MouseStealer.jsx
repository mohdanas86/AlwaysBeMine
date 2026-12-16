import { useState, useEffect, useRef } from "react";
import "./MouseStealer.css";

const CatHeadSvg = ({ grabbed }) => (
  <svg
    className="grabber__face"
    viewBox="0 0 120 120"
    aria-label="Cute cursor stealer"
  >
    {/* Left & right ears with twitch class */}
    <g className="grabber__ear-left">
      <path
        d="M 22 44 L 16 14 L 44 28 Z"
        fill="#c4b5b0"
        stroke="#4a352f"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M 24 38 L 21 21 L 37 30 Z" fill="#fda4af" />
    </g>
    <g className="grabber__ear-right">
      <path
        d="M 98 44 L 104 14 L 76 28 Z"
        fill="#c4b5b0"
        stroke="#4a352f"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M 96 38 L 99 21 L 83 30 Z" fill="#fda4af" />
    </g>

    {/* Round head */}
    <ellipse
      cx="60"
      cy="66"
      rx="46"
      ry="40"
      fill="#d6ccc8"
      stroke="#4a352f"
      strokeWidth="4"
    />

    {/* Forehead stripes */}
    <path
      d="M 52 29 L 52 38 M 60 27 L 60 39 M 68 29 L 68 38"
      stroke="#a89a95"
      strokeWidth="3.5"
      strokeLinecap="round"
    />

    {/* Blushing cheeks */}
    <ellipse cx="32" cy="74" rx="8.5" ry="5" fill="#fda4af" opacity="0.85" />
    <ellipse cx="88" cy="74" rx="8.5" ry="5" fill="#fda4af" opacity="0.85" />

    {/* Eyes: happy ^ ^ when grabbed, blinking glossy eyes otherwise */}
    {grabbed ? (
      <>
        <path
          d="M 36 66 Q 43 56 50 66"
          fill="none"
          stroke="#4a352f"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 70 66 Q 77 56 84 66"
          fill="none"
          stroke="#4a352f"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </>
    ) : (
      <g className="grabber__eyes-blink">
        <circle cx="43" cy="64" r="5.5" fill="#4a352f" />
        <circle cx="41.5" cy="62" r="2" fill="#ffffff" />
        <circle cx="77" cy="64" r="5.5" fill="#4a352f" />
        <circle cx="75.5" cy="62" r="2" fill="#ffffff" />
      </g>
    )}

    {/* Cute :3 mouth */}
    <path
      d="M 53 71 Q 56.5 76 60 71 Q 63.5 76 67 71"
      fill="none"
      stroke="#4a352f"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const CatPawSvg = ({ grabbed }) => (
  <svg
    className={`grabber__hand ${grabbed ? "grabber__hand--grabbed" : ""}`}
    viewBox="0 0 80 100"
    aria-label={grabbed ? "Paw holding cursor" : "Reaching paw"}
  >
    {/* Stolen cursor arrow when grabbed */}
    {grabbed && (
      <g transform="translate(36, 4) rotate(12)">
        <path
          d="M 2 2 L 2 28 L 9 21 L 15 33 L 20 30 L 14 18 L 24 18 Z"
          fill="#ffffff"
          stroke="#1f2937"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>
    )}

    {/* Cute fluffy cat paw */}
    <path
      d="M 22 96 L 22 44 C 22 28, 58 28, 58 44 L 58 96 Z"
      fill="#d6ccc8"
      stroke="#4a352f"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Toe beans */}
    <ellipse cx="40" cy="54" rx="8" ry="6" fill="#fda4af" />
    <circle cx="30" cy="42" r="3.5" fill="#fda4af" />
    <circle cx="40" cy="39" r="3.5" fill="#fda4af" />
    <circle cx="50" cy="42" r="3.5" fill="#fda4af" />
  </svg>
);

const GrabZone = ({ cursorGrabbed, onCursorGrabbed }) => {
  const [nearZone, setNearZone] = useState(false);
  const [inZone, setInZone] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const isNear =
        e.clientX > window.innerWidth * 0.55 &&
        e.clientX < window.innerWidth * 0.72 &&
        e.clientY > window.innerHeight * 0.52;
      const isIn =
        e.clientX >= window.innerWidth * 0.72 &&
        e.clientY > window.innerHeight * 0.52;
      setNearZone(isNear);
      setInZone(isIn);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      className={`grab-zone ${
        inZone || cursorGrabbed
          ? "grab-zone--active"
          : nearZone
          ? "grab-zone--peek"
          : ""
      }`}
    >
      <Grabber
        cursorGrabbed={cursorGrabbed}
        onCursorGrabbed={onCursorGrabbed}
        active={inZone}
        near={nearZone}
      />
    </div>
  );
};

const Grabber = ({ cursorGrabbed, onCursorGrabbed, active, near }) => {
  const ref = useRef(null);
  const [stealing, setStealing] = useState(false);

  const handleTrigger = () => {
    if (!cursorGrabbed) {
      onCursorGrabbed();
      setStealing(true);
    }
  };

  useEffect(() => {
    if (stealing) {
      const timer = setTimeout(() => setStealing(false), 5500);
      return () => clearTimeout(timer);
    }
  }, [stealing]);

  const bubbleText = cursorGrabbed
    ? "Mine now! Tap Yes 💕"
    : active
    ? "Gimme that cursor! 🐾"
    : near
    ? "Psst... 👀"
    : "Tap me? 🐾";

  return (
    <div
      className={`grabber ${
        stealing
          ? "grabber--stealing"
          : cursorGrabbed
          ? "grabber--grabbed"
          : active
          ? "grabber--active"
          : near
          ? "grabber--near"
          : "grabber--waiting"
      }`}
      ref={ref}
      onMouseEnter={() => {
        if (active) handleTrigger();
      }}
      onClick={handleTrigger}
    >
      <div className="grabber__bubble">{bubbleText}</div>
      <CatHeadSvg grabbed={cursorGrabbed} />
      <CatPawSvg grabbed={cursorGrabbed} />
    </div>
  );
};

const MouseStealer = () => {
  const [cursorGrabbed, setCursorGrabbed] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      document.body.style.cursor = "";
      delete document.body.dataset.cursorStolen;
    };
  }, []);

  const handleCursorGrabbed = () => {
    setCursorGrabbed(true);
    document.body.style.cursor = "none";
    document.body.dataset.cursorStolen = "true";

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setCursorGrabbed(false);
      document.body.style.cursor = "";
      delete document.body.dataset.cursorStolen;
    }, 5500);
  };

  return (
    <div>
      <GrabZone cursorGrabbed={cursorGrabbed} onCursorGrabbed={handleCursorGrabbed} />
    </div>
  );
};

export default MouseStealer;
