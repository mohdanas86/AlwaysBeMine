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

import happyBdayCardAudio from "../assets/Birthday/Audio/happy_birthday_card.mp3";
import happyBdaySynthAudio from "../assets/Birthday/Audio/happy_birthday_synth.mp3";
import mixkitParty1Audio from "../assets/Birthday/Audio/mixkit_party_1.mp3";
import mixkitParty2Audio from "../assets/Birthday/Audio/mixkit_party_2.mp3";
import mixkitHappy2Audio from "../assets/Birthday/Audio/mixkit_happy_2.mp3";

import sfxHappyPop from "../assets/Birthday/Audio/sfx_happy_1.mp3";
import sfxHappyReveal from "../assets/Birthday/Audio/sfx_happy_2.mp3";
import sfxPartyCheer from "../assets/Birthday/Audio/sfx_party_1.mp3";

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

export const BIRTHDAY_MUSIC = [
  { src: happyBdayCardAudio, title: "Happy Birthday Music Box" },
  { src: mixkitParty1Audio, title: "Birthday Party Pop" },
  { src: happyBdaySynthAudio, title: "Happy Birthday To You" },
  { src: mixkitHappy2Audio, title: "Golden Sunshine" },
  { src: mixkitParty2Audio, title: "Confetti Groove" },
];

export const BIRTHDAY_SFX = {
  pop: sfxHappyPop,
  reveal: sfxHappyReveal,
  party: sfxPartyCheer,
};
