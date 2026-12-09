import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const About = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const timelineEvents = [
    { year: "1997", title: "Formation" },
    { year: "1997–2002", title: "Leroy + Leroy" },
    { year: "1999–2003", title: "Brand Art" },
    { year: "2004–2008", title: "MySpace Portrait Paintings" },
    { year: "2004–2006", title: "Artmann" },
    { year: "2006–2009", title: "Axel King" },
    { year: "2010–2012", title: "BDR-tist" },
    { year: "2012", title: "Art For Money, Money For Art" },
    { year: "2012–2019", title: "Witness Your World" },
    { year: "2013", title: "The Kiss" },
    { year: "2021", title: "GIF it to me" },
    { year: "2023", title: "Arora Vale & NFT Collection: A to Z" },
    { year: "2025", title: "Uncanny Council" },
    { year: "2026", title: "Toile Blanche" },
  ];

  const soloExhibitions = [
    { year: "2026", title: "Toile Blanche Session 13: Generative Institution", venue: "Toile Blanche Contemporary, Saint-Paul de Vence (19 Dec 2026 to 28 Feb 2027)" },
    { year: "2026", title: "Generative Institution: Protocols & Archival Logs", venue: "Galerie Podgorny, Saint-Paul de Vence (15 to 20 Dec 2026)" },
    { year: "2024", title: "Toile Blanche Session 1: Presenting Arora Vale", venue: "Toile Blanche Contemporary, Saint-Paul de Vence" },
    { year: "2021", title: "Segmented Realities", venue: "IFA Gallery, Brussels" },
    { year: "2020", title: "Be Part of Art", venue: "Interactive in situ installation for VINCI, Silo Brussels" },
    { year: "2019", title: "Variations on an Existing Theme", venue: "Lightroom 35, Ghent" },
    { year: "2016", title: "Witness My Face", venue: "Pukkelpop Music Festival, Kiewit" },
    { year: "2016", title: "The Aesthetics of Coding", venue: "Podgorny Robinson Gallery, Saint-Paul de Vence" },
    { year: "2016", title: "We all have at least one meaningful Picture or Thought to share", venue: "Podgorny Robinson Gallery, Paris" },
    { year: "2016", title: "Coding as Social & Creative Inception", venue: "IFA Gallery, Brussels" },
    { year: "2015", title: "Witness Your World: Testimonies of the Network Users", venue: "Spazio Borgogno, Milan" },
    { year: "2014", title: "Dissections in the Cloud", venue: "Mia&D Singapore with Shtager Gallery" },
    { year: "2014", title: "Witness Your World: Extracts from our picture & message culture", venue: "At The Gallery, Antwerp" },
    { year: "2013", title: "Witness Your World for Mumiy Troll – part 3", venue: "Lazarev Foundation, Saint Petersburg" },
    { year: "2013", title: "Witness Your World for Mumiy Troll – part 2", venue: "MMOMA Moscow Museum of Modern Art" },
    { year: "2013", title: "Windows to the World", venue: "Guy Pieters Gallery, Saint-Paul de Vence" },
    { year: "2013", title: "Witness Your World for Mumiy Troll – part 1", venue: "ArtEtazh Museum of Modern Art, Vladivostok" },
    { year: "2012", title: "Portraitures of Accidental Human Relationships", venue: "acb Galeria, Budapest" },
    { year: "2012", title: "Leroy Brothers Summer Show", venue: "Galerie St Paul Art Moderne, Saint-Paul de Vence" },
    { year: "2011", title: "Symbiotic Cloud Intelligence: BDR-tist", venue: "Art Beijing" },
    { year: "2011", title: "How to be a Successful Contemporary Artist from A to Z", venue: "Art Labor Gallery, Shanghai" },
    { year: "2008", title: "The user as creativity source", venue: "W3 Art Center, Vlissingen" },
    { year: "2006", title: "Artmann paintings by Gorki frontman, Luc De Vos", venue: "Artmann Gallery, Ghent" },
    { year: "2005", title: "Artmann Painting Collection", venue: "Artmann Gallery, Ghent" },
    { year: "2004", title: "MySpace User Portraits", venue: "VanRam Gallery, Ghent" },
    { year: "2002", title: "Carte Blanche", venue: "CIAC, Carros" },
  ];

  const groupExhibitions = [
    { year: "2026", title: "Year End Show", venue: "Galerie Podgorny, Saint-Paul de Vence (December 2026)" },
    { year: "2018", title: "Ghost", venue: "deSingel International Arts Centre, Antwerp. Curated by Pieter Jan Valgaeren" },
    { year: "2018", title: "Near Enough? 3rd Near-Field Communication Digital Art Biennale", venue: "Amsterdam" },
    { year: "2018", title: "Digital Assembly", venue: "National Palace of Culture, Sofia" },
    { year: "2017", title: "Ghost Art & Music", venue: "STUK, Leuven" },
    { year: "2017", title: "Celibatairian Divas", venue: "Herkenrode Refuge, Hasselt. With Jan Fabre, Nan Goldin, Erwin Olaf, Vanessa Beecroft, Eduardo Chillida, Hans Op de Beeck. Curated by Kunstgalerij de Mijlpaal" },
    { year: "2017", title: "On The Go (not comparable)", venue: "Zaal 29, MAart KunstRoute. Curated by Monia Warnez" },
    { year: "2017", title: "STARTS: Innovation at the nexus of Science, Technology & Arts", venue: "DG Connect (European Commission), Brussels" },
    { year: "2017", title: "If I disappear", venue: "IFA Gallery, Brussels. With the Gao Brothers" },
    { year: "2017", title: "Ghost", venue: "Recyclart Art Center, Brussels" },
    { year: "2017", title: "Ghost", venue: "Saint-Jacobs Church, Ghent" },
    { year: "2016", title: "Identity as a TM", venue: "City Triennale Hasselt. With Cindy Sherman, Robert Mapplethorpe, Vanessa Beecroft, Cory Arcangel, JODI. Curated by Emmanuel d'Autreppe" },
    { year: "2016", title: "Summer Show", venue: "Spazio Borgogno, Milan" },
    { year: "2016", title: "Teleportation", venue: "Art Labor Gallery, Shanghai" },
    { year: "2015", title: "The Wrong: New Digital Art Biennale", venue: "Homeostasis Lab Pavillon" },
    { year: "2015", title: "3 Generations of Belgian artists: Paul Delvaux / Wim Delvoye / Leroy Brothers", venue: "At The Gallery, Antwerp" },
    { year: "2012", title: "A Neverending Mess", venue: "Art Labor Gallery, Shanghai. With Douglas Coupland" },
    { year: "2011", title: "This could be your show!", venue: "ShContemporary (Hot Spot), Shanghai" },
    { year: "2011", title: "The best of 5 Years Art Labor", venue: "Art Labor Gallery, Shanghai. With Koen Vanmechelen" },
    { year: "2010", title: "Lernaean Strouthion: extraction from Axel King", venue: "Jing'An International Sculpture Exhibition, World Expo, Shanghai. With Jaume Plensa, Jan Fabre, Wim Delvoye, the Gao Brothers" },
    { year: "2010", title: "Outsourced painting production from Dafen", venue: "Don Gallery, Shanghai" },
    { year: "2008", title: "Update II: New Media Art Award: Axel King", venue: "Zebrastraat / Liedts-Meesen Foundation, Ghent. Curated by Peter Weibel (ZKM)" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-12 py-24 md:py-40">
        <div className="max-w-content mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start"
          >
            <div className="lg:col-span-8">
              <p className="project-label mb-4">About</p>
              <h1 className="mb-6">The Practice</h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
                Belgian art collective founded in 1997. Individual authorship dissolved at founding.
              </p>
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="lg:col-span-4"
            >
              <div className="aspect-[3/4] overflow-hidden glitch-hover">
                <img 
                  src="/images/leroy-brothers-portrait.png" 
                  alt="Leroy Brothers" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="noise-overlay" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Horizontal Timeline */}
      <section className="py-16 md:py-24 border-y border-border overflow-hidden">
        <div className="max-w-content mx-auto px-6 md:px-12 mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-4">
            Timeline
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">1997 — Present</h2>
        </div>
        
        <div 
          ref={timelineRef}
          className="flex gap-1 overflow-x-auto pb-8 px-6 md:px-12 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {timelineEvents.map((event, index) => (
            <motion.div
              key={`${event.year}-${event.title}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex-shrink-0 w-64 md:w-80 snap-start border border-border p-6 md:p-8 hover:bg-secondary/50 transition-colors duration-500"
            >
              <span className="font-mono text-3xl md:text-4xl font-bold text-foreground/20 block mb-4">
                {event.year}
              </span>
              <h3 className="font-display text-xl font-semibold">{event.title}</h3>
            </motion.div>
          ))}
        </div>
        
        <div className="max-w-content mx-auto px-6 md:px-12 mt-4">
          <span className="font-mono text-xs text-muted-foreground flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            Scroll to explore
          </span>
        </div>
      </section>

      {/* Biography */}
      <section className="px-6 md:px-12 py-24 md:py-40">
        <div className="max-w-content mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-8"
            >
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Biography
              </span>
              <div className="space-y-6 text-foreground/80 leading-relaxed text-lg">
                <p>
                  Leroy Brothers is a Belgian art collective founded in 1997 by three brothers: Nicolas (b. 1979), Gilles (b. 1978), and Gregory (b. 1975). Individual authorship was dissolved at founding. All work is signed collectively.
                </p>
                <p>
                  The practice began with four-handed painting and shifted in 2003 toward systems-based work involving networks, platforms, algorithms, and institutional structures. Since then, the collective has built functional social media platforms, manufactured fictional artists, outsourced production to Dafen Village, and placed five AI systems in permanent autonomous conversation.
                </p>
                <p>
                  On 30 April 2026 the practice reached the institution itself. The brothers designated Toile Blanche, the hotel they have operated in Saint-Paul-de-Vence since 2004, an institutional readymade. Twenty-two suites, two restaurants, staff, guests, debt and waste became one durational work. After three decades of taking apart the systems that make art and artists, the institution became the medium.
                </p>
                <p>
                  The work does not illustrate these subjects. It operates within them.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="border border-foreground p-8 md:p-12">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-6">
                  Philosophy
                </span>
                <blockquote className="font-display text-xl md:text-2xl italic leading-relaxed mb-6">
                  "We are interested in the space between authenticity and construction, 
                  where identity becomes performance and commerce becomes critique."
                </blockquote>
                <footer className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  — Leroy Brothers
                </footer>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Selected Exhibitions */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-border">
        <div className="max-w-content mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-4">
              Selected Exhibitions
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Solo Shows</h2>
          </motion.div>
          
          <div className="space-y-0">
            {soloExhibitions.map((exhibition, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.02, duration: 0.5 }}
                className="grid grid-cols-12 gap-4 py-6 border-b border-border hover:bg-secondary/30 transition-colors duration-300 px-4 -mx-4"
              >
                <span className="col-span-2 md:col-span-1 font-mono text-sm text-muted-foreground">
                  {exhibition.year}
                </span>
                <div className="col-span-10 md:col-span-5">
                  <span className="text-sm text-muted-foreground">{exhibition.title}</span>
                </div>
                <div className="col-span-12 md:col-span-6 md:text-right">
                  <h3 className="font-display text-base md:text-lg font-medium">{exhibition.venue}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Group Exhibitions */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-border">
        <div className="max-w-content mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold">Group Shows</h2>
          </motion.div>
          
          <div className="space-y-0">
            {groupExhibitions.map((exhibition, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.02, duration: 0.5 }}
                className="grid grid-cols-12 gap-4 py-6 border-b border-border hover:bg-secondary/30 transition-colors duration-300 px-4 -mx-4"
              >
                <span className="col-span-2 md:col-span-1 font-mono text-sm text-muted-foreground">
                  {exhibition.year}
                </span>
                <div className="col-span-10 md:col-span-5">
                  <span className="text-sm text-muted-foreground">{exhibition.title}</span>
                </div>
                <div className="col-span-12 md:col-span-6 md:text-right">
                  <h3 className="font-display text-base md:text-lg font-medium">{exhibition.venue}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 md:px-12 py-32 md:py-48 bg-foreground text-background">
        <div className="max-w-content mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-background/50 block mb-6">
                Press & Inquiries
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                Get in Touch
              </h2>
              <p className="text-background/60 mb-8">
                For press materials, exhibition inquiries, and collaboration proposals.
              </p>
              <a 
                href="mailto:hello@leroybrothers.com"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 hover:bg-background hover:text-foreground transition-all duration-500"
              >
                Contact Studio
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a 
                href="/downloads/leroy-brothers-toile-blanche-portfolio.pdf"
                download
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 mt-4 md:mt-0 md:ml-4 hover:bg-background hover:text-foreground transition-all duration-500"
              >
                Portfolio (PDF)
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a 
                href="/press"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 mt-4 md:mt-0 md:ml-4 hover:bg-background hover:text-foreground transition-all duration-500"
              >
                Press &amp; Texts
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-background/50 block mb-6">
                Representation
              </span>
              <h3 className="font-display text-2xl font-bold mb-4">
                Toile Blanche Contemporary
              </h3>
              <p className="text-background/60 mb-6">
                Saint-Paul de Vence, France
              </p>
              <a 
                href="/available"
                className="inline-flex items-center gap-2 font-mono text-sm text-background/80 hover:text-background transition-colors"
              >
                View Available Works
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;