import { useEffect, useState } from 'react';
import { Menu, X, Phone, Smile } from 'lucide-react';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Our Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-sm backdrop-blur border-b border-teal-100'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled ? 'bg-teal-600 text-white' : 'bg-white/20 text-white backdrop-blur'
            }`}
          >
            <Smile className="h-5 w-5" />
          </span>
          <span
            className={`text-lg font-bold tracking-tight transition-colors ${
              scrolled ? 'text-teal-900' : 'text-white'
            }`}
          >
            Bright<span className="text-teal-500">Smile</span> Dental
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-teal-600 ${
                scrolled ? 'text-slate-700' : 'text-teal-50'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 hover:shadow-md"
          >
            Book Appointment
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="tel:+15551234567"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              scrolled ? 'bg-teal-50 text-teal-700' : 'bg-white/20 text-white'
            }`}
            aria-label="Call us"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            onClick={() => setOpen(!open)}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              scrolled ? 'bg-teal-50 text-teal-700' : 'bg-white/20 text-white'
            }`}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-teal-100 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-teal-600 px-5 py-2.5 text-center text-sm font-semibold text-white"
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}
