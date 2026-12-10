/**
 * Press, publications, critical texts and video for /press.
 * Critical texts: the full text lives in src/content/texts/<slug>.md. A text gets its own
 * page on this site only when that file has content; until then the list links to `source`.
 */
export interface Publication { title: string; publisher: string; year: number; format: string; note: string; links: { label: string; url: string }[] }
export interface CriticalText { slug: string; title: string; author: string; authorRole?: string; year: number; summary: string; source?: string; publishedIn?: string }
export interface PressItem { title: string; outlet: string; date: string; type: string; summary: string; url?: string }
export interface Video { title: string; vimeoId?: string; youtubeId?: string; year?: number; note: string }

export const publications: Publication[] = [
  {
    title: "Leroy Brothers: Two Decades of Artistic Collaboration",
    publisher: "Triptycal Projects",
    year: 2019,
    format: "Monograph, ISBN 978-2-9568110-0-8",
    note: "The first two decades of the collective, from the 1997 tablecloth paintings to the AI works of 2019, with texts by Piercarlo Borgogno, Frédéric Altmann, Luc De Vos, Kris Verburgh, Tom De Mette, Sári Stenczer, Marco Bazzini, Alexis Kouzmine-Karavaïeff, Martin Kemble, Ilya Lagutenko and Pieter Jan Valgaeren. Photography by Leroy Brothers and Studio Francken.",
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

const MONO = "Monograph (Triptycal Projects, 2019)";

export const criticalTexts: CriticalText[] = [
  {
    slug: "from-traditional-to-digital",
    title: "From Traditional to Digital",
    author: "Piercarlo Borgogno",
    authorRole: "Director, Spazio Borgogno, Milan",
    year: 2019,
    summary: "Introduction to the monograph, by the director of the Milan gallery that showed Witness Your World in 2015 and 2016.",
    publishedIn: `${MONO}, p. 5`,
  },
  {
    slug: "the-initial-painting-years",
    title: "The Initial Painting Years",
    author: "Frédéric Altmann",
    authorRole: "Former director, CIAC",
    year: 2002,
    summary: "On the four-handed Leroy + Leroy canvases, placed close to Figuration Libre, with affinities to Basquiat and Michel Macréau. Extract from the Carte Blanche catalogue, CIAC, 2002.",
    publishedIn: `${MONO}, p. 10`,
  },
  {
    slug: "the-ldv-collection",
    title: "The LDV Collection",
    author: "Luc De Vos",
    authorRole: "Writer, frontman of Gorki (1962–2014)",
    year: 2006,
    summary: "The Artmann collaboration: De Vos photographed his days for two weeks, and the images became the basis of a painting collection.",
    publishedIn: `${MONO}, pp. 42–47`,
  },
  {
    slug: "what-is-an-artist",
    title: "What Is an Artist?",
    author: "Kris Verburgh",
    authorRole: "Physician and science writer",
    year: 2019,
    summary: "Axel King as a set of paradoxes: creator against inspirator, craft against creativity, when the work comes out of an algorithm fed by users.",
    publishedIn: `${MONO}, p. 50`,
  },
  {
    slug: "ubiquitous-kingdom",
    title: "Ubiquitous Kingdom: Musings on Axel King, the Contemporary Artist as a Virtual Network",
    author: "Tom De Mette",
    authorRole: "Philosopher",
    year: 2014,
    summary: "Reads the platforms through philosophy of mind and actor-network theory: the users become co-creators, and the line between human and technological creativity blurs. The monograph version is written on Axel King, the online version on Witness Your World.",
    source: "https://leroybrothers.tumblr.com/post/102613393755/ubiquitous-kingdom-musings-on-witness-your-world",
    publishedIn: `${MONO}, pp. 56–63`,
  },
  {
    slug: "artist-training-and-artwork-generation",
    title: "Artist Training and Artwork Generation for Beginners and the Advanced",
    author: "Sári Stenczer",
    authorRole: "Art historian, curator and critic",
    year: 2014,
    summary: "On the A to Z guide to becoming a successful artist and on the platforms where software turns user submissions into artworks: authorship, copyright and the role of galleries.",
    source: "https://leroybrothers.tumblr.com/post/103723563195/witness-your-world-artist-training-and-artwork",
    publishedIn: `${MONO}, pp. 68–69 (extracts)`,
  },
  {
    slug: "testimonies-of-the-network-users",
    title: "Testimonies of the Network Users",
    author: "Marco Bazzini",
    authorRole: "Art historian, critic for Artribune, president of ISIA Firenze (2016–2019)",
    year: 2015,
    summary: "Written for the Witness Your World exhibition at Spazio Borgogno, Milan: can a collective work made online return to the white cube and still testify to its time?",
    publishedIn: `${MONO}, p. 77`,
  },
  {
    slug: "deconstruction-series",
    title: "On the Deconstruction Series",
    author: "Alexis Kouzmine-Karavaïeff",
    authorRole: "Founder and director, IFA Gallery, Brussels",
    year: 2016,
    summary: "On the Deconstruction series: platform images broken down by Voronoi decomposition until only the words from the image-recognition step remain.",
    publishedIn: `${MONO}, p. 92`,
  },
  {
    slug: "mumiy-troll-for-witness-your-world",
    title: "Mumiy Troll for Witness Your World",
    author: "Martin Kemble",
    authorRole: "Founder and director, Art Labor Gallery, Shanghai",
    year: 2019,
    summary: "How the brothers walked into his Shanghai gallery in 2007, the A to Z solo show, and the meeting with Ilya Lagutenko that led to album covers, stage visuals and museum shows in Russia.",
    publishedIn: `${MONO}, pp. 96–98`,
  },
  {
    slug: "mumiy-troll",
    title: "Mumiy Troll",
    author: "Ilya Lagutenko",
    authorRole: "Founder and frontman, Mumiy Troll",
    year: 2019,
    summary: "The musician's side of the story: how Martin Kemble sent him to a Leroy Brothers show in Saint-Paul-de-Vence. Printed with the SOS Matrosu album cover (2013) and stage visuals made with Witness Your World.",
    publishedIn: `${MONO}, p. 99`,
  },
  {
    slug: "art-for-the-people",
    title: "Art for the People",
    author: "Pieter Jan Valgaeren",
    authorRole: "Artistic director, City Triennial Hasselt-Genk; lecturer in media law",
    year: 2016,
    summary: "Why he chose Witness My Face to open City Triennale 4: Trademarks, in collaboration with Pukkelpop.",
    publishedIn: `${MONO}, p. 105`,
  },
  {
    slug: "algorithms-the-new-masters",
    title: "Algorithms: The New Masters",
    author: "Artificial Intelligence",
    authorRole: "Text generated from a first paragraph by the artists",
    year: 2019,
    summary: "On The Next WYW. The artists wrote the opening paragraph and let a text generator write the rest, printed as is.",
    publishedIn: `${MONO}, pp. 114–115`,
  },
];

export const press: PressItem[] = [
  {
    title: "Toile Blanche Is Reimagining the Riviera Hotel as a Living Contemporary Art Space",
    outlet: "Hinton Magazine",
    date: "2026",
    type: "Feature",
    summary: "The Belgian artist trio behind Toile Blanche and the hotel as an immersive artistic environment.",
    url: "https://www.hintonmagazine.com/post/toile-blanche-is-reimagining-the-riviera-hotel-as-a-living-contemporary-art-space",
  },
  {
    title: "Toile Blanche",
    outlet: "The London Standard",
    date: "11 October 2025",
    type: "Feature",
    summary: "Three siblings who are both artists and hoteliers.",
    url: "https://www.toileblanche.com/assets/press/2025-10-11_TheLondonStandard_UK_Online.pdf",
  },
  {
    title: "Best hotels in the South of France",
    outlet: "Mr & Mrs Smith",
    date: "2025",
    type: "Guide",
    summary: "Toile Blanche and the Leroy brothers, artists and hoteliers in equal measure.",
    url: "https://mrandmrssmith.com/editorial/travel-guides/best-hotels-south-of-france",
  },
  {
    title: "Toile Blanche",
    outlet: "Time Out Paris",
    date: "16 June 2025",
    type: "Feature",
    summary: "Toile Blanche as a family affair of three Belgian artist brothers, in the tradition of art, hospitality and food in Saint-Paul-de-Vence.",
    url: "https://www.timeout.fr/paris/hotels/toile-blanche",
  },
  {
    title: "Toile Blanche : un havre de paix à Saint-Paul-de-Vence",
    outlet: "ELLE Belgique",
    date: "11 February 2025",
    type: "Feature",
    summary: "The three Leroy brothers, Belgian artists and hoteliers, and the 200-year-old farm they turned into an art hotel with exhibitions and cultural events.",
    url: "https://www.elle.be/fr/445500-toile-blanche-un-havre-de-paix-a-saint-paul-de-vence.html",
  },
  {
    title: "Toile Blanche: Art and hospitality",
    outlet: "Côte Magazine",
    date: "October 2024",
    type: "Feature",
    summary: "The brothers on 25 years as a collective of digital artists and on running a hotel as an extension of the practice.",
    url: "https://cotemagazine.com/en/escapade/item/16447-toile-blanche",
  },
  {
    title: "Blank Canvas: Works in Progress at Toile Blanche in Provence",
    outlet: "Tablet Hotels Magazine",
    date: "14 June 2024",
    type: "Feature",
    summary: "The hotel as a blank canvas for a Post-Internet art collective.",
    url: "https://www.tablethotels.com/magazine/en/2024/06/blank-canvas",
  },
  {
    title: "10 Questions with Leroy Brothers",
    outlet: "Al-Tiba9 Contemporary Art",
    date: "30 November 2021",
    type: "Interview",
    summary: "Witness Your World, algorithms and NFTs, the artist's role and the commercialisation of art, and the 2021 solo show in Brussels.",
    url: "https://www.altiba9.com/artist-interviews/collective-leroy-brothers-witness-your-world-platform",
  },
  {
    title: "Crowd-sourced Mumiy Troll album covers to go on show at MMOMA",
    outlet: "The Calvert Journal",
    date: "7 November 2013",
    type: "News",
    summary: "The Witness Your World competition for the cover of Mumiy Troll's album SOS Matrosu, and the exhibition of the submissions at the Moscow Museum of Modern Art.",
    url: "https://www.new-east-archive.org/articles/show/1736/crowd-sourced-mumiy-troll-album-covers-to-go-on-show-at-mmoma",
  },
  {
    title: "Тема недели: Музей современного искусства «Артэтаж» (Итоги 2013)",
    outlet: "Vladivostok3000",
    date: "2013",
    type: "News (Russian)",
    summary: "Year review of the ArtEtazh museum: Ilya Lagutenko presented SOS Matrosu at a Leroy Brothers exhibition during V-ROX, which then travelled to Moscow and Saint Petersburg.",
    url: "http://vladivostok3000.ru/culture/1064-tema-nedeli-muzej-sovremennogo-iskusstva-artetazh/",
  },
];

export const videos: Video[] = [
  { title: "Mumiy Troll / Leroy Brothers: Witness Your World", youtubeId: "xxudgqngSqg", year: 2013, note: "MMOMA, Moscow Museum of Modern Art, with Ilya Lagutenko." },
  { title: "City Beat on ICS (Shanghai), part 3: featuring Leroy Brothers", vimeoId: "17149323", year: 2010, note: "Interview on the Jing An Sculpture Project, Shanghai." },
  { title: "City Beat on ICS (Shanghai), part 1: the sculpture park", vimeoId: "17149022", year: 2010, note: "The Jing An Sculpture Project, with Arne Quinze, Jan Fabre and Wim Delvoye." },
  { title: "City Beat on ICS (Shanghai), part 2: the foundry", vimeoId: "17149140", year: 2010, note: "Peter Zhao shows the foundry." },
  { title: "ICS Evening News", vimeoId: "18501965", year: 2010, note: "Shanghai evening news report." },
];
