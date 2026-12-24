import { useEffect, useRef, useState } from "react";
import { BsX } from "react-icons/bs";
import {
  DEFAULT_POLAROID_PHOTOS,
  KEEPSAKE_PRESETS,
  THEME_OPTIONS,
  sanitizeField,
} from "../utils/birthdayKeepsakeConfig";
import { MODERN_BIRTHDAY_SONGS } from "../utils/birthdayMedia";
import {
  compressImageForUpload,
  isCloudinaryPhotoUrl,
  uploadBlobToCloudinary,
} from "../utils/cloudinaryUpload";
import { sanitizeRecipientName } from "../utils/getRecipientName";

export default function CustomizeKeepsakeDrawer({
  isOpen,
  onClose,
  config,
  onSave,
  onSaveAndShare,
  onApplyPreset,
  onThemeChange,
  onSongChange,
  onUploadPhoto,
}) {
  const [to, setTo] = useState(config.to);
  const [from, setFrom] = useState(config.from);
  const [showSince, setShowSince] = useState(config.showSince);
  const [sinceDate, setSinceDate] = useState(config.sinceDate);
  const [letter, setLetter] = useState(config.letter);
  const [reasons, setReasons] = useState(config.reasons);
  const [photos, setPhotos] = useState(config.photos);
  const [coupons, setCoupons] = useState(config.coupons);
  const [uploadState, setUploadState] = useState({});
  const wasOpenRef = useRef(false);

  // Sync draft fields ONLY when drawer transitions from closed -> open
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setTo(config.to);
      setFrom(config.from);
      setShowSince(config.showSince);
      setSinceDate(config.sinceDate);
      setLetter(config.letter);
      setReasons(config.reasons);
      setPhotos(config.photos);
      setCoupons(config.coupons);
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, config]);

  const handlePresetClick = (presetId) => {
    const p = KEEPSAKE_PRESETS[presetId];
    if (!p) return;
    setShowSince(p.showSince);
    setLetter(p.letter);
    setReasons([...p.reasons]);
    setCoupons(p.coupons.map((c) => ({ ...c, redeemed: false })));
    onApplyPreset?.(presetId);
  };

  if (!isOpen) return null;

  const isUploadingAny = Object.values(uploadState).some((st) => st?.loading);

  const buildCleanedPayload = () => ({
    to: sanitizeRecipientName(to) || "Maya",
    from: sanitizeRecipientName(from) || "Anas",
    showSince,
    sinceDate: /^\d{4}-\d{2}-\d{2}$/.test(sinceDate) ? sinceDate : config.sinceDate,
    letter: sanitizeField(letter, 500) || config.letter,
    reasons: reasons.map((r, i) => sanitizeField(r, 140) || config.reasons[i]),
    photos: photos.map((p, i) => ({
      ...config.photos[i],
      ...p,
      date: sanitizeField(p.date || "", 24),
      caption: sanitizeField(p.caption || "", 140),
    })),
    coupons: coupons.map((c, i) => ({
      ...c,
      title: sanitizeField(c.title, 60) || config.coupons[i].title,
    })),
  });

  const handlePhotoFileChange = async (idx, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadState((prev) => ({
      ...prev,
      [idx]: { loading: true, status: "Compressing & uploading...", ok: false },
    }));

    let previewDataUrl = "";
    try {
      const compressed = await compressImageForUpload(file);
      previewDataUrl = compressed.previewDataUrl;

      setPhotos((prev) =>
        prev.map((item, i) => (i === idx ? { ...item, src: previewDataUrl } : item))
      );

      const cloudUrl = await uploadBlobToCloudinary(compressed.blob);
      setPhotos((prev) =>
        prev.map((item, i) => (i === idx ? { ...item, src: cloudUrl } : item))
      );
      setUploadState((prev) => ({
        ...prev,
        [idx]: { loading: false, status: "Synced for share link", ok: true },
      }));
      onUploadPhoto?.(idx, cloudUrl, true);
    } catch (err) {
      if (previewDataUrl) {
        onUploadPhoto?.(idx, previewDataUrl, false);
      }
      setUploadState((prev) => ({
        ...prev,
        [idx]: {
          loading: false,
          status: `Local preview only (${err?.message || "Cloudinary upload failed"})`,
          ok: false,
        },
      }));
    }
  };

  const handleResetPhoto = (idx) => {
    const defaultSrc = DEFAULT_POLAROID_PHOTOS[idx]?.src;
    if (!defaultSrc) return;
    setPhotos((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, src: defaultSrc } : item))
    );
    setUploadState((prev) => {
      const next = { ...prev };
      delete next[idx];
      return next;
    });
    onUploadPhoto?.(idx, defaultSrc, true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-sm"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Customize Birthday Keepsake"
        className="relative z-10 w-full max-w-md h-full bg-white text-zinc-900 border-l border-zinc-200 shadow-2xl flex flex-col"
      >
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/70">
          <div>
            <h3 className="text-xl font-bold text-zinc-900">
              Customize Keepsake
            </h3>
            <p className="text-xs text-zinc-500">
              Choose color schema, preset, text &amp; photos
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customize drawer"
            className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 flex items-center justify-center transition-colors"
          >
            <BsX size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-5 text-left">
          {/* Preferred Color Schema Selector */}
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">
              Color Schema
            </span>
            <div className="grid grid-cols-2 gap-2">
              {THEME_OPTIONS.map((opt) => {
                const active = config.theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onThemeChange?.(opt.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transition-all ${
                      active
                        ? "bg-zinc-900 text-white border-zinc-900 shadow-sm"
                        : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-3 h-3 rounded-full shrink-0 border ${
                        opt.id === "midnight"
                          ? "bg-[#2d0b16] border-[#e6c38d]"
                          : "bg-rose-500 border-rose-200"
                      }`}
                    />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Background Song Selector */}
          <div>
            <label
              htmlFor="cfg-song"
              className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2"
            >
              Birthday Song
            </label>
            <select
              id="cfg-song"
              value={config.songIdx ?? 0}
              onChange={(e) => onSongChange?.(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-zinc-900 font-medium focus:outline-none focus:ring-2 focus:ring-zinc-400"
            >
              {MODERN_BIRTHDAY_SONGS.map((song, idx) => (
                <option key={song.id} value={idx}>
                  {song.title} — {song.artist} ({song.mood})
                </option>
              ))}
            </select>
          </div>

          {/* One-Click Presets */}
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">
              One-Click Preset
            </span>
            <div className="grid grid-cols-3 gap-2">
              {Object.values(KEEPSAKE_PRESETS).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset.id)}
                  className="py-2 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-xs font-semibold text-zinc-800 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Names */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="cfg-to"
                className="block text-[10px] uppercase tracking-[0.18em] font-bold text-zinc-500 mb-1"
              >
                To (Recipient)
              </label>
              <input
                id="cfg-to"
                type="text"
                maxLength={24}
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              />
            </div>
            <div>
              <label
                htmlFor="cfg-from"
                className="block text-[10px] uppercase tracking-[0.18em] font-bold text-zinc-500 mb-1"
              >
                From (Your Name)
              </label>
              <input
                id="cfg-from"
                type="text"
                maxLength={24}
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              />
            </div>
          </div>

          {/* Time We've Shared Toggle */}
          <div className="rounded-2xl bg-zinc-50 border border-zinc-200 p-3.5 space-y-2.5">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold text-zinc-800">
                Show &ldquo;Time We&apos;ve Shared&rdquo; Counter
              </span>
              <input
                type="checkbox"
                checked={showSince}
                onChange={(e) => setShowSince(e.target.checked)}
                className="w-4 h-4 accent-zinc-900 cursor-pointer"
              />
            </label>
            {showSince && (
              <input
                type="date"
                value={sinceDate}
                onChange={(e) => setSinceDate(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              />
            )}
          </div>

          {/* Love Letter */}
          <div>
            <label
              htmlFor="cfg-letter"
              className="block text-[10px] uppercase tracking-[0.18em] font-bold text-zinc-500 mb-1"
            >
              Love Letter Message
            </label>
            <textarea
              id="cfg-letter"
              rows={4}
              maxLength={500}
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-zinc-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-zinc-400 resize-none"
            />
          </div>

          {/* 6 Reasons Editor */}
          <div className="space-y-2">
            <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
              6 Reasons Cards
            </span>
            {reasons.map((text, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={140}
                value={text}
                onChange={(e) =>
                  setReasons((prev) =>
                    prev.map((item, i) => (i === idx ? e.target.value : item))
                  )
                }
                aria-label={`Reason card ${idx + 1}`}
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              />
            ))}
          </div>

          {/* Polaroid Memories Editor */}
          <div className="space-y-2.5">
            <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
              Polaroid Memories
            </span>
            {photos.map((photo, idx) => {
              const st = uploadState[idx];
              const isCloudPhoto = isCloudinaryPhotoUrl(photo.src);
              const isCustomLocal =
                typeof photo.src === "string" && photo.src.startsWith("data:");

              return (
                <div
                  key={photo.id ?? idx}
                  className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 space-y-2"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-700">
                    <div className="flex items-center gap-2">
                      <img
                        src={photo.src}
                        alt=""
                        className="w-7 h-7 rounded object-cover border border-zinc-200 bg-white"
                      />
                      <span>Memory 0{idx + 1}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {(isCloudPhoto || isCustomLocal) && (
                        <button
                          type="button"
                          onClick={() => handleResetPhoto(idx)}
                          className="text-[10px] text-zinc-500 hover:text-zinc-900 underline"
                        >
                          Reset
                        </button>
                      )}
                      <label className="cursor-pointer underline text-zinc-800 hover:text-zinc-950">
                        {st?.loading ? "Uploading..." : "Upload Photo"}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={Boolean(st?.loading)}
                          className="hidden"
                          onChange={(e) => handlePhotoFileChange(idx, e)}
                        />
                      </label>
                    </div>
                  </div>
                  {(st?.status || isCloudPhoto) && (
                    <p
                      className={`text-[10px] font-medium ${
                        st?.ok || isCloudPhoto
                          ? "text-emerald-700"
                          : st?.loading
                            ? "text-zinc-600"
                            : "text-amber-700"
                      }`}
                    >
                      {st?.status || "Synced to Cloudinary for share link"}
                    </p>
                  )}
                  <input
                    type="text"
                    maxLength={24}
                    value={photo.date || ""}
                    placeholder="Date"
                    onChange={(e) =>
                      setPhotos((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, date: e.target.value } : item
                        )
                      )
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                  <input
                    type="text"
                    maxLength={140}
                    value={photo.caption || ""}
                    placeholder="Caption"
                    onChange={(e) =>
                      setPhotos((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, caption: e.target.value } : item
                        )
                      )
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                </div>
              );
            })}
          </div>

          {/* Promise Vouchers Editor */}
          <div className="space-y-2">
            <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
              Promise Vouchers
            </span>
            {coupons.map((coupon, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={60}
                value={coupon.title}
                onChange={(e) =>
                  setCoupons((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, title: e.target.value } : item
                    )
                  )
                }
                aria-label={`Voucher ${idx + 1} title`}
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              />
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-zinc-200 bg-zinc-50 flex gap-2.5">
          <button
            type="button"
            disabled={isUploadingAny}
            onClick={() => onSave(buildCleanedPayload())}
            className="flex-1 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 disabled:opacity-60 text-white font-semibold text-xs shadow-sm transition-colors"
          >
            {isUploadingAny ? "Uploading Photos..." : "Apply Changes"}
          </button>
          <button
            type="button"
            disabled={isUploadingAny}
            onClick={() => onSaveAndShare(buildCleanedPayload())}
            className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-100 disabled:opacity-60 text-zinc-800 border border-zinc-300 font-semibold text-xs transition-colors"
          >
            Copy Share Link
          </button>
        </div>
      </aside>
    </div>
  );
}
