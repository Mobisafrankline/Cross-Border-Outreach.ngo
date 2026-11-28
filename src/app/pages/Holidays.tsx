import React, { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Bell, Gift, Heart, Snowflake, TreePine } from "lucide-react";
import SnowfallCanvas from "../components/SnowfallCanvas";
import { CandyStripeBar, HollySprig } from "../components/ChristmasDecor";
import {
  HolidayCountdown,
  HolidayGiftSelector,
  HolidayWishWall,
} from "../components/HolidayWidgets";
import HolidayCardGenerator from "../components/HolidayCardGenerator";
import { HOLIDAY_GREETINGS } from "../../data/holiday";

export default function Holidays() {
  const [activeLanguage, setActiveLanguage] = useState(HOLIDAY_GREETINGS[0]);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* ── SOLID CHRISTMAS EVERGREEN HERO ── */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-[#14532d] text-white">
        <SnowfallCanvas className="absolute inset-0 w-full h-full" density={42} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#b91c1c] border border-[#F5B800] text-xs font-extrabold uppercase tracking-wider text-white mb-5">
            <TreePine className="w-4 h-4 text-[#FFD13B]" />
            <span>Christmas Season of Giving</span>
            <HollySprig className="w-5 h-5" />
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Give the Less Privileged a <span className="text-[#FFD13B]">Joyful Christmas</span>
          </h1>

          <p className="mt-4 text-white/90 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Every Christmas gift sponsors warm holiday feasts, fleece blankets, and wrapped presents for
            vulnerable children across Atlanta and East Africa—plus send free personalized Christmas cards below.
          </p>

          <div className="mt-7 flex flex-col items-center gap-5">
            <HolidayCountdown />

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#gift-catalog"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-extrabold text-sm border border-[#F5B800] transition-colors"
              >
                <Gift className="w-4 h-4 text-[#FFD13B]" />
                Sponsor a Christmas Gift
              </a>
              <a
                href="#card-studio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0c3b20] hover:bg-[#166534] text-white font-bold text-sm border border-[#F5B800] transition-colors"
              >
                <Snowflake className="w-4 h-4 text-[#FFD13B]" />
                Design a Free Christmas Card
              </a>
            </div>
          </div>

          {/* Solid Multilingual Christmas Greeting Switcher */}
          <div className="mt-10 max-w-2xl mx-auto bg-[#0c3b20] border border-[#166534] rounded-2xl p-5">
            <div className="flex flex-wrap justify-center gap-2 mb-3">
              {HOLIDAY_GREETINGS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveLanguage(g)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    activeLanguage.id === g.id
                      ? "bg-[#b91c1c] text-white border border-[#F5B800]"
                      : "bg-[#166534] text-white hover:bg-[#15803d]"
                  }`}
                >
                  {g.flag} {g.language}
                </button>
              ))}
            </div>
            <div className="font-heading text-xl font-extrabold text-[#FFD13B]">
              {activeLanguage.phrase}
            </div>
            <p className="text-xs sm:text-sm text-white/90 mt-1">{activeLanguage.subtitle}</p>
          </div>
        </div>
      </section>

      <CandyStripeBar />

      {/* ── CHRISTMAS GIFT CATALOG ── */}
      <section id="gift-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#b91c1c] mb-2">
            <Bell className="w-4 h-4 text-[#15803d]" />
            <span>Christmas Gift Catalog</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#14532d]">
            Turn Warm Wishes into Tangible Christmas Joy
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Select a Christmas outreach package to pre-fill your secure gift on the donation page.
          </p>
        </div>

        <HolidayGiftSelector />
      </section>

      {/* ── FREE CHRISTMAS E-CARD STUDIO ── */}
      <section id="card-studio" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HolidayCardGenerator />
      </section>

      {/* ── COMMUNITY WALL OF WARMTH ── */}
      <section id="wish-wall" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <HolidayWishWall />
      </section>

      {/* ── SOLID FOOTER CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-[#991b1b] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-[#14532d]">
          <div className="flex items-start gap-4">
            <HollySprig className="w-12 h-12 shrink-0 hidden sm:block" />
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFD13B]">
                <Heart className="w-3.5 h-3.5 fill-[#FFD13B]" />
                Year-End &amp; Christmas Giving
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold mt-1">
                Ready to Brighten a Child&rsquo;s Christmas?
              </h3>
              <p className="text-white/90 text-sm mt-1 max-w-xl">
                Every contribution strengthens food security, winter care, education, and dignity into the new year.
              </p>
            </div>
          </div>
          <Link
            to="/donate?gift=christmas-family-feast&amount=50"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#FFD13B] hover:bg-[#F5B800] text-[#14532d] font-extrabold text-sm transition-colors whitespace-nowrap"
          >
            <Gift className="w-4 h-4 text-[#991b1b]" />
            Give a Christmas Gift Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
