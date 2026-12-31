import { motion, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];
const LINE_INITIAL = { scaleX: 0, opacity: 0 };
const LINE_ANIMATE = { scaleX: 1, opacity: 1 };
const LINE_TRANSITION = { duration: 0.9, delay: 0.12, ease: EASE };
const SUB_INITIAL = { opacity: 0, y: 20, letterSpacing: '0.28em' };
const SUB_ANIMATE = { opacity: 1, y: 0, letterSpacing: '0.2em' };
const SUB_TRANSITION = { duration: 0.85, delay: 0.18, ease: EASE };
const CTA_INITIAL = { opacity: 0, y: 16, scale: 0.96 };
const CTA_ANIMATE = { opacity: 1, y: 0, scale: 1 };
const CTA_TRANSITION = { duration: 0.75, delay: 0.28, ease: EASE };
const CTA_HOVER = { scale: 1.03, y: -2 };
const CTA_TAP = { scale: 0.97 };
const SCROLL_INITIAL = { opacity: 0, y: 8 };
const SCROLL_ANIMATE = { opacity: 1, y: 0 };
const SCROLL_TRANSITION = { duration: 0.85, delay: 0.5, ease: EASE };

export default function Hero({ heroSlotRef, scrollY }) {
  const scrollProgress = useTransform(scrollY, [0, 160], [0, 1], { clamp: true });
  const opacity = useTransform(scrollProgress, [0, 0.65], [1, 0]);
  const y = useTransform(scrollProgress, [0, 1], [0, 28]);
  const glowY = useTransform(scrollY, [0, 500], [0, 90]);
  const glowScale = useTransform(scrollY, [0, 500], [1, 1.18]);

  const handleJoinClick = (e) => {
    const target = document.getElementById('committee');
    if (target) {
      e.preventDefault();
      const headerOffset = 20;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      style={{ contain: 'layout style' }}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-x-clip px-6 py-28 text-center"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0"
      />

      {/* Ambient breathing spotlight with scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY, scale: glowScale, willChange: 'transform' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-[300px] h-[300px] sm:w-[520px] sm:h-[520px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.2)_0%,rgba(230,43,30,0.06)_38%,transparent_68%)]"
        />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center gap-5 sm:gap-6 w-full max-w-5xl mx-auto">
        <div
          ref={heroSlotRef}
          className="flex items-center justify-center min-h-[96px] sm:min-h-[128px] w-full"
        />

        <motion.div
          style={{ opacity, y, willChange: 'transform, opacity' }}
          className="flex flex-col items-center gap-5 w-full"
        >
          <motion.div
            aria-hidden="true"
            initial={LINE_INITIAL}
            animate={LINE_ANIMATE}
            transition={LINE_TRANSITION}
            className="h-px w-24 sm:w-36 bg-gradient-to-r from-transparent via-[#E62B1E]/80 to-transparent"
          />

          <motion.p
            initial={SUB_INITIAL}
            animate={SUB_ANIMATE}
            transition={SUB_TRANSITION}
            className="text-sm font-medium text-gray-300 uppercase sm:text-lg lg:text-xl"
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
            onClick={handleJoinClick}
            className="group relative mt-2 inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#E62B1E]/60 hover:bg-white/10 hover:shadow-[0_16px_48px_0_rgba(230,43,30,0.28),inset_0_1px_0_rgba(255,255,255,0.2)] sm:text-base"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
            />
            <span className="relative z-10">Join the Team</span>
            <ArrowRight className="relative z-10 h-4 w-4 sm:h-5 sm:w-5 text-[#E62B1E] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
          </motion.a>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: EASE }}
            className="text-[11px] font-medium tracking-[0.2em] text-gray-500 uppercase"
          >
            Recruiting Core Committee Department Heads
          </motion.p>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        style={{ opacity }}
        initial={SCROLL_INITIAL}
        animate={SCROLL_ANIMATE}
        transition={SCROLL_TRANSITION}
        className="absolute bottom-6 sm:bottom-8 inset-x-0 mx-auto w-fit z-10 flex flex-col items-center gap-2 group cursor-pointer"
      >
        <span className="text-[11px] tracking-[0.28em] text-gray-500 group-hover:text-gray-300 transition-colors uppercase font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center"
        >
          <span aria-hidden="true" className="h-6 w-px bg-gradient-to-b from-transparent to-[#E62B1E]/70" />
          <ChevronDown className="h-4 w-4 -mt-1 text-gray-400 group-hover:text-[#E62B1E] transition-colors" aria-hidden="true" />
        </motion.div>
      </motion.a>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent"
      />
    </section>
  );
}
