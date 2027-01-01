import { Link } from "react-router-dom";
import { Instagram, Facebook, FileSignature, ArrowUpRight } from "lucide-react";

const ThreadsIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.432 1.784 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.17.408-2.22 1.33-2.96.812-.65 1.904-1.016 3.084-1.098.859-.06 1.683-.019 2.478.091-.09-.525-.27-.98-.534-1.354-.428-.604-1.1-.92-1.996-.94h-.077c-.648 0-1.586.178-2.218 1.024l-1.7-1.132C8.835 5.565 10.273 5 11.84 5h.1c1.6.042 2.832.616 3.66 1.705.576.756.965 1.715 1.158 2.848.659.14 1.272.336 1.834.59 1.128.512 2.04 1.282 2.637 2.248.776 1.256 1.035 2.855.749 4.63-.395 2.454-1.565 4.39-3.475 5.753C16.77 23.593 14.673 24.014 12.186 24zm2.28-9.73c-1.372-.166-3.407-.242-4.378.52-.509.4-.739.935-.71 1.59.046.944.803 1.878 2.5 1.878.077 0 .156-.003.236-.008 1.07-.058 1.896-.462 2.454-1.198.395-.52.65-1.235.788-2.148-.297-.118-.593-.373-.89-.634z"/>
  </svg>
);

const artists = [
  ["Heather Drew", "heather-drew"], ["Paige McGrath", "paige-mcgrath"], ["Bronson Ramos", "bronson-ramos"], ["Jesse Kvarnstrom", "jesse-kvarnstrom"],
  ["Soodie Yang", "soodie-yang"], ["Brianne Thorne", "brianne-thorne"], ["Atisha Rainey", "atisha-rainey"], ["Seth Zuiev", "seth-zuiev"], ["Jordyn Bishop", "jordyn-bishop"],
];

const links = [
  { label: "Home", path: "/" },
  { label: "The Shop", path: "/the-shop" },
  { label: "Aftercare", path: "/aftercare" },
  { label: "Gift Cards", path: "/gift-card" },
  { label: "Fine Line Tattoos", path: "/fine-line-tattoo-vancouver" },
  { label: "Contact", path: "/contact" },
];

const label = "text-[10px] tracking-[0.3em] uppercase mb-5 block";
const teal = "hsl(var(--brand-green-light))";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: "hsl(0 0% 5%)", color: "hsl(0 0% 95%)" }}>
      {/* Statement + CTA */}
      <div className="container mx-auto px-6 pt-20 md:pt-28 pb-14 md:pb-20 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="max-w-3xl">
            <span className={label} style={{ color: teal, fontFamily: "var(--font-body)" }}>Commercial Drive · Since 2011</span>
            <p className="text-4xl sm:text-5xl md:text-6xl leading-[1] text-white" style={{ fontFamily: "var(--font-heading)" }}>
              Nine artists. Every style.<br className="hidden sm:block" />{" "}
              <span className="italic" style={{ color: teal }}>One</span> shop on the Drive.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/book"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.15em] uppercase font-semibold text-white transition-all duration-300 hover:brightness-110 active:scale-[0.97]"
              style={{ backgroundColor: "hsl(var(--brand-green))", fontFamily: "var(--font-body)" }}
            >
              Book a Tattoo <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/waiver"
              className="inline-flex items-center gap-2 px-6 py-4 text-sm tracking-[0.15em] uppercase border border-white/25 text-white/80 hover:text-white hover:border-white transition-colors"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <FileSignature size={15} /> Waiver
            </Link>
          </div>
        </div>
      </div>

      {/* Columns */}
      <div className="container mx-auto px-6 py-14 grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
        <div className="col-span-2 lg:col-span-4">
          <span className={label} style={{ color: teal, fontFamily: "var(--font-body)" }}>Visit</span>
          <a
            href="https://www.google.com/maps?cid=15793699894234337136"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-lg text-white/90 hover:text-white leading-snug mb-4"
          >
            1395 Commercial Drive<br />Vancouver, BC V5L 3X6
          </a>
          <a href="tel:6044233343" className="block text-sm text-white/50 hover:text-white transition-colors mb-1">604-423-3343</a>
          <a href="mailto:unitytattoo@gmail.com" className="block text-sm text-white/50 hover:text-white transition-colors">unitytattoo@gmail.com</a>
        </div>

        <div className="lg:col-span-2">
          <span className={label} style={{ color: teal, fontFamily: "var(--font-body)" }}>Explore</span>
          <div className="flex flex-col gap-2.5">
            {links.map((l) => (
              <Link key={l.path} to={l.path} className="text-sm text-white/50 hover:text-white transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>

        <div className="col-span-2 lg:col-span-4 order-last lg:order-none">
          <span className={label} style={{ color: teal, fontFamily: "var(--font-body)" }}>The Artists</span>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {artists.map(([name, slug]) => (
              <Link key={slug} to={`/artists/${slug}`} className="group text-sm text-white/50 hover:text-white transition-colors whitespace-nowrap">
                <span className="inline-block w-0 group-hover:w-3 overflow-hidden transition-all align-middle" style={{ color: teal }}>—</span>
                {name}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <span className={label} style={{ color: teal, fontFamily: "var(--font-body)" }}>Follow</span>
          <div className="flex flex-col gap-2.5">
            <a href="https://www.instagram.com/unity_tattoo/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"><Instagram size={15} /> Instagram</a>
            <a href="https://www.facebook.com/unitytattoo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"><Facebook size={15} /> Facebook</a>
            <a href="https://www.threads.com/@unitytattoovancouver" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"><ThreadsIcon size={14} /> Threads</a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="select-none pointer-events-none px-4 -mb-[0.18em]">
        <p
          className="text-center leading-none uppercase whitespace-nowrap"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(6rem, 33vw, 34rem)",
            color: "transparent",
            WebkitTextStroke: "1px hsl(0 0% 100% / 0.12)",
            letterSpacing: "0.04em",
          }}
        >
          Unity
        </p>
      </div>

      <div className="relative border-t border-white/10 py-4 bg-[hsl(0_0%_5%)]">
        <p className="text-center text-[11px] text-white/30 tracking-wide">
          © {new Date().getFullYear()} Unity Tattoo | Web Design by{" "}
          <a href="https://sonykundesign.com" target="_blank" rel="nofollow noopener noreferrer" className="hover:text-white/60 transition-colors">Sonykun Design</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
