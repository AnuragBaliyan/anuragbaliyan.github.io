import {
  cpSync,
  existsSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { resolve } from "node:path";
import { createServer } from "vite";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = resolve(ROOT, "dist");
const PORTFOLIO = JSON.parse(
  readFileSync(resolve(ROOT, "content/portfolio.json"), "utf8"),
);

const SITE_URL = (PORTFOLIO.site.url || "https://anuragbaliyan.github.io").replace(
  /\/$/,
  "",
);

const GOOGLE_TAG = `  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WPT7PTV2"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>`;

function escAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function buildPersonSchema() {
  const knowsAboutSet = new Set([
    "Software Engineering",
    "Distributed Systems",
    "Event-Driven Architecture",
    "Release Coordination",
    "API Performance Optimization",
  ]);
  for (const cs of PORTFOLIO.caseStudies) {
    for (const t of cs.technologies || []) knowsAboutSet.add(t);
  }
  for (const role of PORTFOLIO.experience?.timeline || []) {
    for (const t of role.technologies || []) knowsAboutSet.add(t);
  }

  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PORTFOLIO.site.author,
    jobTitle: PORTFOLIO.site.role,
    description: PORTFOLIO.site.description,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${PORTFOLIO.site.ogImage || "/images/image.jpeg"}`,
    sameAs: [PORTFOLIO.site.linkedinUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    worksFor: {
      "@type": "Organization",
      name: PORTFOLIO.experience.timeline[0].company,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "SRM Institute of Science and Technology",
    },
    hasCredential: (PORTFOLIO.experience?.credentials || []).map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
    })),
    knowsAbout: Array.from(knowsAboutSet),
  };
}

function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonSchema(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: `${PORTFOLIO.site.author} — ${PORTFOLIO.site.role}`,
        description: PORTFOLIO.site.description,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: PORTFOLIO.site.title,
        description: PORTFOLIO.site.description,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ItemList",
        name: "Selected Engineering Work",
        itemListElement: PORTFOLIO.caseStudies.map((cs, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/work/${cs.slug}/`,
          name: `${cs.client} — ${cs.title}`,
        })),
      },
    ],
  };
}

function buildCaseStudyJsonLd(cs) {
  const pageUrl = `${SITE_URL}/work/${cs.slug}/`;
  const keywords = cs.seo?.keywords || (cs.technologies || []).join(", ");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: `${cs.client} — ${cs.title}`,
        description: cs.seo?.description || cs.summary,
        keywords,
        url: pageUrl,
        inLanguage: "en",
        mainEntityOfPage: pageUrl,
        image: `${SITE_URL}${PORTFOLIO.site.ogImage || "/images/image.jpeg"}`,
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        about: {
          "@type": "Organization",
          name: cs.client,
        },
        mentions: (cs.technologies || []).map((tech) => ({
          "@type": "Thing",
          name: tech,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: PORTFOLIO.site.author,
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Selected Work",
            item: `${SITE_URL}/#selected-work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${cs.client} — ${cs.title}`,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

function renderSeoHead(page) {
  if (page.key === "404") {
    return [
      `  <meta name="robots" content="noindex, nofollow" />`,
      `  <meta name="author" content="${escAttr(PORTFOLIO.site.author)}" />`,
    ].join("\n");
  }

  const isHome = page.key === "home";
  const cs = isHome
    ? null
    : PORTFOLIO.caseStudies.find((item) => item.slug === page.key);

  const title = isHome
    ? PORTFOLIO.site.title
    : cs?.seo?.title || `${cs.client} — ${cs.title} | ${PORTFOLIO.site.author}`;
  const description = isHome
    ? PORTFOLIO.site.description
    : cs?.seo?.description || cs.summary;
  const keywords = isHome
    ? PORTFOLIO.site.keywords
    : cs?.seo?.keywords || (cs.technologies || []).join(", ");
  const canonicalUrl = isHome
    ? `${SITE_URL}/`
    : `${SITE_URL}/work/${cs.slug}/`;
  const ogType = isHome ? "profile" : "article";
  const ogImage = `${SITE_URL}${PORTFOLIO.site.ogImage || "/images/image.jpeg"}`;
  const ogImageAlt =
    PORTFOLIO.site.ogImageAlt || `${PORTFOLIO.site.author} portrait`;
  const jsonLd = isHome ? buildHomeJsonLd() : buildCaseStudyJsonLd(cs);

  const tags = [
    `  <meta name="author" content="${escAttr(PORTFOLIO.site.author)}" />`,
    `  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `  <link rel="canonical" href="${escAttr(canonicalUrl)}" />`,
    `  <meta property="og:type" content="${ogType}" />`,
    `  <meta property="og:site_name" content="${escAttr(PORTFOLIO.site.author)}" />`,
    `  <meta property="og:locale" content="en_IN" />`,
    `  <meta property="og:title" content="${escAttr(title)}" />`,
    `  <meta property="og:description" content="${escAttr(description)}" />`,
    `  <meta property="og:url" content="${escAttr(canonicalUrl)}" />`,
    `  <meta property="og:image" content="${escAttr(ogImage)}" />`,
    `  <meta property="og:image:alt" content="${escAttr(ogImageAlt)}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${escAttr(title)}" />`,
    `  <meta name="twitter:description" content="${escAttr(description)}" />`,
    `  <meta name="twitter:image" content="${escAttr(ogImage)}" />`,
    `  <meta name="twitter:image:alt" content="${escAttr(ogImageAlt)}" />`,
    `  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />`,
    `  <link rel="alternate" type="text/plain" title="LLM Profile Summary" href="/llms.txt" />`,
    `  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>`,
  ];

  // Ensure <title>, description, and keywords in the template stay synced with portfolio.json
  return { title, description, keywords, extraHead: tags.join("\n") };
}

function buildRobotsTxt() {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    "# Search & AI Answer Engine Crawlers",
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: Applebot",
    "Allow: /",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

function buildSitemapXml() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = [
    { loc: `${SITE_URL}/`, priority: "1.0", changefreq: "monthly" },
    ...PORTFOLIO.caseStudies.map((cs, i) => ({
      loc: `${SITE_URL}/work/${cs.slug}/`,
      priority: i < 3 ? "0.9" : "0.8",
      changefreq: "monthly",
    })),
  ];
  const urlNodes = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    "</urlset>",
    "",
  ].join("\n");
}

function buildLlmsTxt() {
  const lines = [
    `# ${PORTFOLIO.site.author} — ${PORTFOLIO.site.role}`,
    "",
    `> ${PORTFOLIO.site.description}`,
    "",
    "## Profile",
    `- Name: ${PORTFOLIO.site.author}`,
    `- Title: ${PORTFOLIO.site.role}`,
    `- Location: ${PORTFOLIO.site.location}`,
    `- Current role: ${PORTFOLIO.experience.timeline[0].title}, ${PORTFOLIO.experience.timeline[0].company} (${PORTFOLIO.experience.timeline[0].period})`,
    `- Opportunities: ${PORTFOLIO.experience.careerDirections}`,
    `- LinkedIn: ${PORTFOLIO.site.linkedinUrl}`,
    `- Canonical URL: ${SITE_URL}/`,
    "",
    "## Case Studies & Projects",
    ...PORTFOLIO.caseStudies.map(
      (cs) =>
        `- [${cs.client}: ${cs.title}](${SITE_URL}/work/${cs.slug}/) — ${cs.summary} (Outcome: ${cs.metric.value}; Tech: ${(cs.technologies || []).join(", ")})`,
    ),
    "",
    "## Education & Credentials",
    ...PORTFOLIO.experience.education.map(
      (e) => `- ${e.degree}, ${e.institution} (${e.location}, ${e.period})`,
    ),
    ...PORTFOLIO.experience.credentials.map(
      (c) => `- ${c.name} (${c.period})`,
    ),
    "",
    "## Background",
    `- ${PORTFOLIO.experience.summary}`,
    "",
  ];
  return lines.join("\n");
}

const PAGES = [
  { file: "index.html", key: "home" },
  { file: "404.html", key: "404" },
  ...PORTFOLIO.caseStudies.map(({ slug }) => ({
    file: `work/${slug}/index.html`,
    key: slug,
  })),
];

async function run() {
  const vite = await createServer({
    configFile: resolve(ROOT, "vite.config.js"),
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: "custom",
    logLevel: "error",
  });

  try {
    const { render } = await vite.ssrLoadModule("/../src/entry-server.jsx");

    for (const page of PAGES) {
      const target = resolve(DIST, page.file);
      let html = readFileSync(target, "utf-8");
      html = html.replace("<head>", `<head>\n${GOOGLE_TAG}`);
      const appHtml = render(page.key);
      html = html.replace("<!--ssr-outlet-->", appHtml);

      const seo = renderSeoHead(page);
      if (typeof seo === "string") {
        html = html.replace("  <!--seo-head-->", seo);
      } else {
        html = html
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(seo.title)}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${escAttr(seo.description)}" />`,
          )
          .replace(
            /<meta name="keywords" content="[^"]*"\s*\/?>/,
            `<meta name="keywords" content="${escAttr(seo.keywords)}" />`,
          )
          .replace("  <!--seo-head-->", seo.extraHead);
      }

      writeFileSync(target, html, "utf-8");
      console.log(`Prerendered & SEO-enriched dist/${page.file} (${page.key})`);
    }
  } finally {
    await vite.close();
  }

  // Emit Google SEO & AI SEO discovery files
  writeFileSync(resolve(DIST, "robots.txt"), buildRobotsTxt(), "utf-8");
  writeFileSync(resolve(DIST, "sitemap.xml"), buildSitemapXml(), "utf-8");
  writeFileSync(resolve(DIST, "llms.txt"), buildLlmsTxt(), "utf-8");

  // Sync dist/ outputs to repository root for branch-based GitHub Pages
  const syncPaths = [
    "index.html",
    "404.html",
    "assets",
    "work",
    "robots.txt",
    "sitemap.xml",
    "llms.txt",
  ];
  for (const rel of syncPaths) {
    const src = resolve(DIST, rel);
    const dst = resolve(ROOT, rel);
    if (existsSync(dst)) {
      rmSync(dst, { recursive: true, force: true });
    }
    cpSync(src, dst, { recursive: true });
  }
  console.log(
    "Generated robots.txt, sitemap.xml, llms.txt and synced dist/ artifacts to repository root.",
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
