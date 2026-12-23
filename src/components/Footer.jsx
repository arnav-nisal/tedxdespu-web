import { motion } from 'framer-motion';
import { Mail, Phone, User } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();
const EASE = [0.16, 1, 0.3, 1];
const FOOTER_VIEWPORT = { once: true, amount: 0.2 };

export default function Footer() {
  return (
    <footer
      style={{ contain: 'layout style paint' }}
      className="border-t border-white/10 bg-[#050505] px-6 py-12 relative z-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={FOOTER_VIEWPORT}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto max-w-6xl flex flex-col items-center justify-between gap-8 md:flex-row md:items-end"
      >
        <div className="w-full md:w-auto rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          <h3 className="text-sm font-semibold tracking-widest text-[#E62B1E] uppercase mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E62B1E] animate-pulse" aria-hidden="true" />
            Contact Us
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="flex flex-col gap-2 rounded-xl bg-white/[0.03] border border-white/5 p-3.5 hover:border-white/20 hover:bg-white/[0.06] transition-[background-color,border-color] duration-300 group">
              <div className="flex items-center gap-2 font-medium text-white">
                <User className="h-4 w-4 text-[#E62B1E] shrink-0" aria-hidden="true" />
                <span>Arnav Nisal</span>
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-gray-300">
                <a
                  href="mailto:arnavnisal@gmail.com"
                  className="flex items-center gap-2 hover:text-[#E62B1E] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-gray-400 group-hover:text-[#E62B1E] transition-colors" aria-hidden="true" />
                  <span>arnavnisal@gmail.com</span>
                </a>
                <a
                  href="tel:+919021677216"
                  className="flex items-center gap-2 hover:text-[#E62B1E] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gray-400 group-hover:text-[#E62B1E] transition-colors" aria-hidden="true" />
                  <span>+91 9021677216</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl bg-white/[0.03] border border-white/5 p-3.5 hover:border-white/20 hover:bg-white/[0.06] transition-[background-color,border-color] duration-300 group">
              <div className="flex items-center gap-2 font-medium text-white">
                <User className="h-4 w-4 text-[#E62B1E] shrink-0" aria-hidden="true" />
                <span>Pradyumna Pandekar</span>
              </div>
              <div className="flex flex-col gap-1.5 text-xs text-gray-300">
                <a
                  href="mailto:pradyumnapandekar18@gmail.com"
                  className="flex items-center gap-2 hover:text-[#E62B1E] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-gray-400 group-hover:text-[#E62B1E] transition-colors" aria-hidden="true" />
                  <span>pradyumnapandekar18@gmail.com</span>
                </a>
                <a
                  href="tel:+919422882925"
                  className="flex items-center gap-2 hover:text-[#E62B1E] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gray-400 group-hover:text-[#E62B1E] transition-colors" aria-hidden="true" />
                  <span>+91 94228 82925</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center md:text-right">
          <p className="text-xs sm:text-sm tracking-wide text-gray-400 max-w-md mx-auto md:mx-0">
            This independent TEDx event is operated under license from TED.
          </p>
          <p className="mt-3 text-xs text-gray-600">
            © {CURRENT_YEAR} TEDxDESPU. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
