import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { localizePath, type Lang } from "@/i18n";
import { ArrowLeft } from "lucide-react";

const copy = {
  en: { notFound: "Project not found", backArchive: "Back to Archive", back: "Back to Project", critical: "Critical Writing", englishOnly: "", details: "View Gallery & Details" },
  fr: { notFound: "Projet introuvable", backArchive: "Retour aux archives", back: "Retour au projet", critical: "Textes critiques", englishOnly: "Les textes critiques sont publiés dans leur langue originale, l'anglais.", details: "Galerie et détails" },
  nl: { notFound: "Project niet gevonden", backArchive: "Terug naar het archief", back: "Terug naar het project", critical: "Kritische teksten", englishOnly: "De kritische teksten staan in hun oorspronkelijke taal, het Engels.", details: "Galerij en details" },
};

interface ProjectExploreProps {
  /** The project, already merged with its translation on the server */
  project?: Project;
  lang?: Lang;
}

const ProjectExplore = ({ project, lang = "en" }: ProjectExploreProps) => {
  const c = copy[lang];
  const L = (p: string) => localizePath(p, lang);
  const slug = project?.slug ?? "";

  if (!project) {
    return (
      <section className="px-6 md:px-12 pt-32 pb-16">
        <div className="max-w-content mx-auto">
          <h1>{c.notFound}</h1>
          <a href={L("/archive")} className="text-muted-foreground hover:text-foreground">
            ← {c.backArchive}
          </a>
        </div>
      </section>
    );
  }

  const yearDisplay = project.yearLabel 
    ?? (project.yearEnd ? `${project.year}–${project.yearEnd}` : project.year);

  return (
    <>
      {/* Back Link */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="px-6 md:px-12 py-8"
      >
        <div className="max-w-3xl mx-auto">
          <a 
            href={L(`/project/${slug}`)} 
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            {c.back}
          </a>
        </div>
      </motion.div>

      {/* Content */}
      <motion.article 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="px-6 md:px-12 pb-24"
      >
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="mb-16">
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
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              {project.tagline}
            </p>
          </header>

          {/* Main Content */}
          <div className="prose prose-lg prose-invert max-w-none">
            {project.operationalDescription && project.criticalWriting?.length ? (
              <>
                <div className="text-foreground/90 leading-relaxed text-lg whitespace-pre-line mb-16">
                  {project.operationalDescription}
                </div>
                <div className="border-t border-border pt-16">
                  <h2 className="font-display text-xl font-semibold uppercase tracking-[0.15em] text-muted-foreground mb-6">
                    {c.critical}
                  </h2>
                  {c.englishOnly && <p className="text-muted-foreground text-sm italic mb-8">{c.englishOnly}</p>}
                  {project.criticalWriting.map((entry, index) => (
                    <div key={index} className={index > 0 ? "mt-16 pt-16 border-t border-border" : ""}>
                      <p className="text-foreground/70 text-sm mb-6 leading-relaxed">
                        {entry.attribution}
                        {entry.authorAffiliation && (
                          <span className="block mt-2 text-muted-foreground">
                            {entry.authorAffiliation}
                          </span>
                        )}
                      </p>
                      {entry.note && (
                        <p className="text-muted-foreground text-xs italic mb-8">
                          {entry.note}
                        </p>
                      )}
                      <div 
                        lang="en"
                        className="text-foreground/90 leading-relaxed text-lg whitespace-pre-line [&>strong]:font-bold"
                        dangerouslySetInnerHTML={{
                          __html: entry.text
                            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                            .replace(/\n/g, '<br />')
                        }}
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : project.exploreContent ? (
              <div 
                className="text-foreground/90 leading-relaxed text-lg whitespace-pre-line [&>strong]:font-bold"
                dangerouslySetInnerHTML={{
                  __html: project.exploreContent
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\n/g, '<br />')
                }}
              />
            ) : (
              <>
                {project.extendedDescription ? (
                  <p className="text-foreground/80 leading-relaxed text-lg mb-8 whitespace-pre-line">
                    {project.extendedDescription}
                  </p>
                ) : (
                  <p className="text-foreground/90 leading-relaxed text-xl mb-8">
                    {project.description}
                  </p>
                )}
              </>
            )}

            {/* Quote Block */}
            {project.quote && (
              <blockquote className="my-16 pl-8 border-l-2 border-foreground not-prose">
                <p className="font-display text-2xl md:text-3xl italic text-foreground/90 leading-relaxed mb-6">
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
          </div>

          {/* Footer */}
          <footer className="mt-24 pt-12 border-t border-border">
            <a 
              href={L(`/project/${slug}`)} 
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              {c.details}
            </a>
          </footer>
        </div>
      </motion.article>
    </>
  );
};

export default ProjectExplore;
