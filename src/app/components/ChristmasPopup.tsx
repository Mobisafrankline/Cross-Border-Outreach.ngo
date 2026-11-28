import React from "react";
import { Link } from "react-router";
import { Gift, Snowflake, TreePine, X } from "lucide-react";
import { CandyStripeBar, HollySprig } from "./ChristmasDecor";

interface ChristmasPopupProps {
  onDismiss: () => void;
}

/**
 * Single unobtrusive bottom-right Christmas giving popup shown on the homepage.
 * Uses crisp solid Christmas Evergreen, Crimson Red, Snow White, and Warm Gold colors.
 */
export default function ChristmasPopup({ onDismiss }: ChristmasPopupProps) {
  return (
    <div
      role="dialog"
      aria-label="Christmas Season of Giving"
      className="fixed bottom-5 right-5 z-[9999] w-[320px] max-w-[calc(100vw-2.25rem)] bg-white rounded-2xl shadow-xl border-2 border-[#14532d] overflow-hidden animate-fade-in-up"
    >
      {/* Festive Christmas red/white/green top ribbon */}
      <CandyStripeBar />

      {/* Solid Christmas Evergreen Header */}
      <div className="bg-[#14532d] px-4 pt-3.5 pb-3 text-white">
        <div className="flex items-start justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#b91c1c] border border-[#F5B800] text-[10px] font-extrabold uppercase tracking-wider text-white">
            <TreePine className="w-3 h-3 text-[#FFD13B] shrink-0" />
            <span>Christmas Season</span>
          </div>
          <div className="flex items-center gap-1">
            <HollySprig className="w-6 h-6 -mt-0.5" />
            <button
              type="button"
              onClick={onDismiss}
              className="text-white hover:bg-[#0f3d22] rounded-full p-1 transition-colors"
              aria-label="Close Christmas popup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h4 className="font-heading text-[16px] font-extrabold text-white leading-snug mt-2">
          Give the Less Privileged a Good Christmas
        </h4>
      </div>

      {/* Solid Snow White Body */}
      <div className="p-3.5 bg-white">
        <p className="text-xs text-slate-600 leading-relaxed mb-3">
          Share warm Christmas meals, cozy blankets, and gifts with vulnerable children in Atlanta &amp; Kenya.
        </p>

        {/* 3 Solid Christmas Gift Tiers */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <Link
            to="/donate?amount=25&gift=christmas-family-feast"
            onClick={onDismiss}
            className="flex flex-col items-center text-center p-2 rounded-xl bg-[#fef2f2] hover:bg-[#fee2e2] border border-[#b91c1c] transition-colors group"
          >
            <Gift className="w-4 h-4 text-[#b91c1c] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-extrabold text-[#991b1b]">$25</span>
            <span className="text-[10px] text-slate-700 font-semibold leading-tight">Feast</span>
          </Link>
          <Link
            to="/donate?amount=50&gift=christmas-warmth-pack"
            onClick={onDismiss}
            className="flex flex-col items-center text-center p-2 rounded-xl bg-[#f0fdf4] hover:bg-[#dcfce7] border border-[#15803d] transition-colors group"
          >
            <Snowflake className="w-4 h-4 text-[#15803d] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-extrabold text-[#14532d]">$50</span>
            <span className="text-[10px] text-slate-700 font-semibold leading-tight">Warmth</span>
          </Link>
          <Link
            to="/donate?amount=100&gift=child-christmas-kit"
            onClick={onDismiss}
            className="flex flex-col items-center text-center p-2 rounded-xl bg-[#fffbeb] hover:bg-[#fef3c7] border border-[#F5B800] transition-colors group"
          >
            <TreePine className="w-4 h-4 text-[#14532d] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-extrabold text-[#991b1b]">$100</span>
            <span className="text-[10px] text-slate-700 font-semibold leading-tight">Joy Kit</span>
          </Link>
        </div>

        {/* Clean Action Row */}
        <div className="flex items-center gap-2">
          <Link
            to="/donate?amount=50&gift=christmas-warmth-pack"
            onClick={onDismiss}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold text-xs transition-colors"
          >
            <Gift className="w-3.5 h-3.5 text-[#FFD13B]" />
            <span>Give Joy Now</span>
          </Link>
          <Link
            to="/holidays"
            onClick={onDismiss}
            className="py-2 px-3 rounded-lg bg-[#14532d] hover:bg-[#0f3d22] text-white font-bold text-xs transition-colors whitespace-nowrap"
          >
            E-Cards
          </Link>
        </div>
      </div>
    </div>
  );
}
