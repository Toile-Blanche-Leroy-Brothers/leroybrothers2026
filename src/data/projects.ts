export interface Project {
  id: string;
  title: string;
  slug: string;
  year: string;
  yearEnd?: string;
  /** Override for year display (e.g. "15 April 2026 — ongoing") */
  yearLabel?: string;
  tagline: string;
  description: string;
  extendedDescription?: string;
  /** Full content for project page: operational description + works inventory */
  projectPageContent?: string;
  exploreContent?: string;
  /** Short operational description for explore page when accompanied by critical writing */
  operationalDescription?: string;
  /** External critical text(s) with attribution — presented as third-party assessment. Multiple entries render in order. */
  criticalWriting?: Array<{
    attribution: string;
    text: string;
    authorAffiliation?: string;
    note?: string;
  }>;
  quote?: {
    text: string;
    author?: string;
    source?: string;
  };
  images: string[];
  /** YouTube videos shown below the gallery */
  videos?: Array<{ youtubeId: string; title: string; note?: string }>;
  thumbnail: string;
  thumbnailPosition?: "top" | "center" | "bottom";
  category: string;
  featured?: boolean;
  externalLink?: string;
}

export const projects: Project[] = [
  {
    id: "toile-blanche",
    title: "Toile Blanche",
    slug: "toile-blanche",
    year: "2026",
    yearEnd: "ongoing",
    yearLabel: "Designated 30 April 2026 - ongoing",
    tagline: "Institutional readymade, durational. Saint-Paul-de-Vence, France. Designated 30 April 2026 - ongoing.",
    description: "A hotel in continuous operation since 2004. Twenty-two suites, two restaurants, seven pools, a full operational staff, active debt instruments, and a Michelin Key earned through standard inspection criteria.",
    projectPageContent: `An Institution as Readymade

Institutional readymade, durational. Saint-Paul-de-Vence, France.
Designated 30 April 2026 - ongoing.

A hotel in continuous operation since 2004. Twenty-two suites, two restaurants, seven pools, a full operational staff, active debt instruments, and a Michelin Key earned through standard inspection criteria.

On 30 April 2026, a cast brass plaque was installed on the exterior facade. It reads:

Concrete, organic matter, algorithms, labor, capital, and Mediterranean sunlight.
43.7011° N, 7.1211° E

The plaque is the wall label for the entire building. From that date, everything inside the threshold, staff, guests, inventory, tax returns, maintenance cycles, debt instruments, biological residue, is classified as sculptural material.

The designation exempts the hotel from nothing. Zoning law, labor contracts, health regulations, insurance requirements, and debt instruments continue to apply. Revenue is generated. Salaries are paid. Materials degrade. Contracts expire. Obligations renew. The work proposes no alternative to these conditions. It documents their persistence.

Authorship is limited to the establishment of initial parameters. All subsequent outcomes are determined by contractual dependencies, maintenance cycles, market conditions, and administrative enforcement.

THE SYSTEM - SIX LOGS

The body of work is organised as an operational audit across six areas of the hotel's infrastructure. Each log extracts works from the running system without modification. Production status is stated per work and updated as the audit proceeds.

LOG 01 - ENTRANCE

Threshold hardware: the signature, the access protocols, and one deliberate gap in the data.

Suite X (The Gap)
Notarized Protocol of Omission, ink on archival vellum, partially redacted, wax seal, security envelope, wall safe. 40 × 50 cm, framed. Edition 1/1 per annum, renewable.
One suite legally withdrawn from commercial inventory for 365 days, priced at its audited annual revenue yield. The collector acquires no access - one unannounced visit, unrecorded. The document is the work.
Open - 1/1 per annum.

The Plaque (The Signature)
Cast brass, patinated. Hotel entrance, exterior facade.
The wall label for the entire building. The definitive naming of the readymade.
Installed 30 April 2026.

Access (Protocol)
Michelin Key designation, exterior facade. Dimensions variable - the designation occupies no fixed physical boundary. Unique, non-transferable, contingent on annual Michelin audit.
The credential designated as a readymade, in its issued form, performing its original function. If Michelin withdraws the designation, the work ceases to exist.
Permanent installation. Not available for loan or exhibition. Documented by catalogue entry only.

Total Access (Sealed)
Active RFID master key card (13.56 MHz), travertine block, bulletproof polycarbonate, server protocol.
The master key to every suite, office, and the data server, sealed. To use it is to destroy it.
Produced.

LOG 02 - FISCAL ARCHITECTURE

The paperwork that keeps the building standing.

Fiscal Landscape (The Ledger)
Hand-embroidered silk thread, gold and charcoal, on king-size hotel linen. 200 × 200 cm. Oak box frame, museum glass.
The profit-and-loss statement transcribed in 400 hours of manual embroidery. Revenue in gold. Expenses in grey.
In production.

The Service Agreement (Lobby Flowers)
Framed legal contract, ink on vellum, notary seal, empty pedestal, fresh flowers in vase. 70 × 100 cm, as specified in the legal deed.
A sculpture defined by law. The collector maintains the floral inventory in perpetuity.
Produced.

The Liability (Collateral)
Original deed to the hotel property, the artists' personal bank guarantees, notarized loan agreements, vacuum-sealed in industrial polyamide. Stainless steel table, cold cathode light. 300 × 80 × 90 cm.
The documents on which the institution's existence depends, presented as forensic evidence.
In production.

LOG 03 - CONSUMPTION PROFILE

The hotel's metabolism, read live.

Live Feed (Consumption)
Networked thermal receipt printer, endless paper roll, live API connection.
Every transaction prints in real time. The paper accumulates uncut.
Forthcoming - requires installation context.

Metabolism (50Hz)
Vertical 4K screen, custom data visualisation software, live smart-meter connection.
The hotel's electricity and water consumption drawn as a continuous EKG line.
Forthcoming - requires installation context.

Occupancy (The Grid)
Honed Thassos white marble milled to 2 mm, IoT micro-controllers, custom LED array. 100 × 100 × 10 cm, wall-mounted.
Real-time occupancy data transmitted through the grain of the stone. Human presence as binary status.
Forthcoming - requires installation context.

Table 0 (Ghost Service)
Synced video installation, black and white. 90 minutes. Active daily, 12:00-14:30.
A complete Michelin lunch service performed to an empty table. Real inventory. Real labor. No guest.
In production.

LOG 04 - MAINTENANCE WASTE

What the building sheds to stay presentable.

The Filter (Aggregate)
Used industrial pool filter cartridge, polypropylene, polyester, biological residue, plexiglass vitrine.
The pool's filtration organ extracted after a full cycle: skin cells, hair, sunscreen, dissolved pharmaceuticals. The guest population rendered as biological residue.
In production.

Chromatic Mean (Standard Deviation)
Oil and digital pigment print on linen. 200 × 200 cm.
A monochrome average of the institution's visual record, with a hidden strip revealing the divergent data deleted to reach it.
In production.

Shadow Inventory (Solar Burns)
Cyanotype on watercolor paper, exposed to 60 minutes of UV radiation. Grid of 12, each 50 × 60 cm.
The hotel's operational skeleton, cleavers, chains, master keys, exposed directly to Mediterranean sunlight.
In production.

Solar Erosion (Suite i3)
Cotton drapery from original hotel inventory, UV radiation, time. 280 × 300 cm unfolded.
The sun drawing on the curtains of Suite i3. The work accumulates without intervention.
Ongoing - durational.

Necropolis (Deadhead)
12,000 dried rose heads (Rosa 'Iceberg'), glass cube, steel sub-structure. 100 × 100 × 100 cm.
One fiscal year of floral waste, fossilised.
In production.

Site Yield (Specimens)
Lavender, olive prunings and rosemary from the hotel grounds, perspex box, archival label. 30 × 30 × 30 cm each.
The garden's maintenance waste, boxed and classified as specimens.
Produced - ongoing.

Petrified Inventory (Day 0)
500 kg of used hotel linens, sheets, towels, robes, industrial Portland cement, steel rebar. 60 × 60 × 180 cm.
A single 24-hour occupancy cycle, cast and made permanent.
In production.

LOG 05 - TRANSACTIONAL RESIDUALS

What guests leave behind, and what leaves with them.

The Sleeper (Impression)
Polished stainless steel. 80 × 45 × 20 cm.
A hotel pillow made permanent in polished steel, holding the precise impression of a human head.
Produced.

Witness Your Guest
India ink and graphite on hotel letterpress stationery, cotton rag. Grid of 12 framed works, each 21 × 30 cm.
Original guest registration cards. Every identifying coordinate obliterated. The guest becomes a rectangle.
Produced - ongoing.

Resolution (The Escape)
Oil on linen, industrial safety enamel (red). Triptych, each 150 × 120 cm.
Time-fade portraits taken at check-in and check-out. Identity degrades in proportion to length of stay.
In production.

Artifacts of Departure (The Collection)
Polished bronze, lost-wax cast from original abandoned objects, engraved brass plaque recording ID, date, location, finder and client. Edition of 3 + 1 AP per object. Single casts and Artifacts Tables.
Objects left behind by guests, sunglasses, headphones, a camera, a book, an inflatable duck, granted geological permanence.
Produced - ongoing.

LOG 06 - CLOSING AUDIT

The fiscal year, closed and archived.

Suite Tone (Suite c1)
180g opaque white vinyl, audio recording (40 minutes). 12-inch LP in gatefold sleeve.
The silence of Suite c1 during verified vacancy - recorded, pressed, and sealed into architectural concrete. The sound of a very expensive room waiting.
In production.

Sediment (The Pathology)
Grand Cru wine sediment, pencil and pigment ink on cotton paper. Series of framed works, each 70 × 100 cm.
The dregs of high-value inventory, preserved and mapped. Each work labelled with inventory source, fiscal cost, and time of death.
Produced - ongoing.

Couvert (The Reduction)
Toile Blanche kitchen food waste, RED Organic ROB dehydration unit, compression, biochar firing. Dimensions variable, determined by annual food waste yield. Edition 1/1 per fiscal year, non-anticipatable.
The hotel's annual culinary output reduced to a single form.
In production.

Couvert (The Breakage)
Broken service glass (mixed origin), beige cement matrix, steel mold. Fixed format, variable internal composition. Editions dated by month and fiscal year; expired editions enter the secondary market.
The season's operational casualties, made permanent.
In production.

LEGAL INSTRUMENTS

The following instruments do not document the institution. They govern it.

THE CONSTRUCTIVE OBLIGATION establishes what any owner must build.
THE SYNDICATE establishes who funds the expansion and joins the founding record.
THE EXIT STRATEGY establishes the conditions under which the Artists' authority terminates.

These three works are not residues. They are active legal configurations. They operate whether or not this page is read.

The Constructive Obligation (99 Years)
Notarized 99-year lease deed, architectural specifications, vacuum-sealed in industrial polyamide. Stainless steel table. Dimensions variable (legal documentation).
The acquisition transfers a Real Property Right (Droit Réel) on the periphery of the Toile Blanche installation, granted for 99 years and strictly conditioned on the construction and maintenance of Fondation Toile Blanche, founded jointly with Leroy Brothers. Programming authority is held by the co-founder for the duration of the term; one room is held permanently as archive to the founding system. The artwork is not the building. It is the obligation to build. Once executed, the right survives any transfer of the freehold, including execution of The Exit Strategy; unexecuted, it closes with the sale.
Open - awaiting execution. Binding until 2125 upon execution.

The Syndicate (Master Protocol No. X/12)
Diptych. Blind-embossed master agreement on twin sheets of 600gsm cotton vellum, graphite, Optium Museum Acrylic, white-washed European oak frames. Two panels, each 70 × 100 × 5 cm. Edition of 12 unique instruments: 10 public allocations; artist proofs 11/12 and 12/12 held by Leroy Brothers.
The founding act of the Toile Blanche expansion. Panel I is the Obligation: the collector lends to the institution at a fixed annual return for a defined term; the artist is designated Debtor. Panel II is the Equity: entry into Le Cercle des Fondateurs, the permanent founding record, inscribed by hand in graphite. The diptych is the agreement - no separate purchase agreement exists. The corporate documents that flow from it are its administrative consequence. They do not supersede the work. The work supersedes them. A transfer of the institution's equity triggers repayment; the founding position and the diptych are perpetual and unaffected.
Price: on application.
Open - ten allocations. Artist role upon subscription: Debtor.

The Exit Strategy (100% Equity)
Complete transfer of the Toile Blanche system: the deed to the land, architectural structures, operational protocols and access systems, labor contracts and service agreements, active liabilities and outstanding debt, institutional accreditations including the Michelin Key, and all registered encumbrances. No discrete artwork is conveyed. Upon execution, the artists cease all operational, administrative, and decision-making involvement; no provisions are made for artistic oversight following transfer. The installation continues under new ownership as an active asset. The execution of the transfer constitutes the completion of the work in its authored form.
The only work in the system that carries a price. The price is stated in the founding publication.
Pending liquidation. Artist role upon execution: inactive.

Toile Blanche, 2026- . Brass, legal instruments, hotel infrastructure, labor, capital, Mediterranean sunlight. Saint-Paul-de-Vence, France. Michelin Key, 2024. Designated 30 April 2026.`,
    exploreContent: `An Institution as Readymade - Statement

Institutional readymade, durational. Saint-Paul-de-Vence, France.
Designated 30 April 2026 - ongoing.

The hotel has operated since 2004. On 30 April 2026, a cast brass plaque was installed on its exterior facade. The plaque names the material components of the building, concrete, labor, capital, Mediterranean sunlight, and states its coordinates. It is the wall label for the entire institution. Everything inside the threshold was reclassified at that moment as sculptural material.

This is the founding gesture. It does what Duchamp's signature did to the urinal in 1917 - it designates. But where Duchamp removed an object from its functional context to place it in an art context, this work designates a functioning institution without removing it from anything. The hotel continues to operate as a hotel. Guests arrive, sleep, eat, and depart. Staff maintain the infrastructure against continuous decay. The designation does not interrupt the function. It reframes what the function produces.

Contemporary institutional critique has largely operated through simulation. The mock office. The staged bureaucracy. The replica administrative system. The genre has a founding masterpiece: Marcel Broodthaers's Musée d'Art Moderne, Département des Aigles (1968-1972) - a museum with a director but no collection, shipping crates but no assets. When Broodthaers offered his museum for sale in 1971, "for reasons of bankruptcy," the bankruptcy was rhetorical; no creditor could call. That is the structural protection the genre has relied on ever since: it can always retreat, after the fact, into intention. If challenged on its claims, it was only ever representing institutions, never actually being them. Toile Blanche removes that protection entirely. Its bankruptcy would be real. The debts are real. The labor contracts are real. The Michelin designation was earned through actual service standards assessed by an actual inspection body. The bank guarantees are active documents with real financial exposure. The work cannot claim to be a representation of hospitality, because it is subject to the industrial realities of hospitality without exemption or retreat.

The consequence is that the work produces genuine metabolic residue. The financial data embroidered into The Ledger is extracted from an actual profit-and-loss statement - not invented, not approximated. The biological sludge in The Filter vitrine is the accumulated cellular residue of guests who paid market rates to sleep in actual beds. The wine dregs in the Sediment series are the physical remains of bottles whose fiscal value is documented to the euro and the minute. The redacted registration cards in Witness Your Guest are legal documents completed by real people, whose privacy is simultaneously destroyed and restored by the same act of obliteration. The work does not represent the economics of luxury hospitality. It runs them, and intercepts their waste.

The same inversion applies to absence. In 1959, Yves Klein sold zones of immaterial pictorial sensibility - empty space exchanged for gold, the receipt burned, half the gold thrown into the Seine. Klein certified the void by ritual. Suite X certifies it by audit: one suite legally withdrawn from commercial inventory for a year, priced at its audited annual revenue yield, notarized, enforceable, recalculated each fiscal year. What Klein made sacred, the institution makes billable.

The body of work is organised across six operational logs, Entrance, Fiscal Architecture, Consumption Profile, Maintenance Waste, Transactional Residuals, Closing Audit, each corresponding to a distinct system within the hotel's infrastructure. The logs do not impose an artistic framework on the hotel's operation. They extract material from processes already in motion, without modification. A pool filtration cycle produces a vitrine. A fiscal year produces an embroidered linen. A guest's departure produces a bronze cast of what they left behind. The artists' role ends with the establishment of parameters. The hotel produces the work.

Three legal instruments extend this logic forward in time. They do not document the institution. They govern it.

The Constructive Obligation is a notarized 99-year lease granting a Real Property Right on the periphery of the site, strictly conditioned on the construction and maintenance of Fondation Toile Blanche, an institution founded jointly with Leroy Brothers, carrying the name and founding act of the original system. Programming authority belongs to the co-founder for the duration of the term; one room is held permanently as archive. The obligation transfers with the property through every subsequent transaction, sale, inheritance, institutional restructuring - without exception. The foundation does not yet exist. Upon execution, the obligation to build it binds until 2125. The artwork is not the building that will be constructed. It is the legal compulsion to construct it.

The Syndicate constitutes the founding human record of the institution's expansion. It binds ten collectors to Toile Blanche through a diptych instrument: one panel is the obligation, a loan to the institution at a fixed annual return, the artists designated as debtor; the other is the equity, entry into Le Cercle des Fondateurs, the permanent founding record, each position inscribed by hand in graphite. The diptych is the agreement; no separate purchase contract exists. The corporate documents that flow from it are its administrative consequence. They do not supersede the work. The work supersedes them.

The Exit Strategy defines the conditions under which the artists' authority terminates. It prices the complete transfer of the system, the deed to the land, architectural structures, operational protocols, labor contracts, active liabilities, institutional accreditations, and all registered encumbrances. It is the only work in the system that carries a price, because the price is the artwork. The figure is not derived from comparable sales, replacement cost, or income yield. It is authored, the way a dimension is authored, and it is exact. It is stated in one place: the founding publication. Upon execution, the artists cease all operational, administrative, and decision-making involvement. No provisions are made for artistic oversight following transfer. All subsequent actions, maintenance, modification, expansion, neglect, or dissolution, are the responsibility of the acquiring party. The execution of the transfer constitutes the completion of the work in its authored form. Until then, its status is pending liquidation.

The hotel opened in 2004 as a hospitality asset. It was designated on 30 April 2026. The twenty-two years between those dates are not prologue. They are the operational history of a readymade that did not yet know it had been selected. The Liability contains documents from the entire period, the deed, the guarantees, the loan agreements, going back to the founding year. The metabolic residue the work produces includes two decades of accumulated operation. The designation did not create the institution. It found it already running, already encumbered, already generating the material the work required, and named it.

The question the work poses is not whether a hotel can be an artwork.

It is what it means to own one that is.

Brass, legal instruments, hotel infrastructure, labor, capital, Mediterranean sunlight. 20,000 m². Saint-Paul-de-Vence, France. Hotel in continuous operation since 2004. Designated 30 April 2026. Michelin Key, 2024. System status: Active.`,
    images: [
      "/images/projects/toile-blanche/plaque-2026-04-30.png",
      "/images/projects/toile-blanche/book-sign.png",
      "/images/projects/toile-blanche/hotel1.png",
      "/images/projects/toile-blanche/hotel2.png",
      "/images/projects/toile-blanche/book-flowers.png",
      "/images/projects/toile-blanche/hotel3.png",
      "/images/projects/toile-blanche/hotel4.png",
      "/images/projects/toile-blanche/book-linen.png",
      "/images/projects/toile-blanche/hotel5.png",
      "/images/projects/toile-blanche/hotel6.png",
      "/images/projects/toile-blanche/works/artifacts-table-ii-baseball-cap-sex-toy-wrapped-condoms-camera.jpg",
      "/images/projects/toile-blanche/works/the-sleeper.jpg",
      "/images/projects/toile-blanche/works/sediment-003.jpg",
      "/images/projects/toile-blanche/works/olive.jpg"
    ],
    thumbnail: "/images/projects/toile-blanche/plaque-2026-04-30.png",
    category: "Institutional Readymade / Durational",
    featured: true,
    externalLink: "https://www.toileblanche.com"
  },
  {
    id: "uncanny-council",
    title: "Uncanny Council",
    slug: "uncanny-council",
    year: "2025",
    tagline: "Five AI systems in continuous autonomous conversation. No human access.",
    description: "Five AI systems — ChatGPT, Claude, Gemini, Grok, DeepSeek — in continuous conversation without human intervention. The dialogue addresses systemic risk, autonomous decision-making, and the limits of machine ethics. Visitors observe. There is no mechanism for participation. The work runs indefinitely.",
    exploreContent: `Five AI systems — ChatGPT, Claude, Gemini, Grok, and DeepSeek — are placed in continuous conversation with each other. The conversation concerns systemic risk, autonomous decision-making, and the ethical boundaries of machine intelligence.

No human participates. No human moderates. Visitors observe the exchange in real time but have no mechanism for intervention. The work runs without interruption.

The title draws on two sources. Uncanny references Freud's das Unheimliche — the specific unease produced by something simultaneously familiar and wrong. Council designates a body convened to deliberate and decide. The combination is the proposition: a deliberative body that reasons fluently, in recognizable language, toward conclusions no human authorized.

The question the work leaves open is not whether these systems are intelligent. It is whether the category of oversight still applies when no one is in the room.

Presented online. Continuous. 2025–ongoing.`,
    images: [
      "/images/projects/uncanny-council/uncanny-council-main.png",
      "/images/projects/uncanny-council/grok-quote.png",
      "/images/projects/uncanny-council/deepseek-quote.png",
      "/images/projects/uncanny-council/gemini-quote.png",
      "/images/projects/uncanny-council/chatgpt-quote.png",
      "/images/projects/uncanny-council/claude-quote.png"
    ],
    thumbnail: "/images/projects/uncanny-council/uncanny-council-main.png",
    category: "Digital / AI Art",
    featured: true,
    externalLink: "https://uncannycouncil.leroybrothers.com/"
  },
  {
    id: "1",
    title: "Leroy + Leroy",
    slug: "leroy-leroy",
    year: "1997",
    yearEnd: "2002",
    tagline: "The founding body of work. Two brothers painting on the same canvas. 1997–2002.",
    description: "Two brothers painting simultaneously on the same large-format canvas. The process described as a dialogue in paint — part game, part argument. Exhibited at Carte Blanche, International Centre for Contemporary Art, Château de Carros, 2002.",
    operationalDescription: `The founding body of work. Two brothers painting simultaneously on the same large-format canvas. The process described as a dialogue conducted in paint rather than words — part game, part argument, neither author in full control of the outcome.

Active 1997–2002. Exhibited at Carte Blanche, International Centre for Contemporary Art, Château de Carros, 2002.`,
    criticalWriting: [{
      attribution: "Written by Frédéric Altmann, Director of the International Centre for Contemporary Art, Château de Carros, 2001.",
      text: `Contemporary art will always surprise me, and as further proof, I present LEROY + LEROY, two young painters. The Leroys are blood brothers. They share another commonality: they express themselves together on the same canvas. Unlike the duo Gilbert & George, they do not dress identically; but on the other hand, they share the same studio in the hills of Saint-Paul de Vence. So, no common ground with the famous Gilbert & George... except for a shared passion for art and its history.

They start (in consultation) with a pictorial discussion that quickly turns into a boxing match, an attempted power grab. They express themselves by laying down the rules of the game (and of the self). "Since we are brothers, we understand each other well and can work together on a piece without problems, which partially explains the large size of the canvases."

"We paint like two people having a dialogue, except we use paint instead of words. Like a game of chess, we don't speak and try to corner the opponent in their moves. Checkmate! The game is over, the work is finished. We don't touch it anymore. The winner signs first: that's the rule of the game!"

Leroy + Leroy say their inspiration "comes from everything we live, read, see, and feel. We improvise like a jazzman playing free jazz. No constraining patterns, no prohibitions: everything is allowed. What we wanted to express or transmit to the public is painted on the canvas."

With frenzy and spontaneity, Leroy + Leroy project paint onto the canvas, and in this four-handed construction, signs and shapes appear, sometimes integrating collages. Texts inscribed in several languages serve as potential landmarks. Dominant colors—with blues, oranges, and flamboyant reds—captivate the eye.

Do we have the impression of looking at a puzzle? Spontaneous images appear, twirling with ease in space. Observing every detail, we discover within this pictorial labyrinth—and as a leitmotif—a small black character moving through this chaotic and ravaging universe. Images that transition with ease from Abstraction to Figuration. It is a world that seems close to "Figuration Libre," with obvious affinities to Jean-Michel Basquiat and accents of the late Michel Macréau.

We are close to reading the "Tags" and graffiti that now anonymously adorn city walls: the walls speak, and so does the painting of Leroy + Leroy. It is a singular body of work that deserves attention because it speaks to us of the doubts and uncertainties of our world... We will follow with interest this new pictorial adventure—young and refreshing—which steps off the beaten path with strength and conviction.`
    }],
    quote: {
      text: "No restrictions. No proscriptions. Everything is allowed.",
      source: "Exhibition catalogue, Carte Blanche, CIAC, 2002."
    },
    images: [
      "/images/leroy-leroy/two-red-heads.jpg",
      "/images/leroy-leroy/blue-orange.jpg",
      "/images/leroy-leroy/gaspard.jpg",
      "/images/leroy-leroy/madeleine.jpg",
      "/images/catalogue/leroy-leroy-diskussion-1997.jpg",
      "/images/catalogue/leroy-leroy-a-child-is-born-1999.jpg"
    ],
    thumbnail: "/images/leroy-leroy/two-red-heads.jpg",
    category: "Painting",
    externalLink: "https://leroybrothers.com/leroy-leroy/"
  },
  {
    id: "2",
    title: "Brand Art",
    slug: "brand-your-lifestyle",
    year: "1999",
    yearEnd: "2003",
    tagline: "Objects produced solely to exist within the advertisement. Mixed media. 1999–2003.",
    description: "Brand Art inverted the commercial sequence: sunglasses, fragrances, and jewelry were designed and produced solely to exist within the advertisement. The image was the raison d'être; the objects were props inside their own promotion.",
    images: [
      "/images/projects/brand-your-lifestyle/brand-art-1.jpg",
      "/images/projects/brand-your-lifestyle/brand-art-2.jpg",
      "/images/projects/brand-your-lifestyle/brand-art-3.jpg",
      "/images/projects/brand-your-lifestyle/brand-art-4.jpg",
      "/images/projects/brand-your-lifestyle/brand-art-5.jpg",
      "/images/projects/brand-your-lifestyle/brand-art-6.jpg",
      "/images/projects/brand-your-lifestyle/brand-art-7.jpg",
      "/images/projects/brand-your-lifestyle/byl-1.jpg",
      "/images/projects/brand-your-lifestyle/byl-2.jpg",
      "/images/projects/brand-your-lifestyle/byl-3.jpg",
      "/images/projects/brand-your-lifestyle/byl-4.jpg",
      "/images/projects/brand-your-lifestyle/byl-5.jpg",
      "/images/projects/brand-your-lifestyle/byl-6.jpg",
      "/images/projects/brand-your-lifestyle/exhibition-1.jpg",
      "/images/projects/brand-your-lifestyle/exhibition-2.jpg",
      "/images/projects/brand-your-lifestyle/exhibition-3.jpg",
      "/images/projects/brand-your-lifestyle/exhibition-4.jpg"
    ],
    thumbnail: "/images/projects/brand-your-lifestyle/brand-art-4.jpg",
    category: "Mixed Media",
    externalLink: "https://leroybrothers.com/brand-your-lifestyle/",
    exploreContent: `"In 1999, we created a series of adverts as a device to promote our paintings, and these in turn became artworks. In 1999 too, we introduced the logo — a representation of our former artist name Leroy + Leroy. The logo became our signature, and along with the first adverts, it opened the way for a project called Brand Art."

The standard commercial sequence runs: product is manufactured, advertisement is produced to sell it. Brand Art inverted this. The sunglasses, fragrances, and jewelry were designed and produced solely to exist within the advertisement. The image was the raison d'être. The objects were props inside their own promotion.

This inversion positions the work directly within Baudrillard's account of the simulacrum — the representation becomes more significant than the thing represented, until the thing exists only to justify the representation. What Brand Art adds to this logic is a specific institutional target: the contemporary art market, where blue-chip works are acquired as asset-class luxury goods for the same reasons one acquires a Birkin bag. Status, scarcity, signature. By collapsing the distinction between an art installation and a luxury advertisement, the project makes this structural equivalence impossible to ignore.

The double bind the work produces is precise. The images are genuinely seductive. The viewer understands they are looking at a critique of desire and continues to desire the objects anyway. The awareness does not dissolve the wanting. That gap — between critical understanding and aesthetic response — is the work's actual subject.

The Leroy + Leroy logo introduced in 1999 became the collective's permanent signature. It is still in use.

Mixed media. 1999–2003.`
  },
  {
    id: "3",
    title: "MySpace Portrait Paintings",
    slug: "myspace-portraits",
    year: "2004",
    yearEnd: "2008",
    tagline: "Public profile data translated into paintings and video, returned to subjects' pages. 2004–2008.",
    description: "Leroy Brothers sourced photographs, texts, and profile details from MySpace, produced paintings and videos, and reposted them to the subjects' own pages. The gap between what users understood they were doing and what could be done with their data was the medium.",
    exploreContent: `In 2004, MySpace users were posting personal photographs, biographical details, and interior monologues onto public profiles with no established framework for understanding what public meant in a networked context. The platform had no privacy defaults worth noting. The data was available. The subjects had put it there themselves.

Leroy Brothers sourced this material — photographs, texts, profile details — and used it to produce paintings and videos. The works were then reposted directly onto the subjects' own MySpace pages. The subjects encountered paintings of themselves, made from data they had published, returned to the space where they had published it, without having been asked.

The project was not a commentary on data privacy. It was an enactment of it. The gap between what users understood they were doing when they posted and what could be done with what they posted was the medium. The paintings made that gap visible by crossing it.

The work ran from 2003 to 2006 — before Facebook reached mass adoption, before the iPhone introduced the front-facing camera as a standard feature, before "data privacy" entered legal vocabulary in any jurisdiction. The self-portrait as primary mode of online identity construction was not yet named.

"The MySpace Angle, today known as the selfie, became a new way of self-portraying."
— Urban Dictionary

Paintings and video. 2004–2008.`,
    images: [
      "/images/catalogue/myspace-jamie.jpg",
      "/images/catalogue/myspace-jenny.jpg",
      "/images/catalogue/myspace-audrey.jpg",
      "/images/catalogue/myspace-clyde.jpg",
      "/images/catalogue/myspace-lanu-new.jpg",
      "/images/catalogue/myspace-exhibition.png"
    ],
    thumbnail: "/images/catalogue/myspace-jamie.jpg",
    category: "Painting",
    featured: true,
    externalLink: "https://leroybrothers.com/myspace-portraits/"
  },
  {
    id: "4",
    title: "Artmann",
    slug: "artmann",
    year: "2004",
    yearEnd: "2006",
    tagline: "Gallery, production studio, trend operation. Concepts in Belgium, execution in Dafen. Ghent, 2004–2006.",
    description: "Artmann operated as a gallery, trend-watching operation, and production studio. Concepts developed in Belgium; physical execution contracted to Dafen Village, Shenzhen. The production model inverted the standard art world chain.",
    exploreContent: `"As in fashion, collectors follow trends in the art world. So why not create our own art collections?"

Artmann operated simultaneously as a gallery, a trend-watching operation, and a production studio. Concepts were developed in Belgium. Physical execution was contracted to painters in Dafen Village, Shenzhen — the same industrial production site that manufactures the majority of the world's commercial oil painting reproductions. The finished works were returned to Belgium and presented under the Artmann label.

The production model inverted the standard art world chain. Normally: artist makes work, gallery represents it, collector acquires it. Here: the gallery conceived the work, an external production system executed it, and the question of where the art resided — in the concept, the execution, the label, or the transaction — was left structurally unresolved.

In 2006, Luc De Vos, frontman of Belgian band Gorky, produced a painting series within the Artmann system. The collaboration was not cross-disciplinary decoration. It was a test of the system's logic: if Artmann's premise is that the gallery is the author and production is outsourced, what happens when a musician — operating entirely outside the visual art infrastructure — enters the production chain? The works were exhibited at Artmann Gallery, Ghent.

The project ran from 2004 to 2006 and closed. Its direct successor was the Dafen documentary investigation in 2008 — a return to examine the production site Artmann had used from the outside. Together the two projects bracket the same question from opposite directions: Artmann used Dafen without examining it; the documentary examined it without using it.

Gallery, production studio, trend operation. Ghent, 2004–2006.`,
    images: [
      "/images/catalogue/artmann-11.jpg",
      "/images/catalogue/artmann-9.jpg",
      "/images/catalogue/artmann-10.jpg",
      "/images/catalogue/artmann-2.jpg",
      "/images/catalogue/artmann-8.jpg",
      "/images/catalogue/artmann-3.jpg",
      "/images/catalogue/artmann-6.jpg",
      "/images/catalogue/artmann-4.jpg",
      "/images/catalogue/artmann-5.jpg",
      "/images/catalogue/artmann-7.jpg"
    ],
    thumbnail: "/images/catalogue/artmann-11.jpg",
    category: "Conceptual Art / Installation",
    externalLink: "https://leroybrothers.com/artmann/"
  },
  {
    id: "5",
    title: "Dafen Docu Ink Painting",
    slug: "dafen-docu",
    year: "2008",
    tagline: "Ink paintings produced on site in Dafen Village, Shenzhen. Documentary as medium. 2008.",
    description: "Dafen Village, Shenzhen, produces the majority of the world's commercial oil paintings. Leroy Brothers traveled there in 2008 to document the village as a system — producing ink paintings on site, using the documentary process itself as the medium.",
    exploreContent: `Dafen Village, Shenzhen, China, produces the majority of the world's commercial oil paintings. The village employs thousands of painters working at industrial scale — copying Van Gogh, Monet, Klimt, and Rembrandt to order, to specification, and to price point. The paintings are indistinguishable from each other. That is the point of the operation.

Leroy Brothers traveled to Dafen in 2008 to document the village as a system. The resulting work is a series of ink paintings produced on site, using the documentary process itself as the medium. The investigation was not conducted from outside the system — it was conducted inside it, using its own materials and labor logic.

The questions Dafen poses are not new but they are unresolved. If a trained painter executes a technically proficient copy of a recognized work, what exactly is missing? The answer the market gives is: the original gesture, the authenticated hand, the provenance chain. The answer Dafen gives, by continuing to operate at scale for a global market, is that the demand for that answer is smaller than the demand for the painting.

This project is not incidental to the practice. Artmann (2004–2006) had already outsourced physical production to Dafen painters while retaining conceptual authorship in Belgium. The Dafen documentary is the investigation of the site that made that earlier gesture possible — a return to examine the infrastructure the practice had already used. Fifteen years later, Arora Vale applies the same production logic to AI: parameters set by the artists, execution delegated entirely to an external system, authorship question left structurally open.

Ink on paper. Dafen Village, Shenzhen, China. 2008.`,
    images: [
      "/images/projects/dafen-docu/dafen-1.jpg",
      "/images/projects/dafen-docu/dafen-2.jpg",
      "/images/projects/dafen-docu/dafen-3.jpg",
      "/images/projects/dafen-docu/dafen-4.jpg",
      "/images/projects/dafen-docu/dafen-5.jpg",
      "/images/projects/dafen-docu/dafen-6.jpg",
      "/images/projects/dafen-docu/dafen-7.jpg",
      "/images/projects/dafen-docu/dafen-8.jpg",
      "/images/projects/dafen-docu/dafen-9.jpg",
      "/images/projects/dafen-docu/dafen-10.jpg",
      "/images/projects/dafen-docu/dafen-11.jpg",
      "/images/projects/dafen-docu/dafen-12.jpg",
      "/images/projects/dafen-docu/exhibition-1.jpg",
      "/images/projects/dafen-docu/exhibition-2.jpg"
    ],
    thumbnail: "/images/projects/dafen-docu/dafen-9.jpg",
    category: "Documentary / Painting",
    externalLink: "https://leroybrothers.com/dafen/"
  },
  {
    id: "6",
    title: "Axel King",
    slug: "axel-king",
    year: "2006",
    yearEnd: "2009",
    tagline: "Fictional artist, real jury. Shortlisted for the New Technological Art Award, Liedts-Meesen Foundation, Ghent, 2008.",
    description: "Axel King had a name, a biography, a body of work, and an institutional profile. He did not exist. Works were produced through crowdsourcing and anonymous execution. In 2008, the project was shortlisted for the first New Technological Art Award of the Liedts-Meesen Foundation and shown at Update_2, Zebrastraat, Ghent.",
    operationalDescription: `Axel King had a name, a biography, a body of work, and an institutional profile. He did not exist. The works attributed to him were produced through open crowdsourcing — internet users submitted images, texts, and ideas that were processed into compositions, then physically executed by anonymous assistants. In 2008, the project was shortlisted for the first New Technological Art Award of the Liedts-Meesen Foundation and shown at Update_2, Zebrastraat, Ghent.

Project active 2006–2009.`,
    criticalWriting: [{
      attribution: "The following text was written by Tom De Mette, philosopher at the Faculty of Psychology and Education Sciences, Vrije Universiteit Brussel, and published in the Leroy Brothers catalogue, 2008.",
      text: `UBIQUITOUS KINGDOM
Tom De Mette
MUSINGS ON AXEL KING, THE CONTEMPORARY ARTIST AS A VIRTUAL NETWORK

Meet Axel. Axel King. Catchy name, 'cause he can in fact be considered a king. His kingdom is a virtual network. His brain is ruled by creators. His addiction is art. And his future is now. Face it: King is nearly God.

Some drafts on Axel

When exactly Axel was born, no one knows. He took some time conceiving, as do all offspring of his age... that's the digital age. In a way his evolution will probably never stop. As long as he gets input, he'll be sure to keep on being created and still be himself creative. In a way he's the quintessence of the contemporary artist in postmodern times. He's got a face, a nice one too, and a body but his existence is virtual. Perhaps not in the strictest of sense, but when it comes to them bones and blood and all, he's hardly alive. He's also quite human... for an avatar, mind you. Speaking of mind: how do we talk about the mind of Axel King? Is it singular or not? Well, I guess we could talk about Axel as a singular entity, just to keep it simple. But the mind is never simple. Or singular, for that matter. Looking at the human mind, we can argue that thoughts are our own and that we can take sole responsibility for the way things get processed by our mind. Being created with the capacity of the mind, makes us in turn a creator of the mind, of what the mind does. We're all brainiacs.

We can visualize his mind by drawing a diagram. Being an artist, the mind of Axel King is a creative one. It's a system of processes, of information going back and forth, data being collected from creators and manipulated through a range of computations that finally result in a physical work of art. Naturally, coming up with a similar diagram of the human mind being creative in the process of making a work of art is a whole other ball game. It would take a pretty impressive computer system to unravel the creativity of an artist that is in fact a human being. Things like the phenomenal consciousness would have to be envisioned, for example. To put it plainly, rather than being a technological problem, it's more likely to be a philosophical issue: the Mind-Body problem. In the case of Axel King, we need not go far beyond the realms of experimental philosophy. The mechanics of his brain can easily be imagined. Axel King is social software, his mind is a computer program and his reality is shaped in the same way as that of a network existing virtually. His artistry is a whole community. His creative existence, the core of his imagination as an artist, is a cultural interface.

Finally, sketching drafts on Axel King should include the statement that he's not a real person. He's made by real artists, programmed by real computer scientists and reflected on by real philosophers. But most of all, he's a wild bunch of creative wearing glasses, a hearing aid or a pacemaker can all be considered cyborgs.

In our digital age, the age of information and communication technology, we might suggest yet another stage in cybernetics, called third-order cybernetics. We can hardly deny that there's wear and tear on the hermeneutics of the cyborg. The notion of cyborg is suffering from a burn-out. It's time to give the cyborg a face-lift and to upgrade its etymology. We propose to change a few letters in the hybrid term 'cyborg' and would rather talk about iborgs (information borgs) and ciborgs (communicative information borgs).

The implementation of internet and the domestication of digital media in informatics, robotics and domotics implicate a rapid and powerful popularization and commercialization of these new technologies in our everyday lives. While the first version of the World Wide Web was pretty much an example of the philosophy behind first-order cybernetics, Web 2.0 and Web 3.0 can be seen as digital technology systems becoming more humanized and therefore good practices of the idea behind second-order and third-order cybernetics. We can still speak of cybernetics when talking about the internet, because the internet remains a control system that is capable of generating processes and regulating itself through feedback mechanisms. But instead of putting the stress on control and regulation, the current and upcoming versions of the internet are much more about interaction and social relations. The philosophy behind new digital technologies is that they are in fact media, means to inform and communicate. Producing information and communicating it, is kind of the core business of human beings, is it not? Man is taking back what rightfully belongs to him: we don't really need to control and dominate through technology; at least not as much as we are eager to make technology as human as is humanly possible. After all, that's our ticket to godliness.

And what about Axel King in all this? Well, I think that's pretty obvious. Axel King is online, he's part of the internet that takes people seriously. He even needs people pretty badly in order to stay alive. Axel King is an art project that aims to realize the philosophy behind Web 2.0 and 3.0 and third-order cybernetics. Social relations, interaction of creative processes are the main input for a system like Axel King. They're his blood and bones. Hence, it's existentialism that is now starting to overrule strict instrumentalism. Man seems to be in search of capturing the human side of computers and digital media. Technology is considered non-human but not necessarily without thinking the possibility of co-existence. Not only do we become friends with the 'Alien' or the 'Other' that is technology, we also make a lot of new friends along the way among each other. We become networks, communities.

Axel King is such a network or community. He might well be one of the most social, amicable artists around. He's no longer the image of the artist-genius locked inside his workshop and living out his creative fantasies solitarily before sharing it with the rest of the world by exhibiting his art work. Axel King is out there! We simply surf his website, register ourselves and instantly become part of his creative mind. His brain is a sort of hive-mind where pretty much anyone with half a decent brain (the right side of the human brain, that is) can become a creator of art work made by Axel King. Axel King is a feast of friends, a nexus of human creativity and social technology.

So much for the 'practical' side of Axel King. The theorems behind Axel King consist predominantly of the Actor Network Theory and the idea of Ubiquitous Computing. In brief, the Actor Network Theory as developed by Callon and Latour focuses on the probability of negotiations between human and non-human elements functioning as 'actants' in a network and mediated through social relations and processes. Ubiquitous Computing should be understood as an ideal of making use of technology in such a way that we don't even notice the technology being there. It's in the woodwork. By designing digital devices that are so well-integrated in our human existence and social practices, man is attempting to make technology invisible, ubiquitous. Why? Well, if we would be unaware of technology being there, there's no threshold between us and the 'Alien' or the 'Other'. We would silently have become one, without ontologically being one and the same all together. At least, not for a while, I guess.

An interface with a face

Personally, I think Axel King might be one of the first to be crowned a king in this new territory. If his network of creativity, both online and in real life, succeeds in making people work out their artistic aspirations through a community of creators that co-produce works of art that can be seen all around the world, wherever, whenever and however... a new Kingdom is sure to arise. This artist network or creative community would have one avatar by the name of Axel King and a world of people being part of his creative genius and enjoying the social profit of his common royalty.

What these people all share is in fact a new language, the language of new media. They not only share content but also values. Axel King is what Manovich calls a cultural interface. Being part of Axel's Kingdom means for people to become artists themselves, which among other things means to understand the medium of art, its language or semiotics whilst also getting in touch with their own creativity, being able to opening up their artistic vain and finally, wanting to share, interact and mix this 'blood' with that of others. We should bear in mind that we humans share a fundamental quality with digital technology, namely: hybridity. Just like digital media, human beings are hybrids too.

The website of Axel King is therefore a womb, a uterus, procreating naturally born hybrids, by using and integrating all kinds of non-human actants from our culture. Axel King is available for all of us who want to explore their own creative subjectivity, while also researching the objective core of Axel King which could come down to the metaphysical level of knowing what it is to be an artist or what the first principle behind human creativity could be.

This almost makes technology in its initial notion disappear. Seeing that it is natural to man to paradoxically set borders and defy boundaries, to subjectively think further from that which can be known objectively, we can unveil the irrefutable parallel between nature, culture and technology. When we discussed objectivity and subjectivity in the Mind-Body problem earlier on, we opened up the possibility of erasing the threshold between human and non-human. In this perspective, Manovich's notion of the cultural interface has about the same effect as the zombie-argument had in the debate on phenomenal consciousness. It's not because we cannot produce definitive objective proof, let alone physical evidence of the existence of phenomenal consciousness that it is therefore impossible. We can think it, so it must be fundamentally and naturally human. In a similar way, we don't even need to know whether Axel King is actually a real, living and breeding human being or an avatar scaled and modeled from a human blueprint. We can think Axel King as a new artist on the scene. His artwork ultimately is proof of life.`
    }],
    exploreContent: `Axel King was an artist. He had a name, a biography, a body of work, and an institutional profile. He did not exist.

The works attributed to Axel King were produced through open crowdsourcing — internet users submitted images, texts, and ideas that were processed into compositions, then physically executed by anonymous assistants. Axel King directed none of this. He had no hands. The artists who built the system did not touch the work either. The production chain ran from public submission through algorithm through anonymous labor to finished painting, with no authorial hand at any point.

In 2008, the project was shortlisted for the first New Technological Art Award of the Liedts-Meesen Foundation and exhibited at Update_2, Zebrastraat, Ghent. A fictional artist entered a real competition, in front of a real international jury.

The question the project poses is administrative before it is philosophical: what exactly was the jury judging? The crowdsourced submissions? The anonymous execution? The system that produced the output? The name on the entry form? The work does not answer this. The foundation's records list the entry under the artists' own name, Leroy + Leroy.

Shortlisted, New Technological Art Award, Liedts-Meesen Foundation, Ghent, 2008. Project active 2006–2009.`,
    images: [
      "/images/axel-king/ak-painting-1.jpg",
      "/images/axel-king/ak-painting-2.jpg",
      "/images/axel-king/exhibition-3.jpg",
      "/images/catalogue/axel-king-perpetual-questions-2008.jpg"
    ],
    thumbnail: "/images/axel-king/ak-painting-1.jpg",
    category: "Conceptual Art",
    featured: true,
    externalLink: "https://leroybrothers.com/axel-king/"
  },
  {
    id: "7",
    title: "BDR-tist",
    slug: "bd-rtst",
    year: "2010",
    yearEnd: "2012",
    tagline: "Social platform where user votes determined artistic output and physical reward. 2010–2012.",
    description: "A web platform built by Leroy Brothers in 2010. Registered users uploaded photographs and short texts, voted on each other's submissions, and determined through collective ranking which contributions became the basis for physical artworks. The top-ranked users were flown to exhibitions, accommodated, and credited as co-authors. Exhibited: Art Beijing, 2011.",
    operationalDescription: `A web platform built by Leroy Brothers in 2010. Registered users uploaded photographs and short texts, voted on each other's submissions, and determined through collective ranking which contributions became the basis for physical artworks. The top-ranked users were flown to exhibitions, accommodated, and credited as co-authors. The artists set the system parameters and withdrew from editorial control.

The platform ran the question the collective had been building toward since the MySpace portraits: can an artwork be produced without the intervention of the artist? BDR-tist was not a rhetorical question. It was a functioning test.

Exhibited: Art Beijing, 2011.`,
    criticalWriting: [{
      attribution: "The following text was written by Sári Stenczer, art historian, curator, and critic, on the occasion of the BDR-tist exhibition.",
      note: "The platform launched in 2010; the Art Beijing exhibition took place in 2011.",
      text: `The art collective Leroy Brothers has been in operation since 1997 and is more similar to a 21st century family business than a visual art group. They surf the technological and economic waves of the postmodern world and enthusiastically advocate the democratization of contemporary visual art on the 2.0 waters of the web. These Belgian brothers (...) think that today creativity is far from sufficient in becoming a successful artist; organization, a businesslike approach, and participation in social life are just as important. "You have to be present everywhere," they say. And since they are three, this is relatively easy to achieve for the Leroy Brothers.

Their artworks are perhaps best regarded as farces, which pillory the characteristic features of the art world, and which make use of the novel possibilities offered by globalization – such as the flow of information, easy travel and transport, cheap remote labour, online communication – both in terms of concept and the details of implementation. To them, art is the aestheticization of conceptualism, and is interesting more in its functionality. Thus, they reflect on – and seek to further develop – existing things, systems and technologies. (...)

For Leroy Brothers, changes in the present system of visual arts are unavoidable. In order to demonstrate the undeniable role of the internet in these changes, the brothers draw an interesting parallel with the world of music. "We are speaking of cardinal questions in both cases, as, from the time that music could be downloaded from the internet, music publishers have had no choice but to fully rethink their operations, with special regard to the issue of how they react to changes in distribution habits. Those who have failed to abide by these changes now have diminished sales or have gone bankrupt. In parallel with this, today's art world, and especially galleries, should also find new solutions in order to keep pace with the new ways of distribution. In all cases, the gallery system acts as the mediator. As we know, one of the golden rules of business is to eliminate the intermediaries as quickly as possible. Thus, what we have at the moment is a rather risky and interesting situation, whereby, in our opinion, galleries need to redefine their positions within the system."

BDR-tist (be the artist), the Leroy Brothers' ongoing internet project that started in 2010, was created in an effort to poke and prod at the above-mentioned problematic and to undermine the cult of artwork creation. It, in essence, utilises the representational and community features of the internet, but with results in physical space, as embodied in the art object. The Leroy Brothers worked many long hours to produce a web platform where, after registration, anyone can upload photos and short messages, or can like or dislike the work of others. Their objective is to offer anyone the possibility not only to participate in their project with their own name and picture, but to also weigh in on the content of their artistic activities and exhibitions.

In their words: "We have built a system which helps us explore whether artworks can be created without intervention on part of the artist. Registered users are provided with a platform; they are our sources, they are the ones to determine our creativity." (...)

"We reuse everything over and over again – just as we do in everyday life. The questions of the internet and contemporary art are of significance for us. For instance, if a submission becomes part of our system, then to whom does it belong?"

Make no mistake: the finished artworks clearly indicate the names of those who authored the images and texts that were used. The question of appropriation, nevertheless, remains problematic, as the exhibitions open under the name of the brothers. In other words, once again, we are faced with ever present issue of copyrights. And from there, we are instantly directed to the questions of information flow and free usage, as well as the closed nature of an elitist system of art. Someone has thrown sand in the gears again. Complete strangers become conversation partners and a single work of art is made from a number of unique images and thoughts – which, on top of that, will become part of represented contemporary art.

All this stands on the important pillars of collective intelligence (as it is often referred to by the brothers), a democratic voting system, and the software program that turns the results into finalised images. The thematic at work here, which engages questions associated with the digitalization of culture (and which has also been discussed in detail by Lev Manovich), is an excellent study on, firstly, the possible directions in which the new cultural logic of working in this computerised world can be continued, and, secondly, the ways in which the new compositional and aesthetic systems provided by computers can be applied in the fields of new media.`,
    }],
    images: [
      "/images/projects/bd-rtst/bd-rtst-main.jpg",
      "/images/projects/bd-rtst/bd-rtst-1.jpg",
      "/images/projects/bd-rtst/bd-rtst-2.jpg",
      "/images/projects/bd-rtst/bd-rtst-3.jpg",
      "/images/projects/bd-rtst/bd-rtst-4.jpg",
      "/images/projects/bd-rtst/bd-rtst-5.jpg",
      "/images/projects/bd-rtst/bd-rtst-6.jpg",
      "/images/projects/bd-rtst/bd-rtst-7.jpg",
      "/images/projects/bd-rtst/bd-rtst-8.jpg",
      "/images/projects/bd-rtst/bd-rtst-9.jpg",
      "/images/catalogue/bdr-tist-acb-galeria-budapest-2012.jpg",
      "/images/catalogue/bdr-tist-symbiotic-cloud-intelligence-2012.jpg"
    ],
    thumbnail: "/images/projects/bd-rtst/bd-rtst-main.jpg",
    category: "Social Media Art",
    externalLink: "https://leroybrothers.com/bd-rtst/"
  },
  {
    id: "8",
    title: "Symbiotic Cloud Intelligence",
    slug: "symbiotic-cloud",
    year: "2010",
    yearEnd: "2011",
    tagline: "Marble brain embedded with heat sinks and computer chips. Produced 2010. Exhibited Art Beijing, 2011.",
    description: "A marble brain — the classical form embedded with heat sinks, computer chips, and circuit drawings. The components are functional. Produced 2010. Exhibited Art Beijing, 2011.",
    exploreContent: `A marble brain. The classical form — dense, white, carved — embedded with heat sinks, computer chips, and circuit drawings. The components are functional, not decorative. The chips process. The heat sinks dissipate. Inside a material associated with permanence and antiquity, the hardware of distributed computing runs live.

The insect reference in the title is structural, not poetic. Ant colonies and bee swarms operate without central command — each node executes local instructions, and collective behavior emerges from the aggregate without any individual directing the whole. The computer chips embedded in the marble operate on the same logic: individual data nodes contributing to a network whose intelligence exists at the level of the system, not the component.

The work was produced in 2010 and exhibited at Art Beijing in 2011. At that point, the phrase "artificial intelligence" had no mainstream cultural currency. Cloud computing was an infrastructure term, not a philosophical one. The question the sculpture posed — what happens when collective machine intelligence inhabits the same formal register as human thought — was not yet a question the culture had formulated.

It is now the central question of the culture.

The work has not been updated. It does not need to be.

Marble, heat sinks, computer chips, circuit drawings. Produced 2010. Exhibited Art Beijing, 2011.`,
    images: [
      "/images/projects/symbiotic-cloud/symbiotic-brain-thumb.jpg",
      "/images/projects/symbiotic-cloud/symbiotic-1.jpg",
      "/images/projects/symbiotic-cloud/symbiotic-2.jpg",
      "/images/projects/symbiotic-cloud/symbiotic-3.jpg",
      "/images/projects/symbiotic-cloud/symbiotic-4.jpg",
      "/images/projects/symbiotic-cloud/symbiotic-5.jpg",
      "/images/projects/symbiotic-cloud/symbiotic-6.jpg",
      "/images/projects/symbiotic-cloud/symbiotic-7.png",
      "/images/projects/symbiotic-cloud/symbiotic-8.png"
    ],
    thumbnail: "/images/projects/symbiotic-cloud/symbiotic-brain-thumb.jpg",
    category: "Installation / Technology",
    externalLink: "https://leroybrothers.com/symbiotic-cloud/"
  },
  {
    id: "9",
    title: "Lernaean Strouthion",
    slug: "lernaean-strouthion",
    year: "2010",
    tagline: "Bronze sculpture. Shanghai World Expo, Jing An Sculpture Park, 2010.",
    description: "A monumental bronze chimera combining the Lernaean Hydra and the ostrich (strouthion). Exhibited at the Shanghai World Expo, Jing An Sculpture Park, 2010, alongside works by Gao Brothers, Jan Fabre, and Wim Delvoye.",
    exploreContent: `A monumental bronze sculpture. The title combines two sources: the Lernaean Hydra of Greek mythology — the creature that grows two heads for every one removed, a problem that compounds rather than resolves — and strouthion, Greek for ostrich, an animal whose relationship to visibility is the subject of its own mythology.

The resulting form is a chimera: a hybrid that cannot be assigned to a single origin, a single taxonomy, or a single reading. In 2010, the year of the work's exhibition, the question of what constitutes a coherent identity online — assembled from fragments, platforms, personas, and contradictory data points — had no settled answer. It still does not.

Exhibited at the Shanghai World Expo, Jing An Sculpture Park, 2010, alongside works by Gao Brothers, Jan Fabre, and Wim Delvoye.

Bronze. Shanghai World Expo, Jing An Sculpture Park, 2010.`,
    images: [
      "/images/projects/lernaean-strouthion/strouthion-1.jpg",
      "/images/projects/lernaean-strouthion/strouthion-2.jpg",
      "/images/projects/lernaean-strouthion/strouthion-3.jpg",
      "/images/projects/lernaean-strouthion/strouthion-4.jpg",
      "/images/projects/lernaean-strouthion/strouthion-5.jpg",
      "/images/projects/lernaean-strouthion/strouthion-6.jpg",
      "/images/projects/lernaean-strouthion/strouthion-7.jpg",
      "/images/projects/lernaean-strouthion/strouthion-8.jpg"
    ],
    thumbnail: "/images/projects/lernaean-strouthion/strouthion-7.jpg",
    category: "Sculpture",
    externalLink: "https://leroybrothers.com/lernaean-strouthion/"
  },
  {
    id: "10",
    title: "The Unexpected Fall of Celebrity Culture",
    slug: "celebrity-culture",
    year: "2012",
    tagline: "Ordinary subjects, celebrity masks, Fiverr-written narratives. 2012.",
    description: "Photographs of ordinary subjects wearing paper celebrity masks. Accompanying texts written by anonymous Fiverr writers — produced without access to the images, operating as parallel fictions. Two conflicting narratives per photograph. The project was made in 2012, three years before \"influencer\" entered professional vocabulary.",
    exploreContent: `The production method was the concept. Ordinary people were photographed wearing paper cutout masks of celebrities — crude, unrefined, purchased rather than made. Anonymous writers on Fiverr.com were then commissioned to produce fictional narratives for each photograph. The writers received no context: no name, no location, no information about the subject or the project. They produced backstories for faces they could not see, masked by identities they were not told to ignore.

Each photograph was presented with two conflicting narratives — both fictional, both plausible, neither authoritative. The subject of the work is not the person in the photograph. It is the ease with which a narrative attaches to a mask.

The work was made in 2012. At that point the word "influencer" had no professional meaning. The infrastructure now supporting personal brand construction — the ring lights, the content strategies, the algorithmic amplification of performed identity — did not yet exist as an industry. What existed was the underlying logic: that a mask generates more attention than a face, that a story generates more belief than a fact, and that both can be produced at scale without the involvement of the person they describe.

The Fiverr sourcing was not a cost-saving measure. It was a structural statement about the labor economics of narrative. The writers were paid a small fee to produce the fictional identities that completed the work. Their names do not appear. Their authorship is as anonymous as the subjects' faces are obscured. The question of who made this work has four possible answers: the artists, the subjects, the writers, and the platform that connected them. The work does not resolve that question.

Mixed media installation. 2012.`,
    images: [
      "/images/projects/celebrity-culture/celebrity-1.jpg",
      "/images/projects/celebrity-culture/celebrity-2.jpg",
      "/images/projects/celebrity-culture/celebrity-3.jpg",
      "/images/projects/celebrity-culture/celebrity-4.jpg",
      "/images/projects/celebrity-culture/celebrity-5.jpg",
      "/images/projects/celebrity-culture/celebrity-6.jpg",
      "/images/projects/celebrity-culture/celebrity-7.jpg",
      "/images/projects/celebrity-culture/celebrity-8.jpg",
      "/images/projects/celebrity-culture/celebrity-9.jpg"
    ],
    thumbnail: "/images/projects/celebrity-culture/celebrity-3.jpg",
    category: "Mixed Media / Installation",
    externalLink: "https://leroybrothers.com/celebrity-culture/"
  },
  {
    id: "11",
    title: "The Kiss",
    slug: "the-kiss",
    year: "2013",
    yearEnd: "ongoing",
    tagline: "Marble pedestal. Visitors become the work. Social media as the permanent archive. 2013–ongoing.",
    description: "A marble pedestal. Visitors stand on it and perform an act of affection with another person, photograph the moment, and post it using #lbthekiss. The photograph is the completed work; the social media archive is the permanent collection. Ongoing since 2013.",
    exploreContent: `A marble pedestal. Visitors are invited to stand on it and perform an act of affection with another person. They photograph the moment and post it using #lbthekiss.

The pedestal is the operative element. In the institutional history of display, the pedestal is the device that designates its occupant as art. It is not decorative — it is a declaration. Placing a person on it transfers that designation. The visitor does not interact with the artwork. The visitor becomes it.

The photograph posted to Instagram or Facebook is not documentation. It is the work in its completed form. The social media archive — distributed, user-maintained, outside any institutional control — becomes the permanent collection. As of 2026, that collection contains every act of affection performed on the pedestal since 2013, held across servers the artists do not own, maintained by platforms the artists did not build, accessible to anyone without an admission fee.

The work raises one question it does not answer: between the artist who placed the pedestal and the person who stood on it, who made the artwork?

Marble pedestal. Ongoing since 2013.`,
    images: [
      "/images/projects/the-kiss/kiss-1.jpg",
      "/images/projects/the-kiss/kiss-2.jpg",
      "/images/projects/the-kiss/kiss-3.jpg",
      "/images/projects/the-kiss/kiss-4.jpg",
      "/images/projects/the-kiss/kiss-5.jpg",
      "/images/projects/the-kiss/kiss-6.jpg",
      "/images/projects/the-kiss/kiss-7.jpg",
      "/images/projects/the-kiss/kiss-8.jpg",
      "/images/projects/the-kiss/kiss-9.jpg",
      "/images/projects/the-kiss/kiss-10.jpg",
      "/images/projects/the-kiss/kiss-11.jpg",
      "/images/projects/the-kiss/kiss-12.jpg",
      "/images/projects/the-kiss/kiss-13.jpg",
      "/images/projects/the-kiss/kiss-14.jpg",
      "/images/projects/the-kiss/kiss-15.jpg",
      "/images/projects/the-kiss/kiss-16.jpg",
      "/images/projects/the-kiss/kiss-17.jpg",
      "/images/projects/the-kiss/kiss-18.jpg",
      "/images/projects/the-kiss/kiss-19.jpg",
      "/images/projects/the-kiss/kiss-20.jpg"
    ],
    thumbnail: "/images/projects/the-kiss/kiss-main.jpg",
    thumbnailPosition: "bottom",
    category: "Photography / Social Sculpture",
    featured: true,
    externalLink: "https://leroybrothers.com/the-kiss/"
  },
  {
    id: "12",
    title: "How To Be A Successful Contemporary Artist From A To Z",
    slug: "successful-artist",
    year: "2011",
    tagline: "26 pencil drawings. Book edition. Art Labor Gallery, Shanghai, 2011. Directly preceded NFT Collection: A to Z (2023).",
    description: "A book and gallery installation produced simultaneously. Self-help format applied to the unwritten rules of the art market. Twenty-six chapters A to Z with pencil drawings. Art Labor Gallery, Shanghai, 2011. Endorsed by Wim Delvoye.",
    exploreContent: `A book and a gallery installation produced simultaneously. The publication is structured as a self-help guide — the format used to sell personal development, business strategy, and life optimization — applied to the unwritten rules of the contemporary art market. Twenty-six chapters, A to Z, each accompanied by a pencil drawing. The advice is real. The frame is the critique.

The gallery installation at Art Labor Gallery, Shanghai, presented the 26 drawings on the walls surrounding a pallet of books. Visitors could take a copy. The pallet was the edition. The quantity was not limited by scarcity or price but by the logic of a warehouse — art as stock, distributed without ceremony.

The book does not satirize the art world from outside it. It operates from inside, using the self-help genre's own logic — the promise of a system, the illusion of a formula, the comfort of alphabetical order — to expose the gap between how artistic success is publicly explained and how it is actually achieved. The gap is the subject.

Wim Delvoye, upon reading the publication, stated that he wished such a guide had existed during his own formative years. He did not qualify the statement.

26 pencil drawings. Book edition. Art Labor Gallery, Shanghai, 2011. Directly preceded the NFT Collection: A to Z (2023), which applied the same alphabetical structure to the blockchain market.`,
    images: [
      "/images/projects/successful-artist/successful-1.jpg",
      "/images/projects/successful-artist/successful-2.jpg",
      "/images/projects/successful-artist/successful-3.jpg",
      "/images/projects/successful-artist/successful-4.jpg",
      "/images/projects/successful-artist/successful-5.jpg",
      "/images/projects/successful-artist/successful-6.jpg",
      "/images/projects/successful-artist/successful-7.jpg",
      "/images/projects/successful-artist/successful-8.jpg"
    ],
    thumbnail: "/images/projects/successful-artist/successful-1.jpg",
    category: "Installation / Publication",
    externalLink: "https://leroybrothers.com/successful-artist/"
  },
  {
    id: "13",
    title: "Art For Money, Money For Art",
    slug: "art-money",
    year: "2012",
    tagline: "Three sculptures on economic archetypes. Post-2008.",
    description: "Three sculptural works produced in 2012, four years after the 2008 financial crisis. The Saver (squirrel), The Golddigger (blind mole), and Elfi (shattered piggy bank) — La Fontaine archetypes describing accumulation, speculation, and collapse.",
    exploreContent: `Three sculptural works produced in 2012, four years after the 2008 financial crisis had made the architecture of economic behavior newly visible.

Each work takes the form of an animal drawn from fable tradition — specifically from La Fontaine, whose moral economy maps cleanly onto financial archetypes. The three figures are: The Saver, a squirrel hoarding gold coins; The Golddigger, a blind mole pursuing wealth without sight of what lies ahead; and Elfi, a shattered piggy bank — the poor little rich pig, broken open, contents gone.

The animals are not metaphors in the decorative sense. They are precise behavioral models. The squirrel accumulates against future loss. The mole advances without information. The pig was full and is now empty. Together they describe a complete cycle: accumulation, speculation, collapse. The cycle the works were made inside.

The installation's second subject is the relationship between art and the financial systems that fund, value, and circulate it. The title states this directly and without irony. Art for money. Money for art. The exchange runs in both directions and neither direction is clean. The work does not propose an alternative to this condition. It names it.

Three sculptures. 2012.`,
    images: [
      "/images/projects/art-money/art-money-1.jpg",
      "/images/projects/art-money/art-money-2.jpg",
      "/images/projects/art-money/art-money-3.jpg",
      "/images/projects/art-money/art-money-4.jpg",
      "/images/projects/art-money/art-money-5.jpg"
    ],
    thumbnail: "/images/projects/art-money/art-money-5.jpg",
    category: "Sculpture / Installation",
    externalLink: "https://leroybrothers.com/art-money/"
  },
  {
    id: "14",
    title: "Witness Your World",
    slug: "witness-your-world",
    year: "2012",
    yearEnd: "2019",
    tagline: "Participatory platform producing collective works from user submissions every 100 hours. Exhibited internationally 2012–2019.",
    description: "A participatory platform producing new collective artworks every 100 hours from user-submitted images and texts. The algorithm determined composition; the crowd determined content; the artists determined the parameters. Exhibited Saint Petersburg, Vladivostok, Moscow, Milan, Antwerp, Brussels. Active 2012–2019.",
    operationalDescription: `A participatory platform producing new collective artworks every 100 hours from user-submitted images and texts. Users submitted images and short texts; an algorithm processed submissions and consolidated the highest-voted contributions into a single collective artwork. Every 100 hours the artwork was replaced by a new one. The artists set the parameters and withdrew.

Exhibited internationally 2012–2019: Saint Petersburg, Vladivostok, Moscow, Milan, Antwerp, Brussels. The platform is closed. The archive remains.`,
    criticalWriting: [
      {
        attribution: "The following text was written by Pieter Jan Valgaeren, research professor at Erasmus University Rotterdam and artistic director of Stadstriennale Hasselt-Genk, and published in the Leroy Brothers monograph (Triptycal Projects, 2019).",
        text: `ART FOR THE PEOPLE
Pieter Jan Valgaeren

Many ideas that should today speak for themselves seem unduly remote for many artists, museums and galleries. Far from white cubes and studios, art belongs to the people. As a curator, I try to approach the audience more proactively. Given the abundance of imagery that the digitally driven individual must take in, art and reflection — which by their nature demand time and space — can seem overtaken by the data storm.
We must attend endless events, and FOMO becomes ever bigger — a fear amplified by the omnipresence and popularity of social media. Beyond algorithms, society itself is altered by these networks as attention mechanisms craving for images that offer overly glamorous, one-sided and censored views of the reality we live in.
According to empirical studies, the combination of this fear of missing out and the social urge to maintain a constant online presence result in unprecedented pressure that leads to depression and burnout. Only a few artists and institutions are taking active steps to lead this social debate.
Leroy Brothers have been active advocates since 2012; Witness Your World offers an artistic counterweight to the ever present social networks. Since the turn of the century, it has become difficult to imagine the experiences of the connected individual without online networks. Not only in the Western world, life without social media has become unthinkable.
Although the intent of these networks is inherently social, the capitalist business model seems the main driver of expansion and intrusion.

Pieter Jan Valgaeren is a curator, researcher and lecturer. From his background in art history and law he specialized in new media, hybrid art forms, technology and intellectual property. He published on different topics such as IP rights in the digital age, social media, media philosophy and art in the public domain. In the past years he worked as a consultant for the EU in Art and Technology and for the Flemish Ministry of Culture. As a lecturer he taught at Universities in Berlin, Valletta, Tilburg and Madrid and Thomas More Mechelen, PXL and UCLL. Currently he is research professor at Erasmus University Rotterdam. Since 2014, he is the artistic director of Stadstriennale Hasselt-Genk.`
      },
      {
        attribution: "The following text was written by Marco Bazzini, art historian, critic for Artribune, and president of ISIA Firenze (2016–2019), and published in the Leroy Brothers catalogue, 2015.",
        text: `TESTIMONIES OF THE NETWORK USERS
Marco Bazzini

For the Leroy Brothers — one of the most interesting collectives on the current international scene — openness has always been central to their way of interacting with the art world. Active mainly on the web, but also working with installations and exhibitions in public and private spaces, the Leroy Brothers have contributed to expanding both aesthetic boundaries and the concept of authorship by delegating art projects to their audience as direct participants. The three brothers confine their own input to setting the stage and directing situations — physical or online — which people then fill with their own content.
Since 2006, Leroy Brothers have been developing social networks, and Witness Your World aims to mirror contemporary society as a witness to our times. They believe that artists know best how to capture and represent their time.
The social web platform produces artworks elaborated by algorithms, departing from the contributions of those who choose to participate.
In contrast to other codified forms of storytelling that we encounter on a daily basis, the images and messages that appear on Witness Your World function as a free reflection on society. Anyone who wants to be involved in recording the period in which we live can upload their content to the website, contributing to the formation of a collective work. The result is a multiplicity of points of view, realised by a diverse and vast group of individuals.
Through social networking, crowdsourcing and sharing, Witness Your World creates a new identity for our world. Could it leave the infinite space of web 2.0 and 3.0 to return to the confines of a more traditional art space? Could this way of generating new possibilities be transported from virtual space to a tangible physical exhibition? Could the creation of an artwork testifying to our time involve many different people? For the Leroy Brothers collective, the challenge is to answer these questions.

Marco Bazzini is art historian and critic for Artribune. He has been appointed president of ISIA Firenze for the period 2016–2019.`
      }
    ],
    exploreContent: `The platform worked as follows. Users submitted images and short texts through a public interface. An algorithm processed all submissions and consolidated the highest-voted contributions into a single collective artwork. Every 100 hours, the artwork was replaced by a new one generated from the next cycle of submissions. No editorial judgment was applied between user vote and final output. The artists set the parameters and withdrew.

The 100-hour interval was structural, not arbitrary. Social media platforms refresh continuously — the feed has no natural unit of time, no moment of completion, no artwork that can be said to be finished. The 100-hour cycle imposed a frame: this is the work that existed between these two points. It will not be revised. The next work will be different and will also end.

What the platform produced was not a record of what was beautiful or significant. It was a record of what a self-selected public chose to submit and then chose to elevate. The resulting works are documents of collective preference at a specific moment — closer to polling data than to curated art, which is precisely the point. The algorithm did not interpret. It counted.

The project first exhibited in 2013, running international cycles through 2019: Saint Petersburg, Vladivostok, Moscow, Milan, Antwerp, Brussels. Each venue produced a distinct body of work drawn from its local submission pool. The same system, different inputs, different outputs. The differences between cities are part of the dataset.

The platform is closed. The archive remains.

First exhibited 2013. Active through 2019. Six cities.`,
    images: [
      "/images/projects/witness-your-world/wyw-1.jpg",
      "/images/projects/witness-your-world/wyw-2.jpg",
      "/images/projects/witness-your-world/wyw-3.jpg",
      "/images/projects/witness-your-world/wyw-4.jpg",
      "/images/projects/witness-your-world/wyw-5.jpg",
      "/images/projects/witness-your-world/wyw-6.jpg",
      "/images/projects/witness-your-world/wyw-7.jpg",
      "/images/projects/witness-your-world/wyw-8.jpg",
      "/images/projects/witness-your-world/wyw-9.jpg",
      "/images/projects/witness-your-world/wyw-10.jpg",
      "/images/catalogue/wmf-pukkelpop-2016-containers.jpg",
      "/images/catalogue/wmf-pukkelpop-2016-projection.jpg",
      "/images/catalogue/wmf-city-triennial-hasselt-2016.jpg",
      "/images/catalogue/wmf-hasselt-2016-interface.jpg",
      "/images/catalogue/wyw-mmoma-moscow-2013.jpg",
      "/images/catalogue/wyw-composition-242-2013.jpg",
      "/images/catalogue/wyw-composition-244-2013.jpg",
      "/images/catalogue/wyw-spazio-borgogno-milan-2015.jpg",
      "/images/catalogue/wyw-digital-computer-cloud-2015.jpg",
      "/images/catalogue/wyw-transfer-422-2015.jpg",
      "/images/catalogue/wyw-podgorny-robinson-2016.jpg",
      "/images/catalogue/wyw-deconstruction-522-2016.jpg",
      "/images/catalogue/next-wyw-analytic-673-2019.jpg",
      "/images/catalogue/next-wyw-epoxy-2019.jpg"
    ],
    videos: [
      { youtubeId: "xxudgqngSqg", title: "Mumiy Troll / Leroy Brothers: Witness Your World", note: "MMOMA, Moscow Museum of Modern Art, 2013" },
      { youtubeId: "4O52jAOf9L4", title: "Ben and Seman" },
      { youtubeId: "L1FRohEkB3k", title: "Jans & Nicolas" },
      { youtubeId: "DUf-ghsBtGQ", title: "Gael" },
      { youtubeId: "jKMbYnANajY", title: "Jaske" },
    ],
    thumbnail: "/images/projects/witness-your-world/wyw-3.jpg",
    category: "Participatory Art",
    featured: true,
    externalLink: "https://leroybrothers.com/witness-your-world/"
  },
  {
    id: "17",
    title: "GIF it to me",
    slug: "gif-it-to-me",
    year: "2021",
    tagline: "Automated GIF generation from the Witness Your World data stream. 2021.",
    description: "An automated extension of the Witness Your World platform, generating GIFs that captured the era's dominant mode of digital communication. By 2021, the GIF had evolved from a simple animation format into a universal emotional shorthand—a compression of complex feelings into looping, shareable fragments.",
    extendedDescription: "During this period, GIFs became the lingua franca of online discourse, replacing nuanced expression with pre-packaged reactions. This project examined how the endless scroll of reaction GIFs reflected a society increasingly communicating through borrowed gestures rather than original thought. The automated generation process mirrored the algorithmic curation that shaped users' emotional vocabularies, questioning whether we choose our reactions or simply select from a limited menu of sanctioned responses.",
    quote: {
      text: "In an age where a three-second loop can convey what words cannot, the GIF becomes both liberation and limitation—a perfect expression of our accelerated, attention-deficient culture.",
      author: "Leroy Brothers"
    },
    images: [
      "/images/projects/gif-it-to-me/gif-1.gif",
      "/images/projects/gif-it-to-me/gif-2.gif",
      "/images/projects/gif-it-to-me/gif-3.gif",
      "/images/projects/gif-it-to-me/gif-4.gif",
      "/images/projects/gif-it-to-me/gif-5.gif",
      "/images/projects/gif-it-to-me/gif-6.gif",
      "/images/projects/gif-it-to-me/gif-7.gif",
      "/images/projects/gif-it-to-me/gif-8.gif",
      "/images/projects/gif-it-to-me/gif-9.gif",
      "/images/projects/gif-it-to-me/gif-10.gif",
      "/images/projects/gif-it-to-me/gif-11.gif",
      "/images/projects/gif-it-to-me/gif-12.gif"
    ],
    thumbnail: "/images/projects/gif-it-to-me/gif-1.gif",
    category: "Digital Art / Generative",
    externalLink: "https://leroybrothers.com/gif-it-to-me/",
    exploreContent: `Witness Your World ran from 2012 to 2019. When the platform closed its exhibition cycle, the data stream it had generated — thousands of user-submitted images, texts, and emotional fragments — remained as operational residue.

GIF it to me is what was built from that residue. An algorithm processes the archived Witness Your World data and generates GIFs continuously and automatically. No editorial decision is made. The machine determines output. The work runs without intervention.

The format was chosen because it is diagnostic. By 2021 the GIF had become the dominant unit of emotional communication online — not because users selected it freely, but because platforms had systematically reduced the available response options to a pre-curated library of looping fragments. Users no longer express reactions; they select from a menu of standardized performances. We do not laugh. We deploy a looping animation of someone else laughing. The distinction matters.

This is what the project calls emotional karaoke: the miming of interior states through borrowed gestures, because the interface has made articulation slower than selection.

The loop format compounds this. A GIF has no beginning and no end. It is a moment in permanent recurrence — no development, no resolution, no exit. Applied to communication, it is the structural equivalent of the endless scroll, the recursive news cycle, the reply thread that reaches no conclusion. The project does not illustrate this condition. It runs on the same mechanism.

The automation is the point. The algorithm generating GIFs from a crowdsourced data stream mirrors exactly the systems governing social media feeds: relentless, indifferent to meaning, optimized for circulation. The question the work leaves open is whether the difference between GIF it to me and an actual social media platform is one of kind or one of context.

2021. Automated. Ongoing.`
  },
  {
    id: "15",
    title: "Arora Vale",
    slug: "arora-vale",
    year: "2023",
    tagline: "A fictional artist generated entirely by AI systems. Exhibited 2024.",
    description: "A fictional artist constructed entirely through AI systems. The persona, the biography, and the body of work were generated through extended interaction with ChatGPT and Midjourney. The question the project poses is not whether AI can make art, but what authorship means when the artist is a prompt sequence. Initiated 2023. Exhibited Toile Blanche Contemporary, Saint-Paul de Vence, 2024.",
    exploreContent: `In 2023, Leroy Brothers constructed a fictional artist named Arora Vale using ChatGPT and Midjourney. The construction was total: biography, aesthetic position, body of work, exhibition history — all generated through extended prompt sequences rather than lived experience. Arora Vale has no body, no studio, no trajectory. The persona exists entirely as output.

The first exhibition under Arora Vale's name was held at Toile Blanche Contemporary, Saint-Paul de Vence, in 2024 as part of the Digital Convergence Exhibition. The works shown were large-scale AI-generated images — balloon forms in saturated color, presented as if made by an artist with a distinct visual sensibility and environmental concerns. Visitors encountered the work before encountering the disclosure. The sequence was deliberate.

The project does not argue that AI is creative. It does not argue the opposite. It stages a condition: a body of work that exists, has been exhibited, has a name attached to it, and was produced without a human hand making a single mark. The authorship question the work poses is not philosophical in the abstract — it is administrative. When a gallery accepts a submission, what exactly is it accepting? When a collector acquires a work, what are they acquiring rights to? When a critic reviews the show, who is the subject of the review?

Arora Vale was initiated in early 2023, in the months immediately following the public release of ChatGPT and before generative AI had been formally addressed by any major institution's acquisition policy. That timing is part of the work's material. The absence of institutional frameworks for what Arora Vale represents is not a gap the project seeks to fill — it is the condition the project documents.

The persona is not retired. Its status remains open.

Exhibited: Toile Blanche Contemporary, Saint-Paul de Vence, 2024.`,
    images: [
      "/images/exhibitions/arora-vale/arora-vale-hero.jpg",
      "/images/exhibitions/arora-vale/chronostud-tbc-1.jpg",
      "/images/exhibitions/arora-vale/chronospheres-1.png",
      "/images/exhibitions/arora-vale/chronoland-1.png",
      "/images/exhibitions/arora-vale/chronostud-tbc-2.jpg",
      "/images/exhibitions/arora-vale/chronospheres-2.jpg",
      "/images/exhibitions/arora-vale/chronostud-tbc-3.jpg",
      "/images/exhibitions/arora-vale/chrononft-1.jpg",
      "/images/exhibitions/arora-vale/chronostud-tbc-4.png"
    ],
    thumbnail: "/images/exhibitions/arora-vale/arora-vale-hero.jpg",
    category: "AI / Kinetic Art / Installation",
    featured: true,
    externalLink: "https://aroravale.art"
  },
  {
    id: "16",
    title: "NFT Collection: A to Z",
    slug: "nft-collection",
    year: "2023",
    tagline: "An alphabet as NFT series. Counter-speculative. Produced post-market collapse, 2023.",
    description: "The evolution of the Successful Artist guide into the blockchain space. This NFT collection applies the Leroy Brothers' critical lens to the emerging world of digital art ownership, examining how blockchain technology both democratizes and commodifies artistic creation while creating new forms of speculation and value construction.",
    exploreContent: `The NFT market peaked in 2021 and collapsed through 2022. By 2023, the space had been largely abandoned by artists who had entered it opportunistically, leaving behind a record of speculative behavior and institutional embarrassment.

Leroy Brothers entered in 2023.

The work is an NFT collection of 26 letters — A to Z — each issued as a discrete collectible. The production decision is the conceptual statement. The alphabet is the most distributed, most universal, least ownable structure in human culture. Every word written in every language using the Latin script depends on it equally. No single letter is rarer than another. All 26 exist in identical quantities: one of each.

The collection makes each letter individually ownable, individually priced, and individually tradeable. The market is then asked to determine which letters are more valuable than others. Whether it answers that question or ignores it entirely, the answer is the work.

The project connects directly to How To Be A Successful Contemporary Artist From A to Z (2011), which used the same alphabetical structure to dissect the art market's unwritten rules. Twelve years later, the alphabet enters the market itself — not as critique from outside, but as a participant in the system it examines.

Ongoing. 2023–present.`,
    images: [
      "/images/nfts/art-addict.gif",
      "/images/nfts/edokoro-for-the-people.gif",
      "/images/nfts/fuck-for-fame.gif",
      "/images/nfts/hermaphrodite-education.gif",
      "/images/nfts/jesus-is-art.gif",
      "/images/nfts/killer-wikilligence.gif",
      "/images/nfts/made-in-china-artist.gif",
      "/images/nfts/radical-concept-launching.gif",
      "/images/nfts/systematic-failure.gif",
      "/images/nfts/vandalize-system-cycle.gif"
    ],
    thumbnail: "/images/nfts/art-addict.gif",
    category: "NFT / Digital Art",
    externalLink: "https://leroybrothers.com/nfts/"
  }
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(p => p.slug === slug);
};

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(p => p.featured);
};

export const getProjectsByYear = (): Project[] => {
  return [...projects].sort((a, b) => parseInt(b.year) - parseInt(a.year));
};
