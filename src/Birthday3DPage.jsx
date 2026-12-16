import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  BsArrowCounterclockwise,
  BsCheck2,
  BsLink45Deg,
  BsMusicNoteBeamed,
  BsPauseFill,
  BsPlayFill,
  BsSkipForwardFill,
  BsVolumeMuteFill,
  BsVolumeUpFill,
} from "react-icons/bs";
import Preloader from "./Preloaders/preloader1.jsx";
import MouseStealing from "./MouseStealer.jsx";
import WordMarquee from "./MarqueeProposal.jsx";
import Birthday3DScene from "./components/Birthday3DScene.jsx";
import { getRecipientName } from "./utils/getRecipientName.js";
import lovesvg from "./assets/All You Need Is Love SVG Cut File.svg";
import loveInTheAirSvg from "./assets/Love In The Air SVG Cut File.svg";
import {
  CELEBRATION_MUSIC,
  SHY_CAT_GIFS,
  SOOTHING_CARE_MUSIC,
  heartGif,
  heartHoverGif,
  nogif1,
  purposerose,
  sadGif,
  swalbg,
  loveu,
} from "./utils/mediaCatalog.js";
import {
  BIRTHDAY_FINALE_GIFS,
  BIRTHDAY_MUSIC,
  BIRTHDAY_SFX,
  peachHoldingCake,
} from "./utils/birthdayMedia.js";
import {
  fireMiniBurst,
  firePartyCannons,
  playBirthdaySfx,
} from "./utils/confettiFX.js";

const SHY_CARING_PHRASES = [
  "Wait… I'm blushing 🥺",
  "Hold on, let me catch my breath 🙈",
  "Did you really make this for me? 🥹",
  "Wait… I'm feeling a little shy 💕",
  "Today's already been a lot… really? 🌸",
  "Wait, you remembered all of this? ✨",
  "I'm kinda smiling already tbh 😊",
  "Give me one more second to soak this in 💖",
  "Okay… you really care about me, don't you? 🥹",
  "My heart is actually melting right now ❤️",
  "Don't make me tear up before my cake! 🎂",
  "Even on heavy days, I'm glad I have you 🌸",
  "Alright alright… open your birthday hug? 🤗",
  "Tap the glowing gift whenever you're ready 🎀",
  "Final gentle nudge… celebrate with me? 🥺💖",
];

const LOVING_BIRTHDAY_SENTENCES = [
  "Every room gets warmer and gentler just because you're in it 💖",
  "On days life feels heavy, remember how deeply loved and valued you are ✨",
  "May this year bring you peaceful mornings, belly laughs, and safe hugs 🫂",
  "You deserve someone who notices the little things and roots for you always 🌹",
  "Thank you for existing—celebrating you today feels like a gift itself 🎂",
];

const CELEBRATION_HEARTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${((i * 6.2 + (i % 3) * 2) % 96) + 2}%`,
  duration: `${4.5 + (i % 5) * 1.1}s`,
  delay: `${(i % 6) * 0.65}s`,
  size: `${22 + (i % 4) * 6}px`,
  symbol: i % 4 === 0 ? "💖" : i % 3 === 0 ? "🎂" : i % 2 === 0 ? "❤️" : "✨",
}));

const BURST_SYMBOLS = ["💖", "✨", "🎂", "💕", "🤍", "🌹"];
const POSITIVE_BURST_SYMBOLS = ["💖", "💕", "🥰", "🎂", "✨", "🌹"];
const NEGATIVE_BURST_SYMBOLS = ["🥺", "🌸", "💭", "🫂", "✨", "🩷"];

const BIRTHDAY_CARE_PLAYLIST = [
  BIRTHDAY_MUSIC[0],
  CELEBRATION_MUSIC[0],
  BIRTHDAY_MUSIC[1],
  CELEBRATION_MUSIC[1],
  BIRTHDAY_MUSIC[2],
  CELEBRATION_MUSIC[2],
];

const GENTLE_WAIT_PLAYLIST = [...SOOTHING_CARE_MUSIC, CELEBRATION_MUSIC[4]];

const generateRandomPositionWithSpacing = (existingPositions) => {
  const minDistance = 15;
  let position = { top: "50%", left: "50%" };

  for (let attempt = 0; attempt < 30; attempt += 1) {
    const candidate = {
      top: `${Math.random() * 70 + 10}%`,
      left: `${Math.random() * 76 + 6}%`,
    };

    const tooClose = existingPositions.some((p) => {
      const dx = Math.abs(parseFloat(p.left) - parseFloat(candidate.left));
      const dy = Math.abs(parseFloat(p.top) - parseFloat(candidate.top));
      return Math.sqrt(dx * dx + dy * dy) < minDistance;
    });

    position = candidate;
    if (!tooClose) break;
  }

  return position;
};

export default function Birthday3DPage() {
  const recipientName = useMemo(() => getRecipientName(), []);

  useEffect(() => {
    document.title = recipientName
      ? `${recipientName}, Open Your 3D Birthday Surprise 💖 | PookieTap`
      : "PookieTap — Interactive 3D Birthday Surprise & Caring Wishes ✨";
  }, [recipientName]);

  const [showPreloader, setShowPreloader] = useState(true);
  const [fadePreloader, setFadePreloader] = useState(false);

  const [shyCount, setShyCount] = useState(0);
  const [opened, setOpened] = useState(false);
  const [teasePopupShown, setTeasePopupShown] = useState(false);
  const [openPopupShown, setOpenPopupShown] = useState(false);
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [wishLockedToast, setWishLockedToast] = useState(false);

  const [currentGifIndex, setCurrentGifIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [shakeShy, setShakeShy] = useState(false);
  const [shyDodgeOffset, setShyDodgeOffset] = useState({ x: 0, y: 0 });
  const [floatingGifs, setFloatingGifs] = useState([]);
  const [tapBursts, setTapBursts] = useState([]);
  const [copiedKey, setCopiedKey] = useState(null);

  const [activePlaylist, setActivePlaylist] = useState(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);
  const isMutedRef = useRef(false);
  const shakeTimerRef = useRef(null);
  const burstTimersRef = useRef([]);
  const copyTimerRef = useRef(null);

  const openButtonFontSize = `min(${17 + shyCount * 3.5}px, 10vw, 48px)`;
  const openButtonPadding = `min(${12 + shyCount * 1.1}px, 3vw, 22px) min(${26 + shyCount * 2.5}px, 6.5vw, 50px)`;

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadePreloader(true), 1150);
    const hideTimer = setTimeout(() => setShowPreloader(false), 1600);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const burstTimers = burstTimersRef.current;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      burstTimers.forEach((id) => clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const playTrack = useCallback((playlist, index) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const track = playlist[index];
    const audio = new Audio(track.src);
    audio.muted = isMutedRef.current;
    audioRef.current = audio;

    setActivePlaylist(playlist);
    setCurrentTrackIndex(index);

    audio.addEventListener("play", () => setIsPlaying(true));
    audio.addEventListener("pause", () => setIsPlaying(false));
    audio.addEventListener("ended", () => {
      const nextIndex = (index + 1) % playlist.length;
      playTrack(playlist, nextIndex);
    });

    audio.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  // Cycle celebration GIFs when opened
  useEffect(() => {
    if (!opened) return undefined;
    const intervalId = setInterval(() => {
      setCurrentGifIndex((prev) => (prev + 1) % BIRTHDAY_FINALE_GIFS.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, [opened]);

  // Caring milestone letter if shy button tapped 12 times
  useEffect(() => {
    if (shyCount === 12 && !opened) {
      const leadIn = recipientName ? `${recipientName}, even` : "Even";
      Swal.fire({
        titleText:
          `${leadIn} if life feels exhausting or loud sometimes, I wanted your birthday to feel like a deep, warm breath. 🌸 You deserve kindness, patience, and people who remind you how truly precious your heart is. Whenever you’re ready, your 3D birthday gift is right here. 💖`,
        width: "min(92vw, 740px)",
        padding: "1.75em",
        color: "#9f1239",
        confirmButtonColor: "#ec4899",
        background: `#fff url(${swalbg})`,
        backdrop: `
          rgba(190, 24, 93, 0.35)
          url(${nogif1})
          right
          no-repeat
        `,
      });
    }
  }, [shyCount, opened, recipientName]);

  // Emotional celebration letter popup when gift opens
  useEffect(() => {
    if (opened && !openPopupShown) {
      const headline = recipientName
        ? `Happy Birthday, ${recipientName}!! 💖`
        : "Happy Birthday!! 💖";
      Swal.fire({
        titleText:
          `${headline} Thank you for letting me celebrate you today. I hope this year wraps you in gentle mornings, genuine smiles, and everything your heart deserves! 🎂✨`,
        width: "min(92vw, 720px)",
        padding: "1.75em",
        color: "#9f1239",
        confirmButtonColor: "#ec4899",
        confirmButtonText: "Unwrap my cake & wishes 🎂",
        background: `#fff url(${swalbg})`,
        backdrop: `
          rgba(190, 24, 93, 0.38)
          url(${purposerose})
          right
          no-repeat
        `,
      });
      setOpenPopupShown(true);
    }
  }, [opened, openPopupShown, recipientName]);

  const spawnBurstAt = useCallback((x, y, symbols = BURST_SYMBOLS) => {
    const burstId = `${Date.now()}-${Math.random()}`;
    const particles = Array.from({ length: 8 }, (_, idx) => {
      const angle = (idx / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
      const distance = 40 + Math.random() * 52;
      return {
        id: `${burstId}-${idx}`,
        symbol: symbols[(idx + Math.floor(Math.random() * symbols.length)) % symbols.length],
        dx: `${Math.round(Math.cos(angle) * distance)}px`,
        dy: `${Math.round(Math.sin(angle) * distance - 18)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 60)}deg`,
        size: `${19 + Math.floor(Math.random() * 8)}px`,
      };
    });

    setTapBursts((prev) => [...prev.slice(-6), { id: burstId, x, y, particles }]);

    const timerId = setTimeout(() => {
      setTapBursts((prev) => prev.filter((burst) => burst.id !== burstId));
    }, 900);
    burstTimersRef.current.push(timerId);
  }, []);

  const spawnBurstFromEvent = (event, symbols) => {
    if (!event) return;
    if (event.clientX || event.clientY) {
      spawnBurstAt(event.clientX, event.clientY, symbols);
      return;
    }
    const rect = event.currentTarget?.getBoundingClientRect?.();
    if (rect) {
      spawnBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, symbols);
    }
  };

  const spawnFloatingGifs = (sources, prefix) => {
    const srcList = Array.isArray(sources) ? sources : [sources];
    const gifs = [];
    const positions = [];

    for (let i = 0; i < 10; i += 1) {
      const newPosition = generateRandomPositionWithSpacing(positions);
      positions.push(newPosition);
      gifs.push({
        id: `${prefix}-${i}`,
        src: srcList[i % srcList.length],
        style: {
          ...newPosition,
          animationDuration: `${Math.random() * 2 + 1}s`,
        },
      });
    }

    setFloatingGifs(gifs);
  };

  const handleMouseLeave = () => {
    setFloatingGifs([]);
  };

  const handleShyClick = (event) => {
    spawnBurstFromEvent(event, NEGATIVE_BURST_SYMBOLS);
    playBirthdaySfx(BIRTHDAY_SFX.pop, isMutedRef.current, 0.35);
    const nextCount = shyCount + 1;
    setShyCount(nextCount);

    setShakeShy(false);
    requestAnimationFrame(() => setShakeShy(true));
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = setTimeout(() => setShakeShy(false), 400);

    if (nextCount === 1 || (nextCount - 1) % 6 === 0) {
      const idx = Math.floor(nextCount / 6) % GENTLE_WAIT_PLAYLIST.length;
      playTrack(GENTLE_WAIT_PLAYLIST, idx);
    }
  };

  const handleShyDodge = () => {
    if (shyCount < 9 || opened) return;
    const x = Math.round((Math.random() - 0.5) * 140);
    const y = Math.round((Math.random() - 0.5) * 68);
    setShyDodgeOffset({ x, y });
  };

  const handleOpenGift = (event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    if (shyCount < 2 && !teasePopupShown) {
      setTeasePopupShown(true);
      const intro = recipientName
        ? `Wait, ${recipientName}—did that make you smile even a little? 🥰✨`
        : "Wait—did that make you smile even a little? 🥰✨";
      Swal.fire({
        titleText:
          `${intro} I put so much care into this birthday wish for you… tap Open one more time to unwrap your 3D cake! 💖`,
        width: "min(92vw, 660px)",
        padding: "1.75em",
        color: "#9f1239",
        confirmButtonColor: "#ec4899",
        confirmButtonText: "Unwrap my surprise 🥰",
        background: `#fff url(${swalbg})`,
        backdrop: `
          rgba(236, 72, 153, 0.25)
          url(${loveu})
          right
          no-repeat
        `,
      });
      return;
    }

    setFloatingGifs([]);
    setShyDodgeOffset({ x: 0, y: 0 });
    setOpened(true);
    firePartyCannons();
    playBirthdaySfx(BIRTHDAY_SFX.party, isMutedRef.current, 0.48);
    playTrack(BIRTHDAY_CARE_PLAYLIST, 0);
  };

  const handleToggle3DCandle = (idx) => {
    setCandlesLit((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      const remaining = next.filter(Boolean).length;
      if (remaining === 0) {
        setWishLockedToast(true);
        firePartyCannons();
        playBirthdaySfx(BIRTHDAY_SFX.reveal, isMutedRef.current, 0.5);
      } else {
        fireMiniBurst();
      }
      return next;
    });
  };

  const handleBackgroundBurst = (event) => {
    if (event.target.closest("button, a, .grab-zone, .swal2-container")) return;
    spawnBurstAt(event.clientX, event.clientY, BURST_SYMBOLS);
    if (opened) fireMiniBurst(event.clientX, event.clientY);
  };

  const handleCopyValue = async (text, key, fallbackUrl = null) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      if (fallbackUrl) window.open(fallbackUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleNextTrack = () => {
    if (!activePlaylist) return;
    playTrack(activePlaylist, (currentTrackIndex + 1) % activePlaylist.length);
  };

  const handleTogglePlayPause = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setActivePlaylist(null);
    setCurrentTrackIndex(0);
    setIsPlaying(false);
    setShyCount(0);
    setOpened(false);
    setTeasePopupShown(false);
    setOpenPopupShown(false);
    setCandlesLit([true, true, true]);
    setWishLockedToast(false);
    setCurrentGifIndex(0);
    setFloatingGifs([]);
    setShyDodgeOffset({ x: 0, y: 0 });
    setCopiedKey(null);
  };

  const skipPreloader = () => {
    setFadePreloader(true);
    setTimeout(() => setShowPreloader(false), 300);
  };

  const currentCatSrc = opened
    ? (BIRTHDAY_FINALE_GIFS[currentGifIndex] || BIRTHDAY_FINALE_GIFS[0]).src
    : shyCount >= 1
      ? SHY_CAT_GIFS[(shyCount - 1) % SHY_CAT_GIFS.length]
      : peachHoldingCake;

  const shyButtonText =
    SHY_CARING_PHRASES[Math.min(shyCount, SHY_CARING_PHRASES.length - 1)];
  const currentTrackTitle = activePlaylist
    ? activePlaylist[currentTrackIndex]?.title
    : null;

  const sweetReplyText = recipientName
    ? `Hey! It's ${recipientName} — just opened my 3D birthday surprise and my heart is so full 🥹🎂💖 Thank you for caring about me like this!`
    : "Hey! Just opened my 3D birthday surprise and my heart is so full 🥹🎂💖 Thank you for caring about me like this!";
  const replyWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(sweetReplyText)}`;
  const genericShareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/birthday-3d`
      : "/birthday-3d";

  return (
    <>
      {showPreloader && (
        <div
          onClick={skipPreloader}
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

      {opened && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
          {CELEBRATION_HEARTS.map((heart) => (
            <span
              key={heart.id}
              className="absolute -bottom-10 animate-heart-rise select-none"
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

      {shyCount > 13 && shyCount < 21 && !opened && <MouseStealing />}

      <img
        src={opened ? loveInTheAirSvg : lovesvg}
        className="fixed animate-pulse top-4 left-4 sm:top-8 sm:left-10 w-24 sm:w-32 md:w-40 pointer-events-none select-none z-10 opacity-95"
        alt={opened ? "Love Is In The Air" : "All You Need Is Love"}
      />

      {!opened && floatingGifs.length > 0 && (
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

      {tapBursts.length > 0 && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2000]">
          {tapBursts.map((burst) =>
            burst.particles.map((particle) => (
              <span
                key={particle.id}
                className="fixed select-none animate-heart-burst"
                style={{
                  left: `${burst.x}px`,
                  top: `${burst.y}px`,
                  fontSize: particle.size,
                  filter:
                    "drop-shadow(0 0 8px rgba(255, 255, 255, 0.9)) drop-shadow(0 2px 6px rgba(131, 24, 67, 0.35))",
                  "--burst-x": particle.dx,
                  "--burst-y": particle.dy,
                  "--burst-rot": particle.rot,
                }}
              >
                {particle.symbol}
              </span>
            ))
          )}
        </div>
      )}

      <main
        onClick={handleBackgroundBurst}
        className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-24 sm:py-12 selection:bg-rose-600 selection:text-white text-zinc-900"
      >
        {opened ? (
          <div className="animate-fade-in-up flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto">
            {/* Dual Showcase: Cute Cat Celebration GIF + Interactive 3D Cake */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-3">
              <Birthday3DScene
                opened
                candlesLit={candlesLit}
                onCandleToggle={handleToggle3DCandle}
              />

              <img
                className="w-40 h-40 sm:w-48 sm:h-48 object-contain object-center rounded-2xl bg-white/75 p-1.5 shadow-[0_14px_32px_rgba(190,24,93,0.28)] border border-white/80"
                width={192}
                height={192}
                fetchPriority="high"
                decoding="async"
                src={currentCatSrc}
                alt="Cute celebrating birthday cats"
              />
            </div>

            {wishLockedToast && (
              <span className="mt-1 mb-2 px-4 py-1 rounded-full text-xs sm:text-sm font-semibold bg-amber-100/90 text-rose-900 border border-amber-300 shadow-sm animate-fade-in-up">
                All 3 wishes sent to the stars ✨ Make today gentle for yourself! 🌟
              </span>
            )}

            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold mt-2 mb-2 text-rose-950 drop-shadow-[0_2px_12px_rgba(255,224,238,0.9)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              {recipientName
                ? `Happy Birthday, ${recipientName}!! 💖`
                : "Happy Birthday, Dear Heart!! 💖"}
            </h1>
            <p
              className="text-2xl sm:text-3xl md:text-4xl font-medium text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] px-2 max-w-2xl"
              style={{ fontFamily: "Beau Rivage, serif" }}
            >
              May your mornings stay soft, your worries grow light, and your heart always feel safe and deeply loved.
            </p>

            <div className="mt-5 mb-2 flex flex-wrap items-center justify-center gap-3 px-2">
              <a
                href={replyWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS)}
                className="inline-flex items-center justify-center bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full border border-rose-200/60 px-6 py-2.5 text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(190,18,60,0.5)] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Send Birthday Hug Back 💕
              </a>
              <button
                type="button"
                onClick={(event) => {
                  spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
                  handleCopyValue(sweetReplyText, "reply", replyWhatsAppUrl);
                }}
                className="inline-flex items-center justify-center bg-white/85 hover:bg-white text-rose-900 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md px-5 py-2.5 text-sm sm:text-base shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
              >
                {copiedKey === "reply" ? "Copied! 💌" : "Copy loving reply 💌"}
              </button>
            </div>

            <WordMarquee
              sentences={LOVING_BIRTHDAY_SENTENCES}
              label="With All My Heart"
            />
          </div>
        ) : (
          <div className="animate-fade-in-up flex flex-col items-center justify-center text-center w-full max-w-3xl mx-auto">
            {shyCount > 0 && (
              <span className="mb-3 px-4 py-1 rounded-full text-xs sm:text-sm bg-rose-100/90 backdrop-blur-sm text-rose-800 border border-rose-300 shadow-sm">
                {shyCount === 1
                  ? "Taking a soft breath before your surprise ✨"
                  : `${shyCount} gentle reminders of how deeply you matter 💕`}
              </span>
            )}

            {/* 3D Interactive Gift Box + Cute Cat Companion */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-3">
              <Birthday3DScene
                opened={false}
                jiggleTrigger={shyCount}
                onGiftTap={handleOpenGift}
              />

              <img
                className="w-36 h-36 sm:w-44 sm:h-44 object-contain object-center rounded-2xl bg-white/75 p-1.5 shadow-lg border border-white/80"
                width={176}
                height={176}
                fetchPriority="high"
                decoding="async"
                src={currentCatSrc}
                alt="Cute cat cheering for your birthday"
              />
            </div>

            <h1
              className="text-3xl sm:text-5xl md:text-6xl font-bold mt-2 mb-2 px-2 text-center text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              {recipientName
                ? `${recipientName}, before today ends… know how loved you are 💖`
                : "Before today ends… know how deeply loved you are 💖"}
            </h1>
            <p className="text-sm sm:text-lg mb-5 px-4 text-rose-950/90 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)] max-w-xl">
              Today isn&apos;t just another date on the calendar — it&apos;s the day the world got warmer because you arrived ✨
            </p>

            <div
              className={`flex items-center justify-center gap-4 sm:gap-5 w-full px-2 ${
                shyCount >= 4 ? "flex-col" : "flex-col sm:flex-row"
              }`}
            >
              <button
                type="button"
                onMouseEnter={() =>
                  spawnFloatingGifs([heartGif, heartHoverGif], "heart")
                }
                onMouseLeave={handleMouseLeave}
                onClick={handleOpenGift}
                className="inline-flex items-center justify-center whitespace-nowrap bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold tracking-wide rounded-full border border-rose-200/60 shadow-[0_10px_25px_-5px_rgba(190,18,60,0.55)] hover:shadow-[0_14px_30px_-5px_rgba(190,18,60,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 ease-out leading-none max-w-[90vw]"
                style={{
                  fontSize: openButtonFontSize,
                  padding: openButtonPadding,
                }}
              >
                Open My Gift 💖
              </button>

              <div
                className="transition-transform duration-200 ease-out"
                style={{
                  transform: `translate(${shyDodgeOffset.x}px, ${shyDodgeOffset.y}px)`,
                }}
              >
                <button
                  type="button"
                  onMouseEnter={() => {
                    spawnFloatingGifs(sadGif, "sad");
                    handleShyDodge();
                  }}
                  onTouchStart={handleShyDodge}
                  onMouseLeave={handleMouseLeave}
                  onClick={handleShyClick}
                  className={`inline-flex items-center justify-center bg-white/80 hover:bg-white text-rose-900 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md py-2.5 px-6 text-base sm:text-lg shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-200 max-w-[90vw] break-words ${
                    shakeShy ? "animate-shake" : ""
                  }`}
                >
                  {shyButtonText}
                </button>
              </div>
            </div>

            {!recipientName && shyCount === 0 && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
                <a
                  href="/"
                  className="inline-flex items-center gap-1 rounded-full bg-white/70 hover:bg-white/95 backdrop-blur-md border border-rose-200/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-rose-900 shadow-sm hover:shadow-md transition-all"
                >
                  ← Home
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyValue(genericShareUrl, "shareNoName")}
                  className="inline-flex items-center gap-1 rounded-full bg-white/70 hover:bg-white/95 backdrop-blur-md border border-rose-200/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-rose-900 shadow-sm hover:shadow-md transition-all"
                >
                  {copiedKey === "shareNoName" ? (
                    <>
                      <BsCheck2 size={14} />
                      <span>Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <BsLink45Deg size={15} />
                      <span>Share Without Name</span>
                    </>
                  )}
                </button>
                <a
                  href="/hash?occasion=birthday-3d"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/70 hover:bg-white/95 backdrop-blur-md border border-rose-200/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-rose-900 shadow-sm hover:shadow-md transition-all"
                >
                  <span>Want to send this to someone special?</span>
                  <span className="font-semibold text-rose-700 underline decoration-rose-300 underline-offset-2">
                    Create your link ✨
                  </span>
                </a>
              </div>
            )}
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

        {/* Audio & Playback Control Dock */}
        <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 bg-white/75 backdrop-blur-md border border-rose-200 shadow-lg rounded-full px-3 py-1.5">
          {currentTrackTitle && (
            <div className="hidden sm:flex items-center gap-1.5 pr-1 text-xs text-rose-800 max-w-[160px] truncate">
              <BsMusicNoteBeamed
                className={`shrink-0 ${isPlaying ? "animate-pulse" : ""}`}
              />
              <span className="truncate">{currentTrackTitle}</span>
            </div>
          )}

          {activePlaylist && (
            <>
              <button
                type="button"
                onClick={handleTogglePlayPause}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                title={isPlaying ? "Pause music" : "Play music"}
                className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
              >
                {isPlaying ? <BsPauseFill size={19} /> : <BsPlayFill size={19} />}
              </button>
              <button
                type="button"
                onClick={handleNextTrack}
                aria-label="Next song"
                title="Next song"
                className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
              >
                <BsSkipForwardFill size={18} />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            title={isMuted ? "Unmute music" : "Mute music"}
            className="p-1.5 rounded-full text-zinc-800 hover:bg-rose-100 transition-colors"
          >
            {isMuted ? <BsVolumeMuteFill size={20} /> : <BsVolumeUpFill size={20} />}
          </button>

          {opened && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Replay 3D birthday surprise"
              title="Replay 3D birthday surprise"
              className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
            >
              <BsArrowCounterclockwise size={18} />
            </button>
          )}
        </div>
      </main>
    </>
  );
}
