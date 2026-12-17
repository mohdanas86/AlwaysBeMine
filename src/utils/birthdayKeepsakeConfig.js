import {
  catCakeSurprised,
  catWishCake,
  peachBdayPair,
  peachMochiCake,
} from "./birthdayMedia";
import {
  getCloudinaryDeliveryPrefix,
  isCloudinaryPhotoUrl,
} from "./cloudinaryUpload";
import { sanitizeRecipientName } from "./getRecipientName";

export const THEME_OPTIONS = [
  { id: "pink", label: "Proposal Pink" },
  { id: "midnight", label: "Midnight Rose" },
];

export const CHAPTER_LIST = [
  { id: 0, label: "01 / Velvet Dawn", navLabel: "Velvet Dawn" },
  { id: 1, label: "02 / 6 Reasons", navLabel: "6 Reasons" },
  { id: 2, label: "03 / Our Memories", navLabel: "Memories" },
  { id: 3, label: "04 / Love Letter", navLabel: "Love Letter" },
  { id: 4, label: "05 / Make a Wish", navLabel: "Birthday Cake" },
  { id: 5, label: "06 / Forever Yours", navLabel: "Forever Yours" },
];

export const KEEPSAKE_PRESETS = {
  wife: {
    id: "wife",
    label: "Wife 💍",
    showSince: true,
    letter:
      "Every year beside you makes me fall in love with you all over again. Thank you for being my calm in the chaos, my favorite laugh, and the heart of our home. Here is to a lifetime more of quiet mornings, wild dreams, and holding your hand through it all.",
    reasons: [
      "The way your smile instantly makes any room feel like home.",
      "Your gentle strength and how deeply you care for everyone you love.",
      "Our late-night talks that turn into my favorite memories.",
      "How effortlessly you turn ordinary days into pure magic.",
      "Your kindness, patience, and unwavering belief in us.",
      "Simply because doing life with you is my greatest gift.",
    ],
    coupons: [
      {
        title: "Candlelight Dinner Date",
        desc: "Your favorite restaurant or homemade feast by candlelight.",
      },
      {
        title: "Uninterrupted Cuddle & Movie",
        desc: "Phones away, cozy blanket, and your pick of movie.",
      },
      {
        title: "Spontaneous Weekend Getaway",
        desc: "One romantic escape planned completely by me.",
      },
    ],
  },
  crush: {
    id: "crush",
    label: "Crush 💘",
    showSince: false,
    letter:
      "I don't think you realize how brightly you light up every moment just by being yourself. Talking to you is honestly the best part of my day, and I wanted to make something special to celebrate how amazing you are. Happy Birthday—may this year bring you everything that makes your heart smile.",
    reasons: [
      "The effortless way you make me smile without even trying.",
      "Your energy—it genuinely makes every conversation brighter.",
      "That unforgettable laugh that stays in my head all day.",
      "How thoughtful, genuine, and refreshing you are.",
      "The little details you probably don't even know I notice.",
      "Because knowing you already feels like something truly special.",
    ],
    coupons: [
      {
        title: "Coffee & Long Walk",
        desc: "Your favorite drink on me, zero rush.",
      },
      {
        title: "Sunset Dinner Invitation",
        desc: "Good food, great music, and even better company.",
      },
      {
        title: "Full Honest Compliment Day",
        desc: "I tell you every reason you're completely unforgettable.",
      },
    ],
  },
  partner: {
    id: "partner",
    label: "Partner 💖",
    showSince: true,
    letter:
      "Thank you for being my safe place, my favorite adventure, and the person I want to tell every little story to. You make me feel deeply seen, supported, and loved every single day. Happy Birthday, my love—I can't wait to see everything we build together next.",
    reasons: [
      "How safely I can be my truest self around you.",
      "Your warmth, humor, and the way you always listen.",
      "Every small adventure feels ten times better with you.",
      "How proud I am of the person you are becoming.",
      "The peace I feel the second I hear your voice.",
      "Because my favorite place in the world is right next to you.",
    ],
    coupons: [
      {
        title: "Candlelight Dinner Date",
        desc: "A slow, dressed-up evening just for the two of us.",
      },
      {
        title: "Cozy Movie & Massage Night",
        desc: "Snacks ready, shoulders relaxed, your choice of film.",
      },
      {
        title: "Full Day Yes-To-You Pass",
        desc: "We do whatever makes you happiest from morning to night.",
      },
    ],
  },
};

export const DEFAULT_POLAROID_PHOTOS = [
  {
    id: 0,
    src: peachBdayPair,
    date: "May 14",
    caption: "The moment time slowed down and my heart chose yours.",
    bg: "linear-gradient(145deg, #ffe4f0 0%, #fbcfe8 100%)",
  },
  {
    id: 1,
    src: catWishCake,
    date: "August 02",
    caption: "Talking past midnight about dreams we are slowly bringing to life.",
    bg: "linear-gradient(145deg, #fff1f2 0%, #fecdd3 100%)",
  },
  {
    id: 2,
    src: peachMochiCake,
    date: "October 19",
    caption: "Coffee, laughter, and nowhere else in the world we needed to be.",
    bg: "linear-gradient(145deg, #fef3c7 0%, #fde68a 100%)",
  },
  {
    id: 3,
    src: catCakeSurprised,
    date: "Today",
    caption: "To every sunset, gentle morning, and quiet promise still waiting for us.",
    bg: "linear-gradient(145deg, #fae8ff 0%, #f5d0fe 100%)",
  },
];

export function sanitizeField(value = "", maxLen = 200) {
  return String(value)
    // eslint-disable-next-line no-control-regex
    .replace(/[<>`\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function serializePhotosForShare(photos = []) {
  const prefix = getCloudinaryDeliveryPrefix();
  return photos.slice(0, 4).map((p, idx) => {
    const def = DEFAULT_POLAROID_PHOTOS[idx] || {};
    const entry = {};
    const date = sanitizeField(p?.date || "", 24);
    const caption = sanitizeField(p?.caption || "", 140);
    if (date && date !== def.date) entry.d = date;
    if (caption && caption !== def.caption) entry.c = caption;
    if (prefix && isCloudinaryPhotoUrl(p?.src)) {
      const suffix = p.src.slice(prefix.length).trim();
      if (/^[A-Za-z0-9_./,-]{4,180}$/.test(suffix) && !suffix.includes("..")) {
        entry.u = suffix;
      }
    }
    return entry;
  });
}

function hydratePhotosFromShare(rawPhotos) {
  if (!Array.isArray(rawPhotos) || rawPhotos.length === 0) return undefined;
  const prefix = getCloudinaryDeliveryPrefix();
  return DEFAULT_POLAROID_PHOTOS.map((def, idx) => {
    const item = rawPhotos[idx];
    if (!item || typeof item !== "object") return def;
    let src = def.src;
    if (
      prefix &&
      typeof item.u === "string" &&
      /^[A-Za-z0-9_./,-]{4,180}$/.test(item.u) &&
      !item.u.includes("..")
    ) {
      src = `${prefix}${item.u}`;
    } else if (isCloudinaryPhotoUrl(item.src) && !/[<>"'\s]/.test(item.src)) {
      src = item.src;
    }
    return {
      ...def,
      src,
      date: item.d ? sanitizeField(item.d, 24) : def.date,
      caption: item.c ? sanitizeField(item.c, 140) : def.caption,
    };
  });
}

export function encodeLoveShare(payload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeLoveShare(hashStr = "") {
  const prefix = hashStr.startsWith("#love=")
    ? "#love="
    : hashStr.startsWith("#bday=")
      ? "#bday="
      : "";
  if (!prefix) return null;

  try {
    const raw = hashStr.slice(prefix.length).replace(/-/g, "+").replace(/_/g, "/");
    const padded = raw.padEnd(raw.length + ((4 - (raw.length % 4)) % 4), "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data !== "object") return null;

    return {
      theme: data.theme === "midnight" ? "midnight" : data.theme === "pink" ? "pink" : undefined,
      songIdx:
        typeof data.songIdx === "number" && Number.isInteger(data.songIdx) && data.songIdx >= 0
          ? data.songIdx
          : undefined,
      to: sanitizeRecipientName(data.to || ""),
      from: sanitizeRecipientName(data.from || ""),
      showSince: typeof data.showSince === "boolean" ? data.showSince : undefined,
      sinceDate:
        typeof data.sinceDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.sinceDate)
          ? data.sinceDate
          : undefined,
      letter: data.letter ? sanitizeField(data.letter, 500) : undefined,
      reasons:
        Array.isArray(data.reasons) && data.reasons.length === 6
          ? data.reasons.map((r) => sanitizeField(r, 140))
          : undefined,
      photos: hydratePhotosFromShare(data.photos),
      coupons:
        Array.isArray(data.coupons) && data.coupons.length === 3
          ? data.coupons.map((c) => ({
              title: sanitizeField(c.t || c.title || "Sweet Surprise", 60),
              desc: sanitizeField(c.d || c.desc || "Valid forever with love.", 140),
              redeemed: false,
            }))
          : undefined,
    };
  } catch {
    return null;
  }
}

export function downloadVibrantKeepsakePng({ to, from, letter, theme = "pink" }) {
  if (typeof document === "undefined") return;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isMidnight = theme === "midnight";

  if (isMidnight) {
    const grad = ctx.createRadialGradient(540, 320, 80, 540, 675, 900);
    grad.addColorStop(0, "#3a0e1d");
    grad.addColorStop(0.55, "#1a070d");
    grad.addColorStop(1, "#0f0408");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = "rgba(230,195,141,0.45)";
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, 984, 1254);

    ctx.fillStyle = "#e6c38d";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MIDNIGHT ROSE KEEPSAKE", 540, 190);

    ctx.fillStyle = "#fdf6f0";
    ctx.font = "italic 78px Georgia, serif";
    ctx.fillText("Happy Birthday", 540, 310);

    ctx.fillStyle = "#f5e1be";
    ctx.font = "italic 96px Georgia, serif";
    ctx.fillText(to || "Gorgeous", 540, 420);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, "#ffe4f0");
    grad.addColorStop(0.35, "#ffc4df");
    grad.addColorStop(0.7, "#ff93c3");
    grad.addColorStop(1, "#f64a8a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
    ctx.fillRect(64, 64, 952, 1222);

    ctx.strokeStyle = "rgba(225, 29, 72, 0.45)";
    ctx.lineWidth = 4;
    ctx.strokeRect(64, 64, 952, 1222);

    ctx.fillStyle = "#be185d";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("POOKIETAP BIRTHDAY KEEPSAKE", 540, 185);

    ctx.fillStyle = "#4c0519";
    ctx.font = "italic 76px Georgia, serif";
    ctx.fillText("Happy Birthday", 540, 300);

    ctx.fillStyle = "#e11d48";
    ctx.font = "italic 96px Georgia, serif";
    ctx.fillText(to || "Gorgeous", 540, 415);
  }

  ctx.fillStyle = isMidnight ? "rgba(244,182,194,0.88)" : "#881337";
  ctx.font = "italic 30px Georgia, serif";
  const words = String(letter || "").split(" ");
  let line = "";
  let y = 555;
  for (let i = 0; i < words.length; i += 1) {
    const test = `${line}${words[i]} `;
    if (ctx.measureText(test).width > 800) {
      ctx.fillText(line.trim(), 540, y);
      line = `${words[i]} `;
      y += 48;
      if (y > 960) break;
    } else {
      line = test;
    }
  }
  if (y <= 960 && line.trim()) {
    ctx.fillText(line.trim(), 540, y);
  }

  ctx.fillStyle = isMidnight ? "#e6c38d" : "#be185d";
  ctx.font = "italic 52px Georgia, serif";
  ctx.fillText(`Forever yours, ${from || "Anas"}`, 540, 1140);

  ctx.fillStyle = isMidnight
    ? "rgba(253,246,240,0.48)"
    : "rgba(136, 19, 55, 0.65)";
  ctx.font = "400 20px system-ui, sans-serif";
  ctx.fillText(
    new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    540,
    1210
  );

  const link = document.createElement("a");
  const safeFile = (to || "Birthday").replace(/[^a-zA-Z0-9_-]+/g, "-");
  link.download = `PookieTap-Birthday-${safeFile}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
