export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  label: string;
}

export const ROUTES = {
  HOME: "/",
  STORY: "/story",
  FEATURES: "/features",
  LEGACY: "/messis-legacy",
  TIMELINE: "/timeline",
  GALLERY: "/gallery",
  STORIES: "/stories",
  COMMUNITY: "/community",
  ABOUT: "/about",
  PRIVACY: "/privacy",
} as const;

export const ROUTE_METADATA: Record<string, RouteMeta> = {
  [ROUTES.HOME]: {
    path: "/",
    title: "Messi retirement: End of an era in international football",
    description: "Explore messi retirement international football debates. From his past messi retirement from barcelona to 2026 World Cup questions, discover his epic legacy.",
    keywords: "Messi retirement, messi retirement international football, messi retirement from barcelona, 2026 World Cup, Argentina legacy",
    label: "Home"
  },
  [ROUTES.STORY]: {
    path: "/story",
    title: "Messi's Story: Heartbreak, Redemption & Glory Guide",
    description: "Read the complete 7-chapter editorial feature examining Lionel Messi's international odyssey with Argentina, from heartbreak to World Cup glory.",
    keywords: "messi story, lionel messi argentina, heartbreak redemption glory",
    label: "Cover Story"
  },
  [ROUTES.FEATURES]: {
    path: "/features",
    title: "Football Features and Long-Form Stories | Final Whistle",
    description: "Browse in-depth editorial chapters, investigative analysis, and historical retrospectives chronicling Lionel Messi and Argentine football.",
    keywords: "football features, messi analysis, argentine football",
    label: "Features"
  },
  [ROUTES.LEGACY]: {
    path: "/messis-legacy",
    title: "messi argentina: World Cup and International Legacy",
    description: "Discover how Lionel Messi conquered the Argentina world cup, cementing his immortal legacy with Copa América triumphs, iconic honors, and historic records.",
    keywords: "messi argentina, Argentina world cup, Copa América, immortal glory, honors, records",
    label: "Messi's legacy"
  },
  [ROUTES.TIMELINE]: {
    path: "/timeline",
    title: "messi story: 2005 Debut to 2022 World Cup Glory Timeline",
    description: "Explore the complete Messi life story and historic messi journey from his 2005 Albiceleste debut to Olympic gold, painful heartbreaks, and World Cup glory.",
    keywords: "messi story, Messi life story, messi journey, Albiceleste debut, Olympic gold, World Cup glory",
    label: "Timeline"
  },
  [ROUTES.GALLERY]: {
    path: "/gallery",
    title: "Messi Legacy Photo Gallery: Iconic Argentina Moments",
    description: "Explore documentary sports photography capturing iconic international moments of Lionel Messi and Argentina from Beijing 2008 to Qatar 2022.",
    keywords: "messi photos, sports photography, argentina gallery",
    label: "Gallery"
  },
  [ROUTES.STORIES]: {
    path: "/stories",
    title: "messi vs ronaldo & Latest Argentina Football Stories",
    description: "Analyze legendary clashes and iconic messi goals across world football. Discover in-depth editorial stories, tactical breakdowns, and historic rivalries.",
    keywords: "messi vs ronaldo, messi goals, modern international football, tactical breakdowns, historic rivalries",
    label: "Latest stories"
  },
  "/stories/messi-vs-ronaldo": {
    path: "/stories/messi-vs-ronaldo",
    title: "messi vs ronaldo: Defining Modern International Soccer",
    description: "Analyze legendary clashes and iconic messi goals across world football. Compare Euro 2016 glory with Lionel Messi's World Cup and Copa América legacy.",
    keywords: "messi vs ronaldo, messi goals, international football rivalry, geneva 2011",
    label: "Messi vs Ronaldo"
  },
  "/stories/road-to-world-cup-glory": {
    path: "/stories/road-to-world-cup-glory",
    title: "Argentina's Road to 2022 World Cup Glory | Final Whistle",
    description: "From the opening shock against Saudi Arabia to the Lusail final against France: how Lionel Scaloni and Messi built a World Cup champion.",
    keywords: "argentina world cup 2022, lusail final, lionel scaloni, qatar glory",
    label: "Road to World Cup Glory"
  },
  "/stories/copa-america-2021-turning-point": {
    path: "/stories/copa-america-2021-turning-point",
    title: "How 2021 Copa América Changed Messi's Story Forever",
    description: "The 28-year curse ended at the Maracanã. Discover how lifting his first senior international trophy unburdened Messi on the road to Qatar.",
    keywords: "copa america 2021, maracana final, lionel messi first trophy, argentina",
    label: "2021 Copa América"
  },
  "/stories/next-generation-argentine-football": {
    path: "/stories/next-generation-argentine-football",
    title: "Next Generation of Argentine Football After Messi",
    description: "Who inherits the Albiceleste mantle? Examine Argentina's tactical blueprint, rising stars, and cultural legacy preparing for life after Messi.",
    keywords: "argentina next generation, julian alvarez, enzo fernandez, post messi era",
    label: "Next Generation"
  },
  [ROUTES.COMMUNITY]: {
    path: "/community",
    title: "Reader Reflections & Community | The Final Whistle",
    description: "Global football readers share defining memories, favorite matches, and personal reflections on Lionel Messi's international career with Argentina.",
    keywords: "messi community, reader reflections, football discussion",
    label: "Community"
  },
  [ROUTES.ABOUT]: {
    path: "/about",
    title: "About The Publication & Masthead | The Final Whistle",
    description: "Learn about the editorial mission, journalistic standards, fact-checking rules, and verification guidelines behind The Final Whistle.",
    keywords: "about final whistle, football journalism, editorial standards",
    label: "About"
  },
  [ROUTES.PRIVACY]: {
    path: "/privacy",
    title: "Privacy Policy & Disclaimers | The Final Whistle",
    description: "Read our independent editorial disclosure, photo licensing attribution practices, and privacy-first zero-tracking policy for readers.",
    keywords: "privacy policy, disclaimers, photo licensing",
    label: "Privacy"
  }
};

/**
 * Normalizes a URL pathname:
 * - strips trailing slash (unless root)
 * - maps legacy aliases (e.g. /legacy -> /messis-legacy, /read-the-story -> /story)
 */
export function normalizePath(pathname: string): string {
  let cleaned = pathname.trim().toLowerCase();
  // Strip query params and hashes if present
  if (cleaned.includes("?")) {
    cleaned = cleaned.split("?")[0];
  }
  if (cleaned.includes("#")) {
    cleaned = cleaned.split("#")[0];
  }

  if (cleaned.length > 1 && cleaned.endsWith("/")) {
    cleaned = cleaned.slice(0, -1);
  }

  // Aliases for user friendliness to canonical destinations
  if (cleaned === "/legacy") return ROUTES.LEGACY;
  if (cleaned === "/read-the-story" || cleaned === "/main-story") return ROUTES.STORY;
  if (cleaned === "/latest-stories" || cleaned === "/related-stories") return ROUTES.STORIES;
  if (cleaned === "/discussion") return ROUTES.COMMUNITY;

  return cleaned || "/";
}

/**
 * Returns the exact absolute self-referencing canonical URL for a given path.
 * Strips query parameters, hashes, and ensures consistent trailing slash rules.
 * Root is `${origin}/`, subpages are `${origin}/path` without trailing slash.
 */
export function getCanonicalUrl(pathname: string, originOverride?: string): string {
  const origin = originOverride || (typeof window !== "undefined" && window.location ? window.location.origin : "");
  const normalized = normalizePath(pathname);
  if (normalized === "/") {
    return origin ? `${origin}/` : "/";
  }
  return origin ? `${origin}${normalized}` : normalized;
}

export const MAIN_CANONICAL_PAGES = [
  { path: ROUTES.HOME, label: "Home Page", priority: 1.0, changefreq: "daily" },
  { path: ROUTES.STORY, label: "Read the Story (Cover Feature)", priority: 0.95, changefreq: "weekly" },
  { path: ROUTES.FEATURES, label: "Features Page (7 Chapters Index)", priority: 0.9, changefreq: "weekly" },
  { path: ROUTES.LEGACY, label: "Messi's Legacy Page", priority: 0.9, changefreq: "weekly" },
  { path: ROUTES.TIMELINE, label: "Career Timeline", priority: 0.85, changefreq: "monthly" },
  { path: ROUTES.GALLERY, label: "Photo Gallery", priority: 0.85, changefreq: "monthly" },
  { path: ROUTES.STORIES, label: "Latest Stories", priority: 0.85, changefreq: "weekly" },
  { path: "/stories/messi-vs-ronaldo", label: "Story: Messi vs Ronaldo", priority: 0.8, changefreq: "monthly" },
  { path: "/stories/road-to-world-cup-glory", label: "Story: Road to World Cup Glory", priority: 0.8, changefreq: "monthly" },
  { path: "/stories/copa-america-2021-turning-point", label: "Story: 2021 Copa América Turning Point", priority: 0.8, changefreq: "monthly" },
  { path: "/stories/next-generation-argentine-football", label: "Story: Next Generation Argentine Football", priority: 0.8, changefreq: "monthly" },
  { path: ROUTES.COMMUNITY, label: "Reader Community & Reflections", priority: 0.75, changefreq: "daily" },
  { path: ROUTES.ABOUT, label: "About The Publication", priority: 0.6, changefreq: "monthly" },
  { path: ROUTES.PRIVACY, label: "Privacy Policy", priority: 0.5, changefreq: "yearly" },
] as const;


