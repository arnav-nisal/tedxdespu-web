import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lightbulb, Mic, Users } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];
const HEADER_INITIAL = { opacity: 0, y: 28 };
const HEADER_VIEW = { opacity: 1, y: 0 };
const HEADER_VIEWPORT = { once: true, amount: 0.2 };
const HEADER_TRANSITION = { duration: 0.7, ease: EASE };
const CARD_INITIAL = { opacity: 0, y: 28, scale: 0.96 };
const CARD_VIEW = { opacity: 1, y: 0, scale: 1 };
const CARD_VIEWPORT = { once: true, amount: 0.2 };
const CARD_HOVER = { y: -8, scale: 1.02 };
const CARD_TAP = { scale: 0.98 };

const HIGHLIGHTS = [
  {
    icon: Lightbulb,
    title: 'Ideas Worth Spreading',
    description:
      'TEDx brings together thinkers and doers to share ideas that spark curiosity, challenge assumptions, and inspire action.',
  },
  {
    icon: Mic,
    title: 'Local Voices, Global Stage',
    description:
      'An independently organized TEDx event showcasing powerful talks from our own community.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description:
      'Built by passionate students and faculty of DESPU, creating a platform for dialogue and discovery.',
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.06, 0.94]);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{ contain: 'layout style' }}
      className="relative scroll-mt-12 bg-[#050505] px-6 pt-8 pb-20 md:pt-14 md:pb-28 overflow-x-clip"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: orbY, scale: orbScale, willChange: 'transform' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[520px] sm:h-[520px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.12)_0%,transparent_65%)]"
      />

      <motion.div
        initial={HEADER_INITIAL}
        whileInView={HEADER_VIEW}
        viewport={HEADER_VIEWPORT}
        transition={HEADER_TRANSITION}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <h2 className="text-sm font-semibold tracking-[0.25em] text-[#E62B1E] uppercase">
          About the Event
        </h2>
        <p className="mt-3 sm:mt-5 text-3xl font-bold leading-snug text-white sm:text-4xl">
          Where ideas converge and
          <br className="hidden sm:inline" /> perspectives shift.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          TEDxDESPU is an independently organized TEDx event hosted at DESPU. We believe in the power of ideas to transform mindsets, ignite conversations, and build bridges across disciplines. Our mission is to create a stage where bold thinkers and storytellers come together to share insights that matter.
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto mt-12 md:mt-16 grid max-w-5xl gap-6 sm:grid-cols-3">
        {HIGHLIGHTS.map((item, index) => (
          <motion.div
            key={item.title}
            initial={CARD_INITIAL}
            whileInView={CARD_VIEW}
            viewport={CARD_VIEWPORT}
            transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
            whileHover={CARD_HOVER}
            whileTap={CARD_TAP}
            className="group relative overflow-hidden cursor-pointer rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 px-6 py-8 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)] transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#E62B1E]/45 hover:bg-white/[0.08] hover:shadow-[0_18px_48px_0_rgba(230,43,30,0.22),inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#E62B1E] to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
            />
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E62B1E]/10 text-[#E62B1E] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#E62B1E]/20 group-hover:shadow-[0_0_24px_rgba(230,43,30,0.4)]">
              <item.icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-400 group-hover:text-gray-200 transition-colors duration-300">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
