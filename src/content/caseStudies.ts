export interface CaseStudy {
  id: string;
  projectType: string;
  niche: string;
  turnaround: string;
  results: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "case-01",
    projectType: "Full Webflow Rebuild",
    niche: "Luxury Residential Brokerage",
    turnaround: "12 days",
    results: [
      "Cut page load time from 6.2s to 1.4s",
      "Custom IDX styling matched to brand for the first time",
      "Mobile bounce rate dropped 31% in the first month",
    ],
  },
  {
    id: "case-02",
    projectType: "Landing Page Sprint",
    niche: "New Construction Marketing",
    turnaround: "3 days",
    results: [
      "Built and launched in time for an active ad campaign",
      "Lead form conversion rate of 8.4%",
      "Reused as a template for two additional communities",
    ],
  },
  {
    id: "case-03",
    projectType: "Interactive Neighborhood Map",
    niche: "Coastal Resort Real Estate",
    turnaround: "8 days",
    results: [
      "12 clickable neighborhood regions, each linking to a local page",
      "Average time on page increased 2.3x",
      "Became the most-visited section of the site",
    ],
  },
  {
    id: "case-04",
    projectType: "WordPress Build + IDX",
    niche: "Multi-Agent Team Site",
    turnaround: "11 days",
    results: [
      "Migrated 200+ blog posts without losing SEO equity",
      "IDX search restyled to match brand, zero plugin-default UI",
      "Site speed score improved from 58 to 94",
    ],
  },
  {
    id: "case-05",
    projectType: "Technical SEO Overhaul",
    niche: "Regional Brokerage Network",
    turnaround: "9 days",
    results: [
      "Fixed 140+ indexing and crawl errors",
      "Organic impressions up 47% over 60 days",
      "Core Web Vitals moved from 'Poor' to 'Good' on all tracked pages",
    ],
  },
  {
    id: "case-06",
    projectType: "Standard Site Build",
    niche: "Single-Agent Personal Brand",
    turnaround: "10 days",
    results: [
      "Full site live in under two weeks from kickoff",
      "Custom design, no template look",
      "Rolled directly into a Site Care plan post-launch",
    ],
  },
];
