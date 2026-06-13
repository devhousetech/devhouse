export interface PricingTier {
  id: string;
  name: string;
  price: string;
  description: string;
  included: string[];
  turnaround: string;
  revisions: string;
  cta: string;
  featured?: boolean;
}

export const projectPricing: PricingTier[] = [
  {
    id: "landing-page",
    name: "Landing Page",
    price: "$500",
    description: "A single, focused page built around one campaign or one offer.",
    included: [
      "One custom-designed page",
      "Mobile-first responsive build",
      "Form or booking integration",
      "Basic analytics setup",
      "1 revision round",
    ],
    turnaround: "2–5 days",
    revisions: "1 round",
    cta: "Book a call",
  },
  {
    id: "standard-site",
    name: "Standard Site",
    price: "$1,500",
    description: "A full marketing site for an agent, team, or small brokerage.",
    included: [
      "Up to 6 pages",
      "CMS setup for listings, blog, or team bios",
      "Custom design implementation",
      "On-page SEO foundation",
      "2 revision rounds",
    ],
    turnaround: "10–14 days",
    revisions: "2 rounds",
    cta: "Book a call",
    featured: true,
  },
  {
    id: "premium-build",
    name: "Premium Build",
    price: "$3,000",
    description:
      "A site with live functionality — MLS property search (IDX), interactive neighborhood maps, or both.",
    included: [
      "Up to 12 pages",
      "IDX integration and/or interactive SVG neighborhood map",
      "Advanced CMS structure",
      "Full technical SEO setup",
      "3 revision rounds",
    ],
    turnaround: "14–21 days",
    revisions: "3 rounds",
    cta: "Book a call",
  },
];

export interface AddOn {
  id: string;
  name: string;
  price: string;
  note: string;
}

/** Available on Landing Page and Standard Site builds. Premium includes IDX and maps. */
export const addOns: AddOn[] = [
  {
    id: "idx-integration",
    name: "IDX Integration",
    price: "+$800",
    note: "Live MLS property search — provider setup, feed configuration, styled search and results pages. Standard Site + IDX = $2,300.",
  },
  {
    id: "svg-map",
    name: "Interactive SVG Neighborhood Map",
    price: "+$800",
    note: "Custom-engineered map with clickable regions, hover states, and mobile-friendly interactions.",
  },
  {
    id: "extra-pages",
    name: "Additional Pages",
    price: "+$150/page",
    note: "Beyond the tier's page limit, built in the same design system.",
  },
  {
    id: "extra-revision",
    name: "Extra Revision Round",
    price: "+$200/round",
    note: "Beyond the rounds included in the package.",
  },
  {
    id: "technical-seo-upgrade",
    name: "Full Technical SEO Upgrade",
    price: "+$400",
    note: "Schema and structured data, performance pass, GSO-ready foundation. Included free in Premium Builds.",
  },
  {
    id: "rush-delivery",
    name: "Rush Delivery",
    price: "+25%",
    note: "Cuts standard turnaround by roughly 40%, subject to current capacity.",
  },
];

export interface MonthlyPlan {
  id: string;
  name: string;
  price: string;
  priceUnit: string;
  description: string;
  included: string[];
  note: string;
  cta: string;
  featured?: boolean;
}

export const monthlyPlans: MonthlyPlan[] = [
  {
    id: "capacity-retainer",
    name: "Capacity Retainer",
    price: "$2,500",
    priceUnit: "/mo",
    description:
      "Guaranteed monthly build slots so your team always has capacity on tap.",
    included: [
      "2 Standard Site slots per month (slots roll over 1 month max)",
      "Priority queue ahead of one-off projects",
      "Dedicated Slack channel",
      "Locked turnaround SLA (14 days per Standard Site)",
      "15% off add-ons and projects beyond included slots",
    ],
    note: "Cancel with 30 days notice. Two Standard Sites bought separately cost $3,000 — the retainer saves $500/mo.",
    cta: "Book a call",
  },
  {
    id: "white-label-site-care",
    name: "White-Label Site Care",
    price: "$100",
    priceUnit: "/mo per site",
    description:
      "Ongoing hosting, edits, and monitoring — white-labeled so you can resell at a markup.",
    included: [
      "Managed hosting and uptime monitoring",
      "Content edits (up to 2 hours/month)",
      "Plugin and platform updates",
      "Monthly white-labeled report for your client",
    ],
    note: "Billed per site, white-labeled under your agency. Agencies typically resell at $199–299/mo.",
    cta: "Book a call",
  },
  {
    id: "gso-retainer",
    name: "GSO Retainer (AI Search Optimization)",
    price: "$500",
    priceUnit: "/mo per client site",
    description:
      "AI search optimization under your brand — DevHouse makes your clients visible when buyers ask ChatGPT, Perplexity, or Gemini for recommendations.",
    included: [
      "AI visibility audit across ChatGPT, Perplexity, Gemini, and Google AI Overviews",
      "Structured data and schema implementation for entity clarity",
      "Content restructuring for AI citation",
      "Authority placement on sources AI engines pull from",
      "Monthly white-label AI Visibility Report under your agency's brand",
    ],
    note: "Audit delivered within 7 days of kickoff. Agencies typically resell at $1,000–1,500/mo. Pairs with or upgrades any Technical SEO retainer.",
    cta: "Book a call",
    featured: true,
  },
  {
    id: "technical-seo-retainer",
    name: "Technical SEO Retainer",
    price: "$400",
    priceUnit: "/mo per client site",
    description:
      "Ongoing technical SEO under your brand — DevHouse keeps your clients' sites fast, indexed, and structurally sound so search engines can find and trust them.",
    included: [
      "Core Web Vitals monitoring and fixes",
      "Schema markup upkeep (Organization, LocalBusiness, Service)",
      "Indexing and crawl error resolution",
      "On-page metadata maintenance (titles, descriptions, headings)",
      "Monthly white-label SEO report under your agency's brand",
    ],
    note: "Ongoing monthly cycle after initial audit. Agencies typically resell at $800–1,200/mo. Pairs with or is upgraded by the GSO Retainer.",
    cta: "Book a call",
  },
];
