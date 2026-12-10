# Languages

The site is in English (root), French (`/fr/`) and Dutch (`/nl/`).

- `index.ts`: language list and path helpers (`localizePath`, `alternatePaths`).
- `ui.ts`: menu, footer, contact form and other shared labels.
- `content/fr.ts`, `content/nl.ts`: logs, series, materials, venues, press page texts.
- `content/fr-projects.ts`, `content/nl-projects.ts`: project page texts.
- Page-specific copy sits in each page under `src/views/pages/` (a `copy` object per language).

Rules:
- Edit the English data in `src/data/` as before. A translation that is missing falls back to English.
- Titles of projects, works and exhibitions, and quotations, stay in their original language.
- The critical essays (`src/content/texts/`) exist in English only.
- In `projectPageContent`, keep the headings in the form `LOG 01 - ...` and in the same order as the English text: the anchors are taken from the English headings.
- Routes: `src/pages/x.astro` renders English, `src/pages/[lang]/x.astro` renders French and Dutch, both from the same page component.
