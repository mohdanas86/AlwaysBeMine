import { useState, useRef, useEffect, useCallback } from "react";
import Spline from "@splinetool/react-spline";
import Swal from "sweetalert2";
import {
  BsVolumeUpFill,
  BsVolumeMuteFill,
  BsSkipForwardFill,
  BsArrowCounterclockwise,
  BsMusicNoteBeamed,
} from "react-icons/bs";

import Preloader from "./Preloaders/preloader1.jsx";
import MouseStealing from "./MouseStealer.jsx";
import lovesvg from "./assets/All You Need Is Love SVG Cut File.svg";
import loveInTheAirSvg from "./assets/Love In The Air SVG Cut File.svg";
import Lovegif from "./assets/GifData/main_temp.gif";
import heartGif from "./assets/GifData/happy.gif";
import sadGif from "./assets/GifData/sad.gif";
import WordMarquee from "./MarqueeProposal.jsx";
import purposerose from "./assets/GifData/RoseCute.gif";
import swalbg from "./assets/Lovingbg2_main.jpg";
import loveu from "./assets/GifData/cutieSwal4.gif";

// Yes GIFs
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

// No GIFs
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

// No Music
import nomusic1 from "./assets/AudioTracks/Rejection_WeDontTalkAnyMore.mp3";
import nomusic2 from "./assets/AudioTracks/Rejection_LoseYouToLoveMe.mp3";
import nomusic3 from "./assets/AudioTracks/Reject_withoutMe.mp3";
import nomusic4 from "./assets/AudioTracks/Neutral_Base_IHateU.mp3";
import nomusic5 from "./assets/AudioTracks/Reject1_TooGood.mp3";

const YES_GIFS = [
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
];

const NO_GIFS = [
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
];

const NO_MUSIC = [
  { src: nomusic1, title: "We Don't Talk Anymore" },
  { src: nomusic2, title: "Lose You to Love Me" },
  { src: nomusic3, title: "Without Me" },
  { src: nomusic4, title: "I Hate U" },
  { src: nomusic5, title: "Too Good" },
];

const NO_PHRASES = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you absolutely certain?",
  "This could be a mistake!",
  "U Have a heart! 💕",
  "Don't be so cold!",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart ;(",
  "But... why? 😢",
  "Please, pretty please? 💖",
  "I can't take this! 😫",
  "Are you sure you want to do this to me? 😢",
  "You're gonna hurt my feelings! 😥",
  "I need you to reconsider, like now! 😓",
  "I believe in you, don't disappoint me! 💔",
  "My heart says yes, what about yours? ❤️",
  "Don't leave me hanging! 😬",
  "Plsss? :( You're breaking my heart 💔",
];

const CELEBRATION_HEARTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.2 + (i % 3) * 2) % 96 + 2}%`,
  duration: `${4.5 + (i % 5) * 1.1}s`,
  delay: `${(i % 6) * 0.65}s`,
  size: `${18 + (i % 4) * 7}px`,
  symbol: i % 3 === 0 ? "💖" : i % 2 === 0 ? "❤️" : "✨",
}));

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

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [fadePreloader, setFadePreloader] = useState(false);

  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [teasePopupShown, setTeasePopupShown] = useState(false);
  const [yesPopupShown, setYesPopupShown] = useState(false);
  const [currentGifIndex, setCurrentGifIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [shakeNo, setShakeNo] = useState(false);
  const [floatingGifs, setFloatingGifs] = useState([]);

  const [activePlaylist, setActivePlaylist] = useState(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const audioRef = useRef(null);
  const isMutedRef = useRef(false);
  const shakeTimerRef = useRef(null);

  // Responsive font size that scales playfully without overflowing mobile screens
  const yesButtonFontSize = `min(${18 + noCount * 8}px, 14vw, 84px)`;

  // Smooth preloader fade out while Spline loads underneath
  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadePreloader(true), 2400);
    const hideTimer = setTimeout(() => setShowPreloader(false), 3000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Cleanup audio and shake timer on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (shakeTimerRef.current) {
        clearTimeout(shakeTimerRef.current);
      }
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

    audio.addEventListener("ended", () => {
      const nextIndex = (index + 1) % playlist.length;
      playTrack(playlist, nextIndex);
    });

    audio.play().catch(() => {
      // Ignore autoplay errors if blocked by browser policy
    });
  }, []);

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
      Swal.fire({
        title:
          "My love for you is endless, like the stars in the sky—shining for you every night, even if you don’t always notice. 🌟 I’ll wait patiently, proving every day that you’re my everything. ❤️ Please press ‘Yes’ and let’s make this a forever story. 🥰✨<br/>'True love never gives up; it grows stronger with time.'",
        width: "min(92vw, 760px)",
        padding: "1.75em",
        color: "#716add",
        confirmButtonColor: "#e11d48",
        background: `#fff url(${swalbg})`,
        backdrop: `
          rgba(0, 104, 123, 0.7)
          url(${nogif1})
          right
          no-repeat
        `,
      });
    }
  }, [noCount, accepted]);

  // Show celebration popup when accepted
  useEffect(() => {
    if (accepted && !yesPopupShown) {
      Swal.fire({
        title:
          "I love you so much!! ❤️ You are my everything, my joy, my forever. Every moment with you is a memory I’ll cherish forever, and my heart beats only for you.<br/>Will you be the love of my life forever?",
        width: "min(92vw, 740px)",
        padding: "1.75em",
        color: "#716add",
        confirmButtonColor: "#e11d48",
        confirmButtonText: "Forever & Always 💖",
        background: `#fff url(${swalbg})`,
        backdrop: `
          rgba(0,0,123,0.7)
          url(${purposerose})
          right
          no-repeat
        `,
      });
      setYesPopupShown(true);
    }
  }, [accepted, yesPopupShown]);

  const spawnFloatingGifs = (src, prefix) => {
    const gifs = [];
    const positions = [];

    for (let i = 0; i < 10; i++) {
      const newPosition = generateRandomPositionWithSpacing(positions);
      positions.push(newPosition);

      gifs.push({
        id: `${prefix}-${i}`,
        src,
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

  const handleNoClick = () => {
    const nextCount = noCount + 1;
    setNoCount(nextCount);

    setShakeNo(false);
    requestAnimationFrame(() => setShakeNo(true));
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = setTimeout(() => setShakeNo(false), 400);

    // Play song on first press or every 7th press after
    if (nextCount === 1 || (nextCount - 1) % 7 === 0) {
      const nextSongIndex = Math.floor(nextCount / 7) % NO_MUSIC.length;
      playTrack(NO_MUSIC, nextSongIndex);
    }
  };

  const handleYesClick = () => {
    if (noCount < 4 && !teasePopupShown) {
      setTeasePopupShown(true);
      Swal.fire({
        title:
          "I love you sooo Much!!!❤️, You’ve stolen my heart completely!!! 🥰💖 But itni pyaari ladki aur itni jaldi haan? Thoda aur nakhre karke mujhe tarpaao na! 🥰✨",
        width: "min(92vw, 680px)",
        padding: "1.75em",
        color: "#716add",
        confirmButtonColor: "#e11d48",
        confirmButtonText: "Hehe, okay 💕",
        background: `#fff url(${swalbg})`,
        backdrop: `
          rgba(0,0,123,0.2)
          url(${loveu})
          right
          no-repeat
        `,
      });
      return;
    }

    setFloatingGifs([]);
    setAccepted(true);
    playTrack(YES_MUSIC, 0);
  };

  const handleNextTrack = () => {
    if (!activePlaylist) return;
    const nextIndex = (currentTrackIndex + 1) % activePlaylist.length;
    playTrack(activePlaylist, nextIndex);
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setActivePlaylist(null);
    setCurrentTrackIndex(0);
    setNoCount(0);
    setAccepted(false);
    setTeasePopupShown(false);
    setYesPopupShown(false);
    setCurrentGifIndex(0);
    setFloatingGifs([]);
  };

  const skipPreloader = () => {
    setFadePreloader(true);
    setTimeout(() => setShowPreloader(false), 300);
  };

  const currentGifSrc = accepted
    ? YES_GIFS[currentGifIndex]
    : noCount >= 4
    ? NO_GIFS[(noCount - 4) % NO_GIFS.length]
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
          <Preloader />
        </div>
      )}

      <div className="fixed inset-0 w-screen h-screen -z-10">
        <Spline scene="https://prod.spline.design/oSxVDduGPlsuUIvT/scene.splinecode" />
      </div>

      {accepted && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          {CELEBRATION_HEARTS.map((heart) => (
            <span
              key={heart.id}
              className="absolute -bottom-10 animate-heart-rise select-none"
              style={{
                left: heart.left,
                fontSize: heart.size,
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

      <main className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-20 sm:py-10 selection:bg-rose-600 selection:text-white text-zinc-900">
        {accepted ? (
          <div className="animate-fade-in-up flex flex-col items-center justify-center text-center w-full max-w-3xl mx-auto">
            <img
              className="h-44 sm:h-52 md:h-[230px] w-auto max-w-[85vw] object-contain"
              src={currentGifSrc}
              alt="Happy Valentine celebration"
            />
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold mt-4 mb-2 text-rose-700 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
              style={{ fontFamily: "Charm, serif" }}
            >
              I Love You !!!
            </h1>
            <p
              className="text-3xl sm:text-4xl md:text-5xl font-medium text-zinc-900 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]"
              style={{ fontFamily: "Beau Rivage, serif" }}
            >
              You’re the love of my life.
            </p>
            <WordMarquee />
          </div>
        ) : (
          <div className="animate-fade-in-up flex flex-col items-center justify-center text-center w-full max-w-3xl mx-auto">
            {noCount > 0 && (
              <span className="mb-3 px-3.5 py-1 rounded-full text-xs sm:text-sm bg-rose-100/85 backdrop-blur-sm text-rose-700 border border-rose-300 shadow-sm">
                {noCount === 1
                  ? "1st hesitation 💔"
                  : `${noCount} hesitations — my heart is waiting 💕`}
              </span>
            )}

            <img
              className="h-44 sm:h-52 md:h-[230px] w-auto max-w-[85vw] object-contain"
              src={currentGifSrc}
              alt="Valentine animation"
            />

            <h1 className="text-3xl sm:text-5xl md:text-6xl my-5 px-2 text-center text-zinc-900 drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]">
              Will you be my Valentine?
            </h1>

            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-5 w-full px-2">
              <button
                onMouseEnter={() => spawnFloatingGifs(heartGif, "heart")}
                onMouseLeave={handleMouseLeave}
                onClick={handleYesClick}
                className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-bold py-2.5 px-6 rounded-xl shadow-lg hover:shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all duration-300 ease-out leading-tight max-w-[90vw]"
                style={{ fontSize: yesButtonFontSize }}
              >
                Yes
              </button>
              <button
                onMouseEnter={() => spawnFloatingGifs(sadGif, "sad")}
                onMouseLeave={handleMouseLeave}
                onClick={handleNoClick}
                className={`bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 rounded-xl text-white font-bold py-2.5 px-5 text-base sm:text-lg shadow-lg hover:shadow-rose-500/30 active:scale-95 transition-all duration-200 max-w-[90vw] break-words ${
                  shakeNo ? "animate-shake" : ""
                }`}
              >
                {noButtonText}
              </button>
            </div>
          </div>
        )}

        {/* Audio & Playback Control Dock */}
        <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 bg-white/75 backdrop-blur-md border border-rose-200 shadow-lg rounded-full px-3 py-1.5">
          {currentTrackTitle && (
            <div className="hidden sm:flex items-center gap-1.5 pr-1 text-xs text-rose-800 max-w-[160px] truncate">
              <BsMusicNoteBeamed className="shrink-0 animate-pulse" />
              <span className="truncate">{currentTrackTitle}</span>
            </div>
          )}

          {activePlaylist && (
            <button
              type="button"
              onClick={handleNextTrack}
              aria-label="Next song"
              title="Next song"
              className="p-1.5 rounded-full text-rose-700 hover:bg-rose-100 transition-colors"
            >
              <BsSkipForwardFill size={18} />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            title={isMuted ? "Unmute music" : "Mute music"}
            className="p-1.5 rounded-full text-zinc-800 hover:bg-rose-100 transition-colors"
          >
            {isMuted ? (
              <BsVolumeMuteFill size={20} />
            ) : (
              <BsVolumeUpFill size={20} />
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
              <BsArrowCounterclockwise size={18} />
            </button>
          )}
        </div>
      </main>
    </>
  );
}
