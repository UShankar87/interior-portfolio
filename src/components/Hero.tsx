import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';

const STATS = [
  { value: '45+', label: 'Bangalore Homes & Studios' },
  { value: '100%', label: 'Turnkey Execution' },
  { value: '12–18 Wks', label: 'Typical Handover' },
  { value: 'Fixed BOQ', label: 'Transparent Pricing' },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-stone-100/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700">
            <MapPin className="h-3.5 w-3.5 text-terracotta-600" />
            <span>Serving {STUDIO_CONFIG.city}</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Timeless interiors shaped for Bangalore living.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            {STUDIO_CONFIG.tagline} From sunlit Indiranagar apartments to Whitefield courtyard
            villas, we handle architecture, custom carpentry, and turnkey handover.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-terracotta-600"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
              alt="Sunlit Bangalore living room with teak wood furniture and indoor greenery"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/80 via-stone-900/30 to-transparent p-6 text-white">
              <p className="text-xs uppercase tracking-widest text-stone-200">Featured Project</p>
              <p className="mt-1 font-serif text-xl font-medium">The Canopy Residence — Indiranagar</p>
            </div>
          </div>
        </div>
      </div>

      {/* Studio trust metrics */}
      <div className="border-t border-stone-200 bg-white/80">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-stone-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
