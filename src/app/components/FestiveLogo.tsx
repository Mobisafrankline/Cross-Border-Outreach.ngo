import React from "react";
import { HollySprig } from "./ChristmasDecor";

const BULB_COLORS = [
  { fill: "#ef4444", glow: "rgba(239, 68, 68, 0.55)", cls: "xmas-bulb-a" },
  { fill: "#facc15", glow: "rgba(250, 204, 21, 0.55)", cls: "xmas-bulb-b" },
  { fill: "#22c55e", glow: "rgba(34, 197, 94, 0.55)", cls: "xmas-bulb-c" },
  { fill: "#38bdf8", glow: "rgba(56, 189, 248, 0.55)", cls: "xmas-bulb-a" },
  { fill: "#fb923c", glow: "rgba(251, 146, 60, 0.55)", cls: "xmas-bulb-b" },
  { fill: "#ef4444", glow: "rgba(239, 68, 68, 0.55)", cls: "xmas-bulb-c" },
  { fill: "#facc15", glow: "rgba(250, 204, 21, 0.55)", cls: "xmas-bulb-a" },
  { fill: "#22c55e", glow: "rgba(34, 197, 94, 0.55)", cls: "xmas-bulb-b" },
  { fill: "#38bdf8", glow: "rgba(56, 189, 248, 0.55)", cls: "xmas-bulb-c" },
];

/**
 * Playful Santa hat perched on the logo globe (Google Doodle style).
 */
function SantaHat({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Red cap */}
      <path
        d="M8 24C9 14 16 7 26 7C31 7 34 10 35 14C31 12 27 14 27 18C27 21 29 24 29 24H8Z"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Cap highlight */}
      <path
        d="M13 21C14 14 19 10 25 9.5"
        stroke="#fca5a5"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* White fluffy brim */}
      <rect
        x="5"
        y="22"
        width="26"
        height="7.5"
        rx="3.75"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.1"
      />
      {/* White pom-pom */}
      <circle
        cx="35"
        cy="14.5"
        r="4"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.1"
      />
    </svg>
  );
}

/**
 * Crisp 6-branch Christmas snow crystal.
 */
function SnowCrystal({
  className = "w-3.5 h-3.5",
  color = "#0284c7",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="3.34" y1="7" x2="20.66" y2="17" />
        <line x1="20.66" y1="7" x2="3.34" y2="17" />
        <path d="M9.5 4.5L12 6.8L14.5 4.5" />
        <path d="M9.5 19.5L12 17.2L14.5 19.5" />
        <path d="M4.2 9.8L7.2 9.3L6.6 6.3" />
        <path d="M19.8 14.2L16.8 14.7L17.4 17.7" />
        <path d="M17.4 6.3L16.8 9.3L19.8 9.8" />
        <path d="M6.6 17.7L7.2 14.7L4.2 14.2" />
      </g>
    </svg>
  );
}

/**
 * Mini evergreen Christmas tree with red/gold ornaments & golden finial.
 */
function MiniXmasTree({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Trunk */}
      <rect x="11.5" y="25" width="5" height="5" rx="1" fill="#78350f" />
      {/* Tree tiers */}
      <path d="M14 5L22 14H6L14 5Z" fill="#16a34a" stroke="#14532d" strokeWidth="1" strokeLinejoin="round" />
      <path d="M14 10L24 20H4L14 10Z" fill="#15803d" stroke="#14532d" strokeWidth="1" strokeLinejoin="round" />
      <path d="M14 15L26 26H2L14 15Z" fill="#166534" stroke="#052e16" strokeWidth="1" strokeLinejoin="round" />
      {/* Golden topper orb */}
      <circle cx="14" cy="3.5" r="2.2" fill="#facc15" stroke="#ca8a04" strokeWidth="0.8" />
      {/* Tiny colorful ornaments */}
      <circle cx="11.5" cy="14" r="1.4" fill="#ef4444" />
      <circle cx="16.5" cy="17.5" r="1.4" fill="#facc15" />
      <circle cx="10" cy="22" r="1.5" fill="#38bdf8" />
      <circle cx="17.5" cy="22.5" r="1.5" fill="#ef4444" />
    </svg>
  );
}

/**
 * Classic peppermint candy cane symbol.
 */
function CandyCane({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15 24V10.5C15 7.46 12.54 5 9.5 5C6.46 5 4 7.46 4 10.5"
        stroke="#ffffff"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M15 24V10.5C15 7.46 12.54 5 9.5 5C6.46 5 4 7.46 4 10.5"
        stroke="#dc2626"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeDasharray="3.2 3.2"
      />
      <path
        d="M15 24V10.5C15 7.46 12.54 5 9.5 5C6.46 5 4 7.46 4 10.5"
        stroke="#991b1b"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

/**
 * Google-Doodle style scalloped Christmas string lights with hanging bauble & bell.
 */
function XmasStringLightsStrand({
  className = "w-full h-4",
  dark = false,
  bulbCount = 7,
  showHangingBauble = false,
}: {
  className?: string;
  dark?: boolean;
  bulbCount?: number;
  showHangingBauble?: boolean;
}) {
  const width = 220;
  const step = width / (bulbCount + 1);

  const bulbs = Array.from({ length: bulbCount }, (_, i) => {
    const cx = step * (i + 1);
    // Scalloped drape curve Y matching cubic/quadratic wave
    const t = cx / width;
    const wave = Math.sin(t * Math.PI * 3);
    const cy = 6.5 + Math.abs(wave) * 4.5;
    const palette = BULB_COLORS[i % BULB_COLORS.length];
    return { cx, cy, palette, idx: i };
  });

  return (
    <svg
      viewBox="0 0 220 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Draped evergreen garland wire */}
      <path
        d="M2 5 Q 38 14, 74 5 Q 110 14, 146 5 Q 182 14, 218 5"
        stroke={dark ? "#22c55e" : "#15803d"}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M2 5 Q 38 14, 74 5 Q 110 14, 146 5 Q 182 14, 218 5"
        stroke="#052e16"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.4"
        fill="none"
      />

      {/* Colorful twinkling fairy light bulbs */}
      {bulbs.map(({ cx, cy, palette, idx }) => (
        <g key={idx}>
          {/* Socket */}
          <rect
            x={cx - 2}
            y={cy - 2.2}
            width="4"
            height="3.2"
            rx="0.8"
            fill="#14532d"
          />
          {/* Glow halo */}
          <circle
            cx={cx}
            cy={cy + 4.8}
            r="6.2"
            fill={palette.glow}
            className={palette.cls}
            style={{ animationDelay: `${(idx * 0.27).toFixed(2)}s` }}
          />
          {/* Bulb glass */}
          <ellipse
            cx={cx}
            cy={cy + 4.8}
            rx="3.4"
            ry="4.8"
            fill={palette.fill}
            style={{
              color: palette.fill,
              animationDelay: `${(idx * 0.27).toFixed(2)}s`,
            }}
            className={palette.cls}
          />
          {/* Specular highlight */}
          <ellipse
            cx={cx - 1}
            cy={cy + 3.2}
            rx="1"
            ry="1.6"
            fill="#ffffff"
            opacity="0.82"
          />
        </g>
      ))}

      {/* Optional hanging Christmas bauble on right end */}
      {showHangingBauble && (
        <g className="xmas-sway">
          <line x1="208" y1="6" x2="208" y2="12" stroke="#F5B800" strokeWidth="1.2" />
          <rect x="206" y="11" width="4" height="2" rx="0.5" fill="#F5B800" />
          <circle cx="208" cy="18" r="5" fill="#dc2626" stroke="#991b1b" strokeWidth="0.8" />
          <path d="M203.4 18H212.6" stroke="#FFD13B" strokeWidth="1.2" />
          <circle cx="206.3" cy="16" r="1.1" fill="#ffffff" opacity="0.75" />
        </g>
      )}
    </svg>
  );
}

export interface FestiveLogoMarkProps {
  className?: string;
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
  alt?: string;
  size?: "sm" | "md" | "lg";
  dark?: boolean;
  invertImage?: boolean;
}

/**
 * Logo icon wrapped with Santa hat, draped Christmas lights, holly sprig & snow crystal.
 */
export function FestiveLogoMark({
  className,
  imgClassName = "w-full h-full object-contain",
  imgStyle,
  alt = "Crossborders Outreach Logo",
  size = "sm",
  dark = false,
  invertImage = false,
}: FestiveLogoMarkProps) {
  const sizeContainer =
    size === "lg"
      ? "w-[74px] h-[74px]"
      : size === "md"
      ? "w-12 h-12"
      : "w-8 h-8 sm:w-9 sm:h-9";

  const hatClasses =
    size === "lg"
      ? "w-10 h-9 -top-4 -left-2 -rotate-12"
      : size === "md"
      ? "w-7 h-6 -top-3 -left-1.5 -rotate-12"
      : "w-5 h-4 -top-2 -left-1.5 -rotate-12";

  const hollyClasses =
    size === "lg"
      ? "w-7 h-7 -bottom-1 -right-2"
      : size === "md"
      ? "w-5 h-5 -bottom-1 -right-1.5"
      : "w-3.5 h-3.5 -bottom-0.5 -right-1";

  const snowColor = dark ? "#bae6fd" : "#0284c7";

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 overflow-visible ${
        className ?? sizeContainer
      }`}
    >
      {/* Base logo image */}
      <img
        src="/logo.png"
        alt={alt}
        className={imgClassName}
        style={{
          ...imgStyle,
          ...(invertImage ? { filter: "brightness(10)" } : {}),
        }}
      />

      {/* Santa hat perched on top-left of the globe */}
      <SantaHat
        className={`absolute pointer-events-none z-20 drop-shadow-sm ${hatClasses}`}
      />

      {/* Draped string lights across top of large/medium standalone marks */}
      {(size === "lg" || size === "md") && (
        <div
          className={`absolute pointer-events-none z-20 ${
            size === "lg"
              ? "-top-3 left-5 w-16"
              : "-top-2 left-3 w-11"
          }`}
        >
          <XmasStringLightsStrand
            className="w-full h-4"
            dark={dark}
            bulbCount={5}
          />
        </div>
      )}

      {/* Holly sprig + crimson berries */}
      <HollySprig
        className={`absolute pointer-events-none z-20 drop-shadow-sm ${hollyClasses}`}
      />

      {/* Crisp snow crystal & candy cane on larger portal logos */}
      {size === "lg" && (
        <>
          <SnowCrystal
            className="w-4 h-4 absolute -top-2 -right-3 pointer-events-none z-20 xmas-sparkle"
            color={snowColor}
          />
          <CandyCane className="w-4 h-4 absolute -bottom-1 -left-2.5 -rotate-12 pointer-events-none z-20 drop-shadow-sm" />
        </>
      )}
    </div>
  );
}

export interface FestiveBrandLogoProps {
  variant?: "navbar" | "footer";
}

/**
 * Full Google-Doodle inspired Christmas lockup combining the logo icon,
 * wordmark, draped twinkling string lights, Santa hat, holly, tree, candy cane & snowflakes.
 */
export function FestiveBrandLogo({ variant = "navbar" }: FestiveBrandLogoProps) {
  if (variant === "footer") {
    return (
      <div className="relative inline-flex items-center gap-3.5 pt-4 pb-1 group">
        {/* Draped twinkling Google-style garland spanning the entire footer lockup */}
        <div className="absolute -top-0.5 left-10 right-0 pointer-events-none z-20">
          <XmasStringLightsStrand
            className="w-full h-6"
            dark
            bulbCount={9}
            showHangingBauble
          />
        </div>

        {/* White logo card with Santa hat + holly */}
        <div className="bg-white p-2 rounded-xl transition-transform duration-300 group-hover:scale-105 shadow-md relative overflow-visible shrink-0">
          <FestiveLogoMark
            size="md"
            alt="Cross-borders Outreach Logo"
            className="w-12 h-12"
          />
          <SnowCrystal
            className="w-3.5 h-3.5 absolute -top-1.5 -right-1.5 xmas-sparkle pointer-events-none"
            color="#38bdf8"
          />
        </div>

        {/* Wordmark + inline holiday symbols */}
        <div className="relative pt-1">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-white text-xl tracking-tight leading-none">
              The Cross Borders
            </span>
            <MiniXmasTree className="w-4 h-5 shrink-0" />
            <CandyCane className="w-3.5 h-4 shrink-0 rotate-12" />
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[11px] font-bold text-slate-300 tracking-widest uppercase">
              Outreach International
            </span>
            <SnowCrystal
              className="w-3 h-3 xmas-sparkle shrink-0"
              color="#bae6fd"
            />
          </div>
        </div>
      </div>
    );
  }

  // Navbar variant — carefully tuned to fit cleanly inside h-14 (56px)
  return (
    <div className="relative flex items-center gap-2 sm:gap-3 pt-2 pb-0.5 overflow-visible min-w-0">
      {/* Logo icon with Santa hat & holly sprig */}
      <FestiveLogoMark
        size="sm"
        alt="Crossborders Outreach Logo"
        className="w-8 h-8 sm:w-9 sm:h-9 group-hover:scale-105 transition-transform duration-200"
      />

      {/* Wordmark with Google-Doodle draped Christmas lights & festive symbols */}
      <div className="relative pt-1.5 min-w-0 overflow-visible">
        {/* Draped Christmas string lights directly over "The Cross Borders" */}
        <div className="absolute -top-2.5 left-0 right-0 pointer-events-none z-20">
          <XmasStringLightsStrand
            className="w-full h-4"
            bulbCount={7}
          />
        </div>

        <div className="text-navy-900 min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <span className="font-extrabold text-[12px] sm:text-[15px] leading-tight tracking-tight truncate">
              The Cross Borders
            </span>
            {/* Festive Christmas symbols beside the brand name */}
            <span className="hidden sm:inline-flex items-center gap-0.5 shrink-0" aria-hidden="true">
              <MiniXmasTree className="w-3.5 h-4" />
              <SnowCrystal className="w-3 h-3 xmas-sparkle" color="#0284c7" />
              <CandyCane className="w-3 h-3.5 rotate-12" />
            </span>
            <SnowCrystal
              className="w-2.5 h-2.5 sm:hidden xmas-sparkle shrink-0"
              color="#0284c7"
            />
          </div>
          <div className="flex items-center gap-1 text-[9px] sm:text-[11px] text-slate-500 font-bold tracking-widest uppercase leading-none mt-0.5 truncate">
            <span className="truncate">Outreach International</span>
          </div>
        </div>
      </div>
    </div>
  );
}
