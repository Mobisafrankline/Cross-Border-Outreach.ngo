import { useParams, Link, useNavigate } from "react-router";
import {
  Calendar, MapPin, Clock, Users, Mail, Phone,
  ArrowLeft, CheckCircle, ExternalLink, Share2,
  CalendarDays, Map as MapIcon, Info, Sparkles, Loader2
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import DOMPurify from "dompurify";
import { events as staticEvents } from "../../data/content";
import { supabase } from "../../lib/supabase";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface EventItem {
  id: string | number;
  title: string;
  description: string;
  longDescription: string;
  date: string;
  time: string;
  location: string;
  address: string;
  category: string;
  status: "upcoming" | "past";
  ticketPrice: string;
  capacity: number;
  registered: number;
  image: string;
  organizer: string;
  contactEmail: string;
  contactPhone: string;
  donateLink?: string;
  videos?: { title: string; driveId: string }[];
  videoEmbed?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fromSupabase(row: any): EventItem {
  return {
    id: `sb-${row.id}`,
    title: row.title ?? "",
    description: row.excerpt ?? row.content ?? "",
    longDescription: row.content ?? row.excerpt ?? "",
    date: row.event_date ?? "",
    time: row.event_time ?? "",
    location: row.event_location ?? "",
    address: row.event_address ?? "",
    category: row.category ?? "Outreach",
    status: (row.event_status ?? "upcoming") as "upcoming" | "past",
    ticketPrice: row.ticket_price ?? "Free",
    capacity: row.event_capacity ?? 0,
    registered: row.event_registered ?? 0,
    image: row.featured_image ?? "",
    organizer: row.organizer ?? "Cross-borders Outreach international",
    contactEmail: row.contact_email ?? "",
    contactPhone: row.contact_phone ?? "",
    videoEmbed: row.video_embed ?? "",
  };
}

function extractSafeVideoSrc(embedHtml?: string): string | null {
  if (!embedHtml) return null;
  const trimmed = embedHtml.trim();
  const srcMatch = trimmed.match(/src=["']([^"']+)["']/i);
  const candidate = srcMatch ? srcMatch[1] : trimmed;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return null;
    const allowedHosts = [
      "www.youtube.com",
      "youtube.com",
      "www.youtube-nocookie.com",
      "player.vimeo.com",
      "drive.google.com",
      "iframe.videodelivery.net",
    ];
    return allowedHosts.includes(parsed.hostname) ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const resolve = async () => {
      if (!id) { setNotFound(true); setLoading(false); return; }

      // ── Supabase event (UUID) ──────────────
      const cleanedId = id.replace("sb-", "");
      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanedId);
      
      if (isUUID) {
        const { data, error } = await supabase
          .from("articles")
          .select("*")
          .eq("id", cleanedId)
          .single();

        if (error || !data) { 
          console.error("Supabase Error fetching event:", error);
          setNotFound(true); 
        } else { 
          setEvent(fromSupabase(data)); 
        }
        setLoading(false);
        return;
      }

      // ── Static event (numeric id) ──────────────────────────
      const found = staticEvents.find(e => e.id === Number(id));
      if (found) {
        setEvent({
          id: found.id,
          title: found.title,
          description: found.description,
          longDescription: found.longDescription,
          date: found.date,
          time: found.time,
          location: found.location,
          address: found.address,
          category: found.category,
          status: found.status as "upcoming" | "past",
          ticketPrice: found.ticketPrice,
          capacity: found.capacity,
          registered: found.registered,
          image: found.image as string,
          organizer: found.organizer,
          contactEmail: found.contactEmail,
          contactPhone: found.contactPhone,
          donateLink: (found as any).donateLink,
          videos: (found as any).videos,
        });
      } else {
        setNotFound(true);
      }
      setLoading(false);
    };

    resolve();
  }, [id]);

  // ── Loading ────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-12 h-12 animate-spin text-[#F5B800]" />
      </div>
    );
  }

  // ── Not Found ──────────────────────────────────────────────
  if (notFound || !event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-sky-50">
        <div className="w-24 h-24 bg-rose-100 text-rose-600 rounded-3xl flex items-center justify-center mb-6">
          <Info className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-bold text-navy-900 mb-4 font-playfair">Event Not Found</h1>
        <p className="text-slate-600 mb-8 text-center max-w-md">
          The event you are looking for might have been moved or is no longer available.
        </p>
        <Link to="/events" className="px-8 py-3 bg-[#F5B800] text-white rounded-3xl font-bold shadow-lg hover:bg-[#032B45] transition-all">
          Back to Events
        </Link>
      </div>
    );
  }

  const eventDate = event.date && event.date !== "TBD" ? new Date(event.date) : new Date();
  const now = new Date();
  const isPast = !isNaN(eventDate.getTime()) ? (eventDate < now && eventDate.toDateString() !== now.toDateString()) : true;
  const isUpcoming = !isPast;
  
  const availabilityPercent = event.capacity > 0
    ? Math.round((event.registered / event.capacity) * 100)
    : 0;

  const formatDate = (dateString: string) => {
    if (!dateString || dateString === "TBD") return "To Be Determined";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Nav Bar */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => navigate("/events")}
            className="flex items-center gap-2 text-gray-600 hover:text-[#F5B800] font-bold text-sm transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Events
          </button>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-[#F5B800] transition-colors"
              onClick={() => { navigator.clipboard.writeText(window.location.href); }}>
              <Share2 className="w-5 h-5" />
            </button>
            {isUpcoming && (
              <Link
                to={event.donateLink || "/donate"}
                className="px-6 py-2 bg-[#F5B800] text-[#032B45] rounded-xl font-bold text-sm shadow-lg shadow-[#F5B800]/20 hover:bg-[#032B45] hover:text-white transition-all"
              >
                {event.donateLink ? "Support This Outreach" : "Register Now"}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative h-[400px] md:h-[600px] overflow-hidden">
        <ImageWithFallback src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1.5 bg-[#F5B800] text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl">
                  {event.category}
                </span>
                {isUpcoming ? (
                  <span className="px-4 py-1.5 bg-sky-500 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" /> Upcoming Event
                  </span>
                ) : (
                  <span className="px-4 py-1.5 bg-slate-700 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl flex items-center gap-2 border border-white/20">
                    <CheckCircle className="w-3.5 h-3.5 text-sky-400" /> Past Event
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-2xl max-w-4xl font-playfair">
                {event.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm md:text-lg font-medium">
                {event.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-400" /> {event.location}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5 text-blue-400" /> {formatDate(event.date)}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            {/* Left: Description */}
            <div className="lg:col-span-8">
              <div className="prose prose-slate prose-lg max-w-none">
                <h2 className="text-3xl md:text-4xl font-black text-navy-900 mb-8 flex items-center gap-4 font-playfair">
                  <span className="w-2 h-10 bg-[#F5B800] rounded-full" /> About the Event
                </h2>
                <div className="text-slate-600 leading-loose space-y-6 text-xl font-source-serif">
                  {(event.longDescription || event.description).split("\n").map((para, i) =>
                    para.trim() ? <p key={i} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(para) }} /> : null
                  )}
                </div>
              </div>

              {/* Event Videos (when present, e.g. Mji wa Huruma Google Drive videos) */}
              {event.videos && event.videos.length > 0 && (
                <div className="mt-14 pt-12 border-t border-slate-100">
                  <h3 className="text-2xl md:text-3xl font-black text-navy-900 mb-6 flex items-center gap-3 font-playfair">
                    <Sparkles className="w-7 h-7 text-[#F5B800]" /> Outreach Videos
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {event.videos.map((vid) => (
                      <div
                        key={vid.driveId}
                        className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-md"
                      >
                        <div className="aspect-video w-full">
                          <iframe
                            src={`https://drive.google.com/file/d/${vid.driveId}/preview`}
                            title={vid.title}
                            className="w-full h-full border-0"
                            allow="autoplay; fullscreen"
                            allowFullScreen
                          />
                        </div>
                        <div className="px-4 py-3 bg-white flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-navy-900 truncate">{vid.title}</span>
                          <a
                            href={`https://drive.google.com/file/d/${vid.driveId}/view`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-extrabold text-[#032B45] hover:text-[#D6A100] inline-flex items-center gap-1 shrink-0"
                          >
                            Open <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom video_embed from Supabase AdminContentEditor */}
              {(() => {
                const safeVideoSrc = extractSafeVideoSrc(event.videoEmbed);
                if (!safeVideoSrc) return null;
                return (
                  <div className="mt-12 pt-10 border-t border-slate-100">
                    <h3 className="text-2xl font-black text-navy-900 mb-5 flex items-center gap-3 font-playfair">
                      <Sparkles className="w-7 h-7 text-[#F5B800]" /> Event Video
                    </h3>
                    <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-900">
                      <iframe
                        src={safeVideoSrc}
                        title={`${event.title} video`}
                        className="w-full h-full border-0"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                      />
                    </div>
                  </div>
                );
              })()}

              {/* Impact Highlights */}
              <div className="mt-16 pt-16 border-t border-slate-100">
                <h3 className="text-2xl md:text-3xl font-black text-navy-900 mb-8 flex items-center gap-3 font-playfair">
                  <Sparkles className="w-8 h-8 text-[#F5B800]" /> Impact Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-sky-50 rounded-3xl p-8 border border-slate-100">
                    <div className="text-4xl font-black text-[#F5B800] mb-2">
                      {event.registered > 0 ? `${event.registered}+` : "—"}
                    </div>
                    <div className="text-lg font-bold text-navy-900 mb-2">Lives Impacted</div>
                    <p className="text-slate-500 text-sm italic">Direct community reach through this specific program.</p>
                  </div>
                  <div className="bg-sky-50 rounded-3xl p-8 border border-slate-100">
                    <div className="text-4xl font-black text-sky-600 mb-2">100%</div>
                    <div className="text-lg font-bold text-navy-900 mb-2">Goal Reached</div>
                    <p className="text-slate-500 text-sm italic">Successfully delivered all planned resources and services.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white rounded-3xl border border-slate-900/5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] p-8 sticky top-24">
                <div className="text-center mb-10">
                  <div className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Ticket Price</div>
                  <div className="text-5xl font-black text-[#F5B800]">{event.ticketPrice || "Free"}</div>
                </div>

                <div className="space-y-6 mb-10">
                  {event.time && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-sky-50 rounded-3xl flex items-center justify-center text-[#F5B800] shrink-0">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Schedule</div>
                        <div className="font-bold text-navy-900">{event.time}</div>
                      </div>
                    </div>
                  )}
                  {event.address && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-sky-50 rounded-3xl flex items-center justify-center text-[#F5B800] shrink-0">
                        <MapIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Address</div>
                        <div className="font-bold text-navy-900 leading-tight">{event.address}</div>
                      </div>
                    </div>
                  )}
                  {event.capacity > 0 && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-sky-50 rounded-3xl flex items-center justify-center text-[#F5B800] shrink-0">
                        <Users className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Attendance</div>
                          <span className="text-xs font-bold text-[#F5B800]">{availabilityPercent}% Filled</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                          <div className="h-full bg-[#F5B800] rounded-full transition-all duration-1000"
                            style={{ width: `${availabilityPercent}%` }} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {isUpcoming ? (
                  <Link
                    to={event.donateLink || "/donate"}
                    className="w-full py-5 bg-[#F5B800] text-[#032B45] rounded-3xl font-black text-lg shadow-xl shadow-[#F5B800]/30 hover:bg-[#032B45] hover:text-white hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    {event.donateLink ? "Support Mji wa Huruma" : "Register Now"} <ExternalLink className="w-5 h-5" />
                  </Link>
                ) : (
                  <div className="w-full py-5 bg-slate-100 text-slate-400 rounded-3xl font-black text-lg flex items-center justify-center gap-3 cursor-not-allowed grayscale">
                    <CheckCircle className="w-5 h-5" /> Event Completed
                  </div>
                )}

                {/* Organizer */}
                <div className="mt-10 pt-10 border-t border-slate-50">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Organizer</div>
                      <div className="font-bold text-navy-900">{event.organizer}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {event.contactPhone && (
                      <a href={`tel:${event.contactPhone}`}
                        className="flex flex-col items-center gap-2 p-4 bg-sky-50 hover:bg-sky-50 rounded-3xl transition-colors group">
                        <Phone className="w-5 h-5 text-gray-400 group-hover:text-[#F5B800] transition-colors" />
                        <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest group-hover:text-[#F5B800]">Call</span>
                      </a>
                    )}
                    {event.contactEmail && (
                      <a href={`mailto:${event.contactEmail}`}
                        className="flex flex-col items-center gap-2 p-4 bg-sky-50 hover:bg-sky-50 rounded-3xl transition-colors group">
                        <Mail className="w-5 h-5 text-gray-400 group-hover:text-[#F5B800] transition-colors" />
                        <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest group-hover:text-[#F5B800]">Email</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-navy-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F5B800]/20 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] -ml-64 -mb-64" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight font-playfair drop-shadow-lg">
            Can't Attend? <br />
            <span className="text-blue-400">You Can Still Support Us.</span>
          </h2>
          <p className="text-xl text-blue-100/90 mb-12 leading-relaxed max-w-2xl mx-auto font-source-serif">
            Your donations help us fund these essential programs and extend our reach to even more communities in need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/donate" className="w-full sm:w-auto px-10 py-5 bg-white text-navy-900 rounded-3xl font-black text-lg hover:bg-sky-50 transition-all shadow-xl">
              Make a Donation
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-10 py-5 bg-navy-800 text-white border border-blue-700 rounded-3xl font-black text-lg hover:bg-[#032B45] transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
