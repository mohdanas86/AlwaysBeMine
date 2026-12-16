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
