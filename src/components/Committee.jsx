import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  Mic,
  LayoutGrid,
  Megaphone,
  Video,
  Wallet,
  Users,
} from 'lucide-react';
import { ROLES, COMPLIANCE_NOTE } from '../data/roles.js';

const EASE = [0.16, 1, 0.3, 1];
const HEADING_VIEWPORT = { once: true, amount: 0.2 };
const HEADING_INITIAL = { opacity: 0, y: 22 };
const HEADING_VIEW = { opacity: 1, y: 0 };
const CARD_INITIAL = { opacity: 0, y: 24, scale: 0.97 };
const CARD_VIEW = { opacity: 1, y: 0, scale: 1 };
const CARD_VIEWPORT = { once: true, amount: 0.15 };

const ROLE_ICONS = {
  curation: Mic,
  operations: LayoutGrid,
  comms: Megaphone,
  production: Video,
  finance: Wallet,
};

const PROCESS_STEPS = [
  { step: '01', title: 'Online Application', detail: 'Verify with @despu.edu.in' },
  { step: '02', title: 'Shortlisting', detail: 'Reviewed by the organizers' },
  { step: '03', title: 'Campus Interview', detail: 'In-person conversation' },
];

export default function Committee() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section
      ref={sectionRef}
      id="committee"
      style={{ contain: 'layout style' }}
      className="relative scroll-mt-4 bg-[#050505] px-6 pt-20 pb-20 md:pt-24 md:pb-28 overflow-x-clip"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: orbY, willChange: 'transform' }}
        className="pointer-events-none absolute right-1/2 top-1/2 translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[620px] sm:h-[620px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.11)_0%,transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <motion.h2
            initial={HEADING_INITIAL}
            whileInView={HEADING_VIEW}
            viewport={HEADING_VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-sm font-semibold tracking-[0.25em] text-[#E62B1E] uppercase"
          >
            Join the Team
          </motion.h2>
          <motion.p
            initial={HEADING_INITIAL}
            whileInView={HEADING_VIEW}
            viewport={HEADING_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="mt-3 sm:mt-4 text-3xl font-bold text-white sm:text-4xl"
          >
            Department Head Recruitment
          </motion.p>
          <motion.p
            initial={HEADING_INITIAL}
            whileInView={HEADING_VIEW}
            viewport={HEADING_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            className="mx-auto mt-3.5 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-400"
          >
            We are recruiting five Department Heads to lead the inaugural TEDxDESPU Core Committee and build the event from the ground up.
          </motion.p>
        </div>

        {/* Clean editorial 3-step selection timeline */}
        <motion.ol
          initial={HEADING_INITIAL}
          whileInView={HEADING_VIEW}
          viewport={HEADING_VIEWPORT}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
          aria-label="Selection process"
          className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0 border-y border-white/[0.08] py-5"
        >
          {PROCESS_STEPS.map((item, index) => (
            <li
              key={item.step}
              className={`flex items-center gap-3.5 sm:flex-col sm:items-center sm:text-center sm:gap-1.5 sm:px-4 ${
                index > 0 ? 'sm:border-l sm:border-white/[0.08]' : ''
              }`}
            >
              <span className="font-mono text-xs font-semibold tracking-widest text-[#E62B1E] shrink-0">
                {item.step}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white leading-tight">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">{item.detail}</p>
              </div>
            </li>
          ))}
        </motion.ol>

        {/* 5-card grid: rock-solid 3+2 centered on desktop, 2+2+1 centered on tablet, stacked on mobile */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6">
          {ROLES.map((role, index) => {
            const Icon = ROLE_ICONS[role.slug] || Users;
            const spanClass =
              index === 3
                ? 'lg:col-span-2 lg:col-start-2'
                : index === 4
                  ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.75rem)] lg:col-span-2 lg:col-start-4 lg:mx-0 lg:w-auto'
                  : 'lg:col-span-2';
            return (
              <motion.article
                key={role.slug}
                initial={CARD_INITIAL}
                whileInView={CARD_VIEW}
                viewport={CARD_VIEWPORT}
                transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
                whileHover={{ y: -5 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#E62B1E]/45 hover:bg-white/[0.07] hover:shadow-[0_18px_48px_0_rgba(230,43,30,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] ${spanClass}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#E62B1E] to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E62B1E]/10 text-[#E62B1E] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:bg-[#E62B1E]/20 group-hover:shadow-[0_0_24px_rgba(230,43,30,0.35)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-gray-300 whitespace-nowrap">
                    <Users className="h-3 w-3 text-[#E62B1E]" aria-hidden="true" />
                    {role.teamSize}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                  {role.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
                  {role.description}
                </p>

                <div className="mt-6 pt-4 border-t border-white/[0.07]">
                  <Link
                    to={`/apply?role=${role.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-[#E62B1E] transition-colors duration-200 focus:outline-none focus-visible:text-[#E62B1E]"
                  >
                    <span>Apply for this role</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={HEADING_INITIAL}
          whileInView={HEADING_VIEW}
          viewport={HEADING_VIEWPORT}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="mt-12 flex flex-col items-center text-center"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/apply"
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#E62B1E] px-8 py-4 text-sm sm:text-base font-semibold tracking-wide text-white shadow-[0_12px_36px_rgba(230,43,30,0.35)] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#ff3628] hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(230,43,30,0.5)] active:translate-y-0 active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
              />
              <span className="relative z-10">Apply for Core Committee</span>
              <ArrowRight
                className="relative z-10 h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs sm:text-sm font-medium text-gray-200 backdrop-blur-md">
              <CalendarClock className="h-4 w-4 text-[#E62B1E] shrink-0" aria-hidden="true" />
              <span>Applications close 5th Jan</span>
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-xs leading-relaxed text-gray-400/80">
            {COMPLIANCE_NOTE}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
