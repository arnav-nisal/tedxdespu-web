import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const TEDX_EVENT_URL = 'https://www.ted.com/tedx/events/72023';

const NAV_LINKS = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Committee', href: '#committee' },
];

const SCROLL_SPRING = { stiffness: 180, damping: 24, mass: 0.1 };
const PAGE_PROGRESS_SPRING = { stiffness: 200, damping: 30, restDelta: 0.001 };
const MENU_TRANSITION = { duration: 0.28, ease: [0.16, 1, 0.3, 1] };

export default function Header({ heroSlotRef, scrollY }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 80
  );
  const headerSlotRef = useRef(null);
  const logoRef = useRef(null);
  const rafRef = useRef(null);

  const heroX = useMotionValue(0);
  const heroY = useMotionValue(0);
  const heroScale = useMotionValue(2.6);

  const scrollProgress = useTransform(scrollY, [0, 140], [0, 1], { clamp: true });
  const smoothProgress = useSpring(scrollProgress, SCROLL_SPRING);
  const { scrollYProgress } = useScroll();
  const pageProgress = useSpring(scrollYProgress, PAGE_PROGRESS_SPRING);

  const computeTransform = useCallback(() => {
    const heroEl = heroSlotRef?.current;
    const headerEl = headerSlotRef?.current;
    if (!heroEl || !headerEl) return;

    const heroRect = heroEl.getBoundingClientRect();
    const headerRect = headerEl.getBoundingClientRect();
    const logoWidth = logoRef.current ? logoRef.current.offsetWidth : 150;

    const heroCenterX = heroRect.left + heroRect.width / 2;
    const heroCenterY = heroRect.top + window.scrollY + heroRect.height / 2;
    const headerCenterX = headerRect.left + logoWidth / 2;
    const headerCenterY = headerRect.top + headerRect.height / 2;

    const width = window.innerWidth;
    const scale = width < 640 ? 1.8 : width < 1024 ? 2.3 : 2.8;

    heroX.set(heroCenterX - headerCenterX);
    heroY.set(heroCenterY - headerCenterY);
    heroScale.set(scale);
  }, [heroSlotRef, heroX, heroY, heroScale]);

  const scheduleCompute = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      computeTransform();
    });
  }, [computeTransform]);

  useLayoutEffect(() => {
    computeTransform();
  }, [computeTransform]);

  useEffect(() => {
    let active = true;
    const handleFontsReady = () => {
      if (active) scheduleCompute();
    };

    window.addEventListener('resize', scheduleCompute, { passive: true });
    window.addEventListener('orientationchange', scheduleCompute, { passive: true });
    document.fonts?.ready?.then(handleFontsReady);

    const observer =
      heroSlotRef?.current && headerSlotRef?.current
        ? new ResizeObserver(scheduleCompute)
        : null;
    if (observer) {
      observer.observe(heroSlotRef.current);
      observer.observe(headerSlotRef.current);
    }

    return () => {
      active = false;
      window.removeEventListener('resize', scheduleCompute);
      window.removeEventListener('orientationchange', scheduleCompute);
      observer?.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [heroSlotRef, scheduleCompute]);

  useEffect(() => {
    setIsScrolled(window.scrollY > 80);
    return scrollY.on('change', (latest) => {
      const next = latest > 80;
      setIsScrolled((prev) => (prev === next ? prev : next));
    });
  }, [scrollY]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLogoClick = useCallback(
    (e) => {
      if (isScrolled) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setMobileMenuOpen(false);
      }
    },
    [isScrolled]
  );

  const x = useTransform([smoothProgress, heroX], ([v, tx]) => (1 - v) * tx);
  const y = useTransform([smoothProgress, heroY], ([v, ty]) => (1 - v) * ty);
  const scale = useTransform(
    [smoothProgress, heroScale],
    ([v, s]) => 1 + (1 - v) * (s - 1)
  );
  const bgOpacity = useTransform(smoothProgress, [0.1, 0.8], [0, 1]);
  const bgVisibility = useTransform(bgOpacity, (v) => (v > 0.01 ? 'visible' : 'hidden'));
  const borderOpacity = useTransform(smoothProgress, [0.2, 0.8], [0, 1]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 py-3 pointer-events-none">
        <motion.div
          aria-hidden="true"
          style={{ opacity: bgOpacity, visibility: bgVisibility }}
          className="absolute inset-0 bg-[#050505]/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
        />
        <motion.div
          aria-hidden="true"
          style={{ opacity: borderOpacity }}
          className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleX: pageProgress, transformOrigin: '0% 50%' }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#E62B1E]/60 via-[#E62B1E] to-[#ff5a4f]"
        />
        <div className="relative flex w-full items-center justify-between px-6 pointer-events-auto min-h-[44px]">
          <div
            ref={headerSlotRef}
            className="w-[180px] sm:w-[220px] h-[40px] flex items-center relative z-20"
          >
            <motion.div
              ref={logoRef}
              onClick={handleLogoClick}
              style={{
                x,
                y,
                scale,
                transformOrigin: 'center center',
                willChange: 'transform',
              }}
              className={`relative inline-flex items-center gap-1 select-none ${
                isScrolled ? 'group cursor-pointer' : ''
              }`}
            >
              <span className="relative z-10 font-black tracking-tight text-2xl sm:text-3xl flex items-center whitespace-nowrap">
                <a
                  href={TEDX_EVENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMobileMenuOpen(false);
                  }}
                  className={`text-[#E62B1E] tedx-glow transition-[color,text-shadow] duration-300 focus:outline-none cursor-pointer ${
                    isScrolled
                      ? 'hover:text-[#ff4538] hover:tedx-glow-hover'
                      : 'hover:text-[#ff4538] hover:tedx-glow-hover'
                  }`}
                  title="TEDxDESPU on TED.com"
                >
                  TEDx
                </a>
                <a
                  href={isScrolled ? '#hero' : 'https://despu.edu.in/'}
                  target={isScrolled ? undefined : '_blank'}
                  rel={isScrolled ? undefined : 'noopener noreferrer'}
                  onClick={handleLogoClick}
                  className={`text-white tracking-tight ml-0.5 despu-glow transition-[color,text-shadow] duration-300 focus:outline-none cursor-pointer ${
                    isScrolled
                      ? 'group-hover:text-gray-100 group-hover:despu-glow-hover'
                      : 'hover:text-gray-100 hover:despu-glow-hover'
                  }`}
                  title={isScrolled ? 'TEDxDESPU - Home' : 'DES Pune University'}
                >
                  DESPU
                </a>
              </span>
            </motion.div>
          </div>

          <nav className="hidden md:flex items-center gap-8 relative z-20" aria-label="Main navigation">
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 py-1"
              >
                {link.name}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#E62B1E] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to="/apply"
                className="inline-flex items-center rounded-full border border-[#E62B1E]/50 bg-[#E62B1E]/15 px-4 py-1.5 text-sm font-semibold text-white transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#E62B1E] hover:bg-[#E62B1E] hover:shadow-[0_0_24px_rgba(230,43,30,0.4)]"
              >
                Apply Now
              </Link>
            </motion.div>
          </nav>

          <button
            type="button"
            className="md:hidden relative z-20 p-2 -mr-2 text-gray-300 hover:text-white active:scale-95 transition-[color,background-color,transform] duration-200 rounded-lg hover:bg-white/5"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={MENU_TRANSITION}
            style={{ willChange: 'transform, opacity' }}
            className="fixed inset-x-0 top-[60px] z-40 md:hidden bg-[#050505]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 shadow-2xl"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-medium text-white hover:text-[#E62B1E] active:scale-95 transition-[color,transform] origin-left block"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="pt-2"
              >
                <Link
                  to="/apply"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#E62B1E] px-6 py-3 text-base font-semibold text-white shadow-[0_8px_24px_rgba(230,43,30,0.35)] hover:bg-[#ff3628] transition-colors"
                >
                  Apply Now
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
