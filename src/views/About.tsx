import { useRef } from "react";
import type { Exhibition } from "@/data/exhibitions";
import { awards } from "@/data/awards";
import { localizePath, type Lang } from "@/i18n";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const copy = {
  en: {
    about: "About",
    title: "The Practice",
    intro: "Belgian art collective founded in 1997. Individual authorship dissolved at founding.",
    timeline: "Timeline",
    timelineTitle: "1997 — Present",
    formation: "Formation",
    scroll: "Scroll to explore",
    biography: "Biography",
    bio: [
      "Leroy Brothers is a Belgian art collective founded in 1997 by three brothers: Nicolas (b. 1979), Gilles (b. 1978), and Gregory (b. 1975). Individual authorship was dissolved at founding. All work is signed collectively.",
      "The practice began with four-handed painting and shifted in 2003 toward systems-based work involving networks, platforms, algorithms, and institutional structures. Since then, the collective has built functional social media platforms, manufactured fictional artists, outsourced production to Dafen Village, and placed five AI systems in permanent autonomous conversation.",
      "On 30 April 2026 the practice reached the institution itself. The brothers designated Toile Blanche, the hotel they have operated in Saint-Paul-de-Vence since 2004, an institutional readymade. Twenty-two suites, two restaurants, staff, guests, debt and waste became one durational work. After three decades of taking apart the systems that make art and artists, the institution became the medium.",
      "The work does not illustrate these subjects. It operates within them.",
    ],
    philosophy: "Philosophy",
    quote: "We are interested in the space between authenticity and construction, where identity becomes performance and commerce becomes critique.",
    selected: "Selected Exhibitions",
    solo: "Solo Shows",
    group: "Group Shows",
    pressInquiries: "Press & Inquiries",
    getInTouch: "Get in Touch",
    getInTouchText: "For press materials, exhibition inquiries, and collaboration proposals.",
    contactStudio: "Contact Studio",
    portfolio: "Portfolio (PDF)",
    cv: "CV (PDF)",
    awards: "Awards & Nominations",
    pressTexts: "Press & Texts",
    representation: "Representation",
    location: "Saint-Paul de Vence, France",
    viewAvailable: "Acquisitions & commissions",
  },
  fr: {
    about: "À propos",
    title: "La pratique",
    intro: "Collectif d'artistes belge fondé en 1997. La signature individuelle a été abolie dès la fondation.",
    timeline: "Chronologie",
    timelineTitle: "De 1997 à aujourd'hui",
    formation: "Fondation",
    scroll: "Faire défiler",
    biography: "Biographie",
    bio: [
      "Leroy Brothers est un collectif d'artistes belge fondé en 1997 par trois frères : Nicolas (né en 1979), Gilles (né en 1978) et Gregory (né en 1975). La signature individuelle a été abolie dès la fondation. Toutes les œuvres sont signées collectivement.",
      "La pratique commence par une peinture à quatre mains et se tourne en 2003 vers un travail fondé sur les systèmes : réseaux, plateformes, algorithmes, structures institutionnelles. Depuis, le collectif a construit des plateformes sociales en état de marche, fabriqué des artistes fictifs, sous-traité sa production au village de Dafen et placé cinq intelligences artificielles en conversation autonome permanente.",
      "Le 30 avril 2026, la pratique atteint l'institution elle-même. Les frères désignent Toile Blanche, l'hôtel qu'ils exploitent à Saint-Paul-de-Vence depuis 2004, comme ready-made institutionnel. Vingt-deux suites, deux restaurants, le personnel, les clients, la dette et les déchets deviennent une seule œuvre durationnelle. Après trois décennies passées à démonter les systèmes qui produisent l'art et les artistes, l'institution est devenue le médium.",
      "L'œuvre n'illustre pas ces sujets. Elle opère à l'intérieur.",
    ],
    philosophy: "Philosophie",
    quote: "Ce qui nous intéresse, c'est l'espace entre l'authenticité et la construction, là où l'identité devient performance et le commerce devient critique.",
    selected: "Expositions choisies",
    solo: "Expositions personnelles",
    group: "Expositions collectives",
    pressInquiries: "Presse & demandes",
    getInTouch: "Nous écrire",
    getInTouchText: "Pour les dossiers de presse, les demandes d'exposition et les propositions de collaboration.",
    contactStudio: "Contacter l'atelier",
    portfolio: "Portfolio (PDF, anglais)",
    cv: "CV (PDF, anglais)",
    awards: "Prix et nominations",
    pressTexts: "Presse & textes",
    representation: "Représentation",
    location: "Saint-Paul de Vence, France",
    viewAvailable: "Acquisitions & commandes",
  },
  nl: {
    about: "Over",
    title: "De praktijk",
    intro: "Belgisch kunstenaarscollectief, opgericht in 1997. Individueel auteurschap werd bij de oprichting opgeheven.",
    timeline: "Tijdlijn",
    timelineTitle: "Van 1997 tot vandaag",
    formation: "Oprichting",
    scroll: "Scroll verder",
    biography: "Biografie",
    bio: [
      "Leroy Brothers is een Belgisch kunstenaarscollectief, in 1997 opgericht door drie broers: Nicolas (°1979), Gilles (°1978) en Gregory (°1975). Individueel auteurschap werd bij de oprichting opgeheven. Al het werk wordt collectief gesigneerd.",
      "De praktijk begon met vierhandig schilderen en verschoof in 2003 naar werk dat vertrekt van systemen: netwerken, platformen, algoritmes en institutionele structuren. Sindsdien bouwde het collectief werkende sociale mediaplatformen, fabriceerde het fictieve kunstenaars, besteedde het de productie uit aan Dafen Village en zette het vijf AI-systemen in een permanent, autonoom gesprek.",
      "Op 30 april 2026 bereikte de praktijk de instelling zelf. De broers verklaarden Toile Blanche, het hotel dat ze sinds 2004 in Saint-Paul-de-Vence uitbaten, tot institutionele readymade. Tweeëntwintig suites, twee restaurants, personeel, gasten, schulden en afval werden één duurzaam werk. Na drie decennia lang de systemen te hebben ontmanteld die kunst en kunstenaars maken, werd de instelling het medium.",
      "Het werk illustreert deze onderwerpen niet. Het opereert erin.",
    ],
    philosophy: "Filosofie",
    quote: "Ons interesseert de ruimte tussen authenticiteit en constructie, waar identiteit performance wordt en commerce kritiek.",
    selected: "Selectie tentoonstellingen",
    solo: "Solotentoonstellingen",
    group: "Groepstentoonstellingen",
    pressInquiries: "Pers & vragen",
    getInTouch: "Contact opnemen",
    getInTouchText: "Voor persmateriaal, tentoonstellingsvoorstellen en samenwerkingen.",
    contactStudio: "Contacteer de studio",
    portfolio: "Portfolio (pdf, Engels)",
    cv: "CV (pdf, Engels)",
    awards: "Prijzen en nominaties",
    pressTexts: "Pers & teksten",
    representation: "Vertegenwoordiging",
    location: "Saint-Paul de Vence, Frankrijk",
    viewAvailable: "Aankopen & opdrachten",
  },
};

interface AboutProps {
  lang?: Lang;
  soloExhibitions?: Exhibition[];
  groupExhibitions?: Exhibition[];
}

const About = ({ lang = "en", soloExhibitions = [], groupExhibitions = [] }: AboutProps) => {
  const c = copy[lang];
  const L = (p: string) => localizePath(p, lang);
  const timelineRef = useRef<HTMLDivElement>(null);

  const timelineEvents = [
    { year: "1997", title: c.formation },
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
              <p className="project-label mb-4">{c.about}</p>
              <h1 className="mb-6">{c.title}</h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
                {c.intro}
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
        <div className="box-content max-w-content mx-auto px-6 md:px-12 mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground block mb-4">
            {c.timeline}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">{c.timelineTitle}</h2>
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
        
        <div className="box-content max-w-content mx-auto px-6 md:px-12 mt-4">
          <span className="font-mono text-xs text-muted-foreground flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            {c.scroll}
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
                {c.biography}
              </span>
              <div className="space-y-6 text-foreground/80 leading-relaxed text-lg">
                {c.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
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
                  {c.philosophy}
                </span>
                <blockquote className="font-display text-xl md:text-2xl italic leading-relaxed mb-6">
                  "{c.quote}"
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
              {c.selected}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold">{c.solo}</h2>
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
            <h2 className="font-display text-3xl md:text-4xl font-bold">{c.group}</h2>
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

      {/* Awards */}
      <section className="px-6 md:px-12 pb-24 md:pb-32">
        <div className="max-w-content mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-16">{c.awards}</h2>
          <div className="space-y-0">
            {awards.map((award, index) => (
              <div
                key={index}
                className="grid grid-cols-12 gap-4 py-6 border-b border-border px-4 -mx-4"
              >
                <span className="col-span-2 md:col-span-1 font-mono text-sm text-muted-foreground">{award.year}</span>
                <div className="col-span-10 md:col-span-5">
                  <span className="text-sm text-muted-foreground">{award.detail}</span>
                </div>
                <div className="col-span-12 md:col-span-6 md:text-right">
                  <h3 className="font-display text-base md:text-lg font-medium">{award.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <a
            href="/downloads/leroy-brothers-cv.pdf"
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-foreground px-8 py-4 mt-16 hover:bg-foreground hover:text-background transition-all duration-500"
          >
            {c.cv}
            <ArrowUpRight className="w-4 h-4" />
          </a>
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
                {c.pressInquiries}
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                {c.getInTouch}
              </h2>
              <p className="text-background/60 mb-8">
                {c.getInTouchText}
              </p>
              <a 
                href="mailto:hello@leroybrothers.com"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 hover:bg-background hover:text-foreground transition-all duration-500"
              >
                {c.contactStudio}
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a 
                href="/downloads/leroy-brothers-toile-blanche-portfolio.pdf"
                download
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 mt-4 md:mt-0 md:ml-4 hover:bg-background hover:text-foreground transition-all duration-500"
              >
                {c.portfolio}
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a 
                href="/downloads/leroy-brothers-cv.pdf"
                download
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 mt-4 md:mt-0 md:ml-4 hover:bg-background hover:text-foreground transition-all duration-500"
              >
                {c.cv}
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a 
                href={L("/press")}
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] border border-background px-8 py-4 mt-4 md:mt-0 md:ml-4 hover:bg-background hover:text-foreground transition-all duration-500"
              >
                {c.pressTexts}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-background/50 block mb-6">
                {c.representation}
              </span>
              <h3 className="font-display text-2xl font-bold mb-4">
                Toile Blanche Contemporary
              </h3>
              <p className="text-background/60 mb-6">
                {c.location}
              </p>
              <a 
                href="mailto:hello@leroybrothers.com?subject=Acquisitions"
                className="inline-flex items-center gap-2 font-mono text-sm text-background/80 hover:text-background transition-colors"
              >
                {c.viewAvailable}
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