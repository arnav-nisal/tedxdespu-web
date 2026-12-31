import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();
const EASE = [0.16, 1, 0.3, 1];
const FOOTER_VIEWPORT = { once: true, amount: 0.2 };

const ORGANIZERS = [
  {
    initials: 'AN',
    name: 'Arnav Nisal',
    role: 'Lead Organizer (Licensee)',
    isLead: true,
    email: 'arnavnisal@gmail.com',
    phoneDisplay: '+91 90216 77216',
    phoneHref: 'tel:+919021677216',
  },
  {
    initials: 'PP',
    name: 'Pradyumna Pandekar',
    role: 'Co-Organizer',
    isLead: false,
    email: 'pradyumnapandekar18@gmail.com',
    phoneDisplay: '+91 94228 82925',
    phoneHref: 'tel:+919422882925',
  },
];

export default function Footer() {
  return (
    <footer
      style={{ contain: 'layout style paint' }}
      className="relative z-10 border-t border-white/10 bg-[#050505] px-6 py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={FOOTER_VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto max-w-6xl"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#E62B1E] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E62B1E]" aria-hidden="true" />
              Contact the Organizers
            </h3>
            <p className="mt-1.5 text-sm text-gray-400">
              Questions about the event or Core Committee roles? Reach out directly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ORGANIZERS.map((person) => (
            <div
              key={person.email}
              className={`group relative overflow-hidden rounded-2xl border p-5 sm:p-6 backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-300 ${
                person.isLead
                  ? 'border-[#E62B1E]/25 bg-gradient-to-br from-[#E62B1E]/[0.07] via-white/[0.03] to-transparent hover:border-[#E62B1E]/50 hover:shadow-[0_12px_40px_rgba(230,43,30,0.14)]'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-sm font-bold tracking-wider ${
                    person.isLead
                      ? 'border-[#E62B1E]/40 bg-[#E62B1E]/15 text-red-100'
                      : 'border-white/15 bg-white/[0.06] text-gray-200'
                  }`}
                >
                  {person.initials}
                </div>

                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-semibold text-white leading-tight truncate">
                    {person.name}
                  </p>
                  <span
                    className={`mt-1.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${
                      person.isLead
                        ? 'border border-[#E62B1E]/35 bg-[#E62B1E]/15 text-red-200'
                        : 'border border-white/12 bg-white/[0.05] text-gray-300'
                    }`}
                  >
                    {person.role}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2 pt-4 border-t border-white/[0.07] text-xs sm:text-sm text-gray-300">
                <a
                  href={`mailto:${person.email}`}
                  className="inline-flex min-w-0 items-center gap-2.5 hover:text-[#E62B1E] transition-colors"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-gray-500 group-hover:text-[#E62B1E]/80 transition-colors"
                    aria-hidden="true"
                  />
                  <span className="truncate">{person.email}</span>
                </a>
                <a
                  href={person.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#E62B1E] transition-colors"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-gray-500 group-hover:text-[#E62B1E]/80 transition-colors"
                    aria-hidden="true"
                  />
                  <span>{person.phoneDisplay}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs sm:text-sm tracking-wide text-gray-400">
            This independent TEDx event is operated under license from TED.
          </p>
          <p className="text-xs text-gray-600">
            © {CURRENT_YEAR} TEDxDESPU. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
