import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

type Slide = {
  key: string;
  eyebrow: string;
  title: string;
  sub: string;
  image: string;
  alt: string;
  primary: { label: string; to: string };
  secondary?: { label: string; to: string };
  tab: string;
};

const artistSlides: Array<[string, string, string, string, string]> = [
  // key, name, first name, style, slug
  ["heather", "Heather Drew", "Heather", "Realism", "heather-drew"],
  ["paige", "Paige McGrath", "Paige", "Neo-traditional & non-traditional", "paige-mcgrath"],
  ["bronson", "Bronson Ramos", "Bronson", "Cursed neo-traditional", "bronson-ramos"],
  ["jesse", "Jesse Kvarnstrom", "Jesse", "Neo-traditional & traditional", "jesse-kvarnstrom"],
  ["soodie", "Soodie Yang", "Soodie", "Black & grey realism · fine line", "soodie-yang"],
  ["brianne", "Brianne Thorne", "Brianne", "Neo-traditional & neo-Japanese", "brianne-thorne"],
  ["atisha", "Atisha Rainey", "Atisha", "Neo-traditional & illustrative", "atisha-rainey"],
  ["seth", "Seth Zuiev", "Seth", "Neo-traditional", "seth-zuiev"],
  ["jordyn", "Jordyn Bishop", "Jordyn", "Junior Artist · Neo-traditional", "jordyn-bishop"],
];

const slides: Slide[] = [
  {
    key: "shop",
    eyebrow: "9 experienced artists on Commercial Drive. Every style, done well.",
    title: "Tattooing Vancouver Since 2011",
    sub: "1395 Commercial Drive · Vancouver, BC V5L 3X6",
    image: "/images/unity-tattoo-vancouver-storefront.webp",
    alt: "Unity Tattoo shop in Vancouver",
    primary: { label: "Book an Appointment", to: "/book" },
    tab: "Unity",
  },
  ...artistSlides.map(([key, name, first, style, slug], i) => ({
    key,
    eyebrow: `Artist ${String(i + 1).padStart(2, "0")} / ${String(artistSlides.length).padStart(2, "0")}`,
    title: name,
    sub: style,
    image: `/images/hero/unity-tattoo-${key}-hero-vancouver.webp`,
    alt: `Tattoo by ${name} at Unity Tattoo Vancouver`,
    primary: { label: `Book with ${first}`, to: `/book?artist=${slug}` },
    secondary: { label: "See the work", to: `/artists/${slug}` },
    tab: first,
  })),
];

const DURATION = 6000;

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  // preload next image
  useEffect(() => {
    const img = new Image();
    img.src = slides[(index + 1) % slides.length].image;
  }, [index]);

  const s = slides[index];
  const isShop = s.key === "shop";

  return (
    <section
      className="relative flex flex-col lg:grid lg:grid-cols-2 bg-foreground h-[calc(100svh-64px)] min-h-[580px] max-h-[900px] md:h-[calc(100svh-80px)] lg:min-h-[600px] lg:max-h-[1000px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Unity Tattoo artists"
    >
      {/* Text panel */}
      <div className="relative z-10 flex-1 flex flex-col justify-start lg:justify-center px-6 sm:px-12 lg:px-16 xl:px-24 pt-6 pb-16 sm:pt-12 sm:pb-24 lg:py-20 bg-foreground text-background order-2 lg:order-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.key}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.5 }}
          >
            <p
              className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-background/50 mb-3 lg:mb-6"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {s.eyebrow}
            </p>
            {isShop ? (
              <h1 className="leading-[0.95] mb-3 lg:mb-6" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.4rem, min(5.2vw, 8.5vh), 5.75rem)" }}>
                {s.title}
              </h1>
            ) : (
              <h2 className="leading-[0.92] mb-3 lg:mb-6" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.6rem, min(6.2vw, 10vh), 7rem)" }}>
                {s.title}
              </h2>
            )}
            <p
              className="flex items-center gap-2 text-sm tracking-wide mb-6 lg:mb-10"
              style={{ fontFamily: "var(--font-body)", color: isShop ? undefined : "hsl(var(--brand-green-light))" }}
            >
              {isShop && <MapPin size={14} className="text-background/50" />}
              <span className={isShop ? "text-background/50" : ""}>{s.sub}</span>
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to={s.primary.to}
                className="inline-flex items-center gap-3 bg-background text-foreground px-6 sm:px-10 py-4 lg:py-5 text-xs sm:text-sm tracking-[0.15em] uppercase font-semibold transition-all duration-300 hover:bg-background/90 active:scale-[0.97] shadow-2xl"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {s.primary.label}
                <ArrowRight size={16} />
              </Link>
              {s.secondary && (
                <Link
                  to={s.secondary.to}
                  className="text-sm tracking-[0.15em] uppercase text-background/70 hover:text-background border-b border-background/30 hover:border-background pb-1 transition-colors"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {s.secondary.label}
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Artist tabs + progress */}
        <div className="absolute left-6 right-6 sm:left-12 sm:right-12 lg:left-16 lg:right-16 xl:left-24 xl:right-24 bottom-6 sm:bottom-10">
          <div className="flex gap-1 mb-3">
            {slides.map((sl, i) => (
              <button
                key={sl.key}
                onClick={() => go(i)}
                aria-label={`Show ${sl.tab}`}
                aria-current={i === index}
                className="relative h-[3px] flex-1 bg-background/15 overflow-hidden"
              >
                {i === index && (
                  <motion.span
                    key={`${sl.key}-${paused}`}
                    className="absolute inset-y-0 left-0"
                    style={{ backgroundColor: "hsl(var(--brand-green-light))" }}
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: paused ? 0 : DURATION / 1000, ease: "linear" }}
                  />
                )}
                {i < index && <span className="absolute inset-0 bg-background/40" />}
              </button>
            ))}
          </div>
          <div className="hidden md:flex flex-wrap gap-x-4 gap-y-1">
            {slides.map((sl, i) => (
              <button
                key={sl.key}
                onClick={() => go(i)}
                className={`text-[11px] tracking-[0.18em] uppercase transition-colors ${i === index ? "text-background" : "text-background/35 hover:text-background/70"}`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {sl.tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Image panel */}
      <div className="relative h-[50%] sm:h-[52%] shrink-0 lg:h-auto order-1 lg:order-2 overflow-hidden bg-black">
        <AnimatePresence initial={false}>
          <motion.img
            key={s.key}
            src={s.image}
            alt={s.alt}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.9 }, scale: { duration: DURATION / 1000 + 1, ease: "linear" } }}
            loading={index === 0 ? "eager" : "lazy"}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/15 pointer-events-none" />
        {!isShop && (
          <span
            className="absolute bottom-3 left-4 lg:left-auto lg:bottom-4 lg:right-4 text-[10px] tracking-[0.25em] uppercase text-white/80 bg-black/40 px-3 py-1.5 backdrop-blur-sm"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Work by {s.title}
          </span>
        )}
      </div>
    </section>
  );
};

export default HeroSlider;
