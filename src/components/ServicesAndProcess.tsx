import { Compass, Hammer, Layers, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/projects';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Visit & Brief',
    description:
      'We visit your site anywhere in Bangalore, take laser measurements, and align on lifestyle needs and target budget.',
    icon: Compass,
  },
  {
    step: '02',
    title: '3D Visuals & Material Board',
    description:
      'Receive space-planned layouts, photorealistic 3D views, and physical laminate, veneer, and stone samples.',
    icon: Layers,
  },
  {
    step: '03',
    title: 'Fixed BOQ & Execution',
    description:
      'Lock a transparent line-item quote with zero hidden markups. Our site supervisors manage civil, electrical, and carpentry work.',
    icon: Hammer,
  },
  {
    step: '04',
    title: 'Deep Clean & Handover',
    description:
      'Final styling, lighting checks, quality snag list closure, and a move-in-ready handover with a workmanship warranty.',
    icon: Sparkles,
  },
];

export function ServicesAndProcess() {
  return (
    <>
      <section id="services" className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              What We Do
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">
              Tailored Services for Every Space
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50/70 p-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-stone-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {service.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-stone-200 pt-4 text-xs font-semibold uppercase tracking-wider text-terracotta-600">
                  Typical Timeline: {service.timeline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            How We Work
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">
            From Bare Shell to Move-In Ready
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="rounded-2xl border border-stone-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-semibold text-stone-300">
                    {item.step}
                  </span>
                  <Icon className="h-5 w-5 text-terracotta-600" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
