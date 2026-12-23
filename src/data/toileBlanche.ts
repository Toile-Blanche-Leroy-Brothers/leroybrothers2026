/**
 * Toile Blanche: single source for the project page, the homepage logs and (later) the log and work pages.
 * Edit works here, in all three languages; nothing else describes them.
 * The project page text (projectPageContent in EN, FR and NL) is generated from this file by toileBlancheContent().
 */
import type { Lang } from "@/i18n";

export type Tr = Record<Lang, string>;

export interface TBLogRecord {
  number: string;
  /** Anchor id on the project page, linked from the homepage, e.g. "log-02-fiscal-architecture" */
  anchor: string;
  title: Tr;
  summary: Tr;
  /** Photo of a produced work, shown on the homepage tile */
  image?: string;
}

export interface TBWorkRecord {
  /** Stable id, future URL: /project/toile-blanche/works/<id> */
  id: string;
  /** Log anchor, or "legal-instruments" */
  section: string;
  /** Title as shown in every language, e.g. "The Discrepancy (Gross to Net)" */
  title: string;
  /** Materials, dimensions, edition */
  details: Tr;
  /** What the work is (may hold several lines) */
  text: Tr;
  /** Production status line, e.g. "Produced." */
  status: Tr;
}

export const LEGAL_SECTION = "legal-instruments";

export const tbIntro: Tr = {
  "en": "An Institution as Readymade\n\nInstitutional readymade, durational. Saint-Paul-de-Vence, France.\nDesignated 30 April 2026 - ongoing.\n\nA hotel in continuous operation since 2004. Twenty-two suites, two restaurants, seven pools, a full operational staff, active debt instruments, and a Michelin Key earned through standard inspection criteria.\n\nOn 30 April 2026, a cast brass plaque was installed on the exterior facade. It reads:\n\nLEROY BROTHERS\nTOILE BLANCHE, 2026\nSite-specific durational ecosystem.\nArchitectural substrate, cultivated biomass, linen inventory, service labor, circulating capital, and transient biological occupancy.\n43.7011° N, 7.1211° E\nVariable dimensions (17.576m² - 24/24h)\n\nThe plaque is the wall label for the entire building. From that date, everything inside the threshold, staff, guests, inventory, tax returns, maintenance cycles, debt instruments, biological residue, is classified as sculptural material.\n\nThe designation exempts the hotel from nothing. Zoning law, labor contracts, health regulations, insurance requirements, and debt instruments continue to apply. Revenue is generated. Salaries are paid. Materials degrade. Contracts expire. Obligations renew. The work proposes no alternative to these conditions. It documents their persistence.\n\nAuthorship is limited to the establishment of initial parameters. All subsequent outcomes are determined by contractual dependencies, maintenance cycles, market conditions, and administrative enforcement.",
  "fr": "Une institution comme ready-made\n\nReady-made institutionnel, durationnel. Saint-Paul-de-Vence, France.\nDésigné le 30 avril 2026, en cours.\n\nUn hôtel en activité continue depuis 2004. Vingt-deux suites, deux restaurants, sept piscines, un personnel d'exploitation complet, des instruments de dette actifs et une Clé Michelin obtenue selon les critères d'inspection habituels.\n\nLe 30 avril 2026, une plaque en laiton coulé a été posée sur la façade extérieure. On peut y lire :\n\nLEROY BROTHERS\nTOILE BLANCHE, 2026\nSite-specific durational ecosystem.\nArchitectural substrate, cultivated biomass, linen inventory, service labor, circulating capital, and transient biological occupancy.\n43.7011° N, 7.1211° E\nVariable dimensions (17.576m² - 24/24h)\n\n(Écosystème durationnel in situ. Substrat architectural, biomasse cultivée, inventaire de linge, travail de service, capital circulant et occupation biologique transitoire. Dimensions variables.)\n\nLa plaque est le cartel de tout le bâtiment. À partir de cette date, tout ce qui se trouve au-delà du seuil, le personnel, les clients, l'inventaire, les déclarations fiscales, les cycles d'entretien, les instruments de dette, les résidus biologiques, est classé comme matériau sculptural.\n\nLa désignation n'exempte l'hôtel de rien. Le droit de l'urbanisme, les contrats de travail, les règles d'hygiène, les obligations d'assurance et les instruments de dette continuent de s'appliquer. Des recettes sont générées. Des salaires sont versés. Les matériaux se dégradent. Les contrats expirent. Les obligations se renouvellent. L'œuvre ne propose aucune alternative à ces conditions. Elle documente leur persistance.\n\nLa paternité de l'œuvre se limite à la fixation des paramètres initiaux. Tous les résultats ultérieurs sont déterminés par les dépendances contractuelles, les cycles d'entretien, les conditions du marché et l'application administrative.",
  "nl": "Een instelling als readymade\n\nInstitutionele readymade, duurwerk. Saint-Paul-de-Vence, Frankrijk.\nAangewezen op 30 april 2026, lopend.\n\nEen hotel dat sinds 2004 onafgebroken in bedrijf is. Tweeëntwintig suites, twee restaurants, zeven zwembaden, een volledig operationeel team, lopende schuldinstrumenten en een Michelin Key, behaald volgens de gewone inspectiecriteria.\n\nOp 30 april 2026 werd op de buitengevel een plaquette in gegoten messing aangebracht. Daarop staat:\n\nLEROY BROTHERS\nTOILE BLANCHE, 2026\nSite-specific durational ecosystem.\nArchitectural substrate, cultivated biomass, linen inventory, service labor, circulating capital, and transient biological occupancy.\n43.7011° N, 7.1211° E\nVariable dimensions (17.576m² - 24/24h)\n\n(Locatiespecifiek ecosysteem van lange duur. Architecturaal substraat, gecultiveerde biomassa, linneninventaris, dienstverlenende arbeid, circulerend kapitaal en tijdelijke biologische bewoning. Variabele afmetingen.)\n\nDe plaquette is het museumlabel van het hele gebouw. Vanaf die datum wordt alles binnen de drempel, personeel, gasten, inventaris, belastingaangiftes, onderhoudscycli, schuldinstrumenten, biologische resten, geclassificeerd als sculpturaal materiaal.\n\nDe aanwijzing stelt het hotel nergens van vrij. Stedenbouwkundige regels, arbeidscontracten, gezondheidsvoorschriften, verzekeringsverplichtingen en schuldinstrumenten blijven gelden. Er wordt omzet gedraaid. Er worden lonen betaald. Materialen verslijten. Contracten lopen af. Verplichtingen worden verlengd. Het werk stelt geen alternatief voor deze omstandigheden voor. Het documenteert hun voortbestaan.\n\nHet auteurschap beperkt zich tot het vastleggen van de beginparameters. Alle latere uitkomsten worden bepaald door contractuele afhankelijkheden, onderhoudscycli, marktomstandigheden en administratieve handhaving."
};

export const tbSystem: { heading: Tr; text: Tr } = {
  "heading": {
    "en": "THE SYSTEM - SIX LOGS",
    "fr": "LE SYSTÈME - SIX LOGS",
    "nl": "HET SYSTEEM - ZES LOGS"
  },
  "text": {
    "en": "The body of work is organised as an operational audit across six areas of the hotel's infrastructure. Each log extracts works from the running system without modification. Production status is stated per work and updated as the audit proceeds.",
    "fr": "L'ensemble de l'œuvre est organisé comme un audit opérationnel couvrant six domaines de l'infrastructure de l'hôtel. Chaque log extrait des œuvres du système en marche, sans le modifier. L'état de production est indiqué pour chaque œuvre et mis à jour au fil de l'audit.",
    "nl": "Het werk is georganiseerd als een operationele audit van zes onderdelen van de infrastructuur van het hotel. Elke log onttrekt werken aan het draaiende systeem, zonder het te wijzigen. De productiestatus wordt per werk vermeld en bijgewerkt naarmate de audit vordert."
  }
};

export const tbLogs: TBLogRecord[] = [
  {
    "number": "01",
    "anchor": "log-01-entrance",
    "title": {
      "en": "Entrance",
      "fr": "Entrée",
      "nl": "Ingang"
    },
    "summary": {
      "en": "Threshold hardware: the signature, the access protocols, and one deliberate gap in the data.",
      "fr": "Le matériel du seuil : la signature, les protocoles d'accès et une lacune délibérée dans les données.",
      "nl": "De hardware van de drempel: de handtekening, de toegangsprotocollen en één bewuste leemte in de data."
    },
    "image": "/images/projects/toile-blanche/plaque-2026-04-30.png"
  },
  {
    "number": "02",
    "anchor": "log-02-fiscal-architecture",
    "title": {
      "en": "Fiscal Architecture",
      "fr": "Architecture fiscale",
      "nl": "Fiscale architectuur"
    },
    "summary": {
      "en": "The paperwork that keeps the building standing.",
      "fr": "La paperasse qui fait tenir le bâtiment debout.",
      "nl": "Het papierwerk dat het gebouw overeind houdt."
    },
    "image": "/images/projects/toile-blanche/works/installation-the-discrepancy-tbc.jpg"
  },
  {
    "number": "03",
    "anchor": "log-03-consumption-profile",
    "title": {
      "en": "Consumption Profile",
      "fr": "Profil de consommation",
      "nl": "Verbruiksprofiel"
    },
    "summary": {
      "en": "The hotel's metabolism, read live.",
      "fr": "Le métabolisme de l'hôtel, lu en direct.",
      "nl": "Het metabolisme van het hotel, live afgelezen."
    }
  },
  {
    "number": "04",
    "anchor": "log-04-maintenance-waste",
    "title": {
      "en": "Maintenance Waste",
      "fr": "Déchets d'entretien",
      "nl": "Onderhoudsafval"
    },
    "summary": {
      "en": "What the building sheds to stay presentable.",
      "fr": "Ce dont le bâtiment se débarrasse pour rester présentable.",
      "nl": "Wat het gebouw afwerpt om presentabel te blijven."
    },
    "image": "/images/projects/toile-blanche/works/installation-necropolis-tbc.jpg"
  },
  {
    "number": "05",
    "anchor": "log-05-transactional-residuals",
    "title": {
      "en": "Transactional Residuals",
      "fr": "Résidus transactionnels",
      "nl": "Transactionele resten"
    },
    "summary": {
      "en": "What guests leave behind, and what leaves with them.",
      "fr": "Ce que les clients laissent derrière eux, et ce qui part avec eux.",
      "nl": "Wat gasten achterlaten, en wat met hen vertrekt."
    },
    "image": "/images/projects/toile-blanche/works/installation-artifacts-podgorny-room.jpg"
  },
  {
    "number": "06",
    "anchor": "log-06-closing-audit",
    "title": {
      "en": "Closing Audit",
      "fr": "Audit de clôture",
      "nl": "Slotaudit"
    },
    "summary": {
      "en": "The fiscal year, closed and archived.",
      "fr": "L'exercice fiscal, clôturé et archivé.",
      "nl": "Het boekjaar, afgesloten en gearchiveerd."
    },
    "image": "/images/projects/toile-blanche/works/sediment-001.jpg"
  }
];

export const tbWorks: TBWorkRecord[] = [
  {
    "id": "suite-x",
    "section": "log-01-entrance",
    "title": "Suite X (The Gap)",
    "details": {
      "en": "Notarized Protocol of Omission, ink on archival vellum, partially redacted, wax seal, security envelope, wall safe. 40 × 50 cm, framed. Edition 1/1 per annum, renewable.",
      "fr": "Protocole d'omission notarié, encre sur vélin d'archive, partiellement caviardé, sceau de cire, enveloppe de sécurité, coffre-fort mural. 40 × 50 cm, encadré. Édition 1/1 par an, renouvelable.",
      "nl": "Notarieel protocol van weglating, inkt op archiefperkament, deels zwartgemaakt, lakzegel, veiligheidsenveloppe, muurkluis. 40 × 50 cm, ingelijst. Editie 1/1 per jaar, hernieuwbaar."
    },
    "text": {
      "en": "One suite legally withdrawn from commercial inventory for 365 days, priced at its audited annual revenue yield. The collector acquires no access - one unannounced visit, unrecorded. The document is the work.",
      "fr": "Une suite retirée juridiquement de l'inventaire commercial pendant 365 jours, au prix de son rendement annuel audité. Le collectionneur n'acquiert aucun accès, seulement une visite non annoncée et non enregistrée. Le document est l'œuvre.",
      "nl": "Eén suite die voor 365 dagen juridisch uit de commerciële inventaris wordt gehaald, geprijsd op haar geauditeerde jaaromzet. De verzamelaar verwerft geen toegang, enkel één onaangekondigd bezoek dat nergens wordt geregistreerd. Het document is het werk."
    },
    "status": {
      "en": "Open - 1/1 per annum.",
      "fr": "Ouvert, 1/1 par an.",
      "nl": "Open, 1/1 per jaar."
    }
  },
  {
    "id": "the-plaque",
    "section": "log-01-entrance",
    "title": "The Plaque (The Signature)",
    "details": {
      "en": "Cast brass, patinated. Hotel entrance, exterior facade.",
      "fr": "Laiton coulé, patiné. Entrée de l'hôtel, façade extérieure.",
      "nl": "Gegoten messing, gepatineerd. Ingang van het hotel, buitengevel."
    },
    "text": {
      "en": "The wall label for the entire building. The definitive naming of the readymade.",
      "fr": "Le cartel de tout le bâtiment. La nomination définitive du ready-made.",
      "nl": "Het museumlabel van het hele gebouw. De definitieve benoeming van de readymade."
    },
    "status": {
      "en": "Installed 30 April 2026.",
      "fr": "Installée le 30 avril 2026.",
      "nl": "Aangebracht op 30 april 2026."
    }
  },
  {
    "id": "access",
    "section": "log-01-entrance",
    "title": "Access (Protocol)",
    "details": {
      "en": "Michelin Key designation, exterior facade. Dimensions variable - the designation occupies no fixed physical boundary. Unique, non-transferable, contingent on annual Michelin audit.",
      "fr": "Distinction Clé Michelin, façade extérieure. Dimensions variables : la distinction n'occupe aucune limite physique fixe. Unique, non transférable, soumise à l'audit annuel du Michelin.",
      "nl": "Michelin Key-onderscheiding, buitengevel. Afmetingen variabel: de onderscheiding heeft geen vaste fysieke grens. Uniek, niet overdraagbaar, afhankelijk van de jaarlijkse Michelin-audit."
    },
    "text": {
      "en": "The credential designated as a readymade, in its issued form, performing its original function. If Michelin withdraws the designation, the work ceases to exist.",
      "fr": "La distinction désignée comme ready-made, sous sa forme délivrée, remplissant sa fonction d'origine. Si le Michelin retire la distinction, l'œuvre cesse d'exister.",
      "nl": "De onderscheiding aangewezen als readymade, in de vorm waarin ze werd uitgereikt, terwijl ze haar oorspronkelijke functie vervult. Als Michelin de onderscheiding intrekt, houdt het werk op te bestaan."
    },
    "status": {
      "en": "Permanent installation. Not available for loan or exhibition. Documented by catalogue entry only.",
      "fr": "Installation permanente. Ni prêt ni exposition. Documentée uniquement par sa notice de catalogue.",
      "nl": "Permanente installatie. Niet beschikbaar voor bruikleen of tentoonstelling. Enkel gedocumenteerd via een catalogusnotitie."
    }
  },
  {
    "id": "total-access",
    "section": "log-01-entrance",
    "title": "Total Access (Sealed)",
    "details": {
      "en": "Active RFID master key card (13.56 MHz), travertine block, bulletproof polycarbonate, server protocol.",
      "fr": "Carte passe-partout RFID active (13,56 MHz), bloc de travertin, polycarbonate pare-balles, protocole serveur.",
      "nl": "Actieve RFID-loper (13,56 MHz), blok travertijn, kogelwerend polycarbonaat, serverprotocol."
    },
    "text": {
      "en": "The master key to every suite, office, and the data server, sealed. To use it is to destroy it.",
      "fr": "Le passe-partout de chaque suite, de chaque bureau et du serveur de données, scellé. L'utiliser, c'est le détruire.",
      "nl": "De loper van elke suite, elk kantoor en de dataserver, verzegeld. Wie hem gebruikt, vernietigt hem."
    },
    "status": {
      "en": "Produced.",
      "fr": "Produite.",
      "nl": "Geproduceerd."
    }
  },
  {
    "id": "fiscal-landscape",
    "section": "log-02-fiscal-architecture",
    "title": "Fiscal Landscape (The Ledger)",
    "details": {
      "en": "Hand-embroidered silk thread, gold and charcoal, on king-size hotel linen. 200 × 200 cm. Oak box frame, museum glass.",
      "fr": "Fil de soie brodé à la main, or et anthracite, sur linge de lit d'hôtel king-size. 200 × 200 cm. Caisse américaine en chêne, verre musée.",
      "nl": "Met de hand geborduurd zijden garen, goud en antraciet, op kingsize hotellinnen. 200 × 200 cm. Eiken kastlijst, museumglas."
    },
    "text": {
      "en": "The profit-and-loss statement transcribed in 400 hours of manual embroidery. Revenue in gold. Expenses in grey.",
      "fr": "Le compte de résultat retranscrit en 400 heures de broderie manuelle. Les recettes en or. Les charges en gris.",
      "nl": "De resultatenrekening overgezet in 400 uur handborduurwerk. De inkomsten in goud. De kosten in grijs."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "the-service-agreement",
    "section": "log-02-fiscal-architecture",
    "title": "The Service Agreement (Lobby Flowers)",
    "details": {
      "en": "Framed legal contract, ink on vellum, notary seal, empty pedestal, fresh flowers in vase. 100 × 140 cm, as specified in the legal deed.",
      "fr": "Contrat juridique encadré, encre sur vélin, sceau notarial, socle vide, fleurs fraîches en vase. 100 × 140 cm, selon les termes de l'acte.",
      "nl": "Ingelijst juridisch contract, inkt op perkament, notariszegel, lege sokkel, verse bloemen in vaas. 100 × 140 cm, zoals bepaald in de akte."
    },
    "text": {
      "en": "A sculpture defined by law. The collector maintains the floral inventory in perpetuity.",
      "fr": "Une sculpture définie par le droit. Le collectionneur entretient l'inventaire floral à perpétuité.",
      "nl": "Een sculptuur die door het recht wordt bepaald. De verzamelaar onderhoudt de bloeminventaris voor altijd."
    },
    "status": {
      "en": "Produced.",
      "fr": "Produite.",
      "nl": "Geproduceerd."
    }
  },
  {
    "id": "the-liability",
    "section": "log-02-fiscal-architecture",
    "title": "The Liability (Collateral)",
    "details": {
      "en": "Original deed to the hotel property, the artists' personal bank guarantees, notarized loan agreements, vacuum-sealed in industrial polyamide. 40 × 30 cm.",
      "fr": "Acte de propriété original de l'hôtel, garanties bancaires personnelles des artistes, contrats de prêt notariés, scellés sous vide dans du polyamide industriel. 40 × 30 cm.",
      "nl": "Originele eigendomsakte van het hotel, persoonlijke bankwaarborgen van de kunstenaars, notariële leningsovereenkomsten, vacuüm verzegeld in industrieel polyamide. 40 × 30 cm."
    },
    "text": {
      "en": "Most institutional critique is a risk-free simulation; here the financial exposure is real. The deeds and guarantees that keep the institution alive, presented as forensic evidence.",
      "fr": "La plupart des critiques institutionnelles sont des simulations sans risque ; ici, l'exposition financière est réelle. Les actes et garanties qui maintiennent l'institution en vie, présentés comme des pièces à conviction.",
      "nl": "De meeste institutionele kritiek is een risicoloze simulatie; hier is de financiële blootstelling echt. De aktes en waarborgen die de instelling in leven houden, voorgesteld als forensisch bewijsmateriaal."
    },
    "status": {
      "en": "Produced - by application only.",
      "fr": "Produite, sur demande uniquement.",
      "nl": "Geproduceerd, enkel op aanvraag."
    }
  },
  {
    "id": "the-discrepancy",
    "section": "log-02-fiscal-architecture",
    "title": "The Discrepancy (Gross to Net)",
    "details": {
      "en": "Labor Taxonomy 001-006. Framed print on canvas, black and red ink. 40 × 55 cm each.",
      "fr": "Labor Taxonomy 001-006. Tirage encadré sur toile, encre noire et rouge. 40 × 55 cm chacun.",
      "nl": "Labor Taxonomy 001-006. Ingelijste print op doek, zwarte en rode inkt. 40 × 55 cm elk."
    },
    "text": {
      "en": "Payslips annotated to expose the real cost of labour and the weight of deductions: the gap between what the institution pays and what the employee receives.",
      "fr": "Des bulletins de salaire annotés pour révéler le coût réel du travail et le poids des prélèvements : l'écart entre ce que paie l'institution et ce que perçoit le salarié.",
      "nl": "Loonstroken geannoteerd om de werkelijke kost van arbeid en het gewicht van de inhoudingen bloot te leggen: de kloof tussen wat de instelling betaalt en wat de werknemer ontvangt."
    },
    "status": {
      "en": "Produced.",
      "fr": "Produite.",
      "nl": "Geproduceerd."
    }
  },
  {
    "id": "live-feed",
    "section": "log-03-consumption-profile",
    "title": "Live Feed (Consumption)",
    "details": {
      "en": "Networked thermal receipt printer, endless paper roll, live API connection.",
      "fr": "Imprimante thermique en réseau, rouleau de papier sans fin, connexion API en direct.",
      "nl": "Netwerkprinter op thermisch papier, eindeloze papierrol, live API-verbinding."
    },
    "text": {
      "en": "Every transaction prints in real time. The paper accumulates uncut.",
      "fr": "Chaque transaction s'imprime en temps réel. Le papier s'accumule sans être coupé.",
      "nl": "Elke transactie wordt in real time afgedrukt. Het papier stapelt zich op zonder te worden afgescheurd."
    },
    "status": {
      "en": "Forthcoming - requires installation context.",
      "fr": "À venir, nécessite un contexte d'installation.",
      "nl": "Binnenkort, vereist een installatiecontext."
    }
  },
  {
    "id": "metabolism",
    "section": "log-03-consumption-profile",
    "title": "Metabolism (50Hz)",
    "details": {
      "en": "Vertical 4K screen, custom data visualisation software, live smart-meter connection.",
      "fr": "Écran 4K vertical, logiciel de visualisation de données sur mesure, connexion en direct au compteur intelligent.",
      "nl": "Verticaal 4K-scherm, software voor datavisualisatie op maat, live verbinding met de slimme meter."
    },
    "text": {
      "en": "The hotel's electricity and water consumption drawn as a continuous EKG line.",
      "fr": "La consommation d'électricité et d'eau de l'hôtel tracée comme une ligne d'électrocardiogramme continue.",
      "nl": "Het elektriciteits- en waterverbruik van het hotel getekend als een doorlopende hartslaglijn."
    },
    "status": {
      "en": "Forthcoming - requires installation context.",
      "fr": "À venir, nécessite un contexte d'installation.",
      "nl": "Binnenkort, vereist een installatiecontext."
    }
  },
  {
    "id": "occupancy",
    "section": "log-03-consumption-profile",
    "title": "Occupancy (The Grid)",
    "details": {
      "en": "Honed Thassos white marble milled to 2 mm, IoT micro-controllers, custom LED array. 100 × 100 × 10 cm, wall-mounted.",
      "fr": "Marbre blanc de Thassos adouci, fraisé à 2 mm, microcontrôleurs IoT, matrice LED sur mesure. 100 × 100 × 10 cm, mural.",
      "nl": "Gezoet wit Thassos-marmer, gefreesd tot 2 mm, IoT-microcontrollers, led-matrix op maat. 100 × 100 × 10 cm, aan de muur."
    },
    "text": {
      "en": "Real-time occupancy data transmitted through the grain of the stone. Human presence as binary status.",
      "fr": "Les données d'occupation en temps réel transmises à travers le grain de la pierre. La présence humaine comme état binaire.",
      "nl": "Bezettingsdata in real time, doorgegeven door de nerf van de steen. Menselijke aanwezigheid als binaire status."
    },
    "status": {
      "en": "Forthcoming - requires installation context.",
      "fr": "À venir, nécessite un contexte d'installation.",
      "nl": "Binnenkort, vereist een installatiecontext."
    }
  },
  {
    "id": "table-0",
    "section": "log-03-consumption-profile",
    "title": "Table 0 (Ghost Service)",
    "details": {
      "en": "Synced video installation, black and white. 90 minutes. Active daily, 12:00-14:30.",
      "fr": "Installation vidéo synchronisée, noir et blanc. 90 minutes. Active chaque jour, de 12h00 à 14h30.",
      "nl": "Gesynchroniseerde video-installatie, zwart-wit. 90 minuten. Dagelijks actief, van 12.00 tot 14.30 uur."
    },
    "text": {
      "en": "A complete Michelin lunch service performed to an empty table. Real inventory. Real labor. No guest.",
      "fr": "Un service de déjeuner Michelin complet, joué devant une table vide. Un vrai inventaire. Un vrai travail. Aucun client.",
      "nl": "Een volledige Michelin-lunchservice, uitgevoerd voor een lege tafel. Echte inventaris. Echte arbeid. Geen gast."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "the-filter",
    "section": "log-04-maintenance-waste",
    "title": "The Filter (Aggregate)",
    "details": {
      "en": "Used industrial pool filter cartridge, polypropylene, polyester, biological residue, plexiglass vitrine.",
      "fr": "Cartouche filtrante industrielle usagée de piscine, polypropylène, polyester, résidus biologiques, vitrine en plexiglas.",
      "nl": "Gebruikte industriële filterpatroon van het zwembad, polypropyleen, polyester, biologische resten, plexiglazen vitrine."
    },
    "text": {
      "en": "The pool's filtration organ extracted after a full cycle: skin cells, hair, sunscreen, dissolved pharmaceuticals. The guest population rendered as biological residue.",
      "fr": "L'organe de filtration de la piscine, extrait après un cycle complet : cellules de peau, cheveux, crème solaire, médicaments dissous. La population des clients rendue sous forme de résidu biologique.",
      "nl": "Het filterorgaan van het zwembad, verwijderd na een volledige cyclus: huidcellen, haar, zonnecrème, opgeloste geneesmiddelen. De gastenpopulatie weergegeven als biologisch residu."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "chromatic-mean",
    "section": "log-04-maintenance-waste",
    "title": "Chromatic Mean (Standard Deviation)",
    "details": {
      "en": "Oil and digital pigment print on linen. 200 × 200 cm.",
      "fr": "Huile et impression pigmentaire numérique sur lin. 200 × 200 cm.",
      "nl": "Olieverf en digitale pigmentprint op linnen. 200 × 200 cm."
    },
    "text": {
      "en": "A monochrome average of the institution's visual record, with a hidden strip revealing the divergent data deleted to reach it.",
      "fr": "Une moyenne monochrome des archives visuelles de l'institution, avec une bande cachée qui révèle les données divergentes supprimées pour l'obtenir.",
      "nl": "Een monochroom gemiddelde van het beeldarchief van de instelling, met een verborgen strook die de afwijkende data toont die werden gewist om het te bereiken."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "shadow-inventory",
    "section": "log-04-maintenance-waste",
    "title": "Shadow Inventory (Solar Burns)",
    "details": {
      "en": "Cyanotype on watercolor paper, exposed to 60 minutes of UV radiation. Grid of 12, each 50 × 60 cm.",
      "fr": "Cyanotype sur papier aquarelle, exposé à 60 minutes de rayonnement UV. Grille de 12, chacun 50 × 60 cm.",
      "nl": "Cyanotypie op aquarelpapier, 60 minuten blootgesteld aan uv-straling. Raster van 12, elk 50 × 60 cm."
    },
    "text": {
      "en": "The hotel's operational skeleton, cleavers, chains, master keys, exposed directly to Mediterranean sunlight.",
      "fr": "Le squelette opérationnel de l'hôtel, couperets, chaînes, passe-partout, exposé directement au soleil méditerranéen.",
      "nl": "Het operationele skelet van het hotel, hakmessen, kettingen, lopers, rechtstreeks blootgesteld aan het mediterrane zonlicht."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "solar-erosion",
    "section": "log-04-maintenance-waste",
    "title": "Solar Erosion (Suite i3)",
    "details": {
      "en": "Cotton drapery from original hotel inventory, UV radiation, time. 280 × 300 cm unfolded.",
      "fr": "Rideaux en coton issus de l'inventaire d'origine de l'hôtel, rayonnement UV, temps. 280 × 300 cm déplié.",
      "nl": "Katoenen gordijnen uit de oorspronkelijke inventaris van het hotel, uv-straling, tijd. 280 × 300 cm opengevouwen."
    },
    "text": {
      "en": "The sun drawing on the curtains of Suite i3. The work accumulates without intervention.",
      "fr": "Le soleil qui dessine sur les rideaux de la suite i3. L'œuvre s'accumule sans intervention.",
      "nl": "De zon die tekent op de gordijnen van suite i3. Het werk groeit zonder ingreep."
    },
    "status": {
      "en": "Ongoing - durational.",
      "fr": "En cours, durationnelle.",
      "nl": "Lopend, duurwerk."
    }
  },
  {
    "id": "necropolis",
    "section": "log-04-maintenance-waste",
    "title": "Necropolis (Deadhead)",
    "details": {
      "en": "Deadhead 001 Rosemary, Deadhead 002 Olive tree, Deadhead 003 Lavender. Dried rosemary, olive twigs and lavender from the hotel grounds, perspex box. 30 × 30 × 30 cm each.",
      "fr": "Deadhead 001 Rosemary, Deadhead 002 Olive tree, Deadhead 003 Lavender. Romarin, rameaux d'olivier et lavande séchés du domaine de l'hôtel, boîte en plexiglas. 30 × 30 × 30 cm chacune.",
      "nl": "Deadhead 001 Rosemary, Deadhead 002 Olive tree, Deadhead 003 Lavender. Gedroogde rozemarijn, olijftakjes en lavendel van het hoteldomein, plexiglazen doos. 30 × 30 × 30 cm elk."
    },
    "text": {
      "en": "A full season of pruning waste from the gardens, archived: the plant loss behind a flawless Mediterranean setting.",
      "fr": "Une saison entière de tailles du jardin, archivée : la perte végétale derrière un décor méditerranéen parfait.",
      "nl": "Een volledig seizoen snoeiafval uit de tuin, gearchiveerd: het plantenverlies achter een onberispelijk mediterraan decor."
    },
    "status": {
      "en": "Produced.",
      "fr": "Produite.",
      "nl": "Geproduceerd."
    }
  },
  {
    "id": "petrified-inventory",
    "section": "log-04-maintenance-waste",
    "title": "Petrified Inventory (Day 0)",
    "details": {
      "en": "500 kg of used hotel linens, sheets, towels, robes, industrial Portland cement, steel rebar. 60 × 60 × 180 cm.",
      "fr": "500 kg de linge d'hôtel usagé, draps, serviettes, peignoirs, ciment Portland industriel, armatures en acier. 60 × 60 × 180 cm.",
      "nl": "500 kg gebruikt hotellinnen, lakens, handdoeken, badjassen, industrieel portlandcement, stalen wapening. 60 × 60 × 180 cm."
    },
    "text": {
      "en": "A single 24-hour occupancy cycle, cast and made permanent.",
      "fr": "Un seul cycle d'occupation de 24 heures, coulé et rendu permanent.",
      "nl": "Eén enkele bezettingscyclus van 24 uur, gegoten en permanent gemaakt."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "the-sleeper",
    "section": "log-05-transactional-residuals",
    "title": "The Sleeper (Impression)",
    "details": {
      "en": "Polished stainless steel. 80 × 45 × 20 cm.",
      "fr": "Acier inoxydable poli. 80 × 45 × 20 cm.",
      "nl": "Gepolijst roestvrij staal. 80 × 45 × 20 cm."
    },
    "text": {
      "en": "A hotel pillow made permanent in polished steel, holding the precise impression of a human head.",
      "fr": "Un oreiller d'hôtel rendu permanent en acier poli, qui garde l'empreinte exacte d'une tête humaine.",
      "nl": "Een hotelkussen, permanent gemaakt in gepolijst staal, met de precieze afdruk van een menselijk hoofd."
    },
    "status": {
      "en": "Produced.",
      "fr": "Produite.",
      "nl": "Geproduceerd."
    }
  },
  {
    "id": "witness-your-guest",
    "section": "log-05-transactional-residuals",
    "title": "Witness Your Guest",
    "details": {
      "en": "India ink and graphite on hotel letterpress stationery, cotton rag. Grid of 12 framed works, each 21 × 30 cm.",
      "fr": "Encre de Chine et graphite sur papier à en-tête de l'hôtel imprimé en typographie, chiffon de coton. Grille de 12 œuvres encadrées, chacune 21 × 30 cm.",
      "nl": "Oost-Indische inkt en grafiet op hotelbriefpapier in boekdruk, katoenen lompenpapier. Raster van 12 ingelijste werken, elk 21 × 30 cm."
    },
    "text": {
      "en": "Original guest registration cards. Every identifying coordinate obliterated. The guest becomes a rectangle.",
      "fr": "Les fiches d'enregistrement originales des clients. Toute coordonnée permettant l'identification est effacée. Le client devient un rectangle.",
      "nl": "De originele inschrijvingskaarten van gasten. Elk identificerend gegeven uitgewist. De gast wordt een rechthoek."
    },
    "status": {
      "en": "Produced - ongoing.",
      "fr": "Produite, en cours.",
      "nl": "Geproduceerd, lopend."
    }
  },
  {
    "id": "resolution",
    "section": "log-05-transactional-residuals",
    "title": "Resolution (The Escape)",
    "details": {
      "en": "Oil on linen, industrial safety enamel (red). Triptych, each 150 × 120 cm.",
      "fr": "Huile sur lin, peinture émail de sécurité industrielle (rouge). Triptyque, chaque panneau 150 × 120 cm.",
      "nl": "Olieverf op linnen, industriële veiligheidsemail (rood). Drieluik, elk paneel 150 × 120 cm."
    },
    "text": {
      "en": "Time-fade portraits taken at check-in and check-out. Identity degrades in proportion to length of stay.",
      "fr": "Des portraits pris à l'arrivée et au départ, effacés par le temps. L'identité se dégrade en proportion de la durée du séjour.",
      "nl": "Portretten genomen bij aankomst en vertrek, vervaagd door de tijd. De identiteit vervalt in verhouding tot de duur van het verblijf."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "artifacts-of-departure",
    "section": "log-05-transactional-residuals",
    "title": "Artifacts of Departure (The Collection)",
    "details": {
      "en": "Polished bronze, lost-wax cast from original abandoned objects, engraved brass plaque recording ID, date, location, finder and client. Edition of 3 + 1 AP per object. Single casts and Artifacts Tables.",
      "fr": "Bronze poli, coulé à la cire perdue à partir des objets abandonnés d'origine, plaque de laiton gravée indiquant l'identifiant, la date, le lieu, la personne qui l'a trouvé et le client. Édition de 3 + 1 EA par objet. Pièces uniques et Artifacts Tables.",
      "nl": "Gepolijst brons, gegoten volgens de verloren-wasmethode op basis van de oorspronkelijke achtergelaten voorwerpen, gegraveerde messing plaquette met ID, datum, plaats, vinder en klant. Editie van 3 + 1 AP per voorwerp. Afzonderlijke afgietsels en Artifacts Tables."
    },
    "text": {
      "en": "Objects left behind by guests, sunglasses, headphones, a camera, a book, an inflatable duck, granted geological permanence.",
      "fr": "Les objets oubliés par les clients, lunettes de soleil, casques audio, un appareil photo, un livre, un canard gonflable, élevés à la permanence géologique.",
      "nl": "Voorwerpen die gasten achterlieten, zonnebrillen, koptelefoons, een camera, een boek, een opblaaseend, krijgen geologische duurzaamheid."
    },
    "status": {
      "en": "Produced - ongoing.",
      "fr": "Produite, en cours.",
      "nl": "Geproduceerd, lopend."
    }
  },
  {
    "id": "mean-exposure",
    "section": "log-05-transactional-residuals",
    "title": "Mean Exposure (The Spectacle)",
    "details": {
      "en": "Spectacle 1-4. Print on aluminium, acrylic paint. 70 × 120 cm each. Unique works.",
      "fr": "Spectacle 1-4. Tirage sur aluminium, peinture acrylique. 70 × 120 cm chacun. Pièces uniques.",
      "nl": "Spectacle 1-4. Print op aluminium, acrylverf. 70 × 120 cm elk. Unieke werken."
    },
    "text": {
      "en": "Each work superimposes every frame of a reel shot at the hotel into a single image. The subject disappears. What remains is an economy where being there counts less than being seen there.",
      "fr": "Chaque œuvre superpose toutes les images d'un reel tourné à l'hôtel en une seule image. Le sujet s'efface. Il reste une économie où être là compte moins qu'être vu là.",
      "nl": "Elk werk legt alle beelden van een reel, gedraaid in het hotel, over elkaar tot één beeld. Het onderwerp verdwijnt. Wat overblijft is een economie waarin er zijn minder telt dan er gezien worden."
    },
    "status": {
      "en": "Produced.",
      "fr": "Produite.",
      "nl": "Geproduceerd."
    }
  },
  {
    "id": "suite-tone",
    "section": "log-06-closing-audit",
    "title": "Suite Tone (Suite c1)",
    "details": {
      "en": "180g opaque white vinyl, audio recording (40 minutes). 12-inch LP in gatefold sleeve.",
      "fr": "Vinyle blanc opaque 180 g, enregistrement audio (40 minutes). Disque 30 cm sous pochette ouvrante.",
      "nl": "Ondoorzichtig wit vinyl van 180 g, geluidsopname (40 minuten). 12-inch-lp in uitklaphoes."
    },
    "text": {
      "en": "The silence of Suite c1 during verified vacancy - recorded, pressed, and sealed into architectural concrete. The sound of a very expensive room waiting.",
      "fr": "Le silence de la suite c1 pendant une vacance vérifiée, enregistré, pressé et scellé dans du béton architectural. Le son d'une chambre très chère qui attend.",
      "nl": "De stilte van suite c1 tijdens een gecontroleerde leegstand, opgenomen, geperst en verzegeld in architectonisch beton. Het geluid van een heel dure kamer die wacht."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "sediment",
    "section": "log-06-closing-audit",
    "title": "Sediment (The Pathology)",
    "details": {
      "en": "Grand Cru wine sediment, pencil and pigment ink on cotton paper. Series of framed works, each 70 × 100 cm.",
      "fr": "Sédiment de vin Grand Cru, crayon et encre pigmentaire sur papier coton. Série d'œuvres encadrées, chacune 70 × 100 cm.",
      "nl": "Bezinksel van grand-cruwijn, potlood en pigmentinkt op katoenpapier. Reeks ingelijste werken, elk 70 × 100 cm."
    },
    "text": {
      "en": "The dregs of high-value inventory, preserved and mapped. Each work labelled with inventory source, fiscal cost, and time of death.",
      "fr": "La lie d'un inventaire de grande valeur, conservée et cartographiée. Chaque œuvre porte la source d'inventaire, le coût fiscal et l'heure du décès.",
      "nl": "De droesem van hoogwaardige inventaris, bewaard en in kaart gebracht. Elk werk vermeldt de herkomst in de inventaris, de fiscale kostprijs en het tijdstip van overlijden."
    },
    "status": {
      "en": "Produced - ongoing.",
      "fr": "Produite, en cours.",
      "nl": "Geproduceerd, lopend."
    }
  },
  {
    "id": "couvert-the-reduction",
    "section": "log-06-closing-audit",
    "title": "Couvert (The Reduction)",
    "details": {
      "en": "Toile Blanche kitchen food waste, RED Organic ROB dehydration unit, compression, biochar firing. Dimensions variable, determined by annual food waste yield. Edition 1/1 per fiscal year, non-anticipatable.",
      "fr": "Déchets alimentaires des cuisines de Toile Blanche, unité de déshydratation RED Organic ROB, compression, cuisson en biochar. Dimensions variables, déterminées par le volume annuel de déchets alimentaires. Édition 1/1 par exercice fiscal, impossible à anticiper.",
      "nl": "Voedselafval uit de keukens van Toile Blanche, RED Organic ROB-droogunit, compressie, verkoling tot biochar. Afmetingen variabel, bepaald door de jaarlijkse hoeveelheid voedselafval. Editie 1/1 per boekjaar, niet te voorspellen."
    },
    "text": {
      "en": "The hotel's annual culinary output reduced to a single form.",
      "fr": "La production culinaire annuelle de l'hôtel réduite à une seule forme.",
      "nl": "De jaarlijkse culinaire productie van het hotel, herleid tot één vorm."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "couvert-the-breakage",
    "section": "log-06-closing-audit",
    "title": "Couvert (The Breakage)",
    "details": {
      "en": "Broken service glass (mixed origin), beige cement matrix, steel mold. Fixed format, variable internal composition. Editions dated by month and fiscal year; expired editions enter the secondary market.",
      "fr": "Verres de service brisés (origines diverses), matrice de ciment beige, moule en acier. Format fixe, composition interne variable. Éditions datées par mois et par exercice fiscal ; les éditions expirées entrent sur le second marché.",
      "nl": "Gebroken serviesglas (gemengde herkomst), beige cementmatrix, stalen mal. Vast formaat, variabele interne samenstelling. Edities gedateerd per maand en boekjaar; vervallen edities gaan naar de secundaire markt."
    },
    "text": {
      "en": "The season's operational casualties, made permanent.",
      "fr": "Les pertes opérationnelles de la saison, rendues permanentes.",
      "nl": "De operationele slachtoffers van het seizoen, permanent gemaakt."
    },
    "status": {
      "en": "In production.",
      "fr": "En production.",
      "nl": "In productie."
    }
  },
  {
    "id": "the-constructive-obligation",
    "section": "legal-instruments",
    "title": "The Constructive Obligation (99 Years)",
    "details": {
      "en": "Notarized 99-year lease deed, architectural specifications, vacuum-sealed in industrial polyamide. Stainless steel table. Dimensions variable (legal documentation).",
      "fr": "Bail notarié de 99 ans, spécifications architecturales, scellés sous vide dans du polyamide industriel. Table en acier inoxydable. Dimensions variables (documentation juridique).",
      "nl": "Notariële erfpachtakte van 99 jaar, architectonische specificaties, vacuüm verzegeld in industrieel polyamide. Tafel in roestvrij staal. Afmetingen variabel (juridische documentatie)."
    },
    "text": {
      "en": "The acquisition transfers a Real Property Right (Droit Réel) on the periphery of the Toile Blanche installation, granted for 99 years and strictly conditioned on the construction and maintenance of Fondation Toile Blanche, founded jointly with Leroy Brothers. Programming authority is held by the co-founder for the duration of the term; one room is held permanently as archive to the founding system. The artwork is not the building. It is the obligation to build. Once executed, the right survives any transfer of the freehold, including execution of The Exit Strategy; unexecuted, it closes with the sale.",
      "fr": "L'acquisition transfère un droit réel sur la périphérie de l'installation Toile Blanche, consenti pour 99 ans et strictement conditionné à la construction et à l'entretien de la Fondation Toile Blanche, fondée conjointement avec Leroy Brothers. L'autorité de programmation revient au cofondateur pour toute la durée du bail ; une salle est conservée à perpétuité comme archive du système fondateur. L'œuvre n'est pas le bâtiment. C'est l'obligation de construire. Une fois exécuté, le droit survit à toute cession de la pleine propriété, y compris à l'exécution de The Exit Strategy ; non exécuté, il s'éteint avec la vente.",
      "nl": "De aankoop draagt een zakelijk recht (droit réel) over op de rand van de installatie Toile Blanche, verleend voor 99 jaar en strikt verbonden aan de bouw en het onderhoud van de Fondation Toile Blanche, samen met Leroy Brothers opgericht. Het programmeringsgezag ligt voor de volledige looptijd bij de medeoprichter; één zaal blijft voor altijd behouden als archief van het oorspronkelijke systeem. Het kunstwerk is niet het gebouw. Het is de verplichting om te bouwen. Eenmaal uitgevoerd, overleeft het recht elke overdracht van de volle eigendom, ook de uitvoering van The Exit Strategy; niet uitgevoerd, vervalt het met de verkoop."
    },
    "status": {
      "en": "Open - awaiting execution. Binding until 2125 upon execution.",
      "fr": "Ouvert, en attente d'exécution. Contraignant jusqu'en 2125 à compter de l'exécution.",
      "nl": "Open, wacht op uitvoering. Bindend tot 2125 vanaf de uitvoering."
    }
  },
  {
    "id": "the-syndicate",
    "section": "legal-instruments",
    "title": "The Syndicate (Master Protocol No. X/12)",
    "details": {
      "en": "Diptych. Blind-embossed master agreement on twin sheets of 600gsm cotton vellum, graphite, Optium Museum Acrylic, white-washed European oak frames. Two panels, each 70 × 100 × 5 cm. Edition of 12 unique instruments; artist proofs 11/12 and 12/12 held by Leroy Brothers.",
      "fr": "Diptyque. Contrat-cadre gaufré à sec sur deux feuilles de vélin de coton 600 g, graphite, Optium Museum Acrylic, cadres en chêne européen blanchi. Deux panneaux, chacun 70 × 100 × 5 cm. Édition de 12 instruments uniques ; épreuves d'artiste 11/12 et 12/12 conservées par Leroy Brothers.",
      "nl": "Tweeluik. Blindgedrukte raamovereenkomst op twee vellen katoenperkament van 600 g, grafiet, Optium Museum Acrylic, witgekalkte lijsten in Europees eiken. Twee panelen, elk 70 × 100 × 5 cm. Editie van 12 unieke instrumenten; artist's proofs 11/12 en 12/12 in het bezit van Leroy Brothers."
    },
    "text": {
      "en": "The founding act of the Toile Blanche expansion. Panel I is the Obligation: a debt instrument in which the artist is designated Debtor. Panel II is the Equity: entry into Le Cercle des Fondateurs, the permanent founding record, inscribed by hand in graphite. The diptych is the agreement - no separate purchase agreement exists. The corporate documents that flow from it are its administrative consequence. They do not supersede the work. The work supersedes them. A transfer of the institution's equity triggers repayment; the founding position and the diptych are perpetual and unaffected.\nTerms are disclosed privately to invited parties.",
      "fr": "L'acte fondateur de l'extension de Toile Blanche. Le panneau I est l'Obligation : un instrument de dette dans lequel l'artiste est désigné débiteur. Le panneau II est l'Equity : l'entrée dans Le Cercle des Fondateurs, le registre fondateur permanent, inscrite à la main au graphite. Le diptyque est le contrat : il n'existe aucun contrat d'achat séparé. Les documents sociaux qui en découlent en sont la conséquence administrative. Ils ne priment pas sur l'œuvre. L'œuvre prime sur eux. Une cession du capital de l'institution déclenche le remboursement ; la position fondatrice et le diptyque sont perpétuels et n'en sont pas affectés.\nLes conditions sont communiquées en privé aux personnes invitées.",
      "nl": "De stichtingsakte van de uitbreiding van Toile Blanche. Paneel I is de Obligatie: een schuldinstrument waarin de kunstenaar als schuldenaar wordt aangewezen. Paneel II is de Equity: de toetreding tot Le Cercle des Fondateurs, het permanente stichtingsregister, met de hand in grafiet ingeschreven. Het tweeluik is de overeenkomst: er bestaat geen afzonderlijk koopcontract. De vennootschapsdocumenten die eruit voortvloeien zijn er het administratieve gevolg van. Ze gaan niet boven het werk. Het werk gaat boven hen. Een overdracht van het kapitaal van de instelling leidt tot terugbetaling; de stichterspositie en het tweeluik blijven voor altijd bestaan en worden er niet door geraakt.\nDe voorwaarden worden privé meegedeeld aan genodigden."
    },
    "status": {
      "en": "By invitation. Artist role: Debtor.",
      "fr": "Sur invitation. Rôle de l'artiste : débiteur.",
      "nl": "Op uitnodiging. Rol van de kunstenaar: schuldenaar."
    }
  },
  {
    "id": "the-exit-strategy",
    "section": "legal-instruments",
    "title": "The Exit Strategy (100% Equity)",
    "details": {
      "en": "Complete transfer of the Toile Blanche system: the deed to the land, architectural structures, operational protocols and access systems, labor contracts and service agreements, active liabilities and outstanding debt, institutional accreditations including the Michelin Key, and all registered encumbrances. No discrete artwork is conveyed. Upon execution, the artists cease all operational, administrative, and decision-making involvement; no provisions are made for artistic oversight following transfer. The installation continues under new ownership as an active asset. The execution of the transfer constitutes the completion of the work in its authored form.",
      "fr": "Cession complète du système Toile Blanche : le titre de propriété du terrain, les structures architecturales, les protocoles opérationnels et les systèmes d'accès, les contrats de travail et de service, les passifs en cours et la dette restante, les accréditations institutionnelles dont la Clé Michelin, et toutes les charges inscrites. Aucune œuvre distincte n'est cédée. À l'exécution, les artistes cessent toute implication opérationnelle, administrative et décisionnelle ; aucune disposition n'est prévue pour un contrôle artistique après la cession. L'installation se poursuit sous un nouveau propriétaire, comme actif en exploitation. L'exécution de la cession constitue l'achèvement de l'œuvre dans sa forme signée.",
      "nl": "Volledige overdracht van het systeem Toile Blanche: de eigendomsakte van de grond, de architectonische structuren, de operationele protocollen en toegangssystemen, de arbeids- en dienstverleningscontracten, de lopende verplichtingen en de uitstaande schuld, de institutionele erkenningen waaronder de Michelin Key, en alle ingeschreven lasten. Er wordt geen afzonderlijk kunstwerk overgedragen. Bij uitvoering beëindigen de kunstenaars elke operationele, administratieve en beslissende betrokkenheid; er wordt niets voorzien voor artistiek toezicht na de overdracht. De installatie gaat verder onder een nieuwe eigenaar, als actief bedrijf. De uitvoering van de overdracht vormt de voltooiing van het werk in zijn gesigneerde vorm."
    },
    "text": {
      "en": "The only work in the system that carries a price. The price is stated in the founding publication.",
      "fr": "La seule œuvre du système qui porte un prix. Le prix figure dans la publication fondatrice.",
      "nl": "Het enige werk in het systeem met een prijs. De prijs staat in de stichtingspublicatie."
    },
    "status": {
      "en": "Awaiting execution. Artist role upon execution: inactive.",
      "fr": "En attente d'exécution. Rôle de l'artiste à l'exécution : inactif.",
      "nl": "Wacht op uitvoering. Rol van de kunstenaar bij uitvoering: inactief."
    }
  }
];

export const tbLegal: { heading: Tr; intro: Tr; closing: Tr; notice: Tr } = {
  "notice": {
    "en": "These pages document artworks. They are not an offer of securities, a public offering or a solicitation of investment.",
    "fr": "Ces pages documentent des œuvres. Elles ne constituent ni une offre de titres financiers, ni une offre au public, ni une sollicitation d'investissement.",
    "nl": "Deze pagina's documenteren kunstwerken. Ze vormen geen aanbod van effecten, geen openbare aanbieding en geen uitnodiging tot investering."
  },
  "heading": {
    "en": "LEGAL INSTRUMENTS",
    "fr": "INSTRUMENTS JURIDIQUES",
    "nl": "JURIDISCHE INSTRUMENTEN"
  },
  "intro": {
    "en": "The following instruments do not document the institution. They govern it.\n\nTHE CONSTRUCTIVE OBLIGATION establishes what any owner must build.\nTHE SYNDICATE establishes who joins the founding record of the expansion.\nTHE EXIT STRATEGY establishes the conditions under which the Artists' authority terminates.\n\nThese three works are not residues. They are active legal configurations. They operate whether or not this page is read.",
    "fr": "Les instruments suivants ne documentent pas l'institution. Ils la gouvernent.\n\nTHE CONSTRUCTIVE OBLIGATION établit ce que tout propriétaire doit construire.\nTHE SYNDICATE établit qui entre dans le registre fondateur de l'extension.\nTHE EXIT STRATEGY établit les conditions dans lesquelles l'autorité des artistes prend fin.\n\nCes trois œuvres ne sont pas des résidus. Ce sont des configurations juridiques actives. Elles opèrent, que cette page soit lue ou non.",
    "nl": "De volgende instrumenten documenteren de instelling niet. Ze besturen haar.\n\nTHE CONSTRUCTIVE OBLIGATION legt vast wat elke eigenaar moet bouwen.\nTHE SYNDICATE legt vast wie in het stichtingsregister van de uitbreiding wordt opgenomen.\nTHE EXIT STRATEGY legt de voorwaarden vast waaronder het gezag van de kunstenaars eindigt.\n\nDeze drie werken zijn geen resten. Het zijn actieve juridische constructies. Ze werken, of deze pagina nu gelezen wordt of niet."
  },
  "closing": {
    "en": "Toile Blanche, 2026- . Brass, legal instruments, hotel infrastructure, labor, capital, Mediterranean sunlight. Saint-Paul-de-Vence, France. Michelin Key, 2024. Designated 30 April 2026.",
    "fr": "Toile Blanche, 2026- . Laiton, instruments juridiques, infrastructure hôtelière, travail, capital, soleil méditerranéen. Saint-Paul-de-Vence, France. Clé Michelin, 2024. Désigné le 30 avril 2026.",
    "nl": "Toile Blanche, 2026- . Messing, juridische instrumenten, hotelinfrastructuur, arbeid, kapitaal, mediterraans zonlicht. Saint-Paul-de-Vence, Frankrijk. Michelin Key, 2024. Aangewezen op 30 april 2026."
  }
};

export const tbWorksIn = (section: string) => tbWorks.filter((w) => w.section === section);

/** The Toile Blanche overview page text for one language: intro, system and each log's summary (section headings follow src/lib/projectContent.ts). The works live on their log and work pages. */
export const toileBlancheContent = (lang: Lang): string =>
  [
    tbIntro[lang],
    tbSystem.heading[lang],
    tbSystem.text[lang],
    ...tbLogs.flatMap((log) => [`LOG ${log.number} - ${log.title[lang].toLocaleUpperCase(lang)}`, log.summary[lang]]),
    tbLegal.heading[lang],
    tbLegal.intro[lang],
    tbLegal.closing[lang],
  ].join("\n\n");

/** Page of one log, e.g. /project/toile-blanche/logs/fiscal-architecture; the legal section has /project/toile-blanche/legal-instruments. */
export const tbSectionPath = (section: string) =>
  section === LEGAL_SECTION ? "/project/toile-blanche/legal-instruments" : `/project/toile-blanche/logs/${section.replace(/^log-\d{2}-/, "")}`;

/** Page of one work, e.g. /project/toile-blanche/works/the-discrepancy (prefix with the language via localizePath). */
export const tbWorkPath = (id: string) => `/project/toile-blanche/works/${id}`;

