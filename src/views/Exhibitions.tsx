import type { Exhibition } from "@/data/exhibitions";
import { useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";
import { ArrowRight } from "lucide-react";
import SafeImg from "@/components/SafeImg";
import { localizePath, type Lang } from "@/i18n";

const copy = {
  en: {
    label: "Archive", title: "Exhibitions",
    introA: "Solo and group exhibitions since 1997, with installation views and the people who came. The same list as a CV is on the",
    about: "About", introB: "page.",
    allPhotos: (n: number) => `All ${n} photos`, photo: "photo",
    soloShow: "Solo show", groupShow: "Group show", event: "Event", solo: "Solo", group: "Group",
  },
  fr: {
    label: "Archives", title: "Expositions",
    introA: "Expositions personnelles et collectives depuis 1997, avec les vues d'installation et le public venu les voir. La même liste, sous forme de CV, se trouve sur la page",
    about: "La pratique", introB: ".",
    allPhotos: (n: number) => `Les ${n} photos`, photo: "photo",
    soloShow: "Exposition personnelle", groupShow: "Exposition collective", event: "Événement", solo: "Perso.", group: "Collective",
  },
  nl: {
    label: "Archief", title: "Tentoonstellingen",
    introA: "Solo- en groepstentoonstellingen sinds 1997, met installatiebeelden en de mensen die kwamen kijken. Dezelfde lijst als cv staat op de pagina",
    about: "De praktijk", introB: ".",
    allPhotos: (n: number) => `Alle ${n} foto's`, photo: "foto",
    soloShow: "Solotentoonstelling", groupShow: "Groepstentoonstelling", event: "Evenement", solo: "Solo", group: "Groep",
  },
};

interface ExhibitionsProps {
  /** Exhibitions with venues in the page language */
  exhibitions?: Exhibition[];
  projectTitles?: Record<string, string>;
  lang?: Lang;
}

const Exhibitions = ({ exhibitions = [], projectTitles = {}, lang = "en" }: ExhibitionsProps) => {
  const c = copy[lang];
  const L = (p: string) => localizePath(p, lang);
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Group exhibitions by year
  const exhibitionsByYear = exhibitions.reduce((acc, exhibition) => {
    const year = exhibition.year;
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(exhibition);
    return acc;
  }, {} as Record<string, Exhibition[]>);

  const years = Object.keys(exhibitionsByYear).sort((a, b) => parseInt(b) - parseInt(a));

  const openLightbox = (exhibition: Exhibition, index: number) => {
    setSelectedExhibition(exhibition);
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    if (selectedExhibition) {
      setCurrentIndex((prev) => (prev + 1) % selectedExhibition.images.length);
    }
  };

  const handlePrev = () => {
    if (selectedExhibition) {
      setCurrentIndex((prev) => (prev === 0 ? selectedExhibition.images.length - 1 : prev - 1));
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="px-6 md:px-12 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="max-w-content mx-auto">
          <div className="stagger-children">
            <p className="project-label mb-4">{c.label}</p>
            <h1 className="mb-6">{c.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {c.introA}{" "}
              <a href={L("/about")} className="underline underline-offset-4">{c.about}</a>{c.introB.startsWith(".") ? c.introB : ` ${c.introB}`}
            </p>
          </div>
        </div>
      </section>

      {/* Exhibitions Grid */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-content mx-auto">
          {years.map((year) => (
            <div key={year} className="mb-20 last:mb-0">
              {/* Year Header */}
              <div className="sticky top-20 md:top-24 z-10 bg-background/95 backdrop-blur-sm py-4 mb-8 border-b border-border">
                <h2 className="text-4xl md:text-6xl font-bold text-muted-foreground/30 tracking-tight">{year}</h2>
              </div>

              {/* Shows with photos */}
              <div className="space-y-16">
                {exhibitionsByYear[year].filter((e) => e.images.length > 0).map((exhibition) => (
                  <article key={exhibition.slug} className="group">
                    <div className="mb-6">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-2xl md:text-3xl font-semibold">{exhibition.title}</h3>
                        <a
                          href={L(`/exhibition/${exhibition.slug}`)}
                          className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors shrink-0"
                        >
                          {c.allPhotos(exhibition.images.length)}
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-muted-foreground">
                        {exhibition.type === "solo" ? c.soloShow : exhibition.type === "group" ? c.groupShow : c.event} · {exhibition.venue}
                        {exhibition.project && projectTitles[exhibition.project] && (
                          <>
                            {" · "}
                            <a href={L(`/project/${exhibition.project}`)} className="underline underline-offset-4 hover:text-foreground">{projectTitles[exhibition.project]}</a>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 md:gap-3">
                      {exhibition.images.slice(0, 7).map((image, index) => (
                        <button
                          key={`${exhibition.slug}-${index}`}
                          onClick={() => openLightbox(exhibition, index)}
                          className="aspect-square overflow-hidden cursor-pointer group/img"
                        >
                          <SafeImg
                            src={image}
                            alt={`${exhibition.title}, ${exhibition.venue}, ${exhibition.year}: ${c.photo} ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* Shows without photos yet */}
              {exhibitionsByYear[year].some((e) => e.images.length === 0) && (
                <ul className="mt-12 border-t border-border">
                  {exhibitionsByYear[year].filter((e) => e.images.length === 0).map((e) => {
                    const raw = e.link ?? (e.project ? `/project/${e.project}` : undefined);
                    const href = raw && L(raw);
                    return (
                      <li key={e.slug} className="grid grid-cols-12 gap-4 py-4 border-b border-border text-sm">
                        <span className="col-span-12 md:col-span-2 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground pt-0.5">
                          {e.type === "solo" ? c.solo : e.type === "group" ? c.group : c.event}
                        </span>
                        <span className="col-span-12 md:col-span-5 font-medium">
                          {href ? <a href={href} className="hover:underline underline-offset-4">{e.title}</a> : e.title}
                        </span>
                        <span className="col-span-12 md:col-span-5 text-muted-foreground md:text-right">{e.venue}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selectedExhibition && (
        <ImageLightbox
          images={selectedExhibition.images}
          currentIndex={currentIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNext={handleNext}
          onPrev={handlePrev}
          title={selectedExhibition.title}
        />
      )}
    </>
  );
};

export default Exhibitions;
