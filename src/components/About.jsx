import { motion } from 'framer-motion';
import { Lightbulb, Mic, Users } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const highlights = [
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
      'An independently organized event application (pending license from TED) to showcase powerful talks from our own community.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description:
      'Built by passionate students and faculty of DESPU, creating a platform for dialogue and discovery.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#050505] px-6 pt-4 pb-20 md:pt-8 md:pb-28 overflow-x-clip"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.1)_0%,transparent_65%)] transform-gpu" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative z-10 mx-auto max-w-4xl text-center transform-gpu"
      >
        <h2 className="text-sm font-semibold tracking-[0.25em] text-[#E62B1E] uppercase">
          About the Event
        </h2>
        <p className="mt-3 sm:mt-5 text-3xl font-bold leading-snug text-white sm:text-4xl">
          Where ideas converge and
          <br className="hidden sm:inline" /> perspectives shift.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          TEDxDESPU is a proposed independently organized TEDx event hosted at DESPU. We believe in the power of ideas to transform mindsets, ignite conversations, and build bridges across disciplines. Our mission is to create a stage where bold thinkers and storytellers come together to share insights that matter.
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto mt-12 md:mt-16 grid max-w-5xl gap-6 sm:grid-cols-3">
        {highlights.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group cursor-pointer rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-8 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#E62B1E]/40 hover:bg-white/10 hover:shadow-[0_16px_48px_0_rgba(230,43,30,0.22),inset_0_1px_0_rgba(255,255,255,0.1)] transform-gpu"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E62B1E]/10 text-[#E62B1E] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-[#E62B1E]/20 group-hover:shadow-[0_0_20px_rgba(230,43,30,0.4)]">
              <item.icon className="h-7 w-7" />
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
