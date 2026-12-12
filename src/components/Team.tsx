import { GraduationCap } from 'lucide-react';

const team = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Lead Dentist & Founder',
    credentials: 'DDS, 18 years of experience',
    image:
      'https://images.pexels.com/photos/3881181/pexels-photo-3881181.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. James Okafor',
    role: 'Implant & Oral Surgery Specialist',
    credentials: 'DMD, MS — Implantology',
    image:
      'https://images.pexels.com/photos/5355863/pexels-photo-5355863.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Elena Vasquez',
    role: 'Pediatric Dentist',
    credentials: 'DDS — Children\u2019s dentistry',
    image:
      'https://images.pexels.com/photos/8413334/pexels-photo-8413334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            Our Team
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Meet the people behind your smile
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="group overflow-hidden rounded-3xl bg-slate-50 shadow-sm transition hover:shadow-xl"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-teal-700">
                  {member.role}
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <GraduationCap className="h-4 w-4" />
                  {member.credentials}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
