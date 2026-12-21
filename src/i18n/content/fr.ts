/**
 * French translations. Artwork titles, exhibition titles and quotations stay in their original language.
 * The critical essays stay in English (as published in the 2019 monograph).
 */
import type { ContentTr } from "./types";
import projects from "./fr-projects";

const content: ContentTr = {
  projects,

  logs: {
    "log-01-entrance": { title: "Entrée", summary: "Le matériel du seuil : la signature, les protocoles d'accès et une lacune délibérée dans les données." },
    "log-02-fiscal-architecture": { title: "Architecture fiscale", summary: "La paperasse qui fait tenir le bâtiment debout." },
    "log-03-consumption-profile": { title: "Profil de consommation", summary: "Le métabolisme de l'hôtel, lu en direct." },
    "log-04-maintenance-waste": { title: "Déchets d'entretien", summary: "Ce dont le bâtiment se débarrasse pour rester présentable." },
    "log-05-transactional-residuals": { title: "Résidus transactionnels", summary: "Ce que les clients laissent derrière eux, et ce qui part avec eux." },
    "log-06-closing-audit": { title: "Audit de clôture", summary: "L'exercice fiscal, clôturé et archivé." },
  },

  instruments: [
    { title: "The Constructive Obligation", detail: "Ce que tout propriétaire doit construire. 99 ans." },
    { title: "The Syndicate", detail: "Qui finance l'extension et entre dans le registre fondateur." },
    { title: "The Exit Strategy", detail: "Les conditions dans lesquelles l'autorité des artistes prend fin." },
  ],

  series: {
    compositions: {
      description: "Grilles de neuf panneaux construites à partir des images et messages les mieux notés par les utilisateurs, montrées à l'ArtEtazh (Vladivostok) et au MMOMA (Moscou).",
      medium: "Tirages Lambda sur aluminium en caissons acryliques, jusqu'à 180 × 180 cm",
    },
    dissections: { description: "Montrées dans Dissections in the Cloud, Mia&D Singapour avec Shtager Gallery, 2014." },
    "msg-paintings": { description: "Messages d'utilisateurs isolés, composés en panneaux de texte, montrés sous le titre Msg's au Spazio Borgogno, Milan, 2015." },
    "user-portraits": {
      description: "Portraits des utilisateurs les plus actifs de la plateforme, avec leurs propres mots.",
      medium: "Encre de Chine sur toile, 200 × 250 cm",
    },
    "transfer-paintings": {
      description: "Images d'utilisateurs transférées à la main sur toile, comme dans Transfer #422.",
      medium: "Transfert d'impression et acrylique sur toile, jusqu'à 150 × 200 cm",
    },
    decompositions: {
      description: "Images d'utilisateurs décomposées par diagramme de Voronoï jusqu'à ce qu'il ne reste que les mots issus de la reconnaissance d'image. Montrées à l'IFA Gallery, Bruxelles, 2016.",
      medium: "Impression pigmentaire sur toile beaux-arts, jusqu'à 120 × 180 cm",
    },
    segmentations: {
      description: "Montrées dans Segmented Realities, IFA Gallery, Bruxelles, 2021.",
      medium: "Impression jet d'encre sur Dibond avec époxy, accompagnée d'un NFT",
    },
    overlays: { description: "Compositions superposant les images et les textes de plusieurs utilisateurs." },
  },

  mediums: {
    "Vacuum-sealed documents": "Documents scellés sous vide",
    "Framed print on canvas, black & red ink": "Tirage encadré sur toile, encre noire et rouge",
    "Print on aluminium, acrylic paint": "Tirage sur aluminium, peinture acrylique",
    "Acrylic paint / Prints / metal bar": "Peinture acrylique / tirages / barre métallique",
    "Aluminum sculpture": "Sculpture en aluminium",
    "Bronze & brass plaque": "Bronze et plaque de laiton",
    "Bronze & brass plaque, steel table": "Bronze et plaque de laiton, table en acier",
    "Bronze & gold leaf": "Bronze et feuille d'or",
    "Epoxy and prints": "Époxy et tirages",
    "Lavender in perspex box": "Lavande en boîte de plexiglas",
    Marble: "Marbre",
    "Olive prunes in perspex box": "Tailles d'olivier en boîte de plexiglas",
    "Olive prunings in perspex box": "Tailles d'olivier en boîte de plexiglas",
    "Pencil drawing on paper": "Dessin au crayon sur papier",
    "Polished Stainless Steel": "Acier inoxydable poli",
    "Print and epoxy": "Tirage et époxy",
    "Rosemary in perspex box": "Romarin en boîte de plexiglas",
    "Wine stains, pencil & pigment ink on cotton paper": "Taches de vin, crayon et encre pigmentaire sur papier coton",
  },

  venues: [
    ["(19 Dec 2026 to 28 Feb 2027)", "(du 19 déc. 2026 au 28 févr. 2027)"],
    ["(15 to 20 Dec 2026)", "(du 15 au 20 déc. 2026)"],
    ["(December 2026)", "(décembre 2026)"],
    ["(18 Nov to 2 Dec 2013)", "(du 18 nov. au 2 déc. 2013)"],
    ["Egorov and Anna", "Egorov et Anna"],
    ["MMOMA Moscow Museum of Modern Art", "MMOMA, Musée d'art moderne de Moscou"],
    ["ArtEtazh Museum of Modern Art", "Musée d'art moderne ArtEtazh"],
    ["deSingel International Arts Centre", "deSingel, centre international des arts"],
    ["Saint-Jacobs Church", "Église Saint-Jacques"],
    ["Interactive in situ installation for VINCI", "Installation interactive in situ pour VINCI"],
    ["DG Connect (European Commission)", "DG Connect (Commission européenne)"],
    ["Jing'An International Sculpture Exhibition, World Expo", "Exposition internationale de sculpture de Jing'An, Exposition universelle"],
    ["National Palace of Culture", "Palais national de la culture"],
    ["Pukkelpop Music Festival", "Festival Pukkelpop"],
    ["Herkenrode Refuge", "Refuge d'Herkenrode"],
    [". Curated by ", ". Commissariat : "],
    [". With the ", ". Avec les "],
    [". With ", ". Avec "],
    [" with Shtager", " avec Shtager"],
    ["Mia&D Singapore", "Mia&D Singapour"],
    ["Brussels", "Bruxelles"],
    ["Ghent", "Gand"],
    ["Antwerp", "Anvers"],
    ["Saint Petersburg", "Saint-Pétersbourg"],
    ["Vlissingen", "Flessingue"],
    ["Leuven", "Louvain"],
  ],

  publications: {
    "Leroy Brothers: Two Decades of Artistic Collaboration": {
      format: "Monographie, ISBN 978-2-9568110-0-8",
      note: "Les deux premières décennies du collectif, des peintures sur nappes de 1997 aux œuvres d'IA de 2019, avec des textes de Piercarlo Borgogno, Frédéric Altmann, Luc De Vos, Kris Verburgh, Tom De Mette, Sári Stenczer, Marco Bazzini, Alexis Kouzmine-Karavaïeff, Martin Kemble, Ilya Lagutenko et Pieter Jan Valgaeren. Photographies de Leroy Brothers et du Studio Francken.",
      links: { "Read online": "Lire en ligne" },
    },
    "How To Be A Successful Contemporary Artist From A To Z": {
      format: "Livre, 26 chapitres, ISBN 9081718002",
      note: "Un guide de développement personnel satirique sur le monde de l'art, un chapitre par lettre, publié avec l'installation du même nom. Salué par Wim Delvoye.",
      links: { "Read on Medium": "Lire sur Medium", "Buy the book": "Acheter le livre", "The project": "Le projet" },
    },
  },

  criticalTexts: {
    "from-traditional-to-digital": {
      authorRole: "Directeur, Spazio Borgogno, Milan",
      summary: "Introduction de la monographie, par le directeur de la galerie milanaise qui a montré Witness Your World en 2015 et 2016.",
    },
    "the-initial-painting-years": {
      authorRole: "Ancien directeur du CIAC",
      summary: "Sur les toiles à quatre mains de Leroy + Leroy, proches de la Figuration libre, avec des affinités pour Basquiat et Michel Macréau. Extrait du catalogue Carte Blanche, CIAC, 2002.",
    },
    "the-ldv-collection": {
      authorRole: "Écrivain, chanteur de Gorki (1962-2014)",
      summary: "La collaboration Artmann : De Vos a photographié ses journées pendant deux semaines, et ces images sont devenues la base d'une collection de peintures.",
    },
    "what-is-an-artist": {
      authorRole: "Médecin et auteur scientifique",
      summary: "Axel King comme ensemble de paradoxes : le créateur face à l'inspirateur, le métier face à la créativité, quand l'œuvre sort d'un algorithme nourri par les utilisateurs.",
    },
    "ubiquitous-kingdom": {
      authorRole: "Philosophe",
      summary: "Une lecture des plateformes par la philosophie de l'esprit et la théorie de l'acteur-réseau : les utilisateurs deviennent cocréateurs et la frontière entre créativité humaine et technologique s'estompe. La version de la monographie porte sur Axel King, la version en ligne sur Witness Your World.",
    },
    "artist-training-and-artwork-generation": {
      authorRole: "Historienne de l'art, commissaire et critique",
      summary: "Sur le guide de A à Z pour devenir un artiste à succès et sur les plateformes où un logiciel transforme les contributions des utilisateurs en œuvres : auteur, droit d'auteur et rôle des galeries.",
    },
    "testimonies-of-the-network-users": {
      authorRole: "Historien de l'art, critique pour Artribune, président de l'ISIA Firenze (2016-2019)",
      summary: "Écrit pour l'exposition Witness Your World au Spazio Borgogno, Milan : une œuvre collective née en ligne peut-elle revenir au white cube et témoigner encore de son temps ?",
    },
    "deconstruction-series": {
      authorRole: "Fondateur et directeur, IFA Gallery, Bruxelles",
      summary: "Sur la série Deconstruction : des images de la plateforme décomposées par diagramme de Voronoï jusqu'à ce qu'il ne reste que les mots issus de la reconnaissance d'image.",
    },
    "mumiy-troll-for-witness-your-world": {
      authorRole: "Fondateur et directeur, Art Labor Gallery, Shanghai",
      summary: "Comment les frères sont entrés dans sa galerie de Shanghai en 2007, l'exposition personnelle A to Z, et la rencontre avec Ilya Lagutenko qui a mené à des pochettes d'album, des visuels de scène et des expositions muséales en Russie.",
    },
    "mumiy-troll": {
      authorRole: "Fondateur et chanteur de Mumiy Troll",
      summary: "L'histoire vue par le musicien : comment Martin Kemble l'a envoyé voir une exposition de Leroy Brothers à Saint-Paul-de-Vence. Publié avec la pochette de l'album SOS Matrosu (2013) et les visuels de scène réalisés avec Witness Your World.",
    },
    "art-for-the-people": {
      authorRole: "Directeur artistique, City Triennial Hasselt-Genk ; enseignant en droit des médias",
      summary: "Pourquoi il a choisi Witness My Face pour ouvrir la City Triennale 4: Trademarks, en collaboration avec Pukkelpop.",
    },
    "algorithms-the-new-masters": {
      authorRole: "Texte généré à partir d'un premier paragraphe des artistes",
      summary: "Sur The Next WYW. Les artistes ont écrit le premier paragraphe et laissé un générateur de texte écrire la suite, publiée telle quelle.",
    },
  },

  pressItems: {
    "Hinton Magazine": { type: "Article", summary: "Le trio d'artistes belges derrière Toile Blanche et l'hôtel comme environnement artistique immersif." },
    "The London Standard": { type: "Article", summary: "Trois frères à la fois artistes et hôteliers." },
    "Mr & Mrs Smith": { type: "Guide", summary: "Toile Blanche et les frères Leroy, artistes et hôteliers à parts égales." },
    "Time Out Paris": { type: "Article", summary: "Toile Blanche, affaire de famille de trois frères artistes belges, dans la tradition d'art, d'hospitalité et de table de Saint-Paul-de-Vence." },
    "ELLE Belgique": { type: "Article", summary: "Les trois frères Leroy, artistes et hôteliers belges, et la ferme de 200 ans qu'ils ont transformée en hôtel d'art, avec expositions et événements culturels." },
    "Côte Magazine": { type: "Article", summary: "Les frères sur 25 ans de collectif d'artistes numériques et sur la gestion d'un hôtel comme prolongement de leur pratique." },
    "Tablet Hotels Magazine": { type: "Article", summary: "L'hôtel comme toile blanche pour un collectif d'art post-internet." },
    "Al-Tiba9 Contemporary Art": { type: "Entretien", summary: "Witness Your World, les algorithmes et les NFT, le rôle de l'artiste et la marchandisation de l'art, et l'exposition personnelle de 2021 à Bruxelles." },
    "The Calvert Journal": { type: "Actualité", summary: "Le concours Witness Your World pour la pochette de l'album SOS Matrosu de Mumiy Troll, et l'exposition des contributions au Musée d'art moderne de Moscou." },
    Vladivostok3000: { type: "Actualité (en russe)", summary: "Bilan de l'année du musée ArtEtazh : Ilya Lagutenko a présenté SOS Matrosu lors d'une exposition de Leroy Brothers pendant V-ROX, exposition qui a ensuite voyagé à Moscou et à Saint-Pétersbourg." },
  },

  videos: {
    xxudgqngSqg: "MMOMA, Musée d'art moderne de Moscou, avec Ilya Lagutenko.",
    "17149323": "Entretien sur le Jing An Sculpture Project, Shanghai.",
    "17149022": "Le Jing An Sculpture Project, avec Arne Quinze, Jan Fabre et Wim Delvoye.",
    "17149140": "Peter Zhao présente la fonderie.",
    "18501965": "Journal du soir de Shanghai.",
  },
};

export default content;
