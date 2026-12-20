import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';

export function Footer() {
  return (
    <>
      <footer className="border-t border-stone-800 bg-stone-950 px-4 py-8 text-center text-xs text-stone-400 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.name} • {STUDIO_CONFIG.city}
          </p>
          <p className="text-stone-500">
            Residential &amp; Commercial Interiors • {STUDIO_CONFIG.instagramHandle}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp button for instant Bangalore client inquiries */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-500"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
