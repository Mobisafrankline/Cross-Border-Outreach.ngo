import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Bell,
  Clock,
  Gift,
  Heart,
  MapPin,
  Send,
  Snowflake,
} from "lucide-react";
import {
  HOLIDAY_GIFT_PACKAGES,
  HolidayWish,
  STARTER_HOLIDAY_WISHES,
  STORAGE_KEYS,
} from "../../data/holiday";
import { HollySprig } from "./ChristmasDecor";

function computeHolidayCountdown() {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isSeasonEnded: diff === 0,
  };
}

export function HolidayCountdown() {
  const [timeLeft, setTimeLeft] = useState(computeHolidayCountdown);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeHolidayCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.isSeasonEnded) {
    return (
      <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#b91c1c] border border-[#F5B800] text-white">
        <Gift className="w-5 h-5 text-[#FFD13B]" />
        <span className="font-heading font-extrabold text-sm sm:text-base">
          Happy Holidays! Spreading Love &amp; Hope Across Borders
        </span>
      </div>
    );
  }

  const units = [
    { label: "Days", value: String(timeLeft.days).padStart(2, "0") },
    { label: "Hrs", value: String(timeLeft.hours).padStart(2, "0") },
    { label: "Min", value: String(timeLeft.minutes).padStart(2, "0") },
    { label: "Sec", value: String(timeLeft.seconds).padStart(2, "0") },
  ];

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-[#0c3b20] border border-[#166534] max-w-full">
      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#FFD13B]">
        <Clock className="w-3.5 h-3.5" />
        <span>Holiday Season Ends In</span>
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2">
        {units.map((u) => (
          <div
            key={u.label}
            className="min-w-[40px] sm:min-w-[46px] text-center px-2 py-1 rounded-lg bg-[#b91c1c] border border-[#991b1b]"
          >
            <div className="font-heading text-sm sm:text-base font-extrabold text-white leading-tight tabular-nums">
              {u.value}
            </div>
            <div className="text-[9px] sm:text-[10px] font-semibold uppercase text-[#FFD13B]">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const GIFT_ICONS = {
  gift: Gift,
  snowflake: Snowflake,
  bell: Bell,
  heart: Heart,
};

export function HolidayGiftSelector() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {HOLIDAY_GIFT_PACKAGES.map((pkg) => {
        const Icon = GIFT_ICONS[pkg.symbol];
        const isCrimson = pkg.accent === "crimson";
        const isGold = pkg.accent === "gold";
        return (
          <div
            key={pkg.id}
            className="bg-white rounded-2xl p-5 sm:p-6 shadow-md border border-slate-200 border-t-4 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all"
            style={{
              borderTopColor: isCrimson ? "#b91c1c" : isGold ? "#F5B800" : "#15803d",
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                    isCrimson
                      ? "bg-[#fef2f2] text-[#991b1b]"
                      : isGold
                      ? "bg-[#fffbeb] text-[#92400e]"
                      : "bg-[#f0fdf4] text-[#14532d]"
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {pkg.badge}
                </span>
                <span className="font-heading text-2xl font-extrabold text-[#14532d]">
                  ${pkg.amount}
                </span>
              </div>
              <h4 className="font-heading text-lg font-extrabold text-slate-900 mb-1.5">
                {pkg.title}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">{pkg.impact}</p>
            </div>

            <div>
              <div className="text-xs font-semibold text-slate-500 flex items-center gap-1 mb-4">
                <MapPin className="w-3.5 h-3.5 text-[#b91c1c]" />
                {pkg.region}
              </div>
              <Link
                to={`/donate?amount=${pkg.amount}&gift=${encodeURIComponent(pkg.id)}`}
                className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-extrabold text-sm transition-colors ${
                  isCrimson
                    ? "bg-[#b91c1c] hover:bg-[#991b1b] text-white"
                    : "bg-[#14532d] hover:bg-[#0c3b20] text-white"
                }`}
              >
                <Gift className="w-4 h-4 text-[#FFD13B]" />
                <span>Sponsor ${pkg.amount}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function HolidayWishWall({ compact = false }: { compact?: boolean }) {
  const [wishes, setWishes] = useState<HolidayWish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore invalid JSON
    }
    return STARTER_HOLIDAY_WISHES;
  });

  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [justPosted, setJustPosted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;

    const newWish: HolidayWish = {
      id: `wish-${Date.now()}`,
      author: author.trim(),
      location: location.trim() || "Global Partner",
      message: message.trim(),
      createdAt: "Just now",
    };

    const next = [newWish, ...wishes].slice(0, 20);
    setWishes(next);
    try {
      localStorage.setItem(STORAGE_KEYS.WISHES, JSON.stringify(next));
    } catch {
      // storage quota optional
    }

    setAuthor("");
    setLocation("");
    setMessage("");
    setJustPosted(true);
    setTimeout(() => setJustPosted(false), 2500);
  };

  const visibleWishes = compact ? wishes.slice(0, 3) : wishes.slice(0, 6);

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border-2 border-[#b91c1c]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <HollySprig className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#b91c1c]">
              <Heart className="w-3.5 h-3.5 fill-[#b91c1c]" />
              Holiday Wall of Warmth
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#14532d]">
              Leave a Holiday Blessing
            </h3>
          </div>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#fef2f2] text-[#991b1b] border border-[#b91c1c]">
          {wishes.length} Blessings Shared
        </span>
      </div>

      {/* Responsive Wish Submission Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6">
        <input
          type="text"
          required
          maxLength={45}
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Your Name *"
          className="md:col-span-4 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532d]"
        />
        <input
          type="text"
          maxLength={45}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City / Country (optional)"
          className="md:col-span-3 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532d]"
        />
        <input
          type="text"
          required
          maxLength={140}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a warm Happy Holidays message..."
          className="md:col-span-5 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532d]"
        />
        <div className="md:col-span-12 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          {justPosted ? (
            <span className="text-xs font-bold text-[#15803d]">
              Your holiday blessing was pinned to the wall!
            </span>
          ) : (
            <span className="text-xs text-slate-500">
              Encourages volunteers &amp; families in Atlanta and East Africa.
            </span>
          )}
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold text-sm transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Post Blessing
          </button>
        </div>
      </form>

      {/* Pinned Wishes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visibleWishes.map((w, idx) => (
          <div
            key={w.id}
            className={`p-4 rounded-2xl border flex flex-col justify-between ${
              idx % 2 === 0
                ? "bg-[#f0fdf4] border-[#15803d]"
                : "bg-[#fef2f2] border-[#b91c1c]"
            }`}
          >
            <p className="text-sm text-slate-700 leading-relaxed mb-3 italic">
              &ldquo;{w.message}&rdquo;
            </p>
            <div className="flex items-center justify-between text-xs border-t border-slate-200 pt-2.5">
              <span className="font-bold text-[#14532d] truncate">{w.author}</span>
              <span className="text-slate-600 shrink-0">{w.location}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
