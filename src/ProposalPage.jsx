import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Swal from "sweetalert2";
import {
  BsVolumeUpFill,
  BsVolumeMuteFill,
  BsSkipBackwardFill,
  BsSkipForwardFill,
  BsArrowCounterclockwise,
  BsMusicNoteBeamed,
  BsPlayFill,
  BsPauseFill,
  BsChevronLeft,
  BsChevronRight,
  BsHeartFill,
  BsImage,
  BsFileEarmarkPdf,
} from "react-icons/bs";

import Preloader from "./Preloaders/preloader1.jsx";
import MouseStealing from "./MouseStealer.jsx";
import EnvelopeLetter from "./components/EnvelopeLetter.jsx";
import { getRecipientName } from "./utils/getRecipientName.js";
import lovesvg from "./assets/All You Need Is Love SVG Cut File.svg";
import loveInTheAirSvg from "./assets/Love In The Air SVG Cut File.svg";
import Lovegif from "./assets/GifData/main_temp.gif";
import heartGif from "./assets/GifData/happy.gif";
import heartHoverGif from "./assets/GifData/heart.gif";
import sadGif from "./assets/GifData/sad.gif";
import WordMarquee from "./MarqueeProposal.jsx";
import purposerose from "./assets/GifData/RoseCute.gif";
import swalbg from "./assets/Lovingbg2_main.jpg";
import loveu from "./assets/GifData/cutieSwal4.gif";

// Yes GIFs
import peachCatLift from "./assets/GifData/Peach Cat Peach GIF – Peach Cat Peach Goma – discover and share GIFs.gif";
import catPlayfulHug from "./assets/GifData/download (3).gif";
import catWavePair from "./assets/GifData/download.jpg";
import yesgif0 from "./assets/GifData/Yes/lovecutie0.gif";
import yesgif1 from "./assets/GifData/Yes/love2.gif";
import yesgif2 from "./assets/GifData/Yes/love3.gif";
import yesgif3 from "./assets/GifData/Yes/love1.gif";
import yesgif4 from "./assets/GifData/Yes/lovecutie1.gif";
import yesgif5 from "./assets/GifData/Yes/lovecutie5.gif";
import yesgif6 from "./assets/GifData/Yes/lovecutie7.gif";
import yesgif7 from "./assets/GifData/Yes/lovecutie8.gif";
import yesgif8 from "./assets/GifData/Yes/lovecutie3.gif";
import yesgif9 from "./assets/GifData/Yes/lovecutie9.gif";
import yesgif10 from "./assets/GifData/Yes/lovecutie6.gif";
import yesgif11 from "./assets/GifData/Yes/lovecutie4.gif";
import yesgif12 from "./assets/GifData/Yes/lovecutie2.gif";

// No GIFs
import catComfort from "./assets/GifData/download (2).gif";
import catMissYou from "./assets/GifData/download (4).gif";
import nogif0 from "./assets/GifData/No/breakRej0.gif";
import nogif0_1 from "./assets/GifData/No/breakRej0_1.gif";
import nogif1 from "./assets/GifData/No/breakRej1.gif";
import nogif2 from "./assets/GifData/No/breakRej2.gif";
import nogif3 from "./assets/GifData/No/breakRej3.gif";
import nogif4 from "./assets/GifData/No/breakRej4.gif";
import nogif5 from "./assets/GifData/No/breakRej5.gif";
import nogif6 from "./assets/GifData/No/breakRej6.gif";
import nogif7 from "./assets/GifData/No/RejectNo.gif";
import nogif8 from "./assets/GifData/No/breakRej7.gif";

// Yes Music
import yesmusic1 from "./assets/AudioTracks/Love_LoveMeLikeYouDo.mp3";
import yesmusic2 from "./assets/AudioTracks/Love_EDPerfect.mp3";
import yesmusic3 from "./assets/AudioTracks/Love_Nadaaniyan.mp3";
import yesmusic4 from "./assets/AudioTracks/Love_JoTumMereHo.mp3";
import yesmusic5 from "./assets/AudioTracks/Love_UntilIFoundYou.mp3";
import yesmusic6 from "./assets/AudioTracks/Love_TheWalters.mp3";

// No Music
import nomusic1 from "./assets/AudioTracks/Rejection_StereoHearts.mp3";
import nomusic2 from "./assets/AudioTracks/Rejection_SomewhereOnlyWeKnow.mp3";
import nomusic3 from "./assets/AudioTracks/Rejection_MaryOnACross.mp3";

const YES_GIFS = [
  peachCatLift,
  catPlayfulHug,
  catWavePair,
  yesgif0,
  yesgif1,
  yesgif2,
  yesgif3,
  yesgif4,
  yesgif5,
  yesgif6,
  yesgif7,
  yesgif8,
  yesgif9,
  yesgif10,
  yesgif11,
  yesgif12,
];

const NO_GIFS = [
  catComfort,
  catMissYou,
  nogif0,
  nogif0_1,
  nogif1,
  nogif2,
  nogif3,
  nogif4,
  nogif5,
  nogif6,
  nogif7,
  nogif8,
];

const YES_MUSIC = [
  { src: yesmusic1, title: "Love Me Like You Do" },
  { src: yesmusic3, title: "Nadaaniyan" },
  { src: yesmusic4, title: "Jo Tum Mere Ho" },
  { src: yesmusic2, title: "Perfect" },
  { src: yesmusic5, title: "Until I Found You" },
  { src: yesmusic6, title: "I Love You So" },
];

const NO_MUSIC = [
  { src: nomusic1, title: "Stereo Hearts" },
  { src: nomusic2, title: "Somewhere Only We Know" },
  { src: nomusic3, title: "Mary On A Cross" },
];

const NO_PHRASES = [
  "Not yet",
  "Are you sure?",
  "Wait… won’t you hear me out? 😊",
  "Give me one little chance? ✨",
  "I put something special after Yes! 💌",
  "Just tap Yes and see why 😊",
  "Think about it once more! 💭",
  "What if we actually click? ✨",
  "Still shy? That’s kinda cute 💕",
  "You haven’t heard my worst joke yet 😅",
  "One chance won’t hurt, I promise!",
  "Wait… really no? 🥺",
  "Even a tiny maybe?",
  "My courage took all day for this! 😅",
  "Pretty please, give us a shot? 🌸",
  "I wrote something from my heart inside 💌",
  "What if I bring your favorite snack? 🍫",
  "Still thinking? Take your time 💕",
  "My heart’s kinda rooting for us ❤️",
  "Don’t leave me hanging like that! 😬",
  "Just tap Yes and read what I wrote ✨",
  "I’m smiling just waiting on you 🥰",
  "One little Yes starts something real 💖",
  "I really hope you’ll pick me 🌟",
  "Okay, final plea… choose me? 🥺💕",
];

const CELEBRATION_HEARTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.2 + (i % 3) * 2) % 96 + 2}%`,
  duration: `${4.5 + (i % 5) * 1.1}s`,
  delay: `${(i % 6) * 0.65}s`,
  size: `${24 + (i % 4) * 6}px`,
  symbol: i % 4 === 0 ? "💖" : i % 3 === 0 ? "🤍" : i % 2 === 0 ? "❤️" : "✨",
}));

const BURST_SYMBOLS = ["💖", "✨", "💕", "🤍", "❤️", "💘"];
const POSITIVE_BURST_SYMBOLS = ["💖", "💕", "🥰", "✨", "💘", "🌹"];
const NEGATIVE_BURST_SYMBOLS = ["🥺", "💔", "😢", "😿", "🥀", "💭"];

const ACCEPTED_STEPS = [
  { id: 0, label: "01 / Yes!", navLabel: "Celebration" },
  { id: 1, label: "02 / Letter", navLabel: "Love Letter" },
  { id: 2, label: "03 / Reasons", navLabel: "6 Reasons" },
  { id: 3, label: "04 / Plans", navLabel: "First Plans" },
];

const PROPOSAL_REASONS = [
  "Your presence alone brightens an entire room the second you walk in.",
  "That effortless smile of yours that stays in my mind long after the day ends.",
  "Your calm, genuine warmth-you don’t even try, yet you outshine everyone.",
  "The way you make even an ordinary day feel worth looking forward to.",
  "How just catching a glimpse of you can instantly turn a heavy mood around.",
  "Because you’re rare, thoughtful, and someone I’d truly feel lucky to care for.",
];

const PROPOSAL_PLANS = [
  {
    title: "Coffee & Long Walk",
    desc: "Just the two of us-your favorite drink on me, zero rush, and hours to talk.",
  },
  {
    title: "Quiet Dinner & Honest Talks",
    desc: "Good food, warm laughs, and saying everything face-to-face without rushing.",
  },
  {
    title: "Anything For Your Smile",
    desc: "A movie, cozy drive, or favorite treat-tell me what you love and I’ll make it happen.",
  },
];

const PROPOSAL_LETTER =
  "I can talk to anyone else in the office without a second thought, yet the moment you’re nearby my heart forgets every word. Being shy and introverted, I tried so many times to walk over-stealing quiet glances, holding back my nerves, and thinking of you even long after coming home, picturing how we’d look together. Honestly, seeing you is the only reason I still come to this office; if it wasn’t for you, I would have left this job a long time ago. I’ve liked you since the very first day I saw you, and day by day it’s only grown deeper. Please choose me-from the bottom of my heart, I’ll do everything for you.";

const formatTrackTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const generateRandomPositionWithSpacing = (existingPositions) => {
  const minDistance = 15;
  let position = { top: "50%", left: "50%" };

  for (let attempt = 0; attempt < 30; attempt++) {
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

export default function ProposalPage() {
  const recipientName = useMemo(() => getRecipientName(), []);

  useEffect(() => {
    document.title = recipientName
      ? `${recipientName}, Can I Ask You Something? | PookieTap`
      : "Free Cute Cat Proposal Link With Music | PookieTap";
  }, [recipientName]);

  const [showPreloader, setShowPreloader] = useState(true);
  const [fadePreloader, setFadePreloader] = useState(false);

  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [teasePopupShown, setTeasePopupShown] = useState(false);
  const [yesPopupShown, setYesPopupShown] = useState(false);
  const [currentGifIndex, setCurrentGifIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [shakeNo, setShakeNo] = useState(false);
  const [noDodgeOffset, setNoDodgeOffset] = useState({ x: 0, y: 0 });
  const [floatingGifs, setFloatingGifs] = useState([]);
  const [tapBursts, setTapBursts] = useState([]);
  const [replyCopied, setReplyCopied] = useState(false);

  const [acceptedStep, setAcceptedStep] = useState(0);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [typedLetter, setTypedLetter] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [flippedReasons, setFlippedReasons] = useState(() =>
    Array(6).fill(false)
  );
  const [claimedPlans, setClaimedPlans] = useState(() =>
    PROPOSAL_PLANS.map(() => false)
  );
  const [exportingType, setExportingType] = useState(null);

  const [activePlaylist, setActivePlaylist] = useState(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackTime, setTrackTime] = useState(0);
  const [trackDuration, setTrackDuration] = useState(0);

  const audioRef = useRef(null);
  const isMutedRef = useRef(false);
  const shakeTimerRef = useRef(null);
  const burstTimersRef = useRef([]);
  const copyTimerRef = useRef(null);
  const typeTimerRef = useRef(null);
  const wheelLockRef = useRef(false);
  const stageRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, ignore: false });
  const preloadedGifsRef = useRef(new Set());

  // Responsive size and proportional padding so Yes grows smoothly without overflowing phone or desktop frames
  const yesButtonFontSize = `min(${18 + noCount * 3.5}px, 8.5vw, 44px)`;
  const yesButtonPadding = `min(${10 + noCount * 1.1}px, 2.5vw, 18px) min(${26 + noCount * 2.2}px, 6.5vw, 44px)`;

  // Smooth preloader fade out
  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadePreloader(true), 1200);
    const hideTimer = setTimeout(() => setShowPreloader(false), 1650);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Cleanup audio and timers on unmount
  useEffect(() => {
    const burstTimers = burstTimersRef.current;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (shakeTimerRef.current) {
        clearTimeout(shakeTimerRef.current);
      }
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      if (typeTimerRef.current) {
        clearInterval(typeTimerRef.current);
      }
      burstTimers.forEach((timerId) => clearTimeout(timerId));
    };
  }, []);

  // Keep mute state synced with active audio element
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
    setTrackTime(0);
    setTrackDuration(0);

    const syncDuration = () => {
      if (audioRef.current !== audio) return;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setTrackDuration(audio.duration);
      }
    };

    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    audio.addEventListener("timeupdate", () => {
      if (audioRef.current !== audio) return;
      setTrackTime(audio.currentTime || 0);
      syncDuration();
    });
    audio.addEventListener("play", () => {
      if (audioRef.current === audio) setIsPlaying(true);
    });
    audio.addEventListener("pause", () => {
      if (audioRef.current === audio) setIsPlaying(false);
    });
    audio.addEventListener("ended", () => {
      if (audioRef.current !== audio) return;
      const nextIndex = (index + 1) % playlist.length;
      playTrack(playlist, nextIndex);
    });

    audio.play().catch(() => {
      if (audioRef.current === audio) setIsPlaying(false);
    });
  }, []);

  // Preload upcoming GIFs gently in the background without blocking initial page load
  useEffect(() => {
    const timer = setTimeout(() => {
      const urlsToPreload = accepted
        ? [1, 2].map((offset) => YES_GIFS[(currentGifIndex + offset) % YES_GIFS.length])
        : noCount === 0
        ? [NO_GIFS[0], YES_GIFS[0]]
        : [
            NO_GIFS[noCount % NO_GIFS.length],
            NO_GIFS[(noCount + 1) % NO_GIFS.length],
            YES_GIFS[0],
          ];

      urlsToPreload.forEach((src) => {
        if (!src || preloadedGifsRef.current.has(src)) return;
        preloadedGifsRef.current.add(src);
        const img = new Image();
        img.src = src;
      });
    }, noCount === 0 && !accepted ? 1200 : 150);

    return () => clearTimeout(timer);
  }, [accepted, noCount, currentGifIndex]);

  // Cycle celebration GIFs every 5 seconds when accepted
  useEffect(() => {
    if (!accepted) return;
    const intervalId = setInterval(() => {
      setCurrentGifIndex((prevIndex) => (prevIndex + 1) % YES_GIFS.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, [accepted]);

  // Show milestone popup at 25 "No" clicks
  useEffect(() => {
    if (noCount === 25 && !accepted) {
      const leadIn = recipientName ? `${recipientName}, I` : "I";
      Swal.fire({
        titleText:
          `${leadIn} really wanted to tell you what’s in my heart without rushing you. 🌸 Whenever you’re ready to open the letter I wrote for you inside, just tap Yes-I’m right here. ✨`,
        width: "min(92vw, 760px)",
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
  }, [noCount, accepted, recipientName]);

  // Show celebration popup when accepted
  useEffect(() => {
    if (accepted && !yesPopupShown) {
      const headline = recipientName
        ? `${recipientName}, you just made my whole day!! 💖`
        : "You just made my whole day!! 💖";
      Swal.fire({
        titleText:
          `${headline} Thank you for choosing me and opening your heart to this. I’ll do everything I can to make you glad you picked me!`,
        width: "min(92vw, 740px)",
        padding: "1.75em",
        color: "#9f1239",
        confirmButtonColor: "#ec4899",
        confirmButtonText: "Let’s start our story ✨",
        background: `#fff url(${swalbg})`,
        backdrop: `
          rgba(190, 24, 93, 0.38)
          url(${purposerose})
          right
          no-repeat
        `,
      });
      setYesPopupShown(true);
    }
  }, [accepted, yesPopupShown, recipientName]);

  const spawnFloatingGifs = (sources, prefix) => {
    const srcList = Array.isArray(sources) ? sources : [sources];
    const gifs = [];
    const positions = [];

    for (let i = 0; i < 10; i++) {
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

  const handleNoClick = (event) => {
    spawnBurstFromEvent(event, NEGATIVE_BURST_SYMBOLS);
    const nextCount = noCount + 1;
    setNoCount(nextCount);

    setShakeNo(false);
    requestAnimationFrame(() => setShakeNo(true));
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = setTimeout(() => setShakeNo(false), 400);

    // Start the No playlist only if no track is active; let the song finish or be skipped manually
    if (!audioRef.current) {
      playTrack(NO_MUSIC, 0);
    }
  };

  const handleYesClick = (event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    if (noCount < 4 && !teasePopupShown) {
      setTeasePopupShown(true);
      const teaseIntro = recipientName
        ? `Wait, ${recipientName}-you really clicked Yes that fast?! 🥰✨`
        : "Wait-you really clicked Yes that fast?! 🥰✨";
      Swal.fire({
        titleText:
          `${teaseIntro} My heart is racing right now! I was so nervous to finally send this… tap Yes one more time so I know I’m not dreaming! 💕`,
        width: "min(92vw, 680px)",
        padding: "1.75em",
        color: "#9f1239",
        confirmButtonColor: "#ec4899",
        confirmButtonText: "Okay, tapping again 😊",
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
    setNoDodgeOffset({ x: 0, y: 0 });
    setAccepted(true);
    playTrack(YES_MUSIC, 0);
  };

  const handleNoDodge = () => {
    if (noCount < 12 || accepted) return;
    const maxX = typeof window !== "undefined" && window.innerWidth < 640 ? 64 : 140;
    const x = Math.round((Math.random() - 0.5) * maxX);
    const y = Math.round((Math.random() - 0.5) * 48);
    setNoDodgeOffset({ x, y });
  };

  const spawnBurstAt = (x, y, symbols = BURST_SYMBOLS) => {
    const burstId = `${Date.now()}-${Math.random()}`;
    const particles = Array.from({ length: 8 }, (_, idx) => {
      const angle = (idx / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
      const distance = 38 + Math.random() * 48;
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
  };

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

  const handleBackgroundBurst = (event) => {
    if (
      event.target.closest(
        "button, a, input, [role='button'], .music-dock, .grab-zone, .swal2-container"
      )
    ) {
      return;
    }
    spawnBurstAt(event.clientX, event.clientY, BURST_SYMBOLS);
  };

  const goToAcceptedStep = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(ACCEPTED_STEPS.length - 1, idx));
    setAcceptedStep(clamped);
  }, []);

  // Keyboard & mouse-wheel scrolling between accepted steps
  useEffect(() => {
    if (!accepted || showPreloader) return undefined;

    const onKeyDown = (e) => {
      if (document.querySelector(".swal2-container")) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") {
        goToAcceptedStep(acceptedStep + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        goToAcceptedStep(acceptedStep - 1);
      }
    };

    const onWheel = (e) => {
      if (document.querySelector(".swal2-container")) return;
      if (e.target.closest?.(".bday-letter-paper, .music-dock")) return;
      if (wheelLockRef.current || Math.abs(e.deltaY) < 28) return;

      const activeScene = stageRef.current?.querySelector(".bday-scene.active");
      if (activeScene) {
        const canScrollUp = activeScene.scrollTop > 4;
        const canScrollDown =
          activeScene.scrollTop + activeScene.clientHeight <
          activeScene.scrollHeight - 4;
        if (e.deltaY > 0 && canScrollDown) return;
        if (e.deltaY < 0 && canScrollUp) return;
      }

      wheelLockRef.current = true;
      goToAcceptedStep(acceptedStep + (e.deltaY > 0 ? 1 : -1));
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 750);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [accepted, showPreloader, acceptedStep, goToAcceptedStep]);

  const handleStageTouchStart = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    const ignore = Boolean(
      e.target.closest?.("input, button, a, .music-dock, .bday-letter-paper, .swal2-container")
    );
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, ignore };
  };

  const handleStageTouchEnd = (e) => {
    if (!accepted || touchStartRef.current.ignore) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    // Horizontal swipe always advances; vertical swipe respects inner scene scroll edges
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      goToAcceptedStep(acceptedStep + (dx < 0 ? 1 : -1));
      return;
    }

    if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.25) {
      const activeScene = stageRef.current?.querySelector(".bday-scene.active");
      if (activeScene) {
        const canScrollUp = activeScene.scrollTop > 4;
        const canScrollDown =
          activeScene.scrollTop + activeScene.clientHeight <
          activeScene.scrollHeight - 4;
        if (dy < 0 && canScrollDown) return;
        if (dy > 0 && canScrollUp) return;
      }
      goToAcceptedStep(acceptedStep + (dy < 0 ? 1 : -1));
    }
  };

  const handleToggleEnvelope = () => {
    const nextOpen = !envelopeOpen;
    setEnvelopeOpen(nextOpen);
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);

    if (nextOpen) {
      spawnBurstAt(window.innerWidth / 2, window.innerHeight * 0.45, POSITIVE_BURST_SYMBOLS);
      setTypedLetter("");
      setIsTyping(true);
      let idx = 0;
      typeTimerRef.current = setInterval(() => {
        idx += 1;
        setTypedLetter(PROPOSAL_LETTER.slice(0, idx));
        if (idx >= PROPOSAL_LETTER.length) {
          clearInterval(typeTimerRef.current);
          setIsTyping(false);
        }
      }, 22);
    } else {
      setIsTyping(false);
    }
  };

  const handleSkipTypewriter = () => {
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    setTypedLetter(PROPOSAL_LETTER);
    setIsTyping(false);
  };

  const handleFlipReason = (idx, event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    setFlippedReasons((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleRevealAllReasons = (event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    setFlippedReasons(Array(6).fill(true));
  };

  const handlePickPlan = (idx, event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    setClaimedPlans((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleSaveKeepsake = async (type) => {
    if (exportingType) return;
    setExportingType(type);
    try {
      const { downloadProposalStoryImage, downloadProposalStoryPdf } = await import(
        "./utils/proposalStoryExport.js"
      );
      const payload = {
        to: recipientName || "Gorgeous",
        from: "Anas",
        letter: PROPOSAL_LETTER,
        reasons: PROPOSAL_REASONS,
        flippedReasons,
        plans: PROPOSAL_PLANS.map((plan, idx) => ({
          ...plan,
          picked: Boolean(claimedPlans[idx]),
        })),
        noCount,
        heroImgSrc: currentGifSrc,
      };
      if (type === "pdf") {
        await downloadProposalStoryPdf(payload);
      } else {
        await downloadProposalStoryImage(payload);
      }
    } finally {
      setExportingType(null);
    }
  };

  const pickedPlanTitles = PROPOSAL_PLANS.filter((_, idx) => claimedPlans[idx]).map(
    (plan) => plan.title
  );
  const planSuffix = pickedPlanTitles.length
    ? ` (First plan: ${pickedPlanTitles.join(", ")})`
    : "";
  const sweetReplyText = recipientName
    ? `Hey Anas! It's ${recipientName} - I tapped Yes 💖 Let's talk!${planSuffix}`
    : `Hey Anas! I tapped Yes 💖 Let's talk!${planSuffix}`;
  const replyInstagramUrl = "https://www.instagram.com/direct/inbox/";

  const copySweetReply = async () => {
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(sweetReplyText);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = sweetReplyText;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (!copied) {
      throw new Error("Clipboard unavailable");
    }

    setReplyCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setReplyCopied(false), 3200);
  };

  const handleInstagramReplyClick = async (event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    let copiedOk = false;
    try {
      await copySweetReply();
      copiedOk = true;
    } catch {
      copiedOk = false;
    }

    const canNativeShare =
      typeof navigator !== "undefined" && typeof navigator.share === "function";

    const container = document.createElement("div");
    container.style.textAlign = "center";

    const note = document.createElement("p");
    note.textContent = copiedOk
      ? "Instagram blocks websites from auto-filling DM text, so I copied your message—just tap below, pick who to message, and paste!"
      : "Tap below to open Instagram DMs, pick who to message, and send this reply:";
    note.style.marginBottom = "12px";
    note.style.fontSize = "15px";
    note.style.lineHeight = "1.5";
    note.style.color = "#881337";

    const msgBox = document.createElement("div");
    msgBox.textContent = sweetReplyText;
    msgBox.style.padding = "10px 14px";
    msgBox.style.borderRadius = "14px";
    msgBox.style.background = "#fff1f6";
    msgBox.style.border = "1px solid #fda4af";
    msgBox.style.color = "#4c0519";
    msgBox.style.fontSize = "14px";
    msgBox.style.fontWeight = "600";
    msgBox.style.wordBreak = "break-word";

    container.appendChild(note);
    container.appendChild(msgBox);

    Swal.fire({
      title: copiedOk ? "Copied for Instagram DM! 💌" : "Send on Instagram DM 💌",
      html: container,
      width: "min(92vw, 480px)",
      padding: "1.6em",
      color: "#4c0519",
      background: `#fff url(${swalbg})`,
      showCancelButton: true,
      showDenyButton: canNativeShare,
      confirmButtonText: "Open Instagram DM 💕",
      denyButtonText: "Share via Phone 📲",
      cancelButtonText: "Close",
      confirmButtonColor: "#e11d48",
      denyButtonColor: "#be185d",
      cancelButtonColor: "#9ca3af",
      preConfirm: () => {
        const opened = window.open(replyInstagramUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
          window.location.assign(replyInstagramUrl);
        }
      },
      preDeny: () => {
        if (canNativeShare) {
          navigator.share({ text: sweetReplyText }).catch(() => {});
        }
      },
    });
  };

  const handleCopyReply = async (event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    try {
      await copySweetReply();
    } catch {
      // Fallback: open Instagram DM if clipboard is unavailable
      window.open(replyInstagramUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handlePrevTrack = () => {
    if (!activePlaylist) return;
    const prevIndex = (currentTrackIndex - 1 + activePlaylist.length) % activePlaylist.length;
    playTrack(activePlaylist, prevIndex);
  };

  const handleNextTrack = () => {
    if (!activePlaylist) return;
    const nextIndex = (currentTrackIndex + 1) % activePlaylist.length;
    playTrack(activePlaylist, nextIndex);
  };

  const handleSeekTrack = (event) => {
    const nextTime = Number(event.target.value);
    if (!audioRef.current || !Number.isFinite(nextTime)) return;
    audioRef.current.currentTime = nextTime;
    setTrackTime(nextTime);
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
    setTrackTime(0);
    setTrackDuration(0);
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    setAcceptedStep(0);
    setEnvelopeOpen(false);
    setTypedLetter("");
    setIsTyping(false);
    setFlippedReasons(Array(6).fill(false));
    setClaimedPlans(PROPOSAL_PLANS.map(() => false));
    setExportingType(null);
    setNoCount(0);
    setAccepted(false);
    setTeasePopupShown(false);
    setYesPopupShown(false);
    setCurrentGifIndex(0);
    setFloatingGifs([]);
    setNoDodgeOffset({ x: 0, y: 0 });
    setReplyCopied(false);
  };

  const skipPreloader = () => {
    setFadePreloader(true);
    setTimeout(() => setShowPreloader(false), 300);
  };

  const currentGifSrc = accepted
    ? YES_GIFS[currentGifIndex]
    : noCount >= 1
    ? NO_GIFS[(noCount - 1) % NO_GIFS.length]
    : Lovegif;

  const unlockedReasonsCount = flippedReasons.filter(Boolean).length;
  const currentAcceptedStep = ACCEPTED_STEPS[acceptedStep] || ACCEPTED_STEPS[0];

  const noButtonText = NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)];
  const currentTrackTitle = activePlaylist
    ? activePlaylist[currentTrackIndex]?.title
    : null;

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
          <Preloader recipientName={recipientName} />
        </div>
      )}

      {accepted && (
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

      {noCount > 16 && noCount < 25 && !accepted && <MouseStealing />}

      <img
        src={accepted ? loveInTheAirSvg : lovesvg}
        className={`fixed animate-pulse top-3 left-3 sm:top-5 sm:left-8 pointer-events-none select-none z-10 opacity-95 ${
          accepted ? "w-16 sm:w-24 md:w-28" : "w-20 sm:w-28 md:w-36"
        }`}
        alt={accepted ? "Love Is In The Air" : "All You Need Is Love"}
      />

      {/* Top-Right Music Player & Accepted Step Pill Bar */}
      <div className="fixed top-3 right-3 sm:top-4 sm:right-6 z-30 flex flex-col md:flex-row-reverse items-end md:items-start gap-1.5 sm:gap-2.5 pointer-events-none max-w-[calc(100vw-5.5rem)]">
        {/* Audio & Playback Control Dock */}
        <div
          className={`music-dock pointer-events-auto flex flex-col gap-1.5 bg-white/85 backdrop-blur-md border border-rose-200 shadow-lg px-2.5 sm:px-3 py-1.5 ${
            activePlaylist
              ? "rounded-2xl w-[min(256px,calc(100vw-5.75rem))] sm:w-[290px] shrink-0"
              : "rounded-full shrink-0"
          }`}
        >
          <div className="flex items-center justify-between gap-1 min-w-0">
            {currentTrackTitle && (
              <div className="flex items-center gap-1.5 pr-1 text-xs text-rose-900 font-medium min-w-0 flex-1">
                <BsMusicNoteBeamed
                  className={`shrink-0 text-rose-600 ${isPlaying ? "animate-pulse" : ""}`}
                />
                <span className="truncate">{currentTrackTitle}</span>
              </div>
            )}

            <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
              {activePlaylist && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    aria-label="Previous song"
                    title="Previous song"
                    className="p-1 sm:p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
                  >
                    <BsSkipBackwardFill size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleTogglePlayPause}
                    aria-label={isPlaying ? "Pause music" : "Play music"}
                    title={isPlaying ? "Pause music" : "Play music"}
                    className="p-1 sm:p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
                  >
                    {isPlaying ? <BsPauseFill size={18} /> : <BsPlayFill size={18} />}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTrack}
                    aria-label="Next song"
                    title="Next song"
                    className="p-1 sm:p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
                  >
                    <BsSkipForwardFill size={16} />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? "Unmute music" : "Mute music"}
                title={isMuted ? "Unmute music" : "Mute music"}
                className="p-1 sm:p-1.5 rounded-full text-zinc-800 hover:bg-rose-100 transition-colors"
              >
                {isMuted ? (
                  <BsVolumeMuteFill size={18} />
                ) : (
                  <BsVolumeUpFill size={18} />
                )}
              </button>

              {accepted && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Replay proposal"
                  title="Replay proposal"
                  className="p-1 sm:p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
                >
                  <BsArrowCounterclockwise size={16} />
                </button>
              )}
            </div>
          </div>

          {activePlaylist && (
            <div className="flex items-center gap-2 px-0.5 pb-0.5 min-w-0">
              <span className="text-xs font-semibold tabular-nums text-rose-900 w-9 shrink-0">
                {formatTrackTime(trackTime)}
              </span>
              <input
                type="range"
                min={0}
                max={trackDuration > 0 ? trackDuration : 1}
                step={0.1}
                value={trackDuration > 0 ? Math.min(trackTime, trackDuration) : 0}
                onChange={handleSeekTrack}
                aria-label="Seek song playback time"
                className="flex-1 min-w-0 h-1.5 rounded-full accent-rose-600 cursor-pointer bg-rose-200/80"
              />
              <span className="text-xs font-semibold tabular-nums text-rose-800 w-9 shrink-0 text-right">
                {formatTrackTime(trackDuration)}
              </span>
            </div>
          )}
        </div>

        {accepted && (
          <div className="pointer-events-auto flex items-center gap-1.5 bg-white/85 backdrop-blur-md border border-rose-200 shadow-md rounded-full px-3 py-1 shrink-0">
            <button
              type="button"
              disabled={acceptedStep === 0}
              onClick={() => goToAcceptedStep(acceptedStep - 1)}
              aria-label="Previous step"
              className="p-1 rounded-full text-rose-700 hover:bg-rose-100 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <BsChevronLeft size={14} />
            </button>
            <span className="text-xs sm:text-sm font-semibold text-rose-950 px-1 whitespace-nowrap">
              {currentAcceptedStep.label}
            </span>
            <button
              type="button"
              disabled={acceptedStep === ACCEPTED_STEPS.length - 1}
              onClick={() => goToAcceptedStep(acceptedStep + 1)}
              aria-label="Next step"
              className="p-1 rounded-full text-rose-700 hover:bg-rose-100 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <BsChevronRight size={14} />
            </button>
          </div>
        )}
      </div>

      {accepted && (
        <nav
          aria-label="Proposal celebration steps"
          className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2.5"
        >
          {ACCEPTED_STEPS.map((step) => (
            <button
              key={step.id}
              type="button"
              onClick={() => goToAcceptedStep(step.id)}
              aria-label={`Go to ${step.navLabel}`}
              title={step.navLabel}
              className={`bday-nav-dot ${acceptedStep === step.id ? "active" : ""}`}
            />
          ))}
        </nav>
      )}

      {!accepted && floatingGifs.length > 0 && (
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
        ref={stageRef}
        onClick={handleBackgroundBurst}
        onTouchStart={handleStageTouchStart}
        onTouchEnd={handleStageTouchEnd}
        className={`relative z-10 w-full max-w-full text-zinc-900 selection:bg-rose-600 selection:text-white ${
          accepted
            ? "bday-stage h-[100dvh] overflow-hidden"
            : "min-h-[100dvh] overflow-x-hidden flex flex-col items-center justify-center px-4 pt-28 pb-16 sm:pt-24 sm:pb-14"
        }`}
      >
        {accepted ? (
          <>
            {/* STEP 1: CELEBRATION + SCROLLING NOTES MARQUEE */}
            <section
              className={`bday-scene text-center px-3 sm:px-4 pt-32 pb-16 sm:pt-24 sm:pb-14 ${
                acceptedStep === 0 ? "active" : "before"
              }`}
            >
              <div className="max-w-3xl mx-auto my-auto w-full flex flex-col items-center">
                <img
                  className="bday-stagger bday-stagger-1 w-32 h-32 sm:w-44 sm:h-44 md:w-[190px] md:h-[190px] shrink-0 object-cover object-center rounded-2xl"
                  width={190}
                  height={190}
                  fetchPriority="high"
                  decoding="async"
                  src={currentGifSrc}
                  alt="Happy Valentine celebration"
                />
                <h1
                  className="bday-stagger bday-stagger-1 text-3xl sm:text-5xl md:text-[52px] leading-tight font-bold mt-3 mb-1 text-rose-950 drop-shadow-[0_2px_12px_rgba(255,224,238,0.9)] max-w-full break-words"
                  style={{ fontFamily: "Charm, serif" }}
                >
                  {recipientName ? `You Chose Me, ${recipientName}!! 💖` : "You Chose Me!! 💖"}
                </h1>
                <p
                  className="bday-stagger bday-stagger-2 text-xl sm:text-3xl font-medium text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] px-2 max-w-full"
                  style={{ fontFamily: "Beau Rivage, serif" }}
                >
                  Thank you for choosing me - I’ll do everything to make you smile.
                </p>

                <div className="bday-stagger bday-stagger-2 w-full flex justify-center">
                  <WordMarquee />
                </div>

                <div className="bday-stagger bday-stagger-3 mt-4 flex flex-wrap items-center justify-center gap-2.5 px-2 max-w-full">
                  <button
                    type="button"
                    onClick={() => goToAcceptedStep(1)}
                    className="btn-gold-shimmer inline-flex items-center gap-2 text-white font-semibold rounded-full px-6 py-2.5 text-sm sm:text-base shadow-lg"
                  >
                    <span>Open My Letter 💌</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleInstagramReplyClick}
                    className="inline-flex items-center justify-center bg-white/85 hover:bg-white text-rose-900 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md px-5 py-2.5 text-sm sm:text-base shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    Message me back 💕
                  </button>
                </div>
                <p className="bday-stagger bday-stagger-4 mt-3 text-sm sm:text-base text-rose-950 font-semibold">
                  Scroll or swipe through the 4 chapters ✨
                </p>
              </div>
            </section>

            {/* STEP 2: WAX-SEAL LETTER */}
            <section
              className={`bday-scene bday-scene-curtain text-center px-3 sm:px-4 pt-32 pb-16 sm:pt-24 sm:pb-14 ${
                acceptedStep === 1 ? "active" : acceptedStep > 1 ? "before" : "after"
              }`}
            >
              <div className="max-w-3xl mx-auto my-auto w-full flex flex-col items-center">
                <p className="bday-stagger bday-stagger-1 text-xs sm:text-sm uppercase tracking-[0.22em] font-bold text-rose-800 mb-1">
                  Chapter Two
                </p>
                <h2
                  className="bday-stagger bday-stagger-2 text-3xl sm:text-5xl font-bold text-rose-950 mb-1.5 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
                  style={{ fontFamily: "Charm, serif" }}
                >
                  A Note From My Heart
                </h2>
                <p className="bday-stagger bday-stagger-2 text-sm sm:text-base font-medium text-rose-950/90 mb-6 max-w-md px-2">
                  {envelopeOpen
                    ? "Take your time reading every word."
                    : "Tap the wax seal to open what I wrote for you."}
                </p>

                <div className="bday-stagger bday-stagger-3 w-full flex justify-center mb-5">
                  <EnvelopeLetter
                    theme="pink"
                    isOpen={envelopeOpen}
                    onToggle={handleToggleEnvelope}
                    recipientName={recipientName || "Gorgeous"}
                    senderName="Anas"
                    displayedText={typedLetter || PROPOSAL_LETTER}
                    isTyping={isTyping}
                    onSkipTypewriter={handleSkipTypewriter}
                  />
                </div>

                <div className="bday-stagger bday-stagger-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => goToAcceptedStep(2)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full border border-rose-200/60 px-6 py-3 text-sm sm:text-base shadow-lg hover:scale-105 active:scale-95 transition-all"
                  >
                    <span>6 Reasons You Stand Out</span>
                    <BsHeartFill size={14} />
                  </button>
                </div>
              </div>
            </section>

            {/* STEP 3: 6 INTERACTIVE FLIP CARDS */}
            <section
              className={`bday-scene text-center px-3 sm:px-4 pt-32 pb-16 sm:pt-24 sm:pb-14 ${
                acceptedStep === 2 ? "active" : acceptedStep > 2 ? "before" : "after"
              }`}
            >
              <div className="max-w-3xl mx-auto my-auto w-full flex flex-col items-center">
                <p className="bday-stagger bday-stagger-1 text-xs sm:text-sm uppercase tracking-[0.22em] font-bold text-rose-800 mb-1">
                  Chapter Three
                </p>
                <h2
                  className="bday-stagger bday-stagger-2 text-3xl sm:text-5xl font-bold text-rose-950 mb-2 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
                  style={{ fontFamily: "Charm, serif" }}
                >
                  Why I Hoped You’d Say Yes
                </h2>

                <div className="bday-stagger bday-stagger-2 flex flex-wrap items-center justify-center gap-2.5 mb-5">
                  <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-white/85 text-rose-950 border border-rose-200 shadow-sm">
                    {unlockedReasonsCount} / 6 notes unlocked
                  </span>
                  <button
                    type="button"
                    onClick={handleRevealAllReasons}
                    className="px-4 py-1.5 rounded-full text-sm font-semibold bg-white/95 hover:bg-white text-rose-900 border border-rose-300 shadow-sm transition-all"
                  >
                    Reveal All ✨
                  </button>
                </div>

                <div className="bday-stagger bday-stagger-3 w-full grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 mb-6">
                  {PROPOSAL_REASONS.map((reason, idx) => (
                    <div
                      key={idx}
                      role="button"
                      tabIndex={0}
                      onClick={(e) => handleFlipReason(idx, e)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleFlipReason(idx, e);
                        }
                      }}
                      aria-label={`Flip reason card ${idx + 1}`}
                      className={`love-card-wrap ${flippedReasons[idx] ? "flipped" : ""}`}
                    >
                      <div className="love-card-inner">
                        <div className="love-card-face love-card-front">
                          <span
                            className="text-3xl sm:text-4xl font-bold mb-1.5 text-white"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          >
                            0{idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-rose-50">
                            Tap to unlock
                          </span>
                        </div>
                        <div className="love-card-face love-card-back">
                          <span className="text-xs sm:text-sm uppercase tracking-[0.15em] font-bold mb-1.5 text-rose-700">
                            Note 0{idx + 1}
                          </span>
                          <p
                            className="text-[15px] sm:text-[18px] font-semibold leading-snug text-rose-950"
                            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                          >
                            {reason}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bday-stagger bday-stagger-4">
                  <button
                    type="button"
                    onClick={() => goToAcceptedStep(3)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full border border-rose-200/60 px-6 py-3 text-sm sm:text-base shadow-lg hover:scale-105 active:scale-95 transition-all"
                  >
                    <span>Pick Our First Plan ✨</span>
                  </button>
                </div>
              </div>
            </section>

            {/* STEP 4: OUR FIRST PLANS + INSTAGRAM DM FINALE */}
            <section
              className={`bday-scene text-center px-3 sm:px-4 pt-32 pb-16 sm:pt-24 sm:pb-14 ${
                acceptedStep === 3 ? "active" : "after"
              }`}
            >
              <div className="max-w-3xl mx-auto my-auto w-full flex flex-col items-center">
                <p className="bday-stagger bday-stagger-1 text-xs sm:text-sm uppercase tracking-[0.22em] font-bold text-rose-800 mb-1">
                  Final Chapter
                </p>
                <h2
                  className="bday-stagger bday-stagger-2 text-3xl sm:text-5xl font-bold text-rose-950 mb-1.5 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
                  style={{ fontFamily: "Charm, serif" }}
                >
                  Our First Plans Together
                </h2>
                <p className="bday-stagger bday-stagger-2 text-sm sm:text-base font-medium text-rose-950/90 mb-5 max-w-lg px-2">
                  Pick what we should do together first-it gets added automatically when you message me back!
                </p>

                <div className="bday-stagger bday-stagger-3 w-full grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 mb-6">
                  {PROPOSAL_PLANS.map((plan, idx) => {
                    const isPicked = claimedPlans[idx];
                    return (
                      <div
                        key={plan.title}
                        className={`coupon-card p-5 flex flex-col justify-between text-left ${
                          isPicked ? "redeemed" : ""
                        }`}
                      >
                        <div>
                          <span className="text-xs uppercase tracking-[0.16em] font-bold text-rose-700">
                            Plan 0{idx + 1}
                          </span>
                          <h3
                            className="text-lg sm:text-xl mt-1 mb-1.5 leading-snug text-rose-950 font-bold"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          >
                            {plan.title}
                          </h3>
                          <p
                            className="text-base sm:text-[18px] font-semibold leading-snug text-rose-950/90"
                            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                          >
                            {plan.desc}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handlePickPlan(idx, e)}
                          className={`mt-4 w-full py-2.5 rounded-full text-sm font-semibold transition-all ${
                            isPicked
                              ? "bg-rose-100 hover:bg-rose-200/80 text-rose-800"
                              : "bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 text-white shadow-sm hover:brightness-105"
                          }`}
                        >
                          {isPicked ? "Picked 💕 (Tap to change)" : "Pick This Plan ✨"}
                        </button>

                        <div className="coupon-stamp px-3.5 py-1 rounded-full border-2 border-[#e6c38d] bg-rose-600 text-white text-xs uppercase tracking-[0.15em] font-bold shadow-xl whitespace-nowrap">
                          Locked In 💖
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bday-stagger bday-stagger-4 w-full max-w-xl mb-3.5 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-rose-200/90 text-sm sm:text-base text-rose-950 shadow-sm">
                  <span className="font-bold text-rose-800">Message to send: </span>
                  <span className="font-medium break-words">{sweetReplyText}</span>
                </div>

                <div className="bday-stagger bday-stagger-4 flex flex-col items-center gap-2.5 px-2 max-w-full">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleInstagramReplyClick}
                      className="inline-flex items-center justify-center bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full border border-rose-200/60 px-6 py-3 text-base shadow-[0_10px_25px_-5px_rgba(190,18,60,0.5)] hover:scale-105 active:scale-95 transition-all duration-200"
                    >
                      Message me back 💕
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyReply}
                      className="inline-flex items-center justify-center bg-white/90 hover:bg-white text-rose-950 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md px-5 py-3 text-base shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
                    >
                      {replyCopied ? "Copied! Paste in DM 💌" : "Copy sweet reply 💌"}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      disabled={exportingType !== null}
                      onClick={() => handleSaveKeepsake("image")}
                      className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-rose-950 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md px-5 py-2.5 text-sm sm:text-base shadow-sm hover:shadow-md transition-all disabled:opacity-60"
                    >
                      <BsImage size={16} />
                      <span>
                        {exportingType === "image" ? "Saving Image..." : "Save Image"}
                      </span>
                    </button>
                    <button
                      type="button"
                      disabled={exportingType !== null}
                      onClick={() => handleSaveKeepsake("pdf")}
                      className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-rose-950 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md px-5 py-2.5 text-sm sm:text-base shadow-sm hover:shadow-md transition-all disabled:opacity-60"
                    >
                      <BsFileEarmarkPdf size={16} />
                      <span>
                        {exportingType === "pdf" ? "Saving PDF..." : "Save PDF"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <div className="animate-fade-in-up flex flex-col items-center justify-center text-center w-full max-w-3xl mx-auto">
            {noCount > 0 && (
              <span className="mb-2.5 px-4 py-1.5 rounded-full text-sm sm:text-base font-medium bg-rose-100/90 backdrop-blur-sm text-rose-900 border border-rose-300 shadow-sm max-w-full">
                {noCount === 1
                  ? "Taking a second to think ✨"
                  : `${noCount} tries - still hoping you’ll choose me 💕`}
              </span>
            )}

            <img
              className="w-40 h-40 sm:w-48 sm:h-48 md:w-[220px] md:h-[220px] shrink-0 object-cover object-center rounded-2xl"
              width={220}
              height={220}
              fetchPriority="high"
              decoding="async"
              src={currentGifSrc}
              alt="Cute cat animation"
            />

            <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight mt-4 mb-2 px-2 text-center text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] max-w-full break-words">
              {recipientName
                ? `${recipientName}, will you choose me & give us a chance?`
                : "Will you choose me & give us a chance?"}
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-medium mb-5 px-4 text-rose-950 drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)] max-w-xl">
              I’ve been wanting to tell you something from the bottom of my heart ✨
            </p>

            <div
              className={`flex items-center justify-center gap-4 sm:gap-5 w-full px-2 ${
                noCount >= 4 ? "flex-col" : "flex-col sm:flex-row"
              }`}
            >
              <button
                onMouseEnter={() =>
                  spawnFloatingGifs([heartGif, heartHoverGif], "heart")
                }
                onMouseLeave={handleMouseLeave}
                onClick={handleYesClick}
                className="inline-flex items-center justify-center whitespace-nowrap bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold tracking-wide rounded-full border border-rose-200/60 shadow-[0_10px_25px_-5px_rgba(190,18,60,0.55)] hover:shadow-[0_14px_30px_-5px_rgba(190,18,60,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 ease-out leading-none max-w-[90vw]"
                style={{
                  fontSize: yesButtonFontSize,
                  padding: yesButtonPadding,
                }}
              >
                Yes 💕
              </button>
              <div
                className="transition-transform duration-200 ease-out"
                style={{
                  transform: `translate(${noDodgeOffset.x}px, ${noDodgeOffset.y}px)`,
                }}
              >
                <button
                  onMouseEnter={() => {
                    spawnFloatingGifs(sadGif, "sad");
                    handleNoDodge();
                  }}
                  onTouchStart={handleNoDodge}
                  onMouseLeave={handleMouseLeave}
                  onClick={handleNoClick}
                  className={`inline-flex items-center justify-center bg-white/80 hover:bg-white text-rose-900 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md py-2.5 px-6 text-base sm:text-lg shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-200 max-w-[90vw] break-words ${
                    shakeNo ? "animate-shake" : ""
                  }`}
                >
                  {noButtonText}
                </button>
              </div>
            </div>

            {!recipientName && noCount === 0 && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
                <a
                  href="/"
                  className="inline-flex items-center gap-1 rounded-full bg-white/65 hover:bg-white/90 backdrop-blur-md border border-rose-200/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-rose-900 shadow-sm hover:shadow-md transition-all"
                >
                  ← Home
                </a>
                <a
                  href="/hash"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/65 hover:bg-white/90 backdrop-blur-md border border-rose-200/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-rose-900 shadow-sm hover:shadow-md transition-all"
                >
                  <span>Want to send this to your partner, friend, or bestie?</span>
                  <span className="font-semibold text-rose-700 underline decoration-rose-300 underline-offset-2">
                    Create your link ✨
                  </span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* Bottom Credit Badge */}
        <a
          href="https://anasalamportfolio.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-30 bg-white/75 hover:bg-white/95 backdrop-blur-md border border-rose-200 shadow-lg rounded-full px-3.5 py-1.5 text-xs sm:text-sm text-rose-900 font-medium transition-colors"
        >
          Developed by Anas
        </a>
      </main>
    </>
  );
}
