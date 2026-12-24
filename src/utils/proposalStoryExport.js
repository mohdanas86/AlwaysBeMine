import {
  drawRoundRectPath,
  fillRoundedCard,
  drawWrappedLines,
  drawImageCover,
  loadImageSafe,
  dataUrlToUint8Array,
  buildPdfFromJpegPages,
  triggerDownloadUrl,
} from "./birthdayStoryExport.js";

/**
 * Exact PookieTap /proposal page color palette matching src/index.css & ProposalPage.jsx.
 */
const PROPOSAL_PALETTE = {
  bgStart: "#ffe4f0",
  bgMid: "#ffb3d9",
  bgEnd: "#ff85c1",
  frameStroke: "rgba(255, 255, 255, 0.55)",
  heading: "#4c0519", // rose-950
  eyebrow: "#9f1239", // rose-800
  accent: "#be123c", // rose-700
  rose600: "#e11d48",
  pink700: "#be185d",
  goldBorder: "#e6c38d",
  cardBorder: "rgba(244, 114, 182, 0.55)",
  couponBorder: "rgba(225, 29, 72, 0.5)",
  pickedBorder: "rgba(244, 63, 94, 0.65)",
  ink: "#4c0519",
  mutedInk: "#881337",
  whiteTop: "#ffffff",
  blushBot: "#ffe4f0",
  letterBot: "#fff5f8",
  envelopeTop: "#ffe4ef",
  envelopeBot: "#fbcfe8",
  pickedBtnBg: "#ffe4e6",
};

async function waitForPageFonts() {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);
    } catch {
      // Proceed cleanly with fallback fonts
    }
  }
}

function paintProposalBackground(ctx, w, h) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, PROPOSAL_PALETTE.bgStart);
  grad.addColorStop(0.45, PROPOSAL_PALETTE.bgMid);
  grad.addColorStop(1, PROPOSAL_PALETTE.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft white-rose ambient glow matching the live stage
  const glow = ctx.createRadialGradient(
    w * 0.5,
    h * 0.28,
    40,
    w * 0.5,
    h * 0.35,
    w * 0.72
  );
  glow.addColorStop(0, "rgba(255, 255, 255, 0.42)");
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = PROPOSAL_PALETTE.frameStroke;
  ctx.lineWidth = 3;
  drawRoundRectPath(ctx, 28, 28, w - 56, h - 56, 28);
  ctx.stroke();
}

function paintSectionHeader(ctx, cx, y, eyebrow, title) {
  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = PROPOSAL_PALETTE.eyebrow;
  ctx.font = '700 17px Inter, "Segoe UI", sans-serif';
  ctx.fillText(eyebrow.toUpperCase(), cx, y);

  ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
  ctx.shadowBlur = 12;
  ctx.fillStyle = PROPOSAL_PALETTE.heading;
  ctx.font = '700 46px Charm, "Playfair Display", Georgia, serif';
  ctx.fillText(title, cx, y + 54);
  ctx.restore();
}

function paintProposalHero(ctx, x, y, w, h, data, heroImg) {
  const cx = x + w / 2;
  ctx.textAlign = "center";

  ctx.fillStyle = PROPOSAL_PALETTE.eyebrow;
  ctx.font = '700 17px Inter, "Segoe UI", sans-serif';
  ctx.fillText("CHAPTER ONE  •  POOKIETAP KEEPSAKE", cx, y + 36);

  if (heroImg) {
    const imgSize = Math.min(220, Math.max(155, h * 0.28));
    const imgX = cx - imgSize / 2;
    const imgY = y + 64;
    fillRoundedCard(
      ctx,
      imgX - 6,
      imgY - 6,
      imgSize + 12,
      imgSize + 12,
      24,
      "rgba(255, 255, 255, 0.65)",
      "rgba(255, 255, 255, 0.9)",
      2
    );
    drawImageCover(ctx, heroImg, imgX, imgY, imgSize, imgSize);
  }

  const titleY = heroImg ? y + Math.min(342, h * 0.28 + 132) : y + 140;
  ctx.save();
  ctx.shadowColor = "rgba(255, 224, 238, 0.95)";
  ctx.shadowBlur = 14;
  ctx.fillStyle = PROPOSAL_PALETTE.heading;
  ctx.font = '700 54px Charm, "Playfair Display", Georgia, serif';
  ctx.fillText(
    data.to && data.to !== "Gorgeous" ? `You Chose Me, ${data.to}!!` : "You Chose Me!!",
    cx,
    titleY
  );
  ctx.restore();

  ctx.fillStyle = PROPOSAL_PALETTE.heading;
  ctx.font = '500 32px "Beau Rivage", "Cormorant Garamond", Georgia, serif';
  drawWrappedLines(
    ctx,
    "Thank you for choosing me — I’ll do everything to make you smile.",
    cx,
    titleY + 46,
    w - 110,
    38,
    2
  );

  // Frosted rose "From My Heart" card matching MarqueeProposal
  const boxW = Math.min(w - 90, 780);
  const boxH = 144;
  const boxX = cx - boxW / 2;
  const boxY = y + Math.max(titleY - y + 114, h - 178);

  const cardGrad = ctx.createLinearGradient(boxX, boxY, boxX + boxW, boxY + boxH);
  cardGrad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
  cardGrad.addColorStop(0.5, "rgba(255, 241, 246, 0.88)");
  cardGrad.addColorStop(1, "rgba(252, 231, 243, 0.9)");
  fillRoundedCard(ctx, boxX, boxY, boxW, boxH, 22, cardGrad, PROPOSAL_PALETTE.cardBorder, 2);

  ctx.fillStyle = PROPOSAL_PALETTE.accent;
  ctx.font = '700 15px Inter, "Segoe UI", sans-serif';
  ctx.fillText("FROM MY HEART", cx, boxY + 38);

  ctx.fillStyle = PROPOSAL_PALETTE.heading;
  ctx.font = '700 28px Charm, "Cormorant Garamond", Georgia, serif';
  const momentText =
    data.noCount > 0
      ? `After ${data.noCount} playful ${data.noCount === 1 ? "try" : "tries"}, she tapped YES — with love from ${data.from || "Anas"}.`
      : `An instant YES! Saved forever with love from ${data.from || "Anas"}.`;
  drawWrappedLines(ctx, momentText, cx, boxY + 84, boxW - 60, 34, 2);
}

function paintProposalLetter(ctx, x, y, w, h, data) {
  paintSectionHeader(ctx, x + w / 2, y + 36, "CHAPTER TWO", "A Note From My Heart");

  // Outer pink envelope pocket backdrop matching .bday-envelope-back
  const envW = w - 84;
  const envX = x + 42;
  const envY = y + 124;
  const envH = h - 154;
  const envGrad = ctx.createLinearGradient(envX, envY, envX + envW, envY + envH);
  envGrad.addColorStop(0, PROPOSAL_PALETTE.envelopeTop);
  envGrad.addColorStop(1, PROPOSAL_PALETTE.envelopeBot);
  fillRoundedCard(ctx, envX, envY, envW, envH, 24, envGrad, "rgba(255, 255, 255, 0.9)", 2.5);

  // Inner letter paper card matching .bday-letter-paper
  const cardX = envX + 24;
  const cardW = envW - 48;
  const cardY = envY + 24;
  const cardH = envH - 48;
  const pGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  pGrad.addColorStop(0, PROPOSAL_PALETTE.whiteTop);
  pGrad.addColorStop(1, PROPOSAL_PALETTE.letterBot);
  fillRoundedCard(ctx, cardX, cardY, cardW, cardH, 18, pGrad, PROPOSAL_PALETTE.cardBorder, 2);

  ctx.textAlign = "left";
  ctx.fillStyle = PROPOSAL_PALETTE.accent;
  ctx.font = '700 15px Inter, "Segoe UI", sans-serif';
  ctx.fillText("PRIVATE LETTER", cardX + 44, cardY + 48);

  ctx.textAlign = "right";
  ctx.fillText("WITH LOVE", cardX + cardW - 44, cardY + 48);

  ctx.textAlign = "left";
  ctx.fillStyle = PROPOSAL_PALETTE.heading;
  ctx.font = '600 32px "Playfair Display", Georgia, serif';
  ctx.fillText(`My dearest ${data.to || "Gorgeous"},`, cardX + 44, cardY + 100);

  const compact = cardH < 700;
  const bodySize = compact ? 23 : 26;
  const lineH = compact ? 33 : 39;
  const maxLines = Math.max(8, Math.floor((cardH - 220) / lineH));

  ctx.fillStyle = PROPOSAL_PALETTE.ink;
  ctx.font = `600 ${bodySize}px "Cormorant Garamond", Georgia, serif`;
  drawWrappedLines(
    ctx,
    data.letter || "",
    cardX + 44,
    cardY + 150,
    cardW - 88,
    lineH,
    maxLines,
    "left"
  );

  ctx.strokeStyle = PROPOSAL_PALETTE.cardBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 44, cardY + cardH - 86);
  ctx.lineTo(cardX + cardW - 44, cardY + cardH - 86);
  ctx.stroke();

  ctx.fillStyle = PROPOSAL_PALETTE.mutedInk;
  ctx.font = '600 20px "Cormorant Garamond", Georgia, serif';
  ctx.fillText("Forever yours,", cardX + 44, cardY + cardH - 42);

  ctx.textAlign = "right";
  ctx.fillStyle = PROPOSAL_PALETTE.heading;
  ctx.font = '50px "Great Vibes", Georgia, cursive';
  ctx.fillText(data.from || "Anas", cardX + cardW - 44, cardY + cardH - 32);
}

function paintProposalReasons(ctx, x, y, w, h, data) {
  paintSectionHeader(ctx, x + w / 2, y + 36, "CHAPTER THREE", "Why I Hoped You’d Say Yes");

  const unlockedCount = (data.flippedReasons || []).filter(Boolean).length;
  ctx.textAlign = "center";
  ctx.fillStyle = PROPOSAL_PALETTE.eyebrow;
  ctx.font = '600 17px Inter, "Segoe UI", sans-serif';
  ctx.fillText(`${unlockedCount} / 6 notes unlocked`, x + w / 2, y + 124);

  const cols = 2;
  const gapX = 24;
  const gapY = 20;
  const gridTop = y + 152;
  const cardW = (w - 80 - gapX * (cols - 1)) / cols;
  const cardH = Math.min(200, (h - 190 - gapY * 2) / 3);
  const startX = x + 40;

  (data.reasons || []).slice(0, 6).forEach((text, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = startX + col * (cardW + gapX);
    const cy = gridTop + row * (cardH + gapY);

    // Exact .love-card-back frosted white-to-pink gradient
    const cGrad = ctx.createLinearGradient(cx, cy, cx + cardW, cy + cardH);
    cGrad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
    cGrad.addColorStop(1, PROPOSAL_PALETTE.blushBot);
    fillRoundedCard(ctx, cx, cy, cardW, cardH, 20, cGrad, PROPOSAL_PALETTE.cardBorder, 2);

    ctx.textAlign = "left";
    ctx.fillStyle = PROPOSAL_PALETTE.accent;
    ctx.font = '700 14px Inter, "Segoe UI", sans-serif';
    ctx.fillText(`NOTE 0${idx + 1}`, cx + 24, cy + 34);

    ctx.fillStyle = PROPOSAL_PALETTE.ink;
    ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
    drawWrappedLines(ctx, text, cx + 24, cy + 70, cardW - 48, 28, 4, "left");
  });
}

function paintProposalPlans(ctx, x, y, w, h, data) {
  paintSectionHeader(ctx, x + w / 2, y + 36, "FINAL CHAPTER", "Our First Plans Together");

  const pickedTitles = (data.plans || [])
    .filter((plan) => plan.picked)
    .map((plan) => plan.title);

  const statusBoxW = w - 84;
  const statusBoxX = x + 42;
  const statusBoxY = y + 126;

  const statusGrad = ctx.createLinearGradient(
    statusBoxX,
    statusBoxY,
    statusBoxX + statusBoxW,
    statusBoxY + 132
  );
  statusGrad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
  statusGrad.addColorStop(1, "rgba(255, 241, 246, 0.88)");
  fillRoundedCard(
    ctx,
    statusBoxX,
    statusBoxY,
    statusBoxW,
    132,
    22,
    statusGrad,
    PROPOSAL_PALETTE.cardBorder,
    2
  );

  ctx.textAlign = "center";
  ctx.fillStyle = PROPOSAL_PALETTE.accent;
  ctx.font = '700 15px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    pickedTitles.length > 0
      ? `CHOSEN FIRST ${pickedTitles.length === 1 ? "PLAN" : "PLANS"}`
      : "OUR FIRST PLANS OPTIONS",
    x + w / 2,
    statusBoxY + 38
  );

  ctx.fillStyle = PROPOSAL_PALETTE.heading;
  ctx.font = '600 26px "Cormorant Garamond", Georgia, serif';
  drawWrappedLines(
    ctx,
    pickedTitles.length > 0
      ? pickedTitles.join("   •   ")
      : "Coffee & Long Walk   •   Quiet Dinner & Honest Talks   •   Anything For Your Smile",
    x + w / 2,
    statusBoxY + 84,
    statusBoxW - 60,
    32,
    2
  );

  const plans = (data.plans || []).slice(0, 3);
  const gapX = 20;
  const cTop = statusBoxY + 164;
  const cW = (statusBoxW - gapX * 2) / 3;
  const cH = Math.min(280, Math.max(225, h - 345));

  plans.forEach((plan, idx) => {
    const cx = statusBoxX + idx * (cW + gapX);
    const cGrad = ctx.createLinearGradient(cx, cTop, cx + cW, cTop + cH);
    cGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
    cGrad.addColorStop(1, "rgba(255, 228, 240, 0.9)");

    ctx.save();
    if (!plan.picked) {
      ctx.setLineDash([8, 6]);
    }
    fillRoundedCard(
      ctx,
      cx,
      cTop,
      cW,
      cH,
      20,
      cGrad,
      plan.picked ? PROPOSAL_PALETTE.pickedBorder : PROPOSAL_PALETTE.couponBorder,
      2
    );
    ctx.restore();

    ctx.textAlign = "left";
    ctx.fillStyle = PROPOSAL_PALETTE.accent;
    ctx.font = '700 13px Inter, "Segoe UI", sans-serif';
    ctx.fillText(`PLAN 0${idx + 1}`, cx + 20, cTop + 34);

    ctx.fillStyle = PROPOSAL_PALETTE.heading;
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

    ctx.fillStyle = PROPOSAL_PALETTE.ink;
    ctx.font = '600 19px "Cormorant Garamond", Georgia, serif';
    drawWrappedLines(ctx, plan.desc, cx + 20, nextY + 12, cW - 40, 24, 3, "left");

    // Pill button at bottom matching ProposalPage.jsx
    const btnX = cx + 18;
    const btnY = cTop + cH - 52;
    const btnW = cW - 36;
    const btnH = 34;

    if (plan.picked) {
      fillRoundedCard(ctx, btnX, btnY, btnW, btnH, 17, PROPOSAL_PALETTE.pickedBtnBg, null);
      ctx.textAlign = "center";
      ctx.fillStyle = PROPOSAL_PALETTE.eyebrow;
      ctx.font = '700 13px Inter, "Segoe UI", sans-serif';
      ctx.fillText("PICKED WITH LOVE", cx + cW / 2, btnY + 22);

      // Tilted "LOCKED IN" stamp matching .coupon-stamp
      ctx.save();
      ctx.translate(cx + cW / 2, cTop + cH * 0.48);
      ctx.rotate((-12 * Math.PI) / 180);
      fillRoundedCard(
        ctx,
        -76,
        -18,
        152,
        36,
        18,
        PROPOSAL_PALETTE.rose600,
        PROPOSAL_PALETTE.goldBorder,
        2.5
      );
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = '700 13px Inter, "Segoe UI", sans-serif';
      ctx.fillText("LOCKED IN", 0, 5);
      ctx.restore();
    } else {
      const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY);
      btnGrad.addColorStop(0, PROPOSAL_PALETTE.accent);
      btnGrad.addColorStop(0.5, PROPOSAL_PALETTE.rose600);
      btnGrad.addColorStop(1, PROPOSAL_PALETTE.pink700);
      fillRoundedCard(ctx, btnX, btnY, btnW, btnH, 17, btnGrad, null);
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = '700 13px Inter, "Segoe UI", sans-serif';
      ctx.fillText("OPEN PLAN", cx + cW / 2, btnY + 22);
    }
  });

  ctx.textAlign = "center";
  ctx.fillStyle = PROPOSAL_PALETTE.eyebrow;
  ctx.font = '600 16px Inter, "Segoe UI", sans-serif';
  ctx.fillText(
    `PookieTap Proposal Keepsake  •  ${new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}`,
    x + w / 2,
    y + h - 24
  );
}

export async function downloadProposalStoryPdf(data) {
  if (typeof document === "undefined") return;
  await waitForPageFonts();
  const heroImg = await loadImageSafe(data.heroImgSrc);

  const w = 1080;
  const h = 1528;

  const renderPage = (paintFn) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    paintProposalBackground(ctx, w, h);
    paintFn(ctx);
    return {
      widthPx: w,
      heightPx: h,
      jpegBytes: dataUrlToUint8Array(canvas.toDataURL("image/jpeg", 0.92)),
    };
  };

  const pages = [
    renderPage((ctx) =>
      paintProposalHero(ctx, 48, 220, w - 96, 980, data, heroImg)
    ),
    renderPage((ctx) =>
      paintProposalLetter(ctx, 48, 170, w - 96, h - 260, data)
    ),
    renderPage((ctx) =>
      paintProposalReasons(ctx, 48, 130, w - 96, h - 220, data)
    ),
    renderPage((ctx) =>
      paintProposalPlans(ctx, 48, 220, w - 96, h - 300, data)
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
  await waitForPageFonts();
  const heroImg = await loadImageSafe(data.heroImgSrc);

  const w = 1120;
  const h = 3260;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  paintProposalBackground(ctx, w, h);

  const innerW = w - 96;
  paintProposalHero(ctx, 48, 56, innerW, 650, data, heroImg);
  paintProposalLetter(ctx, 48, 740, innerW, 920, data);
  paintProposalReasons(ctx, 48, 1700, innerW, 740, data);
  paintProposalPlans(ctx, 48, 2480, innerW, 720, data);

  const safeName = (data.to || "Keepsake").replace(/\s+/g, "-");
  triggerDownloadUrl(
    canvas.toDataURL("image/png"),
    `Proposal-Keepsake-${safeName}.png`
  );
}
