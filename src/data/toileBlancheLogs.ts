/**
 * Structure of the Toile Blanche readymade, used by the homepage feature.
 * Titles mirror the LOG headings in projects.ts (projectPageContent).
 * The anchor ids match the ids generated in ProjectDetail (slugifyHeading).
 */
export interface TBLog {
  number: string;
  title: string;
  summary: string;
  works: string[];
  anchor: string;
  /** Photo of a produced work, shown on the homepage tile */
  image?: string;
}

export const toileBlancheLogs: TBLog[] = [
  {
    number: "01",
    title: "Entrance",
    summary: "Threshold hardware: the signature, the access protocols, and one deliberate gap in the data.",
    works: ["Suite X (The Gap)", "The Plaque (The Signature)", "Access (Protocol)", "Total Access (Sealed)"],
    anchor: "log-01-entrance",
    image: "/images/projects/toile-blanche/plaque-2026-04-30.png",
  },
  {
    number: "02",
    title: "Fiscal Architecture",
    summary: "The paperwork that keeps the building standing.",
    works: ["Fiscal Landscape (The Ledger)", "The Service Agreement (Lobby Flowers)", "The Liability (Collateral)", "The Discrepancy (Gross to Net)"],
    anchor: "log-02-fiscal-architecture",
    image: "/images/projects/toile-blanche/works/labor-taxonomy-001-tile.jpg",
  },
  {
    number: "03",
    title: "Consumption Profile",
    summary: "The hotel's metabolism, read live.",
    works: ["Live Feed (Consumption)", "Metabolism (50Hz)", "Occupancy (The Grid)", "Table 0 (Ghost Service)"],
    anchor: "log-03-consumption-profile",
  },
  {
    number: "04",
    title: "Maintenance Waste",
    summary: "What the building sheds to stay presentable.",
    works: [
      "The Filter (Aggregate)",
      "Chromatic Mean (Standard Deviation)",
      "Shadow Inventory (Solar Burns)",
      "Solar Erosion (Suite i3)",
      "Necropolis (Deadhead)",
      "Petrified Inventory (Day 0)",
    ],
    anchor: "log-04-maintenance-waste",
    image: "/images/projects/toile-blanche/works/olive.jpg",
  },
  {
    number: "05",
    title: "Transactional Residuals",
    summary: "What guests leave behind, and what leaves with them.",
    works: [
      "The Sleeper (Impression)",
      "Witness Your Guest",
      "Resolution (The Escape)",
      "Artifacts of Departure (The Collection)",
      "Mean Exposure (The Spectacle)",
    ],
    anchor: "log-05-transactional-residuals",
    image: "/images/projects/toile-blanche/works/15122026-c1-deflated-duck.jpg",
  },
  {
    number: "06",
    title: "Closing Audit",
    summary: "The fiscal year, closed and archived.",
    works: ["Suite Tone (Suite c1)", "Sediment (The Pathology)", "Couvert (The Reduction)", "Couvert (The Breakage)"],
    anchor: "log-06-closing-audit",
    image: "/images/projects/toile-blanche/works/sediment-001.jpg",
  },
];

export const toileBlancheInstruments = [
  { title: "The Constructive Obligation", detail: "What any owner must build. 99 years." },
  { title: "The Syndicate", detail: "Who funds the expansion and joins the founding record." },
  { title: "The Exit Strategy", detail: "The conditions under which the artists' authority terminates." },
];

export const toileBlancheInstrumentsAnchor = "legal-instruments";
