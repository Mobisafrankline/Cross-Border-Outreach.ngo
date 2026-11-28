import React from "react";
import { Link } from "react-router";
import { Gift, Heart, X } from "lucide-react";
import { CandyStripeBar, HollySprig } from "./ChristmasDecor";

interface HolidayPopupProps {
  onDismiss: () => void;
}

/**
 * Compact, mobile-responsive Happy Holidays greeting toast.
 * Focuses on free E-Cards + open holiday donation with zero content redundancy.
 */
export default function HolidayPopup({ onDismiss }: HolidayPopupProps) {
  return (
    <div
      role="dialog"
      aria-label="Happy Holidays Greeting"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:bottom-5 sm:right-5 z-[9999] sm:w-[300px] bg-white rounded-2xl shadow-xl border-2 border-[#14532d] overflow-hidden animate-fade-in-up"
    >
      <CandyStripeBar className="h-1 w-full" />

      <div className="bg-[#14532d] px-3.5 py-2.5 text-white flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFD13B]">
          <Gift className="w-3.5 h-3.5 shrink-0" />
          <span>Happy Holidays</span>
        </div>
        <div className="flex items-center gap-1">
          <HollySprig className="w-5 h-5" />
          <button
            type="button"
            onClick={onDismiss}
            className="text-white hover:bg-[#0f3d22] rounded-full p-1 transition-colors"
            aria-label="Close holiday greeting"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3.5 bg-white">
        <h4 className="font-heading text-sm font-extrabold text-[#14532d] mb-1">
          Share Warmth Across Borders
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed mb-3">
          Create a free printable Happy Holidays E-Card or support families in need this season.
        </p>

        <div className="flex items-center gap-2">
          <Link
            to="/holidays"
            onClick={onDismiss}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold text-xs transition-colors"
          >
            <Gift className="w-3.5 h-3.5 text-[#FFD13B]" />
            <span>Free E-Cards</span>
          </Link>
          <Link
            to="/donate"
            onClick={onDismiss}
            className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-[#14532d] hover:bg-[#0c3b20] text-white font-bold text-xs transition-colors whitespace-nowrap"
          >
            <Heart className="w-3.5 h-3.5 text-[#FFD13B]" />
            <span>Donate</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
