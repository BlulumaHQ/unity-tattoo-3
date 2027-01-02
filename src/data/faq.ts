// Home page FAQ — shown on the page (Index.tsx) and prerendered with FAQPage schema.
// Only facts stated elsewhere on the site or confirmed by the shop (Yu-Wei, Jan 1 2027). Keep free of "@/..." imports (used by scripts/prerenderPlugin.ts).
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
    q: "How much does a tattoo cost at Unity Tattoo?",
    a: "The shop minimum is $100 to $120, depending on the artist. The hourly rate is $200. Tattoos are priced by the hour or by the piece, depending on the design. Consultations are free.",
    link: { href: "/book", label: "Send us your tattoo idea" },
  },
  {
    q: "Do I need to pay a deposit?",
    a: "Yes. The deposit is usually $60, and some artists may charge more for a larger tattoo. Your deposit comes off the final cost of the tattoo.",
  },
  {
    q: "Does Unity Tattoo take walk-ins?",
    a: "Yes, at set times that change every week. The walk-in schedule is posted on Instagram each week, usually on Sunday evening. Outside those times the shop is by appointment only. You can also call 604-423-3343 before you come in.",
  },
  {
    q: "When will I see my tattoo design?",
    a: "It depends on the artist and the design, so there is no set timing. Ask your artist when you book.",
  },
  {
    q: "How should I prepare for my tattoo appointment?",
    a: "Don't drink alcohol the night before or on the day of your appointment. Eat something beforehand, but don't get too full. Wear clothes that make it easy to reach the area being tattooed.",
  },
  {
    q: "Does Unity Tattoo sell gift cards?",
    a: "Yes. Unity Tattoo gift cards come in $50, $100, $150 and $200 amounts and can be used toward any tattoo service at the shop on Commercial Drive.",
    link: { href: "/gift-card", label: "See our gift cards" },
  },
  {
    q: "How do I take care of a new tattoo?",
    a: "Follow the aftercare instructions on the Unity Tattoo website. Aftercare may vary depending on the artist, so email unitytattoo@gmail.com if you have any questions.",
    link: { href: "/aftercare", label: "Tattoo aftercare instructions" },
  },
];
