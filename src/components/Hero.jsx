import { motion, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];
const BADGE_INITIAL = { opacity: 0, y: -10 };
const BADGE_ANIMATE = { opacity: 1, y: 0 };
const BADGE_TRANSITION = { duration: 0.65, ease: EASE };
const SUB_INITIAL = { opacity: 0, y: 18 };
const SUB_ANIMATE = { opacity: 1, y: 0 };
const SUB_TRANSITION = { duration: 0.75, delay: 0.08, ease: EASE };
const CTA_INITIAL = { opacity: 0, scale: 0.95 };
const CTA_ANIMATE = { opacity: 1, scale: 1 };
const CTA_TRANSITION = { duration: 0.75, delay: 0.16, ease: EASE };
const CTA_HOVER = { scale: 1.03, y: -2 };
const CTA_TAP = { scale: 0.96 };
const SCROLL_INITIAL = { opacity: 0 };
const SCROLL_ANIMATE = { opacity: 1 };
const SCROLL_TRANSITION = { duration: 0.85, delay: 0.4 };

export default function Hero({ heroSlotRef, scrollY }) {
  const scrollProgress = useTransform(scrollY, [0, 140], [0, 1], { clamp: true });
  const opacity = useTransform(scrollProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollProgress, [0, 1], [0, 20]);

  return (
    <section
      id="hero"
      style={{ contain: 'layout style' }}
      className="relative flex min-h-[82vh] sm:min-h-[85vh] flex-col items-center justify-center overflow-x-clip px-6 pt-32 pb-12 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] sm:w-[400px] sm:h-[400px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.16)_0%,rgba(230,43,30,0.04)_40%,transparent_65%)]"
      />

      <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6 w-full max-w-5xl mx-auto">
        <motion.div
          initial={BADGE_INITIAL}
          animate={BADGE_ANIMATE}
          transition={BADGE_TRANSITION}
          className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 backdrop-blur-md text-xs font-semibold tracking-wide text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.12)] sm:text-sm"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          TEDx License Application Pending
        </motion.div>

        <div
          ref={heroSlotRef}
          className="flex items-center justify-center min-h-[90px] sm:min-h-[120px] w-full"
        />

        <motion.div
          style={{ opacity, y, willChange: 'transform, opacity' }}
          className="flex flex-col items-center gap-4 w-full"
        >
          <motion.p
            initial={SUB_INITIAL}
            animate={SUB_ANIMATE}
            transition={SUB_TRANSITION}
            className="text-sm font-medium tracking-[0.2em] text-gray-300 uppercase sm:text-lg lg:text-xl"
          >
            Coming Soon{'\u2002\u00B7\u2002'}Date TBA
          </motion.p>

          <motion.a
            initial={CTA_INITIAL}
            animate={CTA_ANIMATE}
            transition={CTA_TRANSITION}
            whileHover={CTA_HOVER}
            whileTap={CTA_TAP}
            href="#committee"
            className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#E62B1E]/50 hover:bg-white/10 hover:shadow-[0_16px_48px_0_rgba(230,43,30,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] sm:text-base"
          >
            Join the Team
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 text-[#E62B1E] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        initial={SCROLL_INITIAL}
        animate={SCROLL_ANIMATE}
        transition={SCROLL_TRANSITION}
        className="mt-12 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest text-gray-500 uppercase font-medium">
          Scroll
        </span>
        <ChevronDown className="h-5 w-5 text-gray-400 animate-bounce" aria-hidden="true" />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent"
      />
    </section>
  );
}
