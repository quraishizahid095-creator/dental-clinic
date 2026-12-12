import { Award, Clock, HeartHandshake, Microscope } from 'lucide-react';

const ABOUT_IMAGE =
  'https://images.pexels.com/photos/3884101/pexels-photo-3884101.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const highlights = [
  {
    icon: Award,
    title: 'Experienced team',
    text: 'Board-certified dentists with decades of combined practice.',
  },
  {
    icon: Microscope,
    title: 'Modern technology',
    text: 'Digital X-rays, 3D imaging, and same-day restorations.',
  },
  {
    icon: HeartHandshake,
    title: 'Comfort-first care',
    text: 'Gentle techniques and a calming environment for every patient.',
  },
  {
    icon: Clock,
    title: 'Convenient hours',
    text: 'Early mornings, evenings, and weekend appointments available.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-teal-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img
              src={ABOUT_IMAGE}
              alt="Dentist talking with a smiling patient"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-teal-700 px-6 py-5 text-white shadow-lg sm:right-8">
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm text-teal-100">
                years serving the community
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Dentistry that feels less like a clinic, more like care
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              At BrightSmile Dental, we believe a trip to the dentist should
              never be something you dread. Our warm team takes the time to
              listen, explain, and tailor every treatment to you — never the
              other way around.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
