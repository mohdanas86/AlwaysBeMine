export function getExportPalette(theme) {
  if (theme === "midnight") {
    return {
      isMidnight: true,
      bgTop: "#2d0b16",
      bgMid: "#1a070d",
      bgBot: "#0f0408",
      frameStroke: "rgba(230, 195, 141, 0.48)",
      cardFill: "rgba(45, 11, 22, 0.84)",
      cardAltFill: "rgba(253, 246, 240, 0.96)",
      cardBorder: "rgba(230, 195, 141, 0.42)",
      title: "#fdf6f0",
      accent: "#e6c38d",
      accentSoft: "#f5e1be",
      blush: "#f4b6c2",
      crimson: "#c94c65",
      body: "rgba(253, 246, 240, 0.88)",
      muted: "rgba(253, 246, 240, 0.56)",
      darkInk: "#1a070d",
      darkMuted: "#5c2738",
      parchmentTop: "#fffaf4",
      parchmentBot: "#f6ebdf",
    };
  }

  return {
    isMidnight: false,
    bgTop: "#ffe4f0",
    bgMid: "#ffc4df",
    bgBot: "#f64a8a",
    frameStroke: "rgba(225, 29, 72, 0.35)",
    cardFill: "rgba(255, 255, 255, 0.9)",
    cardAltFill: "rgba(255, 255, 255, 0.96)",
    cardBorder: "rgba(244, 114, 182, 0.48)",
    title: "#4c0519",
    accent: "#be123c",
    accentSoft: "#e11d48",
    blush: "#db2777",
    crimson: "#9f1239",
    body: "#881337",
    muted: "rgba(136, 19, 55, 0.65)",
    darkInk: "#4c0519",
    darkMuted: "#9f1239",
    parchmentTop: "#ffffff",
    parchmentBot: "#fff1f6",
  };
}

export function drawBackgroundAndFrame(ctx, w, h, p) {
  const grad = ctx.createLinearGradient(0, 0, w * 0.65, h);
  grad.addColorStop(0, p.bgTop);
  grad.addColorStop(0.52, p.bgMid);
  grad.addColorStop(1, p.bgBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient glow
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.25, 40, w * 0.5, h * 0.35, w * 0.72);
  glow.addColorStop(
    0,
    p.isMidnight ? "rgba(230, 195, 141, 0.14)" : "rgba(255, 255, 255, 0.55)"
  );
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const margin = 36;
  ctx.strokeStyle = p.frameStroke;
  ctx.lineWidth = 3;
  drawRoundRectPath(ctx, margin, margin, w - margin * 2, h - margin * 2, 28);
  ctx.stroke();
}

export function drawRoundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function fillRoundedCard(ctx, x, y, w, h, r, fill, stroke, lineWidth = 2) {
  drawRoundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function drawWrappedLines(
  ctx,
  text,
  centerX,
  startY,
  maxWidth,
  lineHeight,
  maxLines = 12,
  align = "center"
) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    } else {
      current = candidate;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  ctx.textAlign = align;
  lines.forEach((line, idx) => {
    ctx.fillText(line, centerX, startY + idx * lineHeight);
  });
  return startY + lines.length * lineHeight;
}

export function drawImageCover(ctx, img, x, y, w, h) {
  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.save();
  drawRoundRectPath(ctx, x, y, w, h, 10);
  ctx.clip();
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

export function loadImageSafe(src) {
  return new Promise((resolve) => {
    if (!src || typeof Image === "undefined") {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = setTimeout(() => resolve(null), 3500);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

export function paintStepHeader(ctx, x, y, w, eyebrow, title, p) {
  ctx.textAlign = "center";
  ctx.fillStyle = p.accent;
  ctx.font = '600 18px Inter, "Segoe UI", sans-serif';
  ctx.fillText(eyebrow.toUpperCase(), x + w / 2, y);

  ctx.fillStyle = p.title;
  ctx.font = '700 44px "Playfair Display", Georgia, serif';
  ctx.fillText(title, x + w / 2, y + 52);
}

function paintStep1Timer(ctx, x, y, w, h, p, data) {
  const cx = x + w / 2;
  ctx.textAlign = "center";

  ctx.fillStyle = p.accent;
  ctx.font = '600 18px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    `CHAPTER ONE  •  ${p.isMidnight ? "MIDNIGHT ROSE KEEPSAKE" : "BIRTHDAY KEEPSAKE"}`,
    cx,
    y + 44
  );

  ctx.fillStyle = p.title;
  ctx.font = 'italic 54px "Playfair Display", Georgia, serif';
  ctx.fillText("Happy Birthday,", cx, y + 114);

  ctx.fillStyle = p.accent;
  ctx.font = '76px "Great Vibes", Georgia, cursive';
  ctx.fillText(data.to || "Maya", cx, y + 194);

  ctx.fillStyle = p.body;
  ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
  drawWrappedLines(
    ctx,
    "Every moment with you feels like velvet, candlelight, and a favorite song playing softly in the dark.",
    cx,
    y + 244,
    w - 140,
    34,
    2
  );

  // Live Timer Summary Card
  const boxW = Math.min(w - 110, 760);
  const boxH = 164;
  const boxX = cx - boxW / 2;
  const boxY = y + Math.max(300, h - 220);

  fillRoundedCard(ctx, boxX, boxY, boxW, boxH, 24, p.cardFill, p.cardBorder, 2);

  ctx.fillStyle = p.accent;
  ctx.font = '600 16px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    data.showSince ? `TIME WE'VE SHARED (SINCE ${data.sinceDate})` : "BIRTHDAY CELEBRATION EDITION",
    cx,
    boxY + 38
  );

  if (data.showSince && data.sharedTime) {
    const units = [
      { v: String(data.sharedTime.years), l: "YRS" },
      { v: String(data.sharedTime.days), l: "DAYS" },
      { v: String(data.sharedTime.hrs), l: "HRS" },
      { v: String(data.sharedTime.mins), l: "MIN" },
      { v: String(data.sharedTime.secs), l: "SEC" },
    ];
    const step = boxW / units.length;
    units.forEach((u, i) => {
      const ux = boxX + step * (i + 0.5);
      ctx.fillStyle = i === 4 ? p.blush : p.title;
      ctx.font = '700 42px "Playfair Display", Georgia, serif';
      ctx.fillText(u.v, ux, boxY + 100);

      ctx.fillStyle = p.muted;
      ctx.font = '600 13px Inter, "Segoe UI", sans-serif';
      ctx.fillText(u.l, ux, boxY + 128);
    });
  } else {
    ctx.fillStyle = p.title;
    ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`With warmth & affection from ${data.from || "Anas"}`, cx, boxY + 106);
  }
}

export function paintStep2Reasons(ctx, x, y, w, h, p, data) {
  paintStepHeader(ctx, x, y + 36, w, "CHAPTER TWO", "6 Reasons I Adore You", p);

  const unlockedCount = (data.flippedReasons || []).filter(Boolean).length;
  ctx.textAlign = "center";
  ctx.fillStyle = p.muted;
  ctx.font = '500 18px Inter, "Segoe UI", sans-serif';
  ctx.fillText(`${unlockedCount} / 6 cards unlocked during your journey`, x + w / 2, y + 122);

  const cols = 2;
  const gapX = 24;
  const gapY = 22;
  const gridTop = y + 150;
  const cardW = (w - 80 - gapX * (cols - 1)) / cols;
  const cardH = Math.min(200, (h - 190 - gapY * 2) / 3);
  const startX = x + 40;

  (data.reasons || []).slice(0, 6).forEach((text, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = startX + col * (cardW + gapX);
    const cy = gridTop + row * (cardH + gapY);

    fillRoundedCard(ctx, cx, cy, cardW, cardH, 20, p.cardAltFill, p.cardBorder, 2);

    ctx.textAlign = "left";
    ctx.fillStyle = p.crimson;
    ctx.font = '700 14px Inter, "Segoe UI", sans-serif';
    ctx.fillText(`REASON 0${idx + 1}`, cx + 24, cy + 34);

    ctx.fillStyle = p.darkInk;
    ctx.font = 'italic 22px "Cormorant Garamond", Georgia, serif';
    drawWrappedLines(ctx, text, cx + 24, cy + 70, cardW - 48, 28, 4, "left");
  });
}

function paintStep3Polaroids(ctx, x, y, w, h, p, data, loadedImgs) {
  paintStepHeader(ctx, x, y + 36, w, "CHAPTER THREE", "Our Captured Moments", p);

  const cols = 2;
  const gapX = 28;
  const gapY = 26;
  const gridTop = y + 132;
  const cardW = (w - 100 - gapX) / cols;
  const cardH = Math.min(340, (h - 170 - gapY) / 2);
  const startX = x + 50;

  (data.photos || []).slice(0, 4).forEach((photo, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const px = startX + col * (cardW + gapX);
    const py = gridTop + row * (cardH + gapY);

    fillRoundedCard(ctx, px, py, cardW, cardH, 16, p.cardAltFill, p.cardBorder, 2);

    const pad = 16;
    const imgH = cardH - 110;
    const imgBoxX = px + pad;
    const imgBoxY = py + pad;
    const imgBoxW = cardW - pad * 2;

    if (loadedImgs[idx]) {
      drawImageCover(ctx, loadedImgs[idx], imgBoxX, imgBoxY, imgBoxW, imgH);
    } else {
      fillRoundedCard(ctx, imgBoxX, imgBoxY, imgBoxW, imgH, 10, p.cardFill, null);
    }

    ctx.textAlign = "left";
    ctx.fillStyle = p.crimson;
    ctx.font = '700 13px Inter, "Segoe UI", sans-serif';
    ctx.fillText((photo.date || `MOMENT 0${idx + 1}`).toUpperCase(), px + pad, py + imgH + 40);

    ctx.fillStyle = p.darkInk;
    ctx.font = 'italic 20px "Cormorant Garamond", Georgia, serif';
    drawWrappedLines(
      ctx,
      photo.caption || "",
      px + pad,
      py + imgH + 68,
      imgBoxW,
      25,
      2,
      "left"
    );
  });
}

export function paintStep4Letter(ctx, x, y, w, h, p, data) {
  paintStepHeader(ctx, x, y + 36, w, "CHAPTER FOUR", "Words From My Heart", p);

  const cardX = x + 70;
  const cardW = w - 140;
  const cardY = y + 130;
  const cardH = h - 170;

  const pGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  pGrad.addColorStop(0, p.parchmentTop);
  pGrad.addColorStop(1, p.parchmentBot);
  fillRoundedCard(ctx, cardX, cardY, cardW, cardH, 24, pGrad, p.cardBorder, 2.5);

  ctx.textAlign = "left";
  ctx.fillStyle = p.crimson;
  ctx.font = '700 15px Inter, "Segoe UI", sans-serif';
  ctx.fillText("PRIVATE LETTER", cardX + 52, cardY + 56);

  ctx.fillStyle = p.darkInk;
  ctx.font = '600 32px "Playfair Display", Georgia, serif';
  ctx.fillText(`My dearest ${data.to || "Maya"},`, cardX + 52, cardY + 112);

  const compact = cardH < 640;
  const bodySize = compact ? 22 : 27;
  const lineH = compact ? 31 : 40;
  ctx.fillStyle = p.darkMuted;
  ctx.font = `italic ${bodySize}px "Cormorant Garamond", Georgia, serif`;
  drawWrappedLines(
    ctx,
    data.letter || "",
    cardX + 52,
    cardY + (compact ? 148 : 168),
    cardW - 104,
    lineH,
    Math.max(4, Math.floor((cardH - (compact ? 250 : 280)) / lineH)),
    "left"
  );

  ctx.strokeStyle = p.cardBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 52, cardY + cardH - 96);
  ctx.lineTo(cardX + cardW - 52, cardY + cardH - 96);
  ctx.stroke();

  ctx.fillStyle = p.darkMuted;
  ctx.font = 'italic 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText("Forever yours,", cardX + 52, cardY + cardH - 48);

  ctx.textAlign = "right";
  ctx.fillStyle = p.crimson;
  ctx.font = '52px "Great Vibes", Georgia, cursive';
  ctx.fillText(data.from || "Anas", cardX + cardW - 52, cardY + cardH - 36);
}

function paintStep5WishesAndVouchers(ctx, x, y, w, h, p, data) {
  paintStepHeader(
    ctx,
    x,
    y + 36,
    w,
    "WISHES & PROMISES",
    "Candles, Sky Lanterns & Promises",
    p
  );

  const blownCount = (data.candles || []).filter((lit) => !lit).length;
  const wishes =
    data.releasedWishes && data.releasedWishes.length > 0
      ? data.releasedWishes
      : ["Forever happy & cherished every year"];

  const statusBoxW = w - 100;
  const statusBoxX = x + 50;
  const statusBoxY = y + 132;
  fillRoundedCard(ctx, statusBoxX, statusBoxY, statusBoxW, 170, 22, p.cardFill, p.cardBorder, 2);

  ctx.textAlign = "center";
  ctx.fillStyle = p.accent;
  ctx.font = '600 15px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    `BIRTHDAY WISHES  •  ${blownCount} OF 5 CANDLES BLOWN OUT`,
    x + w / 2,
    statusBoxY + 42
  );

  ctx.fillStyle = p.title;
  ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
  const wishesSummary = wishes.map((item) => `"${item}"`).join("   •   ");
  drawWrappedLines(ctx, wishesSummary, x + w / 2, statusBoxY + 92, statusBoxW - 60, 34, 2);

  // Promise Vouchers row (3 cards)
  const coupons = (data.coupons || []).slice(0, 3);
  const gapX = 20;
  const cTop = statusBoxY + 206;
  const cW = (statusBoxW - gapX * 2) / 3;
  const cH = Math.min(250, Math.max(195, h - 380));

  coupons.forEach((coupon, idx) => {
    const cx = statusBoxX + idx * (cW + gapX);
    fillRoundedCard(ctx, cx, cTop, cW, cH, 18, p.cardFill, p.cardBorder, 2);

    ctx.textAlign = "left";
    ctx.fillStyle = p.accent;
    ctx.font = '700 13px Inter, "Segoe UI", sans-serif';
    ctx.fillText(`VOUCHER 0${idx + 1}`, cx + 20, cTop + 34);

    ctx.fillStyle = p.title;
    ctx.font = '700 22px "Playfair Display", Georgia, serif';
    const nextY = drawWrappedLines(
      ctx,
      coupon.title,
      cx + 20,
      cTop + 68,
      cW - 40,
      27,
      2,
      "left"
    );

    ctx.fillStyle = p.body;
    ctx.font = 'italic 18px "Cormorant Garamond", Georgia, serif';
    drawWrappedLines(ctx, coupon.desc, cx + 20, nextY + 12, cW - 40, 23, 3, "left");

    ctx.fillStyle = coupon.redeemed ? p.blush : p.muted;
    ctx.font = '700 12px Inter, "Segoe UI", sans-serif';
    ctx.fillText(
      coupon.redeemed ? "REDEEMED WITH LOVE" : "VALID FOREVER",
      cx + 20,
      cTop + cH - 22
    );
  });

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = p.muted;
  ctx.font = '500 16px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    `PookieTap Birthday Storybook  •  ${new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}`,
    x + w / 2,
    y + h - 36
  );
}

function encodeAscii(str) {
  const bytes = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i += 1) {
    bytes[i] = str.charCodeAt(i) & 0xff;
  }
  return bytes;
}

function concatByteChunks(chunks) {
  const total = chunks.reduce((sum, arr) => sum + arr.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  chunks.forEach((arr) => {
    out.set(arr, offset);
    offset += arr.length;
  });
  return out;
}

export function dataUrlToUint8Array(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

/**
 * Minimal spec-compliant PDF 1.4 writer embedding crisp JPEG canvas pages as A4 sheets.
 */
export function buildPdfFromJpegPages(pages) {
  const pageCount = pages.length;
  const pageIds = [];
  const objects = [];

  // Reserve obj 1 (Catalog) & obj 2 (Pages), allocate 3 objects per page starting at obj 3
  for (let i = 0; i < pageCount; i += 1) {
    const baseId = 3 + i * 3;
    const pageId = baseId;
    const imgId = baseId + 1;
    const contentId = baseId + 2;
    pageIds.push(pageId);

    const { widthPx, heightPx, jpegBytes } = pages[i];
    const pdfW = 595.28;
    const pdfH = 841.89;
    const contentStr = `q\n${pdfW.toFixed(2)} 0 0 ${pdfH.toFixed(2)} 0 0 cm\n/Im${i} Do\nQ\n`;

    objects.push({
      id: pageId,
      chunks: [
        encodeAscii(
          `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pdfW} ${pdfH}] /Resources << /XObject << /Im${i} ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
        ),
      ],
    });

    objects.push({
      id: imgId,
      chunks: [
        encodeAscii(
          `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${widthPx} /Height ${heightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
        ),
        jpegBytes,
        encodeAscii("\nendstream\nendobj\n"),
      ],
    });

    objects.push({
      id: contentId,
      chunks: [
        encodeAscii(
          `${contentId} 0 obj\n<< /Length ${contentStr.length} >>\nstream\n${contentStr}endstream\nendobj\n`
        ),
      ],
    });
  }

  const allObjects = [
    {
      id: 1,
      chunks: [encodeAscii("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n")],
    },
    {
      id: 2,
      chunks: [
        encodeAscii(
          `2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageCount} >>\nendobj\n`
        ),
      ],
    },
    ...objects,
  ].sort((a, b) => a.id - b.id);

  const chunks = [encodeAscii("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n")];
  let byteOffset = chunks[0].length;
  const offsets = [0];

  allObjects.forEach((obj) => {
    offsets[obj.id] = byteOffset;
    obj.chunks.forEach((c) => {
      chunks.push(c);
      byteOffset += c.length;
    });
  });

  const xrefStart = byteOffset;
  let xref = `xref\n0 ${allObjects.length + 1}\n0000000000 65535 f \n`;
  for (let id = 1; id <= allObjects.length; id += 1) {
    xref += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${allObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  chunks.push(encodeAscii(xref));

  return new Blob([concatByteChunks(chunks)], { type: "application/pdf" });
}

export function triggerDownloadUrl(url, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  link.click();
}

export async function downloadFullStoryPdf(data) {
  if (typeof document === "undefined") return;
  const palette = getExportPalette(data.theme);
  const loadedImgs = await Promise.all(
    (data.photos || []).slice(0, 4).map((p) => loadImageSafe(p.src))
  );

  // Use crisp A4 proportions within mobile-safe canvas dimensions
  const w = 1080;
  const h = 1528;

  const renderPage = (paintFn) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    drawBackgroundAndFrame(ctx, w, h, palette);
    paintFn(ctx);
    return {
      widthPx: w,
      heightPx: h,
      jpegBytes: dataUrlToUint8Array(canvas.toDataURL("image/jpeg", 0.92)),
    };
  };

  const pages = [
    renderPage((ctx) => paintStep1Timer(ctx, 56, 280, w - 112, 920, palette, data)),
    renderPage((ctx) => paintStep2Reasons(ctx, 56, 130, w - 112, h - 220, palette, data)),
    renderPage((ctx) =>
      paintStep3Polaroids(ctx, 56, 150, w - 112, h - 240, palette, data, loadedImgs)
    ),
    renderPage((ctx) => paintStep4Letter(ctx, 56, 170, w - 112, h - 260, palette, data)),
    renderPage((ctx) =>
      paintStep5WishesAndVouchers(ctx, 56, 220, w - 112, h - 300, palette, data)
    ),
  ].filter(Boolean);

  if (pages.length === 0) return;

  const blob = buildPdfFromJpegPages(pages);
  const url = URL.createObjectURL(blob);
  const safeName = (data.to || "Keepsake").replace(/\s+/g, "-");
  triggerDownloadUrl(url, `Birthday-Story-${safeName}.pdf`);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function downloadFullStoryImage(data) {
  if (typeof document === "undefined") return;
  const palette = getExportPalette(data.theme);
  const loadedImgs = await Promise.all(
    (data.photos || []).slice(0, 4).map((p) => loadImageSafe(p.src))
  );

  // Stay below 4096px height for universal mobile & Safari GPU canvas compatibility
  const w = 1120;
  const h = 3840;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  drawBackgroundAndFrame(ctx, w, h, palette);

  const innerW = w - 104;
  paintStep1Timer(ctx, 52, 60, innerW, 560, palette, data);
  paintStep2Reasons(ctx, 52, 660, innerW, 740, palette, data);
  paintStep3Polaroids(ctx, 52, 1440, innerW, 840, palette, data, loadedImgs);
  paintStep4Letter(ctx, 52, 2320, innerW, 710, palette, data);
  paintStep5WishesAndVouchers(ctx, 52, 3070, innerW, 710, palette, data);

  const safeName = (data.to || "Keepsake").replace(/\s+/g, "-");
  triggerDownloadUrl(
    canvas.toDataURL("image/png"),
    `Birthday-Story-${safeName}.png`
  );
}
