import { Mail, MapPin, Phone, Smile } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-teal-950 py-14 text-teal-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-white">
                <Smile className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold text-white">
                Bright<span className="text-teal-400">Smile</span> Dental
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-teal-200/80">
              Gentle, modern dentistry for the whole family. Healthy smiles,
              happy patients.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              Quick links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Services', href: '#services' },
                { label: 'About us', href: '#about' },
                { label: 'Our team', href: '#team' },
                { label: 'Book appointment', href: '#book' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-teal-200/80 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-teal-200/80">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> (555) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> hello@brightsmiledental.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                123 Smile Avenue, Suite 200, Springfield, ST 12345
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-teal-900 pt-6 text-center text-sm text-teal-200/60">
          &copy; {new Date().getFullYear()} BrightSmile Dental. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
