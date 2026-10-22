import React from "react";
import { Link } from "../context/RouterContext";
import { ROUTES } from "../utils/routes";
import { Breadcrumbs } from "./Breadcrumbs";
import {
  Home,
  BookOpen,
  Trophy,
  Layers,
  Clock,
  Image as ImageIcon,
  Newspaper,
  MessageSquare,
  Search,
  ArrowRight,
  ExternalLink,
  Compass,
  AlertTriangle
} from "lucide-react";

interface NotFoundViewProps {
  currentPath: string;
  onOpenSearch?: () => void;
}

interface PageLinkItem {
  id: string;
  title: string;
  category: string;
  path: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: "blue" | "gold";
  badge: string;
  isPrimary?: boolean;
}

const MAIN_PAGE_LINKS: PageLinkItem[] = [
  {
    id: "home",
    title: "Home Page",
    category: "Main Editorial",
    path: ROUTES.HOME,
    description: "The primary cover presentation featuring the international retirement retrospective, career timeline, honors overview, and documentary photo archives.",
    icon: Home,
    accentColor: "blue",
    badge: "Frontpage",
    isPrimary: true,
  },
  {
    id: "features",
    title: "Features Page",
    category: "Editorial Hub",
    path: ROUTES.FEATURES,
    description: "The complete editorial index with all 7 investigative chapters, tactical retrospectives, statistical deep-dives, and companion feature articles.",
    icon: Layers,
    accentColor: "gold",
    badge: "7 Chapters",
    isPrimary: true,
  },
  {
    id: "story",
    title: "Read the Story Page",
    category: "Cover Feature",
    path: ROUTES.STORY,
    description: "Immerse in the definitive 7-chapter long-form investigation tracing Messi's 20-year Albiceleste odyssey: heartbreak, redemption, and World Cup glory.",
    icon: BookOpen,
    accentColor: "blue",
    badge: "Long-Form",
    isPrimary: true,
  },
  {
    id: "legacy",
    title: "Messi's Legacy Page",
    category: "Honors & Archives",
    path: ROUTES.LEGACY,
    description: "Comprehensive breakdown of Messi's international silverware: World Cup 2022, 2x Copa América, Olympic Gold, 8 Ballon d'Ors, and all-time records.",
    icon: Trophy,
    accentColor: "gold",
    badge: "Silverware",
    isPrimary: true,
  },
  {
    id: "timeline",
    title: "Career Timeline",
    category: "Chronological Odyssey",
    path: ROUTES.TIMELINE,
    description: "Year-by-year chronicle of defining international milestones from his 2005 Albiceleste debut to the iconic Qatar pinnacle.",
    icon: Clock,
    accentColor: "blue",
    badge: "2005–2026",
  },
  {
    id: "gallery",
    title: "Photo Gallery",
    category: "Visual Archives",
    path: ROUTES.GALLERY,
    description: "High-resolution documentary sports photography capturing unforgettable emotions, historic celebrations, and locker room moments.",
    icon: ImageIcon,
    accentColor: "gold",
    badge: "Gallery",
  },
  {
    id: "stories",
    title: "Latest Stories",
    category: "Analysis & Retrospectives",
    path: ROUTES.STORIES,
    description: "Companion essays including Messi vs. Ronaldo international comparisons, tactical shifts under Scaloni, and legendary goals.",
    icon: Newspaper,
    accentColor: "blue",
    badge: "Analysis",
  },
  {
    id: "community",
    title: "Reader Community",
    category: "Global Reflections",
    path: ROUTES.COMMUNITY,
    description: "Read poignant memories submitted by football enthusiasts across six continents celebrating Messi's international legacy.",
    icon: MessageSquare,
    accentColor: "gold",
    badge: "Reflections",
  },
];

export const NotFoundView: React.FC<NotFoundViewProps> = ({ currentPath, onOpenSearch }) => {
  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Breadcrumb Trail */}
      <Breadcrumbs items={[{ label: "404 Page Not Found" }]} />

      {/* Hero 404 Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#171719] to-[#0E0E11] border border-[#222227] p-8 sm:p-12 mb-12">
        {/* Subtle Decorative Ambient Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#74ACDF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#C6A15B]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          {/* Status Label */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#222227]/80 border border-[#C6A15B]/40 text-[#C6A15B] text-xs font-mono tracking-wider uppercase mb-5">
            <AlertTriangle className="w-4 h-4 text-[#C6A15B]" />
            <span>404 Error · Page Not Found</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F5F5] mb-4">
            You've Wandered <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#74ACDF] via-white to-[#C6A15B]">
              Off The Pitch
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#A5A5AA] leading-relaxed mb-6">
            The page or chapter at <code className="px-2 py-0.5 rounded bg-[#222227] text-[#74ACDF] font-mono text-sm border border-[#2e2e36]">{currentPath}</code> does not exist, has been archived, or was moved.
          </p>

          <p className="text-sm text-[#A5A5AA]/80 mb-8">
            Don't worry — all our main editorial features, long-form stories, career timelines, and trophy archives are readily accessible below. Choose where you'd like to go next:
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={ROUTES.HOME}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#74ACDF] hover:bg-[#4B91D2] text-[#0B0B0D] font-bold text-xs tracking-wider uppercase rounded-md transition-all shadow-md shadow-[#74ACDF]/20 hover:-translate-y-0.5"
            >
              <Home className="w-4 h-4" />
              <span>Go to Home Page</span>
            </Link>

            <Link
              href={ROUTES.STORY}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1F1F24] hover:bg-[#2A2A32] text-white border border-[#2e2e36] hover:border-[#74ACDF]/50 font-bold text-xs tracking-wider uppercase rounded-md transition-all hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4 text-[#74ACDF]" />
              <span>Read the Story</span>
            </Link>

            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#171719] hover:bg-[#222227] text-[#A5A5AA] hover:text-[#F5F5F5] border border-[#222227] hover:border-[#C6A15B]/50 font-medium text-xs tracking-wider uppercase rounded-md transition-all"
              >
                <Search className="w-4 h-4 text-[#C6A15B]" />
                <span>Search Articles</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Pages Navigation Grid */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#222227]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C6A15B] uppercase font-mono mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Main Site Navigation</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
              Explore Key Editorial Destinations
            </h2>
          </div>
          <span className="text-xs font-mono text-[#A5A5AA] hidden sm:inline-block">
            {MAIN_PAGE_LINKS.length} Primary Pages
          </span>
        </div>

        {/* Highlighted 4 Main Cards + Supporting Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAIN_PAGE_LINKS.map((page) => {
            const Icon = page.icon;
            const isBlue = page.accentColor === "blue";

            return (
              <Link
                key={page.id}
                href={page.path}
                className={`group relative rounded-xl p-6 transition-all duration-300 flex flex-col justify-between border ${
                  page.isPrimary
                    ? "bg-[#171719] border-[#2A2A32] hover:border-[#74ACDF]/70 shadow-lg hover:shadow-xl hover:shadow-[#74ACDF]/5 hover:-translate-y-1"
                    : "bg-[#131316] border-[#1F1F24] hover:border-[#C6A15B]/60 hover:-translate-y-0.5"
                }`}
              >
                {/* Highlight Glow for Primary */}
                {page.isPrimary && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#74ACDF]/5 rounded-bl-full pointer-events-none transition-opacity group-hover:opacity-100" />
                )}

                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors ${
                        isBlue
                          ? "bg-[#74ACDF]/10 text-[#74ACDF] border border-[#74ACDF]/30 group-hover:bg-[#74ACDF] group-hover:text-[#0B0B0D]"
                          : "bg-[#C6A15B]/10 text-[#C6A15B] border border-[#C6A15B]/30 group-hover:bg-[#C6A15B] group-hover:text-[#0B0B0D]"
                      }`}
                    >
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <span
                      className={`text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded border ${
                        isBlue
                          ? "text-[#74ACDF] border-[#74ACDF]/30 bg-[#74ACDF]/5"
                          : "text-[#C6A15B] border-[#C6A15B]/30 bg-[#C6A15B]/5"
                      }`}
                    >
                      {page.badge}
                    </span>
                  </div>

                  {/* Category & Title */}
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#A5A5AA] block mb-1">
                    {page.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#F5F5F5] group-hover:text-white mb-2.5 transition-colors flex items-center justify-between">
                    <span>{page.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#A5A5AA]/40 group-hover:text-[#74ACDF] transition-colors" />
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#A5A5AA] leading-relaxed line-clamp-3 mb-4">
                    {page.description}
                  </p>
                </div>

                {/* Bottom Action Strip */}
                <div className="pt-3 border-t border-[#222227] flex items-center justify-between text-xs font-semibold">
                  <span
                    className={
                      isBlue
                        ? "text-[#74ACDF] group-hover:underline inline-flex items-center gap-1.5"
                        : "text-[#C6A15B] group-hover:underline inline-flex items-center gap-1.5"
                    }
                  >
                    <span>Visit {page.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="text-[10px] font-mono text-[#A5A5AA]/60">
                    {page.path}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Helpful Search & Help Box */}
      <section className="p-6 rounded-xl bg-[#121215] border border-[#222227] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A5A5AA]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#171719] border border-[#2e2e36] flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4 text-[#74ACDF]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#F5F5F5]">Looking for something specific?</p>
            <p className="text-xs text-[#A5A5AA]">
              Use our live search modal or explore our chapter index for tactical breakdowns.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className="px-4 py-2 bg-[#171719] hover:bg-[#222227] border border-[#2e2e36] text-[#F5F5F5] rounded text-xs font-medium inline-flex items-center gap-2 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-[#74ACDF]" />
              <span>Open Search (Ctrl+K)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.history.back()}
            className="px-4 py-2 text-[#A5A5AA] hover:text-white transition-colors text-xs font-medium"
          >
            Go Back
          </button>
        </div>
      </section>
    </div>
  );
};
