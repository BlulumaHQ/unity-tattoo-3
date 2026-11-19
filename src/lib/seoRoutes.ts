// Per-route <title>/description for indexable pages.
// Used at build time by scripts/prerenderPlugin.ts (static HTML per route) and at
// runtime by RouteHead, so both stay in sync. Keep free of "@/..." imports.
import { artists } from "../data/artists";

export const SITE = "https://www.unity-tattoo.com";

export const SHOP = {
  name: "Unity Tattoo",
  street: "1395 Commercial Drive",
  city: "Vancouver",
  region: "BC",
  country: "CA",
  phone: "604-423-3343",
  email: "unitytattoo@gmail.com",
  instagram: "https://www.instagram.com/unity_tattoo",
  since: 2011,
};

export type RouteMeta = { title: string; description: string; h1: string; body: string };

const artistName = (name: string) => name.replace(/\s*\(.*\)\s*$/, "");

export const SEO_ROUTES: Record<string, RouteMeta> = {
  "/": {
    title: "Unity Tattoo | Vancouver Tattoo Shop on Commercial Drive",
    description:
      "Tattoo shop on Vancouver's Commercial Drive since 2011. 8 artists in fine line, realism, neo-traditional, traditional and custom designs. Book online.",
    h1: "Unity Tattoo — Tattooing Vancouver Since 2011",
    body: "Located on Vancouver's iconic Commercial Drive, Unity Tattoo has been a cornerstone of East Van's creative community since 2011. Our collective of 8 talented artists brings together decades of experience across every tattoo style — from fine line realism to bold neo-traditional.",
  },
  "/the-shop": {
    title: "The Shop | Unity Tattoo, Commercial Drive Vancouver",
    description:
      "Inside Unity Tattoo on Commercial Drive: custom designs, premium inks and strict sterilization standards for a safe, comfortable tattoo experience.",
    h1: "The Shop",
    body: "Unity Tattoo is a tattoo shop in the heart of Vancouver's Commercial Drive neighbourhood. Our artists work closely with each client to create custom designs, use only premium inks and equipment, and follow strict sterilization protocols.",
  },
  "/aftercare": {
    title: "Tattoo Aftercare Instructions | Unity Tattoo Vancouver",
    description:
      "How to care for your new tattoo from Unity Tattoo in Vancouver: cleaning, healing and important tips so your tattoo heals bright and clean.",
    h1: "Tattoo Aftercare",
    body: "Aftercare instructions and important tips for healing your new tattoo. Aftercare may vary depending on the artist — email the shop with any questions.",
  },
  "/contact": {
    title: "Contact Unity Tattoo | 1395 Commercial Drive, Vancouver",
    description:
      "Contact Unity Tattoo at 1395 Commercial Drive, Vancouver. Call 604-423-3343, email unitytattoo@gmail.com or send us a message.",
    h1: "Contact Unity Tattoo",
    body: "Unity Tattoo, 1395 Commercial Drive, Vancouver, BC. Phone 604-423-3343. Email unitytattoo@gmail.com.",
  },
  "/book": {
    title: "Book a Tattoo Appointment | Unity Tattoo Vancouver",
    description:
      "Request your tattoo booking at Unity Tattoo in Vancouver. Share your idea and reference photos in under a minute — we reply within 2 business days.",
    h1: "Request Your Tattoo Booking",
    body: "Tell us about your tattoo idea and upload reference photos. It takes less than a minute, and we'll get back to you within 2 business days.",
  },
  "/gift-card": {
    title: "Tattoo Gift Cards | Unity Tattoo Vancouver",
    description:
      "Give the art of ink. Unity Tattoo gift cards are the perfect gift for someone ready for their next tattoo on Vancouver's Commercial Drive.",
    h1: "Unity Tattoo Gift Cards",
    body: "Gift the art of ink — the perfect gift for someone ready for their next tattoo.",
  },
  ...Object.fromEntries(
    artists.map((a) => [
      `/artists/${a.slug}`,
      {
        title: `${artistName(a.name)} — ${a.specialty} Tattoo Artist | Unity Tattoo`,
        description: `${artistName(a.name)} specializes in ${a.specialty.toLowerCase()} tattoos at Unity Tattoo on Commercial Drive, Vancouver. See the portfolio and book.`,
        h1: `${a.name} — ${a.specialty}`,
        body: a.bio,
      },
    ]),
  ),
};

/** Private or utility pages: keep out of search results. */
export const NOINDEX = new Set(["/waiver"]);
