import React from "react";

interface HollySprigProps {
  className?: string;
}

/**
 * Custom decorative SVG holly leaves and red berries (zero star shapes).
 */
export function HollySprig({ className = "w-8 h-8" }: HollySprigProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left holly leaf */}
      <path
        d="M30 34C22 33 14 28 10 18C15 19 19 16 20 11C24 14 29 14 33 10C35 18 35 26 30 34Z"
        fill="#15803d"
        stroke="#0f5132"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M29 31C23 26 19 21 15 16"
        stroke="#86efac"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Right holly leaf */}
      <path
        d="M32 34C41 33 49 27 54 17C48 18 44 15 43 10C39 14 35 15 31 12C30 19 30 27 32 34Z"
        fill="#166534"
        stroke="#052e16"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M34 31C40 26 45 21 49 16"
        stroke="#86efac"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Bottom trailing leaf */}
      <path
        d="M31 35C27 42 29 50 36 55C37 50 40 47 45 47C43 42 40 37 31 35Z"
        fill="#15803d"
        stroke="#052e16"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Three crimson holly berries */}
      <circle cx="28" cy="36" r="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.2" />
      <circle cx="37" cy="36" r="5" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.2" />
      <circle cx="32" cy="29" r="5.2" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.2" />
      {/* Tiny crisp highlights on berries */}
      <circle cx="26.5" cy="34.3" r="1.2" fill="#ffffff" opacity="0.85" />
      <circle cx="35.5" cy="34.3" r="1.2" fill="#ffffff" opacity="0.8" />
      <circle cx="30.5" cy="27.3" r="1.3" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}

interface CandyStripeBarProps {
  className?: string;
}

/**
 * Festive crimson, snow white, and evergreen Christmas ribbon divider.
 */
export function CandyStripeBar({ className = "h-1.5 w-full" }: CandyStripeBarProps) {
  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, #b91c1c 0px, #b91c1c 12px, #ffffff 12px, #ffffff 20px, #15803d 20px, #15803d 32px, #ffffff 32px, #ffffff 40px)",
      }}
    />
  );
}
