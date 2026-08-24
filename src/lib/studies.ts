import catalog from "@/lib/catalog.json";

export type CategoryId =
  | "food"
  | "media"
  | "retail"
  | "tech"
  | "travel"
  | "services"
  | "finance";

export type Study = {
  slug: string;
  title: string;
  category: CategoryId;
  minutes: number;
  youtubeId: string;
  original?: boolean;
  latest?: boolean;
  views?: string | null;
  published?: string;
  kicker?: string;
  thesis?: string[];
  stats?: { label: string; value: string }[];
  takeaways?: string[];
  figures?: { n: string; title: string; caption: string }[];
  source?: string;
  hasArticle?: boolean;
};

export const STUDIES = catalog as Study[];

export const CATEGORIES: { id: CategoryId | "latest" | "originals" | "all"; label: string; published: number }[] =
  [
    { id: "latest", label: "Latest", published: STUDIES.filter((s) => s.latest).length },
    { id: "originals", label: "Originals", published: STUDIES.filter((s) => s.original).length },
    { id: "food", label: "Food & beverage", published: STUDIES.filter((s) => s.category === "food").length },
    { id: "media", label: "Media & entertainment", published: STUDIES.filter((s) => s.category === "media").length },
    { id: "retail", label: "Retail & brands", published: STUDIES.filter((s) => s.category === "retail").length },
    { id: "tech", label: "Technology", published: STUDIES.filter((s) => s.category === "tech").length },
    { id: "travel", label: "Travel", published: STUDIES.filter((s) => s.category === "travel").length },
    { id: "services", label: "Services", published: STUDIES.filter((s) => s.category === "services").length },
    { id: "finance", label: "Finance", published: STUDIES.filter((s) => s.category === "finance").length },
    { id: "all", label: "All", published: STUDIES.length },
  ];

export const CATEGORY_LABEL: Record<CategoryId, string> = {
  food: "Food & beverage",
  media: "Media & entertainment",
  retail: "Retail & brands",
  tech: "Technology",
  travel: "Travel",
  services: "Services",
  finance: "Finance",
};

export const AUDIENCE = {
  line: "Founders, executives, operators, working professionals and the students coming up behind them.",
  stats: [
    { value: "600K+", label: "Average views per video" },
    { value: "~20 min", label: "Average view duration" },
    { value: "2M+", label: "Average monthly viewers" },
    { value: "85%", label: "Viewers are men" },
    { value: "64%", label: "Aged 18–34" },
    { value: "42%", label: "Aged 25–34" },
    { value: "70%", label: "In North America" },
    { value: "60%", label: "In the United States" },
    { value: "15%", label: "In Europe" },
  ],
  citiesNote: "Modern MBA is watched most in the leading economic / finance hubs of the world.",
  cities: [
    { id: "los-angeles", city: "Los Angeles", views: "500K+", pct: 100 },
    { id: "new-york", city: "New York", views: "336K+", pct: 67 },
    { id: "chicago", city: "Chicago", views: "334K+", pct: 67 },
    { id: "singapore", city: "Singapore", views: "332K+", pct: 66 },
    { id: "toronto", city: "Toronto", views: "320K+", pct: 64 },
    { id: "london", city: "London", views: "311K+", pct: 62 },
    { id: "sydney", city: "Sydney", views: "200K+", pct: 40 },
  ],
  citiesCaption: "Top 7 cities by viewership · 2024–2025",
};

export const SPONSORS = [
  { name: "Oracle", slug: "oracle" },
  { name: "Alibaba", slug: "alibaba" },
  { name: "Pinduoduo", slug: "pinduoduo" },
  { name: "Shopify", slug: "shopify" },
  { name: "Zapier", slug: "zapier" },
  { name: "ZipRecruiter", slug: "ziprecruiter" },
  { name: "Superhuman", slug: "superhuman", invert: true },
  { name: "Moomoo", slug: "moomoo" },
  { name: "Remitly", slug: "remitly" },
  { name: "Rocket Money", slug: "rocketmoney" },
  { name: "Kajabi", slug: "kajabi" },
  { name: "Aura", slug: "aura" },
  { name: "Public.com", slug: "public" },
  { name: "Storyblocks", slug: "storyblocks" },
  { name: "Fabric", slug: "fabric" },
  { name: "Domain Money", slug: "domainmoney" },
] as const;

export const SOCIALS = [
  {
    name: "YouTube",
    handle: "@ModernMBA",
    href: "https://www.youtube.com/@ModernMBA",
    go: "Watch",
    icon: "youtube",
  },
  {
    name: "Instagram",
    handle: "@modern.mba",
    href: "https://www.instagram.com/modern.mba/",
    go: "Follow",
    icon: "instagram",
  },
  {
    name: "TikTok",
    handle: "@modernmba",
    href: "https://www.tiktok.com/@modernmba",
    go: "Follow",
    icon: "tiktok",
  },
  {
    name: "X",
    handle: "@modern_mba",
    href: "https://x.com/modern_mba",
    go: "Follow",
    icon: "x",
  },
] as const;

export const ORIGINALS_COPY = {
  kicker: "Originals",
  title: "Field-shot documentaries",
  body: "Documentaries with exclusive access, proprietary financials, real-world insight, and never-before-seen strategies from everyday businesses — NYC pizzerias, Ohio haunted houses, Texas barbecue, LA dispensaries. All filmed and edited by Emmy-winning former VICE, HBO, and Netflix staff.",
  pillars: [
    {
      title: "Boots on the ground",
      body: "Shot on site with the owners themselves — New York, Chicago, Tokyo, Shenzhen, Los Angeles, San Francisco, Dallas.",
    },
    {
      title: "Proprietary financials",
      body: "Verified profit & loss numbers from private operators in industries that file nothing and disclose less.",
    },
    {
      title: "Real-world insight",
      body: "All primary and secondary research, with nothing recycled from a search engine or an LLM.",
    },
    {
      title: "Everyday industries",
      body: "Learn economics from the people with everything to lose, where the stakes are highest, and the competition fiercest.",
    },
  ],
};

export const EDUCATION = {
  kicker: "Education",
  title: "Taught in universities & classrooms",
  body: "Modern MBA videos are trusted, shared, and repurposed for teaching at accredited schools.",
  items: [
    {
      title: "University",
      body: "Assigned at UC Davis, a top-five public university, for watch-and-discuss in business classes.",
    },
    {
      title: "High school",
      body: "Carried on the online learning platforms used by the largest school districts in the country.",
    },
    {
      title: "Course material",
      body: "Reflection questions, graph studies and handouts built from Modern MBA videos for classroom use.",
    },
  ],
  classrooms: [
    {
      src: "/classrooms/classroom-university-of-denver.jpg",
      alt: "A professor teaching from a Modern MBA episode at the University of Denver",
      caption: "University of Denver · taught from the episode",
      href: "https://www.du.edu",
    },
    {
      src: "/classrooms/classroom-ucdavis-canvas.jpg",
      alt: "A Modern MBA episode set as a graded discussion assignment in UC Davis Canvas",
      caption: "UC Davis · MGT 151 · graded discussion assignment",
      href: "https://www.ucdavis.edu",
    },
    {
      src: "/classrooms/classroom-toronto-met.jpg",
      alt: "A Modern MBA episode projected in a lecture hall at Toronto Metropolitan University",
      caption: "Toronto Metropolitan University · screened in a lecture",
      href: "https://www.torontomu.ca",
    },
  ],
  institutions: [
    { name: "UC Davis", slug: "ucdavis", href: "https://www.ucdavis.edu" },
    { name: "Stanford University", slug: "stanford", href: "https://www.stanford.edu" },
    { name: "Radford University", slug: "radford", href: "https://www.radford.edu" },
    { name: "University of Denver", slug: "denver", href: "https://www.du.edu" },
    { name: "Toronto Metropolitan University", slug: "toronto-met", href: "https://www.torontomu.ca" },
    { name: "University of Guelph", slug: "guelph", href: "https://www.uoguelph.ca" },
    { name: "Henry Ford College", slug: "henry-ford", href: "https://www.hfcc.edu" },
    { name: "K12 Private Academy", slug: "k12", href: "https://www.k12.com" },
  ],
};

export const INTRO = {
  kicker: "Timeless case studies",
  title: ["Every business has", "its strategy."],
  lede: "It's the difference between winning and losing.",
  body: "Most content skims the surface; Modern MBA goes deep with long-form, evergreen videos of industries, down to financials, market dynamics, and economics. We analyze Fortune 500 giants and the overlooked businesses that keep the world moving, based on our own experiences leading $MM products for years in corporate America.",
};

export function studyBySlug(slug: string) {
  return STUDIES.find((s) => s.slug === slug);
}

export function stillSrc(study: Study) {
  return `/thumbs/${study.youtubeId}.jpg`;
}

export function youtubeUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeEmbed(id: string) {
  return `https://www.youtube.com/embed/${id}?rel=0&playsinline=1`;
}

export function filterStudies(id: string) {
  if (id === "all") return STUDIES;
  if (id === "latest") return STUDIES.filter((s) => s.latest);
  if (id === "originals") return STUDIES.filter((s) => s.original);
  return STUDIES.filter((s) => s.category === id);
}

export function shortTitle(study: Study) {
  return study.kicker ?? study.title;
}

export function isFresh(study: Study) {
  if (!study.published) return false;
  const t = Date.parse(study.published);
  return !Number.isNaN(t) && Date.now() - t < 120 * 864e5;
}
