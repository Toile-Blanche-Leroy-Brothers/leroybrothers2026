import { Fragment, useState } from "react";
import { motion } from "framer-motion";
import ImageLightbox from "@/components/ImageLightbox";
import WorkLightbox from "@/components/WorkLightbox";
import type { Project } from "@/data/projects";
import type { TBWork } from "@/data/toileBlancheWorks";
import type { ArtworkCategory } from "@/data/artworks";
import { splitIntoSections } from "@/lib/projectContent";
import { localizePath, type Lang } from "@/i18n";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const copy = {
  en: {
    notFound: "Project not found",
    back: "Back to Archive",
    fullSize: "View Full Size",
    produced: "Produced works",
    statement: "In-Depth Art Statement",
    visitTB: "Visit Toile Blanche",
    tbcProgramme: "TB Contemporary — Exhibition Programme",
    council: "Enter The Council Live",
    live: "View Live Project",
    book: "Read the Book Here",
    gallery: "Gallery",
    images: "Images",
    image: "Image",
    series: "Series",
    seriesCount: "series from the platform",
    video: "Video",
    film: "Film",
    films: "Films",
  },
  fr: {
    notFound: "Projet introuvable",
    back: "Retour aux archives",
    fullSize: "Voir en grand",
    produced: "Œuvres produites",
    statement: "Note d'intention détaillée",
    visitTB: "Découvrir Toile Blanche",
    tbcProgramme: "TB Contemporary : programme d'expositions",
    council: "Entrer dans le Council en direct",
    live: "Voir le projet en ligne",
    book: "Lire le livre",
    gallery: "Galerie",
    images: "images",
    image: "image",
    series: "Séries",
    seriesCount: "séries issues de la plateforme",
    video: "Vidéo",
    film: "film",
    films: "films",
  },
  nl: {
    notFound: "Project niet gevonden",
    back: "Terug naar het archief",
    fullSize: "Volledig formaat",
    produced: "Geproduceerde werken",
    statement: "Uitgebreid kunstenaarsstatement",
    visitTB: "Bezoek Toile Blanche",
    tbcProgramme: "TB Contemporary: tentoonstellingsprogramma",
    council: "Naar de Council, live",
    live: "Bekijk het project online",
    book: "Lees het boek",
    gallery: "Galerij",
    images: "beelden",
    image: "beeld",
    series: "Reeksen",
    seriesCount: "reeksen uit het platform",
    video: "Video",
    film: "film",
    films: "films",
  },
};

interface ProjectDetailProps {
  /** The project, already merged with its translation on the server */
  project?: Project;
  lang?: Lang;
  /** Anchor ids of the section headings, in order (taken from the English text) */
  headingIds?: string[];
  /** Artwork label shown under the title (Toile Blanche). */
  titleCaption?: string;
  /** Produced works per log anchor (Toile Blanche) */
  logWorks?: Record<string, TBWork[]>;
  /** Per section anchor (Toile Blanche): the page of that log and its works, listed under the summary. */
  sections?: Record<string, { href: string; cta: string; works: { title: string; href: string }[] }>;
  /** Witness Your World series */
  series?: ArtworkCategory[];
}

const ProjectDetail = ({ project, lang = "en", titleCaption, headingIds = [], logWorks = {}, sections = {}, series = [] }: ProjectDetailProps) => {
  const c = copy[lang];
  const L = (p: string) => localizePath(p, lang);
  const slug = project?.slug ?? "";
  
  const [seriesLightbox, setSeriesLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [workView, setWorkView] = useState<{ works: TBWork[]; index: number } | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!project) {
    return (
      <section className="px-6 md:px-12 pt-32 pb-16">
        <div className="max-w-content mx-auto">
          <h1>{c.notFound}</h1>
          <a href={L("/archive")} className="text-muted-foreground hover:text-foreground">
            ← {c.back}
          </a>
        </div>
      </section>
    );
  }

  const yearDisplay = project.yearLabel 
    ?? (project.yearEnd ? `${project.year}–${project.yearEnd}` : project.year);


  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <>
      {/* Back Link */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="px-6 md:px-12 py-8"
      >
        <div className="max-w-content mx-auto">
          <a 
            href={L("/archive")} 
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            {c.back}
          </a>
        </div>
      </motion.div>

      {/* Hero Image */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="px-6 md:px-12 mb-16 md:mb-24"
      >
        <div className="max-w-content mx-auto">
          <div 
            className="group relative overflow-hidden cursor-pointer glitch-hover scanlines"
            onClick={() => openLightbox(0)}
          >
            <img
              src={project.thumbnail}
              alt={project.title}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-auto max-h-[75vh] object-contain transition-all duration-700"
            />
            <div className="noise-overlay" />
            <div className="absolute inset-0 bg-transparent transition-colors duration-500 flex items-center justify-center pointer-events-none">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-background opacity-0 group-hover:opacity-100 transition-opacity bg-foreground/80 px-4 py-2">
                {c.fullSize}
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Project Info */}
      <section className="px-6 md:px-12 mb-16 md:mb-24">
        <div className="max-w-content mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Main Content */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="lg:col-span-8"
            >
              {/* Metadata */}
              <div className="flex items-center gap-6 mb-8">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {yearDisplay}
                </span>
                <span className="w-8 h-px bg-border" />
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {project.category}
                </span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 leading-[0.95]">
                {project.title}
              </h1>
              {titleCaption && (
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground -mt-4 mb-8">{titleCaption}</p>
              )}
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
                {project.tagline}
              </p>
              
              <div className="space-y-6 border-t border-border pt-12">
                {project.projectPageContent ? (
                  <div className="text-foreground/80 leading-relaxed text-lg prose prose-lg max-w-none">
                    {splitIntoSections(project.projectPageContent).map((part, i, all) => {
                      const headingIndex = all.slice(0, i + 1).filter((x) => x.heading).length - 1;
                      if (part.heading) {
                        return (
                          <h2
                            key={i}
                            id={headingIds[headingIndex]}
                            className="font-mono text-sm uppercase tracking-[0.25em] text-foreground mt-16 mb-6 scroll-mt-40"
                          >
                            {part.text}
                          </h2>
                        );
                      }
                      const prev = all[i - 1];
                      const allWorks = prev?.heading ? logWorks[headingIds[headingIndex]] ?? [] : [];
                      const works = allWorks.slice(0, 3);
                      const section = prev?.heading ? sections[headingIds[headingIndex]] : undefined;
                      return (
                        <div key={i}>
                          <div className="whitespace-pre-line">{part.text}</div>
                          {section && section.works.length > 0 && (
                            <ul className="not-prose mt-6 space-y-1 list-none p-0">
                              {section.works.map((w) => (
                                <li key={w.href} className="m-0">
                                  <a href={localizePath(w.href, lang)} className="text-base text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors">{w.title}</a>
                                </li>
                              ))}
                            </ul>
                          )}
                          {works.length > 0 && (
                            <div className="not-prose mt-10 mb-4">
                              <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
                                {c.produced} ({allWorks.length})
                              </p>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {works.map((w, wi) => (
                                  <button
                                    type="button"
                                    key={w.image}
                                    onClick={() => setWorkView({ works, index: wi })}
                                    className="group block text-left w-full cursor-zoom-in"
                                  >
                                    <div className="aspect-square bg-muted overflow-hidden mb-2">
                                      <img
                                        src={w.image}
                                        alt={`Leroy Brothers, ${w.title}, ${w.year}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                      />
                                    </div>
                                    <p className="text-sm font-medium leading-snug text-foreground">{w.title}</p>
                                    <p className="text-xs text-muted-foreground leading-snug">
                                      {[w.medium, w.dimensions].filter(Boolean).join(", ")}
                                    </p>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                          {section && (
                            <a href={localizePath(section.href, lang)} className="not-prose inline-block mt-8 font-mono text-xs uppercase tracking-[0.2em] text-foreground underline underline-offset-4 hover:opacity-70 transition-opacity">
                              {section.cta} →
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-foreground/80 leading-relaxed text-lg">
                    {project.description}
                  </p>
                )}
              </div>

              {/* Quote Block */}
              {project.quote && (
                <blockquote className="mt-16 pl-8 border-l-2 border-foreground">
                  <p className="font-display text-xl md:text-2xl italic text-foreground/90 leading-relaxed mb-4">
                    "{project.quote.text}"
                  </p>
                  {(project.quote.author || project.quote.source) && (
                    <footer className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {project.quote.author && <span>{project.quote.author}</span>}
                      {project.quote.author && project.quote.source && <span> — </span>}
                      {project.quote.source && <cite>{project.quote.source}</cite>}
                    </footer>
                  )}
                </blockquote>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="lg:col-span-4"
            >
              <div className="lg:sticky lg:top-32 space-y-8">
                {/* Explore Link */}
                <a 
                  href={L(`/project/${slug}/explore`)}
                  className="btn-museum w-full justify-center"
                >
                  <span>{c.statement}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {/* External Links */}
                {slug === "toile-blanche" && (
                  <>
                    <a 
                      href="https://www.toileblanche.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-museum w-full justify-center"
                    >
                      <span>{c.visitTB}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a 
                      href="https://www.toileblanchecontemporary.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-museum w-full justify-center"
                    >
                      <span>{c.tbcProgramme}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </>
                )}
                {project.externalLink && slug !== "toile-blanche" && (
                  <a 
                    href={project.externalLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-museum w-full justify-center"
                  >
                    <span>{slug === "uncanny-council" ? c.council : c.live}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {/* Book Link - Successful Artist */}
                {slug === "successful-artist" && (
                  <a 
                    href="https://medium.com/how-to-be-a-successful-contemporary-artist-from-a" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-museum w-full justify-center"
                  >
                    <span>{c.book}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      {project.images.length > 1 && (
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="px-6 md:px-12 py-16 md:py-24 border-t border-border"
        >
          <div className="max-w-content mx-auto">
            <div className="flex items-baseline justify-between mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-semibold">{c.gallery}</h2>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                {project.images.length} {c.images}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
              {project.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="relative overflow-hidden cursor-pointer glitch-hover"
                  onClick={() => openLightbox(index)}
                >
                  <div className="aspect-square">
                    <img
                      src={image}
                      alt={`${project.title}, ${c.image} ${index + 1}`}
                      className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="noise-overlay" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Series (Witness Your World outputs, formerly /artworks) */}
      {project.slug === "witness-your-world" && (
        <section id="series" className="px-6 md:px-12 py-16 md:py-24 border-t border-border scroll-mt-32">
          <div className="max-w-content mx-auto">
            <div className="flex items-baseline justify-between mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-semibold">{c.series}</h2>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                {series.length} {c.seriesCount}
              </span>
            </div>
            <div className="space-y-16">
              {series.map((s) => {
                const all = [...s.artworks, ...s.exhibitionViews];
                return (
                  <div key={s.id} id={`series-${s.id}`} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                    <div className="lg:col-span-4">
                      <h3 className="font-display text-xl font-semibold mb-1">{s.title}</h3>
                      {s.years && <p className="font-mono text-xs text-muted-foreground mb-3">{s.years}</p>}
                      <p className="text-sm text-foreground/80 leading-relaxed mb-2">{s.description}</p>
                      {s.medium && <p className="text-sm text-muted-foreground">{s.medium}</p>}
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-3 md:grid-cols-4 gap-1">
                      {all.slice(0, 8).map((img, i) => (
                        <button key={img} type="button" onClick={() => setSeriesLightbox({ images: all, index: i })} className="aspect-square overflow-hidden bg-muted">
                          <img src={img} alt={`Leroy Brothers, ${s.title}${s.years ? `, ${s.years}` : ""}`} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <ImageLightbox
            images={seriesLightbox?.images ?? []}
            currentIndex={seriesLightbox?.index ?? 0}
            isOpen={seriesLightbox !== null}
            onClose={() => setSeriesLightbox(null)}
            onNext={() => setSeriesLightbox((s) => s && { ...s, index: (s.index + 1) % s.images.length })}
            onPrev={() => setSeriesLightbox((s) => s && { ...s, index: (s.index - 1 + s.images.length) % s.images.length })}
            title={project.title}
          />
        </section>
      )}

      {/* Video */}
      {project.videos && project.videos.length > 0 && (
        <section className="px-6 md:px-12 py-16 md:py-24 border-t border-border">
          <div className="max-w-content mx-auto">
            <div className="flex items-baseline justify-between mb-12">
              <h2 className="font-display text-2xl md:text-3xl font-semibold">{c.video}</h2>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                {project.videos.length} {project.videos.length === 1 ? c.film : c.films}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.videos.map((v) => (
                <figure key={v.youtubeId}>
                  <div className="aspect-video bg-muted">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                      title={`${project.title}: ${v.title}`}
                      loading="lazy"
                      className="w-full h-full"
                      allow="fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <figcaption className="mt-3">
                    <span className="block text-sm font-medium">{v.title}</span>
                    {v.note && <span className="block text-xs text-muted-foreground">{v.note}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      <WorkLightbox
        works={workView?.works ?? []}
        index={workView ? workView.index : null}
        lang={lang}
        onClose={() => setWorkView(null)}
        onIndex={(i) => setWorkView((v) => (v ? { ...v, index: i } : v))}
      />
      <ImageLightbox
        images={project.images}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={nextImage}
        onPrev={prevImage}
        title={project.title}
      />
    </>
  );
};

export default ProjectDetail;