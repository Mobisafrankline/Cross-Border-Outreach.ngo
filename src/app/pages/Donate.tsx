import {
  AlertCircle,
  ArrowRight,
  Award,
  Bell,
  Bitcoin,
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
  Snowflake,
  TreePine,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Elements } from "@stripe/react-stripe-js";
import { getStripe, isStripeConfigured } from "../../lib/stripe";
import PaymentForm from "../components/PaymentForm";
import SnowfallCanvas from "../components/SnowfallCanvas";
import { CandyStripeBar, HollySprig } from "../components/ChristmasDecor";
import { HOLIDAY_GIFT_PACKAGES } from "../../data/holiday";

type PaymentMethod = "card" | "bank" | "crypto" | "other";

const GIFT_ICONS = {
  gift: Gift,
  snowflake: Snowflake,
  tree: TreePine,
  bell: Bell,
};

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
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [selectedGiftSlug, setSelectedGiftSlug] = useState<string | null>(() =>
    searchParams.get("gift")
  );
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  useEffect(() => {
    const amountParam = searchParams.get("amount");
    const giftParam = searchParams.get("gift");

    setSelectedGiftSlug(giftParam);

    if (amountParam) {
      const parsed = Number(amountParam);
      if (!isNaN(parsed) && parsed > 0) {
        if (predefinedAmounts.includes(parsed)) {
          setSelectedAmount(parsed);
          setCustomAmount("");
        } else {
          setSelectedAmount(null);
          setCustomAmount(String(parsed));
        }
      }
    }
  }, [searchParams]);

  const activeGiftPackage = useMemo(
    () => HOLIDAY_GIFT_PACKAGES.find((pkg) => pkg.id === selectedGiftSlug) || null,
    [selectedGiftSlug]
  );

  const resolvedGiftTitle = useMemo(() => {
    if (activeGiftPackage) return activeGiftPackage.title;
    if (selectedGiftSlug) return formatGiftSlug(selectedGiftSlug);
    return null;
  }, [activeGiftPackage, selectedGiftSlug]);

  const currentAmount = selectedAmount !== null ? selectedAmount : Number(customAmount) || 0;

  const dynamicImpact = useMemo(() => {
    if (activeGiftPackage) return activeGiftPackage.impact;
    if (currentAmount < 25) return "Every dollar helps us provide warm Christmas meals and urgent shelter aid.";
    if (currentAmount < 50) return "Provides a warm Christmas family meal basket and school supplies for young minds.";
    if (currentAmount < 100) return "Delivers winter warmth blankets and full nutrition support for a family of four.";
    if (currentAmount < 250) return "Sponsors wrapped children's Christmas gifts, school kits, and essential clinic care.";
    if (currentAmount < 500) return "Hosts a community Christmas meal celebration and funds vocational training.";
    if (currentAmount < 1000) return "Provides a family microloan alongside full holiday hunger relief.";
    return "Funds transformative cross-border shelter, holiday meals, and lasting community programs.";
  }, [activeGiftPackage, currentAmount]);

  const handleSelectGiftPackage = (pkgId: string, amount: number) => {
    setSelectedGiftSlug(pkgId);
    setSelectedAmount(amount);
    setCustomAmount("");
    setPaymentMethod("card");

    const next = new URLSearchParams(searchParams);
    next.set("gift", pkgId);
    next.set("amount", String(amount));
    setSearchParams(next, { replace: true });
  };

  const handleClearGift = () => {
    setSelectedGiftSlug(null);
    const next = new URLSearchParams(searchParams);
    next.delete("gift");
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
    if (activeGiftPackage) return activeGiftPackage.title;
    if (resolvedGiftTitle) return "Christmas Joy Outreach";
    return "General donation";
  }, [activeGiftPackage, resolvedGiftTitle]);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-source-serif">
      {/* ── Solid Christmas Hero Header ── */}
      <div className="bg-[#14532d] text-white py-24 lg:py-28 relative overflow-hidden">
        <SnowfallCanvas className="absolute inset-0 w-full h-full" density={26} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#b91c1c] border border-[#F5B800] text-white text-xs font-extrabold uppercase tracking-[0.16em] mb-6">
              <TreePine className="w-3.5 h-3.5 text-[#FFD13B]" />
              <span>Christmas Season · 100% Direct Aid</span>
              <HollySprig className="w-5 h-5" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tight font-playfair">
              Give the Less Privileged <br />
              <span className="text-[#FFD13B] italic font-playfair">a Good Christmas</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
              Sponsor warm holiday meals, cozy blankets, and gifts for vulnerable children across
              Atlanta and East Africa—every dollar goes directly toward dignity and care.
            </p>
          </motion.div>
        </div>

        {/* Crisp SVG Curve to Body */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
          <svg
            className="relative block w-full h-[46px] md:h-[68px]"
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

      <CandyStripeBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 pt-10 relative z-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* ── Left Column: Christmas Gift Picker, Impact & Other Ways to Give ── */}
          <div className="lg:col-span-7 space-y-8">
            {/* Sponsor a Specific Christmas Gift Package */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#14532d] shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <HollySprig className="w-8 h-8 shrink-0" />
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#b91c1c] block">
                      Optional Holiday Dedication
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-[#14532d] font-playfair">
                      Choose a Christmas Gift Package
                    </h2>
                  </div>
                </div>
                {selectedGiftSlug && (
                  <button
                    type="button"
                    onClick={handleClearGift}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#fef2f2] hover:bg-[#fee2e2] text-[#991b1b] text-xs font-bold border border-[#b91c1c] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" /> General Gift
                  </button>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {HOLIDAY_GIFT_PACKAGES.map((pkg) => {
                  const Icon = GIFT_ICONS[pkg.symbol];
                  const isSelected = selectedGiftSlug === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => handleSelectGiftPackage(pkg.id, pkg.amount)}
                      className={`text-left p-4 rounded-2xl border-2 transition-colors flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#fef2f2] border-[#b91c1c]"
                          : "bg-white border-slate-200 hover:border-[#14532d]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                            isSelected
                              ? "bg-[#b91c1c] text-white"
                              : "bg-[#f0fdf4] text-[#14532d]"
                          }`}
                        >
                          <Icon className="w-3 h-3" />
                          {pkg.badge}
                        </span>
                        <span className="font-heading text-lg font-extrabold text-[#14532d]">
                          ${pkg.amount}
                        </span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{pkg.title}</div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{pkg.impact}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Solid Impact Card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-3xl shadow-md p-6 sm:p-8 border border-slate-200"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#FFD13B] rounded-2xl flex items-center justify-center shrink-0 border border-[#F5B800]">
                  <Award className="w-6 h-6 text-[#14532d]" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#14532d] font-playfair">
                    The Power of Your Gift
                  </h3>
                  <p className="text-slate-600 text-sm font-medium">
                    Direct, transparent support in Atlanta &amp; Kenya
                  </p>
                </div>
              </div>

              <div className="bg-[#b91c1c] rounded-2xl p-6 sm:p-7 text-white border border-[#991b1b]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="text-[11px] font-extrabold text-[#FFD13B] uppercase tracking-widest flex items-center gap-2">
                    <Heart className="w-3.5 h-3.5 fill-[#FFD13B]" />
                    {resolvedGiftTitle ? resolvedGiftTitle : "Core Christmas Impact"}
                  </div>
                  <Globe className="w-5 h-5 text-white/75" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={dynamicImpact}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="text-xl sm:text-2xl font-bold text-white leading-snug font-playfair">
                      {dynamicImpact}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-3.5 rounded-2xl bg-[#f0fdf4] border border-[#15803d]">
                  <div className="text-2xl font-black text-[#14532d] mb-0.5">100%</div>
                  <div className="text-[10px] text-[#15803d] uppercase tracking-wider font-extrabold">
                    To Programs
                  </div>
                </div>
                <div className="text-center p-3.5 rounded-2xl bg-[#fef2f2] border border-[#b91c1c]">
                  <div className="text-2xl font-black text-[#991b1b] mb-0.5">SSL</div>
                  <div className="text-[10px] text-[#b91c1c] uppercase tracking-wider font-extrabold">
                    Secure Data
                  </div>
                </div>
                <div className="text-center p-3.5 rounded-2xl bg-[#fffbeb] border border-[#F5B800]">
                  <div className="text-2xl font-black text-[#14532d] mb-0.5">Tax</div>
                  <div className="text-[10px] text-[#92400e] uppercase tracking-wider font-extrabold">
                    501(c)(3) Cert
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Other Ways to Give */}
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 pl-1">
                <h3 className="text-2xl font-black text-[#14532d] flex items-center gap-2.5 font-playfair">
                  <Gift className="w-6 h-6 text-[#b91c1c]" />
                  Other Ways to Give
                </h3>
                {paymentMethod !== "card" && (
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className="text-xs font-extrabold text-[#14532d] hover:text-[#b91c1c] underline"
                  >
                    Switch back to Card
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod(paymentMethod === "bank" ? "card" : "bank")}
                  className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-colors text-left ${
                    paymentMethod === "bank"
                      ? "border-[#14532d] bg-[#f0fdf4]"
                      : "border-slate-200 bg-white hover:border-[#14532d]"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      paymentMethod === "bank"
                        ? "bg-[#14532d] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-black text-slate-900 mb-0.5">Bank &amp; Wire Transfer</div>
                    <p className="text-xs text-slate-600">Direct deposit from any global bank.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod(paymentMethod === "crypto" ? "card" : "crypto")}
                  className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-colors text-left ${
                    paymentMethod === "crypto"
                      ? "border-[#b91c1c] bg-[#fef2f2]"
                      : "border-slate-200 bg-white hover:border-[#b91c1c]"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      paymentMethod === "crypto"
                        ? "bg-[#b91c1c] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Bitcoin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-black text-slate-900 mb-0.5">Cryptocurrency</div>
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
                    className="bg-white border-2 border-[#14532d] rounded-3xl p-6 sm:p-8 overflow-hidden"
                  >
                    <div className="flex items-center gap-2 mb-6 text-[#14532d]">
                      <Lock className="w-4 h-4 text-[#b91c1c]" />
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        Bank Deposit Information
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                          Bank Name
                        </div>
                        <div className="text-base font-black text-slate-900">
                          Standard Chartered Bank
                        </div>

                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-5 mb-1">
                          Account Number
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-black font-mono text-[#14532d]">
                            0123456789
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyText("acct", "0123456789")}
                            className="p-1.5 rounded-lg bg-[#f0fdf4] hover:bg-[#dcfce7] text-[#14532d] border border-[#15803d]"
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
                          <span className="text-lg font-black font-mono text-[#14532d]">
                            SCBLUS33XXX
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyText("swift", "SCBLUS33XXX")}
                            className="p-1.5 rounded-lg bg-[#f0fdf4] hover:bg-[#dcfce7] text-[#14532d] border border-[#15803d]"
                            aria-label="Copy SWIFT code"
                          >
                            {copiedField === "swift" ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-5 mb-1">
                          Account Holder
                        </div>
                        <div className="text-base font-black uppercase text-slate-900">
                          Cross-borders Outreach
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-200 flex items-start gap-3 bg-[#f0fdf4] p-4 rounded-2xl border border-[#15803d]">
                      <Smartphone className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        Send a confirmation screenshot to{" "}
                        <span className="font-bold text-[#14532d]">donations@crossborders.ngo</span>{" "}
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
                    className="bg-[#14532d] text-white rounded-3xl p-6 sm:p-8 border-2 border-[#b91c1c] overflow-hidden"
                  >
                    <div className="flex items-center gap-2 mb-6 text-[#FFD13B]">
                      <Bitcoin className="w-4 h-4" />
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        Crypto Wallet Addresses
                      </span>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] text-[#FFD13B] font-extrabold uppercase tracking-wider">
                            Bitcoin (BTC)
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText("btc", "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh")
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-white bg-[#0c3b20] hover:bg-[#b91c1c] px-2.5 py-1 rounded-lg border border-white/20"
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
                        <div className="bg-[#0c3b20] p-3.5 rounded-xl font-mono text-xs sm:text-sm break-all border border-[#166534] select-all">
                          bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] text-[#FFD13B] font-extrabold uppercase tracking-wider">
                            Ethereum / ERC-20 (ETH, USDT)
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText("eth", "0x71C7656EC7ab88b098defB751B7401B5f6d8976F")
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-white bg-[#0c3b20] hover:bg-[#b91c1c] px-2.5 py-1 rounded-lg border border-white/20"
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
                        <div className="bg-[#0c3b20] p-3.5 rounded-xl font-mono text-xs sm:text-sm break-all border border-[#166534] select-all">
                          0x71C7656EC7ab88b098defB751B7401B5f6d8976F
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ── Right Column: Solid Christmas Checkout Widget ── */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 pt-2 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-3xl shadow-xl border-2 border-[#14532d] overflow-hidden"
            >
              {/* Solid Red/White/Green Christmas Ribbon Top Bar */}
              <CandyStripeBar />

              <div className="p-6 sm:p-8">
                {resolvedGiftTitle && (
                  <div className="mb-5 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#fef2f2] border border-[#b91c1c] text-slate-900">
                    <div className="flex items-center gap-3 min-w-0">
                      <Gift className="w-5 h-5 text-[#b91c1c] shrink-0" />
                      <div className="text-xs sm:text-sm leading-snug min-w-0">
                        <span className="font-extrabold uppercase tracking-wider text-[10px] text-[#991b1b] block">
                          Christmas Gift Dedication
                        </span>
                        <span className="font-bold text-[#14532d] truncate block">
                          {resolvedGiftTitle}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearGift}
                      className="text-slate-500 hover:text-[#991b1b] p-1"
                      aria-label="Clear gift dedication"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <h2 className="text-2xl sm:text-3xl font-black text-[#14532d] mb-6 flex items-center gap-3 font-playfair">
                  <CreditCard className="w-7 h-7 text-[#b91c1c]" />
                  Checkout
                </h2>

                {/* Frequency Toggle */}
                <div className="flex p-1.5 bg-slate-100 rounded-full mb-7 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setDonationType("one-time")}
                    className={`flex-1 py-3 rounded-full text-xs sm:text-sm font-black transition-colors uppercase tracking-widest ${
                      donationType === "one-time"
                        ? "bg-[#14532d] text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    One-time
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonationType("monthly")}
                    className={`flex-1 py-3 rounded-full text-xs sm:text-sm font-black transition-colors flex items-center justify-center gap-2 uppercase tracking-widest ${
                      donationType === "monthly"
                        ? "bg-[#b91c1c] text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Calendar className="w-4 h-4" /> Monthly
                  </button>
                </div>

                {/* Amounts Grid */}
                <div className="space-y-4 mb-7">
                  <div className="grid grid-cols-3 gap-3">
                    {predefinedAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount("");
                          setPaymentMethod("card");
                        }}
                        className={`py-4 rounded-2xl font-black text-lg sm:text-xl transition-colors border-2 ${
                          selectedAmount === amount
                            ? "border-[#b91c1c] bg-[#fef2f2] text-[#991b1b]"
                            : "border-slate-200 bg-white text-slate-700 hover:border-[#14532d]"
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <DollarSign
                        className={`w-5 h-5 font-bold ${
                          !selectedAmount && customAmount ? "text-[#b91c1c]" : "text-slate-400"
                        }`}
                      />
                    </div>
                    <input
                      type="number"
                      min="1"
                      placeholder="Enter custom amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        if (e.target.value) {
                          setSelectedAmount(null);
                          setPaymentMethod("card");
                        }
                      }}
                      className={`w-full bg-slate-50 pl-12 pr-5 py-4 rounded-2xl border-2 font-black text-xl text-[#14532d] transition-colors focus:outline-none placeholder:text-slate-400 placeholder:font-medium placeholder:text-base ${
                        !selectedAmount && customAmount
                          ? "border-[#b91c1c] bg-white"
                          : "border-slate-200 focus:border-[#14532d]"
                      }`}
                    />
                  </div>
                </div>

                {/* Stripe / Checkout Area */}
                <div className="space-y-5">
                  <div className="flex items-end justify-between pb-5 border-b border-slate-200">
                    <span className="text-slate-500 font-bold uppercase tracking-widest text-[11px]">
                      Total Contribution
                    </span>
                    <span className="text-[#14532d] font-black text-3xl sm:text-4xl font-playfair">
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
                      <div className="bg-[#f8fafc] rounded-2xl p-6 border border-slate-200 text-center">
                        <AlertCircle className="w-10 h-10 text-[#b91c1c] mx-auto mb-3" />
                        <p className="text-sm text-slate-600 mb-5 font-medium leading-relaxed">
                          Card payments are currently being finalized. You can give immediately via
                          Bank Transfer or Crypto on the left.
                        </p>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("bank")}
                          className="w-full py-4 bg-[#14532d] hover:bg-[#0c3b20] text-white rounded-xl font-black uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-2"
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
                <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-slate-500">
                  <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em]">
                    <Shield className="w-3.5 h-3.5 text-[#15803d]" /> SSL Secured
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em]">
                    <Lock className="w-3.5 h-3.5 text-[#14532d]" /> AES-256 Encrypted
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Solid Trust Section ── */}
      <section className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-[#14532d] mb-4 font-playfair">
              Why Trust <span className="text-[#b91c1c]">Us?</span>
            </h2>
            <div className="w-20 h-1.5 bg-[#FFD13B] rounded-full mx-auto mb-5" />
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We are committed to the highest standards of financial accountability, transparency,
              and direct community impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Financial Audits",
                desc: "Annual external reviews ensure every Christmas and year-round contribution reaches families effectively.",
                icon: Shield,
                badgeBg: "bg-[#14532d]",
              },
              {
                title: "Impact Verified",
                desc: "Detailed public impact reports quarterly showing tangible meals, blankets, scholarships, and medical care.",
                icon: CheckCircle2,
                badgeBg: "bg-[#b91c1c]",
              },
              {
                title: "Secure Data",
                desc: "Your personal and payment information is protected by bank-grade SSL and AES-256 encryption standards.",
                icon: Lock,
                badgeBg: "bg-[#F5B800]",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center bg-[#f8fafc] p-8 rounded-3xl border border-slate-200 hover:border-[#14532d] transition-colors"
              >
                <div
                  className={`w-16 h-16 ${item.badgeBg} text-white rounded-2xl flex items-center justify-center mx-auto mb-6`}
                >
                  <item.icon className={`w-8 h-8 ${item.badgeBg === "bg-[#F5B800]" ? "text-[#14532d]" : "text-white"}`} />
                </div>
                <h3 className="text-xl font-black text-[#14532d] mb-3 font-playfair">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Solid Christmas Bottom CTA ── */}
      <section className="bg-[#991b1b] py-20 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-5">
            <HollySprig className="w-14 h-14" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-5 font-playfair">
            Other Ways to Share <span className="text-[#FFD13B]">Christmas Hope</span>
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Can&rsquo;t give financially today? Join our volunteer outreach team, send a free custom
            Christmas card, or launch a peer fundraiser.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/holidays"
              className="px-8 py-4 bg-[#FFD13B] hover:bg-[#F5B800] text-[#14532d] rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-colors flex items-center justify-center gap-2.5"
            >
              <TreePine className="w-4 h-4 text-[#991b1b]" />
              Free Christmas E-Cards <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/opportunities"
              className="px-8 py-4 bg-[#14532d] hover:bg-[#0c3b20] text-white border border-[#F5B800] rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-colors flex items-center justify-center gap-2.5"
            >
              Explore Opportunities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
