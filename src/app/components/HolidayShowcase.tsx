import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Bell, Gift, Heart, Snowflake } from "lucide-react";
import SnowfallCanvas from "./SnowfallCanvas";
import { CandyStripeBar, HollySprig } from "./ChristmasDecor";
import {
  DEFAULT_HOLIDAY_CONFIG,
  HOLIDAY_GIFT_PACKAGES,
  HolidayConfig,
} from "../../data/holiday";
import { supabase } from "../../lib/supabase";

function getHolidayTimeLeft(targetIso?: string) {
  const now = new Date();
  let target = targetIso ? new Date(targetIso) : new Date(NaN);
  if (isNaN(target.getTime())) {
    target = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    isSeasonEnded: diff === 0,
  };
}

const SYMBOL_ICONS = {
  gift: Gift,
  snowflake: Snowflake,
  bell: Bell,
  heart: Heart,
};

/**
 * Compact, mobile-responsive Happy Holidays showcase section on Home.tsx.
 * Solid Evergreen, Crimson Red, Snow White, and Warm Gold palette.
 */
export default function HolidayShowcase() {
  const [config, setConfig] = useState<HolidayConfig>(DEFAULT_HOLIDAY_CONFIG);
  const [loaded, setLoaded] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getHolidayTimeLeft(config.targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getHolidayTimeLeft(config.targetDate));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [config.targetDate]);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const { data } = await supabase
          .from("site_settings")
          .select("value")
          .eq("key", "holiday_config")
          .maybeSingle();
        if (active && data?.value) {
          const merged = { ...DEFAULT_HOLIDAY_CONFIG, ...data.value };
          setConfig(merged);
          setTimeLeft(getHolidayTimeLeft(merged.targetDate));
        }
      } catch {
        // Use default Happy Holidays config gracefully if offline
      } finally {
        if (active) setLoaded(true);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  if (loaded && !config.enabled) {
    return null;
  }

  return (
    <section
      id="holiday-outreach"
      className="relative overflow-hidden bg-gradient-to-br from-[#0c3b20] via-[#14532d] to-[#0f3f24] text-white border-b-4 border-[#F5B800]"
    >
      <CandyStripeBar />

      {config.showSnowfall && <SnowfallCanvas className="absolute inset-0 w-full h-full" density={26} />}

      {/* Subtle warm radial accents */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#b91c1c]/20 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#F5B800]/15 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Happy Holidays Message + Countdown + CTAs */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#b91c1c] text-white border border-[#F5B800] text-xs font-extrabold uppercase tracking-wider shadow-md">
                <Gift className="w-3.5 h-3.5 text-[#FFD13B]" />
                <span>{config.badge}</span>
              </span>
              <HollySprig className="w-8 h-8" />
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              {config.heading}
            </h2>

            <p className="text-white/90 text-sm sm:text-base max-w-xl leading-relaxed">
              {config.subheading}
            </p>

            {/* Upgraded Countdown Strip */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#072815]/80 border border-white/15 backdrop-blur-sm text-xs shadow-inner">
              <Snowflake className="w-4 h-4 text-[#FFD13B] shrink-0" />
              {timeLeft.isSeasonEnded ? (
                <span className="font-bold text-[#FFD13B]">
                  Happy New Year 2027 · Spreading Love &amp; Hope!
                </span>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-[#b91c1c] text-[#FFD13B] font-extrabold tabular-nums">
                      {timeLeft.days}d
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#b91c1c] text-[#FFD13B] font-extrabold tabular-nums">
                      {timeLeft.hours}h
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#b91c1c] text-[#FFD13B] font-extrabold tabular-nums">
                      {timeLeft.minutes}m
                    </span>
                  </div>
                  <span className="text-white/90 font-semibold">{config.countdownLabel}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link
                to="/donate?amount=50&gift=holiday-warmth-pack"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-extrabold text-sm border border-[#F5B800] transition-all shadow-md hover:-translate-y-0.5"
              >
                <Gift className="w-4 h-4 text-[#FFD13B]" />
                <span>Give a Holiday Gift</span>
              </Link>
              <Link
                to="/holidays"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/25 transition-all"
              >
                <Heart className="w-4 h-4 text-[#FFD13B]" />
                <span>Free E-Cards &amp; Wishes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-1">
              <a
                href="#upcoming-projects"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFD13B] hover:text-white transition-colors underline underline-offset-4"
              >
                <span>See our 2027 Upcoming Projects needing support</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Mobile-Responsive 2x2 Snow-White Holiday Gift Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HOLIDAY_GIFT_PACKAGES.map((pkg) => {
              const Icon = SYMBOL_ICONS[pkg.symbol];
              const isCrimson = pkg.accent === "crimson";
              const isGold = pkg.accent === "gold";
              return (
                <Link
                  key={pkg.id}
                  to={`/donate?amount=${pkg.amount}&gift=${encodeURIComponent(pkg.id)}`}
                  className="group bg-white text-slate-900 rounded-2xl p-5 shadow-lg border-t-4 transition-all hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
                  style={{
                    borderTopColor: isCrimson
                      ? "#b91c1c"
                      : isGold
                      ? "#F5B800"
                      : "#15803d",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isCrimson
                            ? "bg-[#fef2f2] text-[#991b1b]"
                            : isGold
                            ? "bg-[#fffbeb] text-[#92400e]"
                            : "bg-[#f0fdf4] text-[#14532d]"
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{pkg.badge}</span>
                      </span>
                      <span className="font-heading text-xl font-extrabold text-[#14532d]">
                        ${pkg.amount}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-extrabold text-slate-900 group-hover:text-[#b91c1c] transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {pkg.impact}
                    </p>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#991b1b]">
                    <span>{pkg.region}</span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fef2f2] group-hover:bg-[#b91c1c] group-hover:text-white transition-colors">
                      Sponsor <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
