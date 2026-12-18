import outreach1 from "../assets/outreach1.jpeg";
import outreach2 from "../assets/outreach2.jpeg";
import outreach4 from "../assets/outreach4.jpeg";
import imageSlide1 from "../assets/ImageSlide1.jpeg";
import mjiWaHurumaImg from "../assets/mji-wa-huruma.jpg";
import { supabase } from "../lib/supabase";

export interface UpcomingProject {
  id: string;
  title: string;
  programValue: string;
  region: string;
  countryFlag: string;
  targetLaunch: string;
  category: string;
  summary: string;
  impactMilestone: string;
  goalAmount: number;
  raisedAmount: number;
  suggestedAmount: number;
  image: string;
  accentColor: string;
  eventLink?: string;
  isActive?: boolean;
}

export const UPCOMING_PROJECT_YEAR = 2027;
export const UPCOMING_PROJECTS_SETTINGS_KEY = "upcoming_projects";

export const PROJECT_IMAGE_PRESETS = [
  { label: "Mji wa Huruma — Nairobi, Kenya", url: mjiWaHurumaImg },
  { label: "Kenya Community", url: imageSlide1 },
  { label: "East Africa Outreach", url: outreach4 },
  { label: "USA Community Outreach", url: outreach1 },
  { label: "Family & Food Support", url: outreach2 },
];

/**
 * Currently active 2027 project(s). Additional projects added by Admin in
 * `/admin/upcoming-projects` are stored in Supabase `site_settings` (`upcoming_projects`).
 */
export const DEFAULT_UPCOMING_PROJECTS: UpcomingProject[] = [
  {
    id: "2027-mji-wa-huruma-nairobi",
    title: "Mji wa Huruma (\"City of Mercy\") Support",
    programValue: "Mji wa Huruma (City of Mercy) — Nairobi, Kenya",
    region: "Nairobi, Kenya",
    countryFlag: "🇰🇪",
    targetLaunch: "Jan 2027",
    category: "Outreach & Care",
    summary:
      "Supporting vulnerable children, struggling families, and the elderly at Mji wa Huruma with food supplies, school fees, uniforms, clothing, bedding, and basic healthcare.",
    impactMilestone:
      "Strengthens and expands Mji wa Huruma's programs in Nairobi—delivering dignity, education, and daily care.",
    goalAmount: 25000,
    raisedAmount: 0,
    suggestedAmount: 50,
    image: mjiWaHurumaImg,
    accentColor: "#15803d",
    eventLink: "/events/8",
    isActive: true,
  },
];

export const UPCOMING_PROJECTS = DEFAULT_UPCOMING_PROJECTS;

export function getUpcomingProjectById(
  id: string | null,
  projects: UpcomingProject[] = DEFAULT_UPCOMING_PROJECTS
): UpcomingProject | null {
  if (!id) return null;
  return projects.find((p) => p.id === id) || null;
}

export async function fetchUpcomingProjects(includeInactive = false): Promise<UpcomingProject[]> {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", UPCOMING_PROJECTS_SETTINGS_KEY)
      .maybeSingle();

    if (!error && Array.isArray(data?.value) && data.value.length > 0) {
      const list = data.value as UpcomingProject[];
      return includeInactive ? list : list.filter((p) => p.isActive !== false);
    }
  } catch {
    // Gracefully fall back to default static project
  }
  return includeInactive
    ? DEFAULT_UPCOMING_PROJECTS
    : DEFAULT_UPCOMING_PROJECTS.filter((p) => p.isActive !== false);
}

export async function saveUpcomingProjects(projects: UpcomingProject[]) {
  const { data, error } = await supabase
    .from("site_settings")
    .upsert(
      {
        key: UPCOMING_PROJECTS_SETTINGS_KEY,
        value: projects,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    )
    .select();
  return { data, error };
}
