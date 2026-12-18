import {
  AlertCircle,
  ArrowRight,
  Award,
  Bitcoin,
  BookOpen,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  CreditCard,
  DollarSign,
  Gift,
  Globe,
  Heart,
  Lock,
  Shield,
  Smartphone,
  Stethoscope,
  TrendingUp,
  Utensils,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Elements } from "@stripe/react-stripe-js";
import { getStripe, isStripeConfigured } from "../../lib/stripe";
import PaymentForm from "../components/PaymentForm";
import { HOLIDAY_GIFT_PACKAGES } from "../../data/holiday";
import {
  DEFAULT_UPCOMING_PROJECTS,
  UPCOMING_PROJECT_YEAR,
  UpcomingProject,
  fetchUpcomingProjects,
  getUpcomingProjectById,
} from "../../data/upcomingProjects";

type PaymentMethod = "card" | "bank" | "crypto";

interface OutreachCause {
  id: string;
  title: string;
  programValue: string;
  tag: string;
  summary: string;
  icon: typeof Heart;
}

const OUTREACH_CAUSES: OutreachCause[] = [
  {
    id: "general",
    title: "General Outreach Fund",
    programValue: "General donation",
    tag: "Greatest Need",
    summary: "Directs urgent aid wherever families need food, shelter, or crisis relief most.",
    icon: Heart,
  },
  {
    id: "food",
    title: "Food Support Program",
    programValue: "Food Support Program",
    tag: "Nutrition",
    summary: "Provides nutritious meals and pantry baskets for vulnerable households.",
    icon: Utensils,
  },
  {
    id: "education",
    title: "Education Support",
    programValue: "Education Support",
    tag: "Education",
    summary: "Covers tuition, uniforms, storybooks, and school supplies for students.",
    icon: BookOpen,
  },
  {
    id: "healthcare",
    title: "Healthcare Outreach",
    programValue: "Healthcare Outreach",
    tag: "Medical",
    summary: "Funds mobile clinics, maternal care, and life-saving community medicines.",
    icon: Stethoscope,
  },
  {
    id: "economic",
    title: "Economic Empowerment",
    programValue: "Economic Empowerment",
    tag: "Livelihoods",
    summary: "Supports vocational skills training and sustainable family micro-enterprises.",
    icon: TrendingUp,
  },
  {
    id: "holidays",
    title: "Happy Holidays Outreach",
    programValue: "Happy Holidays Outreach",
    tag: "Seasonal Option",
    summary: "Optional festive meals, winter blankets, and gift packs for underserved kids.",
    icon: Gift,
  },
];

function formatGiftSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function Donate() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
  const [customAmount, setCustomAmount] = useState(() => searchParams.get("amount") || "50");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [selectedCauseId, setSelectedCauseId] = useState<string>("general");
  const [selectedGiftSlug, setSelectedGiftSlug] = useState<string | null>(() =>
    searchParams.get("gift")
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() =>
    searchParams.get("project")
  );
  const [upcomingProjects, setUpcomingProjects] = useState<UpcomingProject[]>(
    DEFAULT_UPCOMING_PROJECTS
  );
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchUpcomingProjects(false).then((list) => {
      if (active) setUpcomingProjects(list);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const amountParam = searchParams.get("amount");
    const giftParam = searchParams.get("gift");
    const causeParam = searchParams.get("cause");
    const projectParam = searchParams.get("project");

    setSelectedGiftSlug(giftParam);
    setSelectedProjectId(projectParam);

    if (projectParam && getUpcomingProjectById(projectParam, upcomingProjects)) {
      setSelectedCauseId("upcoming-2027");
    } else if (giftParam) {
      setSelectedCauseId("holidays");
    } else if (causeParam && OUTREACH_CAUSES.some((c) => c.id === causeParam)) {
      setSelectedCauseId(causeParam);
    }

    if (amountParam) {
      const parsed = Number(amountParam);
      if (!isNaN(parsed) && parsed > 0) {
        setCustomAmount(String(parsed));
      }
    }
  }, [searchParams, upcomingProjects]);

  const activeCause = useMemo(
    () => OUTREACH_CAUSES.find((c) => c.id === selectedCauseId) || OUTREACH_CAUSES[0],
    [selectedCauseId]
  );

  const activeHolidayGift = useMemo(
    () => HOLIDAY_GIFT_PACKAGES.find((pkg) => pkg.id === selectedGiftSlug) || null,
    [selectedGiftSlug]
  );

  const activeUpcomingProject = useMemo(
    () => getUpcomingProjectById(selectedProjectId, upcomingProjects),
    [selectedProjectId, upcomingProjects]
  );

  const dedicationTitle = useMemo(() => {
    if (activeUpcomingProject) return activeUpcomingProject.title;
    if (activeHolidayGift) return activeHolidayGift.title;
    if (selectedGiftSlug) return formatGiftSlug(selectedGiftSlug);
    if (selectedCauseId !== "general") return activeCause.title;
    return null;
  }, [activeUpcomingProject, activeHolidayGift, selectedGiftSlug, selectedCauseId, activeCause]);

  const currentAmount = Math.max(0, Number(customAmount) || 0);

  const dynamicImpact = useMemo(() => {
    if (activeUpcomingProject) return activeUpcomingProject.impactMilestone;
    if (activeHolidayGift) return activeHolidayGift.impact;
    if (selectedCauseId !== "general") return activeCause.summary;
    if (currentAmount < 25) return "Every dollar helps provide urgent meals and critical shelter support.";
    if (currentAmount < 50) return "Provides essential school supplies and nutritious meals for children.";
    if (currentAmount < 100) return "Feeds a family of four facing crisis for an entire week.";
    if (currentAmount < 250) return "Covers life-saving medical treatment for five patients.";
    if (currentAmount < 500) return "Funds vocational training to break the cycle of poverty.";
    if (currentAmount < 1000) return "Provides a family microloan to launch a sustainable business.";
    return "Your generosity funds large-scale cross-border community programs.";
  }, [activeUpcomingProject, activeHolidayGift, selectedCauseId, activeCause, currentAmount]);

  const handleSelectCause = (causeId: string) => {
    setSelectedCauseId(causeId);
    setSelectedProjectId(null);
    const next = new URLSearchParams(searchParams);
    next.delete("project");
    if (causeId !== "holidays") {
      setSelectedGiftSlug(null);
      next.delete("gift");
    }
    if (causeId === "general") next.delete("cause");
    else next.set("cause", causeId);
    setSearchParams(next, { replace: true });
  };

  const handleSelectUpcomingProject = (projectId: string) => {
    const project = getUpcomingProjectById(projectId, upcomingProjects);
    setSelectedProjectId(projectId);
    setSelectedGiftSlug(null);
    setSelectedCauseId("upcoming-2027");
    if (project && !searchParams.get("amount")) {
      setCustomAmount(String(project.suggestedAmount));
    }
    const next = new URLSearchParams(searchParams);
    next.delete("gift");
    next.delete("cause");
    next.set("project", projectId);
    setSearchParams(next, { replace: true });
  };

  const handleResetDesignation = () => {
    setSelectedCauseId("general");
    setSelectedGiftSlug(null);
    setSelectedProjectId(null);
    const next = new URLSearchParams(searchParams);
    next.delete("gift");
    next.delete("cause");
    next.delete("project");
    setSearchParams(next, { replace: true });
  };

  const handleCopyText = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const defaultProgramForForm = useMemo(() => {
    if (activeUpcomingProject) return activeUpcomingProject.programValue;
    if (activeHolidayGift) return activeHolidayGift.title;
    if (selectedGiftSlug) return "Happy Holidays Outreach";
    return activeCause.programValue;
  }, [activeUpcomingProject, activeHolidayGift, selectedGiftSlug, activeCause]);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-source-serif">
      {/* ── Solid Open Humanitarian Hero Header ── */}
      <div className="bg-[#032B45] text-white pt-24 pb-16 sm:py-24 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a2540] border border-[#F5B800] text-[#F5B800] text-[11px] sm:text-xs font-black uppercase tracking-[0.16em] mb-6">
              <Heart className="w-3.5 h-3.5 fill-[#F5B800]" />
              <span>Make A Difference · Year-Round Impact</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-5 tracking-tight font-playfair leading-tight">
              Empower Change Through <br className="hidden sm:inline" />
              <span className="text-[#F5B800] italic font-playfair">Generosity</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-medium">
              Support our year-round outreach in food support, education, healthcare, economic
              empowerment, or dedicate an optional seasonal gift.
            </p>
          </motion.div>
        </div>

        {/* Crisp SVG Curve */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
          <svg
            className="relative block w-full h-[38px] md:h-[64px]"
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C79.8,111.45,159.2,117.8,236.4,111.5c41.3-3.4,81.4-11.2,120.7-21.7C332.9,81.6,327.3,69.5,321.39,56.44Z"
              className="fill-[#f8fafc]"
            />
          </svg>
        </div>
      </div>

      {/* Main Content: Checkout First on Mobile, Side-by-Side on Desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 pt-6 sm:pt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* ── Right on Desktop, First on Mobile: Solid Checkout Widget ── */}
          <div
            id="donate-checkout"
            className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl shadow-lg border-2 border-[#032B45] overflow-hidden"
            >
              {/* Solid Warm Gold Top Bar */}
              <div className="h-2 w-full bg-[#F5B800]" />

              <div className="p-5 sm:p-8">
                {dedicationTitle && (
                  <div className="mb-5 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#fffbeb] border border-[#F5B800] text-[#032B45]">
                    <div className="flex items-center gap-3 min-w-0">
                      {activeUpcomingProject ? (
                        <Calendar className="w-5 h-5 text-[#032B45] shrink-0" />
                      ) : (
                        <Gift className="w-5 h-5 text-[#b91c1c] shrink-0" />
                      )}
                      <div className="text-xs sm:text-sm leading-snug min-w-0">
                        <span className="font-extrabold uppercase tracking-wider text-[10px] text-[#92400e] block">
                          {activeUpcomingProject
                            ? `${UPCOMING_PROJECT_YEAR} Project · ${activeUpcomingProject.targetLaunch}`
                            : "Selected Cause"}
                        </span>
                        <span className="font-bold text-[#032B45] truncate block">
                          {dedicationTitle}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetDesignation}
                      className="text-slate-500 hover:text-[#032B45] p-1 shrink-0"
                      aria-label="Clear cause selection"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <h2 className="text-2xl sm:text-3xl font-black text-[#032B45] mb-6 flex items-center gap-3 font-playfair">
                  <CreditCard className="w-7 h-7 text-[#F5B800]" />
                  Checkout
                </h2>

                {/* Frequency Toggle */}
                <div className="flex p-1.5 bg-slate-100 rounded-full mb-6 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setDonationType("one-time")}
                    className={`flex-1 py-3 rounded-full text-xs sm:text-sm font-black transition-colors uppercase tracking-widest ${
                      donationType === "one-time"
                        ? "bg-[#032B45] text-white"
                        : "text-slate-600 hover:text-[#032B45]"
                    }`}
                  >
                    One-time
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationType("monthly")}
                    className={`flex-1 py-3 rounded-full text-xs sm:text-sm font-black transition-colors flex items-center justify-center gap-1.5 uppercase tracking-widest ${
                      donationType === "monthly"
                        ? "bg-[#F5B800] text-[#032B45]"
                        : "text-slate-600 hover:text-[#032B45]"
                    }`}
                  >
                    <Calendar className="w-4 h-4" /> Monthly
                  </button>
                </div>

                {/* Custom Amount Only */}
                <div className="space-y-2 mb-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Donation Amount ($ USD)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
                      <DollarSign className="w-6 h-6 font-bold text-[#F5B800]" />
                    </div>
                    <input
                      type="number"
                      min="1"
                      step="any"
                      placeholder="Enter amount (e.g. 25, 50, 100...)"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setPaymentMethod("card");
                      }}
                      className="w-full bg-slate-50 pl-11 sm:pl-14 pr-4 py-4 rounded-2xl border-2 border-slate-200 focus:border-[#F5B800] focus:bg-white text-2xl font-black text-[#032B45] transition-all focus:outline-none placeholder:text-slate-400 placeholder:font-medium placeholder:text-base"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Type any amount you wish to contribute — open for all causes and programs.
                  </p>
                </div>

                {/* Stripe / Checkout Area */}
                <div className="space-y-5">
                  <div className="flex items-end justify-between pb-5 border-b border-slate-200">
                    <span className="text-slate-500 font-bold uppercase tracking-widest text-[11px]">
                      Total Contribution
                    </span>
                    <span className="text-[#032B45] font-black text-3xl sm:text-4xl font-playfair">
                      ${currentAmount.toLocaleString()}
                    </span>
                  </div>

                  {currentAmount > 0 ? (
                    isStripeConfigured() ? (
                      <Elements stripe={getStripe()}>
                        <PaymentForm
                          amount={currentAmount}
                          defaultProgram={defaultProgramForForm}
                          donationType={donationType === "one-time" ? "one-time" : "recurring"}
                        />
                      </Elements>
                    ) : (
                      <div className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200 text-center">
                        <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                        <p className="text-sm text-slate-600 mb-5 font-medium leading-relaxed">
                          Card payments are currently being finalized. You can complete your gift via
                          Bank Transfer or Crypto below.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setPaymentMethod("bank");
                            document
                              .getElementById("other-ways-to-give")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="w-full py-4 bg-[#032B45] hover:bg-[#053D61] text-white rounded-xl font-black uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-2"
                        >
                          View Bank Details <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )
                  ) : (
                    <div className="bg-slate-50 rounded-2xl p-8 text-center border-2 border-dashed border-slate-300 flex flex-col items-center justify-center min-h-[140px]">
                      <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center border border-slate-200 mb-3">
                        <DollarSign className="w-5 h-5 text-slate-400" />
                      </div>
                      <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                        Select an amount above to continue
                      </p>
                    </div>
                  )}
                </div>

                {/* Security Badges */}
                <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-slate-500">
                  <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em]">
                    <Shield className="w-3.5 h-3.5 text-emerald-600" /> SSL Secured
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em]">
                    <Lock className="w-3.5 h-3.5 text-[#032B45]" /> AES-256 Encrypted
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Left on Desktop, Second on Mobile: Open Program Choice, Impact & Other Ways ── */}
          <div className="order-2 lg:order-1 lg:col-span-7 space-y-7 sm:space-y-8">
            {/* Open Fund / Cause Selector */}
            <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F5B800] block">
                    Open Giving · Choose Any Area
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#032B45] font-playfair">
                    Direct Your Contribution
                  </h2>
                </div>
                {(selectedCauseId !== "general" || selectedGiftSlug || selectedProjectId) && (
                  <button
                    type="button"
                    onClick={handleResetDesignation}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-[#032B45] text-xs font-bold border border-slate-300 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" /> Reset to General
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OUTREACH_CAUSES.map((cause) => {
                  const Icon = cause.icon;
                  const isSelected = !selectedProjectId && selectedCauseId === cause.id;
                  return (
                    <button
                      key={cause.id}
                      type="button"
                      onClick={() => handleSelectCause(cause.id)}
                      className={`text-left p-4 rounded-2xl border-2 transition-colors flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#fffbeb] border-[#F5B800]"
                          : "bg-white border-slate-200 hover:border-[#032B45]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                            isSelected
                              ? "bg-[#032B45] text-[#FFD13B]"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          <Icon className="w-3 h-3" />
                          {cause.tag}
                        </span>
                      </div>
                      <div>
                        <div className="font-bold text-[#032B45] text-sm">{cause.title}</div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {cause.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Upcoming Next-Year (2027) Projects Seeking Funding */}
              <div className="mt-7 pt-6 border-t border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#053D61] block">
                      {UPCOMING_PROJECT_YEAR} Forward Fund
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-[#032B45] font-playfair">
                      Fund an Upcoming {UPCOMING_PROJECT_YEAR} Project
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#032B45] text-[#FFD13B] text-[10px] font-extrabold uppercase tracking-wider">
                    Next Year Launch
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {upcomingProjects.map((project) => {
                    const isSelected = selectedProjectId === project.id;
                    const percent = Math.min(
                      100,
                      Math.round((project.raisedAmount / project.goalAmount) * 100)
                    );
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => handleSelectUpcomingProject(project.id)}
                        className={`text-left p-4 rounded-2xl border-2 transition-colors ${
                          isSelected
                            ? "bg-[#fffbeb] border-[#F5B800]"
                            : "bg-slate-50/70 border-slate-200 hover:border-[#032B45] hover:bg-white"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                              isSelected
                                ? "bg-[#032B45] text-[#FFD13B]"
                                : "bg-white text-[#032B45] border border-slate-200"
                            }`}
                          >
                            <Calendar className="w-3 h-3" />
                            {project.targetLaunch} · {project.countryFlag} {project.region}
                          </span>
                          <span className="text-[11px] font-extrabold text-[#032B45]">
                            ${project.raisedAmount.toLocaleString()} / $
                            {project.goalAmount.toLocaleString()} ({percent}%)
                          </span>
                        </div>
                        <div className="font-bold text-[#032B45] text-sm">{project.title}</div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {project.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Solid Impact Card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-3xl shadow-sm p-5 sm:p-8 border border-slate-200"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 bg-[#F5B800] rounded-2xl flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-[#032B45]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#032B45] font-playfair">
                    The Power of Your Gift
                  </h3>
                  <p className="text-slate-600 text-sm font-medium">
                    See how your contribution transforms lives
                  </p>
                </div>
              </div>

              <div className="bg-[#032B45] rounded-2xl p-5 sm:p-7 text-white">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="text-[11px] font-black text-[#F5B800] uppercase tracking-widest flex items-center gap-2">
                    <Heart className="w-3.5 h-3.5 fill-[#F5B800]" />
                    {dedicationTitle ? dedicationTitle : "Core Impact"}
                  </div>
                  <Globe className="w-5 h-5 text-white/60" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={dynamicImpact}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="text-lg sm:text-2xl font-bold text-white leading-snug font-playfair">
                      {dynamicImpact}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mt-5">
                <div className="text-center p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xl sm:text-3xl font-black text-[#032B45] mb-0.5">100%</div>
                  <div className="text-[9px] sm:text-[10px] text-slate-600 uppercase tracking-wider font-extrabold">
                    To Programs
                  </div>
                </div>
                <div className="text-center p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xl sm:text-3xl font-black text-[#032B45] mb-0.5">SSL</div>
                  <div className="text-[9px] sm:text-[10px] text-slate-600 uppercase tracking-wider font-extrabold">
                    Secure Data
                  </div>
                </div>
                <div className="text-center p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xl sm:text-3xl font-black text-[#032B45] mb-0.5">Tax</div>
                  <div className="text-[9px] sm:text-[10px] text-slate-600 uppercase tracking-wider font-extrabold">
                    501(c)(3)
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Other Ways to Give */}
            <div id="other-ways-to-give" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pl-1">
                <h3 className="text-xl sm:text-2xl font-black text-[#032B45] flex items-center gap-2.5 font-playfair">
                  <Building2 className="w-6 h-6 text-[#F5B800]" />
                  Other Ways to Give
                </h3>
                {paymentMethod !== "card" && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className="text-xs font-extrabold text-[#032B45] hover:text-[#F5B800] underline"
                  >
                    Switch back to Card
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod(paymentMethod === "bank" ? "card" : "bank")}
                  className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-colors text-left ${
                    paymentMethod === "bank"
                      ? "border-[#032B45] bg-[#fffbeb]"
                      : "border-slate-200 bg-white hover:border-[#032B45]"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      paymentMethod === "bank"
                        ? "bg-[#032B45] text-[#F5B800]"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-black text-[#032B45] mb-0.5">Bank &amp; Wire Transfer</div>
                    <p className="text-xs text-slate-600">Direct deposit from any global bank.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod(paymentMethod === "crypto" ? "card" : "crypto")}
                  className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-colors text-left ${
                    paymentMethod === "crypto"
                      ? "border-[#F5B800] bg-[#fffbeb]"
                      : "border-slate-200 bg-white hover:border-[#032B45]"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      paymentMethod === "crypto"
                        ? "bg-[#F5B800] text-[#032B45]"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Bitcoin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-black text-[#032B45] mb-0.5">Cryptocurrency</div>
                    <p className="text-xs text-slate-600">Donate BTC, ETH, and USDT.</p>
                  </div>
                </button>
              </div>

              {/* Bank Details Dropdown */}
              <AnimatePresence>
                {paymentMethod === "bank" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-white border-2 border-[#032B45] rounded-3xl p-5 sm:p-8 overflow-hidden"
                  >
                    <div className="flex items-center gap-2 mb-5 text-[#032B45]">
                      <Lock className="w-4 h-4 text-[#F5B800]" />
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        Bank Deposit Information
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                          Bank Name
                        </div>
                        <div className="text-base font-black text-[#032B45]">
                          Standard Chartered Bank
                        </div>

                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-4 mb-1">
                          Account Number
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-black font-mono text-[#032B45]">
                            0123456789
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyText("acct", "0123456789")}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#F5B800] text-[#032B45] border border-slate-300"
                            aria-label="Copy account number"
                          >
                            {copiedField === "acct" ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                          SWIFT / BIC Code
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-black font-mono text-[#032B45]">
                            SCBLUS33XXX
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyText("swift", "SCBLUS33XXX")}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#F5B800] text-[#032B45] border border-slate-300"
                            aria-label="Copy SWIFT code"
                          >
                            {copiedField === "swift" ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-4 mb-1">
                          Account Holder
                        </div>
                        <div className="text-base font-black uppercase text-[#032B45]">
                          Cross-borders Outreach
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      <Smartphone className="w-5 h-5 text-[#F5B800] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium break-words">
                        Send a confirmation screenshot to{" "}
                        <span className="font-bold text-[#032B45]">donations@crossborders.ngo</span>{" "}
                        to receive your tax receipt.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Crypto Details Dropdown */}
              <AnimatePresence>
                {paymentMethod === "crypto" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-[#032B45] text-white rounded-3xl p-5 sm:p-8 border-2 border-[#F5B800] overflow-hidden"
                  >
                    <div className="flex items-center gap-2 mb-5 text-[#F5B800]">
                      <Bitcoin className="w-4 h-4" />
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        Crypto Wallet Addresses
                      </span>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] text-[#F5B800] font-extrabold uppercase tracking-wider">
                            Bitcoin (BTC)
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText("btc", "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh")
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#032B45] bg-[#F5B800] hover:bg-[#FFD13B] px-2.5 py-1 rounded-lg"
                          >
                            {copiedField === "btc" ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <div className="bg-[#0a2540] p-3.5 rounded-xl font-mono text-xs sm:text-sm break-all border border-white/15 select-all">
                          bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] text-[#F5B800] font-extrabold uppercase tracking-wider">
                            Ethereum / ERC-20 (ETH, USDT)
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText("eth", "0x71C7656EC7ab88b098defB751B7401B5f6d8976F")
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#032B45] bg-[#F5B800] hover:bg-[#FFD13B] px-2.5 py-1 rounded-lg"
                          >
                            {copiedField === "eth" ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <div className="bg-[#0a2540] p-3.5 rounded-xl font-mono text-xs sm:text-sm break-all border border-white/15 select-all">
                          0x71C7656EC7ab88b098defB751B7401B5f6d8976F
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ── Solid Trust Section ── */}
      <section className="bg-white py-16 sm:py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-[#032B45] mb-4 font-playfair">
              Why Trust <span className="text-[#F5B800]">Us?</span>
            </h2>
            <div className="w-20 h-1.5 bg-[#F5B800] rounded-full mx-auto mb-5" />
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Unconditionally committed to financial accountability, transparency, and direct
              community impact across every border.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Financial Audits",
                desc: "Annual external reviews ensure every contribution reaches vulnerable families effectively.",
                icon: Shield,
                badgeBg: "bg-[#032B45]",
                iconColor: "text-[#F5B800]",
              },
              {
                title: "Impact Verified",
                desc: "Detailed quarterly public impact reports showing meals, tuition, and clinic care delivered.",
                icon: CheckCircle2,
                badgeBg: "bg-[#F5B800]",
                iconColor: "text-[#032B45]",
              },
              {
                title: "Secure Data",
                desc: "Personal and financial details are protected by bank-grade SSL and AES-256 encryption.",
                icon: Lock,
                badgeBg: "bg-[#032B45]",
                iconColor: "text-[#F5B800]",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center bg-[#f8fafc] p-6 sm:p-8 rounded-3xl border border-slate-200 hover:border-[#032B45] transition-colors"
              >
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 ${item.badgeBg} rounded-2xl flex items-center justify-center mx-auto mb-5`}
                >
                  <item.icon className={`w-7 h-7 sm:w-8 sm:h-8 ${item.iconColor}`} />
                </div>
                <h3 className="text-xl font-black text-[#032B45] mb-2.5 font-playfair">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Solid Bottom CTA ── */}
      <section className="bg-[#032B45] py-16 sm:py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 bg-[#0a2540] border border-[#F5B800] rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-[#F5B800]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5 font-playfair">
            Can&rsquo;t Give Right <span className="text-[#F5B800]">Now?</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-200 mb-9 max-w-2xl mx-auto font-medium leading-relaxed">
            There are many ways to stand with us—join our volunteer team, launch a peer fundraiser,
            or share a free Happy Holidays greeting card.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/opportunities"
              className="w-full sm:w-auto px-8 py-4 bg-[#F5B800] hover:bg-[#FFD13B] text-[#032B45] rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-colors flex items-center justify-center gap-2.5"
            >
              Explore Opportunities <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/holidays"
              className="w-full sm:w-auto px-8 py-4 bg-[#0a2540] hover:bg-[#14532d] text-white border border-[#F5B800] rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-colors flex items-center justify-center gap-2.5"
            >
              <Gift className="w-4 h-4 text-[#F5B800]" />
              Happy Holidays Hub
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
