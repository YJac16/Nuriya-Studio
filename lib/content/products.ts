export type Product = {
  slug: string;
  name: string;
  summary: string;
  highlights: string[];
  status?: "live" | "coming-soon";
  url?: string;
};

export const liveGoOpsProduct = {
  name: "GoOps",
  tagline: "Transport & fleet operations platform — live at goops.co.za.",
  summary:
    "Multi-tenant operations software built for South African transport and shuttle teams. Run core trips, drivers, vehicles, compliance, fuel logging with receipt scanning, accident follow-up, maintenance and worth-keeping checks, invoicing, and CSV exports in one place.",
  url: "https://goops.co.za",
  caseStudyHref: "/portfolio/goops",
  image: {
    src: "/case-study-media/goops-desktop.jpg",
    alt: "GoOps Demo Transport operations dashboard",
  },
  imageDark: {
    src: "/case-study-media/goops-desktop-dark.jpg",
    alt: "GoOps Demo Transport operations dashboard in dark mode",
  },
  highlights: [
    "Core trips, drivers, vehicles & compliance",
    "Fuel logging with receipt scanner & accident follow-up",
    "Maintenance tracking, worth-keeping & CSV exports",
    "Invoicing built for multi-tenant transport teams",
  ],
} as const;

/** Upcoming products shown on /products (transport & fleet are live in GoOps). */
export const upcomingProducts: Product[] = [
  {
    slug: "booking-platform",
    name: "Booking Platform",
    summary: "Availability, confirmations, and customer management as a standalone product.",
    highlights: ["Availability calendar", "Automated confirmations", "Admin dashboard"],
    status: "coming-soon",
  },
  {
    slug: "invoice-platform",
    name: "Invoice Platform",
    summary: "Invoicing and cashflow tooling for service businesses.",
    highlights: ["Invoices & quotes", "Payment tracking", "Client records"],
    status: "coming-soon",
  },
  {
    slug: "productivity-apps",
    name: "Productivity Apps",
    summary: "Focused tools that remove repetitive admin from daily operations.",
    highlights: ["Lightweight apps", "Team workflows", "Integrations"],
    status: "coming-soon",
  },
];

/** Full slug registry kept so existing /products/[slug] routes remain valid. */
export const products: Product[] = [
  ...upcomingProducts,
  {
    slug: "transport-management",
    name: "Transport Management (Live in GoOps)",
    summary: "Transport operations are now live in GoOps at goops.co.za.",
    highlights: ["Core trips & dispatch", "Drivers & compliance", "Invoicing & CSV exports"],
    status: "live",
    url: "https://goops.co.za",
  },
  {
    slug: "fleet-management",
    name: "Fleet Management (Live in GoOps)",
    summary: "Fleet, fuel, maintenance, and incident tracking are now live in GoOps at goops.co.za.",
    highlights: ["Vehicles & compliance", "Fuel receipt scanner", "Maintenance & worth-keeping"],
    status: "live",
    url: "https://goops.co.za",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
