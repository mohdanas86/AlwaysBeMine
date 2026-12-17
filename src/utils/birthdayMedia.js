import peachBdayPair from "../assets/Birthday/Gifs/peach_bday_1.gif";
import peachMochiCake from "../assets/Birthday/Gifs/peach_mochi_cake.gif";
import peachGomaParty from "../assets/Birthday/Gifs/peach_goma_mochi.gif";
import peachHoldingCake from "../assets/Birthday/Gifs/peach_cat_pair.gif";
import catPartyHat from "../assets/Birthday/Gifs/cat_party_hat.gif";
import catPartyPop from "../assets/Birthday/Gifs/cat_party_pop.gif";
import catWishCake from "../assets/Birthday/Gifs/cat_wish_cake.gif";
import catCakeSurprised from "../assets/Birthday/Gifs/cat_cake_surprised.gif";
import catDanceDuo from "../assets/Birthday/Gifs/cat_bday_1.gif";
import catDanceGinger from "../assets/Birthday/Gifs/cat_bday_2.gif";

import untilIFoundYouAudio from "../assets/AudioTracks/Love_UntilIFoundYou.mp3";
import edPerfectAudio from "../assets/AudioTracks/Love_EDPerfect.mp3";
import dieWithASmileAudio from "../assets/AudioTracks/Rejection_DieWithASmile.mp3";
import joTumMereHoAudio from "../assets/AudioTracks/Love_JoTumMereHo.mp3";
import nadaaniyanAudio from "../assets/AudioTracks/Love_Nadaaniyan.mp3";
import loveMeLikeYouDoAudio from "../assets/AudioTracks/Love_LoveMeLikeYouDo.mp3";
import iLoveYouSoAudio from "../assets/AudioTracks/Love_TheWalters.mp3";

export const BIRTHDAY_MEMORIES = [
  {
    id: 0,
    number: "01",
    title: "Your warm laugh",
    caption:
      "The kind that turns an ordinary, tiring evening into a memory nobody wants to end.",
    accent: "#be185d",
    bg: "linear-gradient(145deg, #ffe4f0 0%, #fbcfe8 100%)",
    gif: peachBdayPair,
  },
  {
    id: 1,
    number: "02",
    title: "Your quiet strength",
    caption:
      "How steadily and kindly you show up for people you care about—even when you're tired.",
    accent: "#9f1239",
    bg: "linear-gradient(145deg, #fff1f2 0%, #fecdd3 100%)",
    gif: catWishCake,
  },
  {
    id: 2,
    number: "03",
    title: "The little talks",
    caption:
      "Late-night chats, random memes, and small moments that quietly become my favorite part of the day.",
    accent: "#b45309",
    bg: "linear-gradient(145deg, #fef3c7 0%, #fde68a 100%)",
    gif: peachMochiCake,
  },
  {
    id: 3,
    number: "04",
    title: "Everything ahead",
    caption:
      "Gentle mornings, safe hugs, answered prayers, and brighter chapters still waiting to unfold for you.",
    accent: "#831843",
    bg: "linear-gradient(145deg, #fae8ff 0%, #f5d0fe 100%)",
    gif: catCakeSurprised,
  },
];

export {
  peachBdayPair,
  peachMochiCake,
  peachGomaParty,
  peachHoldingCake,
  catPartyHat,
  catPartyPop,
  catWishCake,
  catCakeSurprised,
  catDanceDuo,
  catDanceGinger,
};

export const BIRTHDAY_FINALE_GIFS = [
  { src: peachGomaParty, alt: "Peach and Goma birthday party with banner and gifts" },
  { src: peachBdayPair, alt: "Two cats cheering in party hats" },
  { src: catWishCake, alt: "Cute cat pawing softly beside a birthday cake" },
  { src: peachMochiCake, alt: "Happy birthday mochi cat confetti popper" },
  { src: catPartyPop, alt: "Tiny kitten with birthday party hat and glowing candle" },
  { src: catDanceDuo, alt: "Two kittens dancing for happy birthday" },
  { src: catDanceGinger, alt: "Ginger cat doing a happy birthday dance" },
  { src: peachHoldingCake, alt: "Sweet cat delivering a birthday cake" },
];

export const MODERN_BIRTHDAY_SONGS = [
  {
    id: "until-i-found-you",
    title: "Until I Found You",
    artist: "Stephen Sanchez",
    mood: "Warm Vintage",
    src: untilIFoundYouAudio,
  },
  {
    id: "perfect",
    title: "Perfect",
    artist: "Ed Sheeran",
    mood: "Timeless Ballad",
    src: edPerfectAudio,
  },
  {
    id: "die-with-a-smile",
    title: "Die With A Smile",
    artist: "Lady Gaga & Bruno Mars",
    mood: "Romantic Duet",
    src: dieWithASmileAudio,
  },
  {
    id: "jo-tum-mere-ho",
    title: "Jo Tum Mere Ho",
    artist: "Anuv Jain",
    mood: "Acoustic Soul",
    src: joTumMereHoAudio,
  },
  {
    id: "nadaaniyan",
    title: "Nadaaniyan",
    artist: "Akshath",
    mood: "Soft Indie",
    src: nadaaniyanAudio,
  },
  {
    id: "love-me-like-you-do",
    title: "Love Me Like You Do",
    artist: "Ellie Goulding",
    mood: "Dream Pop",
    src: loveMeLikeYouDoAudio,
  },
  {
    id: "i-love-you-so",
    title: "I Love You So",
    artist: "The Walters",
    mood: "Chill Indie",
    src: iLoveYouSoAudio,
  },
];
