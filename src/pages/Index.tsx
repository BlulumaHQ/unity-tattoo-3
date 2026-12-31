import { Link } from "react-router-dom";
import { useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, ArrowRight, MapPin, Phone } from "lucide-react";
import { artists } from "@/data/artists";
import HeroSlider from "@/components/HeroSlider";
import { HOME_FAQ } from "@/data/faq";

const allRecentWorkImages = [
  "/images/portfolio/tattoo-snake-bg-vancouver.webp",
  "/images/portfolio/tattoo-moon-woman-vancouver.webp",
  "/images/portfolio/tattoo-frog-samurai-vancouver.webp",
  "/images/portfolio/tattoo-eagle-snake-vancouver.webp",
  "/images/portfolio/tattoo-robot-helmet-vancouver.webp",
  "/images/portfolio/tattoo-strawberry-heart-vancouver.webp",
  "/images/portfolio/tattoo-cat-portrait-vancouver.webp",
  "/images/portfolio/tattoo-statue-realism-vancouver.webp",
  "/images/portfolio/tattoo-dotwork-mandala-vancouver.webp",
  "/images/portfolio/tattoo-fineline-botanical-vancouver.webp",
  "/images/portfolio/tattoo-fineline-portrait-vancouver.webp",
  "/images/portfolio/tattoo-japanese-dragon-vancouver.webp",
  "/images/portfolio/tattoo-neo-trad-skull-rose-vancouver.webp",
  "/images/portfolio/tattoo-trad-eagle-vancouver.webp",
  "/images/portfolio/tattoo-watercolor-bird-vancouver.webp",
  "/images/portfolio/tattoo-wolf-realism-vancouver.webp",
];

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Real Google reviews (verbatim excerpts), picked Dec 2026
const reviews = [
  { name: "HZ", artist: "Paige", rating: 5, text: "Had a great experience with Paige. Super nice, really attentive, and made the process of getting a big & kinda intense tattoo go way smoother than expected. The studio has a nice vibe and was easy to locate." },
  { name: "Kyle & Deb R.", artist: "Heather", rating: 5, text: "I came from Calgary to get a cover up tattoo by Heather and she is amazing!!! I can’t believe her talent!! The shop was very clean, lovely staff and love my tattoo!!" },
  { name: "Nick J.", artist: "Bronson", rating: 5, text: "Got my tattoo from Bronson, he was great to have a conversation with, very accommodating and did great and fast work! Very happy with my tattoo and absolutely problem-free in healing." },
  { name: "Pey", artist: "Atisha", rating: 5, text: "I’ve had 2 tattoos done by Atisha and both times were great experiences. She’s an incredible artist. The shop is clean, easy to find, and generally very casual which made for a less intimidating appointment." },
  { name: "Kajol G.", artist: "Brianne", rating: 5, text: "Beautiful chrysanthemum by Brianne! Came in the shop for a walk-in and left with a beautiful piece." },
  { name: "Fialka W.", artist: "", rating: 5, text: "I love the vibes, the artists, and just the way you guys as a whole are so nice to customers! Definitely has become the place I go to and highly recommend them to anyone trying to find tattoo artists!" },
];

const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=15793699894234337136";

const reveal = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const Index = () => {
  const recentWorkImages = useMemo(() => shuffleArray(allRecentWorkImages).slice(0, 8), []);

  useEffect(() => {
    const s = document.createElement("script");
    s.type = "module";
    s.src = "https://w.behold.so/widget.js";
    document.head.appendChild(s);
    return () => { s.remove(); };
  }, []);

  return (
    <>
      {/* ═══════════════════════════════════════════
          SECTION 1 — HERO
      ═══════════════════════════════════════════ */}
      <HeroSlider />

      {/* ═══════════════════════════════════════════
          SECTION 2 — TRUST BAR
      ═══════════════════════════════════════════ */}
      <section className="bg-muted border-y border-border overflow-hidden">
        <div className="container mx-auto px-4 py-10 md:py-14">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 space-y-2"
          >
            <p
              className="text-sm tracking-wide text-muted-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <span className="text-foreground font-semibold">4.8 ★★★★★</span> · 130 Google reviews
            </p>
            <span
              className="text-xs tracking-[0.15em] uppercase text-muted-foreground block"
              style={{ fontFamily: "var(--font-body)" }}
            >
              What People Say — Reviews from Google
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {reviews.map((review, i) => (
              <motion.blockquote
                key={i}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="bg-background border border-border p-6 md:p-7 flex flex-col"
              >
                <span className="text-sm mb-3" style={{ color: "hsl(var(--brand-green))" }} aria-label="5 stars">★★★★★</span>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  “{review.text}”
                </p>
                <div className="flex items-center justify-between gap-2 pt-4 border-t border-border">
                  <cite
                    className="text-xs font-semibold tracking-wider uppercase not-italic"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {review.name}
                  </cite>
                  {review.artist && (
                    <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
                      Tattoo by {review.artist}
                    </span>
                  )}
                </div>
              </motion.blockquote>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-semibold border-b border-foreground/40 hover:border-foreground pb-1 transition-colors"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Read all reviews on Google <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* INLINE CTA BANNER */}
      <motion.section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="bg-foreground text-background py-6"
      >
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <p
            className="text-sm tracking-wide text-background/70"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Ready to get started?
          </p>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-3 text-xs tracking-[0.15em] uppercase font-semibold transition-all duration-300 hover:bg-background/90 active:scale-[0.97]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Book Now <ArrowRight size={14} />
          </Link>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════
          SECTION 3 — ARTISTS
      ═══════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="section-heading mb-4"
          >
            Our Artists
          </motion.h2>
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center text-muted-foreground mb-16 max-w-xl mx-auto"
          >
            Meet the talented team behind Unity Tattoo. Each artist brings their own unique style and expertise.
          </motion.p>

          <div className="space-y-2">
            {artists.map((artist, index) => (
              <motion.div
                key={artist.slug}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.05 }}
              >
                <div
                  className={`group grid grid-cols-1 md:grid-cols-2 min-h-[280px] md:min-h-[340px] overflow-hidden bg-muted hover:bg-muted/80 transition-colors duration-300 ${
                    index % 2 === 1 ? "md:direction-rtl" : ""
                  }`}
                >
                  {/* Image */}
                  <Link
                    to={`/artists/${artist.slug}`}
                    className={`relative overflow-hidden block ${index % 2 === 1 ? "md:order-2" : ""}`}
                  >
                    <div className="aspect-[7/5]">
                      <img
                        src={artist.image}
                        alt={`${artist.name}, tattoo artist at Unity Tattoo in Vancouver`}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-500" />
                  </Link>

                  {/* Info */}
                  <div
                    className={`flex flex-col justify-center px-8 md:px-12 py-8 ${
                      index % 2 === 1 ? "md:order-1 md:text-right md:items-end" : "md:items-start"
                    }`}
                    style={{ direction: "ltr" }}
                  >
                    <span
                      className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {artist.specialty}
                    </span>
                    <span
                      className="text-2xl md:text-3xl lg:text-4xl mb-4"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {artist.name}
                    </span>
                    <div className={`flex flex-wrap gap-4 ${index % 2 === 1 ? "md:justify-end" : ""}`}>
                      <Link
                        to={`/artists/${artist.slug}`}
                        className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-medium text-muted-foreground hover:text-foreground transition-colors"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        View Portfolio <ArrowRight size={12} />
                      </Link>
                      <Link
                        to={`/book?artist=${artist.slug}`}
                        className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold px-4 py-2 transition-colors text-white rounded-sm"
                        style={{ backgroundColor: "hsl(var(--brand-green))", fontFamily: "var(--font-body)" }}
                      >
                        Book {artist.name.split(" ")[0]}
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mt-16"
          >
            <Link to="/book" className="cta-button">
              Book an Appointment
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 4 — RECENT WORK
      ═══════════════════════════════════════════ */}
      <section className="relative bg-foreground text-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="section-heading text-background mb-12"
          >
            Recent Work
          </motion.h2>
          {/* @ts-ignore */}
          <behold-widget feed-id="oylmq7Tzm6IOgpNMzz56"></behold-widget>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 5 — THE SHOP
      ═══════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            <div className="lg:col-span-3">
              <motion.h2
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-5xl font-normal mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                The Shop
              </motion.h2>
              <motion.p
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-muted-foreground leading-relaxed"
              >
                Located on Vancouver's iconic Commercial Drive, Unity Tattoo has been a cornerstone of East Van's creative community since 2011. Our collective of 9 talented artists brings together decades of experience across every tattoo style — from fine line realism to bold neo-traditional.
              </motion.p>
            </div>
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="lg:col-span-2 flex flex-col gap-4 items-start"
            >
              <Link
                to="/book"
                className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm tracking-[0.15em] uppercase font-semibold transition-all duration-300 hover:bg-foreground/90 active:scale-[0.97] w-full justify-center"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Book an Appointment <ArrowRight size={16} />
              </Link>
              <Link
                to="/the-shop"
                className="cta-button w-full text-center"
              >
                Explore the Shop
              </Link>
              <div className="flex items-center gap-2 text-muted-foreground mt-2">
                <Phone size={14} />
                <span className="text-sm" style={{ fontFamily: "var(--font-body)" }}>604-423-3343</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 5B — FAQ
      ═══════════════════════════════════════════ */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="section-heading mb-10">Frequently Asked Questions</h2>
          <div className="divide-y divide-border border-y border-border">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-lg" style={{ fontFamily: "var(--font-heading)" }}>
                  {f.q}
                  <span aria-hidden="true" className="text-muted-foreground transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{f.a}</p>
                {f.link && (
                  <Link to={f.link.href} className="mt-2 inline-block text-sm underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                    {f.link.label} →
                  </Link>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 6 — LOCATION + FINAL CTA
      ═══════════════════════════════════════════ */}
      <section className="bg-muted">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="relative min-h-[350px] lg:min-h-0 overflow-hidden"
          >
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.123!2d-123.0695!3d49.2715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548671854e0ee703%3A0x7fbc48cb507cb03c!2s1395+Commercial+Dr%2C+Vancouver%2C+BC+V5L+3X5%2C+Canada!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px", filter: "grayscale(1) contrast(1.05) brightness(0.95)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Unity Tattoo Location"
            />
            {/* Brand colour wash over the map */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundColor: "hsl(var(--brand-green))", mixBlendMode: "color", opacity: 0.85 }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundColor: "hsl(var(--brand-green))", mixBlendMode: "multiply", opacity: 0.18 }}
            />
          </motion.div>

          <div className="bg-foreground text-background flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-0">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-3xl md:text-4xl lg:text-5xl mb-4 leading-[1.05]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Ready to Get Inked?
              </h2>
              <p
                className="text-background/60 mb-8 leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Book your appointment today and let our talented artists bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-3 bg-background text-foreground px-10 py-4 text-sm tracking-[0.15em] uppercase font-semibold transition-all duration-300 hover:bg-background/90 active:scale-[0.97]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Book an Appointment
                  <ArrowRight size={16} />
                </Link>
              </div>
              <p
                className="text-background/40 text-sm mt-8 flex items-center gap-2"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MapPin size={14} />
                1395 Commercial Drive &nbsp;·&nbsp; Vancouver, BC V5L 3X6
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
