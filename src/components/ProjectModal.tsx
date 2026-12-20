import { useEffect, useState } from 'react';
import { Check, Clock, MapPin, MessageCircle, Ruler, Wallet, X } from 'lucide-react';
import { getWhatsAppUrl } from '../config/studio';
import type { InteriorProject } from '../data/projects';

interface ProjectModalProps {
  project: InteriorProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reset gallery index whenever a different project is opened
  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  // Close modal on Escape key and lock background scroll while open
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeImage = project.gallery[activeImageIndex] ?? project.coverImage;
  const whatsappInquiryUrl = getWhatsAppUrl(
    `Hi! I liked "${project.title}" (${project.location}) on your website and would like to discuss a similar interior project in Bangalore.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-stone-800 shadow-md transition hover:bg-stone-100"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Gallery */}
        <div className="bg-stone-900">
          <img
            src={activeImage}
            alt={`${project.title} view ${activeImageIndex + 1}`}
            className="aspect-[16/9] w-full object-cover"
          />
          {project.gallery.length > 1 && (
            <div className="flex gap-2 overflow-x-auto bg-stone-900/90 p-3">
              {project.gallery.map((imgUrl, index) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    index === activeImageIndex
                      ? 'border-terracotta-500 opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-90'
                  }`}
                >
                  <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-terracotta-600">
            <MapPin className="h-3.5 w-3.5" />
            <span>{project.location}</span>
            <span className="text-stone-300">•</span>
            <span className="text-stone-500">Completed {project.year}</span>
          </div>

          <h2 id="project-modal-title" className="mt-2 font-serif text-3xl font-semibold text-stone-900">
            {project.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            {project.summary}
          </p>

          {/* Key Specs */}
          <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-stone-200 bg-stone-50 p-4">
            <div className="flex items-center gap-2.5">
              <Ruler className="h-4 w-4 text-terracotta-600" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-stone-500">Area</p>
                <p className="text-sm font-semibold text-stone-900">
                  {project.areaSqFt.toLocaleString('en-IN')} sq.ft
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-terracotta-600" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-stone-500">Timeline</p>
                <p className="text-sm font-semibold text-stone-900">{project.durationWeeks} Weeks</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Wallet className="h-4 w-4 text-terracotta-600" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-stone-500">Budget</p>
                <p className="text-sm font-semibold text-stone-900">{project.budgetRange}</p>
              </div>
            </div>
          </div>

          {/* Highlights & Materials */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-xl font-semibold text-stone-900">Design Highlights</h3>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-stone-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-stone-900">Material Palette</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.materials.map((material) => (
                  <span
                    key={material}
                    className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700"
                  >
                    {material}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
            <p className="text-xs text-stone-500">
              Planning a similar space in Bangalore? Get a customized estimate.
            </p>
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
