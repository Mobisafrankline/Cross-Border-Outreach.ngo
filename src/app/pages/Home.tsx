import {
  Heart, ArrowRight, CheckCircle2, Quote, Calendar,
  MapPin, Users, Globe2, HandHeart, ChevronRight, Sparkles, X, Leaf,
} from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import NewsletterSignup from "../components/NewsletterSignup";
import HolidayShowcase from "../components/HolidayShowcase";
import HolidayPopup from "../components/HolidayPopup";
import UpcomingProjectsShowcase from "../components/UpcomingProjectsShowcase";
import { supabase, DEFAULT_IMPACT_STATISTICS, ImpactStatistics } from "../../lib/supabase";
import { galleryImages, events } from "../../data/content";
import { useTranslation } from "react-i18next";
import heroImage from "../../assets/hero.jpeg";
import heroImage1 from "../../assets/3.jpeg";
import heroImage2 from "../../assets/4.jpeg";
import outreach1 from "../../assets/outreach1.jpeg";
import outreach2 from "../../assets/outreach2.jpeg";
import outreach3 from "../../assets/outreach3.jpeg";
import outreach4 from "../../assets/outreach4.jpeg";
import outreach5 from "../../assets/outreach5.jpeg";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "../components/ui/carousel";
import "../../styles/home.css";
import { useCallback, useEffect, useRef, useState } from "react";

/* ── Hooks ─────────────────────────────────────────────────────────────── */

function useCountUp(target: number, duration = 2000, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, trigger]);
  return count;
}

/** Intersection-observer hook for scroll-reveal */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

/* ── Rotating hero text ────────────────────────────────────────────────── */

const heroRotatingPhrases = [
  "Feeding Communities",
  "Empowering Youth",
  "Healing Families",
  "Building Futures",
  "Crossing Borders",
];

function RotatingText() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % heroRotatingPhrases.length);
        setFade(true);
      }, 350);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      style={{
        display: "inline-block",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        opacity: fade ? 1 : 0,
        transform: fade ? "translateY(0)" : "translateY(12px)",
        color: "#032B45",
      }}
    >
      {heroRotatingPhrases[index]}
    </span>
  );
}

/* ── Stat Card ─────────────────────────────────────────────────────────── */

function StatCard({ value, suffix = '', label, icon, trigger }: {
  value: number; suffix?: string; label: string; icon: React.ReactNode; trigger: boolean;
}) {
  const count = useCountUp(value, 2000, trigger);
  return (
    <div className="flex flex-col items-center justify-center text-center px-2 sm:px-4">
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-gold-400 mb-1 sm:mb-2 border border-white/20">
        {icon}
      </div>
      <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-0.5 sm:mb-1 tracking-tight">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-sky-100">
        {label}
      </div>
    </div>
  );
}

/* ── Main Component ────────────────────────────────────────────────────── */

export default function Home() {
  const { t } = useTranslation();
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [recentEvents, setRecentEvents] = useState<any[]>([]);
  const [recentNews, setRecentNews] = useState<any[]>([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupConfig, setPopupConfig] = useState<any>(null);
  const [holidayPopupEnabled, setHolidayPopupEnabled] = useState(true);
  const [impactStats, setImpactStats] = useState<ImpactStatistics>(DEFAULT_IMPACT_STATISTICS);

  // Scroll-reveal refs
  const programsReveal = useReveal<HTMLDivElement>();
  const eventsReveal = useReveal<HTMLDivElement>();
  const whyReveal = useReveal<HTMLDivElement>();
  const testimonialsReveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    const fetchHomeContent = async () => {
      try {
        const { data: eventsData } = await supabase
          .from("articles")
          .select("*")
          .eq("type", "events")
          .eq("status", "published");

        const now = new Date();

        const mappedSupabaseEvents = (eventsData || []).map(d => {
          const eventDate = d.event_date ? new Date(d.event_date) : new Date();
          return {
            ...d,
            computedDate: eventDate.getTime(),
            computedStatus: eventDate < now ? "past" : "upcoming"
          };
        });

        const mappedStaticEvents = events.map(e => {
          const eventDate = e.date && e.date !== "TBD" ? new Date(e.date) : new Date();
          return {
            ...e,
            computedDate: eventDate.getTime(),
            computedStatus: eventDate < now ? "past" : "upcoming"
          };
        });

        const allEvents = [...mappedSupabaseEvents, ...mappedStaticEvents];

        const upcoming = allEvents.filter(e => e.computedStatus === "upcoming").sort((a, b) => a.computedDate - b.computedDate);
        const past = allEvents.filter(e => e.computedStatus === "past").sort((a, b) => b.computedDate - a.computedDate);

        const sortedEvents = [...upcoming, ...past].slice(0, 3);
        setRecentEvents(sortedEvents);

        // Fetch News
        const { data: newsData, error: newsError } = await supabase
          .from("articles")
          .select("*")
          .eq("type", "news")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .limit(3);

        let combinedNews: any[] = [];
        if (!newsError && newsData && newsData.length > 0) {
          combinedNews = newsData.map(d => ({
            id: d.id,
            title: d.title,
            excerpt: d.excerpt || d.content?.substring(0, 100) + '...' || '',
            category: d.category || 'Announcement',
            date: d.published_at ? new Date(d.published_at).toLocaleDateString() : 'Recent',
            image: d.featured_image || d.image || "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
          }));
        }
        setRecentNews(combinedNews);
      } catch (err) {
        console.error("Error fetching home content:", err);
      }
    };

    fetchHomeContent();
  }, []);

  // Show popup after 2.5 seconds on first visit, fetch config from Supabase
  useEffect(() => {
    const loadPopup = async () => {
      try {
        const { data } = await supabase
          .from("site_settings")
          .select("value")
          .eq("key", "popup_config")
          .maybeSingle();
        if (data?.value) setPopupConfig(data.value);
        const { data: holidayData } = await supabase.from("site_settings").select("value").eq("key", "holiday_config").maybeSingle();
        if (holidayData?.value && typeof holidayData.value.enabled === "boolean") {
          setHolidayPopupEnabled(holidayData.value.enabled);
        }
        const { data: statsData } = await supabase.from("site_settings").select("value").eq("key", "impact_statistics").maybeSingle();
        if (statsData?.value) setImpactStats((prev) => ({ ...prev, ...statsData.value }));
      } catch (_) {}

      const dismissed = sessionStorage.getItem('charity-popup-dismissed');
      if (!dismissed) {
        setTimeout(() => setShowPopup(true), 2500);
      }
    };
    loadPopup();
  }, []);

  const handleDismissPopup = () => {
    setShowPopup(false);
    sessionStorage.setItem('charity-popup-dismissed', '1');
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const programs = [
    { title: t('programs.foodSupport'), description: t('programs.foodDesc'), image: 'https://images.unsplash.com/photo-1710092784814-4a6f158913b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', link: '/food-support', color: '#ea580c', tag: 'Nutrition' },
    { title: t('programs.education'), description: t('programs.educationDesc'), image: 'https://images.unsplash.com/photo-1770843093640-c44ae557928b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', link: '/education', color: '#f59e0b', tag: 'Education' },
    { title: t('programs.healthcare'), description: t('programs.healthcareDesc'), image: 'https://images.unsplash.com/photo-1770221797840-8f5a095ad7ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', link: '/healthcare', color: '#e11d48', tag: 'Healthcare' },
    { title: t('programs.economic'), description: t('programs.economicDesc'), image: 'https://images.unsplash.com/photo-1752650736246-abae155278be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', link: '/economic', color: '#d97706', tag: 'Empowerment' },
    { title: t('programs.helpingFamilies'), description: t('programs.helpingFamiliesDesc'), image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', link: '/helping-families', color: '#f43f5e', tag: 'Family Welfare' },
  ];

  const testimonials = [
    { quote: 'Cross-borders Outreach International transformed our community. My children now have access to quality education and proper nutrition.', author: 'Maria Santos', role: 'Community Member', avatar: 'MS', color: '#1e3a8a' },
    { quote: "The healthcare outreach program saved my mother's life. We are forever grateful for their dedication and compassion.", author: 'James Okonkwo', role: 'Beneficiary Family', avatar: 'JO', color: '#2563eb' },
    { quote: 'Through their economic empowerment program, I started my own business and now support my entire family.', author: 'Fatima Ahmed', role: 'Small Business Owner', avatar: 'FA', color: '#f97316' },
  ];



  /** Format a date into month abbreviation + day */
  const formatDateParts = useCallback((dateInput: string | Date) => {
    const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
    if (isNaN(d.getTime())) return { month: '---', day: '--' };
    return {
      month: d.toLocaleString('en', { month: 'short' }).toUpperCase(),
      day: String(d.getDate()),
    };
  }, []);

  return (
    <div className="min-h-screen">

      {/* ── SINGLE SEASONAL OR EMERGING CAUSES FLOATING POPUP ── */}


      {/* ── EMERGING CHARITIES FLOATING POPUP ── */}
      {showPopup && (() => {
        if (holidayPopupEnabled) {
          return <HolidayPopup onDismiss={handleDismissPopup} />;
        }
        const cfg = popupConfig;
        const enabled = cfg ? cfg.enabled !== false : true;
        if (!enabled) return null;
        const label    = cfg?.label    || "Emerging Causes";
        const heading  = cfg?.heading  || "Two Urgent Causes That Need Your Help";
        const donateBtn = cfg?.donate_button_text  || "Donate Now";
        const dismissBtn = cfg?.dismiss_button_text || "Maybe Later";
        const causes: any[] = cfg?.causes || [
          { emoji: "🍽️", title: "Feed a Kid — $1 a Day", description: "Just $1 feeds a child for a full day across East Africa and the US.", link: "/donate", linkLabel: "Feed a Child Now", color: "orange" },
          { emoji: "🌿", title: "Climate Calamity Relief", description: "Floods, droughts and extreme weather devastating vulnerable communities.", link: "/donate", linkLabel: "Respond to Crisis", color: "green" },
        ];
        const colorMap: Record<string, string> = {
          orange: "bg-orange-50 border-orange-100 text-orange-600",
          green:  "bg-green-50 border-green-100 text-green-700",
          blue:   "bg-blue-50 border-blue-100 text-blue-700",
          purple: "bg-purple-50 border-purple-100 text-purple-700",
        };
        return (
          <div
            className="fixed bottom-6 right-6 z-[9999] w-80 bg-white rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.18)] border border-slate-100 overflow-hidden animate-[fade-in-up_0.4s_ease-out]"
            role="dialog"
            aria-modal="true"
            aria-label="Emerging Charities"
          >
            <div className="bg-gradient-to-br from-[#032B45] to-[#0a2540] px-6 pt-6 pb-5 relative">
              <button
                onClick={handleDismissPopup}
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                aria-label="Close popup"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="text-[#F5B800] text-[10px] font-bold uppercase tracking-widest mb-2">{label}</div>
              <h2 className="text-lg font-extrabold text-white leading-snug">{heading}</h2>
            </div>

            <div className="p-4 space-y-3">
              {causes.map((cause: any, i: number) => {
                const colClass = colorMap[cause.color] || colorMap.orange;
                const [bgBorder, , textCol] = colClass.split(" ");
                return (
                  <div key={i} className={`flex items-start gap-3 p-3 border rounded-2xl hover:shadow-sm transition-shadow ${bgBorder} ${colClass.split(" ")[1]}`}>
                    <div className="flex-1">
                      <div className="font-extrabold text-navy-900 text-sm mb-1">{cause.emoji} {cause.title}</div>
                      <p className="text-slate-500 text-xs leading-relaxed">{cause.description}</p>
                      <Link
                        to={cause.link || "/donate"}
                        onClick={handleDismissPopup}
                        className={`inline-flex items-center gap-1 mt-2 text-[10px] font-bold uppercase tracking-widest ${colClass.split(" ")[2]}`}
                      >
                        {cause.linkLabel} <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-4 pb-4 flex gap-2">
              <Link
                to="/donate"
                onClick={handleDismissPopup}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#F5B800] text-[#032B45] rounded-xl font-bold hover:bg-yellow-300 transition-colors text-xs"
              >
                <Heart className="w-3.5 h-3.5 fill-[#032B45]" /> {donateBtn}
              </Link>
              <button
                onClick={handleDismissPopup}
                className="flex-1 px-4 py-2.5 border-2 border-slate-200 text-slate-500 rounded-xl font-bold hover:border-slate-300 hover:text-slate-700 transition-colors text-xs"
              >
                {dismissBtn}
              </button>
            </div>
          </div>
        );
      })()}

      {/* ── GABRIEL STYLE HERO ── */}
      <section className="relative flex items-center pt-24 pb-8 lg:pt-28 lg:pb-8 bg-gradient-to-br from-navy-900 via-[#0a2540] to-sky-900 overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left: Text Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 bg-gold-400 text-navy-900 font-extrabold text-xs sm:text-sm mb-6 sm:mb-8 animate-[fade-in-up_0.8s_ease-out] rounded uppercase tracking-widest shadow-sm">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-navy-900" />
                <RotatingText />
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 sm:mb-6 leading-[1.15] lg:leading-[1.1] animate-[fade-in-up_1s_ease-out]">
                {t('home.heroTitle')}
              </h1>
              
              <p className="text-lg lg:text-xl text-sky-100 mb-10 leading-relaxed animate-[fade-in-up_1.2s_ease-out] max-w-xl font-medium">
                {t('home.heroSubtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 animate-[fade-in-up_1.4s_ease-out]">
                <Link 
                  to="/donate" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 text-navy-900 rounded font-bold hover:bg-gold-400 transition-colors shadow-lg"
                >
                  <Heart className="w-5 h-5 fill-navy-900" />
                  {t('nav.donateNow')}
                </Link>
                <Link 
                  to="/opportunities" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded font-bold hover:bg-white/20 transition-colors border border-white/20 shadow-lg"
                >
                  {t('home.getInvolved')}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Right: Solid Image with Side Images */}
            <div className="relative animate-[fade-in-up_1.2s_ease-out] hidden lg:flex gap-4 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 flex-[2] aspect-[4/5] lg:aspect-auto lg:h-[280px]">
                <ImageWithFallback src={outreach1} alt="Community Outreach Event" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-4 flex-1 h-[280px]">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 h-1/2">
                  <ImageWithFallback src={outreach2} alt="Volunteers Serving" className="w-full h-full object-cover" />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 h-1/2">
                  <ImageWithFallback src={outreach3} alt="Outreach Team" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            {/* Mobile Fallback Single Image */}
            <div className="relative animate-[fade-in-up_1.2s_ease-out] lg:hidden mt-8">
              <div className="relative rounded-xl overflow-hidden aspect-video shadow-2xl border-4 border-white/10">
                <ImageWithFallback src={outreach1} alt="Community Outreach Event" className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-sky-600 py-2 md:py-4 border-y-4 border-sky-700" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 md:gap-0 md:divide-x-2 md:divide-white/10">
            <StatCard value={impactStats.individualsServed} suffix={impactStats.individualsSuffix || "+"} label={impactStats.individualsLabel || "Individuals Served"} icon={<Users className="w-5 h-5" />} trigger={statsVisible} />
            <StatCard value={impactStats.activeVolunteers} suffix={impactStats.volunteersSuffix || "+"} label={impactStats.volunteersLabel || "Active Volunteers"} icon={<HandHeart className="w-5 h-5" />} trigger={statsVisible} />
            <StatCard value={impactStats.corePrograms} suffix={impactStats.programsSuffix || ""} label={impactStats.programsLabel || t('stats.corePrograms')} icon={<CheckCircle2 className="w-5 h-5" />} trigger={statsVisible} />
            <StatCard value={impactStats.countriesReached} suffix={impactStats.countriesSuffix || ""} label={impactStats.countriesLabel || t('stats.countriesReached')} icon={<Globe2 className="w-5 h-5" />} trigger={statsVisible} />
          </div>
        </div>
      </section>

      {/* ── HAPPY HOLIDAYS SHOWCASE ── */}
      <HolidayShowcase />

      {/* ── GALLERY CAROUSEL ── */}
      <section className="home-carousel-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="home-section-header">
            <div className="home-section-label">See Our Impact</div>
            <h2 className="home-section-title font-playfair">In Action Across Communities</h2>
          </div>
        </div>
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 pb-12">
          <div className="home-accordion-gallery">
            {galleryImages.slice(0, 5).map((image, idx) => (
              <div key={image.id || idx} className="home-accordion-item group">
                <ImageWithFallback src={image.url} alt={image.alt} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="home-accordion-overlay" />
                <div className="home-accordion-number">0{idx + 1}</div>
                <div className="home-accordion-content">
                  <div className="home-accordion-title font-playfair">{image.alt || 'Community Impact'}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <Link to="/gallery" className="home-view-all-link text-lg font-bold flex items-center">
              Explore Our Full Gallery <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── OUTREACH REGIONS ── */}
      <section className="bg-white py-20 border-b-2 border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-extrabold uppercase tracking-widest text-[#032B45] mb-3">
                <Globe2 className="w-3.5 h-3.5 text-[#F5B800]" />
                <span>Where We Operate</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#032B45] leading-tight">
                Two Continents, One Humanitarian Mission
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                Delivering hands-on food relief, education, healthcare, and community resilience from
                Atlanta, Georgia to rural and urban communities across Kenya &amp; East Africa.
              </p>
            </div>
            <a
              href="#upcoming-projects"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#032B45] hover:text-[#D6A100] transition-colors shrink-0"
            >
              <span>See 2027 Regional Expansion</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* USA Card */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-[#F5B800] bg-[#032B45] flex flex-col">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={outreach1}
                  alt="USA Outreach"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#032B45] via-[#032B45]/45 to-transparent" />
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-[#032B45] text-xs font-extrabold shadow">
                    <span className="text-base leading-none">🇺🇸</span>
                    <span>United States</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#F5B800] text-[#032B45] text-[10px] font-extrabold uppercase tracking-wider shadow">
                    Atlanta &amp; US Cities
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 text-white">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  USA Outreach
                </h3>
                <p className="text-sky-100 text-sm mb-6 leading-relaxed">
                  Serving immigrant families, faith-based hubs, and underserved neighborhoods across
                  Atlanta and Georgia with food baskets, back-to-school drives, and family support.
                </p>

                {/* Verified USA Stats Strip */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-lg sm:text-xl font-black text-[#FFD13B]">14,000+</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-100 mt-0.5">
                      People Served
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-lg sm:text-xl font-black text-[#FFD13B]">12+</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-100 mt-0.5">
                      Partner Orgs
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-lg sm:text-xl font-black text-[#FFD13B]">3+</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-100 mt-0.5">
                      US Cities
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-auto flex flex-wrap items-center gap-3">
                  <Link
                    to="/outreach/usa"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#032B45] bg-[#F5B800] hover:bg-[#FFD13B] px-5 py-3 rounded-full transition-colors shadow"
                  >
                    <span>Explore USA Programs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/donate?cause=general"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 px-4 py-3 rounded-full transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#FFD13B]" />
                    <span>Support USA Outreach</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* East Africa Card */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-[#F5B800] bg-[#14532d] flex flex-col">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={outreach4}
                  alt="East Africa Outreach"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14532d] via-[#14532d]/45 to-transparent" />
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-[#14532d] text-xs font-extrabold shadow">
                    <span className="text-base leading-none">🇰🇪</span>
                    <span>East Africa</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#F5B800] text-[#032B45] text-[10px] font-extrabold uppercase tracking-wider shadow">
                    Nairobi &amp; Murang'a
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 text-white">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  East Africa Outreach
                </h3>
                <p className="text-green-100 text-sm mb-6 leading-relaxed">
                  Partnering with rescue centres and children's homes across Kenya and beyond—bringing
                  food relief, scholarships, medical outreach, and climate resilience.
                </p>

                {/* Verified East Africa Stats Strip */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-lg sm:text-xl font-black text-[#FFD13B]">1,500+</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-green-100 mt-0.5">
                      Kids Reached
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-lg sm:text-xl font-black text-[#FFD13B]">3+</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-green-100 mt-0.5">
                      Children's Homes
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-lg sm:text-xl font-black text-[#FFD13B]">Q1 2027</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-green-100 mt-0.5">
                      Mobile Clinic
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-auto flex flex-wrap items-center gap-3">
                  <Link
                    to="/outreach/east-africa"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#032B45] bg-[#F5B800] hover:bg-[#FFD13B] px-5 py-3 rounded-full transition-colors shadow"
                  >
                    <span>Explore East Africa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/donate?project=2027-mji-wa-huruma-nairobi"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 px-4 py-3 rounded-full transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#FFD13B]" />
                    <span>Support Mji wa Huruma</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section className="bg-sky-50 py-24 border-b-2 border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div ref={programsReveal.ref} className={`mb-16 home-reveal ${programsReveal.visible ? 'visible' : ''}`}>
            <div className="inline-flex px-4 py-1.5 bg-gold-500 text-navy-900 font-bold text-xs uppercase tracking-widest rounded mb-6">
              What We Do
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-navy-900 mb-6 leading-tight">
              Our Core Programs
            </h2>
            <p className="text-lg text-slate-600 font-medium max-w-2xl">
              We create sustainable change through five core programs designed to address the most critical needs in underserved communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {programs.map((program, index) => (
              <Link 
                key={index}
                to={program.link} 
                className={`group flex flex-col bg-white rounded-lg overflow-hidden border-2 border-slate-200 hover:border-[#F5B800] transition-colors shadow-sm ${
                  index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                } ${index === 4 ? 'md:col-span-2 lg:col-span-3' : ''}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-slate-200">
                  <ImageWithFallback src={program.image} alt={program.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {/* Tag overlaid on image */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-navy-900 text-white rounded text-[10px] font-bold uppercase tracking-widest shadow-sm">
                    {program.tag}
                  </div>
                </div>
                {/* Content area */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-extrabold text-navy-900 mb-3 leading-tight group-hover:text-[#032B45] transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-medium mb-6 flex-1">
                    {program.description}
                  </p>
                  <div className="inline-flex items-center text-xs font-bold tracking-widest uppercase text-[#032B45] group-hover:text-navy-800 transition-colors mt-auto">
                    {t('programs.learnMore')} <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING 2027 PROJECTS SEEKING DONATIONS ── */}
      <UpcomingProjectsShowcase />

      {/* ── CTA BANNER ── */}
      <section className="home-cta-banner">
        <div className="home-cta-inner">
          <div className="home-cta-text">
            <h2 className="home-cta-title font-playfair">Ready to Make a Difference?</h2>
            <p className="home-cta-sub">Every contribution transforms a life. Join thousands of supporters making real change across borders.</p>
          </div>
          <div className="home-cta-actions">
            <Link to="/donate" className="home-cta-btn-primary"><Heart className="w-5 h-5 fill-white" />Donate Now</Link>
            <Link to="/partner" className="home-cta-btn-secondary text-[#111827]">Become a Partner<ArrowRight className="w-5 h-5" /></Link>
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section className="home-events-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div ref={eventsReveal.ref} className={`home-section-header-row home-reveal ${eventsReveal.visible ? 'visible' : ''}`}>
            <div>
              <div className="home-section-label">Recent Activities</div>
              <h2 className="home-section-title-left font-playfair">Events &amp; Outreach</h2>
            </div>
            <Link to="/events" className="home-view-all-link">View All Events <ChevronRight className="w-4 h-4" /></Link>
          </div>

          {recentEvents.length === 0 ? (
            <div className="text-center py-16 text-slate-400 font-medium">
              No events to display right now. <Link to="/events" className="text-[#F5B800] underline underline-offset-2">See all events →</Link>
            </div>
          ) : (
            <div className="home-events-grid">
              {recentEvents.map((event) => {
                // Support both ISO date strings (Supabase) and human-readable date strings (static)
                const rawDate = event.event_date || event.date;
                const eventDate = rawDate ? new Date(rawDate) : new Date();
                const isValidDate = !isNaN(eventDate.getTime());
                const isPast = isValidDate ? eventDate < new Date() : true;
                const { month, day } = isValidDate ? formatDateParts(eventDate) : { month: '---', day: '--' };

                // Supabase events have a `type` field set to "events"; static events are objects from content.ts
                const isSupabaseEvent = Boolean(event.event_date !== undefined && event.type === 'events');
                const eventLink = isSupabaseEvent ? `/events/sb-${event.id}` : `/events/${event.id}`;

                const displayDate = isValidDate
                  ? eventDate.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })
                  : (rawDate || 'TBD');

                return (
                  <div key={event.id} className="home-event-card group flex flex-col">
                    {/* Image */}
                    <Link to={eventLink} className="home-event-img-wrap block">
                      <ImageWithFallback
                        src={event.featured_image || event.image || ''}
                        alt={event.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {/* Status pill */}
                      <div
                        className="home-event-status"
                        style={{ background: isPast ? 'rgba(17,24,39,0.85)' : 'rgba(5,150,105,0.9)' }}
                      >
                        {isPast ? 'Past Event' : '● Upcoming'}
                      </div>
                      {/* Calendar date badge */}
                      <div className="home-event-date-badge">
                        <span className="home-event-date-month">{month}</span>
                        <span className="home-event-date-day">{day}</span>
                      </div>
                    </Link>

                    {/* Body */}
                    <div className="home-event-body flex flex-col flex-1">
                      <div className="home-event-meta">
                        <span className="home-event-category">{event.category || 'General'}</span>
                        {(event.ticketPrice || event.ticket_price) && (
                          <span className="home-event-price">{event.ticketPrice || event.ticket_price}</span>
                        )}
                      </div>
                      <h3 className="home-event-title font-playfair">
                        <Link to={eventLink}>{event.title}</Link>
                      </h3>
                      <div className="home-event-info">
                        <span><Calendar className="w-4 h-4" />{displayDate}</span>
                        <span><MapPin className="w-4 h-4" />{event.event_location || event.location || 'TBD'}</span>
                      </div>
                      <p className="home-event-desc">
                        {event.excerpt || event.description || (event.content ? event.content.substring(0, 120) + '...' : '')}
                      </p>

                      {/* CTA buttons — always show View Info; show Register only for upcoming */}
                      <div className="flex items-center gap-3 mt-auto pt-2">
                        <Link
                          to={eventLink}
                          className="home-event-cta flex-1 justify-center"
                        >
                          View Info
                        </Link>
                        {!isPast && (
                          <Link
                            to={event.donateLink || `${eventLink}?register=1`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center justify-center gap-1 px-4 py-2 bg-[#F5B800] text-[#032B45] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#032B45] hover:text-white transition-colors shadow-sm flex-1"
                          >
                            {event.donateLink ? "Support" : "Register"}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── LATEST NEWS ── */}
      {recentNews.length > 0 && (
        <section className="bg-sky-50 py-24 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <div className="home-section-label">Stay Informed</div>
                <h2 className="home-section-title-left font-playfair">Latest News</h2>
              </div>
              <Link to="/company-news" className="home-view-all-link">
                View All News <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentNews.map((newsItem) => (
                <div key={newsItem.id} className="bg-white rounded-3xl overflow-hidden flex flex-col h-full group hover:-translate-y-2 transition-all duration-500 shadow-sm border border-transparent hover:border-blue-100 hover:shadow-2xl">
                  <div className="relative h-64 w-full overflow-hidden">
                    <ImageWithFallback src={newsItem.image} alt={newsItem.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-1.5 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg backdrop-blur-md bg-[#F5B800]/90 border border-white/20">
                        {newsItem.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-1 relative bg-white">
                    <div className="flex items-center gap-2 text-xs font-bold mb-4 text-slate-500 uppercase tracking-widest">
                      <Calendar className="w-4 h-4 text-[#F5B800]" />
                      {newsItem.date}
                    </div>
                    <h3 className="text-2xl font-bold leading-tight mb-4 transition-colors font-playfair text-navy-900 group-hover:text-[#F5B800]">
                      {newsItem.title}
                    </h3>
                    <p className="text-base leading-relaxed line-clamp-3 mb-8 flex-1 text-slate-600">
                      {newsItem.excerpt}
                    </p>
                    <div className="mt-auto">
                      <Link to={`/company-news/${newsItem.id}`} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#111827] group-hover:text-[#F5B800] transition-colors">
                        Read Article <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── WHY PARTNER ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={whyReveal.ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center home-reveal ${whyReveal.visible ? 'visible' : ''}`}>
            
            {/* Image Side */}
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-slate-100">
                <ImageWithFallback src="https://images.unsplash.com/photo-1585984968562-1443b72fb0dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Our team" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              {/* Glassmorphism Floating Badge */}
              <div className="absolute -bottom-8 -right-8 sm:-bottom-12 sm:-right-12 bg-white/80 backdrop-blur-xl border border-white p-6 sm:p-8 rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.1)] flex items-center gap-6 z-10 animate-[bounce_8s_infinite]">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F5B800] to-[#032B45] flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="text-4xl font-black text-navy-900 tracking-tight">100%</div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Transparent</div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="flex flex-col justify-center pt-12 lg:pt-0">
              <div className="inline-flex px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 w-fit border border-blue-100 text-[#F5B800] bg-sky-50">
                Our Commitment
              </div>
              <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-navy-900 mb-6 leading-tight">
                Why Partner With Us
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-10">
                At Cross-borders Outreach International, we believe in transparency, sustainability, and community-driven solutions. Every dollar you contribute goes directly to creating meaningful, lasting change.
              </p>
              
              {/* 2-Column Floating Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {[
                  { text: '100% transparency in fund allocation', color: '#1e3a8a' },
                  { text: 'Community-driven sustainable solutions', color: '#2563eb' },
                  { text: 'Experienced team with local partnerships', color: '#f97316' },
                  { text: 'Regular impact reports and updates', color: '#ef4444' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-sky-50 border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:-translate-y-1">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800 leading-snug">{item.text}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/mission" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#111827] text-white rounded-xl font-bold hover:bg-navy-800 transition-all shadow-lg hover:shadow-2xl hover:-translate-y-1 w-fit">
                Our Mission &amp; Vision<ArrowRight className="w-5 h-5" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-sky-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={testimonialsReveal.ref} className={`mb-16 home-reveal ${testimonialsReveal.visible ? 'visible' : ''}`}>
            <div className="inline-flex px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 w-fit border border-orange-200 text-orange-600 bg-orange-50">
              Voices of Impact
            </div>
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-navy-900 mb-6 leading-tight">
              Stories of Transformation
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Hear from communities whose lives have been transformed through our programs.
            </p>
          </div>
          <div className="-mx-2 sm:-mx-3 pb-8">
          <Carousel
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full px-2 sm:px-3"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((item, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                  <div className="bg-white rounded-[2rem] p-8 sm:p-10 h-full flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]">
                    <div className="text-7xl font-playfair text-orange-200 leading-none h-12 mb-4">"</div>
                    <p className="text-xl font-medium text-navy-800 leading-relaxed mb-10 flex-1">
                      {item.quote}
                    </p>
                    <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                      <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner" style={{ backgroundColor: item.color }}>
                        {item.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-navy-900">{item.author}</div>
                        <div className="text-sm text-slate-500">{item.role}</div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA & NEWSLETTER ── */}
      <section className="bg-navy-900 pt-16 pb-8 border-t-8 border-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Together, We Can<br/>Go Further
          </h2>
          <p className="text-xl text-slate-300 mb-12 font-medium max-w-2xl mx-auto">
            Join our global community of donors, volunteers, and partners working to create lasting change across borders.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/donate" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F5B800] text-white rounded font-bold hover:bg-[#032B45] transition-colors shadow-sm w-full sm:w-auto">
              <Heart className="w-5 h-5 fill-white" />
              Donate Today
            </Link>
            <Link to="/opportunities" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-slate-300 text-white rounded font-bold hover:border-white transition-colors w-full sm:w-auto">
              Volunteer With Us
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-slate-300 font-bold hover:text-white transition-colors w-full sm:w-auto">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
