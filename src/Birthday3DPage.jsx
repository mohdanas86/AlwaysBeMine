import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BsArrowCounterclockwise,
  BsArrowLeft,
  BsArrowRight,
  BsCheck2,
  BsChevronUp,
  BsDownload,
  BsFileEarmarkImage,
  BsFileEarmarkPdf,
  BsHeartFill,
  BsMicFill,
  BsMusicNoteBeamed,
  BsPauseFill,
  BsPencilSquare,
  BsPlayFill,
  BsShareFill,
  BsSkipForwardFill,
  BsStars,
  BsVolumeMuteFill,
  BsVolumeUpFill,
  BsWhatsapp,
  BsWind,
  BsX,
} from "react-icons/bs";
import Preloader from "./Preloaders/preloader1.jsx";
import AmbientBokehCanvas from "./components/AmbientBokehCanvas.jsx";
import BirthdayCakeSVG from "./components/BirthdayCakeSVG.jsx";
import CustomizeKeepsakeDrawer from "./components/CustomizeKeepsakeDrawer.jsx";
import EnvelopeLetter from "./components/EnvelopeLetter.jsx";
import PolaroidDeck from "./components/PolaroidDeck.jsx";
import { getRecipientName } from "./utils/getRecipientName.js";
import {
  CHAPTER_LIST,
  DEFAULT_POLAROID_PHOTOS,
  KEEPSAKE_PRESETS,
  THEME_OPTIONS,
  decodeLoveShare,
  downloadVibrantKeepsakePng,
  encodeLoveShare,
  serializePhotosForShare,
} from "./utils/birthdayKeepsakeConfig.js";
import {
  downloadFullStoryImage,
  downloadFullStoryPdf,
} from "./utils/birthdayStoryExport.js";
import { MODERN_BIRTHDAY_SONGS } from "./utils/birthdayMedia.js";
import {
  playAllCandlesCelebrateFx,
  playCandleBlowFx,
  playCardFlipChime,
  playChapterGlideFx,
  playEnvelopeOpenFx,
  playGiftOpenChime,
  playLanternLaunchFx,
  playPolaroidSwipe,
  playVoucherRedeemFx,
} from "./utils/birthdayAudioFX.js";
import {
  fireConfettiBurst,
  firePartyCannons,
  fireStardust,
} from "./utils/confettiFX.js";

function computeSharedTime(sinceDateStr) {
  const start = new Date(`${sinceDateStr || "2022-05-14"}T00:00:00`);
  const now = new Date();
  let diff = Number.isNaN(start.getTime()) ? 0 : Math.max(0, now - start);
  const sec = 1000;
  const min = sec * 60;
  const hr = min * 60;
  const day = hr * 24;
  const years = Math.floor(diff / (day * 365.25));
  diff -= years * day * 365.25;
  const days = Math.floor(diff / day);
  diff -= days * day;
  const hrs = Math.floor(diff / hr);
  diff -= hrs * hr;
  const mins = Math.floor(diff / min);
  diff -= mins * min;
  const secs = Math.floor(diff / sec);

  return {
    years,
    days,
    hrs: String(hrs).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
    secs: String(secs).padStart(2, "0"),
  };
}

export default function Birthday3DPage() {
  const urlRecipient = useMemo(() => getRecipientName(), []);
  const urlHydrated = useMemo(
    () =>
      typeof window !== "undefined" ? decodeLoveShare(window.location.hash) : null,
    []
  );
  const urlThemeParam = useMemo(() => {
    if (typeof window === "undefined") return null;
    const val = new URLSearchParams(window.location.search)
      .get("theme")
      ?.toLowerCase();
    return val === "midnight" ? "midnight" : val === "pink" ? "pink" : null;
  }, []);

  // Theme & keepsake state
  const [theme, setTheme] = useState(
    () => urlHydrated?.theme || urlThemeParam || "pink"
  );
  const [toName, setToName] = useState(
    () => urlHydrated?.to || urlRecipient || ""
  );
  const [fromName, setFromName] = useState(() => urlHydrated?.from || "Anas");
  const [showSince, setShowSince] = useState(() =>
    typeof urlHydrated?.showSince === "boolean" ? urlHydrated.showSince : true
  );
  const [sinceDate, setSinceDate] = useState(
    () => urlHydrated?.sinceDate || "2022-05-14"
  );
  const [letter, setLetter] = useState(
    () => urlHydrated?.letter || KEEPSAKE_PRESETS.wife.letter
  );
  const [reasons, setReasons] = useState(
    () => urlHydrated?.reasons || [...KEEPSAKE_PRESETS.wife.reasons]
  );
  const [flippedReasons, setFlippedReasons] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);
  const [photos, setPhotos] = useState(
    () => urlHydrated?.photos || DEFAULT_POLAROID_PHOTOS
  );
  const [coupons, setCoupons] = useState(
    () =>
      urlHydrated?.coupons ||
      KEEPSAKE_PRESETS.wife.coupons.map((c) => ({ ...c, redeemed: false }))
  );

  // Story stage & UI state
  const [showPreloader, setShowPreloader] = useState(true);
  const [fadePreloader, setFadePreloader] = useState(false);
  const [memoriesReady, setMemoriesReady] = useState(false);
  const [scene, setScene] = useState(0);
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Envelope & typewriter
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [typedLetter, setTypedLetter] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // 5-candle SVG cake, mic blow & sky lanterns
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [micActive, setMicActive] = useState(false);
  const [wishText, setWishText] = useState("");
  const [releasedWishes, setReleasedWishes] = useState([]);
  const [exportingType, setExportingType] = useState(null);

  // Counter, sound & music
  const [sharedTime, setSharedTime] = useState(() =>
    computeSharedTime(urlHydrated?.sinceDate || "2022-05-14")
  );
  const [toastMsg, setToastMsg] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(() =>
    typeof urlHydrated?.songIdx === "number"
      ? urlHydrated.songIdx % MODERN_BIRTHDAY_SONGS.length
      : 0
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [songMenuOpen, setSongMenuOpen] = useState(false);

  const lanternsRef = useRef([]);
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const soundEnabledRef = useRef(true);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const trackIndexRef = useRef(currentTrackIndex);
  trackIndexRef.current = currentTrackIndex;
  const toastTimerRef = useRef(null);
  const typeTimerRef = useRef(null);
  const partyTimerRef = useRef(null);
  const blowTimersRef = useRef([]);
  const wheelLockRef = useRef(false);
  const micStreamRef = useRef(null);
  const micCtxRef = useRef(null);
  const micRafRef = useRef(null);
  const prevAllCandlesOutRef = useRef(false);

  const isMidnight = theme === "midnight";
  const displayName = toName || "Anas";
  const allCandlesOut = candles.every((lit) => !lit);

  useEffect(() => {
    document.title = toName
      ? `Happy Birthday ${toName} | PookieTap Keepsake`
      : "Interactive Birthday Surprise Link and Keepsake | PookieTap";
  }, [toName]);

  useEffect(() => {
    const t1 = setTimeout(() => setFadePreloader(true), 550);
    const t2 = setTimeout(() => setShowPreloader(false), 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Defer downloading large Polaroid GIFs until the visitor leaves Chapter 1
  useEffect(() => {
    if (!memoriesReady && (scene >= 1 || drawerOpen || lightboxIdx !== null)) {
      setMemoriesReady(true);
    }
  }, [memoriesReady, scene, drawerOpen, lightboxIdx]);

  // Live "Time We've Shared" counter ticking every second while visible on Chapter 1
  useEffect(() => {
    setSharedTime(computeSharedTime(sinceDate));
    if (!showSince || scene !== 0) return undefined;
    const timer = setInterval(() => {
      setSharedTime(computeSharedTime(sinceDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [showSince, sinceDate, scene]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    if (audioRef.current) {
      audioRef.current.muted = !soundEnabled;
    }
  }, [soundEnabled]);

  const stopMic = useCallback(() => {
    if (micRafRef.current) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (micCtxRef.current) {
      micCtxRef.current.close().catch(() => {});
      micCtxRef.current = null;
    }
    setMicActive(false);
  }, []);

  const clearBlowTimers = useCallback(() => {
    blowTimersRef.current.forEach((id) => clearTimeout(id));
    blowTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (typeTimerRef.current) clearInterval(typeTimerRef.current);
      if (partyTimerRef.current) clearTimeout(partyTimerRef.current);
      clearBlowTimers();
      stopMic();
    };
  }, [stopMic, clearBlowTimers]);

  // Fire celebration FX exactly once when the 5th candle goes out
  useEffect(() => {
    if (allCandlesOut && !prevAllCandlesOutRef.current) {
      prevAllCandlesOutRef.current = true;
      stopMic();
      playAllCandlesCelebrateFx(soundEnabledRef.current);
      fireConfettiBurst(
        window.innerWidth / 2,
        window.innerHeight * 0.45,
        95,
        themeRef.current
      );
      fireStardust(
        window.innerWidth / 2,
        window.innerHeight * 0.42,
        45,
        themeRef.current
      );
    } else if (!allCandlesOut) {
      prevAllCandlesOutRef.current = false;
    }
  }, [allCandlesOut, stopMic]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2600);
  }, []);

  const playMusicTrack = useCallback((idx) => {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    const track = MODERN_BIRTHDAY_SONGS[idx];
    if (!track) return;

    const audio = new Audio(track.src);
    audio.muted = !soundEnabledRef.current;
    audio.volume = 0.05;
    audioRef.current = audio;
    setCurrentTrackIndex(idx);

    audio.addEventListener("play", () => {
      if (audioRef.current !== audio) return;
      setIsPlaying(true);
      if (fadeTimerRef.current) {
        clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      let vol = audio.volume;
      fadeTimerRef.current = setInterval(() => {
        if (audioRef.current !== audio) {
          clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
          return;
        }
        vol = Math.min(0.72, vol + 0.06);
        audio.volume = vol;
        if (vol >= 0.72) {
          clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
      }, 45);
    });
    audio.addEventListener("pause", () => {
      if (audioRef.current !== audio) return;
      setIsPlaying(false);
    });
    audio.addEventListener("ended", () => {
      if (audioRef.current !== audio) return;
      playMusicTrack((idx + 1) % MODERN_BIRTHDAY_SONGS.length);
    });

    audio.play().catch(() => {
      if (audioRef.current === audio) setIsPlaying(false);
    });
  }, []);

  const goToScene = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(5, idx));
      if (clamped === scene) return;
      if (scene === 4) stopMic();
      if (partyTimerRef.current) {
        clearTimeout(partyTimerRef.current);
        partyTimerRef.current = null;
      }
      setScene(clamped);
      playChapterGlideFx(soundEnabledRef.current);
      if (clamped === 5) {
        partyTimerRef.current = setTimeout(() => {
          partyTimerRef.current = null;
          firePartyCannons(themeRef.current);
        }, 340);
      }
    },
    [scene, stopMic]
  );

  // Keyboard & mouse-wheel navigation matching Bday.html
  useEffect(() => {
    const onKeyDown = (e) => {
      if (drawerOpen || lightboxIdx !== null) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        goToScene(scene + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        goToScene(scene - 1);
      }
    };

    const onWheel = (e) => {
      if (drawerOpen || lightboxIdx !== null) return;
      if (wheelLockRef.current || Math.abs(e.deltaY) < 28) return;
      wheelLockRef.current = true;
      if (e.deltaY > 0) goToScene(scene + 1);
      else goToScene(scene - 1);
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
  }, [scene, drawerOpen, lightboxIdx, goToScene]);

  const handleOpenGift = () => {
    playGiftOpenChime(soundEnabled);
    if (!audioRef.current) playMusicTrack(trackIndexRef.current);
    goToScene(1);
  };

  const handleFlipReason = (idx, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setFlippedReasons((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      if (next[idx]) {
        fireStardust(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          26,
          theme
        );
        playCardFlipChime(soundEnabled);
      }
      return next;
    });
  };

  const handleRevealAllReasons = () => {
    setFlippedReasons([true, true, true, true, true, true]);
    playGiftOpenChime(soundEnabled);
    fireStardust(window.innerWidth / 2, window.innerHeight * 0.5, 55, theme);
  };

  const handleToggleEnvelope = () => {
    const nextOpen = !envelopeOpen;
    setEnvelopeOpen(nextOpen);
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);

    if (nextOpen) {
      playEnvelopeOpenFx(soundEnabled);
      fireStardust(window.innerWidth / 2, window.innerHeight * 0.5, 32, theme);
      setTypedLetter("");
      setIsTyping(true);
      let idx = 0;
      typeTimerRef.current = setInterval(() => {
        idx += 1;
        setTypedLetter(letter.slice(0, idx));
        if (idx >= letter.length) {
          clearInterval(typeTimerRef.current);
          setIsTyping(false);
        }
      }, 24);
    } else {
      setIsTyping(false);
      playChapterGlideFx(soundEnabled);
    }
  };

  const handleSkipTypewriter = () => {
    if (typeTimerRef.current) clearInterval(typeTimerRef.current);
    setTypedLetter(letter);
    setIsTyping(false);
  };

  const handleToggleCandle = useCallback((idx) => {
    setCandles((prev) => {
      if (!prev[idx]) return prev;
      const next = [...prev];
      next[idx] = false;
      playCandleBlowFx(idx, soundEnabledRef.current);
      return next;
    });
  }, []);

  // Staggered candle blowout (110ms per candle matching Bday.html)
  const handleBlowAllCandles = useCallback(() => {
    stopMic();
    clearBlowTimers();
    candles.forEach((lit, idx) => {
      if (!lit) return;
      const id = setTimeout(() => {
        setCandles((prev) => {
          if (!prev[idx]) return prev;
          const next = [...prev];
          next[idx] = false;
          playCandleBlowFx(idx, soundEnabledRef.current);
          return next;
        });
      }, idx * 110);
      blowTimersRef.current.push(id);
    });
  }, [candles, stopMic, clearBlowTimers]);

  const handleStartMicBlow = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Mic not supported — tap the button to blow!");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      micCtxRef.current = ctx;
      if (ctx.state === "suspended") await ctx.resume();

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const checkBlow = () => {
        if (!micStreamRef.current) return;
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
        if (avg > 48) {
          handleBlowAllCandles();
          return;
        }
        micRafRef.current = requestAnimationFrame(checkBlow);
      };
      micRafRef.current = requestAnimationFrame(checkBlow);
    } catch {
      stopMic();
      showToast("Mic permission denied — tap to blow out!");
    }
  };

  const handleReleaseLantern = () => {
    const wish = wishText.trim() || "Forever & always";
    setWishText("");
    setReleasedWishes((prev) => [...prev, wish]);
    lanternsRef.current.push({
      x: window.innerWidth * (0.28 + Math.random() * 0.44),
      y: window.innerHeight - 40,
      vy: 1.05 + Math.random() * 0.45,
      t: Math.random() * 6,
      life: 1,
      wish,
    });
    playLanternLaunchFx(soundEnabled);
    showToast("Your wish is floating into the night sky");
  };

  const handleDownloadFullStory = async (format) => {
    if (exportingType) return;
    setExportingType(format);
    const payload = {
      theme,
      to: displayName,
      from: fromName,
      showSince,
      sinceDate,
      sharedTime: computeSharedTime(sinceDate),
      reasons,
      flippedReasons,
      photos,
      letter,
      candles,
      releasedWishes,
      coupons,
    };
    try {
      if (format === "pdf") {
        await downloadFullStoryPdf(payload);
        showToast("Your full story PDF is saved!");
      } else {
        await downloadFullStoryImage(payload);
        showToast("Your full story image is saved!");
      }
    } finally {
      setExportingType(null);
    }
  };

  const handleRedeemCoupon = (idx, e) => {
    if (coupons[idx]?.redeemed) return;
    setCoupons((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, redeemed: true } : c))
    );
    playVoucherRedeemFx(soundEnabled);
    fireStardust(e.clientX, e.clientY, 36, theme);
    showToast("Voucher redeemed with love!");
  };

  const handleShareLink = async (overrideConfig = null) => {
    const source = overrideConfig || {
      theme,
      songIdx: currentTrackIndex,
      to: toName || "Maya",
      from: fromName || "Anas",
      showSince,
      sinceDate,
      letter,
      reasons,
      photos,
      coupons,
    };
    const encoded = encodeLoveShare({
      theme: source.theme || theme,
      songIdx: typeof source.songIdx === "number" ? source.songIdx : currentTrackIndex,
      to: source.to,
      from: source.from,
      showSince: source.showSince,
      sinceDate: source.sinceDate,
      letter: source.letter,
      reasons: source.reasons,
      photos: serializePhotosForShare(source.photos || photos),
      coupons: source.coupons.map((c) => ({ t: c.title, d: c.desc })),
    });
    const url = `${window.location.origin}${window.location.pathname}#love=${encoded}`;
    window.history.replaceState(null, "", `#love=${encoded}`);
    try {
      await navigator.clipboard.writeText(url);
      showToast("Shareable link copied!");
    } catch {
      showToast("Link saved in address bar!");
    }
  };

  const handleSaveCustomize = (cleaned, andShare = false) => {
    setToName(cleaned.to);
    setFromName(cleaned.from);
    setShowSince(cleaned.showSince);
    setSinceDate(cleaned.sinceDate);
    setLetter(cleaned.letter);
    setTypedLetter(cleaned.letter);
    setReasons(cleaned.reasons);
    setPhotos(cleaned.photos);
    setCoupons(cleaned.coupons);
    setDrawerOpen(false);
    if (andShare) {
      handleShareLink({ ...cleaned, theme });
    } else {
      showToast("Keepsake updated!");
    }
  };

  const handleApplyPreset = (presetId) => {
    const p = KEEPSAKE_PRESETS[presetId];
    if (!p) return;
    setShowSince(p.showSince);
    setLetter(p.letter);
    setTypedLetter(p.letter);
    setReasons([...p.reasons]);
    setCoupons(p.coupons.map((c) => ({ ...c, redeemed: false })));
    showToast(`${p.label} preset loaded!`);
  };

  const handleReplay = () => {
    clearBlowTimers();
    stopMic();
    setFlippedReasons([false, false, false, false, false, false]);
    setCandles([true, true, true, true, true]);
    setReleasedWishes([]);
    setEnvelopeOpen(false);
    setTypedLetter("");
    setIsTyping(false);
    setMemoryIndex(0);
    goToScene(0);
  };

  const handleTogglePlayPause = () => {
    if (!audioRef.current) {
      playMusicTrack(currentTrackIndex);
      return;
    }
    if (audioRef.current.paused) audioRef.current.play().catch(() => {});
    else audioRef.current.pause();
  };

  const unlockedReasonsCount = flippedReasons.filter(Boolean).length;
  const currentChapter = CHAPTER_LIST[scene] || CHAPTER_LIST[0];
  const currentTrack =
    MODERN_BIRTHDAY_SONGS[currentTrackIndex] || MODERN_BIRTHDAY_SONGS[0];
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `Hey ${fromName || "there"}! Just opened my birthday keepsake and my heart is smiling! Thank you!`
  )}`;

  // Dual-theme styling tokens
  const glassPillClass = isMidnight
    ? "bg-[#1a070d]/60 backdrop-blur-md border border-[#e6c38d]/25 text-[#f5e1be] hover:text-[#e6c38d]"
    : "bg-white/80 hover:bg-white backdrop-blur-md border border-rose-200 text-rose-900";
  const headingTextClass = isMidnight
    ? "text-[#fdf6f0]"
    : "text-rose-950 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]";
  const subTextClass = isMidnight ? "text-[#fdf6f0]/75" : "text-rose-900/85";
  const mutedSubClass = isMidnight ? "text-[#fdf6f0]/60" : "text-rose-900/75";
  const eyebrowClass = isMidnight ? "text-[#e6c38d]" : "text-rose-700";
  const primaryBtnClass = isMidnight
    ? "bg-[#e6c38d] hover:bg-[#f5e1be] text-[#0f0408] shadow-lg"
    : "bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white border border-rose-200/60 shadow-[0_10px_25px_-5px_rgba(190,18,60,0.5)]";

  return (
    <div className={isMidnight ? "bday-theme-midnight" : ""}>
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
            recipientName={toName}
            subtitle={
              toName
                ? "holding a birthday note just for your heart..."
                : "Holding a birthday note just for your heart..."
            }
          />
        </div>
      )}

      {/* Midnight Rose Fullscreen Velvet Backdrop + Vignette */}
      {isMidnight && (
        <>
          <div
            aria-hidden="true"
            className={`bday-backdrop-midnight fixed inset-0 w-screen h-screen z-[1] pointer-events-none ${
              allCandlesOut ? "warm-glow" : ""
            }`}
          />
          <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-[3]"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 48%, rgba(10, 2, 5, 0.65) 100%)",
            }}
          />
        </>
      )}

      {/* Ambient Petals, Stardust & Sky Lanterns Canvas */}
      <AmbientBokehCanvas lanternsRef={lanternsRef} theme={theme} />

      {/* Top Navigation Bar — Single Clean Row on All Devices */}
      <header className="fixed top-0 left-0 right-0 z-40 px-2.5 sm:px-8 py-3 sm:py-4 flex flex-nowrap items-center justify-between gap-1.5 sm:gap-2 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 min-w-0">
          <a
            href="/"
            aria-label="Back to Home"
            className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm transition-colors shrink-0 ${glassPillClass}`}
          >
            <BsArrowLeft size={13} />
            <span className="hidden sm:inline">Home</span>
          </a>

          <div
            className={`inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-3.5 py-1.5 rounded-full shadow-sm min-w-0 ${glassPillClass}`}
          >
            <span
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0 ${
                isMidnight
                  ? "bg-[#e6c38d] shadow-[0_0_8px_#e6c38d]"
                  : "bg-rose-600 shadow-[0_0_8px_#e11d48]"
              }`}
            />
            <span className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.22em] font-medium truncate max-w-[105px] sm:max-w-none">
              {currentChapter.label}
            </span>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Mobile 1-Tap Color Schema Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = isMidnight ? "pink" : "midnight";
              setTheme(next);
              showToast(
                next === "midnight" ? "Midnight Rose selected" : "Proposal Pink selected"
              );
            }}
            aria-label="Switch color schema"
            className={`sm:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] font-semibold shadow-sm transition-all ${glassPillClass}`}
          >
            <span
              aria-hidden="true"
              className={`w-2.5 h-2.5 rounded-full border ${
                isMidnight
                  ? "bg-[#2d0b16] border-[#e6c38d]"
                  : "bg-rose-500 border-rose-200"
              }`}
            />
            <span>{isMidnight ? "Midnight" : "Pink"}</span>
          </button>

          {/* Desktop 2-Pill Color Schema Switcher */}
          <div
            role="group"
            aria-label="Color schema selector"
            className={`hidden sm:inline-flex items-center p-0.5 rounded-full shadow-sm ${glassPillClass}`}
          >
            {THEME_OPTIONS.map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setTheme(opt.id);
                    showToast(`${opt.label} selected`);
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    active
                      ? opt.id === "midnight"
                        ? "bg-[#e6c38d] text-[#0f0408]"
                        : "bg-gradient-to-r from-rose-700 to-pink-600 text-white"
                      : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {opt.id === "pink" ? "Pink" : "Midnight"}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? "Mute audio" : "Enable audio"}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-medium shadow-sm transition-all ${glassPillClass}`}
            title="Play / Mute melody & chimes"
          >
            {soundEnabled ? (
              <BsVolumeUpFill
                size={14}
                className={isMidnight ? "text-[#e6c38d]" : "text-rose-600"}
              />
            ) : (
              <BsVolumeMuteFill size={14} className="opacity-60" />
            )}
            <span className="hidden md:inline">
              {soundEnabled ? "Sound On" : "Muted"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[10.5px] sm:text-[11px] font-medium shadow-sm transition-all ${
              isMidnight
                ? "bg-[#1a070d]/60 backdrop-blur-md border border-[#e6c38d]/25 text-[#f5e1be] hover:bg-[#e6c38d]/15"
                : primaryBtnClass
            }`}
          >
            <BsStars size={12} />
            <span>Customize</span>
          </button>
        </div>
      </header>

      {/* Desktop Right-Edge Progress Dots */}
      <nav
        aria-label="Chapters"
        className="hidden sm:flex fixed z-40 right-4 top-1/2 -translate-y-1/2 flex-col items-center gap-1"
      >
        {CHAPTER_LIST.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => goToScene(ch.id)}
            aria-label={ch.navLabel}
            className={`bday-nav-dot ${scene === ch.id ? "active" : ""}`}
          />
        ))}
      </nav>

      {/* =====================================================================
           MAIN STAGE: 6 FULL-VIEWPORT ROMANTIC CHAPTERS
      ===================================================================== */}
      <main
        className={`bday-stage relative z-10 selection:bg-rose-600 selection:text-white ${
          isMidnight ? "text-[#fdf6f0]" : "text-zinc-900"
        }`}
      >
        {/* CHAPTER 1: VELVET DAWN (PROLOGUE & LIVE RELATIONSHIP COUNTER) */}
        <section
          className={`bday-scene text-center ${scene === 0 ? "active" : "before"}`}
        >
          <div className="max-w-2xl mx-auto my-auto flex flex-col items-center space-y-4 sm:space-y-6">
            <p
              className={`bday-stagger bday-stagger-1 text-[11px] sm:text-xs uppercase tracking-[0.32em] font-medium ${eyebrowClass}`}
            >
              {isMidnight ? "A midnight rose keepsake for " : "A birthday keepsake for "}
              <span
                className={
                  isMidnight ? "text-[#f4b6c2] font-semibold" : "text-rose-600 font-semibold"
                }
              >
                {displayName}
              </span>
            </p>

            <h1
              className={`bday-stagger bday-stagger-2 text-5xl sm:text-7xl font-medium leading-[1.05] ${headingTextClass}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Happy Birthday, <br />
              <span
                className={`text-6xl sm:text-8xl font-normal tracking-wide block mt-1 ${
                  isMidnight ? "text-[#e6c38d]" : "text-rose-600"
                }`}
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                {displayName}
              </span>
            </h1>

            <p
              className={`bday-stagger bday-stagger-3 italic text-lg sm:text-xl max-w-lg leading-relaxed ${subTextClass}`}
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Every moment with you feels like velvet, candlelight, and a favorite song playing softly in the dark.
            </p>

            {/* Live "Time We've Shared" Counter */}
            {showSince && (
              <div
                className={`bday-stagger bday-stagger-3 rounded-2xl backdrop-blur-xl px-5 sm:px-7 py-4 flex flex-col items-center gap-2 shadow-lg border ${
                  isMidnight
                    ? "bg-[#1a070d]/60 border-[#e6c38d]/25 text-[#fdf6f0]"
                    : "bg-gradient-to-br from-white/85 via-rose-50/80 to-pink-100/75 border-rose-200 text-rose-950"
                }`}
              >
                <span
                  className={`text-[10px] uppercase tracking-[0.26em] font-medium ${
                    isMidnight ? "text-[#e6c38d]/80" : "text-rose-700"
                  }`}
                >
                  Time We&apos;ve Shared
                </span>
                <div
                  className="flex items-center gap-3 sm:gap-5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  <div className="text-center min-w-[42px]">
                    <div
                      className={`text-xl sm:text-2xl ${
                        isMidnight ? "text-[#f5e1be]" : "text-rose-700 font-semibold"
                      }`}
                    >
                      {sharedTime.years}
                    </div>
                    <div className="text-[9px] uppercase tracking-widest opacity-55 font-sans">
                      Yrs
                    </div>
                  </div>
                  <span className={isMidnight ? "text-[#e6c38d]/40" : "text-rose-400"}>:</span>
                  <div className="text-center min-w-[42px]">
                    <div
                      className={`text-xl sm:text-2xl ${
                        isMidnight ? "text-[#f5e1be]" : "text-rose-700 font-semibold"
                      }`}
                    >
                      {sharedTime.days}
                    </div>
                    <div className="text-[9px] uppercase tracking-widest opacity-55 font-sans">
                      Days
                    </div>
                  </div>
                  <span className={isMidnight ? "text-[#e6c38d]/40" : "text-rose-400"}>:</span>
                  <div className="text-center min-w-[36px]">
                    <div
                      className={`text-xl sm:text-2xl ${
                        isMidnight ? "text-[#f5e1be]" : "text-rose-700 font-semibold"
                      }`}
                    >
                      {sharedTime.hrs}
                    </div>
                    <div className="text-[9px] uppercase tracking-widest opacity-55 font-sans">
                      Hrs
                    </div>
                  </div>
                  <span className={isMidnight ? "text-[#e6c38d]/40" : "text-rose-400"}>:</span>
                  <div className="text-center min-w-[36px]">
                    <div
                      className={`text-xl sm:text-2xl ${
                        isMidnight ? "text-[#f5e1be]" : "text-rose-700 font-semibold"
                      }`}
                    >
                      {sharedTime.mins}
                    </div>
                    <div className="text-[9px] uppercase tracking-widest opacity-55 font-sans">
                      Min
                    </div>
                  </div>
                  <span className={isMidnight ? "text-[#e6c38d]/40" : "text-rose-400"}>:</span>
                  <div className="text-center min-w-[36px]">
                    <div
                      className={`text-xl sm:text-2xl ${
                        isMidnight ? "text-[#f4b6c2]" : "text-pink-600 font-semibold"
                      }`}
                    >
                      {sharedTime.secs}
                    </div>
                    <div className="text-[9px] uppercase tracking-widest opacity-55 font-sans">
                      Sec
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Floating Magnetic CTA */}
            <div className="bday-stagger bday-stagger-4 pt-3 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleOpenGift}
                className={`btn-gold-shimmer inline-flex items-center gap-3 px-9 py-4 rounded-full text-white font-medium text-sm tracking-wide cursor-pointer ${
                  isMidnight ? "border border-[#e6c38d]/45" : "border border-rose-200/75"
                }`}
              >
                <BsHeartFill
                  size={14}
                  className={isMidnight ? "text-[#f5e1be]" : "text-rose-50"}
                />
                <span>Open Your Gift</span>
                <BsArrowRight size={15} />
              </button>
              <span
                className={`text-[10px] uppercase tracking-[0.22em] ${
                  isMidnight ? "text-[#fdf6f0]/35" : "text-rose-900/55"
                }`}
              >
                Use arrows, scroll, or tap dots
              </span>
            </div>
          </div>
        </section>

        {/* CHAPTER 2: 6 REASONS I ADORE YOU (3D FLIP CARDS + IRIS REVEAL) */}
        <section
          className={`bday-scene bday-scene-curtain text-center ${
            scene === 1 ? "active" : scene > 1 ? "before" : "after"
          }`}
        >
          <div className="max-w-3xl mx-auto my-auto w-full flex flex-col items-center">
            <p
              className={`bday-stagger bday-stagger-1 text-[11px] uppercase tracking-[0.28em] font-medium mb-1 ${eyebrowClass}`}
            >
              Chapter Two
            </p>
            <h2
              className={`bday-stagger bday-stagger-2 text-3xl sm:text-5xl mb-2 ${headingTextClass}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              6 Reasons I Adore You
            </h2>

            <div className="bday-stagger bday-stagger-3 flex flex-wrap items-center justify-center gap-3 mb-6">
              <span
                className={`px-4 py-1.5 rounded-full text-xs font-medium shadow-sm ${glassPillClass}`}
              >
                {unlockedReasonsCount} / 6 notes unlocked
              </span>
              <button
                type="button"
                onClick={handleRevealAllReasons}
                className={`px-4 py-1.5 rounded-full text-xs font-medium shadow-sm transition-all ${
                  isMidnight
                    ? "bg-[#e6c38d]/15 border border-[#e6c38d]/35 text-[#f5e1be] hover:bg-[#e6c38d]/25"
                    : "bg-white/85 hover:bg-white text-rose-900 border border-rose-300/80"
                }`}
              >
                Reveal All
              </button>
            </div>

            <div className="bday-stagger bday-stagger-3 w-full grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-7">
              {reasons.map((text, idx) => (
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
                  className={`love-card-wrap ${
                    flippedReasons[idx] ? "flipped" : ""
                  }`}
                >
                  <div className="love-card-inner">
                    <div className="love-card-face love-card-front">
                      <span
                        className={`text-3xl mb-1 ${
                          isMidnight ? "text-[#e6c38d]/85" : "text-white"
                        }`}
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-[0.22em] ${
                          isMidnight ? "text-[#f4b6c2]/80" : "text-rose-100"
                        }`}
                      >
                        Tap to unlock
                      </span>
                    </div>
                    <div className="love-card-face love-card-back">
                      <span
                        className={`text-[10px] uppercase tracking-[0.2em] font-semibold mb-1.5 ${
                          isMidnight ? "text-[#c94c65]" : "text-rose-600"
                        }`}
                      >
                        Reason 0{idx + 1}
                      </span>
                      <p
                        className={`italic text-sm sm:text-[15px] leading-snug ${
                          isMidnight ? "text-[#1a070d]" : "text-rose-950"
                        }`}
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                      >
                        {text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bday-stagger bday-stagger-4">
              <button
                type="button"
                onClick={() => goToScene(2)}
                className={`inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-xs sm:text-sm active:scale-95 transition-all ${primaryBtnClass}`}
              >
                <span>Our Memories</span>
                <BsArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>

        {/* CHAPTER 3: MEMORY POLAROID DECK + LIGHTBOX */}
        <section
          className={`bday-scene text-center ${
            scene === 2 ? "active" : scene > 2 ? "before" : "after"
          }`}
        >
          <div className="max-w-xl mx-auto my-auto w-full flex flex-col items-center">
            <p
              className={`bday-stagger bday-stagger-1 text-[11px] uppercase tracking-[0.28em] font-medium mb-1 ${eyebrowClass}`}
            >
              Chapter Three
            </p>
            <h2
              className={`bday-stagger bday-stagger-2 text-3xl sm:text-5xl mb-1.5 ${headingTextClass}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Our Captured Moments
            </h2>
            <p className={`bday-stagger bday-stagger-3 text-xs sm:text-sm mb-6 ${mutedSubClass}`}>
              Swipe the stack, or tap the front photo to open it full screen.
            </p>

            <div className="bday-stagger bday-stagger-3">
              <PolaroidDeck
                theme={theme}
                photos={photos}
                activeIndex={memoryIndex}
                loadImages={memoriesReady}
                onPrev={() => {
                  setMemoryIndex(
                    (prev) => (prev - 1 + photos.length) % photos.length
                  );
                  playPolaroidSwipe(soundEnabled);
                }}
                onNext={() => {
                  setMemoryIndex((prev) => (prev + 1) % photos.length);
                  playPolaroidSwipe(soundEnabled);
                }}
                onOpenLightbox={(idx) => setLightboxIdx(idx)}
                actionButton={
                  <button
                    type="button"
                    onClick={() => goToScene(3)}
                    className={`ml-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm active:scale-95 transition-all ${primaryBtnClass}`}
                  >
                    <span>Love Letter</span>
                    <BsArrowRight size={14} />
                  </button>
                }
              />
            </div>
          </div>
        </section>

        {/* CHAPTER 4: WAX-SEAL LOVE LETTER WITH TYPEWRITER OPTION */}
        <section
          className={`bday-scene text-center ${
            scene === 3 ? "active" : scene > 3 ? "before" : "after"
          }`}
        >
          <div className="max-w-2xl mx-auto my-auto w-full flex flex-col items-center">
            <p
              className={`bday-stagger bday-stagger-1 text-[11px] uppercase tracking-[0.28em] font-medium mb-1 ${eyebrowClass}`}
            >
              Chapter Four
            </p>
            <h2
              className={`bday-stagger bday-stagger-2 text-3xl sm:text-5xl mb-1.5 ${headingTextClass}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Words From My Heart
            </h2>
            <p
              className={`bday-stagger bday-stagger-3 text-xs sm:text-sm mb-10 sm:mb-20 ${mutedSubClass}`}
            >
              Tap the crimson wax seal to unfold your letter.
            </p>

            <div className="bday-stagger bday-stagger-3 pt-4">
              <EnvelopeLetter
                theme={theme}
                isOpen={envelopeOpen}
                onToggle={handleToggleEnvelope}
                recipientName={displayName}
                senderName={fromName}
                displayedText={envelopeOpen ? typedLetter : letter}
                isTyping={isTyping}
                onSkipTypewriter={handleSkipTypewriter}
              />
            </div>

            <div className="bday-stagger bday-stagger-4 mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium shadow-sm transition-all ${glassPillClass}`}
              >
                <BsPencilSquare size={14} />
                <span>Edit Letter</span>
              </button>
              <button
                type="button"
                onClick={() => goToScene(4)}
                className={`inline-flex items-center gap-2 px-7 py-2.5 rounded-full font-semibold text-xs sm:text-sm active:scale-95 transition-all ${primaryBtnClass}`}
              >
                <span>Make a Wish</span>
                <BsArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* CHAPTER 5: 5-CANDLE BIRTHDAY CAKE, MIC BLOW & FLOATING SKY LANTERNS */}
        <section
          className={`bday-scene text-center ${
            scene === 4 ? "active" : scene > 4 ? "before" : "after"
          }`}
        >
          <div className="max-w-xl mx-auto my-auto w-full flex flex-col items-center">
            <p
              className={`bday-stagger bday-stagger-1 text-[11px] uppercase tracking-[0.28em] font-medium mb-1 ${eyebrowClass}`}
            >
              Chapter Five
            </p>
            <h2
              className={`bday-stagger bday-stagger-2 text-3xl sm:text-5xl mb-1.5 ${headingTextClass}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Make a Wish,{" "}
              <span className={isMidnight ? "italic text-[#e6c38d]" : "italic text-rose-600"}>
                {displayName}
              </span>
            </h2>
            <p className={`bday-stagger bday-stagger-3 text-xs sm:text-sm mb-4 ${mutedSubClass}`}>
              {allCandlesOut
                ? "Every candle is out — the night is glowing for you."
                : "Tap each candle individually, or blow them all out together."}
            </p>

            <div className="bday-stagger bday-stagger-3 w-full">
              <BirthdayCakeSVG
                theme={theme}
                candlesLit={candles}
                onCandleToggle={handleToggleCandle}
              />
            </div>

            {!allCandlesOut ? (
              <div className="bday-stagger bday-stagger-4 flex flex-wrap items-center justify-center gap-2.5 mt-3">
                <button
                  type="button"
                  onClick={handleBlowAllCandles}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-xs sm:text-sm active:scale-95 transition-all ${primaryBtnClass}`}
                >
                  <BsWind size={15} />
                  <span>Make a Wish &amp; Blow Out</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartMicBlow}
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs font-medium shadow-sm transition-all ${
                    micActive
                      ? "bg-rose-600 text-white border border-white animate-pulse"
                      : glassPillClass
                  }`}
                >
                  <BsMicFill size={14} />
                  <span>{micActive ? "Blow now..." : "Use Mic"}</span>
                </button>
              </div>
            ) : (
              <div
                className={`w-full max-w-md rounded-2xl backdrop-blur-xl p-4 mt-4 space-y-3 border shadow-xl ${
                  isMidnight
                    ? "bg-[#1a070d]/85 border-[#e6c38d]/40 text-[#fdf6f0]"
                    : "bg-gradient-to-br from-white/85 via-rose-50/85 to-pink-100/80 border-rose-200 text-rose-950"
                }`}
              >
                <p
                  className={`italic text-base ${
                    isMidnight ? "text-[#f5e1be]" : "text-rose-900"
                  }`}
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  All candles are out. Write a secret wish and release a sky lantern.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={60}
                    value={wishText}
                    onChange={(e) => setWishText(e.target.value)}
                    placeholder="My secret birthday wish..."
                    className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none ${
                      isMidnight
                        ? "bg-[#0f0408]/70 border-[#e6c38d]/30 text-[#fdf6f0] placeholder-[#fdf6f0]/35 focus:border-[#e6c38d]"
                        : "bg-white border-rose-300 text-rose-950 placeholder-rose-400 focus:ring-2 focus:ring-rose-500/50"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleReleaseLantern}
                    className={`px-5 py-2.5 rounded-xl font-semibold text-xs hover:opacity-95 active:scale-95 transition-all whitespace-nowrap ${
                      isMidnight
                        ? "bg-gradient-to-r from-[#c94c65] to-[#e6c38d] text-[#0f0408]"
                        : "bg-gradient-to-r from-rose-700 via-rose-600 to-pink-600 text-white"
                    }`}
                  >
                    Release Lantern
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => goToScene(5)}
                  className={`w-full py-2.5 rounded-xl border text-xs font-medium transition-all ${
                    isMidnight
                      ? "bg-[#e6c38d]/15 hover:bg-[#e6c38d]/25 border-[#e6c38d]/35 text-[#f5e1be]"
                      : "bg-rose-100/80 hover:bg-rose-200/80 border-rose-200 text-rose-900"
                  }`}
                >
                  Continue to Love Coupons →
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CHAPTER 6: FOREVER YOURS (LOVE COUPONS, KEEPSAKE PNG, WHATSAPP & SHARE) */}
        <section
          className={`bday-scene text-center ${scene === 5 ? "active" : "after"}`}
        >
          <div className="max-w-3xl mx-auto my-auto w-full flex flex-col items-center">
            <p
              className={`bday-stagger bday-stagger-1 text-[11px] uppercase tracking-[0.28em] font-medium mb-1 ${eyebrowClass}`}
            >
              Chapter Six — Forever Yours
            </p>
            <h2
              className={`bday-stagger bday-stagger-2 text-3xl sm:text-5xl mb-2 ${headingTextClass}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Promise Vouchers
            </h2>
            <p className={`bday-stagger bday-stagger-3 text-xs sm:text-sm mb-6 max-w-md ${mutedSubClass}`}>
              Redeem any of these whenever your heart desires. Valid forever, with all my love.
            </p>

            {/* 3 Interactive Redeemable Love Coupons */}
            <div className="bday-stagger bday-stagger-3 w-full grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 mb-8">
              {coupons.map((coupon, idx) => (
                <div
                  key={idx}
                  className={`coupon-card p-5 flex flex-col justify-between text-left ${
                    coupon.redeemed ? "redeemed" : ""
                  }`}
                >
                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${
                        isMidnight ? "text-[#e6c38d]" : "text-rose-600"
                      }`}
                    >
                      Voucher 0{idx + 1}
                    </span>
                    <h3
                      className={`text-lg mt-1 mb-1.5 leading-snug ${
                        isMidnight ? "text-[#fdf6f0]" : "text-rose-950 font-semibold"
                      }`}
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {coupon.title}
                    </h3>
                    <p
                      className={`italic text-sm leading-snug ${
                        isMidnight ? "text-[#fdf6f0]/70" : "text-rose-900/85"
                      }`}
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      {coupon.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={coupon.redeemed}
                    onClick={(e) => handleRedeemCoupon(idx, e)}
                    className={`mt-4 w-full py-2 rounded-full text-xs font-semibold transition-all ${
                      coupon.redeemed
                        ? isMidnight
                          ? "bg-[#e6c38d]/15 text-[#e6c38d]/60 cursor-default"
                          : "bg-rose-100 text-rose-500 cursor-default"
                        : isMidnight
                          ? "bg-[#e6c38d]/20 border border-[#e6c38d]/50 text-[#f5e1be] hover:bg-[#e6c38d] hover:text-[#0f0408]"
                          : "bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 text-white shadow-sm hover:brightness-105"
                    }`}
                  >
                    {coupon.redeemed ? "Claimed" : "Redeem With Love"}
                  </button>

                  <div className="coupon-stamp px-4 py-1.5 rounded-full border-2 border-[#e6c38d] bg-rose-600 text-white text-[10px] uppercase tracking-[0.2em] font-bold shadow-xl whitespace-nowrap">
                    Redeemed with Love
                  </div>
                </div>
              ))}
            </div>

            {/* Finale Actions */}
            <div className="bday-stagger bday-stagger-4 flex flex-col items-center gap-2.5">
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    downloadVibrantKeepsakePng({
                      to: displayName,
                      from: fromName,
                      letter,
                      theme,
                    })
                  }
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm active:scale-95 transition-all ${primaryBtnClass}`}
                >
                  <BsDownload size={14} />
                  <span>Download Keepsake Card</span>
                </button>

                <button
                  type="button"
                  disabled={exportingType !== null}
                  onClick={() => handleDownloadFullStory("pdf")}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm active:scale-95 transition-all ${
                    isMidnight
                      ? "bg-[#f5e1be] hover:bg-white text-[#0f0408] shadow-lg"
                      : "bg-white/90 hover:bg-white text-rose-900 border border-rose-300 shadow-md"
                  } ${exportingType === "pdf" ? "opacity-70 cursor-wait" : ""}`}
                >
                  <BsFileEarmarkPdf size={14} />
                  <span>
                    {exportingType === "pdf" ? "Saving PDF..." : "Save Full Story (PDF)"}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={exportingType !== null}
                  onClick={() => handleDownloadFullStory("image")}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm active:scale-95 transition-all ${
                    isMidnight
                      ? "bg-[#f5e1be] hover:bg-white text-[#0f0408] shadow-lg"
                      : "bg-white/90 hover:bg-white text-rose-900 border border-rose-300 shadow-md"
                  } ${exportingType === "image" ? "opacity-70 cursor-wait" : ""}`}
                >
                  <BsFileEarmarkImage size={14} />
                  <span>
                    {exportingType === "image"
                      ? "Saving Image..."
                      : "Save Full Story (Image)"}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleShareLink()}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-xs sm:text-sm active:scale-95 transition-all ${
                    isMidnight
                      ? "bg-[#c94c65] hover:bg-[#8f1d35] text-[#fdf6f0] shadow-lg"
                      : "bg-white/85 hover:bg-white text-rose-900 border border-rose-300/80 shadow-md"
                  }`}
                >
                  <BsShareFill size={13} />
                  <span>Share With Them</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${glassPillClass}`}
                >
                  <BsWhatsapp size={15} />
                  <span>Message me back</span>
                </a>

                <button
                  type="button"
                  onClick={handleReplay}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all active:scale-95 ${glassPillClass}`}
                >
                  <BsArrowCounterclockwise size={15} />
                  <span>Replay Journey</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Full-Screen Polaroid Lightbox */}
      {lightboxIdx !== null && photos[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className={`fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md p-4 ${
            isMidnight ? "bg-[#0f0408]/90" : "bg-rose-900/45"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-w-lg w-full rounded-2xl p-4 sm:p-5 shadow-2xl border ${
              isMidnight
                ? "bg-[#fdf6f0] text-[#1a070d] border-[#e6c38d]/50"
                : "bg-white text-rose-950 border-rose-200"
            }`}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close memory lightbox"
              className={`absolute -top-3 -right-3 w-9 h-9 rounded-full border-2 flex items-center justify-center shadow-lg ${
                isMidnight
                  ? "bg-[#1a070d] text-[#e6c38d] border-[#e6c38d]/50 hover:bg-[#2d0b16]"
                  : "bg-rose-600 text-white border-white"
              }`}
            >
              <BsX size={20} />
            </button>
            <img
              src={photos[lightboxIdx].src}
              alt={photos[lightboxIdx].caption}
              width={480}
              height={360}
              decoding="async"
              className={`w-full max-h-[60vh] object-contain rounded-xl mb-4 ${
                isMidnight ? "bg-[#1a070d]" : "bg-rose-50"
              }`}
            />
            <div
              className={`flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-semibold mb-1 ${
                isMidnight ? "text-[#c94c65]" : "text-rose-600"
              }`}
            >
              <span>{photos[lightboxIdx].date || "Captured Moment"}</span>
              <span>Memory</span>
            </div>
            <p
              className="italic text-lg sm:text-xl"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {photos[lightboxIdx].caption}
            </p>
          </div>
        </div>
      )}

      {/* Slide-Over Customize Drawer (Clean Default Settings Theme) */}
      <CustomizeKeepsakeDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        config={{
          theme,
          songIdx: currentTrackIndex,
          to: toName || "Maya",
          from: fromName,
          showSince,
          sinceDate,
          letter,
          reasons,
          photos,
          coupons,
        }}
        onThemeChange={(nextTheme) => {
          setTheme(nextTheme);
          showToast(
            nextTheme === "midnight"
              ? "Midnight Rose & Champagne Gold active"
              : "Proposal Pink schema active"
          );
        }}
        onSongChange={(nextIdx) => {
          playMusicTrack(nextIdx);
          showToast(`Playing ${MODERN_BIRTHDAY_SONGS[nextIdx]?.title || "song"}`);
        }}
        onSave={(cleaned) => handleSaveCustomize(cleaned, false)}
        onSaveAndShare={(cleaned) => handleSaveCustomize(cleaned, true)}
        onApplyPreset={handleApplyPreset}
        onUploadPhoto={(idx, nextSrc, isCloudSynced) => {
          setPhotos((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, src: nextSrc } : item))
          );
          showToast(
            isCloudSynced
              ? `Memory 0${idx + 1} synced for share link!`
              : `Memory 0${idx + 1} saved locally (check Cloudinary preset)`
          );
        }}
      />

      {/* Subtle Toast */}
      {toastMsg && (
        <div className="fixed bottom-20 sm:bottom-16 left-1/2 -translate-x-1/2 z-[70] pointer-events-none animate-fade-in-up">
          <div
            className={`px-5 py-2.5 rounded-full shadow-2xl text-xs font-semibold flex items-center gap-2 border ${
              isMidnight
                ? "bg-[#fdf6f0] text-[#0f0408] border-[#e6c38d]"
                : "bg-gradient-to-r from-rose-700 via-rose-600 to-pink-600 text-white border-rose-200/70"
            }`}
          >
            <BsStars className={isMidnight ? "text-[#c94c65]" : "text-rose-100"} />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* Desktop Credit Badge */}
      <a
        href="https://anasalamportfolio.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
        className={`hidden sm:inline-flex fixed bottom-4 left-4 z-30 shadow-lg rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${glassPillClass}`}
      >
        Developed by Anas
      </a>

      {/* Modern Song Picker Popover */}
      {songMenuOpen && (
        <div
          role="dialog"
          aria-label="Choose background song"
          className={`fixed bottom-16 inset-x-3 sm:inset-x-auto sm:right-4 z-40 sm:w-72 rounded-2xl shadow-2xl border p-2 backdrop-blur-xl ${
            isMidnight
              ? "bg-[#1a070d]/95 border-[#e6c38d]/35 text-[#fdf6f0]"
              : "bg-white/95 border-rose-200 text-rose-950"
          }`}
        >
          <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-current/10 mb-1">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-75">
              Modern Soundtrack
            </span>
            <button
              type="button"
              onClick={() => setSongMenuOpen(false)}
              aria-label="Close song picker"
              className="p-0.5 rounded-full hover:opacity-70"
            >
              <BsX size={16} />
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto custom-scroll space-y-1">
            {MODERN_BIRTHDAY_SONGS.map((song, idx) => {
              const active = idx === currentTrackIndex;
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => {
                    playMusicTrack(idx);
                    setSongMenuOpen(false);
                    showToast(`Playing ${song.title}`);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition-colors ${
                    active
                      ? isMidnight
                        ? "bg-[#e6c38d]/20 text-[#f5e1be]"
                        : "bg-rose-100/90 text-rose-900"
                      : isMidnight
                        ? "hover:bg-white/5"
                        : "hover:bg-rose-50"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{song.title}</div>
                    <div className="text-[10px] opacity-65 truncate">
                      {song.artist} • {song.mood}
                    </div>
                  </div>
                  {active && (
                    <BsCheck2
                      size={15}
                      className={isMidnight ? "text-[#e6c38d] shrink-0" : "text-rose-600 shrink-0"}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Unified Sleek Mobile Bottom Bar (Zero Overlap) */}
      <div
        className={`sm:hidden fixed bottom-2.5 inset-x-2.5 z-40 rounded-full px-3 py-1.5 flex items-center justify-between gap-1.5 shadow-lg ${glassPillClass}`}
      >
        <a
          href="https://anasalamportfolio.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-semibold opacity-80 hover:opacity-100 whitespace-nowrap shrink-0"
        >
          by Anas
        </a>

        <div aria-label="Chapters" className="flex items-center gap-0 shrink-0">
          {CHAPTER_LIST.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => goToScene(ch.id)}
              aria-label={ch.navLabel}
              className={`bday-nav-dot ${scene === ch.id ? "active" : ""}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1 shrink-0 min-w-0">
          <button
            type="button"
            onClick={() => setSongMenuOpen((prev) => !prev)}
            title="Choose modern song"
            className="flex items-center gap-1 text-[10.5px] max-w-[78px] hover:opacity-80"
          >
            <BsMusicNoteBeamed
              size={11}
              className={`shrink-0 ${isPlaying ? "animate-pulse" : ""}`}
            />
            <span className="truncate font-medium">{currentTrack.title}</span>
          </button>
          <button
            type="button"
            onClick={handleTogglePlayPause}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="p-1 rounded-full hover:opacity-75"
          >
            {isPlaying ? <BsPauseFill size={15} /> : <BsPlayFill size={15} />}
          </button>
          <button
            type="button"
            onClick={() =>
              playMusicTrack((currentTrackIndex + 1) % MODERN_BIRTHDAY_SONGS.length)
            }
            aria-label="Next song"
            className="p-1 rounded-full hover:opacity-75"
          >
            <BsSkipForwardFill size={14} />
          </button>
        </div>
      </div>

      {/* Desktop Audio Control Dock */}
      <div
        className={`hidden sm:flex fixed bottom-4 right-4 z-30 items-center gap-1.5 shadow-lg rounded-full px-3 py-1.5 ${glassPillClass}`}
      >
        <button
          type="button"
          onClick={() => setSongMenuOpen((prev) => !prev)}
          title="Choose modern song"
          className="flex items-center gap-1.5 pr-1 text-xs max-w-[170px] hover:opacity-80 transition-opacity"
        >
          <BsMusicNoteBeamed
            className={`shrink-0 ${isPlaying ? "animate-pulse" : ""}`}
          />
          <span className="truncate font-medium">{currentTrack.title}</span>
          <BsChevronUp
            size={11}
            className={`shrink-0 transition-transform ${songMenuOpen ? "rotate-180" : ""}`}
          />
        </button>
        <button
          type="button"
          onClick={handleTogglePlayPause}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="p-1.5 rounded-full hover:opacity-75 transition-opacity"
        >
          {isPlaying ? <BsPauseFill size={18} /> : <BsPlayFill size={18} />}
        </button>
        <button
          type="button"
          onClick={() =>
            playMusicTrack((currentTrackIndex + 1) % MODERN_BIRTHDAY_SONGS.length)
          }
          aria-label="Next song"
          className="p-1.5 rounded-full hover:opacity-75 transition-opacity"
        >
          <BsSkipForwardFill size={17} />
        </button>
      </div>
    </div>
  );
}
