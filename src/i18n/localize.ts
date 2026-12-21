/**
 * Server-side merge of the English data with the French and Dutch translations.
 * Only used in .astro files: the merged objects are passed to the React views as props,
 * so the translation files never reach the browser bundle.
 */
import type { Lang } from "./index";
import type { ContentTr } from "./content/types";
import fr from "./content/fr";
import nl from "./content/nl";
import { projects, type Project } from "@/data/projects";
import { artworkCategories, type ArtworkCategory } from "@/data/artworks";
import { exhibitions, type Exhibition } from "@/data/exhibitions";
import { toileBlancheWorks, type TBWork } from "@/data/toileBlancheWorks";
import { toileBlancheLogs, toileBlancheInstruments, type TBLog } from "@/data/toileBlancheLogs";
import { headingIds } from "@/lib/projectContent";
import { tbLogs } from "@/data/toileBlanche";

const content: Record<Exclude<Lang, "en">, ContentTr> = { fr, nl };
export const tr = (lang: Lang): ContentTr | null => (lang === "en" ? null : content[lang]);

export function localizeProject(p: Project, lang: Lang): Project {
  const t = tr(lang)?.projects[p.slug];
  if (!t) return p;
  return {
    ...p,
    category: t.category ?? p.category,
    yearLabel: t.yearLabel ?? p.yearLabel,
    tagline: t.tagline ?? p.tagline,
    description: t.description ?? p.description,
    extendedDescription: t.extendedDescription ?? p.extendedDescription,
    projectPageContent: t.projectPageContent ?? p.projectPageContent,
    exploreContent: t.exploreContent ?? p.exploreContent,
    operationalDescription: t.operationalDescription ?? p.operationalDescription,
    criticalWriting: p.criticalWriting?.map((c, i) => ({
      ...c,
      attribution: t.criticalWriting?.[i]?.attribution ?? c.attribution,
      note: c.note ? t.criticalWriting?.[i]?.note ?? c.note : undefined,
    })),
    videos: p.videos?.map((v) => ({ ...v, note: t.videoNotes?.[v.youtubeId] ?? v.note })),
    quote: p.quote ? { ...p.quote, source: p.quote.source ? t.quoteSource ?? p.quote.source : undefined } : undefined,
  };
}

export const getLocalizedProjects = (lang: Lang): Project[] => projects.map((p) => localizeProject(p, lang));

export const getLocalizedProject = (slug: string, lang: Lang): Project | undefined => {
  const p = projects.find((x) => x.slug === slug);
  return p && localizeProject(p, lang);
};

export const getLocalizedProjectsByYear = (lang: Lang): Project[] =>
  getLocalizedProjects(lang).sort((a, b) => parseInt(b.year) - parseInt(a.year));

/** Anchor ids for the section headings of a project page (from the English text). */
export const projectHeadingIds = (slug: string): string[] => {
  const p = projects.find((x) => x.slug === slug);
  return p?.projectPageContent ? headingIds(p.projectPageContent) : [];
};

export const localizeMedium = (medium: string, lang: Lang): string => tr(lang)?.mediums[medium] ?? medium;

export const localizeWork = <T extends { medium: string }>(w: T, lang: Lang): T => ({ ...w, medium: localizeMedium(w.medium, lang) });

/** Produced Toile Blanche works grouped by log anchor. */
export const worksByLog = (lang: Lang): Record<string, TBWork[]> =>
  toileBlancheWorks.reduce((acc, w) => {
    (acc[w.log] ??= []).push(localizeWork(w, lang));
    return acc;
  }, {} as Record<string, TBWork[]>);

export const getLocalizedSeries = (lang: Lang): ArtworkCategory[] =>
  artworkCategories.map((c) => {
    const t = tr(lang)?.series[c.id];
    return t ? { ...c, description: t.description ?? c.description, medium: c.medium ? t.medium ?? c.medium : c.medium } : c;
  });

export const localizeExhibition = (e: Exhibition, lang: Lang): Exhibition => {
  const rules = tr(lang)?.venues ?? [];
  const venue = rules.reduce((v, [from, to]) => v.split(from).join(to), e.venue);
  return venue === e.venue ? e : { ...e, venue };
};

export const getLocalizedExhibitions = (lang: Lang): Exhibition[] => exhibitions.map((e) => localizeExhibition(e, lang));

export const getLocalizedLogs = (lang: Lang): TBLog[] =>
  toileBlancheLogs.map((l) => {
    const r = tbLogs.find((x) => x.anchor === l.anchor);
    return r ? { ...l, title: r.title[lang], summary: r.summary[lang] } : l;
  });

export const getLocalizedInstruments = (lang: Lang) => {
  const t = tr(lang)?.instruments;
  return t && t.length ? t : toileBlancheInstruments;
};
