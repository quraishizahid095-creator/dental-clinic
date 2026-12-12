import { Clock, Mail, MapPin, Phone } from 'lucide-react';

const CLINIC_IMAGE =
  'https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const hours = [
  { days: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
  { days: 'Saturday', time: '9:00 AM – 2:00 PM' },
  { days: 'Sunday', time: 'Closed' },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <img
              src={CLINIC_IMAGE}
              alt="BrightSmile Dental clinic interior"
              className="h-64 w-full object-cover lg:h-full"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Visit us or get in touch
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Free parking right outside, wheelchair accessible, and just two
              blocks from the metro station.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Our location</p>
                  <p className="text-slate-600">
                    123 Smile Avenue, Suite 200, Springfield, ST 12345
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Call us</p>
                  <a
                    href="tel:+15551234567"
                    className="text-slate-600 transition hover:text-teal-700"
                  >
                    (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Email us</p>
                  <a
                    href="mailto:hello@brightsmiledental.com"
                    className="text-slate-600 transition hover:text-teal-700"
                  >
                    hello@brightsmiledental.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">Opening hours</p>
                  <div className="mt-1 space-y-1">
                    {hours.map((h) => (
                      <div
                        key={h.days}
                        className="flex justify-between gap-6 text-slate-600 sm:max-w-xs"
                      >
                        <span>{h.days}</span>
                        <span className="font-medium text-slate-800">
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
