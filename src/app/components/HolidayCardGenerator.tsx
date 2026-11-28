import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, Gift, Share2 } from "lucide-react";
import {
  HOLIDAY_CARD_THEMES,
  HOLIDAY_GREETINGS,
  HolidayCardTheme,
} from "../../data/holiday";
import { HollySprig } from "./ChristmasDecor";

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.trim().split(/\s+/);
  let line = "";
  let cursorY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line, x, cursorY);
      line = words[i];
      cursorY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, cursorY);
}

/**
 * Draw a crisp 6-branch white snow crystal on Canvas 2D (solid strokes, zero stars).
 */
function drawSnowCrystal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string,
  alpha = 0.8
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = Math.max(1.5, radius * 0.08);
  ctx.lineCap = "round";

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.moveTo(-radius * 0.28, -radius * 0.62);
    ctx.lineTo(0, -radius * 0.45);
    ctx.lineTo(radius * 0.28, -radius * 0.62);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Draw crisp solid green holly leaves & 3 red berries on Canvas 2D.
 */
function drawCanvasHolly(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = "#15803d";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-18, -8, -26, -24);
  ctx.quadraticCurveTo(-8, -22, 0, 0);
  ctx.fill();

  ctx.fillStyle = "#166534";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(18, -8, 26, -24);
  ctx.quadraticCurveTo(8, -22, 0, 0);
  ctx.fill();

  const berries: Array<[number, number, string]> = [
    [-5, 2, "#dc2626"],
    [5, 2, "#b91c1c"],
    [0, -6, "#ef4444"],
  ];
  berries.forEach(([bx, by, col]) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(bx - 1.5, by - 1.5, 1.2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

export default function HolidayCardGenerator() {
  const [selectedLangId, setSelectedLangId] = useState("en");
  const [themeId, setThemeId] = useState(HOLIDAY_CARD_THEMES[0].id);
  const [recipientName, setRecipientName] = useState("Dear Friend");
  const [senderName, setSenderName] = useState("Cross-Borders Outreach Family");
  const [customMessage, setCustomMessage] = useState(
    "Wishing you and your loved ones warmth, peace, and abundant joy this Happy Holidays season."
  );
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const greeting =
    HOLIDAY_GREETINGS.find((g) => g.id === selectedLangId) || HOLIDAY_GREETINGS[0];
  const theme: HolidayCardTheme =
    HOLIDAY_CARD_THEMES.find((t) => t.id === themeId) || HOLIDAY_CARD_THEMES[0];

  const renderCardToCanvas = (canvas: HTMLCanvasElement, w: number, h: number) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = w;
    canvas.height = h;

    // Solid background color (no gradients or glow)
    ctx.fillStyle = theme.bgStart;
    ctx.fillRect(0, 0, w, h);

    // Crisp red/white/green header stripe
    const stripeH = 12;
    for (let sx = -20; sx < w + 40; sx += 44) {
      ctx.fillStyle = "#b91c1c";
      ctx.fillRect(sx, 0, 22, stripeH);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(sx + 22, 0, 10, stripeH);
      ctx.fillStyle = "#15803d";
      ctx.fillRect(sx + 32, 0, 12, stripeH);
    }

    // Inner framed solid gold card border
    const pad = Math.round(w * 0.045);
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2);

    // Corner ornaments: 6-branch snow crystals & solid holly berries
    drawSnowCrystal(ctx, pad + 56, pad + 56, 22, "#ffffff", 0.7);
    drawSnowCrystal(ctx, w - pad - 56, pad + 56, 22, "#ffffff", 0.7);
    drawCanvasHolly(ctx, w * 0.5, pad + 62, 1.15);

    // Solid snow dots
    const snowSpots: Array<[number, number, number]> = [
      [0.14, 0.25, 3],
      [0.86, 0.28, 3.5],
      [0.12, 0.72, 2.5],
      [0.88, 0.74, 3],
      [0.24, 0.52, 2],
      [0.78, 0.5, 2.5],
    ];
    snowSpots.forEach(([sx, sy, r]) => {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(w * sx, h * sy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top Festive Solid Badge Pill
    ctx.font = `700 ${Math.round(w * 0.017)}px system-ui, -apple-system, sans-serif`;
    const badgeW = Math.min(w * 0.44, 340);
    const badgeH = 38;
    const badgeX = (w - badgeW) / 2;
    const badgeY = pad + 88;
    ctx.fillStyle = theme.secondaryAccent;
    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 19);
    ctx.fill();
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(theme.badgeText, w / 2, badgeY + badgeH / 2 + 1);

    // Recipient
    ctx.fillStyle = "#ffffff";
    ctx.font = `600 ${Math.round(w * 0.025)}px Georgia, serif`;
    ctx.fillText(`To: ${recipientName || "Dear Friend"},`, w / 2, h * 0.34, w * 0.8);

    // Main Holiday Greeting
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(w * 0.046)}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(greeting.phrase, w / 2, h * 0.45, w * 0.84);

    // Solid Gold Accent Underline
    ctx.fillStyle = theme.accent;
    ctx.fillRect(w / 2 - 70, h * 0.515, 140, 4);

    // Message Body
    ctx.fillStyle = "#ffffff";
    ctx.font = `400 ${Math.round(w * 0.024)}px Georgia, serif`;
    wrapCanvasText(ctx, customMessage, w / 2, h * 0.6, w * 0.72, Math.round(w * 0.036));

    // Footer Signature
    ctx.fillStyle = theme.accent;
    ctx.font = `700 ${Math.round(w * 0.02)}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(
      `— With warm wishes, ${senderName || "A Grateful Partner"} —`,
      w / 2,
      h * 0.8,
      w * 0.84
    );

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = `500 ${Math.round(w * 0.015)}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(
      "Cross-Borders Outreach International · Happy Holidays Season of Giving",
      w / 2,
      h - pad - 24
    );
  };

  useEffect(() => {
    if (canvasRef.current) {
      renderCardToCanvas(canvasRef.current, 1200, 800);
    }
  });

  const handleDownloadPng = () => {
    const offscreen = document.createElement("canvas");
    renderCardToCanvas(offscreen, 1200, 800);
    const dataUrl = offscreen.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `happy-holidays-card-${selectedLangId}.png`;
    link.href = dataUrl;
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const handleShareText = async () => {
    const shareText = `${greeting.phrase} To ${recipientName}: "${customMessage}" — ${senderName} (Cross-Borders Outreach International)`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${greeting.phrase} · Cross-Borders Outreach`,
          text: shareText,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore cancelled shares
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-md border-2 border-[#14532d] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Solid White Controls Column */}
        <div className="lg:col-span-5 p-5 sm:p-8 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fef2f2] border border-[#b91c1c] text-[#991b1b] text-xs font-extrabold uppercase tracking-wider mb-3">
                <Gift className="w-3.5 h-3.5 text-[#15803d]" />
                <span>Happy Holidays Card Studio</span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#14532d]">
                Craft a Happy Holidays Card
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Personalize and download a crisp greeting card to share with family or partners.
              </p>
            </div>
            <HollySprig className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
          </div>

          {/* Solid Color Theme Picker */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Holiday Color Palette
            </label>
            <div className="grid grid-cols-3 gap-2">
              {HOLIDAY_CARD_THEMES.map((t) => {
                const active = t.id === theme.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`p-2 rounded-xl border-2 text-left transition-colors ${
                      active
                        ? "border-[#b91c1c] bg-[#fef2f2]"
                        : "border-slate-200 bg-white hover:border-slate-400"
                    }`}
                  >
                    <div
                      className="h-5 rounded-md mb-1.5"
                      style={{ backgroundColor: t.bgStart }}
                    />
                    <span className="text-[11px] font-bold text-slate-800 block truncate">
                      {t.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Greeting Language Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Greeting Language
            </label>
            <div className="flex flex-wrap gap-1.5">
              {HOLIDAY_GREETINGS.map((g) => {
                const active = g.id === selectedLangId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedLangId(g.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                      active
                        ? "bg-[#14532d] text-white border-[#14532d]"
                        : "bg-white text-slate-700 border-slate-300 hover:border-[#14532d]"
                    }`}
                  >
                    {g.flag} {g.language}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recipient & Sender Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">To</label>
              <input
                type="text"
                maxLength={40}
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#14532d]"
                placeholder="Dear Friend"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">From</label>
              <input
                type="text"
                maxLength={40}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#14532d]"
                placeholder="Your Name"
              />
            </div>
          </div>

          {/* Message Input */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Holiday Note
            </label>
            <textarea
              rows={3}
              maxLength={170}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#14532d] resize-none"
              placeholder="Write a warm Happy Holidays message..."
            />
          </div>

          {/* Responsive Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-extrabold text-sm transition-colors"
            >
              {downloaded ? <Check className="w-4 h-4 text-[#FFD13B]" /> : <Download className="w-4 h-4 text-[#FFD13B]" />}
              {downloaded ? "Card Downloaded!" : "Download PNG Card"}
            </button>
            <button
              type="button"
              onClick={handleShareText}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#14532d] hover:bg-[#0f3d22] text-white font-bold text-sm transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-[#FFD13B]" /> : <Share2 className="w-4 h-4" />}
              {copied ? "Copied!" : "Share"}
            </button>
          </div>
        </div>

        {/* Live Card Preview Column */}
        <div className="lg:col-span-7 p-4 sm:p-8 flex flex-col justify-center bg-[#f0fdf4]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14532d]">
              <Gift className="w-3.5 h-3.5 text-[#b91c1c]" />
              Live Card Preview
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#14532d] bg-[#dcfce7] border border-[#15803d] px-2.5 py-0.5 rounded-full">
              {copied ? <Copy className="w-3 h-3" /> : null}
              1200 x 800 PNG
            </span>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-[#14532d] bg-[#14532d]">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block"
              aria-label={`Happy Holidays greeting card preview saying ${greeting.phrase}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
