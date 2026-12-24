import {
  getExportPalette,
  drawBackgroundAndFrame,
  fillRoundedCard,
  drawWrappedLines,
  drawImageCover,
  loadImageSafe,
  paintStepHeader,
  paintStep2Reasons,
  paintStep4Letter,
  dataUrlToUint8Array,
  buildPdfFromJpegPages,
  triggerDownloadUrl,
} from "./birthdayStoryExport.js";

function paintProposalHero(ctx, x, y, w, h, p, data, heroImg) {
  const cx = x + w / 2;
  ctx.textAlign = "center";

  ctx.fillStyle = p.accent;
  ctx.font = '600 18px Inter, "Segoe UI", sans-serif';
  ctx.fillText("CHAPTER ONE  •  POOKIETAP PROPOSAL KEEPSAKE", cx, y + 42);

  if (heroImg) {
    const imgSize = Math.min(220, Math.max(150, h * 0.28));
    drawImageCover(ctx, heroImg, cx - imgSize / 2, y + 72, imgSize, imgSize);
  }

  const titleY = heroImg ? y + Math.min(340, h * 0.28 + 132) : y + 140;
  ctx.fillStyle = p.title;
  ctx.font = '700 54px "Playfair Display", Georgia, serif';
  ctx.fillText(
    data.to ? `You Chose Me, ${data.to}!` : "You Chose Me!",
    cx,
    titleY
  );

  ctx.fillStyle = p.body;
  ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
  drawWrappedLines(
    ctx,
    "Thank you for choosing me - I’ll do everything to make you smile.",
    cx,
    titleY + 48,
    w - 140,
    34,
    2
  );

  const boxW = Math.min(w - 110, 760);
  const boxH = 128;
  const boxX = cx - boxW / 2;
  const boxY = y + Math.max(titleY - y + 112, h - 165);

  fillRoundedCard(ctx, boxX, boxY, boxW, boxH, 22, p.cardFill, p.cardBorder, 2);

  ctx.fillStyle = p.accent;
  ctx.font = '600 15px Inter, "Segoe UI", sans-serif';
  ctx.fillText("OUR PROPOSAL MOMENT", cx, boxY + 40);

  ctx.fillStyle = p.title;
  ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
  const momentText =
    data.noCount > 0
      ? `After ${data.noCount} playful ${data.noCount === 1 ? "try" : "tries"}, her answer was YES - with love from ${data.from || "Anas"}.`
      : `An instant YES! Kept forever with warmth from ${data.from || "Anas"}.`;
  drawWrappedLines(ctx, momentText, cx, boxY + 84, boxW - 60, 32, 2);
}

function paintProposalPlans(ctx, x, y, w, h, p, data) {
  paintStepHeader(
    ctx,
    x,
    y + 36,
    w,
    "FINAL CHAPTER",
    "Our First Plans Together",
    p
  );

  const pickedTitles = (data.plans || [])
    .filter((plan) => plan.picked)
    .map((plan) => plan.title);

  const statusBoxW = w - 100;
  const statusBoxX = x + 50;
  const statusBoxY = y + 128;
  fillRoundedCard(ctx, statusBoxX, statusBoxY, statusBoxW, 146, 22, p.cardFill, p.cardBorder, 2);

  ctx.textAlign = "center";
  ctx.fillStyle = p.accent;
  ctx.font = '600 15px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    pickedTitles.length > 0
      ? `HER CHOSEN FIRST ${pickedTitles.length === 1 ? "PLAN" : "PLANS"}`
      : "READY WHENEVER SHE DECIDES",
    x + w / 2,
    statusBoxY + 40
  );

  ctx.fillStyle = p.title;
  ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
  drawWrappedLines(
    ctx,
    pickedTitles.length > 0
      ? pickedTitles.join("   •   ")
      : "Coffee & Long Walk, Quiet Dinner & Honest Talks, or Anything For Your Smile",
    x + w / 2,
    statusBoxY + 88,
    statusBoxW - 60,
    32,
    2
  );

  const plans = (data.plans || []).slice(0, 3);
  const gapX = 20;
  const cTop = statusBoxY + 182;
  const cW = (statusBoxW - gapX * 2) / 3;
  const cH = Math.min(260, Math.max(200, h - 355));

  plans.forEach((plan, idx) => {
    const cx = statusBoxX + idx * (cW + gapX);
    fillRoundedCard(
      ctx,
      cx,
      cTop,
      cW,
      cH,
      18,
      plan.picked ? p.cardAltFill : p.cardFill,
      plan.picked ? p.accent : p.cardBorder,
      plan.picked ? 3 : 2
    );

    ctx.textAlign = "left";
    ctx.fillStyle = p.accent;
    ctx.font = '700 13px Inter, "Segoe UI", sans-serif';
    ctx.fillText(`PLAN 0${idx + 1}`, cx + 20, cTop + 34);

    ctx.fillStyle = p.title;
    ctx.font = '700 22px "Playfair Display", Georgia, serif';
    const nextY = drawWrappedLines(
      ctx,
      plan.title,
      cx + 20,
      cTop + 68,
      cW - 40,
      27,
      2,
      "left"
    );

    ctx.fillStyle = p.body;
    ctx.font = 'italic 18px "Cormorant Garamond", Georgia, serif';
    drawWrappedLines(ctx, plan.desc, cx + 20, nextY + 12, cW - 40, 23, 3, "left");

    ctx.fillStyle = plan.picked ? p.blush : p.muted;
    ctx.font = '700 12px Inter, "Segoe UI", sans-serif';
    ctx.fillText(
      plan.picked ? "LOCKED IN WITH LOVE" : "OPEN OPTION",
      cx + 20,
      cTop + cH - 22
    );
  });

  ctx.textAlign = "center";
  ctx.fillStyle = p.muted;
  ctx.font = '500 16px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    `PookieTap Proposal Keepsake  •  ${new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}`,
    x + w / 2,
    y + h - 32
  );
}

export async function downloadProposalStoryPdf(data) {
  if (typeof document === "undefined") return;
  const palette = getExportPalette("pink");
  const heroImg = await loadImageSafe(data.heroImgSrc);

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
    renderPage((ctx) =>
      paintProposalHero(ctx, 56, 230, w - 112, 980, palette, data, heroImg)
    ),
    renderPage((ctx) =>
      paintStep4Letter(ctx, 56, 170, w - 112, h - 260, palette, data)
    ),
    renderPage((ctx) =>
      paintStep2Reasons(ctx, 56, 130, w - 112, h - 220, palette, {
        ...data,
        flippedReasons: data.flippedReasons,
      })
    ),
    renderPage((ctx) =>
      paintProposalPlans(ctx, 56, 220, w - 112, h - 300, palette, data)
    ),
  ].filter(Boolean);

  if (pages.length === 0) return;

  const blob = buildPdfFromJpegPages(pages);
  const url = URL.createObjectURL(blob);
  const safeName = (data.to || "Keepsake").replace(/\s+/g, "-");
  triggerDownloadUrl(url, `Proposal-Keepsake-${safeName}.pdf`);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function downloadProposalStoryImage(data) {
  if (typeof document === "undefined") return;
  const palette = getExportPalette("pink");
  const heroImg = await loadImageSafe(data.heroImgSrc);

  const w = 1120;
  const h = 3220;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  drawBackgroundAndFrame(ctx, w, h, palette);

  const innerW = w - 104;
  paintProposalHero(ctx, 52, 60, innerW, 650, palette, data, heroImg);
  paintStep4Letter(ctx, 52, 740, innerW, 900, palette, data);
  paintStep2Reasons(ctx, 52, 1680, innerW, 740, palette, data);
  paintProposalPlans(ctx, 52, 2460, innerW, 700, palette, data);

  const safeName = (data.to || "Keepsake").replace(/\s+/g, "-");
  triggerDownloadUrl(
    canvas.toDataURL("image/png"),
    `Proposal-Keepsake-${safeName}.png`
  );
}
