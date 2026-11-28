export interface HolidayGreeting {
  id: string;
  language: string;
  flag: string;
  phrase: string;
  subtitle: string;
}

export interface HolidayGiftPackage {
  id: string;
  title: string;
  amount: number;
  region: string;
  impact: string;
  badge: string;
  accent: "crimson" | "evergreen" | "gold";
  symbol: "gift" | "snowflake" | "tree" | "bell";
}

export interface HolidayWish {
  id: string;
  author: string;
  location: string;
  message: string;
  createdAt: string;
}

export interface HolidayConfig {
  enabled: boolean;
  badge: string;
  heading: string;
  subheading: string;
  countdownLabel: string;
  targetDate: string;
  showSnowfall: boolean;
}

export const DEFAULT_HOLIDAY_CONFIG: HolidayConfig = {
  enabled: true,
  badge: "Christmas Season of Giving",
  heading: "Give the Less Privileged a Good Christmas",
  subheading:
    "Join our Christmas outreach across Atlanta & Kenya—delivering hot festive meals, warm blankets, and children's gifts.",
  countdownLabel: "until Christmas Day",
  targetDate: "2026-12-25T00:00:00",
  showSnowfall: true,
};

export const HOLIDAY_GREETINGS: HolidayGreeting[] = [
  {
    id: "en",
    language: "English",
    flag: "🇺🇸",
    phrase: "Merry Christmas & Warm Blessings",
    subtitle: "From our global family to yours—peace, hope, and Christmas joy across every border.",
  },
  {
    id: "sw",
    language: "Kiswahili",
    flag: "🇰🇪",
    phrase: "Krismasi Njema na Heri",
    subtitle: "Tunakutakia amani, upendo, na baraka tele katika msimu huu wa Krismasi.",
  },
  {
    id: "es",
    language: "Español",
    flag: "🇪🇸",
    phrase: "¡Feliz Navidad y Próspero Año!",
    subtitle: "Compartiendo esperanza, mesa y solidaridad navideña más allá de cada frontera.",
  },
  {
    id: "fr",
    language: "Français",
    flag: "🇫🇷",
    phrase: "Joyeux Noël et Vœux de Paix",
    subtitle: "Unis dans la compassion et la chaleur humaine en cette saison de Noël.",
  },
  {
    id: "pt",
    language: "Português",
    flag: "🇵🇹",
    phrase: "Feliz Natal e Ano Novo",
    subtitle: "Levando esperança, acolhimento e partilha às famílias nesta época natalina.",
  },
];

export const HOLIDAY_GIFT_PACKAGES: HolidayGiftPackage[] = [
  {
    id: "christmas-family-feast",
    title: "Christmas Family Feast",
    amount: 25,
    region: "Kenya & US Shelters",
    impact: "Provides a hot, joyful Christmas meal basket for a family of four.",
    badge: "Most Gifted",
    accent: "crimson",
    symbol: "gift",
  },
  {
    id: "christmas-warmth-pack",
    title: "Winter Warmth & Care Pack",
    amount: 50,
    region: "Atlanta & Murang'a",
    impact: "Fleece blankets, thermal layers, and hygiene essentials for vulnerable elders.",
    badge: "Winter Care",
    accent: "evergreen",
    symbol: "snowflake",
  },
  {
    id: "child-christmas-kit",
    title: "Child's Christmas Joy Kit",
    amount: 100,
    region: "East Africa Schools",
    impact: "Festive clothes, a wrapped Christmas gift, storybooks, and school supplies.",
    badge: "Child's Joy",
    accent: "gold",
    symbol: "tree",
  },
  {
    id: "community-christmas-table",
    title: "Village Christmas Celebration",
    amount: 250,
    region: "Cross-Border Hubs",
    impact: "Hosts an entire children's home or neighborhood shelter Christmas celebration.",
    badge: "Community Impact",
    accent: "crimson",
    symbol: "bell",
  },
];

export const STARTER_HOLIDAY_WISHES: HolidayWish[] = [
  {
    id: "wish-1",
    author: "Dr. Grace Wanjiku",
    location: "Nairobi, Kenya",
    message:
      "Merry Christmas to all the volunteers bringing warm festive meals to the children at Koimbi & Murang'a!",
    createdAt: "Dec 2026",
  },
  {
    id: "wish-2",
    author: "Marcus & Elena T.",
    location: "Atlanta, GA",
    message:
      "Grateful to sponsor two Christmas Family Feasts this season. May every home feel warmth and dignity.",
    createdAt: "Dec 2026",
  },
  {
    id: "wish-3",
    author: "Pastor Samuel O.",
    location: "Eldoret, Kenya",
    message:
      "Thank you Cross-Borders partners for standing with underserved families every December and all year long.",
    createdAt: "Dec 2026",
  },
];

export interface HolidayCardTheme {
  id: string;
  name: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
  secondaryAccent: string;
  badgeText: string;
}

export const HOLIDAY_CARD_THEMES: HolidayCardTheme[] = [
  {
    id: "christmas-evergreen",
    name: "Christmas Evergreen",
    bgStart: "#14532d",
    bgEnd: "#14532d",
    accent: "#FFD13B",
    secondaryAccent: "#b91c1c",
    badgeText: "MERRY CHRISTMAS",
  },
  {
    id: "crimson-hearth",
    name: "Christmas Red",
    bgStart: "#991b1b",
    bgEnd: "#991b1b",
    accent: "#FFD13B",
    secondaryAccent: "#15803d",
    badgeText: "SEASON OF JOY",
  },
  {
    id: "silent-night-pine",
    name: "Holly Green",
    bgStart: "#166534",
    bgEnd: "#166534",
    accent: "#FFD13B",
    secondaryAccent: "#b91c1c",
    badgeText: "PEACE & HOPE",
  },
];

export const STORAGE_KEYS = {
  WISHES: "cboi_holiday_wishes_v1",
  CONFIG_CACHE: "cboi_holiday_config_cache_v1",
  POPUP_DISMISSED: "cboi_christmas_popup_dismissed_v2",
};
