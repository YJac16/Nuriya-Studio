export type CaseStudyTheme = {
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  border: string;
  panel: string;
};

export type CaseStudyImage = {
  src: string;
  alt: string;
};

export type CaseStudyBuiltLabel = "Site" | "Booking" | "Ops";

export type CaseStudyAccess =
  | { type: "live"; url?: string; label?: string; note?: string }
  | { type: "private"; note: string };

export type CaseStudy = {
  slug: string;
  title: string;
  label: string;
  sector: string;
  location: string;
  problem: string;
  built: string;
  builtLabels: CaseStudyBuiltLabel[];
  result: string;
  access: CaseStudyAccess;
  stack?: string[];
  /** @deprecated Use imageMobile / imageDesktop */
  image?: CaseStudyImage;
  imageMobile?: CaseStudyImage;
  imageDesktop?: CaseStudyImage;
  /** Optional dark-mode captures, shown instead of the light shots when the site is in dark mode. */
  imageMobileDark?: CaseStudyImage;
  imageDesktopDark?: CaseStudyImage;
  /** Portrait mobile capture for the phone device frame on case study pages. */
  imagePhone?: CaseStudyImage;
  imagePhoneDark?: CaseStudyImage;
  theme: CaseStudyTheme;
};

/** Hardcoded production source for selected work. Not Sanity. */
export const caseStudies: CaseStudy[] = [
  {
    slug: "goops",
    title: "GoOps",
    label: "Operations platform",
    sector: "Transport · Fleet operations",
    location: "South Africa",
    problem:
      "Small transport teams run drivers, trips, compliance, fuel, maintenance, and invoices in spreadsheets.",
    built:
      "Multi-tenant fleet ops platform for core trips, drivers and vehicles, compliance, fuel logging with receipt scanning, accident follow-up, maintenance and worth-keeping, invoicing, and CSV exports.",
    builtLabels: ["Ops"],
    result:
      "Live at goops.co.za — transport teams dispatch trips, track maintenance and fuel costs, and issue invoices from one workspace.",
    access: { type: "live", url: "https://goops.co.za", label: "goops.co.za" },
    stack: ["Next.js", "Multi-tenant", "Fleet & Maintenance", "Invoicing", "CSV Exports"],
    imageMobile: {
      src: "/case-study-media/goops-mobile.jpg",
      alt: "GoOps Demo Transport operations dashboard on mobile",
    },
    imageDesktop: {
      src: "/case-study-media/goops-desktop.jpg",
      alt: "GoOps Demo Transport operations dashboard on desktop",
    },
    imageMobileDark: {
      src: "/case-study-media/goops-mobile-dark.jpg",
      alt: "GoOps Demo Transport operations dashboard in dark mode on mobile",
    },
    imageDesktopDark: {
      src: "/case-study-media/goops-desktop-dark.jpg",
      alt: "GoOps Demo Transport operations dashboard in dark mode on desktop",
    },
    imagePhone: {
      src: "/case-study-media/goops-phone.jpg",
      alt: "GoOps Demo Transport operations dashboard on a phone",
    },
    imagePhoneDark: {
      src: "/case-study-media/goops-phone-dark.jpg",
      alt: "GoOps Demo Transport operations dashboard in dark mode on a phone",
    },
    theme: {
      background: "#0b0f17",
      foreground: "#f3f4f6",
      muted: "#b6c0cf",
      accent: "#60a5fa",
      border: "#1f2937",
      panel: "#111827",
    },
  },
  {
    slug: "fouza-physiotherapy",
    title: "Fouza Physiotherapy",
    label: "Booking",
    sector: "Healthcare · Physiotherapy",
    location: "Cape Town, South Africa",
    problem: "A Cape Town clinic needed patients to book on their own site.",
    built: "Live site with native booking, patient and admin workflows, and invoices.",
    builtLabels: ["Site", "Booking"],
    result:
      "Patients browse services and request appointments directly online, reducing manual back-and-forth for the clinic.",
    access: {
      type: "live",
      url: "https://fouzaphysiotherapy.co.za",
      label: "fouzaphysiotherapy.co.za",
    },
    stack: ["Next.js", "Booking", "Admin"],
    imageMobile: {
      src: "/case-study-media/fouza-physiotherapy-mobile.jpg",
      alt: "Fouza Physiotherapy public homepage and booking entry on mobile",
    },
    imageDesktop: {
      src: "/case-study-media/fouza-physiotherapy-desktop.jpg",
      alt: "Fouza Physiotherapy public homepage and booking entry on desktop",
    },
    imagePhone: {
      src: "/case-study-media/fouza-physiotherapy-phone.jpg",
      alt: "Fouza Physiotherapy public homepage and booking entry on a phone",
    },
    theme: {
      background: "#f7fbfc",
      foreground: "#2d2f31",
      muted: "#4d5558",
      accent: "#1f6e78",
      border: "#b9dce0",
      panel: "#e6f4f6",
    },
  },
  {
    slug: "move-in-africa",
    title: "Move in Africa",
    label: "Tours / ops site",
    sector: "Transport · Tourism",
    location: "Western Cape, South Africa",
    problem: "A Cape transport operator needed fleet and experiences on the web, not a PDF.",
    built: "Live site with catalogue coverflows for home, experiences, and fleet.",
    builtLabels: ["Site"],
    result:
      "Travellers browse the fleet and Western Cape experiences directly on mobile and desktop instead of static PDFs.",
    access: { type: "live", url: "https://moveinafrica.co.za", label: "moveinafrica.co.za" },
    stack: ["Next.js", "Catalogue"],
    imageMobile: {
      src: "/case-study-media/move-in-africa-mobile.jpg",
      alt: "Move in Africa fleet coverflow carousel on mobile",
    },
    imageDesktop: {
      src: "/case-study-media/move-in-africa-desktop.jpg",
      alt: "Move in Africa fleet coverflow carousel on desktop",
    },
    imagePhone: {
      src: "/case-study-media/move-in-africa-phone.jpg",
      alt: "Move in Africa fleet page on a phone",
    },
    theme: {
      background: "#1a1f24",
      foreground: "#f8fafb",
      muted: "#c5cdd3",
      accent: "#d4bd8a",
      border: "#2c343c",
      panel: "#2c343c",
    },
  },
  {
    slug: "the-savoury-lab",
    title: "The Savoury Lab",
    label: "Food storefront",
    sector: "Food & beverage",
    location: "South Africa",
    problem: "A food brand needed a live catalogue so customers can order without a paper menu.",
    built: "Live storefront with product catalogue and WhatsApp order.",
    builtLabels: ["Site"],
    result:
      "Customers browse products online and place orders straight into WhatsApp without paper menus.",
    access: { type: "live", note: "Live storefront on a custom domain." },
    stack: ["Next.js", "Catalogue", "WhatsApp"],
    imageMobile: {
      src: "/case-study-media/the-savoury-lab-mobile.jpg",
      alt: "The Savoury Lab catalogue carousel with WhatsApp ordering on mobile",
    },
    imageDesktop: {
      src: "/case-study-media/the-savoury-lab-desktop.jpg",
      alt: "The Savoury Lab homepage on desktop",
    },
    imagePhone: {
      src: "/case-study-media/the-savoury-lab-phone.jpg",
      alt: "The Savoury Lab homepage on a phone",
    },
    theme: {
      background: "#ffffff",
      foreground: "#111111",
      muted: "#525252",
      accent: "#8a6220",
      border: "#e8e8e8",
      panel: "#f4f4f4",
    },
  },
  {
    slug: "metanoia-events-collective",
    title: "Metanoia Events Collective",
    label: "Events site",
    sector: "Events · Hospitality",
    location: "Cape Town, South Africa",
    problem: "A Cape Town events collective needed a custom-domain site people can actually book from.",
    built: "Live events site on a custom domain, WhatsApp booking.",
    builtLabels: ["Site", "Booking"],
    result:
      "Event enquiries move straight from the services showcase into WhatsApp on a custom domain.",
    access: { type: "live", note: "Live events site on a custom domain." },
    stack: ["Next.js", "WhatsApp booking"],
    imageMobile: {
      src: "/case-study-media/metanoia-events-collective-mobile.jpg",
      alt: "Metanoia Events Collective services gallery carousel on mobile",
    },
    imageDesktop: {
      src: "/case-study-media/metanoia-events-collective-desktop.jpg",
      alt: "Metanoia Events Collective services gallery carousel on desktop",
    },
    imagePhone: {
      src: "/case-study-media/metanoia-events-collective-phone.jpg",
      alt: "Metanoia Events Collective homepage on a phone",
    },
    theme: {
      background: "#0b0b0b",
      foreground: "#f5f0e8",
      muted: "#c9c2b6",
      accent: "#e2bf4a",
      border: "#2a2a2a",
      panel: "#141414",
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudySlugs(): string[] {
  return caseStudies.map((study) => study.slug);
}

export function getCaseStudyImages(study: CaseStudy): CaseStudyImage[] {
  const images: CaseStudyImage[] = [];
  if (study.imageMobile) images.push(study.imageMobile);
  if (study.imageDesktop && study.imageDesktop.src !== study.imageMobile?.src) {
    images.push(study.imageDesktop);
  }
  if (!images.length && study.image) images.push(study.image);
  return images;
}

export function getCaseStudySummary(study: CaseStudy): string {
  return `${study.problem} ${study.built}`.slice(0, 160);
}
