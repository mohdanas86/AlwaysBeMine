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
} from "react-icons/bs";

import Preloader from "./Preloaders/preloader1.jsx";
import MouseStealing from "./MouseStealer.jsx";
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
  "Even for just one chat?",
  "Give me one chance? ✨",
  "Just getting to know me?",
  "I promise I’m worth talking to 😊",
  "Think about it once more! 💭",
  "What if we actually click? ✨",
  "Still shy? That’s kinda cute 💕",
  "You haven’t heard my worst joke yet 😅",
  "One chance won’t hurt, I promise!",
  "Wait… really no? 🥺",
  "Even a tiny maybe?",
  "My courage took all day for this! 😅",
  "Pretty please, give us a shot? 🌸",
  "I’ll always be honest & respectful ✨",
  "What if I bring your favorite snack? 🍫",
  "Still thinking? Take your time 💕",
  "My heart’s kinda rooting for us ❤️",
  "Don’t leave me hanging like that! 😬",
  "Just tap Yes and see what happens ✨",
  "I’m smiling just waiting on you 🥰",
  "One little Yes starts something sweet 💖",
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
          `${leadIn} know we’re just starting to talk, and I truly respect whatever you feel. 🌸 I just didn’t want to keep wondering ‘what if’ without telling you how genuine my intentions are. Whenever you’re ready to give me a chance, I’m right here. ✨`,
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
          `${headline} Thank you for choosing me and giving us a chance. I can’t wait to talk, laugh, and get to know the real you!`,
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
        ? `Wait, ${recipientName}—you really clicked Yes that fast?! 🥰✨`
        : "Wait—you really clicked Yes that fast?! 🥰✨";
      Swal.fire({
        titleText:
          `${teaseIntro} My heart is racing right now! I was so nervous to finally talk to you… tap Yes one more time so I know I’m not dreaming! 💕`,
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
    if (event.target.closest("button, a, input, .music-dock, .grab-zone, .swal2-container")) return;
    spawnBurstAt(event.clientX, event.clientY, BURST_SYMBOLS);
  };

  const sweetReplyText = recipientName
    ? `Hey Anas! It's ${recipientName} — I tapped Yes 💖 Let's talk!`
    : "Hey Anas! I tapped Yes 💖 Let's talk!";
  const replyInstagramUrl = "https://www.instagram.com/direct/new/";

  const copySweetReply = async () => {
    await navigator.clipboard.writeText(sweetReplyText);
    setReplyCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setReplyCopied(false), 3000);
  };

  const handleInstagramReplyClick = (event) => {
    spawnBurstFromEvent(event, POSITIVE_BURST_SYMBOLS);
    // Instagram DMs do not support ?text= URL prefill, so copy the message for quick pasting
    copySweetReply().catch(() => {});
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
        className="fixed animate-pulse top-4 left-4 sm:top-8 sm:left-10 w-24 sm:w-32 md:w-40 pointer-events-none select-none z-10 opacity-95"
        alt={accepted ? "Love Is In The Air" : "All You Need Is Love"}
      />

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
        onClick={handleBackgroundBurst}
        className="relative z-10 min-h-[100dvh] w-full max-w-full overflow-x-hidden flex flex-col items-center justify-center px-4 pt-16 pb-32 sm:pt-8 sm:pb-24 selection:bg-rose-600 selection:text-white text-zinc-900"
      >
        {accepted ? (
          <div className="animate-fade-in-up flex flex-col items-center justify-center text-center w-full max-w-3xl mx-auto">
            <img
              className="w-36 h-36 sm:w-48 sm:h-48 md:w-[210px] md:h-[210px] shrink-0 object-cover object-center rounded-2xl"
              width={210}
              height={210}
              fetchPriority="high"
              decoding="async"
              src={currentGifSrc}
              alt="Happy Valentine celebration"
            />
            <h1
              className="text-3xl sm:text-5xl md:text-[52px] leading-tight font-bold mt-3 mb-1.5 text-rose-950 drop-shadow-[0_2px_12px_rgba(255,224,238,0.9)] max-w-full break-words"
              style={{ fontFamily: "Charm, serif" }}
            >
              {recipientName ? `You Chose Me, ${recipientName}!! 💖` : "You Chose Me!! 💖"}
            </h1>
            <p
              className="text-xl sm:text-3xl font-medium text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] px-2 max-w-full"
              style={{ fontFamily: "Beau Rivage, serif" }}
            >
              Thank you for giving me a chance — I promise to make you smile.
            </p>
            <div className="mt-4 mb-1 flex flex-wrap items-center justify-center gap-3 px-2 max-w-full">
              <a
                href={replyInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleInstagramReplyClick}
                className="inline-flex items-center justify-center bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full border border-rose-200/60 px-6 py-2.5 text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(190,18,60,0.5)] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Message me back 💕
              </a>
              <button
                type="button"
                onClick={handleCopyReply}
                className="inline-flex items-center justify-center bg-white/85 hover:bg-white text-rose-900 font-semibold rounded-full border border-rose-300/80 backdrop-blur-md px-5 py-2.5 text-sm sm:text-base shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
              >
                {replyCopied ? "Copied! Paste in DM 💌" : "Copy sweet reply 💌"}
              </button>
            </div>
            <WordMarquee />
          </div>
        ) : (
          <div className="animate-fade-in-up flex flex-col items-center justify-center text-center w-full max-w-3xl mx-auto">
            {noCount > 0 && (
              <span className="mb-2.5 px-3.5 py-1 rounded-full text-xs sm:text-sm bg-rose-100/85 backdrop-blur-sm text-rose-700 border border-rose-300 shadow-sm max-w-full">
                {noCount === 1
                  ? "Taking a second to think ✨"
                  : `${noCount} tries — still hoping you’ll choose me 💕`}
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

            <h1 className="text-2xl sm:text-4xl md:text-5xl leading-tight mt-4 mb-2 px-2 text-center text-rose-950 drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] max-w-full break-words">
              {recipientName
                ? `${recipientName}, would you choose me & give us a chance?`
                : "Would you choose me & give us a chance?"}
            </h1>
            <p className="text-sm sm:text-base md:text-lg mb-4 px-4 text-rose-950/90 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)] max-w-xl">
              I know we’ve just started talking, but talking to you already means so much to me ✨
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

        {/* Credit Badge & Audio Dock */}
        <div
          className={`fixed inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4 z-30 flex ${
            activePlaylist ? "flex-col-reverse sm:flex-row items-stretch sm:items-end" : "flex-row items-center"
          } justify-between gap-2 pointer-events-none max-w-full`}
        >
          <a
            href="https://anasalamportfolio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto self-start shrink-0 bg-white/75 hover:bg-white/95 backdrop-blur-md border border-rose-200 shadow-lg rounded-full px-3.5 py-1.5 text-xs sm:text-sm text-rose-900 font-medium transition-colors"
          >
            Developed by Anas
          </a>

          {/* Audio & Playback Control Dock */}
          <div
            className={`music-dock pointer-events-auto self-end flex flex-col gap-1.5 bg-white/80 backdrop-blur-md border border-rose-200 shadow-lg px-3 py-1.5 ${
              activePlaylist
                ? "rounded-2xl w-[min(290px,calc(100vw-1.5rem))] sm:w-[300px] shrink-0"
                : "rounded-full shrink-0"
            }`}
          >
            <div className="flex items-center justify-between gap-1.5 min-w-0">
              {currentTrackTitle && (
                <div className="flex items-center gap-1.5 pr-1 text-xs text-rose-900 font-medium min-w-0 flex-1">
                  <BsMusicNoteBeamed className={`shrink-0 text-rose-600 ${isPlaying ? "animate-pulse" : ""}`} />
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
                      className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
                    >
                      <BsSkipBackwardFill size={17} />
                    </button>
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
                      <BsSkipForwardFill size={17} />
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
                  {isMuted ? (
                    <BsVolumeMuteFill size={19} />
                  ) : (
                    <BsVolumeUpFill size={19} />
                  )}
                </button>

                {accepted && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Replay proposal"
                    title="Replay proposal"
                    className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
                  >
                    <BsArrowCounterclockwise size={17} />
                  </button>
                )}
              </div>
            </div>

            {activePlaylist && (
              <div className="flex items-center gap-2 px-0.5 pb-0.5 min-w-0">
                <span className="text-[11px] font-medium tabular-nums text-rose-800 w-8 shrink-0">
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
                <span className="text-[11px] font-medium tabular-nums text-rose-700/80 w-8 shrink-0 text-right">
                  {formatTrackTime(trackDuration)}
                </span>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
