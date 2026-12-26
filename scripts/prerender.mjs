// GitHub Pages serves static files only. Give every case study its own
// index.html (with its own title and description) so direct links return 200,
// and a 404.html so unknown paths still show the site's own "not found" page.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { build } from "vite";

await build({
  configFile: false,
  logLevel: "error",
  build: { ssr: "src/data/projects.ts", outDir: "node_modules/.cache/prerender", emptyOutDir: true },
});
const { projects } = await import("../node_modules/.cache/prerender/projects.js");

const html = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const p of projects) {
  const title = esc(`${p.name} — Abhinav Nagar`);
  const desc = esc(p.tagline);
  const page = html
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + desc)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + title)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + desc);
  mkdirSync(`dist/work/${p.slug}`, { recursive: true });
  writeFileSync(`dist/work/${p.slug}/index.html`, page);
}
writeFileSync("dist/404.html", html);
console.log(`prerendered ${projects.length} project pages`);
