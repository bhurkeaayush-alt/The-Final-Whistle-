import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { normalizePath, getCanonicalUrl, ROUTE_METADATA, ROUTES } from "../utils/routes";
import { RELATED_STORIES } from "../data/articleData";

interface RouterContextType {
  currentPath: string;
  activeHash: string;
  navigate: (to: string, options?: { replace?: boolean; scroll?: boolean }) => void;
  isCurrentRoute: (path: string) => boolean;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return normalizePath(window.location.pathname);
    }
    return ROUTES.HOME;
  });

  const [activeHash, setActiveHash] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return window.location.hash;
    }
    return "";
  });

  // Updates Document Title, Meta Tags & Self-Referencing Canonical Tag
  const updateSEO = useCallback((path: string) => {
    if (typeof document === "undefined") return;

    const normalized = normalizePath(path);

    // Check exact route or stories prefix
    let meta = ROUTE_METADATA[normalized];
    if (!meta && normalized.startsWith("/stories/")) {
      const slug = normalized.replace("/stories/", "");
      const foundStory = RELATED_STORIES.find((s) => s.id === slug);
      if (foundStory) {
        const suffix = " | The Final Whistle";
        const maxTitleLen = 60 - suffix.length;
        const shortTitle =
          foundStory.title.length > maxTitleLen
            ? `${foundStory.title.slice(0, maxTitleLen - 1).trimEnd()}…`
            : foundStory.title;
        meta = {
          path: normalized,
          title: `${shortTitle}${suffix}`,
          description: foundStory.summary,
          keywords: `messi, ${foundStory.category.toLowerCase()}, international football, argentina, world cup`,
          label: foundStory.title
        };
      } else {
        meta = {
          path: normalized,
          title: "Story Archive | The Final Whistle",
          description: "In-depth editorial story analysis exploring Lionel Messi's international career with Argentina.",
          keywords: "messi stories, football editorial, the final whistle",
          label: "Story"
        };
      }
    }

    const is404 = !meta;
    if (!meta) {
      meta = {
        path: normalized,
        title: "Page Not Found | The Final Whistle",
        description: "The requested page was not found. Browse main sections: Home, Features, Cover Story, and Messi's Legacy.",
        keywords: "404, not found, the final whistle, lionel messi",
        label: "404 Not Found"
      };
    }

    if (meta) {
      document.title = meta.title;

      const setMetaAttr = (selector: string, attr: string, val: string, tagName = "meta", createAttrs?: Record<string, string>) => {
        let el = document.querySelector(selector);
        if (!el && createAttrs) {
          el = document.createElement(tagName);
          Object.entries(createAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
          document.head.appendChild(el);
        }
        if (el) {
          el.setAttribute(attr, val);
        }
      };

      setMetaAttr('meta[name="description"]', "content", meta.description, "meta", { name: "description" });
      if (meta.keywords) {
        setMetaAttr('meta[name="keywords"]', "content", meta.keywords, "meta", { name: "keywords" });
      }
      setMetaAttr('meta[property="og:title"]', "content", meta.title, "meta", { property: "og:title" });
      setMetaAttr('meta[property="og:description"]', "content", meta.description, "meta", { property: "og:description" });
      setMetaAttr('meta[name="twitter:title"]', "content", meta.title, "meta", { name: "twitter:title" });
      setMetaAttr('meta[name="twitter:description"]', "content", meta.description, "meta", { name: "twitter:description" });

      // Calculate absolute self-referencing canonical URL
      const canonicalUrl = getCanonicalUrl(meta.path);

      // Ensure exactly ONE canonical tag exists in <head> pointing to the current page
      const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
      if (canonicalLinks.length > 0) {
        canonicalLinks[0].setAttribute("href", canonicalUrl);
        // Remove duplicate canonical links if any exist
        for (let i = 1; i < canonicalLinks.length; i++) {
          canonicalLinks[i].parentNode?.removeChild(canonicalLinks[i]);
        }
      } else {
        const linkEl = document.createElement("link");
        linkEl.setAttribute("rel", "canonical");
        linkEl.setAttribute("href", canonicalUrl);
        document.head.appendChild(linkEl);
      }

      // Synchronize OpenGraph and Twitter canonical URLs
      setMetaAttr('meta[property="og:url"]', "content", canonicalUrl, "meta", { property: "og:url" });
      setMetaAttr('meta[name="twitter:url"]', "content", canonicalUrl, "meta", { name: "twitter:url" });

      // Robots directive
      if (is404) {
        setMetaAttr('meta[name="robots"]', "content", "noindex, follow", "meta", { name: "robots" });
      } else {
        setMetaAttr('meta[name="robots"]', "content", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1", "meta", { name: "robots" });
      }

      // Keep JSON-LD mainEntityOfPage synced with the self-referencing canonical URL
      const jsonLdScript = document.querySelector('script[type="application/ld+json"]');
      if (jsonLdScript) {
        try {
          const parsed = JSON.parse(jsonLdScript.textContent || "{}");
          if (parsed && typeof parsed === "object") {
            parsed.mainEntityOfPage = {
              "@type": "WebPage",
              "@id": canonicalUrl
            };
            parsed.url = canonicalUrl;
            jsonLdScript.textContent = JSON.stringify(parsed, null, 2);
          }
        } catch (_) {
          // ignore parsing error
        }
      }
    }
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean; scroll?: boolean }) => {
    if (typeof window === "undefined") return;

    // Parse target path and hash
    const [pathPart, hashPart] = to.split("#");
    const normalized = normalizePath(pathPart || "/");
    const newHash = hashPart ? `#${hashPart}` : "";
    const fullTarget = `${normalized}${newHash}`;

    if (options?.replace) {
      window.history.replaceState({ path: normalized, hash: newHash }, "", fullTarget);
    } else {
      window.history.pushState({ path: normalized, hash: newHash }, "", fullTarget);
    }

    setCurrentPath(normalized);
    setActiveHash(newHash);
    updateSEO(normalized);

    // Scroll handling
    if (newHash) {
      setTimeout(() => {
        const el = document.getElementById(newHash.replace("#", ""));
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
    } else if (options?.scroll !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [updateSEO]);

  // Listen to browser popstate (back / forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const normalized = normalizePath(window.location.pathname);
      setCurrentPath(normalized);
      setActiveHash(window.location.hash);
      updateSEO(normalized);

      if (window.location.hash) {
        const el = document.getElementById(window.location.hash.replace("#", ""));
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("popstate", handlePopState);
    updateSEO(currentPath);

    return () => window.removeEventListener("popstate", handlePopState);
  }, [currentPath, updateSEO]);

  const isCurrentRoute = useCallback((path: string) => {
    return currentPath === normalizePath(path);
  }, [currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, activeHash, navigate, isCurrentRoute }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = (): RouterContextType => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error("useRouter must be used within a RouterProvider");
  }
  return context;
};

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  replace?: boolean;
  scroll?: boolean;
  className?: string;
  children: React.ReactNode;
  openInNewTab?: boolean;
}

export const Link: React.FC<LinkProps> = ({
  href,
  replace = false,
  scroll = true,
  className = "",
  children,
  onClick,
  target,
  rel,
  openInNewTab = false,
  ...props
}) => {
  const { navigate } = useRouter();

  const isBlank = target === "_blank" || openInNewTab;
  const effectiveTarget = isBlank ? "_blank" : target;
  const effectiveRel = isBlank ? "noopener noreferrer" : rel;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If opening in a new tab, allow native browser navigation without e.preventDefault()
    if (isBlank) {
      if (onClick) onClick(e);
      return;
    }

    // Let browser handle special key combinations (e.g. Cmd+Click / Ctrl+Click to open in new tab)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    // If external link, let browser navigate normally
    if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")) {
      return;
    }

    e.preventDefault();
    if (onClick) onClick(e);
    navigate(href, { replace, scroll });
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      target={effectiveTarget}
      rel={effectiveRel}
      className={className}
      {...props}
    >
      {children}
    </a>
  );
};
