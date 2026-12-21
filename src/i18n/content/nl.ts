/**
 * Dutch translations. Artwork titles, exhibition titles and quotations stay in their original language.
 * The critical essays stay in English (as published in the 2019 monograph).
 */
import type { ContentTr } from "./types";
import projects from "./nl-projects";

const content: ContentTr = {
  projects,

  logs: {
    "log-01-entrance": { title: "Ingang", summary: "De hardware van de drempel: de handtekening, de toegangsprotocollen en één bewuste leemte in de data." },
    "log-02-fiscal-architecture": { title: "Fiscale architectuur", summary: "Het papierwerk dat het gebouw overeind houdt." },
    "log-03-consumption-profile": { title: "Verbruiksprofiel", summary: "Het metabolisme van het hotel, live afgelezen." },
    "log-04-maintenance-waste": { title: "Onderhoudsafval", summary: "Wat het gebouw afwerpt om presentabel te blijven." },
    "log-05-transactional-residuals": { title: "Transactionele resten", summary: "Wat gasten achterlaten, en wat met hen vertrekt." },
    "log-06-closing-audit": { title: "Slotaudit", summary: "Het boekjaar, afgesloten en gearchiveerd." },
  },

  instruments: [
    { title: "The Constructive Obligation", detail: "Wat elke eigenaar moet bouwen. 99 jaar." },
    { title: "The Syndicate", detail: "Wie de uitbreiding financiert en in het stichtingsregister wordt opgenomen." },
    { title: "The Exit Strategy", detail: "De voorwaarden waaronder het gezag van de kunstenaars eindigt." },
  ],

  series: {
    compositions: {
      description: "Rasters van negen panelen, opgebouwd uit de best gestemde beelden en berichten van gebruikers, getoond in ArtEtazh (Vladivostok) en MMOMA (Moskou).",
      medium: "Lambdaprints op aluminium in acrylkasten, tot 180 × 180 cm",
    },
    dissections: { description: "Getoond in Dissections in the Cloud, Mia&D Singapore met Shtager Gallery, 2014." },
    "msg-paintings": { description: "Afzonderlijke berichten van gebruikers als tekstpanelen, getoond als Msg's in Spazio Borgogno, Milaan, 2015." },
    "user-portraits": {
      description: "Portretten van de topgebruikers van het platform, met hun eigen woorden.",
      medium: "Oost-Indische inkt op doek, 200 × 250 cm",
    },
    "transfer-paintings": {
      description: "Beelden van gebruikers met de hand op doek overgezet, zoals in Transfer #422.",
      medium: "Transfer van print en acryl op doek, tot 150 × 200 cm",
    },
    decompositions: {
      description: "Beelden van gebruikers ontleed via Voronoi-decompositie, tot enkel de woorden uit de beeldherkenning overblijven. Getoond in IFA Gallery, Brussel, 2016.",
      medium: "Pigmentprint op fine-art-doek, tot 120 × 180 cm",
    },
    segmentations: {
      description: "Getoond in Segmented Realities, IFA Gallery, Brussel, 2021.",
      medium: "Inkjetprint op Dibond met epoxy, uitgegeven met een NFT",
    },
    overlays: { description: "Gelaagde composities van beelden en teksten van verschillende gebruikers." },
  },

  mediums: {
    "Vacuum-sealed documents": "Vacuüm verzegelde documenten",
    "Framed print on canvas, black & red ink": "Ingelijste print op doek, zwarte en rode inkt",
    "Print on aluminium, acrylic paint": "Print op aluminium, acrylverf",
    "Acrylic paint / Prints / metal bar": "Acrylverf / prints / metalen staaf",
    "Aluminum sculpture": "Sculptuur in aluminium",
    "Bronze & brass plaque": "Brons en messing plaquette",
    "Bronze & brass plaque, steel table": "Brons en messing plaquette, stalen tafel",
    "Bronze & gold leaf": "Brons en bladgoud",
    "Epoxy and prints": "Epoxy en prints",
    "Lavender in perspex box": "Lavendel in plexiglazen doos",
    Marble: "Marmer",
    "Olive prunes in perspex box": "Snoeihout van olijfboom in plexiglazen doos",
    "Olive prunings in perspex box": "Snoeihout van olijfboom in plexiglazen doos",
    "Pencil drawing on paper": "Potloodtekening op papier",
    "Polished Stainless Steel": "Gepolijst roestvrij staal",
    "Print and epoxy": "Print en epoxy",
    "Rosemary in perspex box": "Rozemarijn in plexiglazen doos",
    "Wine stains, pencil & pigment ink on cotton paper": "Wijnvlekken, potlood en pigmentinkt op katoenpapier",
  },

  venues: [
    ["(19 Dec 2026 to 28 Feb 2027)", "(19 dec 2026 tot 28 feb 2027)"],
    ["(15 to 20 Dec 2026)", "(15 tot 20 dec 2026)"],
    ["(December 2026)", "(december 2026)"],
    ["(18 Nov to 2 Dec 2013)", "(18 nov tot 2 dec 2013)"],
    ["Egorov and Anna", "Egorov en Anna"],
    ["MMOMA Moscow Museum of Modern Art", "MMOMA, Museum voor Moderne Kunst Moskou"],
    ["ArtEtazh Museum of Modern Art", "ArtEtazh Museum voor Moderne Kunst"],
    ["deSingel International Arts Centre", "deSingel internationale kunstcampus"],
    ["Saint-Jacobs Church", "Sint-Jacobskerk"],
    ["Interactive in situ installation for VINCI", "Interactieve in-situ-installatie voor VINCI"],
    ["DG Connect (European Commission)", "DG Connect (Europese Commissie)"],
    ["Jing'An International Sculpture Exhibition, World Expo", "Internationale beeldententoonstelling Jing'An, Wereldexpo"],
    ["National Palace of Culture", "Nationaal Cultuurpaleis"],
    ["Pukkelpop Music Festival", "Pukkelpop"],
    ["Herkenrode Refuge", "Refugie van Herkenrode"],
    ["City Triennale Hasselt", "Stadstriënnale Hasselt"],
    [". Curated by ", ". Curator: "],
    [". With the ", ". Met de "],
    [". With ", ". Met "],
    [" with Shtager", " met Shtager"],
    ["Brussels", "Brussel"],
    ["Ghent", "Gent"],
    ["Antwerp", "Antwerpen"],
    ["Milan", "Milaan"],
    ["Saint Petersburg", "Sint-Petersburg"],
  ],

  publications: {
    "Leroy Brothers: Two Decades of Artistic Collaboration": {
      format: "Monografie, ISBN 978-2-9568110-0-8",
      note: "De eerste twee decennia van het collectief, van de tafelkleedschilderijen van 1997 tot de AI-werken van 2019, met teksten van Piercarlo Borgogno, Frédéric Altmann, Luc De Vos, Kris Verburgh, Tom De Mette, Sári Stenczer, Marco Bazzini, Alexis Kouzmine-Karavaïeff, Martin Kemble, Ilya Lagutenko en Pieter Jan Valgaeren. Fotografie door Leroy Brothers en Studio Francken.",
      links: { "Read online": "Online lezen" },
    },
    "How To Be A Successful Contemporary Artist From A To Z": {
      format: "Boek, 26 hoofdstukken, ISBN 9081718002",
      note: "Een satirische zelfhulpgids voor de kunstwereld, één hoofdstuk per letter, uitgegeven samen met de gelijknamige installatie. Aanbevolen door Wim Delvoye.",
      links: { "Read on Medium": "Lezen op Medium", "Buy the book": "Koop het boek", "The project": "Het project" },
    },
  },

  criticalTexts: {
    "from-traditional-to-digital": {
      authorRole: "Directeur, Spazio Borgogno, Milaan",
      summary: "Inleiding tot de monografie, door de directeur van de Milanese galerie die Witness Your World in 2015 en 2016 toonde.",
    },
    "the-initial-painting-years": {
      authorRole: "Voormalig directeur, CIAC",
      summary: "Over de vierhandige doeken van Leroy + Leroy, dicht bij de Figuration Libre, met verwantschap met Basquiat en Michel Macréau. Uittreksel uit de catalogus Carte Blanche, CIAC, 2002.",
    },
    "the-ldv-collection": {
      authorRole: "Schrijver, frontman van Gorki (1962-2014)",
      summary: "De samenwerking met Artmann: De Vos fotografeerde twee weken lang zijn dagen, en die beelden werden de basis van een schilderijencollectie.",
    },
    "what-is-an-artist": {
      authorRole: "Arts en wetenschapsauteur",
      summary: "Axel King als een reeks paradoxen: schepper tegenover inspirator, vakmanschap tegenover creativiteit, wanneer het werk uit een algoritme komt dat door gebruikers wordt gevoed.",
    },
    "ubiquitous-kingdom": {
      authorRole: "Filosoof",
      summary: "Leest de platformen vanuit de filosofie van de geest en de actor-netwerktheorie: de gebruikers worden mede-auteurs en de grens tussen menselijke en technologische creativiteit vervaagt. De versie in de monografie gaat over Axel King, de online versie over Witness Your World.",
    },
    "artist-training-and-artwork-generation": {
      authorRole: "Kunsthistorica, curator en criticus",
      summary: "Over de gids van A tot Z om een succesvolle kunstenaar te worden en over de platformen waar software bijdragen van gebruikers omzet in kunstwerken: auteurschap, auteursrecht en de rol van galerieën.",
    },
    "testimonies-of-the-network-users": {
      authorRole: "Kunsthistoricus, criticus voor Artribune, voorzitter van ISIA Firenze (2016-2019)",
      summary: "Geschreven voor de tentoonstelling Witness Your World in Spazio Borgogno, Milaan: kan een collectief werk dat online ontstond terugkeren naar de white cube en nog altijd getuigen van zijn tijd?",
    },
    "deconstruction-series": {
      authorRole: "Oprichter en directeur, IFA Gallery, Brussel",
      summary: "Over de reeks Deconstruction: beelden van het platform ontleed via Voronoi-decompositie, tot enkel de woorden uit de beeldherkenning overblijven.",
    },
    "mumiy-troll-for-witness-your-world": {
      authorRole: "Oprichter en directeur, Art Labor Gallery, Shanghai",
      summary: "Hoe de broers in 2007 zijn galerie in Shanghai binnenstapten, de solotentoonstelling A to Z, en de ontmoeting met Ilya Lagutenko die leidde tot albumhoezen, podiumbeelden en museumtentoonstellingen in Rusland.",
    },
    "mumiy-troll": {
      authorRole: "Oprichter en frontman, Mumiy Troll",
      summary: "Het verhaal van de muzikant: hoe Martin Kemble hem naar een tentoonstelling van Leroy Brothers in Saint-Paul-de-Vence stuurde. Gedrukt bij de hoes van het album SOS Matrosu (2013) en de podiumbeelden gemaakt met Witness Your World.",
    },
    "art-for-the-people": {
      authorRole: "Artistiek directeur, Stadstriënnale Hasselt-Genk; docent mediarecht",
      summary: "Waarom hij Witness My Face koos om de Stadstriënnale 4: Trademarks te openen, in samenwerking met Pukkelpop.",
    },
    "algorithms-the-new-masters": {
      authorRole: "Tekst gegenereerd uit een eerste alinea van de kunstenaars",
      summary: "Over The Next WYW. De kunstenaars schreven de openingsalinea en lieten een tekstgenerator de rest schrijven, ongewijzigd afgedrukt.",
    },
  },

  pressItems: {
    "Hinton Magazine": { type: "Reportage", summary: "Het Belgische kunstenaarstrio achter Toile Blanche en het hotel als immersieve artistieke omgeving." },
    "The London Standard": { type: "Reportage", summary: "Drie broers die zowel kunstenaar als hotelier zijn." },
    "Mr & Mrs Smith": { type: "Gids", summary: "Toile Blanche en de broers Leroy, evenveel kunstenaars als hoteliers." },
    "Time Out Paris": { type: "Reportage", summary: "Toile Blanche als familiezaak van drie Belgische kunstenaarsbroers, in de traditie van kunst, gastvrijheid en eten in Saint-Paul-de-Vence." },
    "ELLE Belgique": { type: "Reportage", summary: "De drie broers Leroy, Belgische kunstenaars en hoteliers, en de 200 jaar oude boerderij die ze tot kunsthotel omvormden, met tentoonstellingen en culturele evenementen." },
    "Côte Magazine": { type: "Reportage", summary: "De broers over 25 jaar als collectief van digitale kunstenaars en over een hotel uitbaten als verlengstuk van hun praktijk." },
    "Tablet Hotels Magazine": { type: "Reportage", summary: "Het hotel als wit doek voor een post-internet kunstcollectief." },
    "Al-Tiba9 Contemporary Art": { type: "Interview", summary: "Witness Your World, algoritmes en NFT's, de rol van de kunstenaar en de commercialisering van kunst, en de solotentoonstelling van 2021 in Brussel." },
    "The Calvert Journal": { type: "Nieuws", summary: "De Witness Your World-wedstrijd voor de hoes van het album SOS Matrosu van Mumiy Troll, en de tentoonstelling van de inzendingen in het Museum voor Moderne Kunst van Moskou." },
    Vladivostok3000: { type: "Nieuws (Russisch)", summary: "Jaaroverzicht van het ArtEtazh-museum: Ilya Lagutenko stelde SOS Matrosu voor op een tentoonstelling van Leroy Brothers tijdens V-ROX, die daarna naar Moskou en Sint-Petersburg reisde." },
  },

  videos: {
    xxudgqngSqg: "MMOMA, Museum voor Moderne Kunst Moskou, met Ilya Lagutenko.",
    "17149323": "Interview over het Jing An Sculpture Project, Shanghai.",
    "17149022": "Het Jing An Sculpture Project, met Arne Quinze, Jan Fabre en Wim Delvoye.",
    "17149140": "Peter Zhao toont de gieterij.",
    "18501965": "Avondnieuws van Shanghai.",
  },
};

export default content;
