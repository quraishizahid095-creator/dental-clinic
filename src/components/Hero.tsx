import { ArrowRight, Phone, Shield, Sparkles, Star } from 'lucide-react';

const HERO_IMAGE =
  'https://images.pexels.com/photos/6502543/pexels-photo-6502543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Modern dental clinic"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-950/90 via-teal-900/75 to-teal-800/40" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-white/10 px-4 py-1.5 backdrop-blur">
            <Sparkles className="h-4 w-4 text-teal-300" />
            <span className="text-sm font-medium text-teal-50">
              Trusted by 10,000+ happy patients
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            A healthier smile,
            <span className="block text-teal-300">a brighter you.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-teal-50/90">
            Gentle, modern dentistry for the whole family. From routine
            check-ups to complete smile makeovers — all under one roof, with
            care that puts you first.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="#book"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-900/30 transition hover:bg-teal-400"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              (555) 123-4567
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-medium text-white">
                4.9 rating · 2,300+ reviews
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-teal-300" />
              <span className="text-sm font-medium text-white">
                Most insurance plans accepted
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
