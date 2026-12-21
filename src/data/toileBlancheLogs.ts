import { tbLogs, tbWorksIn } from "@/data/toileBlanche";
/**
 * Structure of the Toile Blanche readymade, used by the homepage feature.
 * Derived from src/data/toileBlanche.ts, the single source for the Toile Blanche works.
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

export const toileBlancheLogs: TBLog[] = tbLogs.map((log) => ({
  number: log.number,
  title: log.title.en,
  summary: log.summary.en,
  works: tbWorksIn(log.anchor).map((w) => w.title),
  anchor: log.anchor,
  image: log.image,
}));

export const toileBlancheInstruments = [
  { title: "The Constructive Obligation", detail: "What any owner must build. 99 years." },
  { title: "The Syndicate", detail: "Who funds the expansion and joins the founding record." },
  { title: "The Exit Strategy", detail: "The conditions under which the artists' authority terminates." },
];

export const toileBlancheInstrumentsAnchor = "legal-instruments";
