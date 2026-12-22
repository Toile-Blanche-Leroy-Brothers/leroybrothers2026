/**
 * Awards and nominations. Shown on the Practice page and in the CV PDF (scripts/build-cv.mjs).
 */
export interface Award {
  year: string;
  title: string;
  /** Status, work and organiser */
  detail: string;
}

export const awards: Award[] = [
  {
    year: "2008",
    title: "Rodenbach Fonds Award",
    detail: "Selected, for Axel King",
  },
  {
    year: "2008",
    title: "Update_2: New Technological Art Award",
    detail: "Nominated, for Axel King. Zebrastraat / Liedts-Meesen Foundation, Ghent",
  },
];
