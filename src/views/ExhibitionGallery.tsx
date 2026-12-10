import type { Exhibition } from "@/data/exhibitions";
import { useMemo, useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";
import { ArrowLeft } from "lucide-react";
import SafeImg from "@/components/SafeImg";
import { localizePath, type Lang } from "@/i18n";

const copy = {
  en: { notFound: "Exhibition not found", back: "Back to Exhibitions", image: "Image" },
  fr: { notFound: "Exposition introuvable", back: "Retour aux expositions", image: "image" },
  nl: { notFound: "Tentoonstelling niet gevonden", back: "Terug naar de tentoonstellingen", image: "beeld" },
};

interface ExhibitionGalleryProps {
  exhibition?: Exhibition;
  lang?: Lang;
}

const ExhibitionGallery = ({ exhibition, lang = "en" }: ExhibitionGalleryProps) => {
  const c = copy[lang];
  const L = (p: string) => localizePath(p, lang);

  const initialImages = useMemo(() => exhibition?.images ?? [], [exhibition?.images]);
  const [images, setImages] = useState<string[]>(initialImages);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!exhibition) {
    return (
      <section className="px-6 md:px-12 pt-32 pb-16">
        <div className="max-w-content mx-auto">
          <h1>{c.notFound}</h1>
          <a href={L("/exhibitions")} className="text-muted-foreground hover:text-foreground">
            ← {c.back}
          </a>
        </div>
      </section>
    );
  }

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const removeBroken = (badSrc: string) => {
    setImages((prev) => {
      const next = prev.filter((s) => s !== badSrc);
      // Clamp index if we removed images before/at current
      setCurrentIndex((idx) => Math.min(idx, Math.max(0, next.length - 1)));
      if (next.length === 0) setLightboxOpen(false);
      return next;
    });
  };

  return (
    <>
      {/* Header */}
      <section className="px-6 md:px-12 pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-content mx-auto">
          <a
            href={L("/exhibitions")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {c.back}
          </a>

          <div className="stagger-children">
            <p className="project-label mb-4">{exhibition.year}</p>
            <h1 className="mb-4">{exhibition.title}</h1>
            <p className="text-lg text-muted-foreground">{exhibition.venue}</p>
          </div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-content mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {images.map((image, index) => (
              <button
                key={image}
                onClick={() => openLightbox(index)}
                className="aspect-square overflow-hidden cursor-pointer group"
              >
                <SafeImg
                  src={image}
                  alt={`${exhibition.title}, ${c.image} ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  onHardError={removeBroken}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <ImageLightbox
        images={images}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
        title={exhibition.title}
      />
    </>
  );
};

export default ExhibitionGallery;
