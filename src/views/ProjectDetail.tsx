import { useState } from "react";
import { motion } from "framer-motion";
import ImageLightbox from "@/components/ImageLightbox";
import { getProjectBySlug } from "@/data/projects";
import { worksForLog } from "@/data/toileBlancheWorks";
import { artworkCategories } from "@/data/artworks";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

/** Section headings inside projectPageContent, e.g. "LOG 01 - ENTRANCE" or "LEGAL INSTRUMENTS". */
const HEADING_RE = /^(LOG \d{2} - .+|LEGAL INSTRUMENTS|THE SYSTEM - SIX LOGS)$/;

/** "LOG 01 - ENTRANCE" -> "log-01-entrance". Used as anchor ids, linked from the homepage. */
export const slugifyHeading = (text: string): string =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const splitIntoSections = (content: string): { heading: boolean; text: string }[] => {
  const parts: { heading: boolean; text: string }[] = [];
  let buffer: string[] = [];
  const flush = () => {
    const text = buffer.join("\n").trim();
    if (text) parts.push({ heading: false, text });
    buffer = [];
  };
  for (const line of content.split("\n")) {
    if (HEADING_RE.test(line.trim())) {
      flush();
      parts.push({ heading: true, text: line.trim() });
    } else {
      buffer.push(line);
    }
  }
  flush();
  return parts;
};

interface ProjectDetailProps {
  slug?: string;
}

const ProjectDetail = ({ slug: slugProp }: ProjectDetailProps) => {
  const slug = slugProp ?? "";
  const project = slug ? getProjectBySlug(slug) : undefined;
  
  const [seriesLightbox, setSeriesLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!project) {
    return (
      <section className="px-6 md:px-12 pt-32 pb-16">
        <div className="max-w-content mx-auto">
          <h1>Project not found</h1>
          <a href="/" className="text-muted-foreground hover:text-foreground">
            ← Back to Archive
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
            href="/" 
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Archive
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
                View Full Size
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
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
                {project.tagline}
              </p>
              
              <div className="space-y-6 border-t border-border pt-12">
                {project.projectPageContent ? (
                  <div className="text-foreground/80 leading-relaxed text-lg prose prose-lg max-w-none">
                    {splitIntoSections(project.projectPageContent).map((part, i, all) => {
                      if (part.heading) {
                        return (
                          <h2
                            key={i}
                            id={slugifyHeading(part.text)}
                            className="font-mono text-sm uppercase tracking-[0.25em] text-foreground mt-16 mb-6 scroll-mt-40"
                          >
                            {part.text}
                          </h2>
                        );
                      }
                      const prev = all[i - 1];
                      const works = slug === "toile-blanche" && prev?.heading ? worksForLog(slugifyHeading(prev.text)) : [];
                      return (
                        <div key={i}>
                          <div className="whitespace-pre-line">{part.text}</div>
                          {works.length > 0 && (
                            <div className="not-prose mt-10 mb-4">
                              <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
                                Produced works ({works.length})
                              </p>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {works.map((w) => (
                                  <a
                                    key={w.image}
                                    href={w.tbcUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block"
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
                                  </a>
                                ))}
                              </div>
                              <p className="text-xs text-muted-foreground mt-4">
                                Available through{" "}
                                <a href="https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/" target="_blank" rel="noopener noreferrer" className="underline">
                                  Toile Blanche Contemporary
                                </a>
                                .
                              </p>
                            </div>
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
                  href={`/project/${slug}/explore`}
                  className="btn-museum w-full justify-center"
                >
                  <span>In-Depth Art Statement</span>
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
                      <span>Visit Toile Blanche</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a 
                      href="https://www.toileblanchecontemporary.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-museum w-full justify-center"
                    >
                      <span>TB Contemporary — Exhibition Programme</span>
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
                    <span>{slug === "uncanny-council" ? "Enter The Council Live" : "View Live Project"}</span>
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
                    <span>Read the Book Here</span>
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
              <h2 className="font-display text-2xl md:text-3xl font-semibold">Gallery</h2>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                {project.images.length} Images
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
                      alt={`${project.title} - Image ${index + 1}`}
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
              <h2 className="font-display text-2xl md:text-3xl font-semibold">Series</h2>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                {artworkCategories.length} series from the platform
              </span>
            </div>
            <div className="space-y-16">
              {artworkCategories.map((c) => {
                const all = [...c.artworks, ...c.exhibitionViews];
                return (
                  <div key={c.id} id={`series-${c.id}`} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                    <div className="lg:col-span-4">
                      <h3 className="font-display text-xl font-semibold mb-1">{c.title}</h3>
                      {c.years && <p className="font-mono text-xs text-muted-foreground mb-3">{c.years}</p>}
                      <p className="text-sm text-foreground/80 leading-relaxed mb-2">{c.description}</p>
                      {c.medium && <p className="text-sm text-muted-foreground">{c.medium}</p>}
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-3 md:grid-cols-4 gap-1">
                      {all.slice(0, 8).map((img, i) => (
                        <button key={img} type="button" onClick={() => setSeriesLightbox({ images: all, index: i })} className="aspect-square overflow-hidden bg-muted">
                          <img src={img} alt={`Leroy Brothers, ${c.title}${c.years ? `, ${c.years}` : ""}`} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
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
              <h2 className="font-display text-2xl md:text-3xl font-semibold">Video</h2>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
                {project.videos.length} {project.videos.length === 1 ? "Film" : "Films"}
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