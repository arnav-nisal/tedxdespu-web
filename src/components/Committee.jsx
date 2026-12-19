import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const departments = [
  {
    id: 'curation',
    name: 'Curation',
    mission: 'To source, shape, and refine the ideas that will define our stage.',
    responsibilities: [
      'Scouting and selecting diverse, impactful speakers',
      'Helping speakers structure and rehearse their talks',
      "Ensuring alignment with TED's content guidelines",
    ],
    skills: ['Critical thinking', 'Strong communication', 'Storytelling', 'Research'],
  },
  {
    id: 'event',
    name: 'Event Management',
    mission: 'To orchestrate a seamless and unforgettable event day experience.',
    responsibilities: [
      'Coordinating venue logistics, seating, and stage setup',
      'Managing event flow, scheduling, and timekeeping',
      'Overseeing volunteers and managing on-ground operations',
    ],
    skills: ['Leadership', 'Crisis management', 'Organization', 'Attention to detail'],
  },
  {
    id: 'finance',
    name: 'Finance & Sponsorship',
    mission: 'To secure the resources needed to bring our vision to life.',
    responsibilities: [
      'Pitching to and securing corporate and local sponsors',
      'Managing the event budget and financial planning',
      'Handling ticketing and revenue streams',
    ],
    skills: ['Negotiation', 'Financial planning', 'Networking', 'Persuasion'],
  },
  {
    id: 'content',
    name: 'Content & Copywriting',
    mission: 'To craft the voice and narrative of TEDxDESPU across all channels.',
    responsibilities: [
      'Writing compelling copy for website, social media, and emails',
      'Drafting speaker bios and event brochures',
      'Ensuring a consistent and engaging brand voice',
    ],
    skills: ['Creative writing', 'Editing', 'Brand voice understanding', 'SEO basics'],
  },
  {
    id: 'social',
    name: 'Social Media & Marketing',
    mission: 'To build a vibrant digital community and drive event attendance.',
    responsibilities: [
      'Developing and executing digital marketing campaigns',
      'Managing social media accounts (Instagram, LinkedIn, etc.)',
      'Analyzing engagement and optimizing reach',
    ],
    skills: ['Digital marketing', 'Social media strategy', 'Analytics', 'Community building'],
  },
  {
    id: 'design',
    name: 'Design & Production',
    mission: 'To create the visual identity and capture the essence of the event.',
    responsibilities: [
      'Designing graphics, banners, and promotional materials',
      'Handling photography and videography before and during the event',
      'Managing audio/visual technical requirements on event day',
    ],
    skills: ['Graphic design (Figma/Adobe)', 'Video editing', 'Photography', 'A/V knowledge'],
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Guest Experience',
    mission: 'To ensure every speaker, sponsor, and attendee feels welcomed and valued.',
    responsibilities: [
      'Managing guest check-ins, networking zones, and catering',
      'Providing dedicated support and liaison for speakers and VIPs',
      'Creating engaging off-stage experiences and activities',
    ],
    skills: ['Empathy', 'Customer service', 'Interpersonal skills', 'Problem-solving'],
  },
];

export default function Committee() {
  const [activeTab, setActiveTab] = useState(departments[0].id);
  const activeDept = departments.find((dept) => dept.id === activeTab);

  return (
    <section
      id="committee"
      className="relative bg-[#050505] px-6 py-16 md:py-32 overflow-x-clip"
    >
      <div className="pointer-events-none absolute right-1/2 top-1/2 translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.1)_0%,transparent_65%)] transform-gpu" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-sm font-semibold tracking-[0.25em] text-[#E62B1E] uppercase transform-gpu"
          >
            Join The Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="mt-6 text-3xl font-bold text-white sm:text-4xl transform-gpu"
          >
            Organizing Committee Roles
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="mx-auto mt-4 max-w-xl text-base text-gray-400 transform-gpu"
          >
            Select a department below to learn more about the responsibilities and skills we&apos;re looking for.
          </motion.p>
        </div>

        <div className="mt-12 md:mt-16 flex flex-col lg:flex-row gap-6 lg:gap-10">
          <div className="relative w-full lg:w-1/3">
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x transform-gpu">
              {departments.map((dept) => {
                const isActive = activeTab === dept.id;
                return (
                  <button
                    key={dept.id}
                    onClick={() => setActiveTab(dept.id)}
                    className={`relative flex-shrink-0 snap-start text-left px-5 py-3.5 md:py-4 rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 transform-gpu ${
                      isActive
                        ? 'bg-white/10 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
                        : 'bg-transparent border border-transparent hover:bg-white/5 hover:border-white/10'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute inset-0 rounded-2xl border border-[#E62B1E]/30 bg-[#E62B1E]/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 240, damping: 26, mass: 0.8 }}
                      />
                    )}
                    <span
                      className={`relative z-10 text-sm md:text-base font-medium transition-colors duration-300 whitespace-nowrap lg:whitespace-normal ${
                        isActive ? 'text-white' : 'text-gray-400 hover:text-gray-300'
                      }`}
                    >
                      {dept.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full lg:w-2/3 min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeDept && (
                <motion.div
                  key={activeDept.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 sm:p-10 shadow-[0_16px_40px_0_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] transform-gpu"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">{activeDept.name}</h3>
                  <p className="text-lg text-[#E62B1E] font-medium mb-8">{activeDept.mission}</p>

                  <div className="grid sm:grid-cols-2 gap-10">
                    <div>
                      <h4 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-3">
                        {activeDept.responsibilities.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-300">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E62B1E]" />
                            <span className="text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">
                        Ideal Skills
                      </h4>
                      <ul className="space-y-3">
                        {activeDept.skills.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-300">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                            <span className="text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
