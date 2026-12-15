// Fine line tattoo landing page (/fine-line-tattoo-vancouver).
// Shared by the page and scripts/prerenderPlugin.ts — keep free of "@/..." imports.

export const FINE_LINE_PATH = "/fine-line-tattoo-vancouver";

export type FineLineWork = { src: string; alt: string; artist: "soodie-yang" | "jesse-kvarnstrom" };

const P = "/images/portfolio/fine-line-tattoo-vancouver-";

export const FINE_LINE_WORK: FineLineWork[] = [
  { artist: "soodie-yang", src: `${P}soodie-01-moth-wing-figure.webp`, alt: "Fine line tattoo of a figure with moth wings on the upper arm by Soodie Yang, Unity Tattoo Vancouver" },
  { artist: "jesse-kvarnstrom", src: `${P}jesse-01-dagger-flowers.webp`, alt: "Fine line dagger and flowers tattoo on the forearm by Jesse Kvarnstrom, Unity Tattoo Vancouver" },
  { artist: "soodie-yang", src: `${P}soodie-03-atlas-golden-ratio.webp`, alt: "Fine line Atlas tattoo with golden ratio geometry on the thigh by Soodie Yang, Unity Tattoo Vancouver" },
  { artist: "jesse-kvarnstrom", src: `${P}jesse-02-wildflower-thigh.webp`, alt: "Fine line wildflower tattoo on the thigh by Jesse Kvarnstrom, Unity Tattoo Vancouver" },
  { artist: "soodie-yang", src: `${P}soodie-04-female-form-line.webp`, alt: "Single line female figure tattoo on the arm by Soodie Yang, Unity Tattoo Vancouver" },
  { artist: "jesse-kvarnstrom", src: `${P}jesse-04-lemon-coffee-branch.webp`, alt: "Fine line lemon and coffee branch tattoo on the forearm by Jesse Kvarnstrom, Unity Tattoo Vancouver" },
  { artist: "soodie-yang", src: `${P}soodie-05-goldfish-bag.webp`, alt: "Fine line goldfish in a bag tattoo on the arm by Soodie Yang, Unity Tattoo Vancouver" },
  { artist: "jesse-kvarnstrom", src: `${P}jesse-03-death-star-stars.webp`, alt: "Small fine line Death Star and stars tattoo on the shoulder by Jesse Kvarnstrom, Unity Tattoo Vancouver" },
  { artist: "soodie-yang", src: `${P}soodie-02-dragonfly-sketch-back.webp`, alt: "Sketch style line work dragonfly back tattoo by Soodie Yang, Unity Tattoo Vancouver" },
];

export const FINE_LINE_INTRO = [
  "Fine line tattoos use thin, precise needles to draw delicate outlines and soft detail: botanicals, small symbols, single line figures and illustrative pieces that look closer to a pen drawing than a bold traditional tattoo.",
  "At Unity Tattoo on Commercial Drive, Soodie Yang and Jesse Kvarnstrom both take fine line work. Every piece is drawn custom for you, sized and placed so the lines stay clean as the tattoo heals.",
];

export const FINE_LINE_ARTISTS = [
  {
    slug: "soodie-yang",
    name: "Soodie Yang",
    text: "Statue-inspired figures, single line bodies and geometric line work. Soodie also tattoos black and grey realism, so she can mix fine line with soft shading.",
  },
  {
    slug: "jesse-kvarnstrom",
    name: "Jesse Kvarnstrom",
    text: "Botanicals, flowers, daggers and small playful pieces with light stipple shading. A good fit for floral and nature designs on the arm or leg.",
  },
];

export const FINE_LINE_FAQ = [
  {
    q: "What is a fine line tattoo?",
    a: "A fine line tattoo is done with a small needle grouping to create thin, detailed lines. It suits delicate designs such as flowers, script, small symbols and illustrative figures.",
  },
  {
    q: "Do fine line tattoos fade or blur?",
    a: "All tattoos soften over the years, and very thin or tightly packed lines can spread. Your artist will suggest a size and placement that keeps the detail readable long term. Good aftercare and sun protection help the lines stay crisp.",
  },
  {
    q: "How long does a fine line tattoo take to heal?",
    a: "Most fine line tattoos stop flaking in about 2–3 weeks. Follow the Unity Tattoo aftercare steps: no soaking, and keep it covered from the sun until it has fully healed.",
  },
  {
    q: "How do I book a fine line tattoo in Vancouver?",
    a: "Send a booking request with your idea, size, placement and reference photos, and choose Soodie Yang or Jesse Kvarnstrom as your artist. The shop replies within 2 business days.",
  },
];
