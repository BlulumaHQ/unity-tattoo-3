import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FINE_LINE_ARTISTS, FINE_LINE_FAQ, FINE_LINE_INTRO, FINE_LINE_WORK } from "@/data/fineLine";

const fade = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

const FineLine = () => {
  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/portfolio/fine-line-tattoo-vancouver-jesse-04-lemon-coffee-branch.webp')" }}
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="block text-[11px] tracking-[0.3em] uppercase text-white/70 mb-5"
          >
            Commercial Drive · Vancouver
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-white leading-tight"
          >
            Fine Line Tattoos in Vancouver
          </motion.h1>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div {...fade} className="space-y-6 text-center">
            {FINE_LINE_INTRO.map((p) => (
              <p key={p} className="text-muted-foreground leading-relaxed">{p}</p>
            ))}
            <div className="pt-4">
              <Link to="/book" className="cta-button text-sm">Book a Fine Line Tattoo</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <motion.h2 {...fade} className="section-heading mb-14">Recent Fine Line Work</motion.h2>
          <div className="columns-2 lg:columns-3 gap-2 [&>*]:mb-2">
            {FINE_LINE_WORK.map((w, i) => (
              <motion.figure
                key={w.src}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="break-inside-avoid overflow-hidden relative group"
              >
                <img src={w.src} alt={w.alt} loading="lazy" className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]" />
                <figcaption className="absolute left-0 bottom-0 px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase bg-black/60 text-white/85">
                  {w.artist === "soodie-yang" ? "Soodie Yang" : "Jesse Kvarnstrom"}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.h2 {...fade} className="section-heading mb-14">Fine Line Artists at Unity</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FINE_LINE_ARTISTS.map((a) => (
              <motion.div key={a.slug} {...fade} className="border border-border p-8 flex flex-col">
                <h3 className="text-2xl font-serif mb-3">{a.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{a.text}</p>
                <div className="flex flex-wrap gap-5 text-sm">
                  <Link to={`/artists/${a.slug}`} className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-70">
                    See {a.name.split(" ")[0]}'s work
                  </Link>
                  <Link to={`/book?artist=${a.slug}`} className="inline-flex items-center gap-1.5 font-semibold hover:opacity-70">
                    Book with {a.name.split(" ")[0]} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.h2 {...fade} className="section-heading mb-12">Fine Line Tattoo Questions</motion.h2>
          <div className="divide-y divide-border">
            {FINE_LINE_FAQ.map((f) => (
              <motion.div key={f.q} {...fade} className="py-6">
                <h3 className="text-lg font-serif mb-2">{f.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.a}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-10">
            More healing tips on our <Link to="/aftercare" className="underline underline-offset-4 hover:text-foreground">aftercare page</Link>.
          </p>
        </div>
      </section>
    </>
  );
};

export default FineLine;
