import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  AlertCircle,
  BarChart3,
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  DEFAULT_UPCOMING_PROJECTS,
  PROJECT_IMAGE_PRESETS,
  UPCOMING_PROJECT_YEAR,
  UpcomingProject,
  fetchUpcomingProjects,
  saveUpcomingProjects,
} from "../../../data/upcomingProjects";

function slugifyId(text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug ? `${UPCOMING_PROJECT_YEAR}-${slug.slice(0, 40)}` : `${UPCOMING_PROJECT_YEAR}-project-${Date.now()}`;
}

export default function AdminUpcomingProjects() {
  const [projects, setProjects] = useState<UpcomingProject[]>(DEFAULT_UPCOMING_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchUpcomingProjects(true)
      .then((list) => {
        if (active) setProjects(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleFieldChange = <K extends keyof UpcomingProject>(
    idx: number,
    field: K,
    value: UpcomingProject[K]
  ) => {
    setProjects((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  };

  const handleAddProject = () => {
    const num = projects.length + 1;
    const newTitle = `New ${UPCOMING_PROJECT_YEAR} Outreach Project #${num}`;
    setProjects((prev) => [
      ...prev,
      {
        id: slugifyId(`${newTitle}-${Date.now()}`),
        title: newTitle,
        programValue: newTitle,
        region: "Kenya / USA",
        countryFlag: "🌍",
        targetLaunch: `Q2 ${UPCOMING_PROJECT_YEAR}`,
        category: "Community Outreach",
        summary: "Describe the community need and what this 2027 project will deliver.",
        impactMilestone: "Share the concrete impact milestone donors will fund.",
        goalAmount: 20000,
        raisedAmount: 0,
        suggestedAmount: 50,
        image: PROJECT_IMAGE_PRESETS[0].url,
        accentColor: "#032B45",
        isActive: true,
      },
    ]);
  };

  const handleRemoveProject = (idx: number) => {
    setProjects((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleResetDefaults = () => {
    setProjects(DEFAULT_UPCOMING_PROJECTS);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const normalized = projects.map((p) => ({
        ...p,
        id: p.id.trim() || slugifyId(p.title),
        programValue: p.programValue.trim() || p.title.trim(),
        goalAmount: Math.max(0, Number(p.goalAmount) || 0),
        raisedAmount: Math.max(0, Number(p.raisedAmount) || 0),
        suggestedAmount: Math.max(1, Number(p.suggestedAmount) || 50),
        isActive: p.isActive !== false,
      }));
      const { error: saveErr } = await saveUpcomingProjects(normalized);
      if (saveErr) throw saveErr;
      setProjects(normalized);
      setSaved(true);
      setTimeout(() => setSaved(false), 3500);
    } catch (err: any) {
      setError(
        err?.message ||
          "Failed to save upcoming projects. Ensure the site_settings table is accessible."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[#032B45]" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-[#F5B800]" />
            <h1 className="text-2xl font-extrabold text-slate-900">
              Upcoming {UPCOMING_PROJECT_YEAR} Projects
            </h1>
          </div>
          <p className="text-slate-500 text-sm">
            Update raised/goal funding numbers and add new {UPCOMING_PROJECT_YEAR} projects.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs font-bold">
            <Link to="/admin/dashboard" className="inline-flex items-center gap-1 text-[#032B45] hover:text-[#D6A100] underline underline-offset-2">
              <BarChart3 className="w-3.5 h-3.5" /> Update Public Impact Numbers
            </Link>
            <Link to="/admin/events/new" className="inline-flex items-center gap-1 text-[#032B45] hover:text-[#D6A100] underline underline-offset-2">
              <Calendar className="w-3.5 h-3.5" /> Add New Event
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
          <button
            type="button"
            onClick={handleAddProject}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add {UPCOMING_PROJECT_YEAR} Project</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#032B45] hover:bg-[#053D61] disabled:opacity-60 text-white font-extrabold text-xs transition-colors shadow-sm"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 text-[#F5B800]" />}
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      {/* Status Banners */}
      {error && (
        <div className="mb-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {saved && (
        <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>
            Saved! Your {UPCOMING_PROJECT_YEAR} projects are now live on the Home page and Donate
            checkout.
          </span>
        </div>
      )}

      {/* Projects Editor Cards */}
      <div className="space-y-6">
        {projects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-semibold mb-4">
              No {UPCOMING_PROJECT_YEAR} projects added yet.
            </p>
            <button
              type="button"
              onClick={handleAddProject}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#032B45] text-white font-bold text-sm"
            >
              <Plus className="w-4 h-4" />
              Add First {UPCOMING_PROJECT_YEAR} Project
            </button>
          </div>
        ) : (
          projects.map((project, idx) => (
            <div
              key={`${project.id}-${idx}`}
              className={`bg-white rounded-2xl border shadow-sm p-6 ${
                project.isActive === false ? "border-slate-200 opacity-75" : "border-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-lg bg-[#032B45] text-[#FFD13B] text-xs font-extrabold">
                    #{idx + 1}
                  </span>
                  <span className="font-extrabold text-slate-900 text-base">
                    {project.title || "Untitled Project"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleFieldChange(idx, "isActive", project.isActive === false)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      project.isActive === false
                        ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    }`}
                  >
                    {project.isActive === false ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Hidden
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" /> Visible on Site
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemoveProject(idx)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => {
                      handleFieldChange(idx, "title", e.target.value);
                      handleFieldChange(idx, "programValue", e.target.value);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#032B45]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Flag
                    </label>
                    <input
                      type="text"
                      value={project.countryFlag}
                      onChange={(e) => handleFieldChange(idx, "countryFlag", e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-center"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Region / City
                    </label>
                    <input
                      type="text"
                      value={project.region}
                      onChange={(e) => handleFieldChange(idx, "region", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Target Launch (e.g. Jan 2027, Q2 2027)
                  </label>
                  <input
                    type="text"
                    value={project.targetLaunch}
                    onChange={(e) => handleFieldChange(idx, "targetLaunch", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={project.category}
                    onChange={(e) => handleFieldChange(idx, "category", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 md:col-span-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Goal ($ USD)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={project.goalAmount}
                      onChange={(e) =>
                        handleFieldChange(idx, "goalAmount", Number(e.target.value) || 0)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Raised ($ USD)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={project.raisedAmount}
                      onChange={(e) =>
                        handleFieldChange(idx, "raisedAmount", Number(e.target.value) || 0)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Suggested ($ USD)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={project.suggestedAmount}
                      onChange={(e) =>
                        handleFieldChange(idx, "suggestedAmount", Number(e.target.value) || 50)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Summary Description
                  </label>
                  <textarea
                    rows={2}
                    value={project.summary}
                    onChange={(e) => handleFieldChange(idx, "summary", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    How Your Support Helps (Impact Milestone)
                  </label>
                  <input
                    type="text"
                    value={project.impactMilestone}
                    onChange={(e) => handleFieldChange(idx, "impactMilestone", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Image URL (or select preset)
                  </label>
                  <input
                    type="text"
                    value={project.image}
                    onChange={(e) => handleFieldChange(idx, "image", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 mb-2"
                  />
                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) handleFieldChange(idx, "image", e.target.value);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-600 bg-slate-50"
                  >
                    <option value="">Choose a built-in photo preset...</option>
                    {PROJECT_IMAGE_PRESETS.map((preset) => (
                      <option key={preset.label} value={preset.url}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Event Link (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="/events/8"
                      value={project.eventLink || ""}
                      onChange={(e) => handleFieldChange(idx, "eventLink", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Accent Color
                    </label>
                    <input
                      type="color"
                      value={project.accentColor || "#15803d"}
                      onChange={(e) => handleFieldChange(idx, "accentColor", e.target.value)}
                      className="w-full h-10 p-1 rounded-xl border border-slate-200 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
