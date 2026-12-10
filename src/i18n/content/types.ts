/** Shape of a translation file (fr.ts, nl.ts). Anything missing falls back to English. */
export interface ProjectTr {
  category?: string;
  yearLabel?: string;
  tagline?: string;
  description?: string;
  extendedDescription?: string;
  projectPageContent?: string;
  exploreContent?: string;
  operationalDescription?: string;
  /** Introductions to the critical texts, in order. The texts themselves stay in English. */
  criticalWriting?: Array<{ attribution: string; note?: string }>;
  /** Video captions, by YouTube id */
  videoNotes?: Record<string, string>;
  quoteSource?: string;
}

export interface ContentTr {
  projects: Record<string, ProjectTr>;
  /** Toile Blanche logs, by anchor id */
  logs: Record<string, { title: string; summary: string }>;
  instruments: Array<{ title: string; detail: string }>;
  /** Witness Your World series, by id */
  series: Record<string, { description?: string; medium?: string }>;
  /** Materials of the works, by the English string */
  mediums: Record<string, string>;
  /** Replacements applied in order to the exhibition venue lines (city names, "Curated by", dates) */
  venues: Array<[string, string]>;
  /** Press page */
  publications: Record<string, { format?: string; note?: string; links?: Record<string, string> }>;
  criticalTexts: Record<string, { summary?: string; authorRole?: string }>;
  pressItems: Record<string, { summary?: string; type?: string }>;
  videos: Record<string, string>;
}
