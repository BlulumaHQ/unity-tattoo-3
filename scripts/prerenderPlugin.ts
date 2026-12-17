// Build-time pre-render: after `vite build`, write dist/<route>.html for every
// indexable page with its own <title>, description, canonical, og:url, JSON-LD and
// readable body text, so Google and AI crawlers see real content without running JS.
// The SPA still boots on top (createRoot replaces #root). Netlify serves /the-shop → /the-shop.html.
import fs from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { SEO_ROUTES, SHOP, SITE } from "../src/lib/seoRoutes";
import { artists } from "../src/data/artists";
import { HOME_FAQ } from "../src/data/faq";
import { FINE_LINE_FAQ, FINE_LINE_PATH, FINE_LINE_WORK } from "../src/data/fineLine";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const setTag = (html: string, re: RegExp, tag: string) =>
  re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n</head>`);

const BUSINESS = {
  "@type": "TattooParlor",
  "@id": `${SITE}/#business`,
  name: SHOP.name,
  url: `${SITE}/`,
  telephone: SHOP.phone,
  email: SHOP.email,
  foundingDate: String(SHOP.since),
  address: {
    "@type": "PostalAddress",
    streetAddress: SHOP.street,
    addressLocality: SHOP.city,
    addressRegion: SHOP.region,
    postalCode: SHOP.postalCode,
    addressCountry: SHOP.country,
  },
  description: SEO_ROUTES["/"].description,
  areaServed: { "@type": "City", name: "Vancouver, BC" },
  sameAs: [SHOP.instagram, SHOP.facebook, SHOP.threads, SHOP.yelp],
  image: `${SITE}/images/unity-tattoo-vancouver-storefront.webp`,
  logo: `${SITE}/unity-tattoo-app-logo-3.png`,
};

const NAV = [
  ["/", "Home"],
  ["/the-shop", "The Shop"],
  ["/book", "Book an Appointment"],
  ["/aftercare", "Aftercare"],
  ["/gift-card", "Gift Cards"],
  ["/fine-line-tattoo-vancouver", "Fine Line Tattoos"],
  ["/contact", "Contact"],
];

function bodyFor(route: string) {
  const m = SEO_ROUTES[route];
  const artistList = artists
    .filter((a) => route !== `/artists/${a.slug}`)
    .map((a) => `<li><a href="/artists/${a.slug}">${esc(a.name)}</a> — ${esc(a.specialty)}</li>`)
    .join("");
  const paras = (Array.isArray(m.body) ? m.body : [m.body]).map((p) => `<p>${esc(p)}</p>`).join("");
  const sections = (m.sections ?? [])
    .map((sec) => {
      const tag = sec.list ?? "ul";
      const items = sec.items.length === 1 && !sec.list
        ? `<p>${esc(sec.items[0])}</p>`
        : `<${tag}>${sec.items.map((i) => `<li>${esc(i)}</li>`).join("")}</${tag}>`;
      return `<h2>${esc(sec.heading)}</h2>${items}`;
    })
    .join("");
  const ig = m.instagram ? `<p><a href="https://www.instagram.com/${esc(m.instagram)}/">Instagram: @${esc(m.instagram)}</a></p>` : "";
  const cta = m.cta ? `<p><a href="${esc(m.cta.href)}">${esc(m.cta.label)}</a></p>` : "";
  const isArtist = route.startsWith("/artists/");
  return [
    `<main>`,
    `<h1>${esc(m.h1)}</h1>`,
    paras,
    ig,
    sections,
    cta,
    route === "/" ? `<h2>Frequently Asked Questions</h2>${HOME_FAQ.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>${f.link ? `<p><a href="${f.link.href}">${esc(f.link.label)}</a></p>` : ""}`).join("")}` : "",
    route === "/" || isArtist ? `<h2>${isArtist ? "More Artists at Unity Tattoo" : "Our Artists"}</h2><ul>${artistList}</ul>` : "",
    `<p>${esc(SHOP.name)} · ${esc(SHOP.street)}, ${esc(SHOP.city)}, ${esc(SHOP.region)} · ${esc(SHOP.phone)} · ${esc(SHOP.email)}</p>`,
    `<nav>${NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join(" · ")}</nav>`,
    `</main>`,
  ].join("");
}

export default function prerenderPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "unity-prerender",
    apply: "build",
    configResolved(c) {
      config = c;
    },
    closeBundle() {
      const out = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(out, "index.html"), "utf8");
      let n = 0;
      for (const [route, m] of Object.entries(SEO_ROUTES)) {
        const url = `${SITE}${route === "/" ? "/" : route}`;
        const t = esc(m.title);
        const d = esc(m.description);
        let html = template;
        html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
        html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`);
        html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`);
        html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`);
        html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}" />`);
        html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}" />`);
        html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
        html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
        const graph: object[] = [BUSINESS];
        if (route === "/") {
          graph.push({
            "@type": "FAQPage",
            mainEntity: HOME_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          });
        }
        if (route === FINE_LINE_PATH) {
          graph.push({
            "@type": "FAQPage",
            mainEntity: FINE_LINE_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          });
        }
        if (route.startsWith("/artists/")) {
          const a = artists.find((x) => route === `/artists/${x.slug}`);
          if (a) graph.push({ "@type": "Person", name: a.name.replace(/\s*\(.*\)\s*$/, ""), jobTitle: "Tattoo Artist", description: a.bio.join(" "), ...(a.instagram ? { sameAs: [`https://www.instagram.com/${a.instagram}/`] } : {}), worksFor: { "@id": `${SITE}/#business` }, url });
        }
        const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
        html = html.replace("</head>", `    <script type="application/ld+json">${ld}</script>\n  </head>`);
        html = html.replace(/<div id="root"><\/div>/, `<div id="root">${bodyFor(route)}</div>`);
        const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
        fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
        fs.writeFileSync(path.join(out, file), html);
        n++;
      }
      // Sitemap from the same route list, on the real domain.
      const today = new Date().toISOString().slice(0, 10);
      // Image sitemap entries: photos that appear on each page.
      const shopImgs = ["/images/unity-tattoo-vancouver-storefront.webp", "/images/unity-tattoo-studio-vancouver-interior.webp"];
      const imagesFor = (r: string): string[] => {
        if (r === "/") return [...shopImgs, ...artists.map((a) => a.image)];
        if (r === "/the-shop") return shopImgs;
        if (r === FINE_LINE_PATH) return FINE_LINE_WORK.map((w) => w.src);
        if (r === "/artists") return artists.map((a) => a.image);
        const a = artists.find((x) => r === `/artists/${x.slug}`);
        return a ? [a.image, ...a.gallery] : [];
      };
      const urls = Object.keys(SEO_ROUTES)
        .map((r) => {
          const imgs = [...new Set(imagesFor(r))]
            .map((src) => `\n    <image:image><image:loc>${SITE}${src}</image:loc></image:image>`)
            .join("");
          return `  <url><loc>${SITE}${r === "/" ? "/" : r}</loc><lastmod>${today}</lastmod>${imgs}${imgs ? "\n  " : ""}</url>`;
        })
        .join("\n");
      fs.writeFileSync(
        path.join(out, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`,
      );
      console.log(`unity-prerender: wrote ${n} pages + sitemap.xml`);
    },
  };
}
