// Per-route <title>/description for indexable pages.
// Used at build time by scripts/prerenderPlugin.ts (static HTML per route) and at
// runtime by RouteHead, so both stay in sync. Keep free of "@/..." imports.
import { artists } from "../data/artists";
import { AFTERCARE_STEPS, AFTERCARE_TIPS } from "../data/aftercare";
import { FINE_LINE_ARTISTS, FINE_LINE_FAQ, FINE_LINE_INTRO, FINE_LINE_PATH } from "../data/fineLine";

export const SITE = "https://unity-tattoo.com";

export const SHOP = {
  name: "Unity Tattoo",
  street: "1395 Commercial Drive",
  city: "Vancouver",
  region: "BC",
  postalCode: "V5L 3X6",
  country: "CA",
  phone: "604-423-3343",
  email: "unitytattoo@gmail.com",
  instagram: "https://www.instagram.com/unity_tattoo",
  facebook: "https://www.facebook.com/unitytattoo",
  yelp: "https://www.yelp.ca/biz/unity-tattoo-vancouver-4",
  threads: "https://www.threads.com/@unitytattoovancouver",
  since: 2011,
};

export type RouteMeta = {
  title: string;
  description: string;
  h1: string;
  /** Intro paragraph(s) for the prerendered HTML. */
  body: string | string[];
  /** Extra prerendered sections (real on-page content) so crawlers see the full page without JS. */
  sections?: { heading: string; items: string[]; list?: "ul" | "ol" }[];
  /** Artist Instagram handle (prerendered as a link). */
  instagram?: string;
  /** Prerendered call-to-action link. */
  cta?: { href: string; label: string };
};

const artistName = (name: string) => name.replace(/\s*\(.*\)\s*$/, "");

export const SEO_ROUTES: Record<string, RouteMeta> = {
  "/": {
    title: "Unity Tattoo | Vancouver Tattoo Shop on Commercial Drive",
    description:
      "Vancouver tattoo shop at 1395 Commercial Drive since 2011. 9 artists: fine line, realism, neo-traditional, custom. Book online, gift cards, aftercare.",
    h1: "Unity Tattoo — Tattooing Vancouver Since 2011",
    body: "Located on Vancouver's iconic Commercial Drive, Unity Tattoo has been a cornerstone of East Van's creative community since 2011. Our collective of 9 talented artists brings together decades of experience across every tattoo style — from fine line realism to bold neo-traditional.",
  },
  "/the-shop": {
    title: "The Shop | Unity Tattoo, Commercial Drive Vancouver",
    description:
      "Inside Unity Tattoo, 1395 Commercial Drive, Vancouver BC V5L 3X6: 9 tattoo artists, custom designs, premium inks and strict sterilization standards.",
    h1: "The Shop on Commercial Drive",
    body: [
      "Unity Tattoo is a premier tattoo shop located in the heart of Vancouver's vibrant Commercial Drive neighborhood. Our collective brings together some of the most talented tattoo artists in British Columbia, each with their own distinct style and artistic vision.",
      "We believe that every tattoo tells a story. Our artists work closely with each client to understand their vision and create custom designs that are deeply personal and artistically exceptional. Whether you're looking for fine line work, traditional designs, realism, or something entirely unique, our team has the skill and creativity to bring your ideas to life.",
      "Our shop maintains the highest standards of cleanliness and safety. We use only premium inks and equipment, and our artists follow strict sterilization protocols to ensure a safe and comfortable experience for every client.",
    ],
    sections: [
      { heading: "Location", items: ["1395 Commercial Drive, Vancouver, BC V5L 3X6, Canada"] },
      { heading: "Contact", items: ["604-423-3343 · unitytattoo@gmail.com"] },
    ],
    cta: { href: "/book", label: "Make an Appointment" },
  },
  "/aftercare": {
    title: "Tattoo Aftercare Instructions | Unity Tattoo Vancouver",
    description:
      "Tattoo aftercare from Unity Tattoo in Vancouver: how to clean your new tattoo, what to expect while it heals and tips so it heals bright and clean.",
    h1: "Tattoo Aftercare",
    body: "Aftercare instructions and important tips for healing your new tattoo from Unity Tattoo in Vancouver. Aftercare may vary depending on the artist. Please email the shop at unitytattoo@gmail.com if you have any questions.",
    sections: [
      { heading: "Aftercare Steps", list: "ol", items: AFTERCARE_STEPS },
      { heading: "Important Tips", items: AFTERCARE_TIPS },
    ],
  },
  "/contact": {
    title: "Contact Unity Tattoo | 1395 Commercial Drive, Vancouver",
    description:
      "Contact Unity Tattoo, tattoo shop at 1395 Commercial Drive, Vancouver, BC V5L 3X6. Call 604-423-3343, email unitytattoo@gmail.com or send a message.",
    h1: "Contact Unity Tattoo",
    body: [
      "Have a question? We'd love to hear from you. Send us a message, call the shop or drop by Unity Tattoo on Commercial Drive in Vancouver.",
      "Unity Tattoo, 1395 Commercial Drive, Vancouver, BC V5L 3X6. Phone 604-423-3343. Email unitytattoo@gmail.com.",
      "Ready to get tattooed? Use our booking request form to tell us about your idea and choose your preferred artist.",
    ],
    cta: { href: "/book", label: "Request a Tattoo Booking" },
  },
  "/book": {
    title: "Book a Tattoo Appointment | Unity Tattoo Vancouver",
    description:
      "Request your tattoo booking at Unity Tattoo in Vancouver. Share your idea and reference photos in under a minute — we reply within 2 business days.",
    h1: "Request Your Tattoo Booking",
    body: "Tell us about your tattoo idea and upload reference photos. It takes less than a minute, and we'll get back to you within 2 business days.",
    sections: [
      {
        heading: "How Booking Works",
        list: "ol",
        items: [
          "Contact: let us know how to reach you.",
          "Tattoo details: tell us about your tattoo, whether it is a cover-up, colour or black & grey, and include size, placement, style and any inspiration. Upload up to 3 reference images to help us understand your vision.",
          "Preferences: choose your preferred artist(s) and time of day, add any inquiries or comments, and submit your request.",
        ],
      },
      {
        heading: "Choose Your Artist",
        items: artists.map((a) => `${artistName(a.name)} — ${a.specialty}`),
      },
    ],
  },
  "/gift-card": {
    title: "Tattoo Gift Cards | Unity Tattoo Vancouver",
    description:
      "Give the art of ink. Unity Tattoo gift cards are the perfect gift for someone ready for their next tattoo on Vancouver's Commercial Drive.",
    h1: "Unity Tattoo Gift Cards",
    body: "Gift the art of ink — the perfect gift for someone ready for their next tattoo. Unity Tattoo gift cards are available in $50, $100, $150 and $200 amounts and can be used toward any tattoo service at our shop on Commercial Drive in Vancouver.",
    sections: [
      {
        heading: "Gift Card Terms",
        items: [
          "Gift cards are non-refundable once purchased",
          "Valid for 12 months from the date of purchase",
          "Cannot be redeemed for cash",
          "Cannot be combined with any other offers or discounts",
          "Lost or stolen gift cards cannot be replaced",
          "Redeemable in-shop at Unity Tattoo only (1395 Commercial Drive, Vancouver, BC)",
          "Gift cards may be used toward any tattoo service",
        ],
      },
    ],
  },
  [FINE_LINE_PATH]: {
    title: "Fine Line Tattoos Vancouver | Unity Tattoo, Commercial Drive",
    description:
      "Fine line tattoos in Vancouver by Soodie Yang and Jesse Kvarnstrom at Unity Tattoo on Commercial Drive. Custom botanicals, figures and small designs.",
    h1: "Fine Line Tattoos in Vancouver",
    body: FINE_LINE_INTRO,
    sections: [
      { heading: "Fine Line Artists at Unity", items: FINE_LINE_ARTISTS.map((a) => `${a.name}: ${a.text}`) },
      { heading: "Fine Line Tattoo Questions", items: FINE_LINE_FAQ.map((f) => `${f.q} ${f.a}`) },
    ],
    cta: { href: "/book", label: "Book a Fine Line Tattoo" },
  },
  ...Object.fromEntries(
    artists.map((a) => [
      `/artists/${a.slug}`,
      {
        title: `${artistName(a.name)} — ${a.specialty} Tattoo Artist | Unity Tattoo`,
        description: a.metaDescription,
        h1: `${a.name} — ${a.specialty}`,
        body: a.bio,
        cta: { href: `/book?artist=${a.slug}`, label: `Book with ${artistName(a.name).split(" ")[0]}` },
        ...(a.instagram ? { instagram: a.instagram } : {}),
      },
    ]),
  ),
};

/** Private or utility pages: keep out of search results. */
export const NOINDEX = new Set(["/waiver"]);
