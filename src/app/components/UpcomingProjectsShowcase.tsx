import { useEffect, useState } from "react";
import { ArrowRight, Calendar, Heart, MapPin, PlayCircle, Sparkles, Target } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  DEFAULT_UPCOMING_PROJECTS,
  UPCOMING_PROJECT_YEAR,
  UpcomingProject,
  fetchUpcomingProjects,
} from "../../data/upcomingProjects";

/**
 * Showcases upcoming 2027 outreach projects actively seeking donations.
 * Adapts automatically from a single featured spotlight card (when 1 project is active)
 * to a 2- or 3-column grid as admins add more projects via `/admin/upcoming-projects`.
 */
export default function UpcomingProjectsShowcase() {
  const [projects, setProjects] = useState<UpcomingProject[]>(DEFAULT_UPCOMING_PROJECTS);

  useEffect(() => {
    let active = true;
    fetchUpcomingProjects(false).then((list) => {
      if (active) setProjects(list);
    });
    return () => {
      active = false;
    };
  }, []);

  if (projects.length === 0) {
    return null;
  }

  const totalGoal = projects.reduce((sum, p) => sum + (Number(p.goalAmount) || 0), 0);
  const totalRaised = projects.reduce((sum, p) => sum + (Number(p.raisedAmount) || 0), 0);
  const overallPercent =
    totalGoal > 0 ? Math.min(100, Math.round((totalRaised / totalGoal) * 100)) : 0;

  return (
    <section
      id="upcoming-projects"
      className="bg-white py-20 sm:py-24 border-b-2 border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#032B45] text-[#FFD13B] font-extrabold text-xs uppercase tracking-widest mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{UPCOMING_PROJECT_YEAR} Forward Impact · Seeking Funding</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight mb-4">
              Upcoming {UPCOMING_PROJECT_YEAR} Projects{" "}
              <span className="text-[#D6A100]">Needing Your Support</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
              Help us launch our {UPCOMING_PROJECT_YEAR} humanitarian outreach.{" "}
              {projects.length === 1
                ? "We are currently rallying early support for our active 2027 appeal below, with additional initiatives to be added soon."
                : "Every contribution directly equips and prepares these community initiatives."}
            </p>
          </div>

          {/* Campaign Goal Summary */}
          <div className="bg-sky-50 border-2 border-slate-200 rounded-2xl p-5 sm:p-6 lg:min-w-[320px] shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#032B45]">
                <Target className="w-4 h-4 text-[#F5B800]" />
                {UPCOMING_PROJECT_YEAR} Campaign Goal
              </span>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-[#032B45] text-[#FFD13B]">
                {overallPercent}% Funded
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-2xl font-black text-[#032B45]">
                ${totalRaised.toLocaleString()}
              </span>
              <span className="text-sm font-semibold text-slate-500">
                raised of ${totalGoal.toLocaleString()} goal
              </span>
            </div>
            <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-slate-200">
              <div
                className="h-full bg-[#F5B800] rounded-full transition-all duration-700"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Single Featured Project Spotlight (when 1 active project) */}
        {projects.length === 1 ? (
          (() => {
            const project = projects[0];
            const percent =
              project.goalAmount > 0
                ? Math.min(100, Math.round((project.raisedAmount / project.goalAmount) * 100))
                : 0;
            const remaining = Math.max(0, project.goalAmount - project.raisedAmount);

            return (
              <div className="bg-white rounded-3xl overflow-hidden border-2 border-slate-200 hover:border-[#F5B800] shadow-lg transition-all grid grid-cols-1 lg:grid-cols-12">
                {/* Left Image */}
                <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#032B45]/85 via-[#032B45]/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5B800] text-[#032B45] text-xs font-extrabold uppercase tracking-wider shadow">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.targetLaunch}
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-navy-900/90 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold">
                      <MapPin className="w-3.5 h-3.5 text-[#FFD13B]" />
                      <span>
                        {project.countryFlag} {project.region}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Details & Quick Fund */}
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2">
                      Featured {UPCOMING_PROJECT_YEAR} Appeal
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-3 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 mb-6 text-xs sm:text-sm text-[#032B45] font-semibold leading-relaxed">
                      <span className="font-extrabold uppercase tracking-wider text-[10px] text-[#053D61] block mb-1">
                        How Your Support Helps
                      </span>
                      {project.impactMilestone}
                    </div>
                  </div>

                  <div>
                    {/* Progress Bar */}
                    <div className="flex items-baseline justify-between text-xs sm:text-sm mb-2">
                      <div>
                        <span className="text-xl font-black text-[#032B45]">
                          ${project.raisedAmount.toLocaleString()}
                        </span>{" "}
                        <span className="text-slate-500 font-semibold">
                          raised of ${project.goalAmount.toLocaleString()} goal
                        </span>
                      </div>
                      <span className="font-extrabold text-[#032B45]">{percent}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 mb-2">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: project.accentColor || "#15803d",
                        }}
                      />
                    </div>
                    <div className="text-xs font-semibold text-slate-500 mb-6">
                      {project.raisedAmount === 0
                        ? `No funds raised yet — be the first to support ($${remaining.toLocaleString()} goal for ${project.targetLaunch})`
                        : `$${remaining.toLocaleString()} still needed for ${project.targetLaunch}`}
                    </div>

                    {/* Quick Give Amounts + Event Details */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      {[25, 50, 100].map((amt) => (
                        <Link
                          key={amt}
                          to={`/donate?project=${encodeURIComponent(project.id)}&amount=${amt}`}
                          className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl font-extrabold text-xs sm:text-sm transition-colors shadow-sm ${
                            amt === project.suggestedAmount
                              ? "bg-[#032B45] hover:bg-[#053D61] text-white"
                              : "bg-[#fffbeb] hover:bg-[#F5B800] text-[#032B45] border border-[#F5B800]"
                          }`}
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                          <span>Give ${amt}</span>
                        </Link>
                      ))}
                      <Link
                        to={`/donate?project=${encodeURIComponent(project.id)}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border-2 border-slate-200 hover:border-[#032B45] text-[#032B45] font-bold text-xs sm:text-sm transition-colors"
                      >
                        <span>Custom Amount</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {project.eventLink && (
                        <Link
                          to={project.eventLink}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#032B45] hover:text-[#D6A100] transition-colors ml-auto"
                        >
                          <PlayCircle className="w-4 h-4 text-[#F5B800]" />
                          <span>Appeal &amp; Videos</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()
        ) : (
          /* Multi-Project Grid (automatically activates when Admin adds 2+ projects) */
          <div
            className={`grid grid-cols-1 gap-7 sm:gap-8 ${
              projects.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {projects.map((project) => {
              const percent =
                project.goalAmount > 0
                  ? Math.min(100, Math.round((project.raisedAmount / project.goalAmount) * 100))
                  : 0;
              const remaining = Math.max(0, project.goalAmount - project.raisedAmount);

              return (
                <div
                  key={project.id}
                  className="group bg-white rounded-2xl overflow-hidden border-2 border-slate-200 hover:border-[#F5B800] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden border-b-2 border-slate-100">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#032B45]/80 via-[#032B45]/15 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5B800] text-[#032B45] text-[11px] font-extrabold uppercase tracking-wider shadow">
                        <Calendar className="w-3 h-3" />
                        {project.targetLaunch}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-navy-900/90 text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-1.5 text-white text-xs font-bold">
                      <MapPin className="w-3.5 h-3.5 text-[#FFD13B] shrink-0" />
                      <span className="truncate">
                        {project.countryFlag} {project.region}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-extrabold text-navy-900 mb-2.5 leading-snug group-hover:text-[#032B45]">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {project.summary}
                    </p>

                    <div className="bg-sky-50 border border-sky-100 rounded-xl p-3.5 mb-5 text-xs text-[#032B45] font-semibold leading-relaxed">
                      <span className="font-extrabold uppercase tracking-wider text-[10px] text-[#053D61] block mb-0.5">
                        {UPCOMING_PROJECT_YEAR} Impact Goal
                      </span>
                      {project.impactMilestone}
                    </div>

                    <div className="mt-auto pt-2">
                      <div className="flex items-baseline justify-between text-xs mb-2">
                        <div>
                          <span className="text-base font-black text-[#032B45]">
                            ${project.raisedAmount.toLocaleString()}
                          </span>{" "}
                          <span className="text-slate-500 font-semibold">
                            of ${project.goalAmount.toLocaleString()}
                          </span>
                        </div>
                        <span className="font-extrabold text-[#032B45]">{percent}%</span>
                      </div>

                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200 mb-2">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${percent}%`,
                            backgroundColor: project.accentColor || "#15803d",
                          }}
                        />
                      </div>

                      <div className="text-[11px] font-semibold text-slate-500 mb-5">
                        {project.raisedAmount === 0
                          ? `Be the first to support · $${remaining.toLocaleString()} goal`
                          : `$${remaining.toLocaleString()} still needed for ${project.targetLaunch} launch`}
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Link
                          to={`/donate?project=${encodeURIComponent(project.id)}&amount=${project.suggestedAmount}`}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#032B45] hover:bg-[#053D61] text-white font-extrabold text-xs sm:text-sm transition-colors shadow-sm"
                        >
                          <Heart className="w-4 h-4 fill-[#F5B800] text-[#F5B800]" />
                          <span>Fund ${project.suggestedAmount}+</span>
                        </Link>
                        <Link
                          to={`/donate?project=${encodeURIComponent(project.id)}`}
                          className="inline-flex items-center justify-center gap-1 px-3.5 py-3 rounded-xl border-2 border-slate-200 hover:border-[#F5B800] text-[#032B45] font-bold text-xs transition-colors whitespace-nowrap"
                        >
                          <span>Any Amount</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
