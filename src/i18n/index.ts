/**
 * Languages of the site.
 * English lives at the root (/about/), French and Dutch under a prefix (/fr/about/, /nl/about/).
 */
export const locales = ["en", "fr", "nl"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";
export const translatedLangs = ["fr", "nl"] as const;

export const langLabels: Record<Lang, string> = { en: "EN", fr: "FR", nl: "NL" };
export const langNames: Record<Lang, string> = { en: "English", fr: "Français", nl: "Nederlands" };
export const ogLocales: Record<Lang, string> = { en: "en_GB", fr: "fr_FR", nl: "nl_BE" };

const PREFIX_RE = /^\/(fr|nl)(?=\/|$)/;

export const isLang = (v: unknown): v is Lang => typeof v === "string" && (locales as readonly string[]).includes(v);

/** "/fr/about/" -> "fr", "/about/" -> "en" */
export function getLangFromPath(pathname: string): Lang {
  const m = pathname.match(PREFIX_RE);
  return m ? (m[1] as Lang) : defaultLang;
}

/** "/fr/about/" -> "/about/" */
export function stripLang(pathname: string): string {
  const rest = pathname.replace(PREFIX_RE, "");
  return rest === "" ? "/" : rest;
}

/**
 * Prefix an internal path with the language. External links, mailto:, anchors and files are left alone.
 * localizePath("/about", "fr") -> "/fr/about"; localizePath("/", "nl") -> "/nl/"
 */
export function localizePath(path: string, lang: Lang): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (/^\/(downloads|images|api|texts)\//.test(path) || /\.[a-z0-9]{2,4}$/i.test(path.split(/[?#]/)[0])) return path;
  const base = stripLang(path);
  if (lang === defaultLang) return base;
  return base === "/" ? `/${lang}/` : `/${lang}${base}`;
}

/** The same page in every language. */
export function alternatePaths(pathname: string): Record<Lang, string> {
  const base = stripLang(pathname);
  return { en: base, fr: localizePath(base, "fr"), nl: localizePath(base, "nl") };
}

export const langStaticPaths = () => translatedLangs.map((lang) => ({ params: { lang } }));
