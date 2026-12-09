export interface ArtworkCategory {
  id: string;
  title: string;
  description: string;
  /** Years and medium, from the 2019 monograph where known */
  years?: string;
  medium?: string;
  artworks: string[];
  exhibitionViews: string[];
}

export const artworkCategories: ArtworkCategory[] = [
  {
    id: "compositions",
    title: "Compositions",
    description: "Nine-panel grids built from the highest-voted user images and messages, shown at acb Galeria (Budapest), ArtEtazh (Vladivostok) and MMOMA (Moscow).",
    years: "2012–2013",
    medium: "Lambda prints on aluminium in acrylic boxes, up to 180 × 180 cm",
    artworks: [
      "/images/artworks/compositions/composition-1.png",
      "/images/artworks/compositions/composition-2.png",
      "/images/artworks/compositions/composition-3.png",
      "/images/artworks/compositions/composition-4.png",
      "/images/artworks/compositions/composition-5.png",
      "/images/artworks/compositions/composition-6.png",
      "/images/artworks/compositions/composition-7.png",
      "/images/artworks/compositions/composition-8.png",
      "/images/artworks/compositions/composition-9.png",
      "/images/artworks/compositions/composition-10.png",
    ],
  exhibitionViews: [
      "/images/artworks/compositions/exhibition-11.jpg",
      "/images/artworks/compositions/exhibition-9.jpg",
      "/images/artworks/compositions/exhibition-14.jpg",
      "/images/artworks/compositions/exhibition-10.jpg",
      "/images/artworks/compositions/exhibition-16.jpg",
      "/images/artworks/compositions/exhibition-12.jpg",
      "/images/artworks/compositions/exhibition-15.jpg",
      "/images/artworks/compositions/exhibition-13.jpg",
    ],
  },
  {
    id: "dissections",
    title: "Dissections",
    description: "Shown in Dissections in the Cloud, Mia&D Singapore with Shtager Gallery, 2014.",
    years: "2014",
    artworks: [
      "/images/artworks/dissections/dissection-1.jpg",
      "/images/artworks/dissections/dissection-2.jpg",
      "/images/artworks/dissections/dissection-3.jpg",
      "/images/artworks/dissections/dissection-4.jpg",
      "/images/artworks/dissections/dissection-5.jpg",
      "/images/artworks/dissections/dissection-6.jpg",
      "/images/artworks/dissections/dissection-7.jpg",
      "/images/artworks/dissections/dissection-8.jpg",
      "/images/artworks/dissections/dissection-9.jpg",
    ],
    exhibitionViews: [
      "/images/artworks/dissections/exhibition-1.jpg",
      "/images/artworks/dissections/exhibition-2.jpg",
      "/images/artworks/compositions/exhibition-7.jpg",
      "/images/artworks/compositions/exhibition-8.jpg",
    ],
  },
  {
    id: "msg-paintings",
    title: "MSG Paintings",
    description: "Single user messages set as text panels, shown as Msg's at Spazio Borgogno, Milan, 2015.",
    years: "2015",
    artworks: [
      "/images/artworks/msg-paintings/msg-1.jpg",
      "/images/artworks/msg-paintings/msg-2.jpg",
      "/images/artworks/msg-paintings/msg-3.jpg",
      "/images/artworks/msg-paintings/msg-4.jpg",
      "/images/artworks/msg-paintings/msg-5.jpg",
      "/images/artworks/msg-paintings/msg-6.jpg",
    ],
    exhibitionViews: [
      "/images/artworks/msg-paintings/exhibition-1.jpg",
      "/images/artworks/msg-paintings/exhibition-2.jpg",
      "/images/artworks/msg-paintings/exhibition-3.jpg",
      "/images/artworks/msg-paintings/exhibition-4.jpg",
      "/images/artworks/msg-paintings/exhibition-5.jpg",
    ],
  },
  {
    id: "user-portraits",
    title: "User Portraits",
    description: "Portraits of the platform's top users, with their own words.",
    years: "2015",
    medium: "Chinese ink on canvas, 200 × 250 cm",
    artworks: [
      "/images/artworks/user-portraits/portrait-1.jpg",
      "/images/artworks/user-portraits/portrait-2.jpg",
    ],
    exhibitionViews: [
      "/images/artworks/user-portraits/exhibition-1.jpg",
      "/images/artworks/user-portraits/exhibition-2.jpg",
      "/images/artworks/user-portraits/exhibition-3.jpg",
      "/images/artworks/user-portraits/exhibition-4.jpg",
    ],
  },
  {
    id: "transfer-paintings",
    title: "Transfer Paintings",
    description: "User images transferred by hand onto canvas, as in Transfer #422.",
    years: "2015",
    medium: "Transfer of print and acrylic on canvas, up to 150 × 200 cm",
    artworks: [
      "/images/artworks/transfer-paintings/transfer-1.jpg",
      "/images/artworks/transfer-paintings/transfer-2.jpg",
      "/images/artworks/transfer-paintings/transfer-3.jpg",
      "/images/artworks/transfer-paintings/transfer-4.jpg",
      "/images/artworks/transfer-paintings/transfer-5.jpg",
    ],
    exhibitionViews: [
      "/images/artworks/transfer-paintings/exhibition-1.jpg",
      "/images/artworks/transfer-paintings/exhibition-2.jpg",
      "/images/artworks/compositions/exhibition-1.jpg",
      "/images/artworks/compositions/exhibition-2.jpg",
      "/images/artworks/compositions/exhibition-3.jpg",
      "/images/artworks/compositions/exhibition-4.jpg",
      "/images/artworks/compositions/exhibition-5.jpg",
      "/images/artworks/compositions/exhibition-6.jpg",
    ],
  },
  {
    id: "decompositions",
    title: "Decompositions",
    description: "User images broken down by Voronoi decomposition until only the words from the image recognition remain. Shown at IFA Gallery, Brussels, 2016.",
    years: "2016",
    medium: "Pigment print on fine art canvas, up to 120 × 180 cm",
    artworks: [
      "/images/artworks/decompositions/decomposition-1.jpg",
      "/images/artworks/decompositions/decomposition-2.jpg",
      "/images/artworks/decompositions/decomposition-3.jpg",
      "/images/artworks/decompositions/decomposition-4.jpg",
    ],
    exhibitionViews: [
      "/images/artworks/decompositions/exhibition-1.jpg",
      "/images/artworks/decompositions/exhibition-2.jpg",
      "/images/artworks/decompositions/exhibition-3.jpg",
    ],
  },
  {
    id: "segmentations",
    title: "Segmentations",
    description: "Shown in Segmented Realities, IFA Gallery, Brussels, 2021.",
    years: "2021",
    medium: "Inkjet print on Dibond with epoxy, issued with an NFT",
    artworks: [
      "/images/artworks/segmentations/segmentation-1.jpg",
      "/images/artworks/segmentations/segmentation-2.jpg",
      "/images/artworks/segmentations/segmentation-3.jpg",
      "/images/artworks/segmentations/segmentation-4.jpg",
      "/images/artworks/segmentations/segmentation-5.jpg",
      "/images/artworks/segmentations/segmentation-6.jpg",
    ],
    exhibitionViews: [
      "/images/artworks/segmentations/exhibition-1.jpg",
    ],
  },
  {
    id: "overlays",
    title: "Overlays",
    description: "Layered compositions of several users' images and texts.",
    artworks: [
      "/images/artworks/overlays/overlay-1.jpg",
      "/images/artworks/overlays/overlay-2.jpg",
      "/images/artworks/overlays/overlay-3.jpg",
      "/images/artworks/overlays/overlay-4.jpg",
      "/images/artworks/overlays/overlay-5.jpg",
      "/images/artworks/overlays/overlay-6.jpg",
      "/images/artworks/overlays/overlay-7.jpg",
      "/images/artworks/overlays/overlay-8.jpg",
      "/images/artworks/overlays/overlay-9.jpg",
      "/images/artworks/overlays/overlay-10.jpg",
    ],
    exhibitionViews: [],
  },
];
