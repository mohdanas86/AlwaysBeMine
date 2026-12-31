import { useMemo, useRef, useState, useEffect } from "react";
import { BsArrowLeft, BsCheck2, BsClipboard, BsBoxArrowUpRight, BsShuffle } from "react-icons/bs";
import { buildStealthQuery } from "./utils/getRecipientName.js";
import { copyToClipboard } from "./utils/copyToClipboard.js";

const SAMPLE_NAMES = ["Anas", "Sana", "John", "Priya"];
const DEFAULT_PARAMS = { utmSource: "direct", sid: "84920", version: "2.4", ref: "web", ts: "99102" };
const REF_OPTIONS = ["web", "app", "bio", "chat"];
const UTM_OPTIONS = ["direct", "share", "mobile", "feed"];
const OCCASION_OPTIONS = [
  { id: "proposal", label: "Proposal / Crush 💕", path: "/proposal" },
  { id: "birthday", label: "Birthday Surprise 🎂", path: "/birthday" },
];

export default function HashPage() {
  const initialOccasion =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search)
      .get("occasion")
      ?.toLowerCase()
      ?.startsWith("birthday")
      ? "birthday"
      : "proposal";

  const [occasion, setOccasion] = useState(initialOccasion);
  const [includeName, setIncludeName] = useState(true);
  const [nameInput, setNameInput] = useState("Anas");
  const [capitalizeFirst, setCapitalizeFirst] = useState(false);
  const [linkParams, setLinkParams] = useState(DEFAULT_PARAMS);
  const [copiedMode, setCopiedMode] = useState(null);
  const [copyError, setCopyError] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    document.title = "Free Personalized Surprise Link Maker | PookieTap";
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const effectiveInput = useMemo(() => {
    const trimmed = nameInput.trimStart();
    if (!capitalizeFirst || !trimmed) return nameInput;
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }, [nameInput, capitalizeFirst]);

  const selectedOccasion =
    OCCASION_OPTIONS.find((item) => item.id === occasion) || OCCASION_OPTIONS[0];

  const { cleanedName, query } = useMemo(
    () => buildStealthQuery(effectiveInput, linkParams),
    [effectiveInput, linkParams]
  );

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const relativeTarget = includeName
    ? query
      ? `${selectedOccasion.path}${query}`
      : ""
    : selectedOccasion.path;
  const fullUrl = relativeTarget ? `${origin}${relativeTarget}` : "";

  const handleCopy = async (text, mode) => {
    if (!text) return;
    const ok = await copyToClipboard(text);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    if (ok) {
      setCopyError(false);
      setCopiedMode(mode);
      copyTimerRef.current = setTimeout(() => setCopiedMode(null), 2000);
    } else {
      setCopiedMode(null);
      setCopyError(true);
      copyTimerRef.current = setTimeout(() => setCopyError(false), 3500);
    }
  };

  const handleRefreshLink = () => {
    setLinkParams({
      utmSource: UTM_OPTIONS[Math.floor(Math.random() * UTM_OPTIONS.length)],
      sid: String(Math.floor(10000 + Math.random() * 90000)),
      version: `${Math.floor(1 + Math.random() * 4)}.${Math.floor(Math.random() * 10)}`,
      ref: REF_OPTIONS[Math.floor(Math.random() * REF_OPTIONS.length)],
      ts: String(Math.floor(10000 + Math.random() * 90000)),
    });
  };

  const handleResetParams = () => {
    setLinkParams(DEFAULT_PARAMS);
  };

  return (
    <main className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 sm:py-10 text-zinc-900">
      <div className="w-full max-w-2xl p-[1.5px] rounded-3xl bg-gradient-to-br from-rose-300 via-pink-100 to-rose-400 shadow-[0_20px_50px_-15px_rgba(190,18,60,0.4)]">
        <div className="rounded-[22px] bg-white/85 backdrop-blur-xl p-5 sm:p-8">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-rose-800 hover:text-rose-950 bg-rose-100/80 hover:bg-rose-200/80 border border-rose-200 rounded-full px-3.5 py-1.5 transition-colors"
              >
                <BsArrowLeft size={14} />
                <span>Home</span>
              </a>
              <a
                href="/proposal"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-rose-800 hover:text-rose-950 bg-white/90 hover:bg-rose-50 border border-rose-200 rounded-full px-3.5 py-1.5 transition-colors"
              >
                <span>Proposal 💕</span>
              </a>
              <a
                href="/birthday"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-rose-800 hover:text-rose-950 bg-white/90 hover:bg-rose-50 border border-rose-200 rounded-full px-3.5 py-1.5 transition-colors"
              >
                <span>Birthday 🎂</span>
              </a>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
              <img
                src="/pookietap-icon.png"
                alt=""
                width={18}
                height={18}
                decoding="async"
                className="w-[18px] h-[18px] rounded object-cover shadow-sm"
              />
              <span>PookieTap Link Builder</span>
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl font-bold text-rose-950 mb-1"
            style={{ fontFamily: "Charm, serif" }}
          >
            Create Share Link ✨
          </h1>
          <p className="text-xs sm:text-sm text-rose-900/80 mb-5">
            Choose an occasion and share a free pookie link (no login) with or without a name on WhatsApp, Instagram DM, or SMS.
          </p>

          {/* Occasion & Personalization Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-rose-800 mb-1.5">
                1. Occasion
              </span>
              <div className="flex flex-wrap gap-2">
                {OCCASION_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOccasion(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                      occasion === item.id
                        ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                        : "bg-white/90 text-rose-900 border-rose-200 hover:bg-rose-50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-rose-800 mb-1.5">
                2. Personalization
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setIncludeName(true)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    includeName
                      ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                      : "bg-white/90 text-rose-900 border-rose-200 hover:bg-rose-50"
                  }`}
                >
                  With Name ✨
                </button>
                <button
                  type="button"
                  onClick={() => setIncludeName(false)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    !includeName
                      ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                      : "bg-white/90 text-rose-900 border-rose-200 hover:bg-rose-50"
                  }`}
                >
                  Without Name 🌐
                </button>
              </div>
            </div>
          </div>

          {/* Name Input */}
          {includeName && (
            <div className="space-y-3 mb-5">
            <label htmlFor="recipient-name-input" className="block text-sm font-semibold text-rose-950">
              Name
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="recipient-name-input"
                type="text"
                maxLength={24}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Anas, Sana, John, Priya..."
                className="flex-1 rounded-xl border border-rose-300 bg-white/95 px-4 py-2.5 text-base text-rose-950 placeholder:text-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/60 shadow-sm"
              />
              <button
                type="button"
                onClick={handleRefreshLink}
                title="Generate a fresh link variant"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-100 hover:bg-rose-200/85 text-rose-900 font-semibold px-4 py-2.5 text-sm border border-rose-200 transition-colors"
              >
                <BsShuffle size={15} />
                <span>New Variant</span>
              </button>
            </div>

            {/* Quick sample chips + options */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-rose-800/80 mr-1">Quick fill:</span>
                {SAMPLE_NAMES.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setNameInput(sample);
                      handleResetParams();
                    }}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                      cleanedName.toLowerCase() === sample.toLowerCase()
                        ? "bg-rose-600 text-white border-rose-600"
                        : "bg-white/90 text-rose-800 border-rose-200 hover:bg-rose-100"
                    }`}
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <label className="inline-flex items-center gap-1.5 text-xs text-rose-900 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={capitalizeFirst}
                  onChange={(e) => setCapitalizeFirst(e.target.checked)}
                  className="accent-rose-600 rounded"
                />
                <span>Capitalize first letter</span>
              </label>
            </div>
          </div>
          )}

          {/* Generated Link Output */}
          {fullUrl ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50/80 p-4 space-y-3">
              <span className="block text-xs font-semibold uppercase tracking-wider text-rose-700">
                {includeName ? "Personalized Link" : "Universal Link (Works for Anyone)"}
              </span>

              <div className="rounded-xl bg-white border border-rose-200/90 p-3 text-xs sm:text-sm font-mono text-zinc-800 break-all select-all">
                {fullUrl}
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopy(fullUrl, "full")}
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full px-4 py-2 text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                >
                  {copiedMode === "full" ? <BsCheck2 size={16} /> : <BsClipboard size={14} />}
                  <span>{copiedMode === "full" ? "Link Copied!" : "Copy Link"}</span>
                </button>

                {includeName && query && (
                  <button
                    type="button"
                    onClick={() => handleCopy(query, "query")}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-4 py-2 text-xs sm:text-sm shadow-sm transition-colors"
                  >
                    {copiedMode === "query" ? <BsCheck2 size={16} /> : <BsClipboard size={14} />}
                    <span>{copiedMode === "query" ? "Params Copied!" : "Copy Query"}</span>
                  </button>
                )}

                <a
                  href={relativeTarget}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-4 py-2 text-xs sm:text-sm shadow-sm transition-colors"
                >
                  <span>Open Link</span>
                  <BsBoxArrowUpRight size={13} />
                </a>
              </div>
              {copyError && (
                <p role="alert" className="text-xs font-medium text-rose-800 pt-1">
                  Could not auto-copy on this browser. Please select the link box above and copy it manually.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center text-sm text-rose-800">
              Type a name above to create a link ✨
            </div>
          )}

          {/* Share use-cases for search visitors (without revealing link internals) */}
          <section aria-label="Who can you share this with" className="mt-6 pt-5 border-t border-rose-200/70">
            <h2 className="text-sm sm:text-base font-bold text-rose-950 mb-3">
              Made for Every Special Person 💕
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left">
              <div className="rounded-xl bg-rose-50/75 border border-rose-200/70 p-3">
                <h3 className="text-xs font-bold text-rose-900 mb-1">Partner &amp; Crush ❤️</h3>
                <p className="text-xs text-rose-800/85 leading-relaxed">
                  Ask them out or plan a sweet surprise with cute cat reactions and romantic songs.
                </p>
              </div>
              <div className="rounded-xl bg-rose-50/75 border border-rose-200/70 p-3">
                <h3 className="text-xs font-bold text-rose-900 mb-1">Besties &amp; Friends 🫶</h3>
                <p className="text-xs text-rose-800/85 leading-relaxed">
                  Send a playful personalized link to make your best friend smile on any day.
                </p>
              </div>
              <div className="rounded-xl bg-rose-50/75 border border-rose-200/70 p-3">
                <h3 className="text-xs font-bold text-rose-900 mb-1">Instant Sharing 💬</h3>
                <p className="text-xs text-rose-800/85 leading-relaxed">
                  Copy once and send anywhere — WhatsApp, Instagram DM, Snapchat, or SMS.
                </p>
              </div>
            </div>
          </section>

          <nav
            aria-label="Site info links"
            className="mt-5 pt-4 border-t border-rose-200/60 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-rose-800"
          >
            <a href="/blog" className="hover:text-rose-950 underline decoration-rose-300 underline-offset-2">
              Blog
            </a>
            <span aria-hidden="true" className="text-rose-300">•</span>
            <a href="/about" className="hover:text-rose-950 underline decoration-rose-300 underline-offset-2">
              About
            </a>
            <span aria-hidden="true" className="text-rose-300">•</span>
            <a href="/privacy" className="hover:text-rose-950 underline decoration-rose-300 underline-offset-2">
              Privacy
            </a>
            <span aria-hidden="true" className="text-rose-300">•</span>
            <a href="/terms" className="hover:text-rose-950 underline decoration-rose-300 underline-offset-2">
              Terms
            </a>
            <span aria-hidden="true" className="text-rose-300">•</span>
            <a href="/contact" className="hover:text-rose-950 underline decoration-rose-300 underline-offset-2">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </main>
  );
}
