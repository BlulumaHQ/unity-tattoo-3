import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { NOINDEX, SEO_ROUTES, SITE } from "@/lib/seoRoutes";

/** Per-route title, description, canonical and robots (prerendered HTML ships the same values). */
export default function RouteHead() {
  const { pathname } = useLocation();
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const meta = SEO_ROUTES[clean];
  const url = `${SITE}${clean === "/" ? "/" : clean}`;
  return (
    <Helmet>
      {meta && <title>{meta.title}</title>}
      {meta && <meta name="description" content={meta.description} />}
      {meta && <meta property="og:title" content={meta.title} />}
      {meta && <meta property="og:description" content={meta.description} />}
      {meta && <meta name="twitter:title" content={meta.title} />}
      {meta && <meta name="twitter:description" content={meta.description} />}
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta name="robots" content={NOINDEX.has(clean) ? "noindex, follow" : "index, follow, max-image-preview:large"} />
    </Helmet>
  );
}
