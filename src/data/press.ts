/**
 * Press, publications, critical texts and video for /press.
 * Critical texts: the full text lives in src/content/texts/<slug>.md. A text gets its own
 * page on this site only when that file has content; until then the list links to `source`.
 */
export interface Publication { title: string; publisher: string; year: number; format: string; note: string; links: { label: string; url: string }[] }
export interface CriticalText { slug: string; title: string; author: string; authorRole?: string; year: number; summary: string; source?: string }
export interface PressItem { title: string; outlet: string; date: string; type: string; summary: string; url?: string }
export interface Video { title: string; vimeoId: string; year: number; note: string }

export const publications: Publication[] = [
  {
    title: "Leroy Brothers: Two Decades of Artistic Collaboration",
    publisher: "Triptycal Projects",
    year: 2019,
    format: "Monograph, hardcover, colour reproductions",
    note: "Monograph on the first two decades of the collective.",
    links: [{ label: "Read online", url: "https://online.fliphtml5.com/mxrbl/gnqe/" }],
  },
  {
    title: "How To Be A Successful Contemporary Artist From A To Z",
    publisher: "Leroy Brothers / Art Labor Gallery, Shanghai",
    year: 2011,
    format: "Book, 26 chapters, ISBN 9081718002",
    note: "A satirical self-help guide to the art world, one chapter per letter, published with the installation of the same name. Endorsed by Wim Delvoye.",
    links: [
      { label: "Read on Medium", url: "https://medium.com/how-to-be-a-successful-contemporary-artist-from-a" },
      { label: "Buy the book", url: "https://www.amazon.com/dp/9081718002" },
      { label: "The project", url: "/project/successful-artist" },
    ],
  },
];

export const criticalTexts: CriticalText[] = [
  {
    slug: "ubiquitous-kingdom",
    title: "Ubiquitous Kingdom: Musings on Witness Your World, the Contemporary Artist as a Social Network",
    author: "Tom De Mette",
    year: 2014,
    summary: "Reads Witness Your World through philosophy, cybernetics and actor-network theory: the users become co-creators, and the line between human and technological creativity blurs.",
    source: "https://leroybrothers.tumblr.com/post/102613393755/ubiquitous-kingdom-musings-on-witness-your-world",
  },
  {
    slug: "artist-training-and-artwork-generation",
    title: "Witness Your World: Artist Training and Artwork Generation for Beginners and the Advanced",
    author: "Sári Stenczer",
    authorRole: "Art historian, curator and critic",
    year: 2014,
    summary: "On the A to Z guide to becoming a successful artist and on Witness Your World, where software turns user submissions into artworks: authorship, copyright and the role of galleries.",
    source: "https://leroybrothers.tumblr.com/post/103723563195/witness-your-world-artist-training-and-artwork",
  },
];

export const press: PressItem[] = [
  {
    title: "10 Questions with Leroy Brothers",
    outlet: "Al-Tiba9 Contemporary Art",
    date: "30 November 2021",
    type: "Interview",
    summary: "Witness Your World, algorithms and NFTs, the artist's role and the commercialisation of art, and the 2021 solo show in Brussels.",
    url: "https://www.altiba9.com/artist-interviews/collective-leroy-brothers-witness-your-world-platform",
  },
];

export const videos: Video[] = [
  { title: "City Beat on ICS (Shanghai), part 3: featuring Leroy Brothers", vimeoId: "17149323", year: 2010, note: "Interview on the Jing An Sculpture Project, Shanghai." },
  { title: "City Beat on ICS (Shanghai), part 1: the sculpture park", vimeoId: "17149022", year: 2010, note: "The Jing An Sculpture Project, with Arne Quinze, Jan Fabre and Wim Delvoye." },
  { title: "City Beat on ICS (Shanghai), part 2: the foundry", vimeoId: "17149140", year: 2010, note: "Peter Zhao shows the foundry." },
  { title: "ICS Evening News", vimeoId: "18501965", year: 2010, note: "Shanghai evening news report." },
];
