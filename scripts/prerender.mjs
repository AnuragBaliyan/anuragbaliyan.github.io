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

const PAGES = [
  { file: "index.html", key: "home" },
  { file: "404.html", key: "404" },
  ...JSON.parse(
    readFileSync(resolve(ROOT, "content/portfolio.json"), "utf8"),
  ).caseStudies.map(({ slug }) => ({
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
      const html = readFileSync(target, "utf-8");
      const appHtml = render(page.key);
      const outHtml = html.replace("<!--ssr-outlet-->", appHtml);
      writeFileSync(target, outHtml, "utf-8");
      console.log(`Prerendered dist/${page.file} (${page.key})`);
    }
  } finally {
    await vite.close();
  }

  // Sync dist/ outputs to repository root for branch-based GitHub Pages
  const syncPaths = ["index.html", "404.html", "assets", "work"];
  for (const rel of syncPaths) {
    const src = resolve(DIST, rel);
    const dst = resolve(ROOT, rel);
    if (existsSync(dst)) {
      rmSync(dst, { recursive: true, force: true });
    }
    cpSync(src, dst, { recursive: true });
  }
  console.log(
    "Synced dist/ build artifacts to repository root for GitHub Pages.",
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
