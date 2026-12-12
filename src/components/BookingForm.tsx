import { useCallback, useMemo, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

const services = [
  'General check-up & cleaning',
  'Teeth whitening',
  'Cosmetic consultation',
  'Dental implants',
  'Emergency care',
  "Children's dentistry",
];

const dentists = [
  { value: 'no-preference', label: 'No preference' },
  { value: 'Dr. Sarah Mitchell', label: 'Dr. Sarah Mitchell' },
  { value: 'Dr. James Okafor', label: 'Dr. James Okafor' },
  { value: 'Dr. Elena Vasquez', label: 'Dr. Elena Vasquez' },
];

const timeSlots = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  dentist: string;
  date: string;
  time: string;
  notes: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  service: services[0],
  dentist: dentists[0].value,
  date: '',
  time: '',
  notes: '',
};

const inputClasses =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 transition focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20';

const labelClasses = 'mb-1.5 block text-sm font-medium text-slate-700';

function todayISO(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const minDate = useMemo(todayISO, []);

  const set = useCallback(
    (field: keyof FormState) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
      },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.date || !form.time) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setStatus('submitting');

    const { error } = await supabase.from('appointments').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      service: form.service,
      dentist: form.dentist,
      date: form.date,
      time: form.time,
      notes: form.notes.trim() || null,
    });

    if (error) {
      setStatus('error');
      setErrorMessage(
        'Something went wrong while sending your request. Please try again or call us.'
      );
      return;
    }

    setStatus('success');
    setForm(initialForm);
  };

  return (
    <section id="book" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-teal-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-teal-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            Appointments
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Book your visit in under a minute
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Tell us when suits you and we will confirm your appointment by
            phone or email within one business day.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-slate-100 bg-slate-50/80 p-6 shadow-xl shadow-teal-900/5 sm:p-10">
          {status === 'success' ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
                <CheckCircle2 className="h-9 w-9 text-teal-600" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-slate-900">
                Request received!
              </h3>
              <p className="mx-auto mt-3 max-w-md text-slate-600">
                Thank you for choosing BrightSmile Dental. We will contact you
                shortly to confirm your appointment time.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-8 rounded-full bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Book another appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClasses}>
                    Full name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Jane Doe"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClasses}>
                    Phone number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="(555) 000-0000"
                    className={inputClasses}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className={labelClasses}>
                    Email address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={set('email')}
                    placeholder="jane@example.com"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="service" className={labelClasses}>
                    Service
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={set('service')}
                    className={inputClasses}
                  >
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="dentist" className={labelClasses}>
                    Preferred dentist
                  </label>
                  <select
                    id="dentist"
                    value={form.dentist}
                    onChange={set('dentist')}
                    className={inputClasses}
                  >
                    {dentists.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="date" className={labelClasses}>
                    Preferred date *
                  </label>
                  <input
                    id="date"
                    type="date"
                    required
                    min={minDate}
                    value={form.date}
                    onChange={set('date')}
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="time" className={labelClasses}>
                    Preferred time *
                  </label>
                  <select
                    id="time"
                    required
                    value={form.time}
                    onChange={set('time')}
                    className={inputClasses}
                  >
                    <option value="" disabled>
                      Select a time
                    </option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className={labelClasses}>
                    Anything we should know? (optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={set('notes')}
                    placeholder="Insurance details, dental concerns, accessibility needs..."
                    className={inputClasses}
                  />
                </div>
              </div>

              {status === 'error' && errorMessage && (
                <div className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending request...
                  </>
                ) : (
                  <>
                    <CalendarDays className="h-5 w-5" />
                    Request Appointment
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
