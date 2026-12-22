/**
 * Photographed works of the Toile Blanche readymade, shown on the project page
 * under their log and as thumbnails on the homepage log tiles.
 * Source: Toile Blanche Contemporary inventory (December 2026). tbcUrl = where to acquire.
 */
export interface TBWork {
  title: string;
  year: number;
  series: string;
  /** Id of the work in src/data/toileBlanche.ts */
  work: string;
  /** Anchor id of the log, as generated in ProjectDetail (e.g. "log-05-transactional-residuals") */
  log: string;
  medium: string;
  dimensions: string;
  image: string;
  tbcUrl: string;
}

export const toileBlancheWorks: TBWork[] = [
  {
    "title": "Necropolis (installation view, Toile Blanche Contemporary)",
    "year": 2026,
    "series": "Necropolis (Deadhead)",
    "work": "necropolis",
    "log": "log-04-maintenance-waste",
    "medium": "Plant prunings in perspex boxes",
    "dimensions": "3 × 30 × 30 × 30 cm",
    "image": "/images/projects/toile-blanche/works/installation-necropolis-tbc.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Deadhead 003 Lavender",
    "year": 2026,
    "series": "Necropolis (Deadhead)",
    "work": "necropolis",
    "log": "log-04-maintenance-waste",
    "medium": "Lavender in perspex box",
    "dimensions": "30 × 30 × 30 cm",
    "image": "/images/projects/toile-blanche/works/lavender.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9541-leroy-brothers-lavender-2026/"
  },
  {
    "title": "Deadhead 002 Olive tree",
    "year": 2026,
    "series": "Necropolis (Deadhead)",
    "work": "necropolis",
    "log": "log-04-maintenance-waste",
    "medium": "Olive prunings in perspex box",
    "dimensions": "30 × 30 × 30 cm",
    "image": "/images/projects/toile-blanche/works/olive.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9542-leroy-brothers-olive-2026/"
  },
  {
    "title": "Deadhead 001 Rosemary",
    "year": 2026,
    "series": "Necropolis (Deadhead)",
    "work": "necropolis",
    "log": "log-04-maintenance-waste",
    "medium": "Rosemary in perspex box",
    "dimensions": "30 × 30 × 30 cm",
    "image": "/images/projects/toile-blanche/works/rosemary.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9540-leroy-brothers-rosemary-2026/"
  },
  {
    "title": "Artifacts of Departure (installation view, Galerie Podgorny)",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque, steel table",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/installation-artifacts-podgorny-window.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Artifacts of Departure (installation view, Galerie Podgorny)",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque, steel table",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/installation-artifacts-podgorny-room.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Artifacts of Departure (installation view, Galerie Podgorny)",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque, steel table",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/installation-artifacts-podgorny-table.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Artifacts of Departure (installation view, Galerie Podgorny)",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque, steel table",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/installation-artifacts-podgorny-float.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Artifacts Table III: Book / Adapter / Espadrille (installation view)",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque, steel table",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/installation-artifacts-table-iii-front.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9530-leroy-brothers-artifacts-table-iii-book-adapter-espadrille-2026/"
  },
  {
    "title": "Artifacts Table I: Sunglasses / Ball pen / Headphones",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/artifacts-table-i-sunglasses-ball-pen-headphones.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9532-leroy-brothers-artifacts-table-i-sunglasses-ball-pen-2026/"
  },
  {
    "title": "Artifacts Table II: Baseball cap / Sex toy / Wrapped condoms / Camera",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "120 × 70 × 87 cm",
    "image": "/images/projects/toile-blanche/works/artifacts-table-ii-baseball-cap-sex-toy-wrapped-condoms-camera.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9531-leroy-brothers-artifacts-table-ii-baseball-cap-sex-2026/"
  },
  {
    "title": "Artifacts Table III: Book / Adapter / Espadrille",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/artifacts-table-iii-book-adapter-espadrille.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9530-leroy-brothers-artifacts-table-iii-book-adapter-espadrille-2026/"
  },
  {
    "title": "01082026/GSA Book",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "22 × 15 × 5 cm",
    "image": "/images/projects/toile-blanche/works/01082026-gsa-book.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9533-leroy-brothers-01082026-gsa-book-2026/"
  },
  {
    "title": "030226/C1 Sunglasses",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "14 × 14 × 4 cm",
    "image": "/images/projects/toile-blanche/works/030226-c1-sunglasses.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9529-leroy-brothers-030226-c1-sunglasses-2026/"
  },
  {
    "title": "09082026/PG Espadrille",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "29 × 12 × 9 cm",
    "image": "/images/projects/toile-blanche/works/09082026-pg-espadrille.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9527-leroy-brothers-09082026-pg-espadrille-2026/"
  },
  {
    "title": "12042026/J3 Sex toy",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "10 × 4 × 4 cm",
    "image": "/images/projects/toile-blanche/works/12042026-j3-sex-toy.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9528-leroy-brothers-12042026-j3-sex-toy-2026/"
  },
  {
    "title": "15122026/C1 Camera",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "14 × 8 × 9 cm",
    "image": "/images/projects/toile-blanche/works/15122026-c1-camera.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9524-leroy-brothers-15122026-c1-camera-2026/"
  },
  {
    "title": "15122026/C1 Deflated duck",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "40 × 40 × 58 cm",
    "image": "/images/projects/toile-blanche/works/15122026-c1-deflated-duck.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9526-leroy-brothers-15122026-c1-deflated-duck-2026/"
  },
  {
    "title": "21062026/H1 Wrapped Condoms",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "14 × 14 × 2 cm",
    "image": "/images/projects/toile-blanche/works/21062026-h1-wrapped-condoms.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9525-leroy-brothers-21062026-h1-wrapped-condoms-2026/"
  },
  {
    "title": "23072026/I1 Baseball Cap",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "25 × 17 × 13 cm",
    "image": "/images/projects/toile-blanche/works/23072026-i1-baseball-cap.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9523-leroy-brothers-23072026-i1-baseball-cap-2026/"
  },
  {
    "title": "31070014/I1 Headphones",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "20 × 22 × 12 cm",
    "image": "/images/projects/toile-blanche/works/31070014-i1-headphones.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9521-leroy-brothers-31070014-i1-headphones-2026/"
  },
  {
    "title": "31072026/LR Ball Pen",
    "year": 2026,
    "series": "Artifacts of Departure",
    "work": "artifacts-of-departure",
    "log": "log-05-transactional-residuals",
    "medium": "Bronze & brass plaque",
    "dimensions": "17 × 2 × 2 cm",
    "image": "/images/projects/toile-blanche/works/31072026-lr-ball-pen.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9522-leroy-brothers-31072026-lr-ball-pen-2026/"
  },
  {
    "title": "The Sleeper (installation view, Toile Blanche Contemporary)",
    "year": 2026,
    "series": "The Sleeper (Impression)",
    "work": "the-sleeper",
    "log": "log-05-transactional-residuals",
    "medium": "Polished Stainless Steel",
    "dimensions": "80 × 45 × 20 cm",
    "image": "/images/projects/toile-blanche/works/installation-the-sleeper-tbc.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "The Sleeper",
    "year": 2026,
    "series": "The Sleeper (Impression)",
    "work": "the-sleeper",
    "log": "log-05-transactional-residuals",
    "medium": "Polished Stainless Steel",
    "dimensions": "80 × 45 × 20 cm",
    "image": "/images/projects/toile-blanche/works/the-sleeper.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9543-leroy-brothers-the-sleeper-2026/"
  },
  {
    "title": "Sediment 001",
    "year": 2026,
    "series": "Sediment (The Pathology)",
    "work": "sediment",
    "log": "log-06-closing-audit",
    "medium": "Wine stains, pencil & pigment ink on cotton paper",
    "dimensions": "70 × 100 cm",
    "image": "/images/projects/toile-blanche/works/sediment-001.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9534-leroy-brothers-sediment-001-2026/"
  },
  {
    "title": "Sediment 002",
    "year": 2026,
    "series": "Sediment (The Pathology)",
    "work": "sediment",
    "log": "log-06-closing-audit",
    "medium": "Wine stains, pencil & pigment ink on cotton paper",
    "dimensions": "70 × 100 cm",
    "image": "/images/projects/toile-blanche/works/sediment-002.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9535-leroy-brothers-sediment-002-2026/"
  },
  {
    "title": "Sediment 003",
    "year": 2026,
    "series": "Sediment (The Pathology)",
    "work": "sediment",
    "log": "log-06-closing-audit",
    "medium": "Wine stains, pencil & pigment ink on cotton paper",
    "dimensions": "70 × 100 cm",
    "image": "/images/projects/toile-blanche/works/sediment-003.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9536-leroy-brothers-sediment-003-2026/"
  },
  {
    "title": "Sediment 004",
    "year": 2026,
    "series": "Sediment (The Pathology)",
    "work": "sediment",
    "log": "log-06-closing-audit",
    "medium": "Wine stains, pencil & pigment ink on cotton paper",
    "dimensions": "70 × 100 cm",
    "image": "/images/projects/toile-blanche/works/sediment-004.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9537-leroy-brothers-sediment-004-2026/"
  },
  {
    "title": "Sediment 005",
    "year": 2026,
    "series": "Sediment (The Pathology)",
    "work": "sediment",
    "log": "log-06-closing-audit",
    "medium": "Wine stains, pencil & pigment ink on cotton paper",
    "dimensions": "70 × 100 cm",
    "image": "/images/projects/toile-blanche/works/sediment-005.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9538-leroy-brothers-sediment-005-2026/"
  },
  {
    "title": "Sediment 006",
    "year": 2026,
    "series": "Sediment (The Pathology)",
    "work": "sediment",
    "log": "log-06-closing-audit",
    "medium": "Wine stains, pencil & pigment ink on cotton paper",
    "dimensions": "70 × 100 cm",
    "image": "/images/projects/toile-blanche/works/sediment-006.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/9539-leroy-brothers-sediment-006-2026/"
  },
  {
    "title": "The Discrepancy (installation view, Toile Blanche Contemporary)",
    "year": 2026,
    "series": "The Discrepancy (Gross to Net)",
    "work": "the-discrepancy",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed print on canvas, black & red ink",
    "dimensions": "6 × 40 × 55 cm",
    "image": "/images/projects/toile-blanche/works/installation-the-discrepancy-tbc.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Labor Taxonomy 001",
    "year": 2026,
    "series": "The Discrepancy (Gross to Net)",
    "work": "the-discrepancy",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed print on canvas, black & red ink",
    "dimensions": "40 × 55 cm",
    "image": "/images/projects/toile-blanche/works/labor-taxonomy-001.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Labor Taxonomy 002",
    "year": 2026,
    "series": "The Discrepancy (Gross to Net)",
    "work": "the-discrepancy",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed print on canvas, black & red ink",
    "dimensions": "40 × 55 cm",
    "image": "/images/projects/toile-blanche/works/labor-taxonomy-002.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Labor Taxonomy 003",
    "year": 2026,
    "series": "The Discrepancy (Gross to Net)",
    "work": "the-discrepancy",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed print on canvas, black & red ink",
    "dimensions": "40 × 55 cm",
    "image": "/images/projects/toile-blanche/works/labor-taxonomy-003.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Labor Taxonomy 004",
    "year": 2026,
    "series": "The Discrepancy (Gross to Net)",
    "work": "the-discrepancy",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed print on canvas, black & red ink",
    "dimensions": "40 × 55 cm",
    "image": "/images/projects/toile-blanche/works/labor-taxonomy-004.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Labor Taxonomy 005",
    "year": 2026,
    "series": "The Discrepancy (Gross to Net)",
    "work": "the-discrepancy",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed print on canvas, black & red ink",
    "dimensions": "40 × 55 cm",
    "image": "/images/projects/toile-blanche/works/labor-taxonomy-005.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Labor Taxonomy 006",
    "year": 2026,
    "series": "The Discrepancy (Gross to Net)",
    "work": "the-discrepancy",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed print on canvas, black & red ink",
    "dimensions": "40 × 55 cm",
    "image": "/images/projects/toile-blanche/works/labor-taxonomy-006.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Mean Exposure (installation view)",
    "year": 2026,
    "series": "Mean Exposure (The Spectacle)",
    "work": "mean-exposure",
    "log": "log-05-transactional-residuals",
    "medium": "Print on aluminium, acrylic paint",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/installation-mean-exposure-front.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "Mean Exposure (installation view, Toile Blanche Contemporary)",
    "year": 2026,
    "series": "Mean Exposure (The Spectacle)",
    "work": "mean-exposure",
    "log": "log-05-transactional-residuals",
    "medium": "Print on aluminium, acrylic paint",
    "dimensions": "",
    "image": "/images/projects/toile-blanche/works/installation-mean-exposure-room.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "The Liability (installation view, Toile Blanche Contemporary)",
    "year": 2026,
    "series": "The Liability (Collateral)",
    "work": "the-liability",
    "log": "log-02-fiscal-architecture",
    "medium": "Vacuum-sealed documents",
    "dimensions": "40 × 30 cm",
    "image": "/images/projects/toile-blanche/works/installation-the-liability-tbc.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  },
  {
    "title": "The Service Agreement (installation view, Toile Blanche Contemporary)",
    "year": 2026,
    "series": "The Service Agreement (Lobby Flowers)",
    "work": "the-service-agreement",
    "log": "log-02-fiscal-architecture",
    "medium": "Framed legal contract, fresh flowers in vase",
    "dimensions": "100 × 140 cm",
    "image": "/images/projects/toile-blanche/works/installation-the-service-agreement-tbc.jpg",
    "tbcUrl": "https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/"
  }
];

export const worksForLog = (log: string): TBWork[] => toileBlancheWorks.filter((w) => w.log === log);
