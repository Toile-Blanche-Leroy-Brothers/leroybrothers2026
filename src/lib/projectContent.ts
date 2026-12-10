/**
 * Parsing of Project.projectPageContent (the Toile Blanche page text), shared by the server and the page view.
 * Section headings are uppercase lines, in any of the three languages.
 */
export const HEADING_RE =
  /^(LOG \d{2} - .+|LEGAL INSTRUMENTS|THE SYSTEM - SIX LOGS|INSTRUMENTS JURIDIQUES|LE SYSTÈME - SIX LOGS|JURIDISCHE INSTRUMENTEN|HET SYSTEEM - ZES LOGS)$/;

/** "LOG 01 - ENTRANCE" -> "log-01-entrance". Used as anchor ids, linked from the homepage. */
export const slugifyHeading = (text: string): string =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export interface ContentPart {
  heading: boolean;
  text: string;
}

export const splitIntoSections = (content: string): ContentPart[] => {
  const parts: ContentPart[] = [];
  let buffer: string[] = [];
  const flush = () => {
    const text = buffer.join("\n").trim();
    if (text) parts.push({ heading: false, text });
    buffer = [];
  };
  for (const line of content.split("\n")) {
    if (HEADING_RE.test(line.trim())) {
      flush();
      parts.push({ heading: true, text: line.trim() });
    } else {
      buffer.push(line);
    }
  }
  flush();
  return parts;
};

/** Anchor ids of the headings, always taken from the English text so links work in every language. */
export const headingIds = (englishContent: string): string[] =>
  splitIntoSections(englishContent).filter((p) => p.heading).map((p) => slugifyHeading(p.text));
