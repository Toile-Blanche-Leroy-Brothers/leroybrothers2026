import { useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SafeImg from "@/components/SafeImg";
import type { TBWork } from "@/data/toileBlancheWorks";
import { localizePath, type Lang } from "@/i18n";

const STUDIO_EMAIL = "hello@leroybrothers.com";

const copy = {
  en: { page: "About this work", enquire: "Enquire about this work", subject: "Enquiry", close: "Close", prev: "Previous work", next: "Next work" },
  fr: { page: "À propos de cette œuvre", enquire: "Demander des informations", subject: "Demande d'informations", close: "Fermer", prev: "Œuvre précédente", next: "Œuvre suivante" },
  nl: { page: "Over dit werk", enquire: "Meer informatie over dit werk", subject: "Informatieaanvraag", close: "Sluiten", prev: "Vorig werk", next: "Volgend werk" },
};

interface WorkLightboxProps {
  works: TBWork[];
  index: number | null;
  lang?: Lang;
  onClose: () => void;
  onIndex: (i: number) => void;
}

/** Full-screen view of one produced work: image, details and a studio enquiry link. No outbound sales link. */
const WorkLightbox = ({ works, index, lang = "en", onClose, onIndex }: WorkLightboxProps) => {
  const c = copy[lang] ?? copy.en;
  const open = index !== null && works.length > 0;
  const many = works.length > 1;
  const prev = useCallback(() => index !== null && onIndex((index - 1 + works.length) % works.length), [index, works.length, onIndex]);
  const next = useCallback(() => index !== null && onIndex((index + 1) % works.length), [index, works.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && many) next();
      else if (e.key === "ArrowLeft" && many) prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, many, next, prev, onClose]);

  if (!open || index === null) return null;
  const w = works[index];
  const details = [w.medium, w.dimensions].filter(Boolean).join(", ");
  const subject = encodeURIComponent(`${c.subject}: Leroy Brothers, ${w.title} (${w.year})`);

  return (
    <div
      className="fixed inset-0 z-[100] bg-foreground/95 animate-fade-in flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Leroy Brothers, ${w.title}, ${w.year}`}
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 text-background hover:opacity-70 transition-opacity" aria-label={c.close}>
        <X className="w-6 h-6" />
      </button>
      {many && (
        <>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-10 p-2 text-background hover:opacity-70 transition-opacity" aria-label={c.prev}>
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-10 p-2 text-background hover:opacity-70 transition-opacity" aria-label={c.next}>
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}
      <div className="flex-1 min-h-0 flex items-center justify-center px-14 md:px-20 pt-16 pb-4">
        <SafeImg
          key={w.image}
          src={w.image}
          alt={`Leroy Brothers, ${w.title}, ${w.year}`}
          className="max-w-full max-h-full object-contain animate-fade-in"
          decoding="async"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        />
      </div>
      <div className="shrink-0 px-6 pb-8 text-center text-background" onClick={(e) => e.stopPropagation()}>
        <p className="text-base font-medium">
          {w.title}, {w.year}
        </p>
        {w.series && w.series !== w.title && <p className="text-sm opacity-70 mt-1">{w.series}</p>}
        {details && <p className="text-sm opacity-70">{details}</p>}
        <a
          href={`mailto:${STUDIO_EMAIL}?subject=${subject}`}
          className="inline-block mt-4 font-mono text-xs uppercase tracking-[0.2em] underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          {c.enquire}
        </a>
        {w.work && (
          <a
            href={localizePath(`/project/toile-blanche/works/${w.work}`, lang)}
            className="inline-block mt-4 ml-6 font-mono text-xs uppercase tracking-[0.2em] underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            {c.page}
          </a>
        )}
        {many && (
          <p className="font-mono text-xs tracking-[0.2em] opacity-50 mt-3">
            {index + 1} / {works.length}
          </p>
        )}
      </div>
    </div>
  );
};

export default WorkLightbox;
