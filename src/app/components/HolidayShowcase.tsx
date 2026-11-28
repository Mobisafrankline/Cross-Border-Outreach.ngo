import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Bell, Gift, Heart, Snowflake, TreePine } from "lucide-react";
import SnowfallCanvas from "./SnowfallCanvas";
import { CandyStripeBar, HollySprig } from "./ChristmasDecor";
import {
  DEFAULT_HOLIDAY_CONFIG,
  HOLIDAY_GIFT_PACKAGES,
  HolidayConfig,
} from "../../data/holiday";
import { supabase } from "../../lib/supabase";

function getChristmasTimeLeft(targetIso?: string) {
  const now = new Date();
  let target = targetIso ? new Date(targetIso) : new Date(NaN);
  if (isNaN(target.getTime())) {
    const year =
      now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
    target = new Date(year, 11, 25, 0, 0, 0);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    isChristmasDay: diff === 0,
  };
}

const SYMBOL_ICONS = {
  gift: Gift,
  snowflake: Snowflake,
  tree: TreePine,
  bell: Bell,
};

/**
 * Compact, uncluttered Christmas section placed on Home.tsx.
 * Styled with solid Christmas Evergreen, Crimson Red, Snow White, and Warm Gold.
 */
export default function HolidayShowcase() {
  const [config, setConfig] = useState<HolidayConfig>(DEFAULT_HOLIDAY_CONFIG);
  const [loaded, setLoaded] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getChristmasTimeLeft(config.targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getChristmasTimeLeft(config.targetDate));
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
          setTimeLeft(getChristmasTimeLeft(merged.targetDate));
        }
      } catch {
        // Use default Christmas config gracefully if offline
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
      id="christmas-outreach"
      className="relative overflow-hidden bg-[#14532d] text-white"
    >
      {/* Festive Christmas red/white/green ribbon */}
      <CandyStripeBar />

      {config.showSnowfall && <SnowfallCanvas className="absolute inset-0 w-full h-full" density={26} />}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Concise Christmas Message + Countdown + CTAs */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#b91c1c] text-white border border-[#F5B800] text-xs font-extrabold uppercase tracking-wider">
                <TreePine className="w-3.5 h-3.5 text-[#FFD13B]" />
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

            {/* Compact Solid Countdown Strip */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-[#0c3b20] border border-[#166534] text-xs">
              <Snowflake className="w-4 h-4 text-[#FFD13B] shrink-0" />
              {timeLeft.isChristmasDay ? (
                <span className="font-bold text-[#FFD13B]">Merry Christmas Day!</span>
              ) : (
                <span className="text-white">
                  <strong className="text-[#FFD13B] font-extrabold">{timeLeft.days}d</strong>{" "}
                  <strong className="text-[#FFD13B] font-extrabold">{timeLeft.hours}h</strong>{" "}
                  {config.countdownLabel}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/donate?amount=50&gift=christmas-warmth-pack"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-extrabold text-sm border border-[#F5B800] transition-colors"
              >
                <Gift className="w-4 h-4 text-[#FFD13B]" />
                <span>Give a Christmas Gift</span>
              </Link>
              <Link
                to="/holidays"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0c3b20] hover:bg-[#166534] text-white font-bold text-sm border border-[#F5B800] transition-colors"
              >
                <Heart className="w-4 h-4 text-[#FFD13B]" />
                <span>Free E-Cards &amp; Wishes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Crisp 2x2 Solid Snow-White Christmas Gift Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {HOLIDAY_GIFT_PACKAGES.map((pkg) => {
              const Icon = SYMBOL_ICONS[pkg.symbol];
              const isCrimson = pkg.accent === "crimson";
              const isGold = pkg.accent === "gold";
              return (
                <Link
                  key={pkg.id}
                  to={`/donate?amount=${pkg.amount}&gift=${encodeURIComponent(pkg.id)}`}
                  className="group bg-white text-slate-900 rounded-2xl p-4 shadow-md border-t-4 transition-all hover:-translate-y-0.5 hover:shadow-lg flex flex-col justify-between"
                  style={{
                    borderTopColor: isCrimson
                      ? "#b91c1c"
                      : isGold
                      ? "#F5B800"
                      : "#15803d",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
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
                    <h3 className="font-heading text-sm font-extrabold text-slate-900 group-hover:text-[#991b1b] transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {pkg.impact}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#991b1b]">
                    <span>{pkg.region}</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Sponsor <ArrowRight className="w-3.5 h-3.5" />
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
