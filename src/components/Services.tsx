import {
  Baby,
  HeartPulse,
  Sparkles,
  Stethoscope,
  Syringe,
  Wand2,
} from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Dentistry',
    description:
      'Comprehensive exams, professional cleanings, and fillings to keep your whole mouth healthy year-round.',
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    description:
      'Professional-grade whitening treatments that lift stains gently and brighten your smile by several shades.',
  },
  {
    icon: Wand2,
    title: 'Cosmetic Dentistry',
    description:
      'Porcelain veneers, bonding, and smile design tailored to the shape and shade that suits you best.',
  },
  {
    icon: Syringe,
    title: 'Dental Implants',
    description:
      'Permanent, natural-looking replacements for missing teeth, placed with precision-guided technology.',
  },
  {
    icon: HeartPulse,
    title: 'Emergency Care',
    description:
      'Same-day appointments for toothaches, chips, and injuries — because dental emergencies cannot wait.',
  },
  {
    icon: Baby,
    title: "Children's Dentistry",
    description:
      'Friendly, fear-free visits that set kids up for a lifetime of healthy habits and happy check-ups.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            Our Services
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Complete care for every smile
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Whatever your smile needs, we have the expertise and technology to
            deliver it comfortably.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-slate-100 bg-slate-50/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-xl hover:shadow-teal-900/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
