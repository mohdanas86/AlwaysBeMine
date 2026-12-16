import { useMemo, useRef, useState, useEffect } from "react";
import { BsArrowLeft, BsCheck2, BsClipboard, BsBoxArrowUpRight, BsShuffle } from "react-icons/bs";
import { buildStealthQuery, getRecipientName } from "./utils/getRecipientName.js";

const SAMPLE_NAMES = ["Anas", "Sana", "John", "Priya"];
const DEFAULT_NOISE = { utmSource: "direct", sid: "84920", version: "2.4", ref: "web", ts: "99102" };
const REF_OPTIONS = ["web", "app", "bio", "chat"];
const UTM_OPTIONS = ["direct", "share", "mobile", "feed"];

export default function HashPage() {
  const [nameInput, setNameInput] = useState("Anas");
  const [capitalizeFirst, setCapitalizeFirst] = useState(false);
  const [noiseParams, setNoiseParams] = useState(DEFAULT_NOISE);
  const [copiedMode, setCopiedMode] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const effectiveInput = useMemo(() => {
    const trimmed = nameInput.trimStart();
    if (!capitalizeFirst || !trimmed) return nameInput;
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }, [nameInput, capitalizeFirst]);

  const { cleanedName, query, tokens } = useMemo(
    () => buildStealthQuery(effectiveInput, noiseParams),
    [effectiveInput, noiseParams]
  );

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const fullUrl = query ? `${origin}/${query}` : origin;
  const decodedPreview = useMemo(() => getRecipientName(query), [query]);

  const handleCopy = async (text, mode) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedMode(null), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const handleShuffleNoise = () => {
    setNoiseParams({
      utmSource: UTM_OPTIONS[Math.floor(Math.random() * UTM_OPTIONS.length)],
      sid: String(Math.floor(10000 + Math.random() * 90000)),
      version: `${Math.floor(1 + Math.random() * 4)}.${Math.floor(Math.random() * 10)}`,
      ref: REF_OPTIONS[Math.floor(Math.random() * REF_OPTIONS.length)],
      ts: String(Math.floor(10000 + Math.random() * 90000)),
    });
  };

  const handleResetNoise = () => {
    setNoiseParams(DEFAULT_NOISE);
  };

  return (
    <main className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 sm:py-10 text-zinc-900">
      <div className="w-full max-w-2xl p-[1.5px] rounded-3xl bg-gradient-to-br from-rose-300 via-pink-100 to-rose-400 shadow-[0_20px_50px_-15px_rgba(190,18,60,0.4)]">
        <div className="rounded-[22px] bg-white/85 backdrop-blur-xl p-5 sm:p-8">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-rose-800 hover:text-rose-950 bg-rose-100/80 hover:bg-rose-200/80 border border-rose-200 rounded-full px-3.5 py-1.5 transition-colors"
            >
              <BsArrowLeft size={14} />
              <span>Back to Proposal</span>
            </a>
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
              /hash Link Builder
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl font-bold text-rose-950 mb-1"
            style={{ fontFamily: "Charm, serif" }}
          >
            Stealth Name Link Generator ✨
          </h1>
          <p className="text-xs sm:text-sm text-rose-900/80 mb-5">
            Splits her name into disguised <code className="px-1 py-0.5 rounded bg-rose-100 text-rose-800">p1, p2, p3...</code> parameters mixed with normal-looking tracking tags.
          </p>

          {/* Name Input */}
          <div className="space-y-3 mb-5">
            <label htmlFor="recipient-name-input" className="block text-sm font-semibold text-rose-950">
              Enter Name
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
                onClick={handleShuffleNoise}
                title="Randomize decoy tracking numbers"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-100 hover:bg-rose-200/85 text-rose-900 font-semibold px-4 py-2.5 text-sm border border-rose-200 transition-colors"
              >
                <BsShuffle size={15} />
                <span>Shuffle Noise</span>
              </button>
            </div>

            {/* Quick sample chips + options */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-rose-800/80 mr-1">Samples:</span>
                {SAMPLE_NAMES.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setNameInput(sample);
                      handleResetNoise();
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

          {/* Generated Link Output */}
          {query ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-rose-200 bg-rose-50/80 p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-rose-700">
                    Generated Link
                  </span>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white text-rose-800 border border-rose-200">
                    Decoded name: <strong>{decodedPreview}</strong>
                  </span>
                </div>

                <div className="rounded-xl bg-white border border-rose-200/90 p-3 text-xs sm:text-sm font-mono text-zinc-800 break-all select-all">
                  {fullUrl}
                </div>

                <div className="text-[11px] sm:text-xs font-mono text-rose-800/90 break-all bg-white/70 rounded-lg px-3 py-2 border border-rose-200/60">
                  {query}
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(fullUrl, "full")}
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 hover:from-rose-800 hover:via-rose-700 hover:to-pink-800 text-white font-semibold rounded-full px-4 py-2 text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    {copiedMode === "full" ? <BsCheck2 size={16} /> : <BsClipboard size={14} />}
                    <span>{copiedMode === "full" ? "Full Link Copied!" : "Copy Full Link"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(query, "query")}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-4 py-2 text-xs sm:text-sm shadow-sm transition-colors"
                  >
                    {copiedMode === "query" ? <BsCheck2 size={16} /> : <BsClipboard size={14} />}
                    <span>{copiedMode === "query" ? "Query Copied!" : "Copy ?Query Only"}</span>
                  </button>

                  <a
                    href={`/${query}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 text-rose-900 font-semibold rounded-full border border-rose-300 px-4 py-2 text-xs sm:text-sm shadow-sm transition-colors"
                  >
                    <span>Test Link</span>
                    <BsBoxArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* Character & Decoy Token Breakdown */}
              <div className="rounded-2xl border border-rose-200/80 bg-white/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-800 mb-2.5">
                  Parameter Breakdown ({cleanedName.length} name letters + decoy params)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {tokens.map((token, idx) => (
                    <span
                      key={`${token.key}-${idx}`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                        token.isNameChar
                          ? "bg-rose-100 text-rose-900 border-rose-300 font-semibold"
                          : "bg-zinc-100/90 text-zinc-600 border-zinc-200"
                      }`}
                    >
                      <span>{token.key}=</span>
                      <span>{token.value === " " ? "%20" : token.value}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center text-sm text-rose-800">
              Type any name above to generate its disguised link ✨
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
