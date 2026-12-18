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
  symbol: "gift" | "snowflake" | "bell" | "heart";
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
  badge: "Christmas & New Year · Season of Giving",
  heading: "Happy Holidays: Share Joy & Step Into 2027 With Hope",
  subheading:
    "Celebrate the season across Atlanta & East Africa—delivering festive family meals, winter blankets, and children's gifts while fueling our 2027 outreach.",
  countdownLabel: "left until New Year 2027",
  targetDate: "2026-12-31T23:59:59",
  showSnowfall: true,
};

export const HOLIDAY_GREETINGS: HolidayGreeting[] = [
  {
    id: "en",
    language: "English",
    flag: "🇺🇸",
    phrase: "Happy Holidays & Warm Blessings",
    subtitle: "From our global family to yours—peace, hope, and holiday joy across every border.",
  },
  {
    id: "sw",
    language: "Kiswahili",
    flag: "🇰🇪",
    phrase: "Likizo Njema na Baraka Tele",
    subtitle: "Tunakutakia amani, upendo, na furaha katika msimu huu wa sikukuu.",
  },
  {
    id: "es",
    language: "Español",
    flag: "🇪🇸",
    phrase: "¡Felices Fiestas y Próspero Año!",
    subtitle: "Compartiendo esperanza, mesa y solidaridad más allá de cada frontera.",
  },
  {
    id: "fr",
    language: "Français",
    flag: "🇫🇷",
    phrase: "Joyeuses Fêtes et Vœux de Paix",
    subtitle: "Unis dans la compassion et la chaleur humaine en cette saison festive.",
  },
  {
    id: "pt",
    language: "Português",
    flag: "🇵🇹",
    phrase: "Boas Festas e Feliz Ano Novo",
    subtitle: "Levando esperança, acolhimento e partilha às famílias nesta temporada.",
  },
];

export const HOLIDAY_GIFT_PACKAGES: HolidayGiftPackage[] = [
  {
    id: "holiday-family-feast",
    title: "Holiday Family Feast",
    amount: 25,
    region: "Atlanta & Kenya Shelters",
    impact: "Provides a hot, nourishing Christmas & New Year meal basket for a family of four.",
    badge: "Most Gifted",
    accent: "crimson",
    symbol: "gift",
  },
  {
    id: "holiday-warmth-pack",
    title: "Winter Warmth & Care Pack",
    amount: 50,
    region: "Atlanta & Murang'a",
    impact: "Fleece blankets, thermal layers, and hygiene essentials for vulnerable elders and families.",
    badge: "Winter Care",
    accent: "evergreen",
    symbol: "snowflake",
  },
  {
    id: "child-holiday-kit",
    title: "Child's Holiday Joy Kit",
    amount: 100,
    region: "East Africa Children's Homes",
    impact: "Festive clothes, a wrapped gift, storybooks, and 2027 school readiness supplies.",
    badge: "Child's Joy",
    accent: "gold",
    symbol: "heart",
  },
  {
    id: "community-holiday-table",
    title: "Community Holiday Celebration",
    amount: 250,
    region: "Cross-Border Hubs",
    impact: "Hosts an entire children's home or neighborhood shelter holiday celebration table.",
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
      "Happy Holidays to all the volunteers bringing warm festive meals to the children at Koimbi & Murang'a!",
    createdAt: "Dec 2026",
  },
  {
    id: "wish-2",
    author: "Marcus & Elena T.",
    location: "Atlanta, GA",
    message:
      "Grateful to sponsor two Holiday Family Feasts this season. May every home feel warmth and dignity.",
    createdAt: "Dec 2026",
  },
  {
    id: "wish-3",
    author: "Pastor Samuel O.",
    location: "Eldoret, Kenya",
    message:
      "Thank you Cross-Borders partners for standing with underserved families every holiday season and all year long.",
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
    id: "holiday-evergreen",
    name: "Evergreen",
    bgStart: "#14532d",
    bgEnd: "#14532d",
    accent: "#FFD13B",
    secondaryAccent: "#b91c1c",
    badgeText: "HAPPY HOLIDAYS",
  },
  {
    id: "holiday-crimson",
    name: "Festive Red",
    bgStart: "#991b1b",
    bgEnd: "#991b1b",
    accent: "#FFD13B",
    secondaryAccent: "#15803d",
    badgeText: "SEASON OF JOY",
  },
  {
    id: "holiday-navy",
    name: "Midnight",
    bgStart: "#032B45",
    bgEnd: "#032B45",
    accent: "#FFD13B",
    secondaryAccent: "#15803d",
    badgeText: "PEACE & HOPE",
  },
];

export const STORAGE_KEYS = {
  WISHES: "cboi_holiday_wishes_v1",
  CONFIG_CACHE: "cboi_holiday_config_cache_v1",
  POPUP_DISMISSED: "cboi_holiday_popup_dismissed_v1",
};
