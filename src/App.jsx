import { lazy, Suspense, useEffect, useMemo } from "react";
import CustomCursor from "./CustomCursor.jsx";
import HomePage from "./HomePage.jsx";
import { getRecipientName } from "./utils/getRecipientName.js";

const ProposalPage = lazy(() => import("./ProposalPage.jsx"));
const Birthday3DPage = lazy(() => import("./Birthday3DPage.jsx"));
const HashPage = lazy(() => import("./HashPage.jsx"));
const NotFoundPage = lazy(() => import("./NotFoundPage.jsx"));

const AMBIENT_SPARKLES = [
  { id: 0, top: "10%", left: "6%", symbol: "❤️", size: "24px", duration: "6s", delay: "0s" },
  { id: 1, top: "14%", left: "88%", symbol: "✨", size: "26px", duration: "5.2s", delay: "0.8s" },
  { id: 2, top: "76%", left: "5%", symbol: "🤍", size: "24px", duration: "6.8s", delay: "1.4s" },
  { id: 3, top: "78%", left: "89%", symbol: "💖", size: "26px", duration: "5.8s", delay: "0.5s" },
  { id: 4, top: "44%", left: "4%", symbol: "✨", size: "22px", duration: "7s", delay: "1.9s" },
  { id: 5, top: "42%", left: "91%", symbol: "💘", size: "24px", duration: "6.4s", delay: "1.1s" },
];

function PinkMeshBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen z-0 overflow-hidden pointer-events-none"
      style={{
        background:
          "linear-gradient(135deg, #ffe4f0 0%, #ffc4df 34%, #ff93c3 68%, #f64a8a 100%)",
      }}
    >
      <div
        className="animate-aura absolute -top-28 -left-24 w-[65vw] h-[65vw] max-w-[620px] max-h-[620px] rounded-full blur-3xl opacity-45"
        style={{
          background: "radial-gradient(circle, #ff2e93 0%, rgba(255,46,147,0) 70%)",
        }}
      />
      <div
        className="animate-aura-reverse absolute -top-20 -right-24 w-[60vw] h-[60vw] max-w-[560px] max-h-[560px] rounded-full blur-3xl opacity-45"
        style={{
          background: "radial-gradient(circle, #f64a8a 0%, rgba(246,74,138,0) 70%)",
        }}
      />
      <div
        className="animate-aura-reverse absolute -bottom-32 -left-20 w-[60vw] h-[60vw] max-w-[580px] max-h-[580px] rounded-full blur-3xl opacity-45"
        style={{
          background: "radial-gradient(circle, #e0115f 0%, rgba(224,17,95,0) 70%)",
        }}
      />
      <div
        className="animate-aura absolute -bottom-28 -right-20 w-[68vw] h-[68vw] max-w-[640px] max-h-[640px] rounded-full blur-3xl opacity-50"
        style={{
          background: "radial-gradient(circle, #ec4899 0%, rgba(236,72,153,0) 70%)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[75vw] max-w-[680px] max-h-[680px] rounded-full blur-3xl opacity-50"
        style={{
          background: "radial-gradient(circle, #fff0f6 0%, rgba(255,240,246,0) 70%)",
        }}
      />
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay">
        <filter id="bgGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#bgGrain)" />
      </svg>
    </div>
  );
}

function AmbientSparklesOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen z-20 overflow-hidden pointer-events-none"
    >
      {AMBIENT_SPARKLES.map((item) => (
        <span
          key={item.id}
          className="animate-ambient absolute select-none"
          style={{
            top: item.top,
            left: item.left,
            fontSize: item.size,
            filter:
              "drop-shadow(0 0 8px rgba(255, 255, 255, 0.95)) drop-shadow(0 2px 6px rgba(131, 24, 67, 0.4))",
            animationDelay: item.delay,
            "--float-duration": item.duration,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}

const HOME_META = {
  Component: HomePage,
  canonicalPath: "/",
  description:
    "Send a free cute cat proposal, birthday keepsake, or personalized pookie link with no login. Share easily on WhatsApp, Instagram DM, or SMS.",
  ogTitle: "PookieTap: Free Cute Cat Proposal and Surprise Links",
  ogDescription:
    "Create a free personalized proposal link or interactive birthday keepsake with photos and music, ready for WhatsApp and Instagram.",
};

const BIRTHDAY_META = {
  Component: Birthday3DPage,
  canonicalPath: "/birthday",
  description:
    "Send a free birthday keepsake with a love timer, flip cards, Polaroid photos, love letter, candle cake, sky lanterns, and music. No login needed.",
  ogTitle: "Happy Birthday! I Made a Surprise Keepsake for You",
  ogDescription:
    "Open your interactive birthday card with memories, a private letter, candles to blow out, and a playlist made for you.",
};

const ROUTE_CONFIG = {
  "/": HOME_META,
  "/home": HOME_META,
  "/proposal": {
    Component: ProposalPage,
    canonicalPath: "/proposal",
    description:
      "Ask your crush or partner out with a cute cat yes-or-no proposal link featuring romantic music, playful reactions, and quick WhatsApp replies.",
    ogTitle: "Hey, I Have Something to Ask You",
    ogDescription:
      "I put together a sweet little page just for you. Open this when you have a free minute.",
  },
  "/birthday": BIRTHDAY_META,
  "/birthday-3d": BIRTHDAY_META,
  "/hash": {
    Component: HashPage,
    canonicalPath: "/hash",
    description:
      "Create a custom-name proposal or birthday link in seconds with no login. Copy and share your surprise on WhatsApp, Instagram DM, or SMS.",
    ogTitle: "Free Personalized Surprise Link Maker | PookieTap",
    ogDescription:
      "Type their name, pick an occasion, and get a free shareable surprise link in seconds with no sign-up.",
  },
};

function upsertMetaTag(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function App() {
  const normalizedPath =
    typeof window !== "undefined"
      ? window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/"
      : "/";
  const hasPersonalizedName = useMemo(() => Boolean(getRecipientName()), []);

  // Keep existing personalized root links (/?utm_source=...&p1=... or /?name=...) opening ProposalPage directly
  const resolvedRoute =
    normalizedPath === "/" && hasPersonalizedName
      ? ROUTE_CONFIG["/proposal"]
      : ROUTE_CONFIG[normalizedPath] || null;
  const isNotFound = !resolvedRoute;
  const isBirthdayRoute = resolvedRoute?.canonicalPath === "/birthday";
  const ActivePage = resolvedRoute ? resolvedRoute.Component : NotFoundPage;

  useEffect(() => {
    if (normalizedPath === "/birthday-3d") {
      window.history.replaceState(
        null,
        "",
        `/birthday${window.location.search}${window.location.hash}`
      );
    }
  }, [normalizedPath]);

  useEffect(() => {
    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.setAttribute(
        "content",
        isNotFound
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      );
    }

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (isNotFound) {
      if (existingCanonical) existingCanonical.remove();
      return;
    }

    const isLocalhost =
      window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    const canonicalOrigin = isLocalhost ? window.location.origin : "https://pookietap.online";
    const canonicalUrl = `${canonicalOrigin}${resolvedRoute.canonicalPath}`;

    let canonicalEl = existingCanonical;
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    upsertMetaTag("name", "description", resolvedRoute.description);
    upsertMetaTag("property", "og:url", canonicalUrl);
    upsertMetaTag("property", "og:title", resolvedRoute.ogTitle);
    upsertMetaTag("property", "og:description", resolvedRoute.ogDescription);
    upsertMetaTag("name", "twitter:title", resolvedRoute.ogTitle);
    upsertMetaTag("name", "twitter:description", resolvedRoute.ogDescription);
  }, [isNotFound, resolvedRoute]);

  return (
    <>
      <CustomCursor />
      <PinkMeshBackground />
      {!isBirthdayRoute && <AmbientSparklesOverlay />}
      <Suspense fallback={null}>
        <ActivePage />
      </Suspense>
    </>
  );
}
