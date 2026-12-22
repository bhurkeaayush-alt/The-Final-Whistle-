import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { MAIN_CANONICAL_PAGES, ROUTE_METADATA } from "./src/utils/routes";
import { MAIN_ARTICLE_SECTIONS, RELATED_STORIES } from "./src/data/articleData";
import { OFFICIAL_TROPHIES, CAREER_RECORD_STATS } from "./src/data/statsData";
import { TIMELINE_MILESTONES } from "./src/data/timelineData";
import { PHOTO_COLLECTION } from "./src/data/photoAttributions";

interface SitemapImage {
  loc: string;
  title: string;
  caption: string;
}

const PAGE_IMAGES: Record<string, SitemapImage[]> = {
  "/": [
    {
      loc: "/images/smh-messi-retires.jpg",
      title: "Lionel Messi International Retirement Retrospective",
      caption: "Argentine great Lionel Messi in his iconic Albiceleste number 10 jersey.",
    },
    {
      loc: "/images/messi-hero-wc2022.jpg",
      title: "Lionel Messi 2022 World Cup Triumph in Qatar",
      caption: "Lionel Messi lifting the FIFA World Cup trophy at Lusail Stadium in Doha, Qatar.",
    },
  ],
  "/story": [
    {
      loc: "/images/messi-hero-wc2022.jpg",
      title: "Lionel Messi World Cup Qatar 2022 Celebration",
      caption: "Lionel Messi celebrating Argentina's historic World Cup triumph.",
    },
    {
      loc: "/images/Retirement.jpeg",
      title: "The 2016 Retirement Announcement",
      caption: "Lionel Messi after the 2016 Copa América Centenario final at MetLife Stadium.",
    },
    {
      loc: "/images/messi-portrait-cropped.jpg",
      title: "Lionel Messi Argentina Captain Portrait",
      caption: "Lionel Messi wearing the captain's armband for Argentina.",
    },
  ],
  "/messis-legacy": [
    {
      loc: "/images/2022-worldcup.jpeg",
      title: "Lionel Messi Silverware and International Records",
      caption: "FIFA World Cup 2022, Copa América 2021 and 2024, Olympic Gold, and Finalissima.",
    },
  ],
  "/gallery": [
    {
      loc: "/images/smh-messi-retires.jpg",
      title: "Documentary Photo Archives of Lionel Messi",
      caption: "Historic photo moments from 2005 to 2026 with the Argentina national football team.",
    },
  ],
  "/stories/messi-vs-ronaldo": [
    {
      loc: "/images/messi-vs-ronaldo-2011.jpg",
      title: "Messi vs Ronaldo Geneva 2011 Clash",
      caption: "Lionel Messi and Cristiano Ronaldo facing each other in international football.",
    },
  ],
  "/stories/road-to-world-cup-glory": [
    {
      loc: "/images/messi-hero-wc2022.jpg",
      title: "Argentina World Cup 2022 Victory Celebration",
      caption: "From the Saudi Arabia shock to the Lusail final against France.",
    },
  ],
  "/stories/copa-america-2021-turning-point": [
    {
      loc: "/images/messi-portrait-cropped.jpg",
      title: "2021 Copa América Maracanã Redemption",
      caption: "Ending Argentina's 28-year silverware drought against Brazil in Rio de Janeiro.",
    },
  ],
  "/stories/next-generation-argentine-football": [
    {
      loc: "/images/messi-walkout-tunnel.jpg",
      title: "Future of Argentine Football Post-Messi",
      caption: "Tactical evolution, youth integration, and the future Albiceleste generation.",
    },
  ],
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function resolveSiteOrigin(): string {
  const raw =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    process.env.APP_URL ||
    "";

  if (!raw) return "";
  const cleaned = raw.trim().replace(/\/+$/, "");
  if (
    /^http:\/\//i.test(cleaned) &&
    !cleaned.includes("localhost") &&
    !cleaned.includes("127.0.0.1")
  ) {
    return cleaned.replace(/^http:\/\//i, "https://");
  }
  if (!/^https?:\/\//i.test(cleaned)) {
    return `https://${cleaned}`;
  }
  return cleaned;
}

function buildNavHtml(): string {
  return `
      <header>
        <nav aria-label="Main Navigation">
          <a href="/">The Final Whistle</a>
          <a href="/features">Features</a>
          <a href="/story">Read the Story</a>
          <a href="/messis-legacy">Messi's Legacy</a>
          <a href="/timeline">Timeline</a>
          <a href="/gallery">Gallery</a>
          <a href="/stories">Latest Stories</a>
          <a href="/community">Community</a>
          <a href="/about">About</a>
        </nav>
      </header>`;
}

function buildFooterHtml(): string {
  return `
      <footer>
        <nav aria-label="Footer Navigation">
          <a href="/">Home</a>
          <a href="/features">Features</a>
          <a href="/story">Read the Story</a>
          <a href="/messis-legacy">Messi's Legacy</a>
          <a href="/timeline">Timeline</a>
          <a href="/gallery">Photo Gallery</a>
          <a href="/stories">Latest Stories</a>
          <a href="/community">Community</a>
          <a href="/about">About</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="https://commons.wikimedia.org/wiki/Main_Page" rel="noopener noreferrer">Wikimedia Commons Archive</a>
        </nav>
        <p>This website is an independent editorial project and is not affiliated with Lionel Messi, the Argentine Football Association, or FIFA.</p>
      </footer>`;
}

function buildRouteBody(routePath: string): string {
  if (routePath === "/") {
    const storyLinks = RELATED_STORIES.map(
      (s) => `<li><a href="/stories/${s.id}">${escapeHtml(s.title)}</a> — ${escapeHtml(s.summary)}</li>`
    ).join("\n          ");
    return `
      <main>
        <h1>Messi retirement: Is international football witnessing the end of an era?</h1>
        <p>When a footballing legend approaches his final chapter with Argentina, the memories matter as much as the trophies. Explore messi retirement international football debates, from his past messi retirement from barcelona to 2026 World Cup questions, across two decades of heartbreaks, continental triumphs, and ultimate World Cup glory.</p>
        <section>
          <h2>Editorial Features &amp; Story Archive</h2>
          <p>The Final Whistle is an independent sports journalism publication examining the cultural, emotional, and tactical arc of Lionel Messi's career with Argentina. Beginning with his senior debut against Hungary in 2005 and Olympic gold in Beijing in 2008, our reporting traces the crushing trilogy of consecutive final defeats between 2014 and 2016 before Argentina's redemption under Lionel Scaloni.</p>
          <ul>
            <li><a href="/story">Read the Complete 7-Chapter Cover Story</a> — Heartbreak, redemption, and World Cup glory.</li>
            <li><a href="/features">Explore the Features &amp; Chapter Index</a> — Browse every investigative chapter.</li>
            <li><a href="/messis-legacy">Messi's Legacy &amp; Verified Honors</a> — FIFA World Cup, Copa América titles, Finalissima, and Olympic Gold.</li>
            <li><a href="/timeline">Interactive Career Timeline (2005–2026)</a> — Every milestone from debut to Qatar glory.</li>
            <li><a href="/gallery">Documentary Photo Gallery</a> — Verified photography with licensing attribution.</li>
            <li><a href="/community">Reader Reflections &amp; Community</a> — Share your defining memory of Lionel Messi.</li>
          </ul>
          <h3>Latest Editorial Stories</h3>
          <ul>
            ${storyLinks}
          </ul>
        </section>
      </main>`;
  }

  if (routePath === "/story") {
    const chapters = MAIN_ARTICLE_SECTIONS.map(
      (sec) => `
        <section id="${escapeHtml(sec.id)}">
          <h2>Chapter ${escapeHtml(sec.number)}: ${escapeHtml(sec.title)}</h2>
          <p><em>${escapeHtml(sec.subtitle)}</em></p>
          ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n          ")}
        </section>`
    ).join("\n");
    return `
      <main>
        <h1>Lionel Messi and Argentina: A Journey Written in Heartbreak, Redemption and Glory</h1>
        <p>When a footballing icon approaches his final international chapter, the emotional scars and perseverance define his immortality just as brightly as the silverware.</p>
        ${chapters}
        <p><a href="/features">Browse Features Index</a> · <a href="/messis-legacy">Explore Messi's Legacy</a> · <a href="/timeline">View Career Timeline</a></p>
      </main>`;
  }

  if (routePath === "/features") {
    const chapterList = MAIN_ARTICLE_SECTIONS.map(
      (sec) => `<li><a href="/story#${escapeHtml(sec.id)}">Chapter ${escapeHtml(sec.number)}: ${escapeHtml(sec.title)}</a> — ${escapeHtml(sec.subtitle)}</li>`
    ).join("\n          ");
    const storyList = RELATED_STORIES.map(
      (s) => `<li><a href="/stories/${s.id}">${escapeHtml(s.title)}</a> — ${escapeHtml(s.summary)}</li>`
    ).join("\n          ");
    return `
      <main>
        <h1>Features &amp; Chapter Index</h1>
        <p>The definitive editorial investigation into Lionel Messi's international odyssey. Dive into each chronological chapter or explore companion tactical retrospectives chronicling Argentina's journey from heartbreak to World Cup immortality.</p>
        <section>
          <h2>The 7 Investigative Chapters</h2>
          <ul>
            ${chapterList}
          </ul>
        </section>
        <section>
          <h2>Companion Editorial Series</h2>
          <ul>
            ${storyList}
          </ul>
        </section>
        <p><a href="/story">Read the Complete Cover Story</a> · <a href="/messis-legacy">Explore Messi's Legacy</a> · <a href="/about">Read Editorial Masthead</a></p>
      </main>`;
  }

  if (routePath === "/messis-legacy") {
    const trophies = OFFICIAL_TROPHIES.map(
      (t) => `<li><strong>${escapeHtml(t.metric)} ${escapeHtml(t.label)}</strong> (${escapeHtml(t.yearsOrContext)}) — ${escapeHtml(t.description)}</li>`
    ).join("\n          ");
    const stats = CAREER_RECORD_STATS.map(
      (s) => `<li><strong>${escapeHtml(s.number)} ${escapeHtml(s.label)}</strong> — ${escapeHtml(s.detail)}</li>`
    ).join("\n          ");
    return `
      <main>
        <h1>messi argentina: How did he achieve immortal World Cup and international glory?</h1>
        <p>Discover how Lionel Messi conquered the Argentina world cup, cementing his immortal legacy with Copa América triumphs, iconic honors, and historic records verified through official tournament archives.</p>
        <section>
          <h2>Verified International Honors</h2>
          <ul>
            ${trophies}
          </ul>
        </section>
        <section>
          <h2>All-Time Albiceleste Statistical Milestones</h2>
          <ul>
            ${stats}
          </ul>
        </section>
        <p><a href="/story">Read the Cover Story</a> · <a href="/timeline">Explore Career Timeline</a> · <a href="/gallery">View Photo Gallery</a></p>
      </main>`;
  }

  if (routePath === "/timeline") {
    const items = TIMELINE_MILESTONES.map(
      (m) => `<li><strong>${escapeHtml(m.year)}: ${escapeHtml(m.title)}</strong> — ${escapeHtml(m.summary)} ${escapeHtml(m.description)}</li>`
    ).join("\n          ");
    return `
      <main>
        <h1>messi story: How did his journey unfold from 2005 debut to Qatar glory?</h1>
        <p>Explore the complete Messi life story and historic messi journey from his 2005 Albiceleste debut to Olympic gold, painful heartbreaks, and World Cup glory.</p>
        <section>
          <h2>Career Odyssey (2005 – 2026)</h2>
          <ol>
            ${items}
          </ol>
        </section>
        <p><a href="/">Back to Homepage</a> · <a href="/story">Read the Cover Story</a> · <a href="/messis-legacy">Explore Messi's Legacy</a></p>
      </main>`;
  }

  if (routePath === "/gallery") {
    const photos = PHOTO_COLLECTION.map(
      (p) => `<li><strong>${escapeHtml(p.title)} (${escapeHtml(p.year)})</strong> — ${escapeHtml(p.caption)} Credit: ${escapeHtml(p.credit)} (${escapeHtml(p.license)}).</li>`
    ).join("\n          ");
    return `
      <main>
        <h1>Moments That Defined a Legacy</h1>
        <p>Authentic documentary sports photography capturing Lionel Messi's international career with Argentina—from his 2005 senior debut and Beijing Olympic gold to the 2022 World Cup triumph in Qatar.</p>
        <section>
          <h2>Documentary Photography Archive</h2>
          <ul>
            ${photos}
          </ul>
        </section>
        <p><a href="/story">Read the Cover Story</a> · <a href="/timeline">Explore Career Timeline</a> · <a href="/messis-legacy">Messi's Legacy</a></p>
      </main>`;
  }

  if (routePath === "/stories") {
    const cards = RELATED_STORIES.map(
      (s) => `
        <article>
          <h2><a href="/stories/${s.id}">${escapeHtml(s.title)}</a></h2>
          <p>${escapeHtml(s.category)} · ${escapeHtml(s.readTime)}</p>
          <p>${escapeHtml(s.summary)}</p>
        </article>`
    ).join("\n");
    return `
      <main>
        <h1>messi vs ronaldo: Who truly defined modern international football?</h1>
        <p>Analyze legendary clashes and iconic messi goals across world football. Discover in-depth editorial stories, tactical breakdowns, and historic rivalries from The Final Whistle.</p>
        ${cards}
        <p><a href="/story">Read the Cover Story</a> · <a href="/features">Browse Features</a> · <a href="/messis-legacy">Messi's Legacy</a></p>
      </main>`;
  }

  if (routePath.startsWith("/stories/")) {
    const slug = routePath.replace("/stories/", "");
    const story = RELATED_STORIES.find((s) => s.id === slug);
    if (story) {
      return `
      <main>
        <h1>${escapeHtml(story.title)}</h1>
        <p><em>${escapeHtml(story.summary)}</em></p>
        ${story.fullContent.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        <section>
          <h2>Key Editorial Takeaways</h2>
          <ul>
            ${story.keyTakeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join("\n            ")}
          </ul>
        </section>
        <p><a href="/stories">Back to Latest Stories</a> · <a href="/story">Read Cover Story</a> · <a href="/messis-legacy">Messi's Legacy</a></p>
      </main>`;
    }
  }

  if (routePath === "/community") {
    return `
      <main>
        <h1>What Will Messi’s Legacy Mean to You?</h1>
        <p>From the heartbreak of 2014 to the glory of Qatar, which Lionel Messi moment will you remember forever? Join football readers around the world in sharing personal reflections on two decades of Albiceleste football.</p>
        <section>
          <h2>Featured Reader Memories</h2>
          <article>
            <h2>Mateo Rossi · Qatar 2022 Final</h2>
            <p>The moment Gonzalo Montiel scored the penalty and Messi dropped to his knees, smiling up at his mother and family in the stands with tears in his eyes. After all the pain and finals he endured, he was finally free.</p>
          </article>
          <article>
            <h2>Elena Alvarez · 2016 Copa América Centenario</h2>
            <p>I was in Buenos Aires the night he announced his retirement in 2016. The entire country felt like it had lost its soul. The rain in the streets, people gathering at the Obelisco holding signs pleading for him to stay. His return taught us what real perseverance means.</p>
          </article>
          <article>
            <h2>David K. · 2021 Maracanã Final</h2>
            <p>The final whistle against Brazil in 2021. Seeing every single teammate ignore the trophy to run and tackle Messi to the turf in a heap of joy. That was when you knew this team wasn't playing for glory—they were playing for him.</p>
          </article>
        </section>
        <p><a href="/story">Read the Cover Story</a> · <a href="/timeline">Career Timeline</a> · <a href="/messis-legacy">Messi's Legacy</a></p>
      </main>`;
  }

  if (routePath === "/about") {
    return `
      <main>
        <h1>About The Final Whistle</h1>
        <p>Beyond the Game. Into the Legacy.</p>
        <section>
          <h2>Our Editorial Purpose</h2>
          <p>The Final Whistle is an independent digital sports editorial publication created to explore modern football with the narrative depth, typographic discipline, and visual richness of traditional long-form print magazines. Rather than focusing on fleeting 24-hour rumor cycles, our editorial lens examines defining generational eras, historical turning points, and the cultural resonance of iconic sporting journeys across South American and world football.</p>
          <p>Our flagship feature examines Lionel Messi's two-decade international career with Argentina—from his 2005 senior debut and Beijing 2008 Olympic gold to the painful trilogy of finals from 2014 to 2016, his shocking retirement announcement at MetLife Stadium, his return, and the unforgettable redemption across the Maracanã, Wembley, and Lusail Stadium in Qatar.</p>
        </section>
        <section>
          <h2>Journalistic Standards &amp; Verification Code</h2>
          <p>Football journalism frequently suffers from hyperbole and premature retirement pronouncements. Throughout our coverage of Lionel Messi and Argentine football, we strictly enforce three verification rules:</p>
          <ul>
            <li><strong>No Unverified Retirement Claims:</strong> We clearly distinguish Lionel Messi's temporary 2016 announcement from his verified international career timeline and 2026 World Cup outlook.</li>
            <li><strong>Official Statistical Archives:</strong> All appearance totals, goals, assists, and trophy counts are cross-referenced against official FIFA and CONMEBOL match reports.</li>
            <li><strong>Authentic Documentary Photography:</strong> We refuse synthetic imagery presented as news documentary, sourcing verified photographs licensed under Creative Commons with clear credits and source links.</li>
          </ul>
        </section>
        <p><a href="/story">Read Cover Story</a> · <a href="/messis-legacy">Messi's Legacy</a> · <a href="/timeline">Career Timeline</a> · <a href="/privacy">Privacy Policy &amp; Disclaimers</a></p>
      </main>`;
  }

  // /privacy
  return `
      <main>
        <h1>Privacy Policy &amp; Disclaimers</h1>
        <p>This website is an independent editorial project and is not affiliated with Lionel Messi, the Argentine Football Association, FIFA, or any other official football organization. All trademarks, team names, tournament titles, and image rights remain strictly with their respective owners.</p>
        <section>
          <h2>1. Data Privacy &amp; Zero Tracking</h2>
          <p>The Final Whistle operates on strict privacy-respecting architecture. We do not deploy third-party behavioral advertising trackers, cross-site tracking cookies, fingerprinting scripts, or commercial data brokers. Your reading session remains private at all times.</p>
          <p>When you submit comments or reflections in our Reader Discussion section, your input is saved directly in your browser's local Web Storage API (localStorage). No personal data, email addresses, or reader submissions are transmitted to external databases or sold to third parties.</p>
        </section>
        <section>
          <h2>2. Image Copyright &amp; Licensing Compliance</h2>
          <p>All documentary photography utilized throughout this publication is licensed under Creative Commons terms (CC BY 4.0, CC BY-SA 3.0, CC BY-SA 2.0, CC BY 3.0) or presented under editorial journalistic practices. Full photographer credits, licensing details, and original source links are displayed inside the gallery and interactive lightbox viewer, and photographs are presented faithfully without misleading digital manipulation.</p>
        </section>
        <p><a href="/">Return to Homepage</a> · <a href="/about">About The Publication</a> · <a href="/gallery">View Photo Gallery</a> · <a href="/story">Read Cover Story</a></p>
      </main>`;
}

function injectRouteHead(
  templateHtml: string,
  routePath: string,
  siteOrigin: string
): string {
  const meta = ROUTE_METADATA[routePath];
  if (!meta) return templateHtml;

  const canonicalUrl = siteOrigin
    ? `${siteOrigin}${routePath === "/" ? "/" : routePath}`
    : routePath === "/"
      ? "/"
      : routePath;
  const pageImage =
    PAGE_IMAGES[routePath]?.[0]?.loc || "/images/smh-messi-retires.jpg";
  const absoluteImage = siteOrigin ? `${siteOrigin}${pageImage}` : pageImage;
  const absoluteLogo = siteOrigin
    ? `${siteOrigin}/images/messi-portrait-cropped.jpg`
    : "/images/messi-portrait-cropped.jpg";

  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": routePath === "/story" || routePath.startsWith("/stories/") ? "NewsArticle" : "WebPage",
      headline: meta.title,
      name: meta.title,
      description: meta.description,
      url: canonicalUrl,
      image: [absoluteImage],
      datePublished: "2026-10-06T12:00:00Z",
      dateModified: new Date().toISOString(),
      author: {
        "@type": "Organization",
        name: "The Final Whistle Editorial Team",
      },
      publisher: {
        "@type": "Organization",
        name: "The Final Whistle",
        logo: {
          "@type": "ImageObject",
          url: absoluteLogo,
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
    },
    null,
    2
  );

  let html = templateHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeHtml(meta.keywords)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+id="canonical-link"(?:\s+href="[^"]*")?\s*\/?>/i,
    siteOrigin
      ? `<link rel="canonical" id="canonical-link" href="${escapeHtml(canonicalUrl)}" />`
      : `<link rel="canonical" id="canonical-link" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+id="og-url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" id="og-url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+id="twitter-url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" id="twitter-url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(absoluteImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(absoluteImage)}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${jsonLd}\n    </script>`
  );

  const rootFallback = `${buildNavHtml()}${buildRouteBody(routePath)}${buildFooterHtml()}`;
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>(\s*(?:<script|<\/body))/i,
    `<div id="root">${rootFallback}\n    </div>$1`
  );

  return html;
}

function generateSitemapXml(siteOrigin: string): string {
  const today = new Date().toISOString().split("T")[0];
  const baseUrl = siteOrigin || "https://example.com";

  const entries = MAIN_CANONICAL_PAGES.map((page) => {
    const loc = `${baseUrl}${page.path === "/" ? "/" : page.path}`;
    const images = PAGE_IMAGES[page.path] || [];
    const imageXml = images
      .map(
        (img) => `    <image:image>
      <image:loc>${escapeXml(`${baseUrl}${img.loc}`)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`
      )
      .join("\n");

    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority.toFixed(2)}</priority>${imageXml ? `\n${imageXml}` : ""}
  </url>`;
  }).join("\n\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd
        http://www.google.com/schemas/sitemap-image/1.1
        http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd">

${entries}
</urlset>
`;
}

function generateRobotsTxt(siteOrigin: string): string {
  const sitemapLine = siteOrigin
    ? `Sitemap: ${siteOrigin}/sitemap.xml`
    : `Sitemap: /sitemap.xml`;
  return `# robots.txt for The Final Whistle - Lionel Messi Editorial Publication
User-agent: *
Allow: /

# Canonical XML Sitemap
${sitemapLine}
`;
}

export function seoPrerenderPlugin(): Plugin {
  let outDir = "dist";
  return {
    name: "seo-prerender-and-sitemap",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir || "dist";
    },
    closeBundle() {
      const distPath = path.resolve(import.meta.dirname, outDir);
      const indexHtmlPath = path.join(distPath, "index.html");
      if (!fs.existsSync(indexHtmlPath)) return;

      const templateHtml = fs.readFileSync(indexHtmlPath, "utf-8");
      const siteOrigin = resolveSiteOrigin();

      for (const page of MAIN_CANONICAL_PAGES) {
        const rendered = injectRouteHead(templateHtml, page.path, siteOrigin);
        if (page.path === "/") {
          fs.writeFileSync(indexHtmlPath, rendered, "utf-8");
        } else {
          const targetDir = path.join(distPath, page.path.replace(/^\/+/, ""));
          fs.mkdirSync(targetDir, { recursive: true });
          fs.writeFileSync(path.join(targetDir, "index.html"), rendered, "utf-8");
        }
      }

      if (siteOrigin) {
        fs.writeFileSync(
          path.join(distPath, "sitemap.xml"),
          generateSitemapXml(siteOrigin),
          "utf-8"
        );
        fs.writeFileSync(
          path.join(distPath, "robots.txt"),
          generateRobotsTxt(siteOrigin),
          "utf-8"
        );
      }
    },
  };
}
