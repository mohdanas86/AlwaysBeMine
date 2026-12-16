import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BsArrowCounterclockwise,
  BsArrowLeft,
  BsArrowRight,
  BsHeartFill,
  BsLink45Deg,
  BsMusicNoteBeamed,
  BsPauseFill,
  BsPencilSquare,
  BsPlayFill,
  BsSkipForwardFill,
  BsStars,
  BsVolumeMuteFill,
  BsVolumeUpFill,
  BsWhatsapp,
  BsWind,
  BsX,
} from "react-icons/bs";
import Preloader from "./Preloaders/preloader1.jsx";
import WordMarquee from "./MarqueeProposal.jsx";
import AmbientBokehCanvas from "./components/AmbientBokehCanvas.jsx";
import Birthday3DScene from "./components/Birthday3DScene.jsx";
import EnvelopeLetter from "./components/EnvelopeLetter.jsx";
import PolaroidDeck from "./components/PolaroidDeck.jsx";
import { getRecipientName, sanitizeRecipientName } from "./utils/getRecipientName.js";
import lovesvg from "./assets/All You Need Is Love SVG Cut File.svg";
import loveInTheAirSvg from "./assets/Love In The Air SVG Cut File.svg";
import {
  CELEBRATION_MUSIC,
  SHY_CAT_GIFS,
  SOOTHING_CARE_MUSIC,
  heartGif,
  heartHoverGif,
  sadGif,
} from "./utils/mediaCatalog.js";
import {
  BIRTHDAY_FINALE_GIFS,
  BIRTHDAY_MEMORIES,
  BIRTHDAY_MUSIC,
  BIRTHDAY_SFX,
  peachHoldingCake,
} from "./utils/birthdayMedia.js";
import { playSoftChime, playSoftClick } from "./utils/birthdayAudioFX.js";
import {
  fireMiniBurst,
  firePartyCannons,
  playBirthdaySfx,
} from "./utils/confettiFX.js";

const CHAPTERS = [
  { id: 0, label: "01 / Arrival", navLabel: "Arrival" },
  { id: 1, label: "02 / The Wish", navLabel: "Birthday Cake" },
  { id: 2, label: "03 / The Letter", navLabel: "Heartfelt Letter" },
  { id: 3, label: "04 / Moments", navLabel: "Memory Moments" },
  { id: 4, label: "05 / Celebration", navLabel: "Celebration" },
];

const DEFAULT_MESSAGE =
  "Thank you for bringing warmth, quiet courage, and effortless laughter into every day. May this new year meet you with gentle mornings, deep joy, and every dream you have been quietly holding onto.";

const SHY_PHRASES = [
  "Wait… I'm blushing 🥺",
  "Did you really make this for me? 🥹",
  "Okay… let me take a tiny breath first 🌸",
  "Wait, I'm already smiling 💖",
];

const LOVING_SENTENCES = [
  "Every room gets warmer and gentler just because you're in it 💖",
  "On days life feels heavy, remember how deeply loved and valued you are ✨",
  "May this year bring you peaceful mornings, belly laughs, and safe hugs 🫂",
  "You deserve someone who notices the little things and roots for you always 🌹",
  "Thank you for being you — celebrating today feels like a gift itself 🎂",
];

const CELEBRATION_HEARTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${((i * 6.8 + (i % 3) * 2) % 94) + 3}%`,
  duration: `${4.6 + (i % 5) * 1.1}s`,
  delay: `${(i % 6) * 0.65}s`,
  size: `${20 + (i % 4) * 5}px`,
  symbol: i % 4 === 0 ? "💖" : i % 3 === 0 ? "🎂" : i % 2 === 0 ? "❤️" : "✨",
}));

const BURST_SYMBOLS = ["💖", "✨", "🎂", "💕", "🤍", "🌹"];
const BIRTHDAY_PLAYLIST = [
  BIRTHDAY_MUSIC[0],
  CELEBRATION_MUSIC[0],
  BIRTHDAY_MUSIC[1],
  CELEBRATION_MUSIC[1],
  BIRTHDAY_MUSIC[2],
  SOOTHING_CARE_MUSIC[0],
];

function sanitizeBodyText(value = "", maxLen = 280) {
  return String(value)
    // eslint-disable-next-line no-control-regex
    .replace(/[<>`\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function encodeSharePayload(payload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(hashString = "") {
  if (!hashString.startsWith("#bday=")) return null;
  try {
    const raw = hashString.slice(6).replace(/-/g, "+").replace(/_/g, "/");
    const padded = raw.padEnd(raw.length + ((4 - (raw.length % 4)) % 4), "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export default function Birthday3DPage() {
  const urlRecipient = useMemo(() => getRecipientName(), []);
  const urlHashData = useMemo(
    () =>
      typeof window !== "undefined"
        ? decodeSharePayload(window.location.hash)
        : null,
    []
  );

  const [recipientName, setRecipientName] = useState(
    () => sanitizeRecipientName(urlHashData?.to) || urlRecipient || ""
  );
  const [senderName, setSenderName] = useState(
    () => sanitizeRecipientName(urlHashData?.from) || "Anas"
  );
  const [customMessage, setCustomMessage] = useState(
    () => sanitizeBodyText(urlHashData?.msg, 280) || DEFAULT_MESSAGE
  );

  const [showPreloader, setShowPreloader] = useState(true);
  const [fadePreloader, setFadePreloader] = useState(false);

  const [scene, setScene] = useState(0);
  const [shyCount, setShyCount] = useState(0);
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [finaleGifIdx, setFinaleGifIdx] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [draftTo, setDraftTo] = useState("");
  const [draftFrom, setDraftFrom] = useState("");
  const [draftMsg, setDraftMsg] = useState("");

  const [toastMsg, setToastMsg] = useState("");
  const [tapBursts, setTapBursts] = useState([]);
  const [floatingGifs, setFloatingGifs] = useState([]);

  // Audio controls
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const soundEnabledRef = useRef(true);
  const toastTimerRef = useRef(null);
  const burstTimersRef = useRef([]);

  const displayName = recipientName || "Gorgeous";

  useEffect(() => {
    document.title = recipientName
      ? `For ${recipientName} — 3D Interactive Birthday Note | PookieTap ✨`
      : "For You — 3D Interactive Birthday Experience | PookieTap ✨";
  }, [recipientName]);

  useEffect(() => {
    const t1 = setTimeout(() => setFadePreloader(true), 1100);
    const t2 = setTimeout(() => setShowPreloader(false), 1550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const burstTimers = burstTimersRef.current;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      burstTimers.forEach((id) => clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    if (audioRef.current) {
      audioRef.current.muted = !soundEnabled;
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (scene !== 4) return undefined;
    const interval = setInterval(() => {
      setFinaleGifIdx((prev) => (prev + 1) % BIRTHDAY_FINALE_GIFS.length);
    }, 4800);
    return () => clearInterval(interval);
  }, [scene]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2500);
  }, []);

  const playMusicTrack = useCallback((idx) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    const track = BIRTHDAY_PLAYLIST[idx];
    if (!track) return;

    const audio = new Audio(track.src);
    audio.muted = !soundEnabledRef.current;
    audioRef.current = audio;
    setCurrentTrackIndex(idx);

    audio.addEventListener("play", () => setIsPlaying(true));
    audio.addEventListener("pause", () => setIsPlaying(false));
    audio.addEventListener("ended", () => {
      playMusicTrack((idx + 1) % BIRTHDAY_PLAYLIST.length);
    });

    audio.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  const spawnBurstAt = useCallback((x, y, symbols = BURST_SYMBOLS) => {
    const burstId = `${Date.now()}-${Math.random()}`;
    const particles = Array.from({ length: 8 }, (_, idx) => {
      const angle = (idx / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
      const dist = 38 + Math.random() * 48;
      return {
        id: `${burstId}-${idx}`,
        symbol: symbols[(idx + Math.floor(Math.random() * symbols.length)) % symbols.length],
        dx: `${Math.round(Math.cos(angle) * dist)}px`,
        dy: `${Math.round(Math.sin(angle) * dist - 18)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 56)}deg`,
        size: `${18 + Math.floor(Math.random() * 8)}px`,
      };
    });

    setTapBursts((prev) => [...prev.slice(-6), { id: burstId, x, y, particles }]);
    const tid = setTimeout(() => {
      setTapBursts((prev) => prev.filter((item) => item.id !== burstId));
    }, 900);
    burstTimersRef.current.push(tid);
  }, []);

  const goToScene = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(4, index));
      if (clamped === scene) return;
      setScene(clamped);
      playSoftClick(soundEnabledRef.current);
      if (clamped === 4) {
        setTimeout(() => firePartyCannons(), 320);
      }
    },
    [scene]
  );

  // Keyboard navigation matching story flow
  useEffect(() => {
    const handleKey = (e) => {
      if (modalOpen) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        if (e.key === " ") e.preventDefault();
        goToScene(scene + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        goToScene(scene - 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [scene, modalOpen, goToScene]);

  const handleOpenIntroCurtain = (e) => {
    if (e?.clientX) spawnBurstAt(e.clientX, e.clientY);
    playSoftChime(soundEnabled);
    playBirthdaySfx(BIRTHDAY_SFX.party, !soundEnabled, 0.4);
    if (!audioRef.current) {
      playMusicTrack(0);
    }
    goToScene(1);
  };

  const handleShyTap = (e) => {
    e.stopPropagation();
    spawnBurstAt(e.clientX, e.clientY, ["🥺", "🌸", "💖", "✨"]);
    playSoftClick(soundEnabled);
    setShyCount((prev) => prev + 1);
  };

  const handleBlowAllCandles = () => {
    if (candlesLit.every((lit) => !lit)) return;
    setCandlesLit([false, false, false]);
    playSoftChime(soundEnabled);
    playBirthdaySfx(BIRTHDAY_SFX.reveal, !soundEnabled, 0.5);
    firePartyCannons();
  };

  const handleToggleSingleCandle = (idx) => {
    setCandlesLit((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      const allOut = next.every((lit) => !lit);
      if (allOut) {
        playSoftChime(soundEnabled);
        playBirthdaySfx(BIRTHDAY_SFX.reveal, !soundEnabled, 0.5);
        firePartyCannons();
      } else {
        playSoftClick(soundEnabled);
        fireMiniBurst();
      }
      return next;
    });
  };

  const handleToggleEnvelope = () => {
    setEnvelopeOpen((prev) => {
      const next = !prev;
      if (next) {
        playSoftChime(soundEnabled);
        fireMiniBurst();
      } else {
        playSoftClick(soundEnabled);
      }
      return next;
    });
  };

  const openPersonalizeModal = () => {
    setDraftTo(recipientName);
    setDraftFrom(senderName);
    setDraftMsg(customMessage);
    setModalOpen(true);
  };

  const savePersonalization = () => {
    const cleanTo = sanitizeRecipientName(draftTo);
    const cleanFrom = sanitizeRecipientName(draftFrom) || "Anas";
    const cleanMsg = sanitizeBodyText(draftMsg, 280) || DEFAULT_MESSAGE;
    setRecipientName(cleanTo);
    setSenderName(cleanFrom);
    setCustomMessage(cleanMsg);
    setModalOpen(false);
    showToast("Birthday note personalized ✨");
  };

  const handleSendHug = (e) => {
    playSoftChime(soundEnabled);
    playBirthdaySfx(BIRTHDAY_SFX.party, !soundEnabled, 0.45);
    firePartyCannons();
    spawnBurstAt(e.clientX, e.clientY, BURST_SYMBOLS);
    showToast("Warmest birthday hug sent! 💖");
  };

  const handleSharePersonalizedLink = async () => {
    const payload = {
      to: recipientName || "Gorgeous",
      from: senderName || "Anas",
      msg: customMessage,
    };
    const encoded = encodeSharePayload(payload);
    const url = `${window.location.origin}${window.location.pathname}#bday=${encoded}`;
    window.history.replaceState(null, "", `#bday=${encoded}`);
    try {
      await navigator.clipboard.writeText(url);
      showToast("Personalized 3D link copied! 🔗");
    } catch {
      showToast("Link updated in your address bar!");
    }
  };

  const handleReplay = () => {
    setCandlesLit([true, true, true]);
    setEnvelopeOpen(false);
    setMemoryIndex(0);
    setShyCount(0);
    goToScene(0);
  };

  const handleBackgroundBurst = (event) => {
    if (event.target.closest("button, a, input, textarea, .bday-envelope-container")) return;
    spawnBurstAt(event.clientX, event.clientY, BURST_SYMBOLS);
    if (scene === 4) fireMiniBurst(event.clientX, event.clientY);
  };

  const handleTogglePlayPause = () => {
    if (!audioRef.current) {
      playMusicTrack(currentTrackIndex);
      return;
    }
    if (audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  };

  const spawnHoverGifs = (sources) => {
    const srcList = Array.isArray(sources) ? sources : [sources];
    const items = Array.from({ length: 8 }, (_, idx) => ({
      id: `${idx}-${Math.random()}`,
      src: srcList[idx % srcList.length],
      style: {
        top: `${12 + (idx * 17) % 72}%`,
        left: `${6 + (idx * 23) % 82}%`,
        animationDuration: `${1.2 + (idx % 3) * 0.5}s`,
      },
    }));
    setFloatingGifs(items);
  };

  const candlesAllBlown = candlesLit.every((lit) => !lit);
  const currentChapter = CHAPTERS[scene] || CHAPTERS[0];
  const introCatSrc =
    shyCount >= 1
      ? SHY_CAT_GIFS[(shyCount - 1) % SHY_CAT_GIFS.length]
      : peachHoldingCake;
  const celebrationCat =
    BIRTHDAY_FINALE_GIFS[finaleGifIdx] || BIRTHDAY_FINALE_GIFS[0];
  const currentTrackTitle = BIRTHDAY_PLAYLIST[currentTrackIndex]?.title;
  const whatsappText = `Hey ${senderName || "there"}! Just unwrapped my 3D birthday surprise and my heart is smiling 🥹🎂💖 Thank you for making me feel so loved!`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <>
      {showPreloader && (
        <div
          onClick={() => {
            setFadePreloader(true);
            setTimeout(() => setShowPreloader(false), 300);
          }}
          title="Click to continue"
          className={`fixed inset-0 z-50 cursor-pointer transition-opacity duration-500 ${
            fadePreloader ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <Preloader
            recipientName={recipientName}
            subtitle={
              recipientName
                ? "holding a warm 3D birthday hug for your heart... 💖"
                : "Holding a warm 3D birthday hug for your heart... 💖"
            }
          />
        </div>
      )}

      {/* Pink Ambient Bokeh & Spotlight */}
      <AmbientBokehCanvas />

      {/* Rising Hearts Overlay on Finale */}
      {scene === 4 && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
          {CELEBRATION_HEARTS.map((heart) => (
            <span
              key={heart.id}
              className="fixed -bottom-10 animate-heart-rise select-none"
              style={{
                left: heart.left,
                fontSize: heart.size,
                filter:
                  "drop-shadow(0 0 8px rgba(255, 255, 255, 0.85)) drop-shadow(0 2px 6px rgba(131, 24, 67, 0.35))",
                animationDelay: heart.delay,
                "--rise-duration": heart.duration,
              }}
            >
              {heart.symbol}
            </span>
          ))}
        </div>
      )}

      {/* Subtle Corner Ribbon */}
      <img
        src={scene >= 2 ? loveInTheAirSvg : lovesvg}
        className="hidden sm:block fixed animate-pulse top-16 left-6 w-24 md:w-32 pointer-events-none select-none z-10 opacity-90"
        alt={scene >= 2 ? "Love Is In The Air" : "All You Need Is Love"}
      />

      {/* Hover Floating Reaction GIFs */}
      {scene === 0 && floatingGifs.length > 0 && (
        <div className="fixed inset-4 pointer-events-none overflow-hidden z-20">
          {floatingGifs.map((gif) => (
            <img
              key={gif.id}
              src={gif.src}
              alt=""
              aria-hidden="true"
              className="absolute w-10 h-10 sm:w-12 sm:h-12 animate-bounce pointer-events-none select-none"
              style={gif.style}
            />
          ))}
        </div>
      )}

      {/* Tap Emoji Bursts */}
      {tapBursts.length > 0 && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2000]">
          {tapBursts.map((burst) =>
            burst.particles.map((p) => (
              <span
                key={p.id}
                className="fixed select-none animate-heart-burst"
                style={{
                  left: `${burst.x}px`,
                  top: `${burst.y}px`,
                  fontSize: p.size,
                  filter:
                    "drop-shadow(0 0 8px rgba(255,255,255,0.9)) drop-shadow(0 2px 6px rgba(131,24,67,0.35))",
                  "--burst-x": p.dx,
                  "--burst-y": p.dy,
                  "--burst-rot": p.rot,
                }}
              >
                {p.symbol}
              </span>
            ))
          )}
        </div>
      )}

      {/* Minimal Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-4 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href="/"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/75 hover:bg-white backdrop-blur-md border border-rose-200 text-xs font-semibold text-rose-900 shadow-sm transition-colors"
          >
            <BsArrowLeft size={13} />
            <span className="hidden sm:inline">Home</span>
          </a>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-rose-200/80 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-900/80">
              {currentChapter.label}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/75 hover:bg-white backdrop-blur-md border border-rose-200 text-xs font-semibold text-rose-900 transition-all shadow-sm"
          title="Toggle birthday music and chimes"
        >
          {soundEnabled ? (
            <BsVolumeUpFill size={15} className="text-rose-600" />
          ) : (
            <BsVolumeMuteFill size={15} className="text-zinc-500" />
          )}
          <span className="hidden sm:inline">
            {soundEnabled ? "Sound On" : "Muted"}
          </span>
        </button>
      </header>

      {/* Progress Navigation Dots */}
      <nav
        aria-label="Story chapters"
        className="fixed z-40 bottom-16 sm:bottom-auto left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-7 sm:top-1/2 sm:-translate-y-1/2 flex sm:flex-col items-center gap-3 bg-white/65 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none px-4 py-2 sm:p-0 rounded-full border border-rose-200 sm:border-none shadow-sm sm:shadow-none"
      >
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => goToScene(ch.id)}
            aria-label={ch.navLabel}
            className={`bday-nav-dot ${scene === ch.id ? "active" : ""}`}
          />
        ))}
      </nav>

      {/* Full-Viewport 5-Chapter Stage */}
      <main
        onClick={handleBackgroundBurst}
        className="bday-stage relative z-10 text-zinc-900 selection:bg-rose-600 selection:text-white"
      >
        {/* SCENE 1: ARRIVAL WITH 3D GIFT + WAX SEAL */}
        <section
          className={`bday-scene text-center ${
            scene === 0 ? "active" : "before"
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="bday-stagger bday-stagger-1 text-xs sm:text-sm uppercase tracking-[0.25em] text-rose-800 font-semibold">
              A quiet moment for{" "}
              <span className="underline decoration-rose-400 underline-offset-4">
                {displayName}
              </span>
            </p>

            {/* 3D Gift Cube + Cute Birthday Cat */}
            <div className="bday-stagger bday-stagger-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7 py-1">
              <Birthday3DScene
                opened={false}
                jiggleTrigger={shyCount}
                onGiftTap={handleOpenIntroCurtain}
              />

              <img
                src={introCatSrc}
                alt="Cute cat celebrating your birthday"
                width={156}
                height={156}
                fetchPriority="high"
                className="w-32 h-32 sm:w-40 sm:h-40 object-contain rounded-2xl bg-white/80 p-1.5 shadow-lg border border-white"
              />
            </div>

            <h1
              className="bday-stagger bday-stagger-2 text-4xl sm:text-6xl font-bold leading-[1.08] text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              Today is all about <span className="italic text-rose-600">you.</span>
            </h1>

            <p className="bday-stagger bday-stagger-3 text-sm sm:text-base text-rose-950/85 max-w-md mx-auto leading-relaxed">
              Pause for a minute, take a slow breath, and unwrap a heartfelt 3D birthday note made just for your smile 💖
            </p>

            <div className="bday-stagger bday-stagger-4 pt-2 flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onMouseEnter={() => spawnHoverGifs([heartGif, heartHoverGif])}
                  onMouseLeave={() => setFloatingGifs([])}
                  onClick={handleOpenIntroCurtain}
                  className="wax-seal-btn inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-pink-600 text-white font-semibold text-sm sm:text-base border border-white/75 cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full border border-white/45 flex items-center justify-center">
                    <BsHeartFill size={12} />
                  </span>
                  <span>Open Your Birthday Note</span>
                </button>

                <button
                  type="button"
                  onMouseEnter={() => spawnHoverGifs(sadGif)}
                  onMouseLeave={() => setFloatingGifs([])}
                  onClick={handleShyTap}
                  className="px-5 py-3 rounded-full bg-white/80 hover:bg-white text-rose-900 text-xs sm:text-sm font-semibold border border-rose-200 shadow-sm transition-all"
                >
                  {SHY_PHRASES[Math.min(shyCount, SHY_PHRASES.length - 1)]}
                </button>
              </div>

              <span className="text-[11px] uppercase tracking-[0.2em] text-rose-900/55">
                Or press Space / →
              </span>
            </div>
          </div>
        </section>

        {/* SCENE 2: CURTAIN REVEAL 3D CAKE & FLICKERING CANDLES */}
        <section
          className={`bday-scene bday-scene-curtain text-center ${
            scene === 1 ? "active" : scene > 1 ? "before" : "after"
          }`}
        >
          <div className="max-w-xl mx-auto w-full flex flex-col items-center">
            <p className="bday-stagger bday-stagger-1 text-xs uppercase tracking-[0.24em] text-rose-700 font-bold mb-1.5">
              Chapter Two
            </p>
            <h2
              className="bday-stagger bday-stagger-2 text-3xl sm:text-5xl font-bold text-rose-950 mb-1.5 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              Make a quiet wish,{" "}
              <span className="text-rose-600">{displayName}</span> ✨
            </h2>
            <p className="bday-stagger bday-stagger-3 text-xs sm:text-sm text-rose-900/85 mb-4">
              {candlesAllBlown
                ? "Wish sent to the stars ✨ May every dream come true."
                : "Drag the 3D cake to spin, or tap below to blow out the candles."}
            </p>

            <div className="bday-stagger bday-stagger-3">
              <Birthday3DScene
                opened
                candlesLit={candlesLit}
                onCandleToggle={handleToggleSingleCandle}
              />
            </div>

            <div className="bday-stagger bday-stagger-4 mt-5 flex flex-wrap items-center justify-center gap-3">
              {!candlesAllBlown ? (
                <button
                  type="button"
                  onClick={handleBlowAllCandles}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-rose-950 hover:bg-rose-900 text-white text-sm font-semibold shadow-lg active:scale-95 transition-all"
                >
                  <BsWind size={16} className="text-amber-300" />
                  <span>Make a Wish &amp; Blow</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToScene(2)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 text-white text-sm font-semibold shadow-lg hover:brightness-105 active:scale-95 transition-all"
                >
                  <span>Read Your Letter</span>
                  <BsArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* SCENE 3: TACTILE 3D-PERSPECTIVE HEARTFELT LETTER */}
        <section
          className={`bday-scene text-center ${
            scene === 2 ? "active" : scene > 2 ? "before" : "after"
          }`}
        >
          <div className="max-w-2xl mx-auto w-full flex flex-col items-center">
            <p className="bday-stagger bday-stagger-1 text-xs uppercase tracking-[0.24em] text-rose-700 font-bold mb-1.5">
              Chapter Three
            </p>
            <h2
              className="bday-stagger bday-stagger-2 text-3xl sm:text-5xl font-bold text-rose-950 mb-1.5 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              Words from the heart 💌
            </h2>
            <p className="bday-stagger bday-stagger-3 text-xs sm:text-sm text-rose-900/85 mb-12 sm:mb-16">
              Tap the envelope to break the wax seal and reveal your note.
            </p>

            <div className="bday-stagger bday-stagger-3 pt-4">
              <EnvelopeLetter
                isOpen={envelopeOpen}
                onToggle={handleToggleEnvelope}
                recipientName={displayName}
                senderName={senderName}
                message={customMessage}
              />
            </div>

            <div className="bday-stagger bday-stagger-4 mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={openPersonalizeModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/85 hover:bg-white border border-rose-200 text-xs sm:text-sm font-semibold text-rose-900 shadow-sm transition-all"
              >
                <BsPencilSquare size={14} className="text-rose-600" />
                <span>Edit / Personalize</span>
              </button>

              <button
                type="button"
                onClick={() => goToScene(3)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-rose-950 hover:bg-rose-900 text-white text-xs sm:text-sm font-semibold shadow-md transition-all"
              >
                <span>Memory Moments</span>
                <BsArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* SCENE 4: POLAROID MEMORY DECK */}
        <section
          className={`bday-scene text-center ${
            scene === 3 ? "active" : scene > 3 ? "before" : "after"
          }`}
        >
          <div className="max-w-xl mx-auto w-full flex flex-col items-center">
            <p className="bday-stagger bday-stagger-1 text-xs uppercase tracking-[0.24em] text-rose-700 font-bold mb-1">
              Chapter Four
            </p>
            <h2
              className="bday-stagger bday-stagger-2 text-3xl sm:text-5xl font-bold text-rose-950 mb-1.5 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              Things worth celebrating 🌸
            </h2>
            <p className="bday-stagger bday-stagger-3 text-xs sm:text-sm text-rose-900/85 mb-5">
              Tap a card or use arrows to fan through why you matter.
            </p>

            <div className="bday-stagger bday-stagger-3">
              <PolaroidDeck
                activeIndex={memoryIndex}
                onPrev={() => {
                  setMemoryIndex(
                    (prev) =>
                      (prev - 1 + BIRTHDAY_MEMORIES.length) %
                      BIRTHDAY_MEMORIES.length
                  );
                  playSoftClick(soundEnabled);
                }}
                onNext={() => {
                  setMemoryIndex((prev) => (prev + 1) % BIRTHDAY_MEMORIES.length);
                  playSoftClick(soundEnabled);
                }}
              />
            </div>

            <div className="bday-stagger bday-stagger-4 mt-5">
              <button
                type="button"
                onClick={() => goToScene(4)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 text-white text-xs sm:text-sm font-semibold shadow-lg hover:brightness-105 active:scale-95 transition-all"
              >
                <span>Open Finale</span>
                <BsArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* SCENE 5: GRAND EMOTIONAL CELEBRATION & SHARE */}
        <section
          className={`bday-scene text-center ${scene === 4 ? "active" : "after"}`}
        >
          <div className="max-w-2xl mx-auto w-full flex flex-col items-center space-y-3">
            <img
              src={celebrationCat.src}
              alt={celebrationCat.alt}
              width={160}
              height={160}
              className="bday-stagger bday-stagger-1 w-36 h-36 sm:w-44 sm:h-44 object-contain rounded-2xl bg-white/80 p-1.5 shadow-xl border border-white"
            />

            <h2
              className="bday-stagger bday-stagger-2 text-4xl sm:text-6xl font-bold leading-[1.08] text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              Happy Birthday,{" "}
              <span className="italic text-rose-600">{displayName}.</span>
            </h2>

            <p
              className="bday-stagger bday-stagger-3 text-xl sm:text-2xl text-rose-950 max-w-lg mx-auto leading-snug drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]"
              style={{ fontFamily: "Beau Rivage, serif" }}
            >
              May every chapter ahead feel as warm, gentle, and loved as the joy you bring to everyone around you. — {senderName} 💖
            </p>

            <div className="bday-stagger bday-stagger-3 w-full flex justify-center">
              <WordMarquee
                sentences={LOVING_SENTENCES}
                label="With All My Heart"
              />
            </div>

            <div className="bday-stagger bday-stagger-4 flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleSendHug}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-pink-600 text-white text-xs sm:text-sm font-semibold shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <BsHeartFill size={14} />
                <span>Send a Hug</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-md transition-all"
              >
                <BsWhatsapp size={15} />
                <span>Reply 💕</span>
              </a>

              <button
                type="button"
                onClick={handleSharePersonalizedLink}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-rose-950 hover:bg-rose-900 text-white text-xs sm:text-sm font-semibold shadow-md active:scale-95 transition-all"
              >
                <BsLink45Deg size={16} className="text-amber-300" />
                <span>Share Link</span>
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white/85 hover:bg-white border border-rose-200 text-rose-900 text-xs sm:text-sm font-semibold transition-all"
              >
                <BsArrowCounterclockwise size={15} />
                <span>Replay</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Inline Personalize Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="personalize-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/40 backdrop-blur-sm p-4"
        >
          <div className="bg-white w-full max-w-md rounded-3xl p-6 sm:p-7 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3
                id="personalize-modal-title"
                className="text-2xl font-bold text-rose-950"
                style={{ fontFamily: "Charm, serif" }}
              >
                Personalize Your Note 💌
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close personalize modal"
                className="w-8 h-8 rounded-full hover:bg-rose-100 flex items-center justify-center text-rose-700"
              >
                <BsX size={20} />
              </button>
            </div>

            <div className="space-y-3 text-left">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="bday-edit-to"
                    className="block text-[11px] uppercase tracking-wider font-bold text-rose-700 mb-1"
                  >
                    To
                  </label>
                  <input
                    id="bday-edit-to"
                    type="text"
                    maxLength={24}
                    value={draftTo}
                    onChange={(e) => setDraftTo(e.target.value)}
                    placeholder="Her / His name"
                    className="w-full px-3.5 py-2 rounded-xl bg-rose-50/70 border border-rose-200 text-sm text-rose-950 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bday-edit-from"
                    className="block text-[11px] uppercase tracking-wider font-bold text-rose-700 mb-1"
                  >
                    From
                  </label>
                  <input
                    id="bday-edit-from"
                    type="text"
                    maxLength={24}
                    value={draftFrom}
                    onChange={(e) => setDraftFrom(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2 rounded-xl bg-rose-50/70 border border-rose-200 text-sm text-rose-950 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bday-edit-msg"
                  className="block text-[11px] uppercase tracking-wider font-bold text-rose-700 mb-1"
                >
                  Heartfelt Message
                </label>
                <textarea
                  id="bday-edit-msg"
                  rows={4}
                  maxLength={280}
                  value={draftMsg}
                  onChange={(e) => setDraftMsg(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-sm text-rose-950 leading-relaxed focus:outline-none focus:ring-2 focus:ring-rose-500/50 resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-rose-800 hover:bg-rose-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={savePersonalization}
                className="px-6 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-20 sm:bottom-16 left-1/2 -translate-x-1/2 z-[60] pointer-events-none animate-fade-in-up">
          <div className="bg-rose-950 text-white px-5 py-2.5 rounded-full shadow-xl text-xs font-semibold flex items-center gap-2 border border-rose-300/30">
            <BsStars className="text-amber-300" />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* Credit Badge */}
      <a
        href="https://anasalamportfolio.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 left-4 z-30 bg-white/75 hover:bg-white/95 backdrop-blur-md border border-rose-200 shadow-lg rounded-full px-3.5 py-1.5 text-xs sm:text-sm text-rose-900 font-medium transition-colors"
      >
        Developed by Anas
      </a>

      {/* Audio Dock */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 bg-white/75 backdrop-blur-md border border-rose-200 shadow-lg rounded-full px-3 py-1.5">
        {currentTrackTitle && (
          <div className="hidden sm:flex items-center gap-1.5 pr-1 text-xs text-rose-800 max-w-[155px] truncate">
            <BsMusicNoteBeamed
              className={`shrink-0 ${isPlaying ? "animate-pulse" : ""}`}
            />
            <span className="truncate">{currentTrackTitle}</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleTogglePlayPause}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
        >
          {isPlaying ? <BsPauseFill size={18} /> : <BsPlayFill size={18} />}
        </button>
        <button
          type="button"
          onClick={() =>
            playMusicTrack((currentTrackIndex + 1) % BIRTHDAY_PLAYLIST.length)
          }
          aria-label="Next birthday song"
          className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
        >
          <BsSkipForwardFill size={17} />
        </button>
      </div>
    </>
  );
}
