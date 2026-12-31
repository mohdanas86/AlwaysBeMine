import { useEffect, useRef, useState } from "react";
import "./CustomCursor.css";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .grabber, .cursor-pointer, input, textarea, select';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isStolen, setIsStolen] = useState(false);

  const pointerRef = useRef(null);
  const haloRef = useRef(null);
  const visibleRef = useRef(false);
  const targetPos = useRef({ x: -100, y: -100 });
  const haloPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();

    mediaQuery.addEventListener("change", updateEnabled);
    return () => mediaQuery.removeEventListener("change", updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const observer = new MutationObserver(() => {
      setIsStolen(document.body.dataset.cursorStolen === "true");
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-cursor-stolen"],
    });
    setIsStolen(document.body.dataset.cursorStolen === "true");

    const animateHalo = () => {
      const dx = targetPos.current.x - haloPos.current.x;
      const dy = targetPos.current.y - haloPos.current.y;

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        haloPos.current.x = targetPos.current.x;
        haloPos.current.y = targetPos.current.y;
        if (haloRef.current) {
          haloRef.current.style.transform = `translate3d(${haloPos.current.x}px, ${haloPos.current.y}px, 0) translate(-50%, -50%)`;
        }
        rafRef.current = null;
        return;
      }

      haloPos.current.x += dx * 0.18;
      haloPos.current.y += dy * 0.18;

      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloPos.current.x}px, ${haloPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafRef.current = requestAnimationFrame(animateHalo);
    };

    const scheduleHalo = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(animateHalo);
      }
    };

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      targetPos.current = { x: clientX, y: clientY };

      if (!visibleRef.current) {
        haloPos.current = { x: clientX, y: clientY };
        visibleRef.current = true;
        setVisible(true);
      }

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${clientX - 3}px, ${clientY - 3}px, 0)`;
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      setIsHovering(Boolean(targetEl?.closest(INTERACTIVE_SELECTOR)));
      scheduleHalo();
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setIsPressed(false);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const showCursor = visible && !isStolen;

  return (
    <div
      aria-hidden="true"
      className="custom-cursor-layer"
      style={{ opacity: showCursor ? 1 : 0 }}
    >
      <div
        ref={haloRef}
        className={`custom-cursor-halo ${
          isHovering ? "custom-cursor-halo--hover" : ""
        } ${isPressed ? "custom-cursor-halo--pressed" : ""}`}
      />
      <div
        ref={pointerRef}
        className={`custom-cursor-pointer ${
          isHovering ? "custom-cursor-pointer--hover" : ""
        } ${isPressed ? "custom-cursor-pointer--pressed" : ""}`}
      >
        <div className="custom-cursor-pointer__inner">
          <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
            <defs>
              <linearGradient id="roseCursorGrad" x1="3" y1="3" x2="26" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff4d94" />
                <stop offset="55%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#be123c" />
              </linearGradient>
            </defs>
            {/* Precision pointer with romantic white pearl border */}
            <path
              d="M 4 3 L 11.5 25.5 L 15.2 16.8 L 24 13.2 Z"
              fill="url(#roseCursorGrad)"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Tiny floating heart accent beside the pointer */}
            <path
              d="M 23.2 19.6 C 22.1 18.2 19.8 18.7 19.8 20.6 C 19.8 22.5 23.2 25 23.2 25 C 23.2 25 26.6 22.5 26.6 20.6 C 26.6 18.7 24.3 18.2 23.2 19.6 Z"
              fill={isHovering ? "#ff2e93" : "#fb7185"}
              stroke="#ffffff"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
