// Home page FAQ — shown on the page (Index.tsx) and prerendered with FAQPage schema.
// Only facts already stated elsewhere on the site. Keep free of "@/..." imports (used by scripts/prerenderPlugin.ts).
export const HOME_FAQ: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: "Where is Unity Tattoo in Vancouver?",
    a: "Unity Tattoo is at 1395 Commercial Drive in East Vancouver, BC, and has been tattooing on the Drive since 2011. You can call the shop at 604-423-3343.",
    link: { href: "/the-shop", label: "See the shop on Commercial Drive" },
  },
  {
    q: "What tattoo styles do Unity Tattoo's artists do?",
    a: "Unity Tattoo's 9 artists cover fine line, realism, neo-traditional, traditional and custom designs. Each artist's page shows their specialty and recent work.",
    link: { href: "/fine-line-tattoo-vancouver", label: "Fine line tattoos at Unity Tattoo" },
  },
  {
    q: "How do I book a tattoo at Unity Tattoo?",
    a: "Send a booking request on the Unity Tattoo website with your idea and reference photos. It takes less than a minute, and the shop replies within 2 business days.",
    link: { href: "/book", label: "Book a tattoo appointment" },
  },
  {
    q: "Does Unity Tattoo sell gift cards?",
    a: "Yes. Unity Tattoo gift cards come in $50, $100, $150 and $200 amounts and can be used toward any tattoo service at the shop on Commercial Drive.",
    link: { href: "/gift-card", label: "Buy a tattoo gift card" },
  },
  {
    q: "How do I take care of a new tattoo?",
    a: "Follow the aftercare instructions on the Unity Tattoo website. Aftercare may vary depending on the artist, so email unitytattoo@gmail.com if you have any questions.",
    link: { href: "/aftercare", label: "Tattoo aftercare instructions" },
  },
];
