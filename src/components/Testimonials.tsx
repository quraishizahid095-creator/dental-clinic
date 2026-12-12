import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Gonzalez',
    treatment: 'Teeth whitening',
    quote:
      'I was nervous about whitening, but the team walked me through everything. Three sessions later my smile has never looked better — and it was completely painless.',
  },
  {
    name: 'David Chen',
    treatment: 'Dental implant',
    quote:
      'After years of hiding my gap in photos, Dr. Okafor gave me an implant that looks and feels like a real tooth. Genuinely life-changing.',
  },
  {
    name: 'Rachel Thompson',
    treatment: 'Family dentistry',
    quote:
      'My kids actually ask when their next dentist visit is. The staff are patient, kind, and brilliant with children. We would not go anywhere else.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-teal-900 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Patients who can not stop smiling
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl bg-white/5 p-8 backdrop-blur transition hover:bg-white/10"
            >
              <Quote className="h-8 w-8 text-teal-400" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-teal-50">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-teal-300">{t.treatment}</p>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
