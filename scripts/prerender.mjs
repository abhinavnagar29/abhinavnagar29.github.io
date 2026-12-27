// GitHub Pages serves static files only. Write the home page and every case
// study as full HTML, so visitors and search engines get the real text at once,
// plus a sitemap, and a 404.html so unknown paths show the site's own page.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { build } from "vite";
import react from "@vitejs/plugin-react";

const SITE = "https://abhinavnagar29.github.io";

await build({
  configFile: false,
  publicDir: false,
  logLevel: "error",
  plugins: [react()],
  build: { ssr: "src/entry-server.tsx", outDir: "node_modules/.cache/prerender", emptyOutDir: true },
});
const { projects, profile, render } = await import("../node_modules/.cache/prerender/entry-server.js");

const shell = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
const put = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`index.html no longer matches ${pattern}`);
  return html.replace(pattern, value);
};

const person = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: profile.name,
  url: `${SITE}/`,
  jobTitle: profile.role,
  description: "Software engineer and M.Tech Computer Science student at IIT Kharagpur.",
  affiliation: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Kharagpur", url: "https://www.iitkgp.ac.in" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Acropolis Institute of Technology and Research, Indore" },
  knowsAbout: ["Database systems", "Backend engineering", "Machine learning", "LLM evaluation", "C++"],
  sameAs: [profile.linkedin, profile.github],
};

function page(path, { title, desc, data }) {
  let html = shell;
  if (title) {
    html = put(html, /<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`);
    html = put(html, /(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(title));
    html = put(html, /(<meta name="description" content=")[^"]*/, (_, a) => a + esc(desc));
    html = put(html, /(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(desc));
  }
  const url = SITE + path;
  html = put(html, /<\/head>/, () => `  <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    ${jsonLd(data)}\n  </head>`);
  html = put(html, /<div id="root"><\/div>/, () => `<div id="root">${render(path)}</div>`);
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, html);
  return url;
}

const urls = [
  page("/", { data: { "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE}/`, name: profile.name, mainEntity: person } }),
  ...projects.map((p) =>
    page(`/work/${p.slug}/`, {
      title: `${p.name} — Abhinav Nagar`,
      desc: `${p.tagline} A project by Abhinav Nagar, IIT Kharagpur.`,
      data: {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: p.name,
        description: p.tagline,
        url: `${SITE}/work/${p.slug}/`,
        codeRepository: p.github,
        author: person,
      },
    }),
  ),
];

urls.push(`${SITE}/flexql/`); // static demo in public/flexql

writeFileSync("dist/404.html", put(shell, /<\/head>/, () => `  <meta name="robots" content="noindex" />\n  </head>`));
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
console.log(`wrote ${urls.length} sitemap entries`);
