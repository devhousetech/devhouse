export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  included: string[];
  turnaround: string;
  /** Marks this service as the flagship / newest offering (shows a "New" badge). */
  featured?: boolean;
  /** Use for services priced as a recurring retainer instead of a flat project fee. */
  pricingNote?: string;
  /** Optional FAQ items rendered under this service and included in FAQPage schema. */
  faqs?: ServiceFAQ[];
}

export const services: Service[] = [
  {
    id: "ai-search-optimization",
    title: "AI Search Optimization (GSO)",
    shortDescription:
      "Your clients' next lead won't Google \"realtor in Dallas\" — they'll ask an AI. We make sure the AI answers with your client's name.",
    description:
      "Traditional SEO gets your clients ranked on Google. Generative Search Optimization (GSO) gets them cited by ChatGPT, Perplexity, Gemini, and Google AI Overviews. DevHouse audits how a client currently shows up across AI engines, then restructure their site so AI systems can find them, understand them, and recommend them — entity-clear schema, answer-format content, and placements on the sources AI models actually pull from.",
    included: [
      "AI visibility audit across ChatGPT, Perplexity, Gemini, and Google AI Overviews",
      "Structured data and schema implementation for entity clarity (Organization, LocalBusiness, Person)",
      "Content restructuring for AI citation: answer-format content, FAQ schema, source-worthy pages",
      "Authority placement on sources AI engines pull from",
      "Monthly white-label AI Visibility Report, delivered under the agency's brand",
    ],
    turnaround: "Audit delivered within 7 days of kickoff, then an ongoing monthly cycle",
    featured: true,
    pricingNote:
      "Billed as a monthly retainer per client site, $500/mo — white-labeled so agencies resell at a markup. Pairs with or upgrades any Technical SEO retainer.",
    faqs: [
      {
        question: "What is GSO (Generative Engine Optimization)?",
        answer:
          "GSO is the practice of structuring a website so AI systems like ChatGPT, Perplexity, and Gemini can understand it, trust it, and recommend it directly to users who ask for advice or referrals.",
      },
      {
        question: "How is GSO different from traditional SEO?",
        answer:
          "Traditional SEO targets rankings on a search results page. GSO targets citations and recommendations inside AI-generated answers, which often skip search results entirely. The two overlap — clean structure and authority help both — but GSO adds entity markup, answer-format content, and source placements aimed specifically at how AI models retrieve and cite information.",
      },
      {
        question: "How do you measure AI visibility?",
        answer:
          "We track how often and how accurately a client is mentioned when relevant questions are posed to major AI engines, alongside structured data coverage and source placements. This is summarized in a monthly white-label AI Visibility Report the agency can hand to its client.",
      },
    ],
  },
  {
    id: "webflow-development",
    title: "Webflow Development",
    shortDescription:
      "Pixel-accurate Webflow builds your team can hand off and your clients can edit.",
    description:
      "DevHouse builds clean, well-structured Webflow sites from Figma files, wireframes, or rough briefs. CMS collections are set up so your clients can update listings, blog posts, or team bios without breaking the design. Every build follows a consistent naming and class system, so if you ever need to hand the project to another developer, they won't be untangling a mess.",
    included: [
      "Custom design implementation from Figma or wireframes",
      "CMS collections for listings, posts, agents, or team members",
      "Responsive build tested at mobile, tablet, and desktop",
      "Interactions and animations where the brief calls for them",
      "Client-ready editor training notes",
    ],
    turnaround: "5–14 days depending on page count and CMS complexity",
  },
  {
    id: "wordpress-development",
    title: "WordPress Development",
    shortDescription:
      "Custom or theme-based WordPress builds, set up for clients who need full content control.",
    description:
      "For clients who need WordPress specifically — often for plugin ecosystems, existing themes, or IDX integrations — DevHouse builds on top of a clean, lightweight foundation. No bloated page builders unless the client already depends on one. We document what we install and why, so the site stays maintainable.",
    included: [
      "Custom theme work or curated, lightweight page builder setup",
      "Plugin selection and configuration (forms, SEO, caching, security)",
      "Content migration from existing sites where needed",
      "Speed and security baseline configuration",
      "Admin walkthrough documentation",
    ],
    turnaround: "7–14 days depending on plugin and content scope",
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    shortDescription:
      "Single-purpose pages built to convert, shipped fast.",
    description:
      "Campaign pages, listing pages, lead magnets, event pages — built around one goal and one call to action. These are the projects agencies need turned around quickly, often to support a paid campaign that's already running. DevHouse builds them clean, fast-loading, and ready to plug into your ad tracking.",
    included: [
      "Single-page build with one primary conversion goal",
      "Form or booking integration",
      "Analytics and pixel setup (GA4, Meta, Google Ads)",
      "Mobile-first responsive build",
      "Copy refinement pass on client-provided content",
    ],
    turnaround: "2–5 days",
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    shortDescription:
      "The unglamorous foundation work that makes everything else perform.",
    description:
      "Technical SEO isn't a campaign, it's a baseline. DevHouse audits site structure, page speed, metadata, schema markup, indexing, and crawlability, then fix what's broken. For new builds, this is baked in from the start. For existing sites, we run an audit and prioritized fix list before touching anything.",
    included: [
      "Site audit: speed, indexing, structure, metadata",
      "On-page fixes: titles, descriptions, headings, alt text",
      "Schema markup implementation (Organization, LocalBusiness, Service)",
      "XML sitemap and robots.txt configuration",
      "Core Web Vitals improvements",
    ],
    turnaround: "Audit in 2–3 days; fixes scoped per findings",
  },
  {
    id: "interactive-svg-real-estate-maps",
    title: "Interactive SVG Real Estate Maps",
    shortDescription:
      "Custom neighborhood and community maps that make local pages stand out.",
    description:
      "A lot of real estate sites use the same embedded Google Map. DevHouse builds custom interactive SVG maps of neighborhoods, communities, or service areas — clickable regions linking to local pages, hover states, and a visual style that matches the rest of the site. These are a strong differentiator on community and neighborhood pages.",
    included: [
      "Custom SVG map illustration matching brand style",
      "Clickable regions linked to neighborhood or community pages",
      "Hover and active states",
      "Mobile-friendly interaction pattern (tap-to-reveal)",
      "Source files delivered alongside the build",
    ],
    turnaround: "5–10 days depending on number of regions",
  },
  {
    id: "idx-integration",
    title: "IDX Integration",
    shortDescription:
      "MLS listing feeds wired into the site, styled to match — not bolted on.",
    description:
      "IDX widgets often look like they belong to a different website. DevHouse integrates IDX/MLS feeds (via providers like IDX Broker, Showcase IDX, or similar) and restyle the listing search, results, and detail pages so they match the rest of the site. We also handle the setup and configuration so listings show up correctly from day one.",
    included: [
      "IDX provider account setup and configuration",
      "Custom styling for search, results, and listing detail pages",
      "Saved search and lead capture configuration",
      "Mobile responsive listing experience",
      "Testing across multiple listing types and statuses",
    ],
    turnaround: "5–10 days depending on provider and styling depth",
  },
];
