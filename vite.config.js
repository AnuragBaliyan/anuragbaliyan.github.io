import {
  copyFileSync,
  createReadStream,
  existsSync,
  readdirSync,
  mkdirSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import portfolio from "./content/portfolio.json";

const ROOT_STATIC_FILES = [
  { path: "Anurag-Baliyan.pdf", mime: "application/pdf" },
  { path: "favicon.ico", mime: "image/x-icon" },
  { path: "robots.txt", mime: "text/plain; charset=utf-8" },
  { path: "sitemap.xml", mime: "application/xml; charset=utf-8" },
  { path: "llms.txt", mime: "text/plain; charset=utf-8" },
  ...["projects", "logos"].flatMap((dir) =>
    readdirSync(resolve(__dirname, "images", dir)).map((name) => ({
      path: `images/${dir}/${name}`,
      mime:
        dir === "projects"
          ? "image/webp"
          : name.endsWith(".png")
            ? "image/png"
            : "image/svg+xml",
    })),
  ),
  { path: "images/image.jpeg", mime: "image/jpeg" },
];

const hasResumePdf = existsSync(resolve(__dirname, "Anurag-Baliyan.pdf"));

function rootStaticAssets() {
  return {
    name: "root-static-assets",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || "").split("?")[0];
        const match = ROOT_STATIC_FILES.find((f) => `/${f.path}` === cleanUrl);
        if (!match) return next();
        const abs = resolve(__dirname, match.path);
        if (!existsSync(abs)) return next();
        res.setHeader("Content-Type", match.mime);
        createReadStream(abs).pipe(res);
      });
    },
    closeBundle() {
      const distDir = resolve(__dirname, "dist");
      for (const file of ROOT_STATIC_FILES) {
        const src = resolve(__dirname, file.path);
        if (!existsSync(src)) continue;
        const dst = resolve(distDir, file.path);
        mkdirSync(dirname(dst), { recursive: true });
        copyFileSync(src, dst);
      }
    },
  };
}

export default defineConfig({
  root: resolve(__dirname, "app"),
  publicDir: false,
  base: "/",
  define: {
    __HAS_RESUME_PDF__: JSON.stringify(hasResumePdf),
  },
  plugins: [react(), rootStaticAssets()],
  resolve: {
    alias: {
      "@content": resolve(__dirname, "content"),
      "@src": resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: resolve(__dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "app/index.html"),
        notFound: resolve(__dirname, "app/404.html"),
        ...Object.fromEntries(
          portfolio.caseStudies.map(({ slug }) => [
            slug,
            resolve(__dirname, "app/work", slug, "index.html"),
          ]),
        ),
      },
    },
  },
});
