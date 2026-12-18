//local images 
import ImageSlide1 from "../assets/ImageSlide1.jpeg";
import ImageSlide2 from "../assets/ImageSlide2.jpeg";
import ImageSlide3 from "../assets/ImageSlide3.jpeg";
import ImageSlide4 from "../assets/ImageSlide4.jpeg";
import ImageSlide5 from "../assets/hero.jpeg";
import BeyondGrades from "../assets/BeyondGrades.jpg";
import NairobiFloods from "../assets/NairobiFloods.jpg";
import Outreach1 from "../assets/outreach1.jpeg";
import Outreach2 from "../assets/outreach2.jpeg";
import Outreach3 from "../assets/outreach3.jpeg";
import Outreach4 from "../assets/outreach4.jpeg";
import Outreach5 from "../assets/outreach5.jpeg";
import Img3 from "../assets/3.jpeg";
import Img4 from "../assets/4.jpeg";
import Img5 from "../assets/5.jpeg";
import MjiWaHurumaImg from "../assets/mji-wa-huruma.jpg";


// Reports Data
export const reports = [
{
  id: 1,
  year: "2025",
  title: "COMPREHENSIVE ORGANIZATIONAL BUSINESS PLAN",
  type: "BUSINESS PLAN",
  category: "impact",
  size: "2.4 MB",
  pages: 39,
  date: "January 2026",
  pdfUrl: "https://docs.google.com/document/d/1zKwxqNCaWTWRgKs4IcLUf50NcdVLyjZw5NXpFzfqdLc/edit?usp=sharing",
  description: "A comprehensive strategic overview outlining Cross-borders Outreach International’s operational model, program priorities, resource allocation, and projected community impact within the organization’s development framework."
},
  {
  id: 2,
  year: "2026",
  title: "Murang'a Rescue Centre Outreach Report",
  type: "Outreach Report",
  category: "impact",
  size: "1.2 MB",
  pages: 12,
  date: "February 2026",
  pdfUrl: "https://docs.google.com/presentation/d/1Z_ESNZu53VQXQNeccFD69i1WKMpZnL3v/edit?usp=drive_link&ouid=106327234108443536152&rtpof=true&sd=true",
  description: "Humanitarian outreach report documenting Crossborder Outreach’s visit to Murang'a Rescue Centre on February 28, 2026, including educational support, psychosocial engagement activities, and the impact on vulnerable children."
},
{
  id: 3,
  year: "2025",
  title: "Crossborders Outreach Donor Pitch Deck",
  type: "Donor Report",
  category: "financial",
  size: "2.6 MB",
  pages: 12,
  date: "2025",
  pdfUrl: "https://docs.google.com/presentation/d/1G7qjuQGANn2X8j62BsRERwgs857DfYNY/edit?usp=drive_link&ouid=106327234108443536152&rtpof=true&sd=true",
  description: "Strategic overview of Cross-borders Outreach International’s mission, programs, impact goals, and partnership opportunities for donors and funding partners."
}
  // {
  //   id: 4,
  //   year: "2024",
  //   title: "Financial Report 2024",
  //   type: "Financial",
  //   category: "financial",
  //   size: "1.6 MB",
  //   pages: 30,
  //   date: "January 2025",
  //   pdfUrl: "/reports/financial-2024.pdf",
  //   description: "Financial transparency report for fiscal year 2024."
  // },
  // {
  //   id: 5,
  //   year: "2023",
  //   title: "Annual Impact Report 2023",
  //   type: "Impact",
  //   category: "impact",
  //   size: "2.1 MB",
  //   pages: 42,
  //   date: "January 2024",
  //   pdfUrl: "/reports/annual-impact-2023.pdf",
  //   description: "Comprehensive impact assessment for all programs in 2023."
  // },
  // {
  //   id: 6,
  //   year: "2023",
  //   title: "Financial Report 2023",
  //   type: "Financial",
  //   category: "financial",
  //   size: "1.5 MB",
  //   pages: 28,
  //   date: "January 2024",
  //   pdfUrl: "/reports/financial-2023.pdf",
  //   description: "Audited financial statements for fiscal year 2023."
  // }
];

// Publications Data
export const publications = [
  {
    id: 1,
    title: "Sustainable Food Security: A Community Approach",
    category: "Research Paper",
    date: "February 2026",
    pages: 45,
    size: "3.2 MB",
    pdfUrl: "/publications/sustainable-food-security.pdf",
    description: "Research on implementing sustainable food systems in underserved communities.",
    authors: ["Dr. Sarah Johnson", "David Kimani"],
    tags: ["Food Security", "Sustainability", "Community Development"]
  },
  {
    id: 2,
    title: "Impact of Education on Economic Development",
    category: "White Paper",
    date: "January 2026",
    pages: 32,
    size: "2.8 MB",
    pdfUrl: "/publications/education-economic-impact.pdf",
    description: "Analysis of how education programs contribute to economic empowerment.",
    authors: ["James Williams", "Dr. Maria Santos"],
    tags: ["Education", "Economic Development", "Impact Assessment"]
  },
  {
    id: 3,
    title: "Mobile Healthcare in Rural Communities",
    category: "Case Study",
    date: "December 2025",
    pages: 28,
    size: "2.5 MB",
    pdfUrl: "/publications/mobile-healthcare-case-study.pdf",
    description: "Case study on the effectiveness of mobile clinic programs in remote areas.",
    authors: ["Dr. Maria Santos", "Michael Chen"],
    tags: ["Healthcare", "Rural Development", "Mobile Clinics"]
  },
  {
    id: 4,
    title: "Women's Economic Empowerment Success Stories",
    category: "Report",
    date: "November 2025",
    pages: 38,
    size: "3.0 MB",
    pdfUrl: "/publications/women-empowerment-stories.pdf",
    description: "Collection of success stories from women who participated in our microfinance program.",
    authors: ["Fatima Hassan"],
    tags: ["Women Empowerment", "Microfinance", "Success Stories"]
  },
  {
    id: 5,
    title: "Best Practices in NGO Management",
    category: "Guide",
    date: "October 2025",
    pages: 52,
    size: "3.5 MB",
    pdfUrl: "/publications/ngo-best-practices.pdf",
    description: "Comprehensive guide on effective NGO operations and management.",
    authors: ["Dr. Sarah Johnson", "Michael Chen"],
    tags: ["NGO Management", "Best Practices", "Operations"]
  },
  {
    id: 6,
    title: "Community Partnership Framework",
    category: "Toolkit",
    date: "September 2025",
    pages: 41,
    size: "2.9 MB",
    pdfUrl: "/publications/partnership-framework.pdf",
    description: "Framework and tools for building effective community partnerships.",
    authors: ["Fatima Hassan", "David Okonkwo"],
    tags: ["Partnerships", "Community Engagement", "Framework"]
  }
];

// News Updates removed
// Gallery Images
export const galleryImages = [
  {
    id: 3,
    url: ImageSlide1,
    alt: "Crossborders outreach team",
    category: "outreach"
  },

  {
    id: 5,
    url: ImageSlide4,
    alt: "Community outreach volunteers",
    category: "community"
  },
    {
    id: 6,
    url: "/Spring Festival.jpeg",
    alt: "Spring Festival Community Support",
    category: "community"
  },
  {
    id: 7,
    url: "/Easter Egg.jpeg",
    alt: "Easter Egg Hunt Outreach",
    category: "outreach"
  },

  {
    id: 9,
    url: ImageSlide4,
    alt: "Volunteers community service",
    category: "community"
  },

  {
    id: 9,
    url: Outreach1,
    alt: "Community outreach food distribution event",
    category: "outreach"
  },
  {
    id: 10,
    url: Outreach2,
    alt: "Volunteers serving community members",
    category: "community"
  },
  {
    id: 11,
    url: Outreach3,
    alt: "Crossborders outreach team in action",
    category: "outreach"
  },
  {
    id: 12,
    url: Outreach4,
    alt: "Community outreach distribution",
    category: "community"
  },
  {
    id: 13,
    url: Outreach5,
    alt: "Outreach event with smiling volunteers",
    category: "outreach"
  }
];

// Exported outreach images for use in hero and scroll gallery
export { Outreach1, Outreach2, Outreach3, Outreach4, Outreach5 };

// Assets - Organized media library
export const assets = {
  // Hero/Banner Images
  heroes: [
    {
      id: "hero-1",
      url: "https://images.unsplash.com/photo-1764738130382-cc7a8eaf26c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodW1hbml0YXJpYW4lMjBhaWQlMjB2b2x1bnRlZXJzJTIwaGVscGluZyUyMGNvbW11bml0eXxlbnwxfHx8fDE3NzE5OTY2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Main Hero - Community Support",
      description: "Volunteers helping community members",
      category: "hero",
      tags: ["volunteers", "community", "humanitarian"]
    },
    {
      id: "hero-2",
      url: "https://images.unsplash.com/photo-1770843093640-c44ae557928b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHN0dWR5aW5nJTIwZWR1Y2F0aW9uJTIwQWZyaWNhfGVufDF8fHx8MTc3MTk5NjY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Education Hero",
      description: "Children engaged in learning",
      category: "hero",
      tags: ["education", "children", "learning"]
    }
  ],
  
  // Program Images
  programs: {
    foodSupport: [
      {
        id: "food-1",
        url: "https://images.unsplash.com/photo-1710092784814-4a6f158913b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGlzdHJpYnV0aW9uJTIwY2hhcml0eSUyMHZvbHVudGVlcnN8ZW58MXx8fHwxNzcxOTk2NjkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        title: "Food Distribution",
        description: "Volunteers distributing food to families",
        tags: ["food", "distribution", "charity"]
      }
    ],
    education: [
      {
        id: "edu-1",
        url: "https://images.unsplash.com/photo-1770843093640-c44ae557928b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHN0dWR5aW5nJTIwZWR1Y2F0aW9uJTIwQWZyaWNhfGVufDF8fHx8MTc3MTk5NjY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
        title: "Classroom Learning",
        description: "Students studying together",
        tags: ["education", "classroom", "students"]
      },
      {
        id: "edu-2",
        url: "https://images.unsplash.com/photo-1574132190990-cfd62178bb1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc3Jvb20lMjB0ZWFjaGVyJTIwY2hpbGRyZW4lMjBsZWFybmluZ3xlbnwxfHx8fDE3NzE5OTY3NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
        title: "Teacher and Students",
        description: "Teacher helping students learn",
        tags: ["education", "teacher", "learning"]
      }
    ],
    healthcare: [
      {
        id: "health-1",
        url: "https://images.unsplash.com/photo-1770221797840-8f5a095ad7ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMG91dHJlYWNofGVufDF8fHx8MTc3MTk5NjY5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
        title: "Medical Outreach",
        description: "Healthcare workers serving community",
        tags: ["healthcare", "medical", "outreach"]
      }
    ],
    economic: [
      {
        id: "econ-1",
        url: "https://images.unsplash.com/photo-1752650736246-abae155278be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVudHJlcHJlbmV1ciUyMHNtYWxsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcxOTk2Njk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
        title: "Women Entrepreneur",
        description: "Woman running small business",
        tags: ["economic", "entrepreneur", "business"]
      }
    ]
  },
  
  // Team Photos
  team: [
    {
      id: "team-1",
      url: "https://images.unsplash.com/photo-1585984968562-1443b72fb0dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhbSUyMGNvbGxhYm9yYXRpb24lMjBub25wcm9maXR8ZW58MXx8fHwxNzcxOTI1NzQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Team Collaboration",
      description: "Our diverse team working together",
      tags: ["team", "collaboration", "staff"]
    }
  ],
  
  // Event Photos
  events: [],
  
  // News/Press Images
  news: [
    {
      id: "news-1",
      url: "https://images.unsplash.com/photo-1638344956088-49e767865ace?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdzcGFwZXIlMjBwcmVzcyUyMGNvbmZlcmVuY2UlMjBhbm5vdW5jZW1lbnR8ZW58MXx8fHwxNzcxOTk3MDE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Press Conference",
      description: "News announcement and press coverage",
      tags: ["news", "press", "announcement"]
    },
    {
      id: "news-2",
      url: "https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBhcnRuZXJzaGlwJTIwaGFuZHNoYWtlJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NzE5MzA3ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Partnership Announcement",
      description: "New partnership signing",
      tags: ["news", "partnership", "collaboration"]
    }
  ],
  
  // Logos and Branding
  branding: [
    {
      id: "logo-main",
      url: "/assets/logo-main.png",
      title: "Primary Logo",
      description: "Main organization logo",
      tags: ["logo", "branding", "primary"]
    },
    {
      id: "logo-white",
      url: "/assets/logo-white.png",
      title: "White Logo",
      description: "Logo for dark backgrounds",
      tags: ["logo", "branding", "white"]
    }
  ]
};

// Events Data
export const events = [
  {
    id: 2,
    title: "Visit to Murang'a Rescue Centre",
    description: "Crossborder Outreach volunteers visited Murang'a Rescue Centre to support children and staff through outreach activities.",
    longDescription: "On February 28, 2026, Crossborder Outreach volunteers visited Murang'a Rescue Centre in Murang'a County. The team spent time engaging with the children through games, mentorship, and learning activities. The visit focused on encouragement, community support, and strengthening partnerships with the centre while bringing joy and hope to the children.",
    date: "February 28, 2026",
    time: "8:00 AM - 5:00 PM",
    location: "Murang'a Rescue Centre",
    address: "Murang'a County, Kenya",
    category: "Outreach",
    status: "past",
    ticketPrice: "Free",
    capacity: 200,
    registered: 200,
    image: Outreach1,
    organizer: "Cross-borders Outreach international",
    contactEmail: "volunteer@crossborders.org",
    contactPhone: "+1 (234) 567-8903"
  },
  {
    id: 3,
    title: "Visit to RCCG Peace Assembly",
    description: "Cross-borders Outreach International visited RCCG Peace Assembly for a community outreach and engagement program.",
    longDescription: "On March 14, 2026, Cross-borders Outreach International held an outreach visit at The Redeemed Christian Church of God (RCCG) Peace Assembly in Lilburn, Georgia. The event focused on community engagement, faith encouragement, and supporting individuals through mentorship and fellowship. Volunteers interacted with church members and visitors while sharing the mission of Cross-borders Outreach International to support vulnerable communities.",
    date: "March 14, 2026",
    time: "8:00 AM - 5:00 PM",
    location: "RCCG Peace Assembly",
    address: "2158 McDaniel's Bridge Court, Lilburn, GA 30047, USA",
    category: "Outreach",
    status: "past",
    ticketPrice: "Free",
    capacity: 100,
    registered: 100,
    image: Img3,
    organizer: "Cross-borders Outreach international",
    contactEmail: "info@cross-bordersoutreach.org",
    contactPhone: "+1 (404) 641-9248"
  },
  {
    id: 4,
    title: "Easter Egg Hunt · Búsqueda de Huevos de Pascua",
    description: "A vibrant bilingual celebration bringing together the community for a full Easter experience and product distribution.",
    longDescription: "On Monday, April 6, 2026, Cross-borders Outreach International organized an Easter Egg Hunt at Sienna Ridge Apartment Homes in Atlanta, Georgia. This event combined a traditional hunt—featuring games, prizes, face painting, and live entertainment—with the distribution of essential household items. With generous support from Amazon through Operation Compassion, over 80 families received Easter baskets, toys, hygiene products, and baby items, creating a powerful demonstration of unity and generosity.",
    date: "April 6, 2026",
    time: "11:00 AM – 4:00 PM",
    location: "Sienna Ridge Apartment Homes",
    address: "2283 Plaster Rd NE, Atlanta, GA 30345",
    category: "Outreach",
    status: "past",
    ticketPrice: "Free",
    capacity: 80,
    registered: 80,
    image: "/Easter Egg.jpeg",
    organizer: "Cross-borders Outreach international",
    contactEmail: "info@cross-bordersoutreach.org",
    contactPhone: "+1 (404) 641-9248"
  },
  {
    id: 5,
    title: "Spring Festival · Festival de Primavera",
    description: "A large-scale community festival providing high-value household appliances and essential resources to Atlanta families.",
    longDescription: "The Spring Festival held on April 12, 2026, at Sienna Ridge Apartment Homes marked a major milestone in serving the Atlanta metropolitan area. In partnership with Amazon, Operation Compassion, and over 12 other organizations, the event served 100+ families. Attendees received significant household items such as humidifiers, air purifiers, and kitchen appliances, while enjoying food trucks, live entertainment, and vendor booths designed to foster community connection across generations.",
    date: "April 12, 2026",
    time: "12:00 PM – 4:00 PM",
    location: "Sienna Ridge Apartment Homes",
    address: "2283 Plaster Rd NE, Atlanta, GA 30345",
    category: "Outreach",
    status: "past",
    ticketPrice: "Free",
    capacity: 100,
    registered: 100,
    image: "/Spring Festival.jpeg",
    organizer: "Cross-borders Outreach international",
    contactEmail: "info@cross-bordersoutreach.org",
    contactPhone: "+1 (404) 641-9248"
  },
  {
    id: 6,
    title: "Tumshanglieni Mtoto Children's Home",
    description: "Cross-borders Outreach International visited Tumshanglieni Mtoto Children's Home in Kenya, bringing educational support, food, and love to vulnerable children.",
    longDescription: "Cross-borders Outreach International conducted a heartfelt outreach visit to Tumshanglieni Mtoto Children's Home in Kenya. The team engaged children through educational activities, mentorship sessions, and distributed essential supplies including food, clothing, and hygiene items. The visit strengthened the partnership between Cross-borders Outreach and the home, providing hope and encouragement to over 1,500 kids across partner centres in Kenya.",
    date: "2026",
    time: "8:00 AM - 5:00 PM",
    location: "Tumshanglieni Mtoto Children's Home",
    address: "Nairobi, Kenya",
    category: "Children's Outreach",
    status: "past",
    ticketPrice: "Free",
    capacity: 150,
    registered: 150,
    image: Outreach2,
    organizer: "Cross-borders Outreach international",
    contactEmail: "info@cross-bordersoutreach.org",
    contactPhone: "+254 700 000 000"
  },
  {
    id: 7,
    title: "Koimbi Children's Home 2026",
    description: "A dedicated outreach to Koimbi Children's Home in Kenya — delivering meals, educational materials, and community care to vulnerable youth.",
    longDescription: "As part of its expanding East Africa programs, Cross-borders Outreach International conducted a major outreach at Koimbi Children's Home in Kenya in 2026. Volunteers brought food packs, school supplies, and spent quality time with the children through mentorship, games, and learning sessions. This visit is part of the organization's commitment to reaching 1,500+ children across Kenya's children's homes, building lasting relationships and sustainable support.",
    date: "2026",
    time: "8:00 AM - 5:00 PM",
    location: "Koimbi Children's Home",
    address: "Kenya",
    category: "Children's Outreach",
    status: "past",
    ticketPrice: "Free",
    capacity: 120,
    registered: 120,
    image: Outreach3,
    organizer: "Cross-borders Outreach international",
    contactEmail: "info@cross-bordersoutreach.org",
    contactPhone: "+254 700 000 000"
  },
  {
    id: 8,
    title: "Help Us Support Mji wa Huruma in Nairobi, Kenya",
    description: "Join Crossborders Outreach International in supporting Mji wa Huruma ('City of Mercy') in Nairobi — providing food, school fees, uniforms, clothing, bedding, and basic healthcare for vulnerable children, struggling families, and the elderly.",
    longDescription: `Together, we make room at the table. We invite friends, partners, churches, businesses, and supporters to join Crossborders Outreach International in uplifting <strong>Mji wa Huruma ("City of Mercy")</strong>, a community initiative in Nairobi, Kenya, caring for the less privileged — including vulnerable children, struggling families, and the elderly who lack access to basic needs.

<strong>How Your Support Will Help</strong>
• Food and essential supplies for families in need
• School fees, uniforms, and learning materials for children
• Clothing, bedding, and basic healthcare assistance
• Strengthening and expanding programs at Mji wa Huruma so more lives can be reached

<strong>How You Can Give</strong>
1. <strong>Financial Donation:</strong> $25 sponsors a Holiday Family Feast (meal basket for a family of four), $50 provides Winter Care, and $100 brings Child's Joy — or give any custom amount toward Mji wa Huruma.
2. <strong>In-Kind Donations:</strong> Food, clothing, shoes, books, hygiene products, and other essentials (we can help arrange shipping or local purchase).
3. <strong>Monthly Giving:</strong> Steady recurring gifts provide reliable year-round support.
4. <strong>Volunteering &amp; Partnership:</strong> Give time, skills, or connect us with churches, businesses, and fellow supporters.
5. <strong>Share This Appeal:</strong> Forward this initiative to friends and networks who care about compassionate impact.

Every contribution is used for its intended purpose with full transparency, regular updates, reports, and photos. For partnership inquiries or a copy of the full proposal, please contact <strong>Stanley Kamau</strong>, Executive Director &amp; Head of Operations, at +1 (404) 980-6138 or skamau@crossbordersoutreach.org.`,
    date: "January 15, 2027",
    time: "Season Appeal & Outreach Launch",
    location: "Mji wa Huruma (City of Mercy)",
    address: "Nairobi, Kenya",
    category: "Outreach & Appeal",
    status: "upcoming",
    ticketPrice: "Open Appeal",
    capacity: 250,
    registered: 0,
    image: MjiWaHurumaImg,
    organizer: "Crossborders Outreach International · Stanley Kamau",
    contactEmail: "skamau@crossbordersoutreach.org",
    contactPhone: "+1 (404) 980-6138",
    donateLink: "/donate?project=2027-mji-wa-huruma-nairobi",
    videos: [
      {
        title: "Mji wa Huruma Outreach Video",
        driveId: "1W6nsdnPPFX-WZ5orRTQ2yevzEsB88IZ8",
      },
      {
        title: "Mji wa Huruma · Crossborders Outreach Highlights",
        driveId: "1qJahK1xbFwzZ22IIkFIgBCcAAW9qxSjT",
      },
    ],
  }
];

