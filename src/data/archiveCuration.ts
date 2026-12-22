/**
 * How the archive is weighted. Every project stays published; this only decides
 * what is shown first and what is listed further down.
 *
 * - keyWorks: shown as large cards at the top of /archive, in this order.
 * - homeFeatured: the archive cards on the homepage (Toile Blanche has its own section there).
 * - relatedTo: a smaller work shown as part of a key work. It is listed under "Further works"
 *   with a pointer to its parent, and the parent's page links back to it.
 */
export const keyWorks = [
  "toile-blanche",
  "witness-your-world",
  "axel-king",
  "artmann",
  "myspace-portraits",
  "successful-artist",
];

export const homeFeatured = ["witness-your-world", "axel-king", "artmann"];

export const relatedTo: Record<string, string> = {
  "lernaean-strouthion": "axel-king",
  "arora-vale": "axel-king",
  "bd-rtst": "witness-your-world",
  "symbiotic-cloud": "bd-rtst",
  "gif-it-to-me": "witness-your-world",
  "dafen-docu": "artmann",
  "nft-collection": "successful-artist",
};

/** Works whose parent is `slug`. */
export const childrenOf = (slug: string) =>
  Object.entries(relatedTo).filter(([, parent]) => parent === slug).map(([child]) => child);
